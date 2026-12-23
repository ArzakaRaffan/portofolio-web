"use client";
import { useState } from "react";
import { Arrow, Out } from "./ui";
import { profile, projects } from "@/lib/data";

const FILTERS = [["All", () => true], ["Web", (p) => p.kind === "Web"], ["Games", (p) => p.kind === "Game"]];

// Umami click events (see layout.jsx): which projects get opened.
const track = (event, project) => ({ "data-umami-event": event, "data-umami-event-project": project });

function Media({ p }) {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fit = "h-full w-full object-cover";
  return p.video && !still
    ? <video src={p.video} poster={p.img} className={fit} autoPlay muted loop playsInline aria-label={`${p.title} preview`} />
    : <img src={p.img} alt={`${p.title} screenshot`} className={fit} />;
}

function Study({ study }) {
  return (
    <div className="mt-6 md:col-span-2">
      <p className="text-ink-2">{study.overview}</p>
      <dl className="mt-3">
        {study.points.map(([term, detail]) => (
          <div key={term} className="grid gap-1 border-t border-line py-3 md:grid-cols-[140px_1fr]">
            <dt className="font-semibold">{term}</dt>
            <dd className="text-ink-2">{detail}</dd>
          </div>
        ))}
      </dl>
      <p className="border-t border-line pt-3 text-ink-2"><span className="font-semibold text-ink">Outcome: </span>{study.outcomes.join(". ")}.</p>
    </div>
  );
}

function Project({ p, open, onToggle }) {
  const panelId = `project-${p.title.toLowerCase().replace(/[^a-z]+/g, "-")}`;
  return (
    <li className="border-b border-line">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          {...track(p.study ? "Open case study" : "Open project", p.title)}
          className="group flex w-full items-center gap-4 py-4 text-left"
        >
          <span className="hidden w-12 shrink-0 text-[15px] tabular-nums text-ink-2 sm:block">{p.year}</span>
          <span className="text-[17px] font-bold tracking-[-0.01em] group-hover:text-leaf">{p.title}</span>
          <span className="ml-auto hidden text-[14px] text-ink-2 md:block">{p.award ?? p.kind}</span>
          <svg viewBox="0 0 14 14" className="ml-auto h-3.5 w-3.5 shrink-0 text-leaf md:ml-2" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M0 7 H14" />
            <path d="M7 0 V14" className={`origin-center transition-transform duration-300 ${open ? "scale-y-0" : ""}`} />
          </svg>
        </button>
      </h3>
      <div id={panelId} className="panel" data-open={open}>
        <div>
          <div className="grid gap-x-8 pb-8 pt-1 text-[16px] leading-relaxed md:grid-cols-[1.25fr_1fr]">
            <div className="aspect-[16/10] overflow-hidden rounded-lg bg-mist">{open && <Media p={p} />}</div>
            <div className="mt-5 flex flex-col items-start gap-3 md:mt-0">
              <p>{p.desc}</p>
              <p className="text-[15px] text-ink-2">
                {p.solo ? "Solo" : "Team"} project, {p.year}<br />
                {p.stack}
                {p.award && <span className="block font-semibold text-ink">{p.award}</span>}
              </p>
              <Out href={p.url} {...track("Visit project", p.title)}>
                {p.kind === "Game" ? "Play it" : "Visit site"} <Arrow />
              </Out>
            </div>
            {p.study && <Study study={p.study} />}
          </div>
        </div>
      </div>
    </li>
  );
}

export function Work() {
  const [filter, setFilter] = useState(0);
  const [openTitle, setOpenTitle] = useState(null);
  const shown = projects.filter(FILTERS[filter][1]);

  return (
    <section id="work" className="frame pb-24 pt-20 md:pb-32 md:pt-28">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
        <h2 className="text-[28px] font-extrabold tracking-[-0.03em]">Projects</h2>
        <div className="flex rounded-full bg-mist p-1" role="group" aria-label="Filter projects">
          {FILTERS.map(([label], i) => (
            <button
              key={label}
              type="button"
              aria-pressed={filter === i}
              onClick={() => setFilter(i)}
              className={`rounded-full px-4 py-2 text-[14px] font-semibold transition-colors ${filter === i ? "bg-paper text-leaf shadow-sm" : "text-ink-2 hover:text-ink"}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <ul>
        {shown.map((p) => (
          <Project key={p.title} p={p} open={openTitle === p.title} onToggle={() => setOpenTitle(openTitle === p.title ? null : p.title)} />
        ))}
      </ul>
      <p className="pt-5 text-[15px] text-ink-2">
        More of my games are <Out href={profile.gamesUrl}>on itch.io</Out>.
      </p>
    </section>
  );
}
