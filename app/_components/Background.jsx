import { Entry, Section } from "./Entry";
import { Out } from "./ui";
import { experience, highlights, toolkit } from "@/lib/data";
import { logos } from "@/lib/logos";

export function Background() {
  return (
    <Section id="experience" title="Experience">
      {experience.map((job) => (
        <Entry key={job.figure} figure={job.figure} tone="pink" title={job.role}>
          <p>{job.org}, {job.date}</p>
          {job.subs && (
            <ul className="mt-3 text-[15px]">
              {job.subs.map(([title, period]) => (
                <li key={title} className="flex flex-wrap justify-between gap-x-6 py-0.5"><span className="text-ink">{title}</span><span>{period}</span></li>
              ))}
            </ul>
          )}
        </Entry>
      ))}

      <Entry figure="trophy" tone="pink" title="Awards and press">
        <ul>
          {highlights.map((h) => (
            <li key={h.label} className="py-1.5">
              {h.url ? <Out href={h.url} className="link text-ink">{h.label}</Out> : <span className="font-semibold text-ink">{h.label}</span>}
              <span className="block">{h.kind}. {h.meta}</span>
            </li>
          ))}
        </ul>
      </Entry>

      <Entry figure="computer" tone="pink" title="Tools I use">
        {toolkit.map(([category, tools]) => (
          <p key={category} className="flex flex-wrap gap-x-4 py-1.5">
            <span className="w-20 font-semibold text-ink">{category}</span>
            {tools.split(", ").map((tool) => (
              <span key={tool} className="flex items-center gap-1.5">
                {logos[tool] && <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true"><path d={logos[tool].path} /></svg>}
                {tool}
              </span>
            ))}
          </p>
        ))}
      </Entry>
    </Section>
  );
}
