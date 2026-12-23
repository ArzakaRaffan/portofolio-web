import { Arrow, Out } from "./ui";
import { highlights } from "@/lib/data";

export function Highlights() {
  return (
    <section id="highlights">
      <h2 className="border-b border-line pb-5 text-[28px] font-extrabold tracking-[-0.03em]">Highlights</h2>
      <ul>
        {highlights.map((h) => (
          <li key={h.label} className="border-b border-line py-4">
            <h3 className="text-[17px] font-bold tracking-[-0.01em]">
              {h.url ? <Out href={h.url} className="hover:text-leaf">{h.label} <Arrow className="ml-1 h-3 w-3 text-leaf" /></Out> : h.label}
            </h3>
            <p className="mt-0.5 text-[15px] text-ink-2">{h.kind}. {h.meta}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
