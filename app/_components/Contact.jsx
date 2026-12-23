"use client";
import { useState } from "react";
import { Out } from "./ui";
import { profile } from "@/lib/data";

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return <button type="button" onClick={copy} aria-live="polite" className="link">{copied ? "Copied" : "Copy email"}</button>;
}

export function Contact() {
  return (
    <footer id="contact" className="wrap pb-10">
      <div className="flex flex-wrap items-end justify-between gap-10 border-t border-line pt-14 lg:pt-20">
        <div className="min-w-0">
          <h2 className="text-[15px] font-medium text-soft">Contact</h2>
          <a href={`mailto:${profile.email}`} className="mt-5 block break-all text-[clamp(26px,4.4vw,56px)] font-medium leading-tight tracking-[-0.04em] decoration-1 underline-offset-8 hover:underline">{profile.email}</a>
          <p className="mt-6 flex flex-wrap gap-x-7 gap-y-3">
            <CopyEmail />
            {profile.socials.map((s) => <Out key={s.label} href={s.url}>{s.label}</Out>)}
            {profile.cv && <Out href={profile.cv} data-umami-event="Open CV">CV</Out>}
          </p>
        </div>
        {/* The photo is full length, so zoom in on the face */}
        <div className="relative h-32 w-32 overflow-hidden rounded-full">
          <img src={profile.portrait} alt={profile.name} loading="lazy" className="absolute left-[-63%] top-[-88%] w-[222%] max-w-none" />
        </div>
      </div>
      <p className="mt-20 text-[14px] text-soft">{profile.name}, {profile.city}, {new Date().getFullYear()}</p>
    </footer>
  );
}
