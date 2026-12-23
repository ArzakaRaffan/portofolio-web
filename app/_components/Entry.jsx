"use client";
import { createContext, useContext } from "react";

/** Name of the sprite on stage, so the matching entry can stand out. */
export const ActiveFigure = createContext(null);

/** A block of text tied to a drawing. Portfolio.jsx reads data-figure and data-tone when it is scrolled to or hovered. */
export function Entry({ figure, tone, title, children }) {
  const active = useContext(ActiveFigure) === figure;
  return (
    <li data-figure={figure} data-tone={tone} className="py-7 lg:py-9">
      <h3 className={`text-[clamp(28px,3.1vw,44px)] font-semibold leading-[1.1] tracking-[-0.035em] transition-colors duration-300 ${active ? "text-ink" : "text-[#8c8c8c]"}`}>{title}</h3>
      <div className="mt-3 max-w-[54ch] text-[16px] leading-relaxed text-ink-2">{children}</div>
    </li>
  );
}

export function Section({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-[42svh] border-t border-line pt-6 lg:scroll-mt-0 lg:pt-8">
      <h2 className="text-[16px] font-semibold">{title}</h2>
      <ul className="pb-16 pt-4 lg:pb-28 lg:pt-10">{children}</ul>
    </section>
  );
}
