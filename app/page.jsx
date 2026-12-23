import { Background } from "./_components/Background";
import { Contact } from "./_components/Contact";
import { DayNight } from "./_components/DayNight";
import { Ribbon } from "./_components/Ribbon";
import { Work } from "./_components/Work";
import { Out, Section } from "./_components/ui";
import { profile } from "@/lib/data";

const LINKS = [["Work", "#work"], ["Experience", "#experience"], ["Games", profile.gamesUrl], ["Contact", "#contact"]];

export default function Home() {
  return (
    <>
      <header className="wrap flex items-center justify-between py-6 text-[15px] font-medium sm:py-8">
        <a href="#" className="hidden sm:block">{profile.short}</a>
        <nav aria-label="Main" className="w-full sm:w-auto">
          <ul className="flex items-center justify-between gap-5 sm:gap-8">
            {LINKS.map(([label, href]) => <li key={label}><a href={href} className="nav-link">{label}</a></li>)}
            <li><DayNight /></li>
          </ul>
        </nav>
      </header>

      <main>
        <div className="wrap pt-[clamp(48px,10vh,110px)]">
          <h1 className="max-w-[15ch] text-[clamp(40px,6.6vw,84px)] font-medium leading-[1.03] tracking-[-0.045em]">I build web products, from first sketch to production.</h1>
          <p className="mt-7 max-w-[50ch] text-[clamp(17px,1.5vw,20px)] leading-relaxed text-soft">
            I'm {profile.short}, a Computer Science student at Universitas Indonesia. Right now I work on claim automation for commercial property at Asuransi Astra.
          </p>
        </div>
        <Ribbon />

        <Work />
        <Section id="games" title="Games">
          <p className="max-w-[34ch] text-[clamp(22px,2.6vw,32px)] font-medium leading-snug tracking-[-0.025em]">
            I make games too. Let Meow Out won Garena Game Jam 3, and Alien Brawl was runner-up the year before.
          </p>
          <p className="mt-5"><Out href={profile.gamesUrl} data-umami-event="Open games">Play them in the browser</Out></p>
        </Section>
        <Background />
      </main>
      <Contact />
    </>
  );
}
