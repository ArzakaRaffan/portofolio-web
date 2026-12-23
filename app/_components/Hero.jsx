import { Campus } from "./Campus";
import { Out } from "./ui";
import { profile, projects } from "@/lib/data";

const [FIRST] = profile.short.split(" ");
const urlOf = (title) => projects.find((p) => p.title === title).url;

export function Hero() {
  return (
    <section>
      <div className="frame pb-6 pt-10 md:pt-14">
        <h1 className="text-[clamp(40px,7vw,64px)] font-extrabold leading-[1.05] tracking-[-0.03em] [word-spacing:0.06em]">Hi, I&apos;m {FIRST}.</h1>
        <div className="mt-5 flex max-w-[60ch] flex-col gap-3 text-[17px] leading-[1.65] text-ink-2 md:text-[18px]">
          <p>
            I study Computer Science at Universitas Indonesia and build things for the web. My latest
            is <Out href={urlOf("Trackster")}>Trackster</Out>, which turns bank emails into a daily budget.
          </p>
          <p>
            I also make games. <Out href={urlOf("Let Meow Out")}>Let Meow Out</Out>, about a cat stuck in a
            handheld console, won Garena Game Jam 3.
          </p>
        </div>
        <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] font-semibold">
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-bus" aria-hidden="true" />
            {profile.status}
          </span>
          {profile.cv && <Out href={profile.cv} data-umami-event="Open CV">Download CV</Out>}
        </p>
      </div>
      <Campus />
    </section>
  );
}
