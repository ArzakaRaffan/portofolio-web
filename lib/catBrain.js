import { Chess } from "chess.js";

// chess.js knows every rule but is slow, so it only hands out the legal moves. To look ahead, the cat uses a plain
// array of squares, 10 wide, with a border that stops the pieces. There, giving up the king is simply the worst trade.
const VALUE = { p: 100, n: 310, b: 320, r: 500, q: 900, k: 20000 };
const STEPS = { n: [-21, -19, -12, -8, 8, 12, 19, 21], b: [-11, -9, 9, 11], r: [-10, -1, 1, 10] };
STEPS.q = STEPS.k = [...STEPS.b, ...STEPS.r];
const EMPTY = null;

const squareOf = (name) => (10 - name[1]) * 10 + "abcdefgh".indexOf(name[0]) + 1;

function lay(game) {
  const board = Array(120).fill(undefined);
  game.board().forEach((row, y) => row.forEach((piece, x) => {
    board[20 + y * 10 + x + 1] = piece && { type: piece.type, white: piece.color === "w" };
  }));
  return board;
}

/** What a piece is worth where it stands: better near the middle, pawns better far up, the king better at home. */
function worth({ type, white }, at) {
  const x = at % 10 - 1, y = Math.floor(at / 10) - 2;
  const center = 7 - Math.abs(x - 3.5) - Math.abs(y - 3.5);
  if (type === "p") return VALUE.p + (white ? 6 - y : y - 1) * 6 + center * 2;
  return VALUE[type] + center * (type === "k" ? -6 : 5);
}

function movesOf(board, white) {
  const moves = [];
  const add = (from, to) => moves.push({ from, to, gain: board[to] ? VALUE[board[to].type] : 0 });
  for (let from = 21; from < 99; from++) {
    const piece = board[from];
    if (!piece || piece.white !== white) continue;
    if (piece.type === "p") {
      const ahead = white ? -10 : 10;
      if (board[from + ahead] === EMPTY) {
        add(from, from + ahead);
        const home = Math.floor(from / 10) === (white ? 8 : 3);
        if (home && board[from + ahead * 2] === EMPTY) add(from, from + ahead * 2);
      }
      for (const to of [from + ahead - 1, from + ahead + 1]) if (board[to] && board[to].white !== white) add(from, to);
      continue;
    }
    for (const step of STEPS[piece.type]) {
      for (let to = from + step; board[to] !== undefined; to += step) {
        if (board[to]?.white === white) break;
        add(from, to);
        if (board[to] || piece.type === "n" || piece.type === "k") break;
      }
    }
  }
  // Big captures first, the search can then skip more of the rest
  return moves.sort((a, b) => b.gain - a.gain);
}

/**
 * Negamax with alpha-beta: my best score is the worst the other side can leave me with.
 * Past the last move it only follows captures, so it never stops in the middle of a trade.
 */
function search(board, white, depth, balance, alpha, beta) {
  if (depth <= 0) {
    alpha = Math.max(alpha, balance);
    if (alpha >= beta) return alpha;
  }
  for (const { from, to, gain } of movesOf(board, white)) {
    if (depth <= 0 && !gain) break;
    if (gain === VALUE.k) return VALUE.k + depth;
    const piece = board[from], taken = board[to];
    const row = Math.floor(to / 10);
    const landed = piece.type === "p" && (row === 2 || row === 9) ? { type: "q", white } : piece;
    const change = worth(landed, to) - worth(piece, from) + (taken ? worth(taken, to) : 0);
    board[to] = landed; board[from] = EMPTY;
    alpha = Math.max(alpha, -search(board, !white, depth - 1, -(balance + change), -beta, -alpha));
    board[from] = piece; board[to] = taken;
    if (alpha >= beta) break;
  }
  return alpha;
}

/**
 * `depth` is how many moves the cat looks ahead, `slips` how far off (in hundredths of a pawn) its judgement can be
 * and `naps` how often it dozes off and moves without looking.
 */
export function pickMove(fen, { depth, slips, naps }) {
  const game = new Chess(fen);
  if (Math.random() < naps) {
    const sleepy = game.moves();
    return sleepy[Math.floor(Math.random() * sleepy.length)];
  }
  let best = null;
  for (const move of game.moves({ verbose: true }).sort((a, b) => (VALUE[b.captured] ?? 0) - (VALUE[a.captured] ?? 0))) {
    game.move(move);
    let value = 0;
    if (game.isCheckmate()) value = Infinity;
    else if (!game.isDraw()) {
      const board = lay(game), white = game.turn() === "w";
      const balance = board.reduce((sum, piece, at) => sum + (piece ? (piece.white === white ? 1 : -1) * worth(piece, at) : 0), 0);
      // Only a move that beats the best one so far needs its exact score
      const beta = best ? slips - best.value : Infinity;
      value = -search(board, white, depth - 1, balance, -Infinity, beta) + Math.random() * slips;
    }
    game.undo();
    if (!best || value > best.value) best = { san: move.san, value };
  }
  return best.san;
}
