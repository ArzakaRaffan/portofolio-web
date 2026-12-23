"use client";
import { Sprite } from "./Sprite";
import { Out, track } from "./ui";
import { projects } from "@/lib/data";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** One row per project. The shared `name` lets the browser keep a single row open. */
export function Projects() {
  const toggle = (e) => {
    const video = e.currentTarget.querySelector("video");
    if (!video) return;
    if (e.currentTarget.open && !calm()) video.play(); else video.pause();
  };
  return (
    <ul>
      {projects.map((p, i) => (
        <li key={p.title} className="border-b border-line">
          <details name="project" open={i === 0} onToggle={toggle} className="project">
            <summary {...track("Open project", p.title)}>
              <Sprite name={p.figure} />
              <span className="min-w-0 flex-1">
                <h3 className="text-[18px] font-semibold tracking-[-0.02em]">{p.title}</h3>
                <span className="block text-soft">{p.desc}</span>
              </span>
              <span className="hidden text-[14px] text-soft sm:block">{p.year}</span>
            </summary>
            <div className="shot">
              {p.video
                ? <video src={p.video} poster={p.img} preload="none" muted loop playsInline aria-label={`${p.title} preview`} />
                : <img src={p.img} alt={`${p.title} screenshot`} loading="lazy" />}
            </div>
            <p className="mt-4 flex flex-wrap justify-between gap-x-8 gap-y-1">
              <Out href={p.url} {...track("Visit project", p.title)}>Visit {p.title}</Out>
              <span className="text-soft">{p.solo ? "Solo" : "Team"}, {p.stack}</span>
            </p>
            {p.study && (
              <div className="mt-5">
                <p>{p.study.overview}</p>
                <dl>
                  {p.study.points.map(([term, detail]) => (
                    <div key={term} className="mt-3"><dt className="font-semibold">{term}</dt><dd className="text-soft">{detail}</dd></div>
                  ))}
                </dl>
                <p className="mt-3">{p.study.outcomes.join(". ")}.</p>
              </div>
            )}
          </details>
        </li>
      ))}
    </ul>
  );
}
