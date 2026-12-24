import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Netflix, Settings, Spotify, Steam } from "./Apps";
import { Chess } from "./Chess";
import { Terminal } from "./Terminal";
import { View } from "./View";
import { track } from "./ui";
import { logos } from "@/lib/logos";
import "../computer.css";

const APPS = { Spotify, Netflix, Steam, Chess, Terminal, Settings };
const IDLE = 2 * 60 * 1000; // until the screen saver starts

const CatMark = () => (
  <svg viewBox="0 0 12 10" className="catmark" aria-hidden="true">
    <path fillRule="evenodd" d="M1 0h2v1h1v1h4V1h1V0h2v3h1v6h-1v1H1V9H0V3h1zM3 5v2h1V5zM8 5v2h1V5z" />
  </svg>
);

const Logo = ({ app }) => (
  <svg viewBox="0 0 24 24" className="logo" fill={logos[app].hex} aria-hidden="true"><path d={logos[app].path} /></svg>
);

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);
  return (
    <time className="clock">
      <span>{now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</span>
      <span>{now.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
    </time>
  );
}

/** The cat naps its way across the screen until you touch something. */
function Saver({ onWake }) {
  const ref = useRef(null);
  useEffect(() => {
    const before = document.activeElement;
    ref.current.focus();
    return () => before.focus();
  }, []);
  return (
    <button ref={ref} type="button" className="saver" aria-label="Wake the computer" onClick={onWake} onKeyDown={(e) => { e.preventDefault(); onWake(); }}>
      <span className="across"><span className="along"><i /></span></span>
    </button>
  );
}

function Window({ app, order, hidden, desk, onFront, onHide, onClose }) {
  const ref = useRef(null);
  const grab = useRef(null);
  const [at, setAt] = useState(null);
  const Content = APPS[app];

  // Keeps the whole title bar inside the screen, or there would be no way to drag it back
  const drag = (e) => {
    if (!grab.current) return;
    const { offsetWidth, offsetParent } = ref.current;
    const clamp = (value, most) => Math.min(Math.max(value, 0), most);
    setAt({
      left: clamp(e.clientX - grab.current.x, offsetParent.clientWidth - offsetWidth),
      top: clamp(e.clientY - grab.current.y, offsetParent.clientHeight - 90),
    });
  };
  const hold = (e) => {
    if (e.target.closest("button")) return;
    grab.current = { x: e.clientX - ref.current.offsetLeft, y: e.clientY - ref.current.offsetTop };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const close = () => {
    const duration = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 140;
    ref.current.animate({ opacity: 0, scale: 0.95 }, { duration, fill: "forwards" }).onfinish = onClose;
  };

  return (
    <section ref={ref} aria-label={app} hidden={hidden} onPointerDown={onFront} className={`window ${app.toLowerCase()}`} style={{ ...at, zIndex: order + 1 }}>
      <header onPointerDown={hold} onPointerMove={drag} onLostPointerCapture={() => { grab.current = null; }}>
        <Logo app={app} /><h2>{app}</h2>
        <button type="button" onClick={onHide} aria-label={`Minimize ${app}`}><svg viewBox="0 0 12 12"><path d="M2 6h8" /></svg></button>
        <button type="button" onClick={close} aria-label={`Close ${app}`} className="close"><svg viewBox="0 0 12 12"><path d="M2 2l8 8M10 2l-8 8" /></svg></button>
      </header>
      <div className="content"><Content {...desk} /></div>
    </section>
  );
}

function Desktop({ onLeave }) {
  // Open apps, the one in front last
  const [open, setOpen] = useState([]);
  const [hidden, setHidden] = useState([]);
  const [menu, setMenu] = useState(false);
  const [asleep, setAsleep] = useState(false);
  const [wallpaper, setWallpaper] = useState(() => localStorage.getItem("wallpaper") ?? "suit");

  useEffect(() => {
    if (asleep) return;
    let timer;
    const restart = () => { clearTimeout(timer); timer = setTimeout(() => setAsleep(true), IDLE); };
    const signs = ["pointermove", "pointerdown", "keydown", "wheel"];
    signs.forEach((sign) => addEventListener(sign, restart));
    restart();
    return () => { clearTimeout(timer); signs.forEach((sign) => removeEventListener(sign, restart)); };
  }, [asleep]);

  const show = (app) => {
    setOpen((apps) => [...apps.filter((name) => name !== app), app]);
    setHidden((apps) => apps.filter((name) => name !== app));
    setMenu(false);
  };
  const hide = (app) => setHidden((apps) => [...apps, app]);
  const close = (app) => setOpen((apps) => apps.filter((name) => name !== app));
  const front = open.filter((app) => !hidden.includes(app)).at(-1);
  // What the apps may do with the computer itself
  const desk = {
    apps: Object.keys(APPS), onOpen: show, onLeave,
    wallpaper, onWallpaper: (key) => { localStorage.setItem("wallpaper", key); setWallpaper(key); },
    onSleep: () => setAsleep(true),
  };

  return (
    <div className="desktop" data-wallpaper={wallpaper} onPointerDown={(e) => { if (!e.target.closest(".start, .paw")) setMenu(false); }}>
      <div className="space">
        <ul className="icons">
          {Object.keys(APPS).map((app) => (
            <li key={app}><button type="button" onClick={() => show(app)} {...track("Open app", app)}><Logo app={app} /><span>{app}</span></button></li>
          ))}
        </ul>
        <i className="stroll" />
        {/* Fixed order, so bringing one forward does not rebuild it */}
        {Object.keys(APPS).filter((app) => open.includes(app)).map((app) => (
          <Window key={app} app={app} order={open.indexOf(app)} hidden={hidden.includes(app)} desk={desk} onFront={() => app !== front && show(app)} onHide={() => hide(app)} onClose={() => close(app)} />
        ))}
        {menu && (
          <div className="start">
            <p><CatMark /> Meong OS</p>
            {Object.keys(APPS).map((app) => <button key={app} type="button" onClick={() => show(app)}><Logo app={app} />{app}</button>)}
            <button type="button" onClick={onLeave} className="off">Shut down</button>
          </div>
        )}
      </div>
      <div className="taskbar">
        <button type="button" className="paw" aria-label="Start" aria-expanded={menu} onClick={() => setMenu(!menu)}><CatMark /></button>
        {Object.keys(APPS).map((app) => (
          <button key={app} type="button" aria-label={app} data-open={open.includes(app) || undefined} data-front={app === front || undefined} onClick={() => (app === front ? hide(app) : show(app))}><Logo app={app} /></button>
        ))}
        <Clock />
      </div>
      {asleep && <Saver onWake={() => setAsleep(false)} />}
    </div>
  );
}

/** Sitting down at the desk: the room comes closer until the screen is in front of you. */
export default function Computer({ room, onLeave }) {
  const dialog = useRef(null);
  const chair = useRef(null);
  const leaving = useRef(false);
  const [booted, setBooted] = useState(false);

  // The close view starts exactly on top of the small one, then grows to fill the browser.
  const fly = (direction) => {
    const from = room.current.querySelector(".scene").getBoundingClientRect();
    const to = chair.current.querySelector(".scene").getBoundingClientRect();
    const scale = from.width / to.width;
    const timing = { duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1100, easing: "cubic-bezier(0.6, 0, 0.2, 1)", fill: "both", direction };
    chair.current.querySelectorAll(".near").forEach((part) => part.animate({ opacity: [0, 0, 1], offset: [0, 0.3, 0.8] }, timing));
    chair.current.querySelector(".display").animate({ opacity: [1, 1, 0], offset: [0, 0.8, 1] }, timing);
    chair.current.querySelector(".me").animate({ opacity: [1, 0, 0], offset: [0, 0.4, 1] }, timing);
    return chair.current.animate({ transform: [`translate(${from.left - to.left * scale}px, ${from.top - to.top * scale}px) scale(${scale})`, "none"] }, timing);
  };

  useLayoutEffect(() => {
    const element = dialog.current;
    element.showModal();
    // Otherwise the first button gets it, which is the cat
    element.focus();
    const flight = fly("normal");
    // A filled animation would keep the last frame and hide later measurements
    flight.onfinish = () => flight.cancel();
    // Closing hands the focus back to the page
    return () => element.close();
  }, []);

  const leave = () => {
    if (leaving.current) return;
    leaving.current = true;
    fly("reverse").onfinish = onLeave;
  };

  return (
    <dialog ref={dialog} tabIndex={-1} aria-label="My computer" className="pov" onCancel={(e) => { e.preventDefault(); leave(); }}>
      <div ref={chair} className="chair">
        <div className="scene"><View><i className="display" /><i className="glow" /><i className="me" /></View></div>
        <div className="table near"><i className="keys" /></div>
        <div className="monitor near">
          <div className="screen">
            {booted ? <Desktop onLeave={leave} /> : (
              <div className="boot" role="status">
                <CatMark />
                <p>Meong OS</p>
                <span className="bar"><span onAnimationEnd={() => setBooted(true)} /></span>
                <p className="tip">Waking up the cat</p>
              </div>
            )}
          </div>
          <p className="brand"><CatMark /> miaw</p>
        </div>
      </div>
      <button type="button" onClick={leave} className="stand-up">Back to the room</button>
    </dialog>
  );
}
