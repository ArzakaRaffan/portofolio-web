// Pixel drawings on a 40 x 40 grid, built from a few shapes. Each sprite is a list of frames that loop.
export const GRID = 40;

export const palette = {
  ink: "#231d2e", white: "#fffaf2", cloud: "#dcd8e4", grey: "#a49fb3", slate: "#5d5870",
  red: "#ef5a41", wine: "#b23a33", orange: "#ff9145", yellow: "#ffd552", gold: "#e3a02c",
  green: "#4cba80", forest: "#28805c", sky: "#a6dbff", blue: "#4f83f1", navy: "#2f4fae",
  pink: "#f7a6c4", rose: "#d8668f", purple: "#8f6fe0", grape: "#5b3fa8",
  skin: "#dfa273", tan: "#bd7b4f", hair: "#33262a", wood: "#b9733f", bark: "#7c4727",
  shadow: "rgba(35, 29, 46, 0.16)",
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

export const sprites = {
  // Hair, round glasses, white shirt. Blinks on the last frame.
  me: frames(14, ({ rect, box, oval, poly, line, dots, outline }, f) => {
    rect(3, 37, 34, 1, "shadow");
    poly([[5, 37], [6, 31], [11, 28], [28, 28], [33, 31], [34, 37]], "white");
    rect(16, 24, 7, 6, "tan");
    box(11, 9, 17, 17, "skin");
    rect(9, 16, 2, 4, "skin"); rect(28, 16, 2, 4, "tan");
    rect(25, 12, 3, 13, "tan", "skin"); rect(13, 24, 13, 2, "tan", "skin");
    outline();
    poly([[10, 15], [9, 9], [12, 4], [18, 2], [25, 3], [30, 7], [30, 15], [27, 15], [26, 10], [21, 9], [18, 11], [14, 10], [12, 15]], "hair");
    line(14, 5, 20, 4, "slate"); line(23, 5, 26, 7, "slate");
    line(13, 13, 16, 13, "hair"); line(22, 13, 25, 13, "hair");
    for (const x of [12, 21]) {
      box(x, 14, 7, 6, "ink"); rect(x + 1, 15, 5, 4, "white");
      if (f === 13) rect(x + 1, 17, 5, 1, "tan");
      else { rect(x + 3, 16, 2, 2, "ink"); }
    }
    rect(19, 16, 2, 1, "ink"); dots([[11, 16], [28, 16]], "ink");
    rect(19, 19, 2, 2, "tan");
    line(17, 23, 22, 23, "bark"); dots([[16, 22], [23, 22]], "bark");
    poly([[15, 28], [19, 32], [13, 33]], "cloud"); poly([[24, 28], [20, 32], [26, 33]], "cloud");
    line(15, 28, 19, 32, "ink"); line(24, 28, 20, 32, "ink"); line(19, 33, 19, 37, "cloud");
    rect(26, 33, 4, 3, "cloud"); line(26, 33, 29, 33, "grey");
    line(9, 33, 9, 37, "cloud"); line(31, 33, 31, 37, "cloud");
  }),

  // Phone with a budget that keeps growing
  phone: frames(4, ({ rect, box, line, dots, outline }, f) => {
    rect(8, 37, 26, 1, "shadow");
    box(10, 3, 19, 33, "slate"); outline();
    rect(12, 6, 15, 27, "white");
    rect(12, 6, 15, 7, "forest"); rect(14, 8, 7, 1, "white"); rect(14, 10, 10, 2, "green");
    [5, 8, 6, 10].forEach((h, i) => {
      const grown = h + ((f + i) % 4);
      rect(13 + i * 3 + (i > 1 ? 1 : 0), 27 - grown, 2, grown, i === 3 ? "orange" : "green");
    });
    line(12, 27, 26, 27, "grey");
    rect(13, 29, 6, 1, "cloud"); rect(13, 31, 9, 1, "cloud"); rect(17, 4, 5, 1, "ink");
    // Coin
    const y = f % 2;
    rect(28, 22 + y, 7, 9, "yellow"); rect(27, 23 + y, 9, 7, "yellow"); rect(33, 23 + y, 2, 7, "gold"); rect(29, 30 + y, 5, 1, "gold");
    outline(); rect(31, 24 + y, 1, 5, "bark"); dots([[30, 25 + y], [32, 28 + y]], "bark");
  }),

  // One plug feeding many models: a router with a signal hopping between its lights
  router: frames(4, ({ rect, box, line, oval, dots, outline }, f) => {
    rect(3, 36, 34, 1, "shadow");
    rect(8, 9, 2, 14, "slate"); rect(30, 9, 2, 14, "slate"); rect(8, 7, 2, 3, "red"); rect(30, 7, 2, 3, "red");
    box(4, 22, 32, 11, "white"); rect(5, 29, 30, 3, "cloud"); rect(4, 27, 32, 1, "cloud");
    rect(7, 33, 5, 2, "slate"); rect(28, 33, 5, 2, "slate");
    outline();
    [["blue", 8], ["orange", 13], ["purple", 18], ["green", 23]].forEach(([color, x], i) => {
      rect(x, 24, 3, 3, i === f ? color : "grey");
    });
    rect(28, 24, 5, 3, "ink"); dots([[29, 25], [31, 25]], "green");
    rect(7, 30, 12, 1, "grey");
    const arcs = [[[18, 17], [19, 16], [20, 16], [21, 17]], [[16, 14], [17, 13], [18, 12], [19, 12], [20, 12], [21, 12], [22, 13], [23, 14]], [[14, 11], [15, 10], [16, 9], [17, 8], [18, 8], [19, 8], [20, 8], [21, 8], [22, 8], [23, 9], [24, 10], [25, 11]]];
    arcs.forEach((arc, i) => { if (i < f) dots([...arc, ...arc.map(([x, y]) => [x, y + 1])], "navy"); });
    rect(19, 19, 2, 2, "navy");
  }),

  // Chess knight on a board square
  knight: frames(14, ({ rect, box, poly, line, dots, outline }, f) => {
    rect(5, 37, 30, 1, "shadow");
    poly([[13, 29], [15, 23], [20, 18], [14, 21], [9, 22], [7, 19], [9, 14], [14, 9], [17, 6], [18, 2], [22, 6], [28, 10], [31, 17], [31, 24], [29, 29]], "white");
    rect(11, 29, 20, 3, "white"); box(8, 32, 26, 4, "white");
    poly([[24, 7], [28, 10], [32, 17], [32, 24], [30, 29], [26, 29], [28, 22], [27, 14]], "cloud", "white");
    rect(26, 29, 5, 3, "cloud"); rect(28, 32, 5, 4, "cloud", "white"); 
    outline();
    line(11, 32, 30, 32, "ink"); line(13, 29, 29, 29, "ink");
    if (f === 13) line(14, 13, 16, 13, "ink"); else rect(14, 12, 2, 2, "ink");
    dots([[9, 18], [10, 18]], "slate"); line(10, 21, 14, 19, "ink");
    [[23, 9], [25, 13], [26, 17], [26, 21]].forEach(([x, y]) => { rect(x, y, 3, 2, "purple"); dots([[x + 2, y + 1]], "grape"); });
    if (f % 4 < 2) dots([[34, 7], [34, 5], [34, 9], [33, 7], [35, 7]], "yellow"); else dots([[34, 7]], "yellow");
  }),

  // Popcorn on fire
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

  // The cat stuck inside a handheld console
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

  // Festive horse for the Lunar New Year reskin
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

  // Framed landscape, the sun going up and down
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

  // Briefcase with a flower tucked in
  briefcase: frames(4, ({ rect, box, oval, line, dots, outline }, f) => {
    rect(4, 37, 32, 1, "shadow");
    const x = 27 + [0, 1, 0, -1][f];
    line(27, 14, x, 7, "forest"); rect(28, 10, 3, 2, "green");
    oval(x - 2, 5, 2, 2, "pink"); oval(x + 2, 5, 2, 2, "pink"); oval(x, 3, 2, 2, "pink"); oval(x, 7, 2, 2, "rose"); rect(x - 1, 4, 2, 2, "yellow");
    box(12, 8, 12, 6, "bark");
    box(4, 13, 32, 23, "rose"); rect(5, 14, 30, 2, "pink"); rect(5, 31, 30, 4, "wine"); rect(5, 23, 30, 1, "wine");
    outline();
    rect(15, 11, 6, 2, "ink");
    box(16, 20, 8, 7, "yellow"); rect(17, 25, 6, 1, "gold"); rect(19, 22, 2, 3, "ink");
    rect(8, 14, 2, 21, "wine"); rect(30, 14, 2, 21, "wine");
  }),

  // Robot whose soul floats out of its chest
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

  arcade: frames(4, ({ rect, box, poly, line, dots, outline }, f) => {
    rect(7, 38, 27, 1, "shadow");
    poly([[9, 2], [31, 2], [31, 11], [29, 13], [29, 22], [33, 26], [33, 37], [7, 37], [7, 26], [11, 22], [11, 13], [9, 11]], "blue");
    poly([[28, 2], [32, 2], [32, 11], [30, 13], [30, 22], [34, 26], [34, 37], [29, 37], [29, 26], [26, 22], [26, 12]], "navy", "blue");
    outline();
    rect(11, 4, 18, 5, "yellow"); rect(11, 8, 18, 1, "gold"); rect(13, 5, 3, 2, "red"); rect(18, 5, 4, 2, "red"); rect(24, 5, 3, 2, "red");
    rect(12, 11, 16, 11, "ink");
    // Tiny invader marching over a tiny ship
    const x = 15 + [0, 1, 2, 1][f];
    rect(x + 1, 13, 5, 2, "green"); rect(x, 14, 7, 2, "green"); dots([[x, 16], [x + 2, 16], [x + 4, 16], [x + 6, 16]], "green"); dots([[x + 2, 14], [x + 4, 14]], "ink");
    rect(19, 20, 3, 1, "white"); dots([[20, 19], [20, 18 - (f % 2)]], "white");
    poly([[10, 24], [30, 24], [32, 28], [8, 28]], "white"); rect(7, 28, 26, 1, "ink");
    rect(13, 23, 1, 3, "ink"); rect(12, 21, 3, 3, "red"); rect(20, 25, 2, 2, "orange"); rect(24, 25, 2, 2, "green");
    rect(16, 31, 8, 5, "ink"); rect(18, 32, 1, 2, "yellow"); rect(21, 32, 1, 2, "yellow");
  }),

  megaphone: frames(3, ({ rect, box, poly, line, oval, outline }, f) => {
    rect(5, 37, 24, 1, "shadow");
    rect(11, 24, 5, 11, "slate"); rect(14, 24, 2, 11, "ink");
    poly([[13, 12], [27, 4], [27, 31], [13, 24]], "red"); poly([[13, 19], [27, 21], [27, 31], [13, 24]], "wine", "red");
    rect(5, 13, 8, 11, "white"); rect(5, 20, 8, 4, "cloud"); rect(3, 15, 2, 7, "slate"); box(27, 2, 4, 32, "white"); rect(29, 3, 1, 30, "cloud");
    outline();
    line(16, 13, 24, 8, "pink"); rect(8, 16, 2, 5, "red");
    const waves = [[[33, 14], [34, 16], [34, 18], [34, 20], [33, 22]], [[35, 10], [36, 12], [37, 15], [37, 18], [37, 21], [36, 24], [35, 26]]];
    waves.forEach((wave, i) => { if (i < f) wave.forEach(([x, y]) => rect(x, y, 2, 2, "navy")); });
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

  blackboard: frames(6, ({ rect, box, line, dots, outline }, f) => {
    rect(5, 37, 30, 1, "shadow");
    line(12, 28, 8, 36, "bark"); line(13, 28, 9, 36, "bark"); line(27, 28, 31, 36, "bark"); line(28, 28, 32, 36, "bark");
    box(3, 4, 34, 25, "wood"); rect(4, 5, 32, 1, "orange"); outline();
    rect(6, 7, 28, 19, "forest"); rect(6, 7, 28, 1, "ink"); rect(6, 7, 1, 19, "ink");
    line(10, 10, 10, 23, "white"); line(10, 23, 30, 23, "white");
    // The curve gets drawn bit by bit
    const curve = [[11, 22], [12, 22], [13, 21], [14, 20], [15, 18], [16, 16], [17, 15], [18, 14], [19, 14], [20, 15], [21, 16], [22, 17], [23, 17], [24, 16], [25, 15], [26, 13], [27, 12], [28, 11], [29, 10]];
    curve.slice(0, 4 + f * 3).forEach(([x, y]) => rect(x, y, 1, 2, "yellow"));
    dots([[13, 10], [14, 11], [15, 10], [13, 12], [15, 12]], "white");
    rect(23, 27, 5, 1, "white"); rect(10, 27, 6, 1, "pink");
  }),

  // Binary tree growing in a pot, visited in order
  tree: frames(7, ({ rect, oval, poly, line, outline }, f) => {
    rect(8, 38, 24, 1, "shadow");
    rect(18, 22, 4, 9, "wood"); rect(20, 22, 2, 9, "bark");
    line(20, 8, 10, 15, "bark"); line(20, 9, 10, 16, "bark"); line(20, 8, 29, 15, "bark"); line(20, 9, 29, 16, "bark");
    line(10, 16, 5, 24, "bark"); line(10, 16, 14, 24, "bark"); line(29, 16, 25, 24, "bark"); line(29, 16, 34, 24, "bark"); line(19, 8, 19, 24, "wood"); line(20, 8, 20, 24, "bark");
    poly([[11, 30], [29, 30], [27, 38], [13, 38]], "red"); poly([[24, 30], [30, 30], [27, 38], [22, 38]], "wine", "red"); rect(10, 29, 20, 3, "orange");
    const nodes = [[5, 24], [10, 15], [14, 24], [20, 7], [25, 24], [29, 15], [34, 24]];
    nodes.forEach(([x, y], i) => { oval(x, y, 3.3, 3.3, i === f ? "yellow" : "green"); if (i !== f) rect(x, y + 1, 3, 2, "forest", "green"); });
    outline();
  }),

  angklung: frames(4, ({ rect, box, line, outline }, f) => {
    rect(4, 37, 32, 1, "shadow");
    rect(5, 4, 2, 32, "bark"); rect(33, 4, 2, 32, "bark"); rect(4, 7, 32, 2, "wood"); rect(4, 32, 32, 3, "wood"); rect(4, 34, 32, 1, "bark");
    [[10, 21], [18, 17], [26, 13]].forEach(([x, h], i) => {
      const sway = i === f ? 1 : 0;
      rect(x + sway, 32 - h, 5, h, "yellow"); rect(x + 3 + sway, 32 - h, 2, h, "gold");
      rect(x + sway, 32 - h - 4, 2, 4, "yellow"); rect(x + sway, 24, 5, 1, "bark"); rect(x + sway, 29, 5, 1, "bark");
    });
    outline();
    rect(4, 3, 4, 2, "red"); rect(32, 3, 4, 2, "red");
  }),

  // Exhibition tent with a waving flag
  tent: frames(4, ({ rect, poly, line, dots, outline }, f) => {
    rect(3, 37, 34, 1, "shadow");
    rect(19, 2, 1, 8, "slate"); rect(20, 2 + (f % 2), 4, 4, "yellow"); rect(24, 3 - (f % 2), 4, 4, "yellow");
    poly([[20, 8], [36, 19], [4, 19]], "red");
    poly([[20, 8], [13, 19], [8, 19]], "white", "red"); poly([[20, 8], [23, 19], [17, 19]], "white", "red"); poly([[20, 8], [32, 19], [27, 19]], "white", "red");
    rect(5, 22, 30, 15, "white"); rect(29, 22, 6, 15, "cloud");
    for (let i = 0; i < 8; i++) { rect(4 + i * 4, 19, 4, 3, i % 2 ? "white" : "red"); rect(5 + i * 4, 22, 2, 1, i % 2 ? "white" : "red"); }
    outline();
    poly([[15, 37], [15, 27], [20, 23], [24, 27], [24, 37]], "ink"); poly([[15, 37], [15, 27], [18, 25], [16, 37]], "orange");
    rect(7, 27, 6, 6, "wood"); rect(8, 28, 4, 4, "sky"); dots([[9, 30], [10, 31], [8, 31]], "green");
    rect(27, 27, 6, 6, "wood"); rect(28, 28, 4, 4, "pink"); rect(29, 29, 2, 2, "red");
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

  trophy: frames(4, ({ rect, oval, poly, line, dots, outline }, f) => {
    rect(8, 38, 24, 1, "shadow");
    for (const x of [8, 31]) { oval(x, 11, 5, 5.5, "gold"); }
    rect(10, 3, 20, 10, "yellow"); oval(19.5, 13, 9.8, 10, "yellow");
    rect(25, 4, 5, 9, "gold"); oval(24, 14, 5.5, 8, "gold", "yellow"); oval(17, 13, 8, 9, "yellow", "gold"); rect(9, 3, 22, 2, "orange");
    rect(17, 22, 5, 6, "gold"); rect(14, 27, 11, 2, "yellow"); rect(11, 29, 17, 8, "wood"); rect(24, 29, 4, 8, "bark");
    outline();
    for (const x of [6, 33]) { rect(x - 1, 9, 3, 4, "ink"); }
    rect(13, 31, 12, 4, "yellow"); rect(15, 32, 8, 1, "bark");
    rect(12, 7, 2, 8, "white"); dots([[13, 16]], "white");
    line(18, 9, 20, 8, "bark"); rect(19, 9, 2, 8, "bark"); rect(18, 16, 4, 1, "bark");
    const spark = [[4, 3], [35, 21], [35, 3], [5, 23]][f];
    dots([[0, 0], [0, -1], [0, 1], [-1, 0], [1, 0], [0, -2], [0, 2], [-2, 0], [2, 0]].map(([x, y]) => [spark[0] + x, spark[1] + y]), "white");
  }),

  computer: frames(4, ({ rect, box, line, dots, outline }, f) => {
    rect(4, 38, 32, 1, "shadow");
    box(4, 3, 32, 25, "white"); rect(5, 25, 30, 2, "cloud"); rect(33, 4, 2, 22, "cloud"); rect(16, 28, 8, 3, "grey"); box(6, 31, 28, 6, "cloud"); rect(7, 35, 26, 1, "grey");
    outline();
    rect(7, 6, 25, 17, "ink");
    [["pink", 9, 8, 5], ["sky", 15, 8, 8], ["yellow", 11, 11, 7], ["white", 19, 11, 5], ["green", 11, 14, 10], ["sky", 11, 17, 4], ["orange", 16, 17, 7]].forEach(([color, x, y, w]) => rect(x, y, w, 1, color));
    rect(9, 20, 3, 1, "pink"); if (f % 2) rect(13, 19, 2, 2, "white");
    for (let i = 0; i < 6; i++) rect(8 + i * 4, 32, 3, 1, i === f + 1 ? "orange" : "white");
    rect(13, 34, 14, 1, "white"); rect(29, 25, 3, 1, "green");
  }),

  // Letter sliding out of its envelope
  mail: frames(4, ({ rect, box, poly, line, outline }, f) => {
    rect(4, 37, 32, 1, "shadow");
    const y = [0, 1, 2, 1][f];
    poly([[4, 17], [20, 6], [35, 17]], "wine");
    rect(8, 4 + y, 24, 24, "white"); rect(30, 4 + y, 2, 20, "cloud");
    box(4, 16, 32, 20, "red"); 
    for (let row = 0; row < 11; row++) rect(5 + row * 1.4, 15 + row, 30 - row * 2.8, 1, "white", "red");
    outline();
    line(4, 17, 18, 28, "ink"); line(35, 17, 21, 28, "ink"); line(18, 28, 21, 28, "ink"); line(5, 35, 14, 25, "wine"); line(34, 35, 25, 25, "wine");
    rect(11, 8 + y, 9, 2, "navy"); rect(11, 12 + y, 17, 1, "grey"); rect(11, 14 + y, 15, 1, "grey"); rect(24, 7 + y, 4, 4, "orange");
  }),

  // Seen from the side. Frames 0 to 7 are one walk cycle, 8 to 15 breathe and blink.
  walker: frames(16, ({ rect, box, poly, line, outline }, f) => {
    const walking = f < 8;
    const angle = (f / 8) * Math.PI * 2;
    const dip = (at) => (walking ? Math.abs(Math.cos((at / 8) * Math.PI * 2)) > 0.6 : at > 11);
    const y = dip(f) ? 1 : 0;
    const head = walking ? (dip(f - 1) ? 1 : 0) : y; // the head follows one frame late
    const limb = (points, width, color) => points.slice(1).forEach(([x2, y2], i) => {
      for (let w = 0; w < width; w++) line(points[i][0] + w, points[i][1], x2 + w, y2, color);
    });
    // A foot slides back on the ground, then swings forward through the air.
    const leg = (turn, resting, color, shoe) => {
      const foot = walking ? 18 + Math.round(6 * Math.cos(turn)) : resting;
      const lift = walking ? Math.round(3.4 * Math.max(0, -Math.sin(turn))) : 0;
      limb([[18, 29 + y], [Math.round((18 + foot) / 2) + (lift ? 2 : 0), 33 - Math.round(lift / 2)], [foot, 37 - lift]], 4, color);
      rect(foot, 37 - lift, 6, 2, shoe);
    };
    const arm = (turn, sleeve, edge) => {
      const swing = walking ? Math.round(-6 * Math.cos(turn)) : 0;
      const hand = [19 + swing, 29 + y - (Math.abs(swing) > 3 ? 1 : 0)];
      if (edge) { limb([[18, 22 + y], [hand[0] - 1, hand[1] + 1]], 5, "ink"); rect(hand[0], hand[1] + 2, 3, 1, "ink"); }
      limb([[19, 22 + y], hand], 3, sleeve);
      rect(hand[0], hand[1], 3, 2, "skin");
    };

    rect(11, 39, 19, 1, "shadow");
    arm(angle + Math.PI, "grey");
    leg(angle + Math.PI, 20, "navy", "cloud");
    leg(angle, 16, "blue", "white");
    box(14, 20 + y, 13, 11, "white"); rect(14, 21 + y, 3, 9, "cloud");
    box(12, 5 + head, 17, 15, "skin"); rect(12, 7 + head, 4, 12, "tan"); rect(15, 18 + head, 12, 1, "tan");
    outline();
    arm(angle, "cloud", true);
    poly([[11, 13 + head], [10, 6 + head], [13, 2 + head], [20, head], [27, 2 + head], [30, 6 + head], [30, 9 + head], [27, 9 + head], [25, 7 + head], [18, 8 + head], [16, 13 + head]], "hair");
    line(17, 3 + head, 23, 2 + head, "slate");
    rect(14, 12 + head, 2, 3, "skin");
    for (const x of [18, 24]) {
      box(x, 10 + head, 5, 5, "ink"); rect(x + 1, 11 + head, 3, 3, "white");
      if (f === 15) { rect(x + 1, 11 + head, 3, 3, "skin"); line(x + 1, 13 + head, x + 3, 13 + head, "tan"); }
      else rect(x + 3, 12 + head, 1, 2, "ink");
    }
    line(15, 11 + head, 18, 11 + head, "ink"); line(22, 17 + head, 25, 17 + head, "bark"); rect(26, 16 + head, 1, 1, "bark");
  }),

  // Building kept dry by an umbrella
  umbrella: frames(4, ({ rect, oval, line, dots, outline }, f) => {
    rect(4, 38, 32, 1, "shadow");
    oval(20, 14, 17.5, 12, "red"); rect(2, 14, 37, 13, null);
    oval(20, 14, 6, 12, "orange", "red"); oval(33, 14, 9, 12, "wine", "red");
    rect(19, 14, 2, 8, "slate");
    rect(10, 20, 20, 18, "white"); rect(26, 20, 4, 18, "cloud"); rect(8, 19, 24, 2, "grey");
    outline();
    for (const y of [23, 28]) for (const x of [12, 18, 24]) rect(x, y, 4, 3, "sky");
    rect(18, 23, 4, 3, f < 2 ? "yellow" : "sky"); rect(24, 28, 4, 3, f < 2 ? "sky" : "yellow");
    rect(17, 33, 6, 5, "ink"); rect(18, 34, 4, 4, "wood"); dots([[20, 36]], "yellow");
    rect(20, 0, 1, 2, "ink");
    for (const [x, start] of [[3, 0], [6, 9], [34, 4], [37, 13]]) { const y = 17 + ((start + f * 4) % 16); line(x, y, x, y + 2, "blue"); }
  }),

  // Graduation cap on a stack of course books, the tassel swinging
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
};
