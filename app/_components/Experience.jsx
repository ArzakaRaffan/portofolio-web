import { Drawing } from "./Drawings";
import { experience } from "@/lib/data";

export function Experience() {
  return (
    <section id="experience" className="frame pb-20 md:pb-28">
      <h2 className="border-b border-line pb-5 text-[28px] font-extrabold tracking-[-0.03em]">Experience</h2>
      <ol className="grid md:grid-cols-2 md:gap-x-12">
        {experience.map((e) => (
          <li key={e.role + e.org} className="flex items-start justify-between gap-5 border-b border-line py-6">
            <div>
              <h3 className="text-[17px] font-bold tracking-[-0.01em]">{e.role}</h3>
              <p className="text-[15px] text-ink-2">{e.org}, {e.date}</p>
              {e.subs && (
                <ul className="mt-3 flex flex-col gap-1.5 text-[14px]">
                  {e.subs.map(([title, period]) => (
                    <li key={title}>{title} <span className="inline-block text-ink-2">{period}</span></li>
                  ))}
                </ul>
              )}
            </div>
            <Drawing name={e.drawing} />
          </li>
        ))}
      </ol>
    </section>
  );
}
