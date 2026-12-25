import { useEffect, useMemo, useRef, useState } from "react";
import { Chess as Rules } from "chess.js";
import { CatArm } from "./CatArm";

// In the order of the cats in the picture
const LEVELS = {
  Kitten: { depth: 1, slips: 120, naps: 0.4 },
  "House cat": { depth: 1, slips: 120, naps: 0.1 },
  "Street cat": { depth: 2, slips: 40, naps: 0 },
};
const TYPES = "pnbrqk"; // the order in the picture
const NAMES = { p: "pawn", n: "knight", b: "bishop", r: "rook", q: "queen", k: "king" };
const SQUARES = [8, 7, 6, 5, 4, 3, 2, 1].flatMap((rank) => [..."abcdefgh"].map((file) => file + rank));
const place = (square) => ({ "--x": "abcdefgh".indexOf(square[0]), "--y": 8 - square[1] });

/** Every piece since the start with where it is now, so a piece keeps its element and can slide or fall. */
function arrange(moves) {
  const pieces = new Rules().board().flat().filter(Boolean).map((piece) => ({ ...piece, id: piece.square }));
  const at = (square) => pieces.find((piece) => piece.square === square && !piece.taken);
  for (const { from, to, color, captured, promotion, flags } of moves) {
    if (captured) at(flags.includes("e") ? to[0] + from[1] : to).taken = true;
    const piece = at(from);
    piece.square = to;
    if (promotion) piece.type = promotion;
    const rank = color === "w" ? 1 : 8;
    if (flags.includes("k")) at(`h${rank}`).square = `f${rank}`;
    if (flags.includes("q")) at(`a${rank}`).square = `d${rank}`;
  }
  return pieces;
}

function wordsOf(game, last) {
  if (game.isCheckmate()) return game.turn() === "w" ? "Checkmate. Now feed me." : "I was asleep for most of it.";
  if (game.isDraw()) return "A draw. We split the tuna.";
  if (!last) return "You go first.";
  if (last.color === "w") return last.captured ? "Hey, I liked that one." : "Mrrp...";
  if (game.isCheck()) return "Check. I mean, meow.";
  return last.captured ? `Oops, your ${NAMES[last.captured]} fell off the table.` : "Your turn.";
}

/** Chess against the cat. I play white, the cat orange. */
export function Chess() {
  const [sans, setSans] = useState([]);
  const [level, setLevel] = useState("House cat");
  const [picked, setPicked] = useState(null);
  const [cursor, setCursor] = useState("e2");
  const [reach, setReach] = useState(null);
  const board = useRef(null);
  const brain = useRef(null);
  const drag = useRef(null);

  const game = useMemo(() => {
    const rules = new Rules();
    sans.forEach((san) => rules.move(san));
    return rules;
  }, [sans]);
  const moves = useMemo(() => game.history({ verbose: true }), [game]);
  const pieces = useMemo(() => arrange(moves), [moves]);
  const last = moves.at(-1);
  const over = game.isGameOver();
  const mine = !over && game.turn() === "w";
  const targets = picked ? game.moves({ square: picked, verbose: true }).map((move) => move.to) : [];

  useEffect(() => {
    brain.current = new Worker(new URL("./cat.worker.js", import.meta.url));
    return () => brain.current.terminate();
  }, []);

  // The cat thinks for a moment, then CatArm reaches for the piece
  useEffect(() => {
    if (over || mine) return;
    let timer;
    const start = Date.now();
    brain.current.onmessage = ({ data }) => {
      if (data.fen !== game.fen()) return;
      const { from, to } = new Rules(data.fen).move(data.san);
      // The paw on the side of the piece, so an arm never crosses the cat
      timer = setTimeout(() => setReach({ from, to, san: data.san, paw: from[0] > "d" ? 1 : 0 }), 900 - (Date.now() - start));
    };
    brain.current.postMessage({ fen: game.fen(), level: LEVELS[level] });
    return () => clearTimeout(timer);
    // A new level counts from the next move on
  }, [game]); // eslint-disable-line react-hooks/exhaustive-deps

  const choose = (square) => {
    setCursor(square);
    if (!mine) return;
    if (targets.includes(square)) {
      // A pawn that gets there always becomes a queen
      setSans([...sans, game.move({ from: picked, to: square, promotion: "q" }).san]);
      setPicked(null);
    } else setPicked(game.get(square)?.color === "w" && square !== picked ? square : null);
  };

  const squareAt = (e) => {
    const box = board.current.getBoundingClientRect();
    const x = Math.floor(((e.clientX - box.left) / box.width) * 8), y = Math.floor(((e.clientY - box.top) / box.height) * 8);
    return x >= 0 && x < 8 && y >= 0 && y < 8 ? SQUARES[y * 8 + x] : null;
  };
  const press = (e) => {
    const square = squareAt(e);
    if (!mine || game.get(square)?.color !== "w") return;
    drag.current = { square, x: e.clientX, y: e.clientY, again: square === picked, piece: board.current.querySelector(`[data-at="${square}"]`) };
    setPicked(square);
    board.current.setPointerCapture(e.pointerId);
  };
  const pull = (e) => {
    if (!drag.current) return;
    const { piece, x, y } = drag.current;
    piece.classList.add("held");
    piece.style.translate = `${e.clientX - x}px ${e.clientY - y}px`;
  };
  const drop = (e) => {
    const held = drag.current;
    drag.current = null;
    if (!held) { choose(squareAt(e)); return; }
    const square = squareAt(e);
    // It is already where I dropped it, so it must not slide there again
    held.piece.style.transition = "none";
    held.piece.style.translate = "";
    requestAnimationFrame(() => requestAnimationFrame(() => { held.piece.style.transition = ""; held.piece.classList.remove("held"); }));
    if (square !== held.square) { if (targets.includes(square)) choose(square); } else if (held.again) setPicked(null);
  };

  const steer = (e) => {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -8, ArrowDown: 8 }[e.key];
    if (!step) return;
    e.preventDefault();
    const at = SQUARES.indexOf(cursor), next = at + step;
    if (!SQUARES[next] || (Math.abs(step) === 1 && Math.floor(next / 8) !== Math.floor(at / 8))) return;
    setCursor(SQUARES[next]);
    board.current.querySelector(`[data-square="${SQUARES[next]}"]`).focus();
  };

  const mood = reach ? "moving" : over ? (game.isDraw() ? "waiting" : game.turn() === "w" ? "pleased" : "sulking") : mine ? "waiting" : "thinking";
  const restart = () => { setSans([]); setPicked(null); setReach(null); };
  // Back to my last turn, also while the cat is still thinking
  const takeBack = () => { setSans(sans.slice(0, game.turn() === "w" ? -2 : -1)); setPicked(null); setReach(null); };

  return (
    <>
      <div className="table-top">
        <i className={`opponent ${mood}`} data-paw={reach?.paw} style={{ "--cat": Object.keys(LEVELS).indexOf(level) }} />
        <div ref={board} className="board" role="grid" aria-label="Chess board" onKeyDown={steer} onPointerDown={press} onPointerMove={pull} onPointerUp={drop} onPointerCancel={drop}>
          {SQUARES.map((square, index) => {
            const piece = game.get(square);
            return (
              <button key={square} type="button" data-square={square} tabIndex={square === cursor ? 0 : -1} onClick={(e) => e.detail === 0 && choose(square)}
                aria-label={piece ? `${square}, ${piece.color === "w" ? "your" : "the cat's"} ${NAMES[piece.type]}` : square}
                data-dark={(index + Math.floor(index / 8)) % 2 === 1 || undefined} data-picked={square === picked || undefined} data-target={targets.includes(square) || undefined} data-last={square === last?.from || square === last?.to || undefined}
                data-check={(game.isCheck() && piece?.type === "k" && piece.color === game.turn()) || undefined} />
            );
          })}
          {pieces.map(({ id, type, color, square, taken }) => (
            <i key={id} data-at={taken ? undefined : square} className={taken ? "piece taken" : "piece"} style={{ ...place(square), "--type": TYPES.indexOf(type), "--side": color === "w" ? 0 : 1 }} />
          ))}
        </div>
        <CatArm move={reach} level={level} onGrab={() => setSans([...sans, reach.san])} onDone={() => setReach(null)} />
      </div>
      <div className="beside">
        <p className="words" role="status">{wordsOf(game, last)}</p>
        <div className="levels" role="group" aria-label="Opponent">
          {Object.keys(LEVELS).map((name) => <button key={name} type="button" aria-pressed={name === level} onClick={() => setLevel(name)}>{name}</button>)}
        </div>
        <button type="button" onClick={restart} disabled={!sans.length}>New game</button>
        <button type="button" onClick={takeBack} disabled={!sans.length}>Take back</button>
        <a href="https://chess.trackster.dev" target="_blank" rel="noreferrer">Play people on Chesster</a>
      </div>
    </>
  );
}
