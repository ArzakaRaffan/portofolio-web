"use client";
import { motion } from "framer-motion";
import { EASE, Scramble } from "./ui";
import { toolkit } from "@/lib/data";
import { logos } from "@/lib/logos";

// Ink or paper, whichever reads on the brand color.
const onBrand = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  return (0.2126 * (n >> 16) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255 > 0.6 ? "#0E0E0E" : "#F2F1EC";
};

function Mark({ name }) {
  const l = logos[name];
  // No free mark for some brands (AWS): set the name as a wordmark instead.
  if (!l) return <span className="font-mono text-[20px] font-semibold lowercase tracking-[-0.04em]" aria-label={name}>{name}</span>;
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 md:h-9 md:w-9" fill="currentColor" aria-hidden="true">
      <path d={l.path} />
    </svg>
  );
}

/** One row per category; monochrome marks that flood with their brand color on hover. */
export function Toolkit() {
  let n = 0;
  return (
    <div className="mt-20 md:mt-32">
      <div className="flex items-baseline justify-between border-t border-line pt-3">
        <Scramble className="label text-ink" text="// Toolkit" />
        <span className="label">{toolkit.reduce((a, [, l]) => a + l.split(", ").length, 0)} tools</span>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-6 lg:grid-cols-4">
        {toolkit.map(([cat, list]) => (
          <div key={cat}>
            <span className="label text-ink">{cat}</span>
            <ul className="mt-3 grid grid-cols-4 gap-2 md:grid-cols-2">
              {list.split(", ").map((name) => {
                const hex = logos[name]?.hex ?? "#FF4D00";
                const i = n++;
                return (
                  <motion.li
                    key={name}
                    initial={{ opacity: 0, y: 14, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                    transition={{ duration: 0.7, ease: EASE, delay: i * 0.04 }}
                    className="group relative aspect-square overflow-hidden border border-line bg-paper transition-colors duration-500 hover:border-transparent"
                    style={{ "--brand": hex, "--on": onBrand(hex) }}
                  >
                    <span className="absolute inset-0 origin-bottom scale-y-0 bg-[var(--brand)] transition-transform duration-500 ease-out group-hover:scale-y-100" aria-hidden="true" />
                    <span className="relative flex h-full flex-col items-center justify-center gap-2 p-1.5 text-ink transition-colors duration-500 group-hover:text-[var(--on)]">
                      <span className="transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:scale-110"><Mark name={name} /></span>
                      {logos[name] && <span className="text-center text-[11px] font-medium leading-none md:text-[13px]">{name}</span>}
                    </span>
                  </motion.li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
