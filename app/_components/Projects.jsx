import { Entry, Section } from "./Entry";
import { Out } from "./ui";
import { projects } from "@/lib/data";

// Umami click events (see layout.jsx): which projects get opened.
const track = (event, project) => ({ "data-umami-event": event, "data-umami-event-project": project });

function Study({ p }) {
  return (
    <details className="mt-4">
      <summary className="link w-fit cursor-pointer list-none text-ink" {...track("Open case study", p.title)}>How we built it</summary>
      <p className="mt-4">{p.study.overview}</p>
      <dl>
        {p.study.points.map(([term, detail]) => (
          <div key={term} className="mt-4">
            <dt className="font-semibold text-ink">{term}</dt>
            <dd>{detail}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4">{p.study.outcomes.join(". ")}.</p>
    </details>
  );
}

export function Projects({ id, title, kind, tone, watching, onWatch }) {
  return (
    <Section id={id} title={title}>
      {projects.filter((p) => p.kind === kind).map((p) => {
        const open = watching === p;
        return (
          <Entry key={p.title} figure={p.figure} tone={tone} title={p.title}>
            <p>{p.desc}</p>
            <p className="mt-2 text-[14px]">
              {p.award && <span className="font-semibold text-ink">{p.award}. </span>}
              {p.year}, {p.solo ? "solo" : "team"}, {p.stack}
            </p>
            <p className="mt-4 flex gap-6 text-ink">
              <button type="button" className="link" aria-pressed={open} onClick={(e) => onWatch(open ? null : p, e.currentTarget.closest("[data-figure]"))} {...track("Open project", p.title)}>
                {open ? "Close preview" : "Preview"}
              </button>
              <Out href={p.url} {...track("Visit project", p.title)}>{kind === "Game" ? "Play it" : "Visit site"}</Out>
            </p>
            {p.study && <Study p={p} />}
          </Entry>
        );
      })}
    </Section>
  );
}
