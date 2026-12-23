"use client";
import { useEffect, useRef } from "react";
import { Out, track } from "./ui";

/** Project details in a dialog over the world. The browser handles Esc and keeps focus inside. */
export function Closer({ project: p, still, onClose }) {
  const ref = useRef(null);
  useEffect(() => { ref.current.showModal(); }, []);

  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()} aria-labelledby="closer-title" className="closer">
      <div className="p-5 sm:p-7">
        <div className="flex items-start justify-between gap-6">
          <h2 id="closer-title" className="text-[clamp(24px,3vw,34px)] font-semibold leading-tight tracking-[-0.035em]">{p.title}</h2>
          <button type="button" onClick={() => ref.current.close()} className="link py-2">Close</button>
        </div>
        <div className="mt-4 aspect-[16/10] bg-black">
          {p.video
            ? <video src={p.video} poster={p.img} className="h-full w-full object-contain" autoPlay={!still} controls={still} muted loop playsInline aria-label={`${p.title} preview`} />
            : <img src={p.img} alt={`${p.title} screenshot`} className="h-full w-full object-contain" />}
        </div>
        <p className="mt-5 max-w-[60ch]">{p.desc}</p>
        <p className="mt-2 text-soft">
          {p.award && <b className="font-semibold text-ink">{p.award}. </b>}
          {p.year}, {p.solo ? "solo" : "team"}, {p.stack}
        </p>
        <p className="mt-4"><Out href={p.url} {...track("Visit project", p.title)}>{p.kind === "Game" ? "Play it" : "Visit site"}</Out></p>
        {p.study && (
          <details className="mt-4">
            <summary className="link w-fit cursor-pointer list-none" {...track("Open case study", p.title)}>How we built it</summary>
            <p className="mt-4">{p.study.overview}</p>
            <dl>
              {p.study.points.map(([term, detail]) => (
                <div key={term} className="mt-4"><dt className="font-semibold">{term}</dt><dd className="text-soft">{detail}</dd></div>
              ))}
            </dl>
            <p className="mt-4">{p.study.outcomes.join(". ")}.</p>
          </details>
        )}
      </div>
    </dialog>
  );
}
