"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { SectionHead } from "./About";
import { PixelBand } from "./PixelBand";
import { AsciiMedia } from "./AsciiMedia";
import { lenis } from "./Providers";
import { EASE, Reveal } from "./ui";
import { projects } from "@/lib/data";

const FILTERS = [["All", () => true], ["Web", (p) => p.kind === "Web"], ["Games", (p) => p.kind === "Game"]];

// Umami click events (see layout.jsx): which projects get opened.
const track = (event, project) => ({ "data-umami-event": event, "data-umami-event-project": project });

const MORPH = { duration: 0.7, ease: EASE }; // gallery <-> panel, both directions

const Tag = ({ children, hot }) => (
  <span className={`border px-2 py-1 font-mono text-[11px] uppercase tracking-[0.06em] ${hot ? "border-accent bg-accent text-ink" : "border-line-inv text-paper/80"}`}>{children}</span>
);

/**
 * Same-size two-column gallery; the right column sits lower and drifts against the scroll.
 * Media renders as ASCII and melts into the color video on hover.
 */
function Project({ p, i, open, onOpen }) {
  const ref = useRef(null);
  const right = i % 2 === 1;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], right ? [60, -60] : [0, 0]);
  return (
    <motion.li ref={ref} style={{ y }} className={right ? "md:mt-40" : undefined}>
      <button type="button" onClick={() => onOpen(ref.current?.querySelector("video")?.currentTime || 0)} data-ascii-host data-cursor="native" {...track(p.study ? "Open case study" : "Open project", p.title)} className="group block w-full text-left">
        <motion.span layoutId={`media-${p.title}`} className="block" transition={MORPH}>
          <AsciiMedia img={p.img} video={p.video} delay={right ? 150 : 0} hold={open} className="aspect-[16/10] w-full" />
        </motion.span>
        <span className="mt-4 flex items-baseline gap-4 border-t border-line-inv pt-3">
          <span className="label text-paper/50">{String(i + 1).padStart(2, "0")}</span>
          <span className="text-[clamp(24px,2.4vw,36px)] font-medium leading-tight tracking-[-0.035em] transition-transform duration-500 ease-out group-hover:translate-x-2">{p.title}</span>
          <span className="label ml-auto shrink-0 text-paper/60">{p.kind} · {p.year}</span>
        </span>
        <span className="mt-2 flex items-start justify-between gap-6">
          <span className="max-w-[48ch] text-[15px] leading-relaxed text-paper/60">{p.desc}</span>
          <span className="shrink-0 text-paper transition-transform duration-500 ease-out group-hover:rotate-45" aria-hidden="true">{p.study ? "+" : "↗"}</span>
        </span>
        {p.award && <span className="mt-3 inline-block bg-accent px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-ink">★ {p.award}</span>}
      </button>
    </motion.li>
  );
}

/** Detail panel; the media flies in from the gallery item (shared layoutId). */
function Sheet({ p, t, onClose }) {
  const closeBtn = useRef(null);
  // On mouse devices the item was already melted open by hover, so keep it open.
  const [instant] = useState(() => matchMedia("(hover: hover) and (pointer: fine)").matches);
  useEffect(() => {
    lenis.current?.stop();
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    closeBtn.current?.focus({ preventScroll: true });
    const onKey = (e) => e.key === "Escape" && onClose();
    addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      lenis.current?.start();
      removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const fade = (d) => ({ initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: d } }, exit: { opacity: 0, transition: { duration: 0.15 } } });

  return (
    <div className="fixed inset-0 z-[70] overflow-y-auto text-paper" role="dialog" aria-modal="true" aria-label={p.title} data-lenis-prevent>
      <motion.div className="fixed inset-0 bg-ink/85 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} onClick={onClose} />
      <div className="relative mx-auto my-4 w-[calc(100%-24px)] max-w-3xl md:my-12">
        <motion.div className="absolute inset-0 border border-line-inv bg-ink" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} />
        <motion.div layoutId={`media-${p.title}`} className="relative" transition={MORPH}>
          <AsciiMedia img={p.img} video={p.video} mode="open" develop={false} instant={instant} startAt={t} delay={420} className="aspect-[16/10] w-full" />
        </motion.div>
        <div className="relative p-6 md:p-10">
          <motion.div {...fade(0.15)} className="flex flex-wrap gap-2">
            <Tag>{p.kind}</Tag><Tag>{p.year}</Tag><Tag>{p.solo ? "Solo" : "Team"}</Tag>
            {p.award && <Tag hot>★ {p.award}</Tag>}
          </motion.div>
          <motion.h3 {...fade(0.2)} className="mt-5 text-[clamp(36px,6vw,64px)] font-medium leading-none tracking-[-0.045em]">{p.title}</motion.h3>
          <motion.p {...fade(0.25)} className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-paper/70">{p.desc}</motion.p>
          {p.study && (
            <motion.div {...fade(0.3)} className="mt-8">
              <p className="text-[15px] leading-relaxed text-paper/60">{p.study.overview}</p>
              <dl className="mt-5 border-b border-line-inv">
                {p.study.points.map(([k, v]) => (
                  <div key={k} className="grid gap-1 border-t border-line-inv py-4 md:grid-cols-[140px_1fr] md:gap-6">
                    <dt className="label text-paper">{k}</dt>
                    <dd className="text-[14px] leading-relaxed text-paper/70">{v}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-5 flex flex-wrap gap-2">
                {p.study.outcomes.map((o) => <li key={o}><Tag><span className="text-accent">✓</span> {o}</Tag></li>)}
              </ul>
            </motion.div>
          )}
          <motion.div {...fade(0.35)} className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line-inv pt-5">
            <span className="label text-paper/60">{p.stack}</span>
            <a href={p.url} target="_blank" rel="noopener noreferrer" {...track("Visit project", p.title)} className="label text-accent underline-offset-4 hover:underline">
              Visit project ↗
            </a>
          </motion.div>
        </div>
        <motion.button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label="Close"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1, transition: { delay: 0.3 } }}
          exit={{ opacity: 0 }}
          className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-ink/70 text-paper backdrop-blur-md transition-colors hover:bg-ink"
        >
          ✕
        </motion.button>
      </div>
    </div>
  );
}

export function Work() {
  const [f, setF] = useState(0);
  const [sel, setSel] = useState(null);
  const list = projects.filter(FILTERS[f][1]);

  return (
    <section id="work" className="relative bg-ink py-28 text-paper md:py-40">
      <PixelBand mode="in" className="bottom-full" />
      <PixelBand mode="out" className="top-full" />
      <div className="frame">
        <SectionHead index="02" title="Selected work" note={`${projects.length} projects · 2024—26`} inverted />

        <div className="mt-12 flex flex-wrap items-end justify-between gap-8 md:mt-20">
          <Reveal>
            <h2 className="max-w-[16ch] text-[clamp(36px,5vw,72px)] font-medium leading-[1] tracking-[-0.04em]">
              Websites for real users. <span className="text-paper/40">Games that win jams.</span>
            </h2>
          </Reveal>
          <div className="flex gap-1 border border-line-inv p-1" role="tablist" aria-label="Filter projects">
            {FILTERS.map(([label, fn], i) => (
              <button
                key={label}
                role="tab"
                aria-selected={f === i}
                onClick={() => setF(i)}
                className={`relative px-4 py-2 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors duration-300 ${f === i ? "text-ink" : "text-paper/70 hover:text-paper"}`}
              >
                {f === i && <motion.span layoutId="filter" className="absolute inset-0 bg-paper" transition={{ duration: 0.5, ease: EASE }} />}
                <span className="relative">{label} <sup>{projects.filter(fn).length}</sup></span>
              </button>
            ))}
          </div>
        </div>

        <motion.ul
          key={f}
          className="mt-16 grid grid-cols-1 gap-x-6 gap-y-16 md:mt-24 md:grid-cols-2 md:gap-x-10 md:gap-y-24"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {list.map((p, i) => <Project key={p.title} p={p} i={i} open={sel?.p === p} onOpen={(t) => setSel({ p, t })} />)}
        </motion.ul>
      </div>
      <AnimatePresence>{sel && <Sheet key={sel.p.title} p={sel.p} t={sel.t} onClose={() => setSel(null)} />}</AnimatePresence>
    </section>
  );
}
