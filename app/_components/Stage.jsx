"use client";
import { useEffect, useRef, useState } from "react";
import { GRID, palette, sprites } from "@/lib/sprites";

const COUNT = 1300; // a little more than the busiest sprite needs
const MARGIN = 10; // spare cells around the sprite, so scattered pixels are not cut off
const SPAN = GRID + MARGIN * 2;
const FRAME_SECONDS = 0.25;
const STEP = 1 / 60;
const STIFFNESS = 110;
const DAMPING = 14;
const PUSH_RADIUS = 6;

/** Every cell the sprite uses in any frame, with its color per frame. Pixels take these spots in order. */
function toSpots(frames) {
  const spots = [];
  for (let i = 0; i < GRID * GRID; i++) {
    const colors = frames.map((cells) => palette[cells[i]]);
    if (colors.some(Boolean)) spots.push({ x: i % GRID, y: Math.floor(i / GRID), colors });
  }
  return spots;
}

const scatter = () => Array.from({ length: COUNT }, () => ({
  x: Math.random() * SPAN - MARGIN, y: Math.random() * SPAN - MARGIN, vx: 0, vy: 0, size: 0, color: palette.ink,
  shy: Math.random() * 1.6, // how far this one jumps from the pointer
}));

/** One set of pixels that flies together into `sprite`. They step aside for the pointer. */
function Pixels({ sprite, still }) {
  const canvasRef = useRef(null);
  const pixels = useRef(null);
  const pointer = useRef(null);

  useEffect(() => {
    const move = (e) => {
      const box = canvasRef.current.getBoundingClientRect();
      const toCells = (distance) => (distance / box.width) * SPAN - MARGIN;
      pointer.current = { x: toCells(e.clientX - box.left), y: toCells(e.clientY - box.top) };
    };
    const leave = () => { pointer.current = null; };
    addEventListener("pointermove", move);
    addEventListener("pointercancel", leave);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointercancel", leave);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const spots = toSpots(sprites[sprite]);
    const frameCount = sprites[sprite].length;
    pixels.current ??= scatter();

    const paint = () => {
      const cell = canvas.width / SPAN;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of pixels.current) {
        if (p.size < 0.05) continue;
        // Round both edges, so neighbors meet without a seam.
        const inset = (1 - p.size) / 2 + MARGIN;
        const left = Math.round((p.x + inset) * cell), top = Math.round((p.y + inset) * cell);
        ctx.fillStyle = p.color;
        ctx.fillRect(left, top, Math.round((p.x + inset + p.size) * cell) - left, Math.round((p.y + inset + p.size) * cell) - top);
      }
    };

    const settle = () => {
      pixels.current.forEach((p, i) => {
        const spot = spots[i];
        const color = spot?.colors[0];
        Object.assign(p, { vx: 0, vy: 0, size: color ? 1 : 0 }, spot && { x: spot.x, y: spot.y }, color && { color });
      });
      paint();
    };

    const advance = (frame) => pixels.current.forEach((p, i) => {
      const spot = spots[i];
      const color = spot?.colors[frame];
      if (color) p.color = color;
      p.size += ((color ? 1 : 0) - p.size) * (spot ? 0.5 : 0.12);
      if (!spot) return;

      let { x, y } = spot;
      if (pointer.current) {
        const dx = x - pointer.current.x, dy = y - pointer.current.y;
        const distance = Math.hypot(dx, dy) || 1;
        const push = Math.max(0, PUSH_RADIUS - distance) * p.shy;
        x += (dx / distance) * push;
        y += (dy / distance) * push;
      }
      // Lower pixels are a bit looser, so the picture comes together from the top.
      const pull = STIFFNESS * (1 - 0.45 * (i / spots.length));
      p.vx += ((x - p.x) * pull - p.vx * DAMPING) * STEP;
      p.vy += ((y - p.y) * pull - p.vy * DAMPING) * STEP;
      p.x += p.vx * STEP;
      p.y += p.vy * STEP;
      // Lock the last bit of travel, otherwise thin gaps show while everything settles.
      if (Math.abs(x - p.x) < 0.1 && Math.abs(y - p.y) < 0.1 && Math.hypot(p.vx, p.vy) < 1) Object.assign(p, { x, y, vx: 0, vy: 0 });
    });

    const resize = () => {
      canvas.width = canvas.height = Math.round(canvas.clientWidth * devicePixelRatio);
      paint();
    };
    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(canvas);
    resize();

    if (still) {
      settle();
      return () => sizeObserver.disconnect();
    }

    let id, last = performance.now(), behind = 0;
    const start = last;
    const tick = (now) => {
      // Fixed steps keep the speed equal on 60 Hz and 120 Hz screens. The cap skips time spent in a hidden tab.
      behind = Math.min(behind + (now - last) / 1000, 0.1);
      last = now;
      const frame = Math.max(0, Math.floor((now - start) / 1000 / FRAME_SECONDS)) % frameCount;
      for (; behind >= STEP; behind -= STEP) advance(frame);
      paint();
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(id); sizeObserver.disconnect(); };
  }, [sprite, still]);

  return <canvas ref={canvasRef} className="pointer-events-none absolute left-[-25%] top-[-25%] h-[150%] w-[150%] max-w-none" aria-hidden="true" />;
}

const TONES = { orange: "bg-orange", blue: "bg-blue", yellow: "bg-yellow", pink: "bg-pink" };
const LINKS = [["Web", "#web"], ["Games", "#games"], ["Experience", "#experience"], ["Contact", "#contact"]];

/** Colored half of the page. Stays put while the text scrolls; shows a drawing or the project being watched. */
export function Stage({ figure, tone, watching }) {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => { setReduced(matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);

  return (
    <div className={`sticky top-0 z-10 flex h-[42svh] flex-col overflow-hidden transition-colors duration-700 lg:order-2 lg:h-screen ${TONES[tone]}`}>
      <nav className="relative z-10 flex items-center justify-between gap-4 px-5 py-4 text-[14px] font-semibold lg:px-8 lg:py-7 lg:text-[15px]" aria-label="Main">
        <a href="#top" aria-label="Back to top">Arzaka<span className="hidden sm:inline"> Raffan</span></a>
        <ul className="flex gap-4 sm:gap-6">
          {LINKS.map(([label, href]) => <li key={href}><a href={href} className="py-2 underline-offset-[5px] hover:underline">{label}</a></li>)}
        </ul>
      </nav>
      <div className="grid min-h-0 flex-1 place-items-center px-5 pb-5 lg:pb-0">
        <div className="relative aspect-square h-full max-w-full lg:h-auto lg:w-[min(72%,66vh)]">
          <Pixels sprite={watching ? "screen" : figure} still={paused || reduced} />
          {watching && (
            <div className="absolute inset-x-[7.5%] top-[17.5%] h-[55%] overflow-hidden bg-[#231d2e]">
              {watching.video
                ? <video key={watching.title} src={watching.video} poster={watching.img} className="h-full w-full object-cover" autoPlay={!reduced} controls={reduced} muted loop playsInline aria-label={`${watching.title} preview`} />
                : <img src={watching.img} alt={`${watching.title} screenshot`} className="h-full w-full object-cover" />}
            </div>
          )}
        </div>
      </div>
      <button type="button" onClick={() => setPaused(!paused)} className="absolute bottom-2 right-3 z-10 p-2 text-[13px] font-semibold underline-offset-4 hover:underline motion-reduce:hidden lg:relative lg:bottom-0 lg:right-0 lg:self-end lg:px-8 lg:py-7 lg:text-[15px]">
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}
