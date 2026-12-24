import { DayNight } from "./DayNight";
import { profile } from "@/lib/data";

/** The blog is only in the menu once there is something to read. */
export function Header({ blog }) {
  const links = [["Projects", "/#projects"], ["Experience", "/#experience"], ["Games", profile.gamesUrl], ...(blog ? [["Blog", "/blog"]] : []), ["Contact", "/#contact"]];
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-line bg-paper py-2 text-[15px] font-medium sm:py-3" style={{ transition: "background-color 0.3s" }}>
      <a href="/" className="hidden font-semibold sm:block">{profile.short}</a>
      <nav aria-label="Main" className="w-full sm:w-auto">
        <ul className="flex items-center justify-between gap-2 max-[389px]:text-[14px] max-[340px]:gap-1 max-[340px]:text-[12px] sm:gap-7">
          {links.map(([label, href]) => <li key={label}><a href={href} className="nav-link">{label}</a></li>)}
          <li><DayNight /></li>
        </ul>
      </nav>
    </header>
  );
}
