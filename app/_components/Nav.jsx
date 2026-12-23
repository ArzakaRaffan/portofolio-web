import { Logo } from "./Logo";
import { profile } from "@/lib/data";

const LINKS = [["Projects", "#work"], ["Experience", "#experience"], ["Contact", "#contact"]];

export function Nav() {
  return (
    <header className="sticky top-0 z-20 bg-paper transition-colors duration-700">
      <nav className="frame flex h-[72px] items-center justify-between" aria-label="Main">
        <a href="#top" className="flex items-center gap-2 text-[17px] font-bold tracking-[-0.02em]" aria-label={`${profile.short}, back to top`}>
          <Logo className="h-7 w-7" />
          <span className="hidden sm:inline">arzaka</span>
        </a>
        <ul className="flex gap-5 text-[15px] font-medium sm:gap-7">
          {LINKS.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="py-3 hover:text-leaf">{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
