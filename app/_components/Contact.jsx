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
    <footer id="contact" data-figure="mail" data-tone="orange" className="flex min-h-[58svh] flex-col border-t border-line pb-6 pt-6 lg:min-h-screen lg:pt-8">
      <h2 className="text-[16px] font-semibold">Contact</h2>
      {/* The photo is full length, so zoom in on the face */}
      <div className="relative mt-12 h-28 w-28 overflow-hidden lg:mt-auto">
        <img src={profile.portrait} alt={profile.name} loading="lazy" className="absolute left-[-63%] top-[-88%] w-[222%] max-w-none" />
      </div>
      <a href={`mailto:${profile.email}`} className="mt-7 break-all text-[clamp(24px,3.1vw,44px)] font-semibold leading-tight tracking-[-0.035em] underline-offset-8 hover:underline">{profile.email}</a>
      <p className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
        <CopyEmail />
        {profile.socials.map((s) => <Out key={s.label} href={s.url}>{s.label}</Out>)}
        {profile.cv && <Out href={profile.cv} data-umami-event="Open CV">CV</Out>}
      </p>
      <p className="mt-14 text-[14px] text-ink-2 lg:mt-auto">{profile.name}, {profile.city}, {new Date().getFullYear()}</p>
    </footer>
  );
}
