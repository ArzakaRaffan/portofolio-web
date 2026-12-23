"use client";
import { useState } from "react";
import { Sprite } from "./Sprite";
import { Out, track } from "./ui";
import { experience, highlights, profile, projects, toolkit } from "@/lib/data";
import { logos } from "@/lib/logos";

/** One thing standing along the road. Its text shows once the walker gets there, or on hover and focus. */
function Stop({ id, zone, near, title, figure, onOpen, children }) {
  return (
    <li data-stop={id} data-zone={zone} data-near={near === id || undefined} className="stop">
      <div className="note">
        <h3 className="title">{title}</h3>
        <div className="words"><div>{children}</div></div>
      </div>
      {onOpen
        ? <button type="button" tabIndex={-1} aria-hidden="true" onClick={onOpen} className="thing">{figure}</button>
        : <div className="thing">{figure}</div>}
    </li>
  );
}

function Sign({ zone, near, title, children }) {
  return (
    <li data-stop={zone} data-zone={zone} data-near={near === zone || undefined} className="stop sign">
      {children && <div className="note"><div className="words"><div>{children}</div></div></div>}
      <h2 className="board">{title}</h2>
    </li>
  );
}

const projectStops = (kind, zone, near, onOpen) => projects.filter((p) => p.kind === kind).map((p) => (
  <Stop key={p.figure} id={p.figure} zone={zone} near={near} title={p.title} figure={<Sprite name={p.figure} />} onOpen={() => onOpen(p)}>
    <p>{p.desc}</p>
    {p.award && <p className="mt-1 font-semibold">{p.award}</p>}
    <p className="mt-3 flex gap-5">
      <button type="button" className="link" onClick={() => onOpen(p)} {...track("Open project", p.title)}>Look closer</button>
      <Out href={p.url} {...track("Visit project", p.title)}>{kind === "Game" ? "Play it" : "Visit site"}</Out>
    </p>
  </Stop>
));

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return <button type="button" onClick={copy} aria-live="polite" className="link">{copied ? "Copied" : "Copy email"}</button>;
}

export function Stops({ near, onOpen }) {
  return (
    <>
      <Sign zone="web" near={near} title="Web" />
      {projectStops("Web", "web", near, onOpen)}

      <Sign zone="games" near={near} title="Games"><p>More of them are <Out href={profile.gamesUrl}>on itch.io</Out>.</p></Sign>
      {projectStops("Game", "games", near, onOpen)}

      <Sign zone="experience" near={near} title="Experience" />
      {experience.map((job) => (
        <Stop key={job.figure} id={job.figure} zone="experience" near={near} title={job.role} figure={<Sprite name={job.figure} />}>
          <p>{[job.org, job.current ? "now" : job.date].filter(Boolean).join(", ")}</p>
          {job.desc && <p className="mt-2">{job.desc}</p>}
          {job.link && <p className="mt-3"><Out href={job.link[1]}>{job.link[0]}</Out></p>}
          {job.subs && (
            <ul className="mt-2">
              {job.subs.map(([title, period]) => <li key={title} className="mt-1 leading-snug"><b className="font-semibold">{title}</b><br />{period}</li>)}
            </ul>
          )}
        </Stop>
      ))}
      <Stop id="trophy" zone="experience" near={near} title="Awards and press" figure={<Sprite name="trophy" />}>
        <ul>
          {highlights.map((h) => (
            <li key={h.label} className="mt-1 leading-snug">
              {h.url ? <Out href={h.url}>{h.label}</Out> : <b className="font-semibold">{h.label}</b>}<br />{h.kind}. {h.meta}
            </li>
          ))}
        </ul>
      </Stop>
      <Stop id="computer" zone="experience" near={near} title="Tools I use" figure={<Sprite name="computer" />}>
        <ul>
          {toolkit.map(([category, tools]) => (
            <li key={category} className="mt-1 flex flex-wrap gap-x-3">
              {tools.split(", ").map((tool) => (
                <span key={tool} className="flex items-center gap-1.5">
                  {logos[tool] && <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true"><path d={logos[tool].path} /></svg>}
                  {tool}
                </span>
              ))}
            </li>
          ))}
        </ul>
      </Stop>

      <li data-stop="contact" data-zone="contact" data-near={near === "contact" || undefined} className="stop end">
        <div className="note">
          {/* The photo is full length, so zoom in on the face */}
          <div className="photo"><img src={profile.portrait} alt={profile.name} loading="lazy" /></div>
          <h2 className="title mt-4">Say hi</h2>
          <p className="mt-1"><a href={`mailto:${profile.email}`} className="break-all underline-offset-4 hover:underline">{profile.email}</a></p>
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            <CopyEmail />
            {profile.socials.map((s) => <Out key={s.label} href={s.url}>{s.label}</Out>)}
            {profile.cv && <Out href={profile.cv} data-umami-event="Open CV">CV</Out>}
          </p>
        </div>
        <div className="thing"><Sprite name="mail" /></div>
      </li>
    </>
  );
}
