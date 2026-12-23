"use client";
import { useEffect, useRef, useState } from "react";

const W = 1600;
const GROUND = 298;

// Fixed noise, so server and browser draw the same trees. Round what comes out: sin differs in the last digits.
const noise = (n) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };

/** Closed outline of a forest seen from far away: a row of rounded crowns. */
function treeline(top, crown, seed) {
  let path = `M0 ${GROUND} V${top}`;
  for (let x = 0, i = 0; x < W; x += crown, i++) {
    const rise = Math.round(crown * (0.5 + noise(seed + i) * 0.7));
    path += ` q${crown / 2} ${-rise} ${crown} 0`;
  }
  return `${path} V${GROUND} Z`;
}

const FAR_TREES = treeline(262, 46, 3);
const MID_TREES = treeline(282, 58, 40);

// [x, scale]
const ROUND_TREES = [[70, 1.1], [196, 0.85], [520, 0.95], [590, 0.75], [1010, 0.8], [1300, 1.05], [1420, 0.85], [1530, 1.15]];
const RAIN_TREES = [[300, 1.15], [1385, 0.95]];
const STARS = [[90, 40], [210, 96], [330, 30], [470, 80], [560, 26], [640, 104], [720, 48], [880, 30], [1050, 70], [1130, 28], [1240, 88], [1350, 36], [1460, 100], [1550, 50]];
const GLINTS = [[60, 352, 70], [190, 392, 46], [330, 366, 90], [470, 404, 54], [560, 350, 40], [660, 372, 66], [850, 398, 84], [930, 354, 50], [1010, 378, 70], [1120, 402, 48], [1240, 396, 80], [1390, 382, 60], [1500, 404, 74]];
const TOWER_PANES = [
  [712, 214, 34], [728, 226, 20], [716, 256, 16],
  [774, 160, 40], [790, 150, 22], [782, 212, 30], [798, 196, 26], [772, 246, 18],
  [844, 188, 24], [858, 204, 34], [848, 240, 18],
];

function RoundTree({ x, scale }) {
  return (
    <g transform={`translate(${x} ${GROUND}) scale(${scale})`}>
      <g className="sway">
        <path className="fill-deep" d="M-4 0 L-2 -44 H2 L4 0Z" />
        <path className="fill-near" d="M0 -100 C22 -102 34 -84 30 -70 C44 -60 38 -34 18 -34 H-18 C-38 -34 -44 -58 -30 -70 C-34 -86 -20 -102 0 -100Z" />
        <path className="fill-mid" d="M-4 -94 C10 -94 16 -84 12 -76 C2 -68 -12 -66 -24 -58 C-34 -62 -24 -72 -24 -76 C-24 -88 -14 -94 -4 -94Z" />
      </g>
    </g>
  );
}

/** Wide umbrella crown, the kind that shades the campus roads. */
function RainTree({ x, scale }) {
  return (
    <g transform={`translate(${x} ${GROUND}) scale(${scale})`}>
      <path className="stroke-deep" fill="none" strokeWidth="6" d="M0 0 V-40 M0 -36 L-34 -76 M0 -40 L6 -84 M0 -32 L38 -72" />
      <g className="sway">
        <path className="fill-near" d="M-92 -76 C-96 -100 -62 -112 -48 -108 C-34 -128 16 -130 32 -110 C58 -118 94 -102 90 -78 C60 -66 -60 -66 -92 -76Z" />
        <path className="fill-mid" d="M-80 -88 C-74 -102 -56 -104 -44 -100 C-28 -118 6 -118 18 -104 C-10 -102 -50 -98 -80 -88Z" />
      </g>
    </g>
  );
}

/** The UI library: granite towers growing out of a grass mound. */
function Library() {
  return (
    <g id="library">
      <path className="fill-stone" d="M690 298 L702 192 L738 182 L752 298Z M748 298 L762 138 L808 124 L826 298Z M822 298 L834 168 L872 158 L890 298Z" />
      <path className="fill-shade" d="M722 298 L724 186 L738 182 L752 298Z M790 298 L790 129 L808 124 L826 298Z M858 298 L858 162 L872 158 L890 298Z" />
      {TOWER_PANES.map(([x, y, h]) => <rect key={`${x}-${y}`} x={x} y={y} width="4" height={h} className="fill-pane" />)}
      <path className="fill-near" d="M612 298 C660 296 690 262 748 258 C800 254 822 276 872 268 C912 262 930 286 958 298Z" />
      <path className="fill-mid" d="M640 294 C674 288 698 268 746 264 C776 262 790 268 804 274 C750 274 700 284 640 294Z" />
    </g>
  );
}

/** The rectorate, with its stacked brick roof. */
function Rectorate() {
  const columns = [1104, 1126, 1148, 1184, 1206, 1228];
  return (
    <g>
      <rect className="fill-stone" x="1092" y="232" width="156" height="66" />
      <rect className="fill-shade" x="1092" y="232" width="156" height="9" />
      {columns.map((x) => <rect key={x} className="fill-pane" x={x} y="248" width="9" height="34" />)}
      <rect className="fill-pane" x="1163" y="258" width="14" height="40" />
      <path className="fill-brick" d="M1072 234 L1118 196 H1222 L1268 234Z" />
      <rect className="fill-stone" x="1132" y="182" width="76" height="14" />
      <path className="fill-brick" d="M1116 184 L1150 150 H1190 L1224 184Z M1156 150 L1170 108 L1184 150Z" />
      <path fill="#000" opacity="0.14" d="M1170 108 L1184 150 H1190 L1224 184 H1190 L1172 150Z M1190 196 H1222 L1268 234 H1214Z" />
    </g>
  );
}

/** Red arch bridge over the lake. */
function Bridge() {
  const hangers = [1310, 1350, 1390, 1430, 1470, 1510, 1550];
  // Height of the arch at x, for the parabola from (1264, 356) up to 286 and back down at 1596.
  const archY = (x) => 286 + 70 * ((x - 1430) / 166) ** 2;
  return (
    <g>
      <path className="fill-near" d="M1170 330 C1200 332 1214 366 1262 370 C1296 370 1300 340 1330 330Z" />
      <path className="stroke-brick" fill="none" strokeWidth="7" d="M1264 356 Q1430 216 1596 356" />
      {hangers.map((x) => <path key={x} className="stroke-brick" strokeWidth="2.5" d={`M${x} ${archY(x)} V356`} />)}
      <rect className="fill-brick" x="1252" y="354" width="348" height="8" />
    </g>
  );
}

function BusWheel({ x }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <circle r="9" fill="#14261f" />
      <g className="wheel">
        <circle r="4.5" fill="#dfe8e3" />
        <path d="M-4 0 H4 M0 -4 V4" stroke="#14261f" strokeWidth="1.5" />
      </g>
    </g>
  );
}

/** Bikun, the yellow campus bus. Remounting the inner group replays the hop. */
function Bus() {
  const [honks, setHonks] = useState(0);
  const [talking, setTalking] = useState(false);

  useEffect(() => {
    if (!honks) return;
    setTalking(true);
    const id = setTimeout(() => setTalking(false), 1400);
    return () => clearTimeout(id);
  }, [honks]);

  return (
    <g className="drive">
      <g transform="translate(0 306)">
        <g {...clickable("Honk the campus bus", () => setHonks((n) => n + 1))}>
          <g key={honks} className={honks ? "hop" : undefined}>
            <rect className="hit" x="-6" y="-62" width="154" height="78" rx="8" fill="transparent" />
            <path className="fill-bus" d="M4 -54 H126 Q136 -54 138 -42 L141 -16 V0 H0 V-48 Q0 -54 4 -54Z" />
            <path fill="#14261f" d="M8 -46 H30 V-26 H8Z M34 -46 H56 V-26 H34Z M60 -46 H82 V-26 H60Z M112 -46 H126 Q130 -46 131 -40 L133 -24 H112Z" />
            <path fill="#fff" opacity="0.35" d="M14 -46 H22 L14 -26 H8 V-32Z M40 -46 H48 L40 -26 H34 V-32Z M66 -46 H74 L66 -26 H60 V-32Z" />
            <rect x="87" y="-46" width="20" height="44" rx="1" fill="#14261f" opacity="0.75" />
            <path stroke="#ffc42e" strokeWidth="1.5" d="M97 -46 V-2" />
            <rect x="0" y="-18" width="84" height="4" fill="#fff" />
            <rect x="135" y="-13" width="6" height="6" fill="#fff" />
          </g>
          <BusWheel x={26} />
          <BusWheel x={120} />
        </g>
        {talking && (
          <g>
            <path fill="#14261f" d="M58 -104 H138 Q144 -104 144 -98 V-82 Q144 -76 138 -76 H112 L104 -67 L100 -76 H58 Q52 -76 52 -82 V-98 Q52 -104 58 -104Z" />
            <text x="98" y="-85" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="700">tin tin!</text>
          </g>
        )}
      </g>
    </g>
  );
}

/** Props that make an svg group work as a real button, keyboard included. */
const clickable = (label, onPress) => ({
  role: "button",
  tabIndex: 0,
  "aria-label": label,
  onClick: onPress,
  onKeyDown: (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    onPress();
  },
});

export function Campus() {
  const svgRef = useRef(null);
  const rippleId = useRef(0);
  const [night, setNight] = useState(false);
  const [paused, setPaused] = useState(false);
  const [ripples, setRipples] = useState([]);

  // On <html>, because night recolors the whole page and pause stops every loop.
  useEffect(() => { document.documentElement.toggleAttribute("data-night", night); }, [night]);
  useEffect(() => { document.documentElement.toggleAttribute("data-paused", paused); }, [paused]);

  const addRipple = (e) => {
    const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(svgRef.current.getScreenCTM().inverse());
    setRipples((list) => [...list, { id: rippleId.current++, x: point.x, y: point.y }]);
  };

  return (
    <figure>
      <svg ref={svgRef} viewBox={`0 0 ${W} 420`} preserveAspectRatio="xMidYMax slice" className="campus block w-full select-none" role="group" aria-label="Drawing of the Universitas Indonesia campus by the lake">
        <defs>
          <linearGradient id="sky" x2="0" y2="1">
            <stop offset="0" stopColor="var(--paper)" />
            <stop offset="0.62" stopColor="var(--sky)" />
            <stop offset="1" stopColor="var(--haze)" />
          </linearGradient>
          <clipPath id="above-ground"><rect width={W} height={GROUND} /></clipPath>
          <clipPath id="on-lake"><rect y="330" width={W} height="90" /></clipPath>
        </defs>

        <rect width={W} height="300" fill="url(#sky)" />
        <g className="stars" aria-hidden="true">
          {STARS.map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.6" fill="#fff" />)}
        </g>

        <g clipPath="url(#above-ground)">
          <g {...clickable(night ? "Switch to day" : "Switch to night", () => setNight(!night))}>
            <rect className="hit" x="930" y="84" width="112" height="112" rx="8" fill="transparent" />
            <g className="sun"><circle cx="986" cy="140" r="44" className="fill-bus" /></g>
            <g className="moon">
              <circle cx="986" cy="140" r="34" fill="#f6ecc9" />
              <path fill="#dccf9f" d="M970 128 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M992 152 a9 9 0 1 0 18 0 a9 9 0 1 0 -18 0" />
            </g>
          </g>
        </g>

        <g aria-hidden="true" className="pointer-events-none">
          <path className="fill-mount" d="M0 298 L0 262 C90 250 160 196 226 168 L246 176 L262 166 C330 200 380 246 470 256 C560 262 600 240 650 226 C700 240 760 270 860 274 H1600 V298Z" />
          <g className="fill-cloud">
            <path className="drift" d="M360 150 h112 a14 14 0 0 0 0 -28 h-10 a26 26 0 0 0 -50 -8 a20 20 0 0 0 -34 10 h-18 a13 13 0 0 0 0 26Z" />
            <path className="drift" style={{ animationDelay: "-30s" }} d="M1290 128 h96 a12 12 0 0 0 0 -24 h-8 a22 22 0 0 0 -42 -8 a18 18 0 0 0 -30 10 h-16 a11 11 0 0 0 0 22Z" />
            <path className="drift" style={{ animationDelay: "-14s" }} d="M600 108 h64 a9 9 0 0 0 0 -18 h-6 a16 16 0 0 0 -31 -5 a13 13 0 0 0 -21 6 h-6 a8 8 0 0 0 0 17Z" />
          </g>
          <g className="fly stroke-deep" fill="none" strokeWidth="2">
            <path className="flap" d="M0 90 q7 -8 14 0 q7 -8 14 0" />
            <path className="flap" style={{ animationDelay: "-0.3s" }} d="M36 104 q6 -7 12 0 q6 -7 12 0" />
            <path className="flap" style={{ animationDelay: "-0.5s" }} d="M-30 110 q6 -7 12 0 q6 -7 12 0" />
          </g>
          <path className="fill-far" d={FAR_TREES} />
          <path className="fill-mid" d={MID_TREES} />
          <Rectorate />
          <Library />
          {RAIN_TREES.map(([x, scale]) => <RainTree key={x} x={x} scale={scale} />)}
          {ROUND_TREES.map(([x, scale]) => <RoundTree key={x} x={x} scale={scale} />)}
          <rect className="fill-near" y={GROUND} width={W} height="34" />
          <rect className="fill-road" y="300" width={W} height="20" />
          <path stroke="#fff" opacity="0.5" strokeWidth="1.5" strokeDasharray="22 26" d={`M0 310 H${W}`} />
        </g>

        <Bus />

        <g onClick={addRipple} className="cursor-pointer" clipPath="url(#on-lake)" aria-hidden="true">
          <rect className="fill-lake" y="330" width={W} height="90" />
          <use href="#library" transform="matrix(1 0 0 -0.5 0 479)" opacity="0.22" />
          {GLINTS.map(([x, y, w], i) => (
            <rect key={x} className="glint fill-glint" style={{ animationDelay: `${i * -1.3}s` }} x={x} y={y} width={w} height="2.5" rx="1.25" />
          ))}
          {ripples.map(({ id, x, y }) => (
            <ellipse key={id} className="ripple stroke-glint" fill="none" strokeWidth="2.5" cx={x} cy={y} rx="60" ry="15"
              onAnimationEnd={() => setRipples((list) => list.filter((r) => r.id !== id))} />
          ))}
          <g className="float">
            <g className="bob">
              <path fill="#fff" d="M700 372 L742 372 L732 386 H710Z M721 350 L735 371 H721Z" />
              <path fill="#c9ddd4" d="M721 350 L721 371 H708Z M721 372 H742 L732 386 H721Z" />
            </g>
          </g>
        </g>
        <g aria-hidden="true" className="pointer-events-none"><Bridge /></g>
      </svg>

      <figcaption className="frame flex items-center justify-between gap-6 pt-3 text-[14px] text-ink-2">
        <span>UI campus in Depok, roughly. Try the sun, the bus, and the water.</span>
        <button type="button" onClick={() => setPaused(!paused)} className="-my-2 shrink-0 py-3 font-semibold text-leaf hover:underline motion-reduce:hidden">
          {paused ? "Play" : "Pause"}
        </button>
      </figcaption>
    </figure>
  );
}
