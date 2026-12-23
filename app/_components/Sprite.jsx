"use client";
import { useEffect, useRef } from "react";
import { GRID, palette, sprites } from "@/lib/sprites";

/** Draws every frame of a sprite side by side. It plays while its row is hovered or open, see globals.css. */
export function Sprite({ name, className = "" }) {
  const ref = useRef(null);
  const count = sprites[name].length;

  useEffect(() => {
    const ctx = ref.current.getContext("2d");
    sprites[name].forEach((cells, frame) => cells.forEach((color, i) => {
      if (!color) return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(frame * GRID + (i % GRID), Math.floor(i / GRID), 1, 1);
    }));
  }, [name]);

  return (
    <span className={`sprite ${className}`} style={{ "--frames": count }} aria-hidden="true">
      <canvas ref={ref} width={GRID * count} height={GRID} className="strip" />
    </span>
  );
}
