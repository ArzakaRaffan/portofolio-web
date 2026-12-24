"use client";
import { useState } from "react";
import { profile } from "@/lib/data";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  return <button type="button" onClick={copy} aria-live="polite" className="link py-1.5">{copied ? "Copied" : "Copy email"}</button>;
}
