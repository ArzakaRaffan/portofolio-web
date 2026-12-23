"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { flipTheme } from "./DayNight";
import { View } from "./View";
import { track } from "./ui";
import { profile } from "@/lib/data";

// Loaded when somebody sits down, the page itself does not need it
const Computer = dynamic(() => import("./Computer"), { ssr: false });
const HASH = "#computer";

/** My desk, in pixels. Drawn by scripts/room.py, placed and animated by globals.css. */
export function Room() {
  const ref = useRef(null);
  const pushed = useRef(false);
  const [paused, setPaused] = useState(null);
  const [seated, setSeated] = useState(false);

  // With reduced motion the room starts still, and Play is there for whoever wants it.
  useEffect(() => setPaused(matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  // The computer has its own address, so it can be shared and the back button leaves it.
  useEffect(() => {
    const read = () => setSeated(location.hash === HASH);
    read();
    addEventListener("popstate", read);
    return () => removeEventListener("popstate", read);
  }, []);

  const sit = () => { pushed.current = true; history.pushState(history.state, "", HASH); setSeated(true); };
  const leave = () => {
    if (pushed.current) history.back();
    else { history.replaceState(history.state, "", location.pathname); setSeated(false); }
    pushed.current = false;
  };

  // The city shifts a little against the window as the pointer moves, which gives it depth.
  const look = (e) => {
    const box = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--look", (e.clientX - box.left) / box.width - 0.5);
  };

  return (
    <figure className="home" data-still={paused ?? undefined}>
      <div ref={ref} onPointerMove={look} className="room">
        <div className="scene">
          <View>
            <i className="display" />
            <i className="ball" />
            <i className="caret" />
            <i className="glow" />
            <i className="me" />
          </View>
          <button type="button" onClick={sit} aria-label="Use my computer" className="spot computer" {...track("Open computer")}><span>My computer</span></button>
          <button type="button" onClick={flipTheme} aria-label="Lamp, switches between light and dark mode" className="spot lamp"><span>Lamp</span></button>
          <a href={profile.gamesUrl} aria-label="Arcade machine, opens my games" className="spot arcade"><span>My games</span></a>
        </div>
      </div>
      <figcaption className="mt-3 flex justify-between gap-6 text-[14px] text-soft">
        <span>Try the computer, the lamp, the cat and the arcade machine.</span>
        <button type="button" onClick={() => setPaused(!paused)} className="hover:text-ink">{paused ? "Play" : "Pause"}</button>
      </figcaption>
      {seated && <Computer room={ref} onLeave={leave} />}
    </figure>
  );
}
