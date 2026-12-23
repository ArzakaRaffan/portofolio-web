// Backdrop layers. Each one repeats a tile, and World.jsx slides it at its own depth.
function Layer({ id, tile, height, depth, path, className }) {
  return (
    <svg data-depth={depth} data-tile={tile} height={height} style={{ width: `calc(100% + ${tile * 2}px)`, "--tile": `${tile}px` }} className={`layer ${className}`} shapeRendering="crispEdges">
      <pattern id={id} width={tile} height={height} patternUnits="userSpaceOnUse"><path d={path} fill="currentColor" /></pattern>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** Outline of a row of blocky columns, from [width, height] pairs. */
const skyline = (base, columns) => `M0 ${base}${columns.map(([w, h]) => `V${base - h}h${w}`).join("")}V${base}z`;

const HILLS = skyline(240, [[80, 60], [60, 90], [60, 120], [100, 150], [140, 170], [80, 150], [60, 120], [80, 90], [120, 70], [60, 100], [80, 130], [120, 140], [80, 110], [80, 80]]);
const BUSHES = skyline(130, [[60, 30], [40, 50], [80, 70], [120, 80], [60, 60], [40, 40], [140, 20], [40, 40], [60, 60], [100, 70], [60, 50], [40, 30], [160, 20]]);
const CLOUDS = "M640 70v-20h30v-20h40v-20h70v20h30v20h50v20zM820 170v-20h40v-20h90v20h50v20zM1240 110v-20h20v-20h50v-20h60v20h40v20h30v20z";
const TUFTS = "M40 10h10v10h-10zM50 20h10v10h-10zM210 60h10v10h-10zM300 20h10v10h-10zM290 10h10v10h-10zM450 70h10v10h-10zM460 60h10v10h-10z";
const STARS = [[12, 14], [23, 32], [31, 9], [44, 22], [52, 40], [61, 12], [70, 34], [88, 18], [94, 38], [6, 44]];

export function Scenery() {
  return (
    <div aria-hidden="true">
      <div className="stars">{STARS.map(([left, top]) => <i key={left} style={{ left: `${left}%`, top: `${top}%` }} />)}</div>
      <div data-sun className="sun" />
      <div className="moon" />
      <Layer id="clouds" tile={1600} height={180} depth={0.08} path={CLOUDS} className="clouds" />
      <Layer id="hills" tile={1200} height={240} depth={0.2} path={HILLS} className="hills" />
      <Layer id="bushes" tile={1000} height={130} depth={0.45} path={BUSHES} className="bushes" />
      <div className="ground"><Layer id="tufts" tile={520} height={90} depth={1} path={TUFTS} className="tufts" /></div>
    </div>
  );
}
