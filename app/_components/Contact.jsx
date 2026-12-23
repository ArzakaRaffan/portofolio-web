"use client";
import { useState } from "react";
import { Arrow, Out } from "./ui";
import { profile } from "@/lib/data";

const CARS = [0, 124, 248];

/** KRL commuter train running along the top edge of the footer. */
function Train() {
  return (
    <div className="absolute inset-x-0 bottom-full overflow-hidden" aria-hidden="true">
      <svg viewBox="0 0 372 44" className="train block h-[34px] w-[288px]">
        {CARS.map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            <path className="fill-shade" d={x === 248 ? "M0 8 H100 Q116 10 121 36 H0Z" : "M0 8 H120 V36 H0Z"} />
            <path className="fill-brick" d="M0 26 H118 L119 30 H0Z" />
            <path className="fill-bus" d="M0 30 H119 L120 33 H0Z" />
            <path className="fill-deep" d="M8 13 H32 V22 H8Z M38 13 H62 V22 H38Z M68 13 H92 V22 H68Z M12 36 H34 V41 H12Z M86 36 H108 V41 H86Z M120 32 H124 V35 H120Z" />
            {x === 248 && <path className="fill-deep" d="M98 13 H105 Q110 15 113 22 H98Z" />}
          </g>
        ))}
        <path className="stroke-deep" fill="none" strokeWidth="2" d="M170 8 L178 1 L186 8" />
      </svg>
      <div className="h-0.5 bg-shade" />
    </div>
  );
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return (
    <button type="button" onClick={copy} aria-live="polite" className="rounded-full bg-bus px-5 py-3 text-[15px] font-bold text-[#14261f] transition-transform active:scale-95">
      {copied ? "Copied" : "Copy email"}
    </button>
  );
}

export function Contact() {
  const link = "text-white/80 hover:text-white";
  return (
    <footer id="contact" className="relative mt-10 bg-deep text-white transition-colors duration-700">
      <Train />
      <div className="frame pb-8 pt-16 md:pt-20">
        <div className="flex flex-col-reverse items-start justify-between gap-10 md:flex-row">
          <div>
            <h2 className="text-[clamp(32px,5vw,44px)] font-extrabold leading-tight tracking-[-0.025em] [word-spacing:0.06em]">Let&apos;s build something.</h2>
            <p className="mt-3 max-w-[46ch] text-[17px] leading-relaxed text-white/80">{profile.status}, and always up for a game jam. Email is the fastest way to reach me.</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <CopyEmail />
              <a href={`mailto:${profile.email}`} className="break-all font-semibold underline decoration-1 underline-offset-4">{profile.email}</a>
            </div>
          </div>
          {/* The photo is full length, so zoom in on the face */}
          <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-full">
            <img src={profile.portrait} alt={profile.name} loading="lazy" className="absolute left-[-63%] top-[-88%] w-[222%] max-w-none" />
          </div>
        </div>
        <div className="mt-16 flex flex-wrap justify-between gap-x-8 gap-y-4 border-t border-white/20 pt-5 text-[15px]">
          <span className="text-white/80">{new Date().getFullYear()} {profile.name}, {profile.city}</span>
          <span className="flex flex-wrap gap-x-6 gap-y-2">
            {profile.socials.map((s) => <Out key={s.label} href={s.url} className={link}>{s.label} <Arrow className="h-2.5 w-2.5" /></Out>)}
            {profile.cv && <Out href={profile.cv} className={link} data-umami-event="Open CV">CV</Out>}
          </span>
        </div>
      </div>
    </footer>
  );
}
