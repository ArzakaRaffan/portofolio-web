"use client";
import { useState } from "react";

/** The desk behind the page. The cat keeps me company while I type and sleeps when I stop. */
export function Rooftop({ writing = false }) {
  const [startled, setStartled] = useState(false);
  return (
    <div className="view">
      <div className="scene rooftop">
        <i className="cloud" /><i className="cloud late" /><i className="train" /><i className="steam" />
        <i className={`cat ${startled ? "startled" : writing ? "watching" : ""}`} onAnimationEnd={(e) => e.animationName === "startle" && setStartled(false)} />
        <button type="button" onClick={() => setStartled(true)} aria-label="Pet the cat" className="spot pet" />
      </div>
      <i className="bulbs" />
    </div>
  );
}
