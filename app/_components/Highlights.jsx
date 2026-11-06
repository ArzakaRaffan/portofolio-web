"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SectionHead } from "./About";
import { EASE, Scramble, Tilt } from "./ui";
import { highlights } from "@/lib/data";

/** Slot-machine roll for a leading digit ("1st" rolls 0→1), scramble for words. */
function BigValue({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const m = value.match(/^(\d)(.*)$/);
  if (!m) return <Scramble text={value} />;
  const digit = Number(m[1]);
  return (
    <span ref={ref} aria-label={value} className="inline-flex">
      <span aria-hidden="true" className="relative inline-block h-[1em] overflow-hidden">
        {/* Invisible final digit sizes the column so "1st" isn't spaced like "0st" */}
        <span className="invisible">{digit}</span>
        <motion.span
          className="absolute inset-x-0 top-0 flex flex-col items-center"
          initial={{ y: "0em" }}
          animate={inView ? { y: `-${digit + 10}em` } : undefined}
          transition={{ duration: 1.6, ease: EASE, delay: 0.1 }}
        >
          {Array.from({ length: digit + 11 }, (_, i) => <span key={i} className="h-[1em] leading-[1em]">{i % 10}</span>)}
        </motion.span>
      </span>
      <span aria-hidden="true">{m[2]}</span>
    </span>
  );
}

/**
 * Awards as quiet ink plaques: one big figure, a soft light that follows the cursor,
 * a slight tilt. Champion is marked by a single accent dot, nothing louder.
 */
export function Highlights() {
  return (
    <section id="highlights" className="frame py-28 md:py-40">
      <SectionHead index="03" title="Highlights" note="Awards, IP, press" />

      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:mt-20">
        {highlights.map((h, i) => {
          const Tag = h.url ? "a" : "div";
          return (
            <motion.div
              key={h.label}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 1, ease: EASE, delay: i * 0.08 }}
            >
              <Tilt max={4} className="h-full">
                <Tag
                  {...(h.url ? { href: h.url, target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group relative flex aspect-[4/5] flex-col overflow-hidden rounded-[2px] bg-ink p-6 text-paper shadow-[0_30px_60px_-40px_rgba(14,14,14,0.8)] md:p-7"
                >
                  {/* Light that follows the cursor (--mx/--my from Tilt) */}
                  <span
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                    style={{ background: "radial-gradient(420px circle at var(--mx,50%) var(--my,50%), rgba(242,241,236,0.09), transparent 60%)" }}
                    aria-hidden="true"
                  />
                  <span className="relative flex items-center justify-between">
                    <span className="label flex items-center gap-2 text-paper/60">
                      {h.kind === "Champion" && <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />}
                      {h.kind}
                    </span>
                    {h.url && <span className="text-paper/40 transition-[transform,color] duration-500 group-hover:rotate-45 group-hover:text-paper" aria-hidden="true">↗</span>}
                  </span>

                  <span className="relative my-auto text-[clamp(64px,6.4vw,104px)] font-medium leading-none tracking-[-0.06em]">
                    <BigValue value={h.big} />
                  </span>

                  <span className="relative border-t border-line-inv pt-4">
                    <span className="block text-[17px] font-medium leading-tight tracking-[-0.01em]">{h.label}</span>
                    <span className="mt-1.5 block text-[13px] leading-snug text-paper/45">{h.meta}</span>
                  </span>
                </Tag>
              </Tilt>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
