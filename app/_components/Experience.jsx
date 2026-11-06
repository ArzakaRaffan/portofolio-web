"use client";
import { motion } from "framer-motion";
import { SectionHead } from "./About";
import { EASE } from "./ui";
import { experience } from "@/lib/data";

/** Org logo in a tile: grayscale at rest, full color when its row is hovered. */
function OrgLogo({ src, org }) {
  return (
    <span className="grid h-14 w-14 shrink-0 place-items-center border border-line bg-paper transition-[transform,border-color] duration-500 ease-out group-hover:scale-105 group-hover:border-ink md:h-16 md:w-16">
      {src ? (
        <img src={src} alt={`${org} logo`} className="h-9 w-9 object-contain grayscale transition-[filter] duration-500 group-hover:grayscale-0 md:h-10 md:w-10" />
      ) : (
        <span className="font-mono text-xl font-semibold text-ink" aria-label={`${org} logo`}>{org[0]}</span>
      )}
    </span>
  );
}

/** Promotions within one org, newest on top, joined by a rail. */
function Steps({ subs, current }) {
  return (
    <ol className="relative mt-4 flex flex-col gap-2.5 pl-5 before:absolute before:bottom-1.5 before:left-[3px] before:top-1.5 before:w-px before:bg-line">
      {subs.map(([t, y], i) => (
        <li key={t} className="relative flex flex-wrap items-baseline gap-x-2 text-sm">
          <span className={`absolute -left-5 top-[0.45em] h-[7px] w-[7px] rounded-full ${i === 0 && current ? "bg-accent" : "border border-ink-3 bg-paper"}`} aria-hidden="true" />
          <span className={i === 0 ? "text-ink" : "text-ink-2"}>{t}</span>
          <span className="font-mono text-[11px] text-ink-3">{y}</span>
        </li>
      ))}
    </ol>
  );
}

export function Experience() {
  return (
    <section id="experience" className="frame pb-28 md:pb-40">
      <SectionHead index="04" title="Experience" note="Teaching, orgs, writing" />

      <ol className="mt-12 md:mt-20">
        {experience.map((e, i) => (
          <motion.li
            key={e.role + e.org}
            className="group relative"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          >
            {/* Hairline draws in left to right */}
            <motion.span
              className="absolute inset-x-0 top-0 h-px origin-left bg-line"
              variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 1.2, ease: EASE, delay: i * 0.05 } } }}
              aria-hidden="true"
            />
            <motion.div
              className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 py-7 transition-colors duration-300 group-hover:bg-tile md:grid-cols-12 md:gap-6 md:px-3 md:py-9"
              variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE, delay: 0.1 + i * 0.05 } } }}
            >
              <motion.span
                className="md:col-span-1"
                variants={{ hidden: { scale: 0.6, rotate: -8 }, show: { scale: 1, rotate: 0, transition: { type: "spring", stiffness: 260, damping: 18, delay: 0.15 + i * 0.05 } } }}
              >
                <OrgLogo src={e.logo} org={e.org} />
              </motion.span>
              <div className="md:col-span-6">
                <h3 className="text-2xl font-medium tracking-[-0.025em] transition-transform duration-500 ease-out group-hover:translate-x-2 md:text-3xl">{e.role}</h3>
                <span className="mt-1 block text-[15px] text-ink-2">{e.org}</span>
                {e.subs && <Steps subs={e.subs} current={e.current} />}
              </div>
              <span className="label col-start-2 md:col-span-3 md:col-start-auto md:pt-2">{e.kind}</span>
              <span className="label col-start-2 flex items-center gap-2 md:col-span-2 md:col-start-auto md:justify-end md:pt-2">
                {e.current && (
                  <span className="relative flex h-2 w-2" aria-label="Current">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                  </span>
                )}
                {e.date}
              </span>
            </motion.div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
