"use client";
import { useRef } from "react";
import { Out, track } from "./ui";
import { projects } from "@/lib/data";

/** Screenshot that plays its video while the pointer or focus is on it. */
function Preview({ project: p }) {
  const ref = useRef(null);
  if (!p.video) return <img src={p.img} alt="" loading="lazy" className="shot" />;
  const play = () => { if (!matchMedia("(prefers-reduced-motion: reduce)").matches) ref.current.play(); };
  return <video ref={ref} src={p.video} poster={p.img} preload="none" muted loop playsInline aria-hidden="true" tabIndex={-1} className="shot" onPointerEnter={play} onPointerLeave={() => ref.current.pause()} />;
}

function Study({ project: p }) {
  return (
    <details className="mt-3">
      <summary className="link w-fit cursor-pointer list-none" {...track("Open case study", p.title)}>How we built it</summary>
      <p className="mt-4">{p.study.overview}</p>
      <dl>
        {p.study.points.map(([term, detail]) => (
          <div key={term} className="mt-3"><dt className="font-medium">{term}</dt><dd className="text-soft">{detail}</dd></div>
        ))}
      </dl>
      <p className="mt-3">{p.study.outcomes.join(". ")}.</p>
    </details>
  );
}

export function Work() {
  return (
    <section id="work" className="wrap pb-20 pt-6 lg:pb-28">
      <h2 className="text-[15px] font-medium text-soft">Selected work</h2>
      <ul className="mt-7 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:gap-x-10 lg:gap-y-20">
        {projects.map((p) => (
          <li key={p.title}>
            <Out href={p.url} className="project" {...track("Visit project", p.title)}>
              <div className="frame"><Preview project={p} /></div>
              <div className="mt-5 flex items-baseline justify-between gap-6">
                <h3 className="text-[22px] font-medium tracking-[-0.025em]">{p.title}</h3>
                <span className="text-[15px] text-soft">{p.year}</span>
              </div>
            </Out>
            <p className="mt-2 max-w-[52ch]">{p.desc}</p>
            <p className="mt-2 text-[15px] text-soft">{p.solo ? "Solo" : "Team"}. {p.stack}</p>
            {p.study && <Study project={p} />}
          </li>
        ))}
      </ul>
    </section>
  );
}
