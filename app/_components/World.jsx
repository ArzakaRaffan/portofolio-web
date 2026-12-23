"use client";
import { useEffect, useRef, useState } from "react";
import { Closer } from "./Closer";
import { Scenery } from "./Scenery";
import { Sprite } from "./Sprite";
import { Stops } from "./Stops";

const LINKS = [["Web", "web"], ["Games", "games"], ["Experience", "experience"], ["Contact", "contact"]];
const STRIDE = 34; // px walked per step frame
const STANDING = 4; // last frame of the walker sprite
const KEY_SPEED = 620; // px per second while an arrow key is held

/** Scrolling down walks to the right: the page is as tall as the road is long, and the stage stays pinned. */
export function World() {
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const walkerRef = useRef(null);
  const [near, setNear] = useState("hello");
  const [road, setRoad] = useState({ length: 0, places: {} });
  const [project, setProject] = useState(null);
  const [paused, setPaused] = useState(false);
  const [calm, setCalm] = useState(false);

  const zone = LINKS.find(([, id]) => id === near) ? near : road.zones?.[near];

  useEffect(() => { setCalm(matchMedia("(prefers-reduced-motion: reduce)").matches); }, []);

  // Where the page has to be scrolled to for the walker to stand beside each stop.
  useEffect(() => {
    const measure = () => {
      const walker = walkerRef.current;
      const front = walker.offsetLeft + walker.offsetWidth * 0.8;
      const stops = [...trackRef.current.querySelectorAll("[data-stop]")];
      const places = Object.fromEntries(stops.map((el) => [el.dataset.stop, Math.max(0, Math.round(el.offsetLeft - front))]));
      const zones = Object.fromEntries(stops.map((el) => [el.dataset.stop, el.dataset.zone]));
      setRoad({ length: places.contact, places, zones });
    };
    const observer = new ResizeObserver(measure);
    observer.observe(stageRef.current);
    observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, []);

  // A link such as /#games can only be followed once the road has been measured.
  const measured = road.length > 0;
  useEffect(() => {
    if (measured && location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, [measured]);

  useEffect(() => {
    if (!road.length) return;
    const walker = walkerRef.current;
    const strip = walker.querySelector(".strip");
    const layers = [...stageRef.current.querySelectorAll("[data-depth]")].map((el) => ({ el, depth: +el.dataset.depth, tile: +el.dataset.tile || Infinity }));
    const sun = stageRef.current.querySelector("[data-sun]");
    const stops = Object.entries(road.places);
    const goal = () => Math.min(Math.max(scrollY, 0), road.length);
    let x = goal(), held = 0, last = 0, id = 0;

    const place = (moving) => {
      layers.forEach(({ el, depth, tile }) => { el.style.transform = `translate3d(${-((x * depth) % tile)}px, 0, 0)`; });
      sun.style.setProperty("--day", x / road.places.contact);
      strip.style.transform = `translateX(${(-(moving ? Math.floor(x / STRIDE) % STANDING : STANDING) * 100) / (STANDING + 1)}%)`;
      setNear(stops.reduce((best, stop) => (Math.abs(stop[1] - x) < Math.abs(best[1] - x) ? stop : best))[0]);
    };

    const tick = (now) => {
      const seconds = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (held) scrollBy({ top: held * KEY_SPEED * seconds, behavior: "instant" });
      const gap = goal() - x;
      const arrived = calm || Math.abs(gap) < 0.5;
      x = arrived ? goal() : x + gap * (1 - Math.exp(-12 * seconds));
      if (!arrived) walker.style.transform = gap < 0 ? "scaleX(-1)" : "";
      place(!arrived);
      id = held || !arrived ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (id) return;
      last = performance.now();
      id = requestAnimationFrame(tick);
    };

    const press = (e) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!step || e.metaKey || e.ctrlKey || e.altKey || document.querySelector("dialog[open]")) return;
      e.preventDefault();
      held = step;
      wake();
    };
    const release = () => { held = 0; };

    place(false);
    addEventListener("scroll", wake, { passive: true });
    addEventListener("keydown", press);
    addEventListener("keyup", release);
    addEventListener("blur", release);
    return () => {
      cancelAnimationFrame(id);
      removeEventListener("scroll", wake);
      removeEventListener("keydown", press);
      removeEventListener("keyup", release);
      removeEventListener("blur", release);
    };
  }, [road, calm]);

  // The road runs sideways, so sideways swipes and trackpad moves should walk it too.
  const swipe = useRef(null);
  const startSwipe = (e) => { swipe.current = e.pointerType === "touch" ? { x: e.clientX, time: e.timeStamp, speed: 0 } : null; };
  const moveSwipe = (e) => {
    const from = swipe.current;
    if (!from) return;
    const distance = from.x - e.clientX;
    scrollBy({ top: distance, behavior: "instant" });
    swipe.current = { x: e.clientX, time: e.timeStamp, speed: distance / Math.max(e.timeStamp - from.time, 1) };
  };
  const endSwipe = () => {
    if (swipe.current) scrollBy({ top: swipe.current.speed * 260, behavior: "smooth" });
    swipe.current = null;
  };
  const onWheel = (e) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) scrollBy({ top: e.deltaX, behavior: "instant" });
  };

  // Tabbing to a link walks to it.
  const onFocus = (e) => {
    const stop = e.target.matches(":focus-visible") && e.target.closest("[data-stop]");
    if (stop) scrollTo({ top: road.places[stop.dataset.stop] });
  };

  return (
    <div className="relative" style={{ height: `calc(${road.length}px + 100lvh)` }}>
      {LINKS.map(([, id]) => <span key={id} id={id} className="absolute" style={{ top: road.places[id] ?? 0 }} />)}
      <div
        ref={stageRef} data-zone={zone ?? "web"} data-still={paused || undefined} className="stage"
        onWheel={onWheel} onFocus={onFocus} onPointerDown={startSwipe} onPointerMove={moveSwipe} onPointerUp={endSwipe} onPointerCancel={() => { swipe.current = null; }}
      >
        <Scenery />
        <header className="bar">
          <a href="#" aria-label="Back to the start" className="flex items-center gap-2"><Sprite name="me" className="face" /><span className="hidden sm:inline">Arzaka Raffan</span></a>
          <nav aria-label="Main">
            <ul className="flex gap-4 sm:gap-7">
              {LINKS.map(([label, id]) => <li key={id}><a href={`#${id}`} aria-current={zone === id ? "true" : undefined} className="bar-link">{label}</a></li>)}
            </ul>
          </nav>
        </header>
        <main>
          <ul ref={trackRef} data-depth="1" className="track">
            <li data-stop="hello" className="hello">
              <h1>Arzaka builds websites and small worlds.</h1>
              <p>Computer Science student at Universitas Indonesia, now automating commercial property claims at Asuransi Astra.</p>
              <p className="hint"><span className="for-mouse">Scroll or hold the right arrow key to walk.</span><span className="for-touch">Swipe to walk.</span></p>
            </li>
            <Stops near={near} onOpen={setProject} />
          </ul>
        </main>
        <div ref={walkerRef} className="walker"><Sprite name="walker" /></div>
        <button type="button" onClick={() => setPaused(!paused)} className="pause">{paused ? "Play" : "Pause"}</button>
      </div>
      {project && <Closer project={project} still={paused || calm} onClose={() => setProject(null)} />}
    </div>
  );
}
