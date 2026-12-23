"use client";
import { useRef, useState } from "react";
import { flipTheme } from "./DayNight";
import { profile } from "@/lib/data";

/** My desk, in pixels. Drawn by scripts/room.py, placed and animated by globals.css. */
export function Room() {
  const ref = useRef(null);
  const [paused, setPaused] = useState(false);

  // The city shifts a little against the window as the pointer moves, which gives it depth.
  const look = (e) => {
    const box = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--look", (e.clientX - box.left) / box.width - 0.5);
  };

  return (
    <figure>
      <div ref={ref} onPointerMove={look} data-still={paused || undefined} className="room">
        <div className="scene">
          <div className="glass" aria-hidden="true">
            <div className="outside"><i className="cloud" /><i className="cloud late" /><i className="train" /></div>
          </div>
          <i className="walls" role="img" aria-label="Pixel drawing of me at my desk, with a cat on the windowsill watching a train cross Jakarta" />
          <i className="cat" />
          <i className="ball" />
          <i className="caret" />
          <i className="glow" />
          <i className="me" />
          <button type="button" onClick={flipTheme} aria-label="Lamp, switches between light and dark mode" className="spot lamp"><span>Lamp</span></button>
          <a href={profile.gamesUrl} aria-label="Arcade machine, opens my games" className="spot arcade"><span>My games</span></a>
        </div>
      </div>
      <figcaption className="mt-3 flex justify-between gap-6 text-[14px] text-soft">
        <span>The lamp and the arcade machine work.</span>
        <button type="button" onClick={() => setPaused(!paused)} className="hover:text-ink motion-reduce:hidden">{paused ? "Play" : "Pause"}</button>
      </figcaption>
    </figure>
  );
}
