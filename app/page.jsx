import { CopyEmail } from "./_components/CopyEmail";
import { DayNight } from "./_components/DayNight";
import { Projects } from "./_components/Projects";
import { Room } from "./_components/Room";
import { Sprite } from "./_components/Sprite";
import { Out, Section } from "./_components/ui";
import { experience, highlights, profile, toolkit } from "@/lib/data";
import { logos } from "@/lib/logos";

const LINKS = [["Projects", "#projects"], ["Experience", "#experience"], ["Games", profile.gamesUrl], ["Contact", "#contact"]];

function Job({ job }) {
  return (
    <li className="row">
      <div className="flex items-start gap-5">
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold tracking-[-0.015em]">{job.role}</h3>
          <p>{job.org}</p>
          <p className="text-[14px] text-soft">{job.date}</p>
        </div>
        <Sprite name={job.figure} />
      </div>
      {job.desc && <p className="mt-2 text-soft">{job.desc} {job.link && <Out href={job.link[1]}>{job.link[0]}</Out>}</p>}
      {job.subs && (
        <ul className="mt-2 text-[14px]">
          {job.subs.map(([title, period]) => <li key={title} className="flex flex-wrap justify-between gap-x-4 py-0.5">{title}<span className="text-soft">{period}</span></li>)}
        </ul>
      )}
    </li>
  );
}

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-[848px] px-5 sm:px-6">
      <header className="flex items-center justify-between py-6 text-[15px] font-medium">
        <a href="#" className="hidden font-semibold sm:block">{profile.short}</a>
        <nav aria-label="Main" className="w-full sm:w-auto">
          <ul className="flex items-center justify-between gap-2 max-[359px]:text-[13px] sm:gap-7">
            {LINKS.map(([label, href]) => <li key={label}><a href={href} className="nav-link">{label}</a></li>)}
            <li><DayNight /></li>
          </ul>
        </nav>
      </header>

      <main>
        <div className="pb-9 pt-8 sm:pt-12">
          <h1 className="max-w-[18ch] text-[clamp(34px,6vw,52px)] font-semibold leading-[1.08] tracking-[-0.035em]">Arzaka builds for the web, and for fun.</h1>
          <p className="mt-5 max-w-[60ch]">
            I study Computer Science at Universitas Indonesia and automate commercial property claims at Asuransi Astra. After hours I work on <Out href="https://routster.trackster.dev">Routster</Out>, one API key for dozens of AI models, prepaid in Rupiah.
          </p>
        </div>
        <Room />

        <Section id="projects" title="Projects"><Projects /></Section>

        <Section id="experience" title="Experience">
          <ul className="grid sm:grid-cols-2 sm:gap-x-12">
            {experience.map((job) => <Job key={`${job.org} ${job.role}`} job={job} />)}
          </ul>
        </Section>

        <Section id="games" title="Games">
          <a href={profile.gamesUrl} className="games" data-umami-event="Open games">
            <span className="flex">{["cat", "horse", "alien", "robot", "toad"].map((name) => <Sprite key={name} name={name} />)}</span>
            <span className="min-w-[240px] flex-1">
              <span className="block">I make games too. Let Meow Out won Garena Game Jam 3, and Alien Brawl was runner-up the year before.</span>
              <span className="link mt-2 inline-block">Play them in the browser</span>
            </span>
          </a>
        </Section>

        <div className="sm:grid sm:grid-cols-2 sm:gap-x-12">
          <Section id="recognition" title="Recognition">
            <ul>
              {highlights.map((h) => (
                <li key={h.label} className="row flex items-start gap-5">
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold tracking-[-0.015em]">{h.url ? <Out href={h.url}>{h.label}</Out> : h.label}</h3>
                    <p className="text-soft">{h.kind}, {h.meta}</p>
                  </div>
                  <Sprite name={h.figure} />
                </li>
              ))}
            </ul>
          </Section>
          <Section id="tools" title="Tools">
            <dl>
              {toolkit.map(([category, tools]) => (
                <div key={category} className="row">
                  <dt className="font-semibold tracking-[-0.015em]">{category}</dt>
                  <dd className="flex flex-wrap gap-x-4 text-soft">
                    {tools.split(", ").map((tool) => (
                      <span key={tool} className="flex items-center gap-1.5">
                        {logos[tool] && <svg viewBox="0 0 24 24" className="h-[14px] w-[14px]" fill="currentColor" aria-hidden="true"><path d={logos[tool].path} /></svg>}
                        {tool}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </Section>
        </div>
      </main>

      <footer id="contact" className="mt-16 border-t border-line py-10 sm:mt-20">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-5">
          {/* The photo is full length, so zoom in on the face */}
          <div className="relative h-20 w-20 overflow-hidden rounded-full">
            <img src={profile.portrait} alt={profile.name} loading="lazy" className="absolute left-[-63%] top-[-88%] w-[222%] max-w-none" />
          </div>
          <div className="min-w-0">
            <h2 className="text-[24px] font-semibold tracking-[-0.03em]">Say hello</h2>
            <a href={`mailto:${profile.email}`} className="link">{profile.email}</a>
          </div>
          <p className="flex flex-wrap gap-x-5 gap-y-2 sm:ml-auto">
            <CopyEmail />
            {profile.socials.map((s) => <Out key={s.label} href={s.url}>{s.label}</Out>)}
            {profile.cv && <Out href={profile.cv} data-umami-event="Open CV">CV</Out>}
          </p>
        </div>
        <p className="mt-10 text-[14px] text-soft">{profile.name}, {profile.city}, {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
