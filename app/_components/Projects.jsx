"use client";
import { useEffect, useRef } from "react";
import { Sprite } from "./Sprite";
import { Out, track } from "./ui";
import { projects } from "@/lib/data";

/** One row per project. The shared `name` lets the browser keep a single row open. */
export function Projects() {
  const ref = useRef(null);

  // A video loads its picture and plays only while it is on screen, and a closed row never is.
  useEffect(() => {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const views = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) target.poster = target.dataset.poster;
        if (isIntersecting && !still) target.play(); else target.pause();
      }
    });
    ref.current.querySelectorAll("video").forEach((video) => views.observe(video));
    return () => views.disconnect();
  }, []);

  return (
    <ul ref={ref}>
      {projects.map((p) => (
        <li key={p.title} className="border-b border-line">
          <details name="project" className="project">
            <summary {...track("Open project", p.title)}>
              <Sprite name={p.figure} />
              <span className="min-w-0 flex-1">
                <h3 className="text-[18px] font-semibold tracking-[-0.02em]">{p.title}</h3>
                <span className="block text-soft">{p.desc}</span>
              </span>
              <span className="hidden text-[14px] text-soft sm:block">{p.year}</span>
              <svg viewBox="0 0 12 12" className="chevron" aria-hidden="true"><path d="M2 4l4 4 4-4" /></svg>
            </summary>
            <div className="opened">
              <div className="shot">
                {p.video
                  ? <video src={p.video} data-poster={p.img} preload="none" muted loop playsInline aria-label={`${p.title} preview`} />
                  : <img src={p.img} alt={`${p.title} screenshot`} loading="lazy" />}
              </div>
              <div>
                <p>{p.solo ? "Solo project" : "Team project"}</p>
                <p className="text-soft">{p.stack}</p>
                <p className="mt-2"><Out href={p.url} className="link inline-block py-1.5" {...track("Visit project", p.title)}>Visit {p.title}</Out></p>
              </div>
            </div>
            {p.study && (
              <div className="mt-5 sm:pl-20">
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
