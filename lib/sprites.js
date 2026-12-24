// Pixel drawings on a 40 x 40 grid, built from a few shapes. Each sprite is a list of frames that loop.
export const GRID = 40;

export const palette = {
  ink: "#2c3768", white: "#fffaf2", cloud: "#d8def0", grey: "#9ea9ca", slate: "#5d6a9c",
  red: "#ef5a41", wine: "#b23a33", orange: "#ff9145", yellow: "#ffd552", gold: "#e3a02c",
  green: "#4cba80", forest: "#28805c", sky: "#a6dbff", blue: "#4f83f1", navy: "#2f4fae",
  pink: "#f7a6c4", rose: "#d8668f", purple: "#8f6fe0", grape: "#5b3fa8",
  skin: "#dfa273", tan: "#bd7b4f", hair: "#33262a", wood: "#b9733f", bark: "#7c4727",
  astra: "#125aa4", rei: "#0a2d7a", amber: "#ffae34", lime: "#c5c60d", teal: "#27b4c2",
  denim: "#3b6fae", coral: "#d64f4b", royal: "#1f27a6", scarlet: "#ee2430", steel: "#8fb0d6", dusk: "#3d5c8e", garena: "#e4202a",
  receipt: "#1fd65f", paper: "#f6f6f3", mint: "#8fe6b3", coal: "#0f1311", cream: "#f5e6c8", sand: "#e3cb9c", band: "#e2574c", night: "#1a2031", salmon: "#e8979a",
  shadow: "rgba(70, 92, 170, 0.2)",
};

/** Draws one frame. Every shape takes a color and, last, an optional color it may paint over (for shading). */
function frame(paint) {
  const cells = Array(GRID * GRID).fill(null);
  const at = (x, y) => (x >= 0 && y >= 0 && x < GRID && y < GRID ? cells[y * GRID + x] : null);
  const put = (x, y, color, over) => {
    if (x < 0 || y < 0 || x >= GRID || y >= GRID) return;
    if (over && at(x, y) !== over) return;
    cells[y * GRID + x] = color;
  };
  const fill = (inside, color, over) => {
    for (let y = 0; y < GRID; y++) for (let x = 0; x < GRID; x++) if (inside(x, y)) put(x, y, color, over);
  };
  const pen = {
    rect: (x, y, w, h, color, over) => fill((cx, cy) => cx >= x && cx < x + w && cy >= y && cy < y + h, color, over),
    // Rectangle with the four corner pixels cut off
    box: (x, y, w, h, color, over) => fill((cx, cy) => cx >= x && cx < x + w && cy >= y && cy < y + h
      && !((cx === x || cx === x + w - 1) && (cy === y || cy === y + h - 1)), color, over),
    oval: (cx, cy, rx, ry, color, over) => fill((x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1, color, over),
    poly: (points, color, over) => fill((x, y) => {
      let inside = false;
      points.forEach(([x1, y1], i) => {
        const [x2, y2] = points[(i + 1) % points.length];
        if ((y1 > y) !== (y2 > y) && x <= ((x2 - x1) * (y - y1)) / (y2 - y1) + x1) inside = !inside;
      });
      return inside;
    }, color, over),
    line: (x1, y1, x2, y2, color, over) => {
      const steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1), 1);
      for (let i = 0; i <= steps; i++) put(Math.round(x1 + ((x2 - x1) * i) / steps), Math.round(y1 + ((y2 - y1) * i) / steps), color, over);
    },
    dots: (points, color) => points.forEach(([x, y]) => put(x, y, color)),
    // Drawing typed out as text. Letters without a color stay empty, so parts can come in one after another.
    art: (x, y, rows, colors) => rows.forEach((row, dy) => [...row].forEach((letter, dx) => { if (colors[letter]) put(x + dx, y + dy, colors[letter]); })),
    // Dark edge around everything drawn so far, except the shadow on the ground
    outline: () => {
      const solid = (x, y) => at(x, y) && at(x, y) !== "shadow";
      const edge = [];
      for (let y = 0; y < GRID; y++) for (let x = 0; x < GRID; x++) {
        if (!solid(x, y) && (solid(x - 1, y) || solid(x + 1, y) || solid(x, y - 1) || solid(x, y + 1))) edge.push([x, y]);
      }
      pen.dots(edge, "ink");
    },
  };
  paint(pen);
  return cells;
}

const frames = (count, paint) => Array.from({ length: count }, (_, i) => frame((pen) => paint(pen, i)));

// Logos drawn by hand, one letter per pixel. The letters give the order in which the parts are drawn.
const astraRing = [
  "..................baaaaa..............",
  "..............bbbbbaaaaaaaaa..........",
  "............bbbbbbbaaaaaaaaaaa........",
  "..........bbbbbbbbbaaaaaaaaaaaaa......",
  "........bbbbbbbbbbbaaaaaaaaaaaaaa.....",
  ".......bbbbbbbbb..........aaaaaaaa....",
  "......bbbbbbb...............aaaaaa....",
  ".....bbbbbb...................aaaa....",
  "....bbbbbb........hgggggggg.....aa....",
  "...cccbbb.......hhhggggggggggg........",
  "..cccccc........hhhgggggggggggff......",
  "..ccccc.........hhhggg..gggggffff.....",
  ".ccccc.........................fffff..",
  ".ccccc..........................ffff..",
  ".cccc............................ffff.",
  "ccccc.............................fff.",
  "ccccc.............................ffff",
  "cccc...............................fff",
  "cccc...............................fff",
  "cccc...............................fff",
  "ccccc.............................ffff",
  ".cccc............................ffff.",
  ".ccccc..........................fffff.",
  "..ccccc........................fffff..",
  "..ccccdd......................eeffff..",
  "...cdddddd..................eeeeeef...",
  "....dddddddd..............eeeeeeee....",
  ".....ddddddddd..........eeeeeeeee.....",
  "......dddddddddddddeeeeeeeeeeeee......",
  "........dddddddddddeeeeeeeeeee........",
  "..........dddddddddeeeeeeeee..........",
  "............dddddddeeeeeee............",
  "...............ddddeeee...............",
];
const astraSmile = [
  "..................##",
  ".................####",
  ".................####",
  "................####",
  "###............####",
  ".####.........####",
  "..####.......####",
  "....####...####",
  "......########",
  "........####",
];
const reiLetters = [
  "RRRRRRR....EEEEEE....III..",
  "RRRRRRRR...EEEEEE....III..",
  "......RRR..EEEEEE....III..",
  ".......RR..EEE.......III..",
  "......RRR..EEE.......III..",
  "RRRRRRRR...EEEEEE....III..",
  "RRRRRRR....EEEEEE....III..",
  "RRRRRRR....EEEEEE....III..",
  "RRR.RRRR...EEE.......III..",
  "RRR..RRR...EEE......IIIII.",
  "RRR..RRRR..EEEEEE..IIIIIII",
  "RRR...RRR..EEEEEE..IIIIIII",
  "RRR...RRR..EEEEEE..IIIIIII",
];
const ruangguruWord = [
  "aaa.aa.bb..bb..cccc..ddddd...eeeee",
  ".aaaaa.bb..bb.cc..cc.dddddd.ee..ee",
  ".aa..a.bb..bb.....cc.dd..dd.ee..ee",
  ".aa....bb..bb.....cc.dd..dd.ee..ee",
  ".aa....bb..bb..ccccc.dd..dd.ee..ee",
  ".aa....bb..bb.cc..cc.dd..dd.ee..ee",
  ".aa....bb..bb.cc..cc.dd..dd..eeee.",
  ".aa....bb..bb.cc..cc.dd..dd.ee....",
  ".aa....bb..bb.cc..cc.dd..dd.ee....",
  ".aa....bbbbbb.cccccc.dd..dd..eeee.",
  "aaaa....bbb.b..ccc.c.dd..dd.eeeeee",
  "............................ee..ee",
  ".fffff.gg..gg.hhh.hh.ii..ii.ee..ee",
  "ff..ff.gg..gg..hhhhh.ii..ii.ee..ee",
  "ff..ff.gg..gg..hh..h.ii..ii.eeeeee",
  "ff..ff.gg..gg..hh....ii..ii..eeee.",
  "ff..ff.gg..gg..hh....ii..ii.......",
  "ff..ff.gg..gg..hh....ii..ii.......",
  ".ffff..gg..gg..hh....ii..ii.......",
  "ff.....gg..gg..hh....ii..ii.......",
  "ff.....gg..gg..hh....ii..ii.......",
  ".ffff..gggggg..hh....iiiiii.......",
  "ffffff..ggg.g.hhhh....iii.ijjjjjjj",
  "ff..ff............................",
  "ff..ff............................",
  "ff..ff............................",
  "ffffff............................",
  ".ffff.............................",
];
const makaraHalf = [
  "............######",
  ".........#.#######",
  ".......##.###..###",
  ".....###.###...###",
  "....###.####...###",
  "...####.####...###",
  "..#.###.#####..###",
  "..##.###.#####.###",
  ".###.####.########",
  ".####.####..######",
  "#.####.#####..####",
  "##.####..#####..##",
  "###..#####..####.#",
  "#####..######..#.#",
  "#######....####..#",
  "#.########....##.#",
  "##...#######...#.#",
  "####......###..#.#",
  "#######....###.###",
  ".######.....##.###",
  "###...#....###..##",
  "####......####.###",
  ".####....####..###",
  ".#...#..#####.####",
  "..####.....#######",
  "..#####......#####",
  "...###..####...###",
  "......######...###",
  "...#########.#####",
  "....##############",
  ".....####......###",
  "......######...#.#",
  ".......######..#.#",
  ".........#####.###",
  "...........#######",
  ".............#####",
];
const budayaPin = [
  "...........#######...........",
  "........#############........",
  "......#################......",
  ".....######.......######.....",
  "....####.............####....",
  "...####...............####...",
  "..####.................####..",
  "..###...................###..",
  ".####...................####.",
  ".###.....................###.",
  ".###.....................###.",
  "####.....................####",
  "###.......................###",
  "###.......................###",
  "###.......................###",
  "###.......................###",
  "###.......................###",
  "####.....................####",
  ".###.....................###.",
  ".###.....................###.",
  ".####...................####.",
  "..###...................###..",
  "..####.................####..",
  "...####...............####...",
  "....####..............###....",
  ".....####..............#.....",
  "......####............c......",
  ".......####..........ccc.....",
  "........###.........cccc.....",
  ".........#..c......cccc......",
  "...........ccc....cccc.......",
  "...........cccc..cccc........",
  "............cccccccc.........",
  ".............cccccc..........",
  "..............cccc...........",
  "...............cc............",
];
const budayaPalette = [
  "........#####......",
  ".....##########....",
  "....############...",
  "...##############..",
  "..################.",
  ".##################",
  ".##################",
  "###################",
  "###################",
  "###################",
  "###################",
  "##################.",
  "#################..",
  "############.......",
  "###########........",
  ".##########........",
  ".###########.......",
  "..###########......",
  "...##########......",
  ".....########......",
  "........####.......",
];
const gelarKarya = [
  "#####.#####.##....#####.####.",
  "#####.##....##....#####.#####",
  "##....##....##....##.##.##.##",
  "##.##.####..##....##.##.##.##",
  "##..#.##....##....#####.####.",
  "#####.##....#####.##.##.##.##",
  "#####.#####.#####.##.##.##.##",
  ".............................",
  ".............................",
  ".............................",
  "##.##.#####.####..#...#.#####",
  "##.##.#####.#####.##.##.#####",
  "####..##.##.##.##.#####.##.##",
  "###...##.##.##.##..###..##.##",
  "####..#####.####....#...#####",
  "##.##.##.##.##.##...#...##.##",
  "##.##.##.##.##.##...#...##.##",
];
const garenaDragon = [
  "...................##...............",
  "..............#####.................",
  ".........#.######...................",
  ".......########.....................",
  ".....################...............",
  "....######################..........",
  "...#######################..........",
  "..############################....##",
  ".######.....#######################.",
  "####......#####.......###########...",
  ".........#####..........######......",
  ".......######.......................",
  "......######........................",
  ".....######...#########.............",
  ".....######..###....######..........",
  "....######..###.......########......",
  "....#####...###.........######......",
  "....#####..#####.......######.......",
  "....#####..#####.......#######......",
  "....#####...####.......######.......",
  ".....#####...##........#####........",
  ".....#####............#####.........",
  "......#####..........######.........",
  ".......#####.......#######..........",
  "........################............",
  "..........############..............",
  "............#######.................",
];

const uiwibLetters = {
  U: ["##..##", "##..##", "##..##", "##..##", "##..##", "##..##", "##..##", "##..##", "######", ".####."],
  I: ["##", "##", "##", "##", "##", "##", "##", "##", "##", "##"],
  W: ["##.##.##", "##.##.##", "##.##.##", "##.##.##", "##.##.##", "##.##.##", "########", "########", ".##..##.", ".##..##."],
  B: ["#####.", "######", "##..##", "##..##", "#####.", "#####.", "##..##", "##..##", "######", "#####."],
};

export const sprites = {
  // The receipt writes its own lines
  trackster: frames(14, ({ rect, dots, outline }, f) => {
    rect(9, 39, 22, 1, "shadow");
    rect(9, 1, 22, 1, "receipt"); rect(8, 2, 24, 7, "receipt"); rect(8, 9, 24, 25, "paper");
    for (let x = 8; x < 32; x += 4) { rect(x, 34, 4, 1, "paper"); rect(x + 1, 35, 2, 2, "paper"); }
    outline();
    rect(14, 4, 12, 2, "coal");
    for (const x of [13, 24]) rect(x, f === 11 ? 16 : 14, 3, f === 11 ? 1 : 3, "coal");
    dots([[17, 20], [18, 21], [19, 21], [20, 21], [21, 21], [22, 20]], "coal");
    const written = f === 0 ? 24 : (f - 1) * 4;
    rect(13, 26, Math.min(14, written), 2, "grey"); rect(13, 30, Math.min(8, Math.max(0, written - 14)), 2, "grey");
  }),

  // A request runs around the ring, the middle lights up when it is back
  routster: frames(16, ({ rect, oval, poly }, f) => {
    rect(4, 39, 32, 1, "shadow");
    rect(1, 5, 38, 29, "coal"); rect(2, 3, 36, 33, "coal"); rect(3, 2, 34, 35, "coal"); rect(5, 1, 30, 37, "coal");
    oval(19.5, 19.5, 13, 13, "paper"); oval(19.5, 19.5, 8.7, 8.7, "coal");
    poly([[20, 19], [31, 7], [35, 8], [35, 19]], "coal");
    const angle = -Math.PI / 4 - (f / 12) * Math.PI * 1.7;
    if (f > 0 && f < 13) rect(Math.round(18.5 + 11 * Math.cos(angle)), Math.round(18.5 + 11 * Math.sin(angle)), 3, 3, "mint");
    const glow = f === 13 || f === 14 ? 5.6 : 4.6;
    oval(19.5, 19.5, glow, glow, "mint");
  }),

  // Pino the pawn, the wind plays with the headband
  chesster: frames(14, ({ rect, oval, poly, dots, outline }, f) => {
    rect(6, 39, 28, 1, "shadow");
    rect(9, 32, 22, 1, "cream"); rect(8, 33, 24, 5, "cream"); rect(14, 26, 12, 6, "cream"); rect(12, 25, 16, 2, "sand");
    oval(19.5, 14.5, 10.4, 10.4, "cream");
    rect(9, 9, 22, 3, "band", "cream"); rect(12, 8, 15, 1, "band", "cream");
    const flap = f % 4 < 2 ? 0 : 1;
    poly([[30, 10], [35, 6 + flap], [34, 10 + flap]], "band"); poly([[30, 11], [35, 14 - flap], [31, 13]], "band");
    outline();
    rect(13, 31, 14, 1, "sand"); rect(9, 37, 22, 1, "sand");
    if (f === 12) { rect(14, 16, 3, 1, "hair"); rect(22, 16, 3, 1, "hair"); }
    else { rect(14, 13, 3, 4, "hair"); rect(22, 13, 3, 4, "hair"); dots([[15, 13], [23, 13]], "white"); }
    rect(11, 18, 3, 2, "salmon"); rect(25, 18, 3, 2, "salmon");
    dots([[16, 19], [17, 20], [18, 21], [19, 21], [20, 21], [21, 20], [22, 19]], "hair");
  }),

  // The letters hop one after the other
  uiwib: frames(14, ({ rect, oval, art, outline }, f) => {
    rect(8, 39, 24, 1, "shadow");
    oval(19.5, 19, 18.4, 18.4, "white"); outline(); oval(19.5, 19, 16.6, 16.6, "night");
    [["U", 6, "salmon"], ["I", 13, "salmon"], ["W", 16, "white"], ["I", 25, "white"], ["B", 28, "white"]].forEach(([letter, x, color], i) => {
      art(x, f === 3 + i * 2 ? 13 : 14, uiwibLetters[letter], { "#": color });
    });
  }),

  roast: frames(3, ({ rect, poly, oval, line, outline }, f) => {
    rect(8, 37, 24, 1, "shadow");
    const sway = [0, 1, -1][f];
    poly([[9, 19], [8, 13], [11, 8 + f], [14, 11], [18 + sway, 1], [23, 8], [26 + sway, 5 + f], [31, 13], [30, 19]], "red");
    poly([[12, 19], [13, 14], [16, 14], [19 + sway, 6], [23, 13], [26, 11], [28, 19]], "orange");
    poly([[16, 19], [18, 14], [20 + sway, 11], [23, 16], [24, 19]], "yellow");
    for (const [x, y] of [[11, 19], [16, 18], [21, 19], [26, 18], [29, 20]]) oval(x, y, 3, 2.6, "white");
    for (const [x, y] of [[12, 20], [18, 19], [23, 20], [28, 20]]) rect(x, y, 2, 1, "yellow");
    poly([[8, 21], [32, 21], [29, 36], [11, 36]], "white");
    for (const x of [10, 18, 26]) poly([[x, 21], [x + 4, 21], [x + 3.4 - (x - 18) / 6, 36], [x + 0.6 - (x - 18) / 6, 36]], "red", "white");
    rect(8, 21, 25, 1, "cloud"); poly([[29, 21], [33, 21], [30, 36], [27, 36]], "wine", "red");
    outline();
    rect(16, 26, 8, 5, "ink"); rect(17, 27, 6, 3, "white"); rect(19, 27, 1, 3, "ink"); rect(21, 28, 1, 1, "ink");
  }),

  cat: frames(14, ({ rect, box, poly, line, dots, outline }, f) => {
    rect(6, 38, 28, 1, "shadow");
    box(8, 2, 24, 35, "purple"); rect(29, 4, 2, 31, "grape"); rect(9, 35, 21, 1, "grape"); outline();
    box(10, 5, 19, 17, "ink"); rect(11, 6, 17, 15, "sky");
    const peek = f > 3 && f < 8 ? 1 : 0;
    poly([[13, 12 - peek], [13, 7 - peek], [14, 7 - peek], [17, 10 - peek], [22, 10 - peek], [25, 7 - peek], [26, 7 - peek], [26, 12 - peek]], "orange", "sky");
    rect(13, 11 - peek, 14, 10 + peek, "orange", "sky"); rect(12, 13 - peek, 16, 6, "orange", "sky");
    rect(16, 16 - peek, 8, 4, "white");
    rect(18, 10 - peek, 1, 2, "gold"); rect(20, 10 - peek, 1, 2, "gold");
    if (f === 13) { line(15, 14, 16, 14, "ink"); line(23, 14, 24, 14, "ink"); }
    else { rect(15, 13 - peek, 2, 3, "ink"); rect(23, 13 - peek, 2, 3, "ink"); dots([[15, 13 - peek], [23, 13 - peek]], "white"); }
    rect(19, 16 - peek, 2, 1, "rose"); dots([[17, 17 - peek], [18, 18 - peek], [19, 17 - peek], [20, 17 - peek], [21, 18 - peek], [22, 17 - peek]], "ink");
    rect(13, 20, 4, 2, "white"); rect(23, 20, 4, 2, "white");
    rect(13, 25, 2, 6, "ink"); rect(11, 27, 6, 2, "ink");
    box(25, 25, 4, 4, "red"); box(20, 28, 4, 4, "yellow");
    rect(14, 33, 4, 1, "ink"); rect(20, 33, 4, 1, "ink");
  }),

  horse: frames(14, ({ rect, oval, poly, line, dots, outline }, f) => {
    rect(5, 37, 30, 1, "shadow");
    poly([[16, 36], [18, 27], [17, 22], [12, 26], [7, 26], [4, 23], [5, 18], [10, 13], [15, 8], [17, 2], [20, 6], [25, 8], [31, 15], [33, 25], [33, 36]], "wood");
    poly([[20, 6], [26, 6], [33, 13], [36, 24], [35, 36], [30, 36], [30, 24], [26, 14], [21, 10]], "bark");
    poly([[4, 23], [5, 18], [9, 16], [11, 20], [10, 26], [7, 26]], "white", "wood");
    poly([[14, 9], [19, 8], [16, 12]], "bark", "wood");
    outline();
    if (f === 13) line(13, 15, 15, 15, "ink"); else { rect(13, 14, 2, 3, "ink"); dots([[13, 14]], "white"); }
    dots([[6, 20]], "ink"); line(6, 24, 9, 23, "ink");
    line(10, 14, 13, 25, "red"); line(11, 14, 14, 24, "red"); line(13, 19, 25, 17, "red");
    line(17, 28, 32, 28, "red"); line(17, 29, 32, 29, "red"); line(17, 30, 33, 30, "wine");
    const y = (f >> 1) % 2;
    oval(20, 31 + y, 2.2, 2.2, "yellow"); dots([[20, 32 + y]], "bark"); oval(27, 32 - y, 2.2, 2.2, "yellow"); dots([[27, 33 - y]], "bark");
    line(27, 9, 31, 16, "wood"); line(31, 18, 33, 27, "wood");
  }),

  alien: frames(14, ({ rect, oval, poly, line, dots, outline }, f) => {
    rect(6, 37, 28, 1, "shadow");
    line(13, 8, 10, 3, "green"); line(26, 8, 29, 3, "green"); oval(10, 3, 1.6, 1.6, "yellow"); oval(29, 3, 1.6, 1.6, "yellow");
    oval(19.5, 16, 13, 10.5, "green"); poly([[9, 20], [30, 20], [24, 29], [15, 29]], "green");
    oval(24, 20, 9, 10, "forest", "green"); oval(17, 15, 12, 11, "green", "forest");
    rect(12, 29, 16, 8, "purple"); rect(8, 30, 4, 5, "green"); rect(28, 30, 4, 5, "forest"); rect(24, 29, 4, 8, "grape");
    outline();
    if (f === 13) { line(10, 18, 16, 18, "ink"); line(23, 18, 29, 18, "ink"); }
    else { oval(13, 18, 3.6, 4.2, "ink"); oval(26, 18, 3.6, 4.2, "ink"); rect(12, 15, 2, 2, "white"); rect(25, 15, 2, 2, "white"); }
    rect(17, 25, 6, 1, "ink"); dots([[18, 26], [21, 26]], "white"); rect(17, 32, 6, 3, "yellow"); rect(19, 32, 2, 3, "gold");
  }),

  gallery: frames(4, ({ rect, box, oval, poly, line, outline }, f) => {
    rect(4, 37, 32, 1, "shadow");
    line(20, 2, 11, 7, "bark"); line(20, 2, 29, 7, "bark");
    box(4, 7, 32, 28, "gold"); rect(5, 8, 30, 2, "yellow"); rect(5, 8, 2, 25, "yellow"); outline();
    rect(8, 11, 24, 20, "ink"); rect(9, 12, 22, 18, "sky"); rect(9, 21, 22, 3, "white", "sky");
    oval(24, 18 + [0, 1, 2, 1][f], 3.2, 3.2, "orange", "sky"); oval(24, 18 + [0, 1, 2, 1][f], 3.2, 3.2, "orange", "white");
    poly([[9, 27], [15, 17], [21, 26], [21, 30], [9, 30]], "purple"); poly([[15, 17], [21, 26], [21, 30], [16, 30]], "grape");
    poly([[13, 20], [15, 17], [17, 20], [15, 21]], "white");
    poly([[9, 27], [16, 25], [31, 28], [31, 30], [9, 30]], "green"); rect(18, 28, 13, 2, "forest", "green");
  }),

  robot: frames(4, ({ rect, box, oval, line, dots, outline }, f) => {
    rect(5, 37, 22, 1, "shadow");
    rect(14, 3, 2, 4, "slate"); rect(13, 2, 4, 2, f % 2 ? "yellow" : "red");
    box(6, 7, 18, 13, "cloud"); rect(20, 8, 3, 11, "grey"); rect(12, 20, 6, 2, "slate");
    box(7, 22, 16, 11, "cloud"); rect(19, 23, 3, 9, "grey"); rect(3, 23, 3, 8, "grey"); rect(24, 23, 3, 8, "slate");
    rect(9, 33, 4, 3, "slate"); rect(17, 33, 4, 3, "slate");
    const y = [0, 1, 2, 1][f];
    oval(33, 10 + y, 3.6, 4.5, "sky"); rect(30, 11 + y, 7, 6, "sky"); dots([[30, 17 + y], [32, 17 + y], [34, 17 + y], [36, 17 + y]], "sky");
    outline();
    rect(8, 10, 13, 6, "ink"); rect(10, 12, 2, 2, "sky"); rect(17, 12, 2, 2, "sky"); rect(11, 17, 8, 1, "slate");
    rect(10, 25, 8, 5, "ink"); rect(12, 26, 4, 3, "blue");
    rect(35, 9 + y, 2, 7, "blue"); rect(32, 10 + y, 1, 2, "ink"); rect(34, 10 + y, 1, 2, "ink");
  }),

  toad: frames(14, ({ rect, oval, line, dots, outline }, f) => {
    rect(4, 37, 32, 1, "shadow");
    oval(11, 12, 5.4, 5.4, "green"); oval(28, 12, 5.4, 5.4, "green");
    oval(19.5, 23, 16, 11, "green"); oval(8, 32, 5, 4, "forest"); oval(31, 32, 5, 4, "forest");
    oval(19.5, 29, 11, 6.5, "white"); rect(5, 27, 5, 4, "forest", "green"); rect(30, 27, 5, 4, "forest", "green");
    outline();
    if (f === 13) { line(8, 12, 14, 12, "ink"); line(25, 12, 31, 12, "ink"); }
    else { oval(11, 12, 3.4, 3.4, "yellow"); oval(28, 12, 3.4, 3.4, "yellow"); rect(10, 11, 3, 3, "ink"); rect(27, 11, 3, 3, "ink"); dots([[10, 11], [27, 11]], "white"); }
    line(9, 23, 13, 25, "ink"); line(13, 25, 26, 25, "ink"); line(26, 25, 30, 23, "ink");
    dots([[18, 20], [21, 20]], "forest"); rect(9, 26, 3, 2, "pink"); rect(28, 26, 3, 2, "pink");
    dots([[16, 14], [17, 14], [20, 15], [22, 13], [23, 14]], "forest");
    // Little crown: the miraculous part
    rect(16, 7, 8, 3, "yellow"); dots([[16, 5], [16, 6], [19, 5], [19, 6], [20, 5], [20, 6], [23, 5], [23, 6]], "yellow"); rect(16, 10, 8, 1, "gold"); dots([[18, 8], [21, 8]], "red");
  }),

  gamepad: frames(4, ({ rect, box, oval, poly, line, dots, outline }, f) => {
    rect(5, 34, 30, 1, "shadow");
    line(20, 9, 20, 5, "slate"); line(21, 9, 21, 5, "slate"); rect(20, 3, 8, 2, "slate");
    rect(9, 8, 6, 2, "grey"); rect(25, 8, 6, 2, "grey");
    oval(11, 18, 8, 9, "white"); oval(28, 18, 8, 9, "white"); rect(11, 10, 18, 14, "white");
    oval(8, 26, 5, 6.5, "white"); oval(31, 26, 5, 6.5, "white");
    poly([[3, 25], [13, 25], [11, 33], [4, 33]], "cloud", "white"); poly([[27, 25], [37, 25], [36, 33], [28, 33]], "cloud", "white"); rect(13, 22, 14, 2, "cloud", "white");
    outline();
    rect(10, 13, 3, 9, "ink"); rect(7, 16, 9, 3, "ink"); if (f === 1) rect(13, 17, 2, 1, "yellow"); if (f === 3) rect(8, 17, 2, 1, "yellow");
    const buttons = [[27, 12, "yellow"], [31, 16, "red"], [27, 20, "green"], [23, 16, "blue"]];
    buttons.forEach(([x, y, color], i) => { rect(x, y, 3, 3, color); if (i === f) dots([[x, y], [x + 1, y]], "white"); });
    rect(18, 19, 2, 1, "grey"); rect(21, 19, 2, 1, "grey");
  }),

  typewriter: frames(6, ({ rect, box, poly, line, dots, outline }, f) => {
    rect(4, 37, 32, 1, "shadow");
    rect(11, 2, 18, 17, "white"); rect(27, 2, 2, 17, "cloud");
    poly([[7, 20], [32, 20], [36, 35], [3, 35]], "green"); poly([[5, 30], [35, 30], [36, 35], [3, 35]], "forest", "green");
    box(5, 16, 30, 5, "slate"); rect(3, 17, 2, 3, "grey"); rect(35, 17, 2, 3, "grey");
    outline();
    rect(13, 5, 8, 2, "ink");
    [[13, 9, 13], [13, 11, 11], [13, 13, 13]].forEach(([x, y, w], i) => { if (i * 2 <= f) rect(x, y, i * 2 === f ? w / 2 : w, 1, "slate"); });
    for (const [y, start] of [[23, 9], [26, 8], [29, 7]]) for (let i = 0; i < 6; i++) {
      const pressed = (i * 5 + y) % 6 === f;
      rect(start + i * 4, y, 3, 2, pressed ? "yellow" : "white"); if (!pressed) rect(start + i * 4, y + 1, 3, 1, "cloud");
    }
    rect(12, 32, 16, 2, "white");
  }),

  books: frames(4, ({ rect, box, poly, line, outline }, f) => {
    rect(4, 38, 32, 1, "shadow");
    box(6, 32, 28, 6, "blue"); rect(28, 33, 5, 4, "white"); rect(10, 32, 2, 6, "navy");
    box(8, 26, 26, 6, "yellow"); rect(8, 27, 5, 4, "white"); rect(28, 26, 2, 6, "gold");
    box(7, 20, 25, 6, "green"); rect(26, 21, 5, 4, "white"); rect(11, 20, 2, 6, "forest");
    rect(12, 12, 16, 8, "grape"); rect(23, 12, 5, 8, "ink");
    poly([[20, 3], [38, 10], [20, 17], [2, 10]], "purple");
    outline();
    line(7, 32, 32, 32, "ink"); line(9, 26, 31, 26, "ink");
    line(29, 35, 32, 35, "grey"); line(9, 29, 12, 29, "grey"); line(27, 23, 30, 23, "grey");
    rect(19, 9, 3, 2, "yellow"); line(22, 10, 33, 12, "yellow");
    const sway = [0, 1, 0, -1][f];
    line(33, 12, 33 + sway, 18, "yellow"); rect(32 + sway, 18, 3, 4, "gold");
  }),

  // Blinks, then draws the ring again from its outer end
  astra: frames(18, ({ rect, oval, art, dots, outline }, f) => {
    rect(4, 38, 32, 1, "shadow");
    const drawn = f < 10 ? 8 : f - 9;
    if (drawn > 7) oval(19.5, 19.5, 17, 14.5, "white");
    art(1, 3, astraRing, Object.fromEntries([..."abcdefgh"].slice(0, drawn).map((part) => [part, "astra"])));
    outline();
    if (drawn < 8) return;
    art(9, 18, astraSmile, { "#": "astra" });
    const shut = f === 5 || f === 7;
    rect(17, shut ? 19 : 18, 2, shut ? 1 : 2, "astra"); rect(21, shut ? 18 : 17, 2, shut ? 1 : 2, "astra");
  }),

  rei: frames(8, ({ rect, box, oval, art, dots, outline }, f) => {
    rect(4, 39, 32, 1, "shadow");
    box(1, 1, 38, 36, "white"); outline();
    rect(20, 3, 17, 2, "rei"); rect(30, 3, 3, 2, "slate"); rect(33, 3, 4, 2, "lime"); rect(35, 5, 2, 12, "lime");
    rect(3, 21, 2, 14, "lime"); rect(3, 33, 17, 2, "rei"); rect(3, 33, 4, 2, "lime"); rect(7, 33, 3, 2, "slate");
    art(7, 16, reiLetters, { R: "rei", E: "amber", I: "rei" });
    oval(29, 11, 3.6, 3.6, "rei");
    // The land slides past, so the globe turns
    for (const [x, y] of [[0, 8], [1, 8], [0, 9], [1, 9], [2, 10], [3, 11], [4, 11], [3, 12], [3, 13]]) rect(25 + ((x + f) % 8), y, 1, 1, "cloud", "rei");
  }),

  // A ribbon folds into half a gamepad, then the buttons pop in, like the club's own logo animation
  gamedev: frames(18, ({ rect, box, poly, outline }, f) => {
    rect(4, 39, 32, 1, "shadow");
    box(1, 1, 38, 37, "ink");
    const drawn = f < 8 ? 11 : f - 8;
    const parts = [
      () => poly([[12, 9], [22, 9], [27, 14], [12, 14]], "white"),
      () => { poly([[22, 13], [27, 13], [32, 25], [30, 30], [28, 27]], "white"); rect(22, 14, 5, 1, "cloud", "white"); },
      () => poly([[23, 29], [28, 27], [29, 30], [27, 33], [26, 34]], "cloud"),
      () => poly([[12, 24], [20, 24], [27, 34], [20, 34]], "white"),
      () => { poly([[5, 24], [9, 21], [16, 29], [9, 29]], "white"); poly([[12, 25], [13, 24], [16, 28], [15, 29]], "cloud"); },
      () => poly([[13, 5], [18, 5], [21, 7], [13, 7]], "white"),
      () => rect(17, 21, 2, 2, "white"),
      () => rect(20, 18, 2, 2, "white"),
      () => rect(17, 16, 2, 2, "white"),
      () => rect(14, 18, 2, 2, "white"),
    ];
    parts.slice(0, drawn).forEach((part) => part());
  }),

  // Written letter by letter
  ruangguru: frames(18, ({ rect, box, art, outline }, f) => {
    rect(4, 39, 32, 1, "shadow");
    box(1, 1, 38, 36, "white"); outline();
    const drawn = f < 8 ? 10 : f - 8;
    art(3, 5, ruangguruWord, Object.fromEntries([..."abcdefghij"].slice(0, drawn).map((letter) => [letter, "teal"])));
  }),

  squatch: frames(4, ({ rect, box, oval, poly, line, dots, outline }, f) => {
    rect(4, 38, 32, 1, "shadow");
    const step = [0, 1, 0, -1][f], bob = f % 2;
    const limb = (x1, y1, x2, y2, color) => { for (let i = 0; i < 5; i++) line(x1 + i, y1, x2 + i, y2, color); };
    limb(20, 26, 23 + step * 3, 35, "bark"); rect(23 + step * 3, 35, 7, 3, "bark");
    limb(22, 15 + bob, 27 - step * 3, 25 + bob, "bark"); oval(29 - step * 3, 26 + bob, 2.5, 2.5, "bark");
    limb(15, 26, 12 - step * 3, 35, "wood"); rect(12 - step * 3, 35, 7, 3, "wood");
    oval(19, 19 + bob, 8, 10, "wood"); oval(22, 8 + bob, 5.8, 6.6, "wood");
    oval(16, 20 + bob, 5, 9, "tan", "wood");
    rect(21, 6 + bob, 7, 6, "skin"); rect(20, 4 + bob, 8, 2, "bark");
    limb(13, 14 + bob, 8 + step * 3, 24 + bob, "wood"); oval(10 + step * 3, 26 + bob, 2.5, 2.5, "wood");
    outline();
    dots([[23, 8 + bob], [26, 8 + bob]], "ink"); rect(23, 11 + bob, 4, 1, "wine");
  }),

  // The two halves mirror each other, a glow runs from the middle to the edges
  makara: frames(14, ({ rect, oval, art, outline }, f) => {
    rect(6, 39, 28, 1, "shadow");
    oval(19.5, 18.5, 18, 18.3, "white");
    art(2, 1, makaraHalf, { "#": "royal" });
    art(20, 1, makaraHalf.map((row) => [...row].reverse().join("")), { "#": "scarlet" });
    outline();
    const reach = (f - 6) * 3;
    if (reach >= 0) { rect(17 - reach, 0, 3, 38, "blue", "royal"); rect(20 + reach, 0, 3, 38, "pink", "scarlet"); }
  }),

  // Paint lands in the four wells of the palette
  budaya: frames(14, ({ rect, oval, poly, art, outline }, f) => {
    rect(8, 39, 24, 1, "shadow");
    oval(19.5, 15.5, 14, 14, "white"); poly([[8, 23], [28, 23], [27, 27], [20, 36]], "white");
    art(5, 1, budayaPin, { "#": "denim", c: "coral" }); art(10, 6, budayaPalette, { "#": "coral" });
    outline();
    [[13, 15, "yellow"], [16.5, 10, "green"], [22.5, 10, "sky"], [26, 15, "pink"]].forEach(([x, y, paint], well) => {
      oval(x, y, 1.6, 1.6, f >= 4 + well && f < 12 ? paint : "white");
    });
  }),

  // A shine runs across the chrome letters and the star twinkles
  gelar: frames(14, ({ rect, box, oval, poly, art, line, dots, outline }, f) => {
    rect(4, 39, 32, 1, "shadow");
    oval(19, 24, 19, 12.5, "steel"); oval(19, 23, 17, 10.5, "denim");
    poly([[32, 1], [34, 6], [39, 7], [36, 11], [37, 16], [32, 13], [27, 15], [28, 10], [25, 6], [30, 6]], "steel");
    box(3, 13, 31, 9, "cloud"); box(3, 23, 31, 9, "cloud");
    art(4, 14, gelarKarya, { "#": "dusk" });
    outline();
    const shine = (f - 5) * 6;
    if (f > 4 && f < 12) for (let i = 0; i < 3; i++) line(6 + shine + i, 13, shine - 4 + i, 31, "steel", "dusk");
    const glint = f % 7 < 2 ? 2 : 1;
    line(32 - glint, 8, 32 + glint, 8, "white"); line(32, 8 - glint, 32, 8 + glint, "white");
    dots([[6, 5], [5, 6], [6, 6], [7, 6], [6, 7]], "steel"); if (f % 7 < 2) dots([[6, 4], [4, 6], [8, 6], [6, 8]], "steel");
  }),

  // The dragon breathes, its mane and tail flicker like fire
  garena: frames(4, ({ rect, box, art }, f) => {
    rect(4, 39, 32, 1, "shadow");
    box(1, 1, 38, 37, "hair");
    art(2, 6, garenaDragon, { "#": "garena" });
    const lick = [0, 1, 2, 1][f];
    rect(22 + lick, 5, 2, 1, "garena"); rect(12 + lick, 6, 2, 2, "garena"); rect(34, 15 - lick, 2, 1, "garena");
    rect(32, 21 - (lick > 0), 1 + lick, 1, "garena"); rect(29, 29 + (lick > 1), 1 + lick, 1, "garena");
  }),
};
