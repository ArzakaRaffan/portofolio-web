"use client";
import { useEffect, useRef, useState } from "react";

const LINES = 46;
const STEP = 9; // px between points on a line
const REVEAL = 1.8; // seconds for the first draw, left to right

/** One band of thin lines that slowly twists across the page and bends around the pointer. */
export function Ribbon() {
  const ref = useRef(null);
  const clock = useRef(0); // survives pausing, so the band never jumps
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0, y: 0, force: 0, goal: 0 };
    let id = 0, last = 0, visible = false, colors;

    const draw = () => {
      const { clientWidth: width, clientHeight: height } = canvas;
      const time = clock.current;
      const shown = calm ? width : width * Math.min(1, 1 - (1 - Math.min(time / REVEAL, 1)) ** 3);
      const stroke = ctx.createLinearGradient(0, 0, width, 0);
      stroke.addColorStop(0, colors[0]);
      stroke.addColorStop(1, colors[1]);
      ctx.clearRect(0, 0, width, height);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 0.9;
      for (let i = 0; i < LINES; i++) {
        const across = i / (LINES - 1) - 0.5;
        ctx.globalAlpha = 0.25 + 0.55 * (1 - Math.abs(across) * 1.6);
        ctx.beginPath();
        for (let x = -STEP; x <= shown + STEP; x += STEP) {
          const along = x / Math.max(width, 900);
          const middle = Math.sin(along * 5.2 + time * 0.22) * 0.13 + Math.sin(along * 2.3 - time * 0.13) * 0.08;
          const twist = Math.cos(along * 4.1 - time * 0.18) * 0.52 + 0.12;
          let y = height * (0.5 + middle + across * twist + Math.sin(along * 9 + across * 3 + time * 0.3) * 0.025);
          const near = Math.exp(-(((x - pointer.x) / 130) ** 2) - ((y - pointer.y) / 110) ** 2);
          y += (y - pointer.y) * near * 0.7 * pointer.force;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const tick = (now) => {
      const seconds = Math.min((now - last) / 1000, 0.05);
      last = now;
      clock.current += seconds;
      pointer.force += (pointer.goal - pointer.force) * (1 - Math.exp(-5 * seconds));
      draw();
      id = requestAnimationFrame(tick);
    };
    const run = () => {
      cancelAnimationFrame(id);
      if (!visible || paused || calm) return;
      last = performance.now();
      id = requestAnimationFrame(tick);
    };

    const recolor = () => {
      const style = getComputedStyle(canvas);
      colors = [style.getPropertyValue("--line-from"), style.getPropertyValue("--line-to")];
      draw();
    };
    const resize = () => {
      canvas.width = canvas.clientWidth * devicePixelRatio;
      canvas.height = canvas.clientHeight * devicePixelRatio;
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      draw();
    };
    const move = (e) => {
      const box = canvas.getBoundingClientRect();
      Object.assign(pointer, { x: e.clientX - box.left, y: e.clientY - box.top, goal: 1 });
    };
    const leave = () => { pointer.goal = 0; };

    recolor();
    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const views = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); });
    views.observe(canvas);
    const theme = new MutationObserver(recolor);
    theme.observe(document.documentElement, { attributeFilter: ["data-theme"] });
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(id);
      sizes.disconnect();
      views.disconnect();
      theme.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, [paused]);

  return (
    <div className="relative my-6 sm:my-2">
      <canvas ref={ref} className="block h-[clamp(240px,38vw,460px)] w-full" aria-hidden="true" />
      <div className="wrap absolute inset-x-0 bottom-0 flex justify-end">
        <button type="button" onClick={() => setPaused(!paused)} className="py-2 text-[13px] text-soft hover:text-ink motion-reduce:hidden">{paused ? "Play" : "Pause"}</button>
      </div>
    </div>
  );
}
