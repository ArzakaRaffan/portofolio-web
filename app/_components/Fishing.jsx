import { useEffect, useRef, useState } from "react";

const WIDTH = 160;
const HEIGHT = 100;
const DOCK = 88;
const ROUND = 30;
const CAT = { width: 26, height: 16, speed: 115 };
const MOVES = { KeyA: -1, ArrowLeft: -1, KeyD: 1, ArrowRight: 1 };
const FISH = ["  xxxx  x", " xxxxxxxx", "xoxxxxxxx", " xxxxxxxx", "  xxxx  x"];
const COLORS = ["#ffb454", "#8fa6f2", "#6fd3c0"];
const STARS = [[12, 10], [34, 24], [51, 8], [73, 18], [96, 30], [112, 14], [146, 34], [22, 42], [61, 46], [104, 50], [150, 58]];

function drawScene(ctx) {
  ["#0e1433", "#131a40", "#1a2350", "#253064"].forEach((color, i) => { ctx.fillStyle = color; ctx.fillRect(0, i * 22, WIDTH, 22); });
  ctx.fillStyle = "#c3cdf5";
  STARS.forEach(([x, y]) => ctx.fillRect(x, y, 1, 1));
  ctx.fillStyle = "#f3ecd2";
  ctx.fillRect(131, 9, 8, 12); ctx.fillRect(129, 11, 12, 8);
  ctx.fillStyle = "#b9733f";
  ctx.fillRect(0, DOCK, WIDTH, HEIGHT - DOCK);
  ctx.fillStyle = "#7c4727";
  ctx.fillRect(0, DOCK + 5, WIDTH, 1);
  for (let x = 14; x < WIDTH; x += 28) ctx.fillRect(x, DOCK, 1, 5);
}

function drawFish(ctx, { x, y, color }) {
  FISH.forEach((row, j) => [...row].forEach((cell, i) => {
    if (cell === " ") return;
    ctx.fillStyle = cell === "o" ? "#12172e" : color;
    ctx.fillRect(Math.round(x) + i, Math.round(y) + j, 1, 1);
  }));
}

/** stroll.png has the four steps in its first row and the sitting cat in the second. */
function drawCat(ctx, sheet, { x, y, facing, step, sitting }) {
  ctx.save();
  ctx.translate(Math.round(x) + (facing < 0 ? CAT.width : 0), y);
  ctx.scale(facing, 1);
  ctx.drawImage(sheet, step * CAT.width, sitting ? CAT.height : 0, CAT.width, CAT.height, 0, 0, CAT.width, CAT.height);
  ctx.restore();
}

/** Fish fall for half a minute, and the cat catches what it can. */
export function Fishing() {
  const canvas = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [caught, setCaught] = useState(null);
  const [left, setLeft] = useState(ROUND);
  const [best, setBest] = useState(() => Number(localStorage.getItem("most-fish")));

  useEffect(() => {
    const ctx = canvas.current.getContext("2d");
    const sheet = new Image();
    sheet.src = "/assets/room/stroll.png";
    const middle = (WIDTH - CAT.width) / 2;
    if (!playing) {
      drawScene(ctx);
      sheet.onload = () => drawCat(ctx, sheet, { x: middle, y: DOCK - CAT.height, facing: 1, step: 0, sitting: true });
      return;
    }

    const held = new Set();
    let finger = null;
    const press = (e) => { if (e.code in MOVES) { held.add(e.code); finger = null; e.preventDefault(); } };
    const release = (e) => held.delete(e.code);
    const point = (e) => {
      const box = canvas.current.getBoundingClientRect();
      finger = (e.clientX - box.left) / box.width * WIDTH - CAT.width / 2;
    };

    let fish = [];
    let x = middle, facing = 1, hop = 0, time = 0, next = 0, from = WIDTH / 2, score = 0;
    let last = performance.now();
    let frame;

    const tick = (now) => {
      // A minimized window has no width, and the game waits there. A long gap counts as one short step.
      const passed = canvas.current.clientWidth ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      time += passed;
      const pace = Math.min(time / ROUND, 1);

      const gap = finger === null ? 0 : finger - x;
      const direction = finger === null ? Math.sign([...held].reduce((sum, code) => sum + MOVES[code], 0)) : Math.sign(gap);
      const stride = CAT.speed * passed;
      x += finger === null ? direction * stride : direction * Math.min(Math.abs(gap), stride);
      x = Math.min(Math.max(x, 0), WIDTH - CAT.width);
      const moving = direction !== 0 && (finger === null || Math.abs(gap) > 0.5);
      if (moving) facing = direction;

      // Never further than the cat can run from the last one
      if (time >= next) {
        from = Math.min(Math.max(from + (Math.random() - 0.5) * 130, 4), WIDTH - 13);
        fish.push({ x: from, y: -6, color: COLORS[Math.floor(Math.random() * COLORS.length)] });
        next = time + 0.95 - pace * 0.4;
      }
      const top = DOCK - CAT.height;
      const before = fish.length;
      fish.forEach((one) => { one.y += (48 + pace * 34) * passed; });
      fish = fish.filter((one) => !(one.y + 5 >= top && one.y < DOCK - 4 && one.x + 9 > x && one.x < x + CAT.width));
      if (fish.length < before) {
        score += before - fish.length;
        hop = 0.16;
        setCaught(score);
      }
      fish = fish.filter((one) => one.y < DOCK - 4);
      hop = Math.max(hop - passed, 0);

      drawScene(ctx);
      fish.forEach((one) => drawFish(ctx, one));
      drawCat(ctx, sheet, { x, y: top - (hop ? 3 : 0), facing, step: moving ? Math.floor(time * 10) % 4 : 0, sitting: !moving && !hop });
      setLeft(Math.ceil(Math.max(ROUND - time, 0)));

      if (time < ROUND) { frame = requestAnimationFrame(tick); return; }
      const most = Math.max(score, Number(localStorage.getItem("most-fish")));
      localStorage.setItem("most-fish", most);
      setBest(most);
      setPlaying(false);
    };
    frame = requestAnimationFrame(tick);

    const touch = canvas.current.closest(".content");
    addEventListener("keydown", press);
    addEventListener("keyup", release);
    touch.addEventListener("pointerdown", point);
    touch.addEventListener("pointermove", point);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("keydown", press);
      removeEventListener("keyup", release);
      touch.removeEventListener("pointerdown", point);
      touch.removeEventListener("pointermove", point);
    };
  }, [playing]);

  const start = () => { setCaught(0); setLeft(ROUND); setPlaying(true); };
  return (
    <>
      <p className="tally"><span>Fish <b>{caught ?? 0}</b></span><span>Time <b>{left}</b></span><span>Best <b>{best}</b></span></p>
      <div className="dock">
        <canvas ref={canvas} width={WIDTH} height={HEIGHT} role="img" aria-label="A cat on a dock at night, catching fish that fall from the sky" />
        {!playing && (
          <div className="ready">
            <p role="status">{caught === null ? "Catch the falling fish" : `You caught ${caught} fish`}</p>
            <button type="button" onClick={start}>{caught === null ? "Start" : "Play again"}</button>
            <p className="how">A and D, the arrow keys, or your finger</p>
          </div>
        )}
      </div>
    </>
  );
}
