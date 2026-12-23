import { Out, Section } from "./ui";
import { experience, highlights, toolkit } from "@/lib/data";
import { logos } from "@/lib/logos";

export function Background() {
  return (
    <>
      <Section id="experience" title="Experience">
        <ul className="rows">
          {experience.map((job) => (
            <li key={`${job.org} ${job.role}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-8">
                <h3 className="text-[19px] font-medium tracking-[-0.02em]">{job.role}</h3>
                <p className="text-[15px] text-soft">{job.date}</p>
              </div>
              <p className="text-soft">{job.org}</p>
              {job.desc && <p className="mt-2">{job.desc} {job.link && <Out href={job.link[1]}>{job.link[0]}</Out>}</p>}
              {job.subs && (
                <ul className="mt-3 text-[15px]">
                  {job.subs.map(([title, period]) => (
                    <li key={title} className="flex flex-wrap justify-between gap-x-8 py-0.5"><span>{title}</span><span className="text-soft">{period}</span></li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="recognition" title="Recognition">
        <ul className="rows">
          {highlights.map((h) => (
            <li key={h.label} className="flex flex-wrap items-baseline justify-between gap-x-8">
              <div>
                <h3 className="text-[19px] font-medium tracking-[-0.02em]">{h.url ? <Out href={h.url} className="link">{h.label}</Out> : h.label}</h3>
                <p className="text-soft">{h.meta}</p>
              </div>
              <p className="text-[15px] text-soft">{h.kind}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="tools" title="Tools">
        <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {toolkit.map(([category, tools]) => (
            <div key={category}>
              <dt className="text-[15px] text-soft">{category}</dt>
              <dd className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1">
                {tools.split(", ").map((tool) => (
                  <span key={tool} className="flex items-center gap-2">
                    {logos[tool] && <svg viewBox="0 0 24 24" className="h-[15px] w-[15px]" fill="currentColor" aria-hidden="true"><path d={logos[tool].path} /></svg>}
                    {tool}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
