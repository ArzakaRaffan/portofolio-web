"use client";
import { useEffect, useRef, useState } from "react";
import { Background } from "./Background";
import { Contact } from "./Contact";
import { ActiveFigure } from "./Entry";
import { Projects } from "./Projects";
import { Stage } from "./Stage";
import { Out } from "./ui";
import { profile } from "@/lib/data";

const INTRO = { figure: "me", tone: "orange" };

export function Portfolio() {
  const textRef = useRef(null);
  const [scene, setScene] = useState(INTRO);
  const [watching, setWatching] = useState(null);

  const show = (el) => {
    const { figure, tone } = el.dataset;
    setScene((now) => (now.figure === figure ? now : { figure, tone }));
    setWatching((p) => (p && p.figure !== figure ? null : p));
  };

  const watch = (project, el) => {
    show(el);
    setWatching(project);
  };

  // Whatever crosses the middle of the visible text gets the stage.
  useEffect(() => {
    const wide = matchMedia("(min-width: 1024px)").matches;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && show(e.target)),
      { rootMargin: wide ? "-45% 0px -54% 0px" : "-62% 0px -37% 0px" },
    );
    textRef.current.querySelectorAll("[data-figure]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const onHover = (e) => {
    const el = e.pointerType === "mouse" && e.target.closest("[data-figure]");
    if (el) show(el);
  };

  return (
    <ActiveFigure.Provider value={scene.figure}>
      <div id="top" className="lg:grid lg:grid-cols-2">
        <Stage {...scene} watching={watching} />
        <div ref={textRef} onPointerOver={onHover} className="min-w-0 px-5 lg:order-1 lg:px-10 xl:px-16">
          <header data-figure="me" data-tone="orange" className="flex min-h-[58svh] flex-col justify-between py-8 lg:min-h-screen lg:py-7">
            <p className="text-[15px] font-semibold">{profile.status}</p>
            <h1 className="my-10 max-w-[15ch] text-[clamp(38px,5vw,76px)] font-semibold leading-[1.02] tracking-[-0.045em]">
              Arzaka builds websites people use and games that win jams.
            </h1>
            <p className="max-w-[46ch] text-[16px] leading-relaxed text-ink-2">
              Computer Science student at Universitas Indonesia. Leads game development at RISTEK and
              teaches at Ruangguru and Fasilkom.
            </p>
          </header>
          <main>
            <Projects id="web" title="Web" kind="Web" tone="blue" watching={watching} onWatch={watch} />
            <Projects id="games" title="Games" kind="Game" tone="yellow" watching={watching} onWatch={watch} />
            <p className="-mt-10 pb-16 text-[16px] text-ink-2 lg:-mt-16 lg:pb-28">More of my games are <Out href={profile.gamesUrl} className="link text-ink">on itch.io</Out>.</p>
            <Background />
          </main>
          <Contact />
        </div>
      </div>
    </ActiveFigure.Provider>
  );
}
