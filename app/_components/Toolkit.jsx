import { toolkit } from "@/lib/data";
import { logos } from "@/lib/logos";

export function Toolkit() {
  return (
    <section id="toolkit">
      <h2 className="border-b border-line pb-5 text-[28px] font-extrabold tracking-[-0.03em]">Toolkit</h2>
      <dl>
        {toolkit.map(([category, tools]) => (
          <div key={category} className="border-b border-line py-4">
            <dt className="text-[17px] font-bold tracking-[-0.01em]">{category}</dt>
            <dd className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1.5 text-[15px] text-ink-2">
              {tools.split(", ").map((tool) => (
                <span key={tool} className="flex items-center gap-1.5">
                  {logos[tool] && <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-leaf" fill="currentColor" aria-hidden="true"><path d={logos[tool].path} /></svg>}
                  {tool}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
