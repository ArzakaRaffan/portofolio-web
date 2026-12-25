import { useEffect, useRef } from "react";

const REACH = 380; // from the shoulder to a piece, and back
const SLIDE = 500; // the same as a piece of the cat in computer.css
const LET_GO = 140;
const LOOKS = {
  Kitten: { fur: "#fdf1e0", edge: "#d9a878", stripe: "#fdf1e0" },
  "House cat": { fur: "#f29a4a", edge: "#a8551c", stripe: "#cf7430" },
  "Street cat": { fur: "#8f94ab", edge: "#454a63", stripe: "#5b6079" },
};

const ease = (t) => t * t * (3 - 2 * t);
const between = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

/** One arm in the big pixels of the cat, from its shoulder in a light bend to the paw. */
function draw(pen, look, shoulder, paw) {
  const length = Math.hypot(paw.x - shoulder.x, paw.y - shoulder.y);
  const elbow = between(shoulder, paw, 0.5);
  elbow.x += Math.sign(shoulder.x - paw.x) * -0.12 * length;
  const steps = Math.ceil(length) + 1;
  const points = Array.from({ length: steps }, (_, i) => between(between(shoulder, elbow, i / steps), between(elbow, paw, i / steps), i / steps));
  const dab = ({ x, y }, size, color) => {
    pen.fillStyle = color;
    pen.fillRect(Math.round(x - size / 2) + 1, Math.round(y - size / 2), size - 2, size);
    pen.fillRect(Math.round(x - size / 2), Math.round(y - size / 2) + 1, size, size - 2);
  };

  pen.clearRect(0, 0, pen.canvas.width, pen.canvas.height);
  points.forEach((point) => dab(point, 9, look.edge));
  points.forEach((point) => dab(point, 7, look.fur));
  // Stripes straight across the arm
  pen.fillStyle = look.stripe;
  for (let i = 5; i < steps - 8; i += i % 10 === 5 ? 1 : 9) {
    const ahead = { x: points[i + 1].x - points[i].x, y: points[i + 1].y - points[i].y }, one = Math.hypot(ahead.x, ahead.y);
    for (let side = -3; side <= 3; side += 0.5) pen.fillRect(Math.floor(points[i].x - (ahead.y / one) * side), Math.floor(points[i].y + (ahead.x / one) * side), 1, 1);
  }

  const left = Math.round(paw.x) - 5, top = Math.round(paw.y) - 5;
  pen.fillStyle = look.edge;
  pen.fillRect(left, top - 1, 10, 11);
  pen.fillRect(left - 1, top, 12, 9);
  pen.fillStyle = look.fur;
  pen.fillRect(left + 1, top, 8, 9);
  pen.fillRect(left, top + 1, 10, 7);
  pen.fillStyle = look.edge;
  pen.fillRect(left + 3, top + 6, 1, 3);
  pen.fillRect(left + 6, top + 6, 1, 3);
}

/** Reaches for a piece, tells when it has it, slides it over and pulls back. A canvas, because a turned picture would have slanted pixels. */
export function CatArm({ move, level, onGrab, onDone }) {
  const canvas = useRef(null);

  useEffect(() => {
    if (!move) return;
    const pen = canvas.current.getContext("2d");
    const table = canvas.current.parentElement;
    const [area, cat, board] = [table, table.querySelector(".opponent"), table.querySelector(".board")].map((element) => element.getBoundingClientRect());
    // Everything below counts in pixels of the cat, which is 48 wide
    const dot = cat.width / 48, cell = board.width / 8 / dot;
    canvas.current.width = Math.ceil(area.width / dot);
    canvas.current.height = Math.ceil(area.height / dot);
    // On the head of the piece, so the piece stays in view
    const above = (square) => ({ x: (board.left - area.left) / dot + ("abcdefgh".indexOf(square[0]) + 0.5) * cell, y: (board.top - area.top) / dot + (8 - square[1] + 0.25) * cell });
    const shoulder = { x: (cat.left - area.left) / dot + (move.paw ? 31 : 17), y: (cat.top - area.top) / dot + 32 };
    const from = above(move.from), to = above(move.to);

    let grabbed = false, frame;
    const start = performance.now();
    const step = (now) => {
      const time = Math.max(0, now - start);
      if (time >= REACH && !grabbed) { grabbed = true; onGrab(); }
      const back = time - REACH - SLIDE - LET_GO;
      if (back >= REACH) { onDone(); return; }
      const paw = back > 0 ? between(to, shoulder, ease(back / REACH))
        : time > REACH ? between(from, to, ease(Math.min(1, (time - REACH) / SLIDE)))
        : between(shoulder, from, ease(time / REACH));
      draw(pen, LOOKS[level], shoulder, paw);
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => { cancelAnimationFrame(frame); pen.clearRect(0, 0, pen.canvas.width, pen.canvas.height); };
    // One reach per move, a new level counts from the next one
  }, [move]); // eslint-disable-line react-hooks/exhaustive-deps

  return <canvas ref={canvas} className="arm" />;
}
