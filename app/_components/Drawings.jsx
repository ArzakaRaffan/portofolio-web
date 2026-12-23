const after = (seconds) => ({ animationDelay: `${seconds}s` });

function Gamepad() {
  return (
    <>
      <path className="fill-near" d="M26 18 H70 C86 18 92 34 92 48 C92 62 78 64 72 54 L68 48 H28 L24 54 C18 64 4 62 4 48 C4 34 10 18 26 18Z" />
      <path className="press fill-paper" d="M24 26 h7 v6 h6 v7 h-6 v6 h-7 v-6 h-6 v-7 h6Z" />
      <circle className="press fill-bus" style={after(0.8)} cx="66" cy="39" r="4.5" />
      <circle className="press fill-bus" style={after(1.3)} cx="76" cy="31" r="4.5" />
    </>
  );
}

function Chalkboard() {
  return (
    <>
      <path className="stroke-shade" strokeWidth="4" d="M30 52 L22 70 M66 52 L74 70" />
      <rect className="fill-deep stroke-shade" strokeWidth="4" x="8" y="6" width="80" height="50" rx="2" />
      <path fill="none" stroke="#fff" strokeWidth="1.5" opacity="0.6" d="M20 14 V48 H78" />
      <path className="plot stroke-bus" fill="none" strokeWidth="3" pathLength="1" d="M22 44 C38 44 40 20 50 20 C60 20 60 38 76 18" />
    </>
  );
}

// Nodes in the order an in-order walk visits them.
const TREE_NODES = [[12, 60], [24, 37], [36, 60], [48, 14], [60, 60], [72, 37], [84, 60]];

function Tree() {
  return (
    <>
      <path className="stroke-shade" fill="none" strokeWidth="2.5" d="M12 60 L24 37 L48 14 L72 37 L84 60 M24 37 L36 60 M72 37 L60 60" />
      {TREE_NODES.map(([x, y], i) => <circle key={x} className="visit fill-near" style={after(i * 0.8)} cx={x} cy={y} r="6.5" />)}
    </>
  );
}

// [x, tube length]
const TUBES = [[20, 46], [44, 38], [68, 30]];

function Angklung() {
  return (
    <>
      <path className="stroke-deep" strokeWidth="4" d="M10 6 V68 M86 6 V68 M6 12 H90 M6 66 H90" />
      {TUBES.map(([x, length], i) => (
        <g key={x} className="shake" style={after(i * 0.35)}>
          <rect className="fill-bus" x={x} y="14" width="10" height={length} rx="3" />
          <path className="stroke-brick" strokeWidth="2" d={`M${x} ${length - 2} h10 M${x} 24 h10`} />
        </g>
      ))}
    </>
  );
}

function Bunting() {
  const flags = [["fill-near", 12, 17], ["fill-bus", 31, 22], ["fill-brick", 50, 22], ["fill-near", 69, 17]];
  return (
    <>
      <rect className="fill-paper stroke-shade" strokeWidth="3" x="16" y="42" width="26" height="24" />
      <rect className="fill-paper stroke-shade" strokeWidth="3" x="52" y="42" width="28" height="24" />
      <path className="fill-mid" d="M20 62 L28 50 L38 62Z" />
      <circle className="fill-mid" cx="66" cy="54" r="6" />
      <path className="stroke-deep" fill="none" strokeWidth="2" d="M4 10 Q48 32 92 10" />
      {flags.map(([color, x, y], i) => <path key={x} className={`shake ${color}`} style={after(i * 0.2)} d={`M${x} ${y} h15 l-7.5 16Z`} />)}
    </>
  );
}

function Article() {
  const lines = [[46, 34], [46, 42], [18, 52], [18, 60]];
  return (
    <>
      <rect className="fill-stone stroke-shade" strokeWidth="3" x="10" y="4" width="76" height="66" rx="2" />
      <rect className="fill-deep" x="18" y="13" width="60" height="9" />
      <rect className="fill-mid" x="18" y="29" width="22" height="17" />
      {lines.map(([x, y], i) => <rect key={y} className="typed fill-near" style={after(i * 0.9)} x={x} y={y - 3} width={78 - x} height="3" />)}
    </>
  );
}

const DRAWINGS = { gamepad: Gamepad, chalkboard: Chalkboard, tree: Tree, angklung: Angklung, bunting: Bunting, article: Article };

/** Small moving picture for an experience entry; `name` matches `drawing` in lib/data.js. */
export function Drawing({ name }) {
  const Shape = DRAWINGS[name];
  return (
    <svg viewBox="0 0 96 74" className="h-[62px] w-20 shrink-0" aria-hidden="true">
      <Shape />
    </svg>
  );
}
