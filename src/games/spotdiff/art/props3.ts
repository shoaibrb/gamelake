/**
 * The third part of the prop kit, for the scenes in scenes3.ts (toy shop, library, market, station, farm, space, bathroom,
 * playground, music room, art studio, picnic, autumn wood, city at night, laundry, desert, workshop, party, sweet shop).
 * Same rules as props.ts: drawn round the origin (standing things: bottom centre; wall, hanging and floating things: centre or
 * top), colour roles only, everything inside `box`.
 *
 * The site's content rules hold for every prop (and no flags, text, brands or alcohol).
 */
import type { PropDef, Role, Shape } from "./types";

const dot = (x: number, y: number, r: number, fill: Role, flat = true): Shape => ({ e: [x, y, r, r], fill, flat });
const f = (n: number) => n.toFixed(1);
const spread = (n: number, w: number) => Array.from({ length: n }, (_, i) => (n === 1 ? 0 : -w / 2 + (i * w) / (n - 1)));
const ROW: Role[] = ["red", "blue", "yellow", "green", "purple", "orange", "teal", "pink"];
const after = (c: Role, i: number): Role => ROW[(Math.max(0, ROW.indexOf(c)) + i) % ROW.length];
const BRIGHT: Role[] = ["red", "blue", "yellow", "green", "purple", "orange", "teal", "pink"];

function star(x: number, y: number, r: number): string {
  let d = "";
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    d += `${i ? "L" : "M"}${f(x + Math.cos(a) * rr)} ${f(y + Math.sin(a) * rr)}`;
  }
  return d + "Z";
}

export const PROPS3: Record<string, PropDef> = {
  // ---------------- toy shop ----------------
  robot: {
    box: [-15, -47, 15, 0],
    colours: ["red", "blue", "teal", "yellow", "purple"],
    variants: 2,
    ops: ["colour", "variant", "flip", "move"],
    draw: (it) => [
      { r: [-8, -11, 6, 11, 1], fill: "grey" },
      { r: [2, -11, 6, 11, 1], fill: "grey" },
      { r: [-15, -27, 4, 13, 2], fill: "grey" },
      { r: [11, -36, 4, 12, 2], fill: "grey" },
      { r: [-11, -29, 22, 19, 3], fill: it.c, shine: true },
      { r: [-5, -24, 10, 7, 1], fill: "yellow", flat: true },
      { r: [-8, -40, 16, 11, 3], fill: "grey", shine: true },
      dot(-3.5, -35, 1.8, "dark"),
      dot(3.5, -35, 1.8, "dark"),
      ...(it.v
        ? [{ p: "M-5 -40 L-7 -46 M5 -40 L7 -46", fill: "dark", line: 1.4 } as Shape, dot(-7, -46, 1.6, "red", false), dot(7, -46, 1.6, "red", false)]
        : [{ p: "M0 -40 V-45", fill: "dark", line: 1.4 } as Shape, dot(0, -45, 2.2, it.c === "red" ? "yellow" : "red", false)]),
    ],
  },
  toytrain: {
    box: [-46, -28, 30, 0],
    colours: ["red", "blue", "green", "yellow"],
    count: [1, 3],
    ops: ["count", "colour", "flip", "move"],
    draw: (it) => {
      const out: Shape[] = [
        { r: [8, -22, 22, 18, 2], fill: it.c, shine: true },
        { r: [10, -28, 10, 7, 1], fill: "dark" },
        { r: [22, -20, 6, 6, 1], fill: "sky", flat: true },
        dot(13, -3, 3.4, "dark", false),
        dot(25, -3, 3.4, "dark", false),
      ];
      for (let i = 0; i < it.n; i++) {
        const x = 6 - (i + 1) * 17;
        out.push({ r: [x, -15, 15, 11, 1.5], fill: after(it.c, i + 1), shine: true }, dot(x + 4, -3, 3, "dark", false), dot(x + 11, -3, 3, "dark", false));
      }
      return out;
    },
  },
  drum: {
    box: [-15, -32, 15, 0],
    colours: ["red", "blue", "yellow", "teal", "purple"],
    variants: 2,
    ops: ["colour", "variant", "move"],
    draw: (it) => [
      { r: [-14, -20, 28, 18, 2], fill: it.c, shine: true },
      { p: "M-14 -20 L-7 -4 L0 -20 L7 -4 L14 -20", fill: "white", line: 1.6, flat: true },
      { e: [0, -20, 14, 4], fill: "cream" },
      { e: [0, -2, 14, 3], fill: it.c },
      ...(it.v ? [{ p: "M-11 -30 L5 -21 M11 -30 L-5 -21", fill: "wood", line: 2.2 } as Shape, dot(-11, -30, 2, "wood", false), dot(11, -30, 2, "wood", false)] : []),
    ],
  },
  rocket: {
    box: [-15, -58, 15, 14],
    colours: ["red", "blue", "orange", "teal", "purple"],
    variants: 2,
    ops: ["colour", "variant", "size", "move"],
    draw: (it) => [
      ...(it.v ? [{ p: "M-6 0 Q0 16 6 0Z", fill: "orange" } as Shape, { p: "M-3 0 Q0 9 3 0Z", fill: "yellow", flat: true } as Shape] : []),
      { p: "M-9 -10 L-15 0 L-9 -2Z M9 -10 L15 0 L9 -2Z", fill: "grey" },
      { p: "M-9 0 V-36 Q0 -58 9 -36 V0Z", fill: "white", shine: true },
      { p: "M-9 -36 Q0 -58 9 -36Z", fill: it.c },
      { r: [-9, -8, 18, 6, 0], fill: it.c, flat: true },
      { e: [0, -26, 4.6, 4.6], fill: "glass" },
    ],
  },
  // ---------------- library ----------------
  bookstack: {
    box: [-17, -27, 17, 0],
    colours: ["red", "blue", "yellow", "green", "purple"],
    count: [2, 5],
    ops: ["count", "colour", "move"],
    draw: (it) => {
      const out: Shape[] = [];
      for (let i = 0; i < it.n; i++) {
        const w = [32, 26, 30, 24, 28][i];
        const x = [-16, -12, -15, -11, -14][i];
        out.push({ r: [x, -5.2 * (i + 1), w, 5, 1], fill: after(it.c, i) }, { p: `M${x + w - 3} ${f(-5.2 * (i + 1) + 1)} v3`, fill: "cream", line: 1, flat: true });
      }
      return out;
    },
  },
  ladder: {
    box: [-15, -152, 15, 2],
    ops: [],
    draw: () => {
      const out: Shape[] = [{ p: "M-12 0 L-6 -150 M12 0 L6 -150", fill: "wood", line: 3.4 }];
      for (let y = -16; y > -150; y -= 20) out.push({ p: `M${f(-12 + (-y / 150) * 6)} ${y} H${f(12 - (-y / 150) * 6)}`, fill: "wood", line: 2.6 });
      return out;
    },
  },
  magnifier: {
    box: [-12, -13, 16, 14],
    colours: ["red", "blue", "green", "wood", "purple"],
    ops: ["colour", "flip", "move"],
    draw: (it) => [
      { p: "M5 4 L15 13", fill: it.c, line: 4.4 },
      { e: [-2, -4, 9.5, 9.5], fill: "gold" },
      { e: [-2, -4, 7, 7], fill: "glass", flat: true },
      { p: "M-6 -7 q2 -3 5 -3", fill: "white", line: 1.4, flat: true },
    ],
  },
  armchair: {
    box: [-38, -54, 38, 0],
    colours: ["red", "green", "blue", "purple", "teal"],
    ops: ["colour"],
    draw: (it) => [
      { r: [-30, -6, 5, 6, 1], fill: "brown" },
      { r: [25, -6, 5, 6, 1], fill: "brown" },
      { r: [-28, -54, 56, 40, 12], fill: it.c, shine: true },
      { r: [-38, -32, 14, 28, 6], fill: it.c, shine: true },
      { r: [24, -32, 14, 28, 6], fill: it.c, shine: true },
      { r: [-26, -22, 52, 16, 4], fill: it.c },
    ],
  },
  // ---------------- market ----------------
  stall: {
    box: [-90, -150, 90, 0],
    colours: ["red", "blue", "green", "orange"],
    ops: ["colour"],
    draw: (it) => {
      const out: Shape[] = [
        { r: [-84, -150, 5, 150, 1], fill: "wood" },
        { r: [79, -150, 5, 150, 1], fill: "wood" },
        { r: [-90, -60, 180, 60, 2], fill: "wood" },
        { r: [-86, -56, 172, 6, 0], fill: "brown", flat: true, o: 0.5 },
        { r: [-90, -150, 180, 24, 2], fill: "white" },
      ];
      for (let i = 0; i < 6; i++) out.push({ r: [-90 + i * 30, -150, 15, 24, 0], fill: it.c, flat: true });
      let scal = "M-90 -126";
      for (let i = 0; i < 12; i++) scal += ` q7.5 10 15 0`;
      out.push({ p: scal + " Z", fill: it.c });
      return out;
    },
  },
  crate: {
    box: [-20, -30, 20, 0],
    colours: ["red", "orange", "yellow", "green", "purple"],
    count: [3, 5],
    ops: ["count", "colour", "move"],
    draw: (it) => {
      const out: Shape[] = [];
      const spots: [number, number][] = [[-11, -19], [0, -21], [11, -19], [-6, -26], [6, -26]];
      for (let i = 0; i < it.n; i++) out.push({ e: [spots[i][0], spots[i][1], 6, 5.5], fill: it.c, shine: true });
      out.push({ r: [-20, -18, 40, 18, 1], fill: "wood" }, { p: "M-20 -9 H20", fill: "brown", line: 1.2, flat: true });
      return out;
    },
  },
  pumpkin: {
    box: [-15, -24, 15, 0],
    colours: ["orange", "yellow", "green"],
    ops: ["colour", "size", "move"],
    draw: (it) => [
      { e: [-7, -10, 8, 10], fill: it.c, shine: true },
      { e: [7, -10, 8, 10], fill: it.c, shine: true },
      { e: [0, -10, 8, 10.5], fill: it.c, shine: true },
      { p: "M0 -20 q1 -3 3 -4", fill: "brown", line: 2.4 },
    ],
  },
  carrots: {
    box: [-18, -34, 18, 0],
    count: [2, 4],
    ops: ["count", "move"],
    draw: (it) =>
      spread(it.n, 16).flatMap((x, i) => {
        const tilt = (i - (it.n - 1) / 2) * 3;
        return [
          { p: `M${f(x + tilt - 1)} -22 l-3 -9 M${f(x + tilt + 1)} -22 l3 -9 M${f(x + tilt)} -22 v-10`, fill: "leaf", line: 1.8 } as Shape,
          { p: `M${f(x + tilt - 4)} -22 H${f(x + tilt + 4)} L${f(x)} 0Z`, fill: "orange", shine: true } as Shape,
        ];
      }),
  },
  melon: {
    box: [-17, -22, 17, 0],
    variants: 2,
    ops: ["variant", "size", "move"],
    draw: (it) =>
      it.v
        ? [
            { p: "M-17 -2 A17 17 0 0 1 17 -2Z", fill: "green" },
            { p: "M-14 -3 A14 14 0 0 1 14 -3Z", fill: "red", flat: true },
            dot(-6, -8, 1.2, "dark"),
            dot(0, -12, 1.2, "dark"),
            dot(6, -8, 1.2, "dark"),
            { r: [-17, -3, 34, 3, 1], fill: "green" },
          ]
        : [
            { e: [0, -11, 17, 11], fill: "green", shine: true },
            { p: "M-10 -19 q-4 8 0 16 M0 -22 v22 M10 -19 q4 8 0 16", fill: "leaf", line: 2, flat: true },
          ],
  },
  // ---------------- station ----------------
  train: {
    box: [-120, -84, 120, 0],
    colours: ["red", "blue", "green", "teal", "purple"],
    count: [3, 5],
    ops: ["colour", "count"],
    draw: (it) => {
      const out: Shape[] = [
        { r: [-120, -84, 240, 72, 10], fill: it.c, shine: true },
        { r: [-120, -30, 240, 6, 0], fill: "white", flat: true },
        { r: [-112, -14, 224, 6, 2], fill: "dark" },
      ];
      const xs = [-92, -52, -12, 28, 68];
      xs.forEach((x, i) => out.push({ r: [x, -70, 30, 28, 4], fill: i < it.n ? "yellow" : "night", flat: false }));
      for (const x of [-96, -64, 64, 96]) out.push(dot(x, -6, 7, "dark", false), dot(x, -6, 2.4, "grey"));
      return out;
    },
  },
  suitcase: {
    box: [-16, -32, 16, 0],
    colours: ["red", "blue", "green", "yellow", "purple", "brown"],
    variants: 2,
    ops: ["colour", "variant", "move"],
    draw: (it) => [
      { p: "M-6 -26 V-32 H6 V-26", fill: "dark", line: 2 },
      { r: [-16, -27, 32, 25, 4], fill: it.c, shine: true },
      dot(-10, -1, 2, "dark", false),
      dot(10, -1, 2, "dark", false),
      ...(it.v
        ? [{ r: [-16, -17, 32, 4, 0], fill: "tan", flat: true } as Shape]
        : [{ e: [-6, -19, 4, 4], fill: "yellow", flat: true } as Shape, { p: star(7, -12, 4.5), fill: "white", flat: true } as Shape]),
    ],
  },
  signal: {
    box: [-9, -82, 9, 0],
    variants: 2,
    ops: ["variant"],
    draw: (it) => [
      { r: [-2, -60, 4, 60, 1], fill: "grey" },
      { r: [-9, -82, 18, 30, 4], fill: "dark" },
      dot(0, -74, 5, it.v ? "night" : "red", false),
      dot(0, -60, 5, it.v ? "green" : "night", false),
    ],
  },
  // ---------------- farm ----------------
  barn: {
    box: [-64, -106, 64, 2],
    colours: ["red", "teal", "blue", "yellow"],
    variants: 2,
    ops: ["colour", "variant"],
    draw: (it) => [
      { p: "M-56 0 V-62 L-62 -62 L-30 -96 H30 L62 -62 H56 V0Z", fill: it.c, shine: true },
      { p: "M-62 -62 L-30 -96 H30 L62 -62", fill: "white", line: 4 },
      { r: [-10, -84, 20, 14, 1], fill: "white" },
      { r: [-22, -48, 44, 48, 1], fill: "white" },
      { r: [-19, -45, 38, 45, 0], fill: it.c, flat: true },
      ...(it.v ? [{ p: "M-19 -45 L19 0 M19 -45 L-19 0", fill: "white", line: 3 } as Shape] : [{ p: "M0 -45 V0", fill: "white", line: 3 } as Shape]),
      { p: "M0 -104 V-96", fill: "dark", line: 1.6 },
    ],
  },
  cow: {
    box: [-26, -34, 27, 0],
    colours: ["dark", "brown"],
    variants: 2,
    ops: ["colour", "variant", "flip", "move"],
    draw: (it) => [
      { r: [-18, -12, 4, 12, 1], fill: "white" },
      { r: [-8, -12, 4, 12, 1], fill: "white" },
      { r: [6, -12, 4, 12, 1], fill: "white" },
      { r: [14, -12, 4, 12, 1], fill: "white" },
      { r: [-21, -28, 42, 18, 8], fill: "white", shine: true },
      ...(it.v
        ? [{ e: [-8, -21, 7, 5], fill: it.c, flat: true } as Shape, { e: [8, -15, 5, 4], fill: it.c, flat: true } as Shape]
        : [{ e: [4, -22, 8, 5], fill: it.c, flat: true } as Shape, { e: [-12, -16, 4, 3.5], fill: it.c, flat: true } as Shape]),
      { p: "M-21 -24 q-5 2 -5 10", fill: "white", line: 1.6 },
      { e: [21, -26, 7, 7], fill: "white" },
      { e: [23, -22, 5, 3.6], fill: "pink", flat: true },
      { p: "M17 -32 l-3 -2 M24 -32 l3 -2", fill: "tan", line: 1.8 },
      dot(20, -28, 1, "dark"),
    ],
  },
  sheep: {
    box: [-19, -29, 21, 0],
    ops: ["flip", "move", "size"],
    draw: () => [
      { r: [-11, -10, 3.5, 10, 1], fill: "dark" },
      { r: [7, -10, 3.5, 10, 1], fill: "dark" },
      { p: "M-17 -12 q-3 -8 4 -10 q2 -6 9 -4 q4 -5 10 -1 q7 -2 7 6 q4 6 -3 9 q-2 4 -9 2 q-5 3 -10 0 q-7 2 -8 -2Z", fill: "white", shine: true },
      { e: [15, -19, 5.5, 6.5], fill: "dark" },
      dot(17, -20, 1, "white"),
    ],
  },
  hen: {
    box: [-12, -25, 13, 0],
    colours: ["white", "brown", "orange"],
    ops: ["colour", "flip", "move"],
    draw: (it) => [
      { p: "M-3 -4 v4 M3 -4 v4", fill: "orange", line: 1.6 },
      { p: "M-12 -18 q0 14 12 14 q10 0 10 -10 q0 -5 -4 -7 Z", fill: it.c, shine: true },
      { e: [6, -18, 5.5, 5.5], fill: it.c },
      { p: "M4 -23 q2 -3 4 0 q2 -3 3 1Z", fill: "red", flat: true },
      { p: "M11 -18 l2 1 l-2 1Z", fill: "orange", flat: true },
      dot(7, -19, 0.9, "dark"),
    ],
  },
  haybale: {
    box: [-20, -48, 20, 0],
    count: [1, 2],
    ops: ["count", "move"],
    draw: (it) => {
      const out: Shape[] = [];
      for (let i = 0; i < it.n; i++) {
        const y = -24 * i;
        out.push({ r: [-20 + i * 3, y - 24, 40 - i * 6, 24, 4], fill: "yellow", shine: true }, { p: `M${-16 + i * 3} ${y - 16} H${16 - i * 3} M${-16 + i * 3} ${y - 8} H${16 - i * 3}`, fill: "orange", line: 1.2, flat: true });
      }
      return out;
    },
  },
  tractor: {
    box: [-34, -46, 34, 0],
    colours: ["red", "green", "blue", "yellow"],
    ops: ["colour", "flip"],
    draw: (it) => [
      { r: [-22, -46, 24, 6, 1], fill: it.c },
      { r: [-20, -40, 4, 18, 0], fill: "dark" },
      { r: [-2, -40, 4, 18, 0], fill: "dark" },
      { r: [-22, -24, 54, 14, 3], fill: it.c, shine: true },
      { r: [14, -32, 4, 10, 1], fill: "dark" },
      dot(-16, -14, 14, "dark", false),
      dot(-16, -14, 5, "grey"),
      dot(24, -8, 8, "dark", false),
      dot(24, -8, 3, "grey"),
    ],
  },
  // ---------------- space ----------------
  planet: {
    box: [-26, -22, 26, 22],
    colours: ["orange", "purple", "teal", "pink", "blue"],
    variants: 2,
    ops: ["colour", "variant", "size", "move"],
    draw: (it) => [
      { e: [0, 0, 17, 17], fill: it.c, shine: true },
      { p: "M-15 -5 q15 4 30 0 M-14 7 q14 4 28 0", fill: "white", line: 1.6, flat: true, o: 0.5 },
      ...(it.v ? [{ p: "M-26 4 Q0 18 26 -4 M-26 4 Q-20 -2 -16 -2 M26 -4 Q20 -8 16 -6", fill: "gold", line: 2.6 } as Shape] : []),
    ],
  },
  astronaut: {
    box: [-17, -40, 17, 0],
    colours: ["red", "blue", "orange", "teal"],
    ops: ["colour", "flip", "move"],
    draw: (it) => [
      { r: [-9, -12, 7, 12, 3], fill: "white" },
      { r: [2, -12, 7, 12, 3], fill: "white" },
      { r: [-17, -27, 6, 12, 3], fill: "white" },
      { r: [11, -34, 6, 12, 3], fill: "white" },
      { r: [-12, -28, 24, 18, 5], fill: "white", shine: true },
      { r: [-5, -24, 10, 7, 1], fill: it.c, flat: true },
      { e: [0, -33, 9, 8], fill: "white", shine: true },
      { e: [1, -33, 6.5, 5], fill: "night", flat: true },
      { p: "M-2 -35 q2 -2 4 -1", fill: "white", line: 1, flat: true },
    ],
  },
  satellite: {
    box: [-27, -11, 27, 11],
    ops: ["flip", "move", "size"],
    draw: () => [
      { r: [-27, -6, 16, 12, 1], fill: "blue" },
      { p: "M-19 -6 V6 M-27 0 H-11", fill: "white", line: 0.8, flat: true },
      { r: [11, -6, 16, 12, 1], fill: "blue" },
      { p: "M19 -6 V6 M11 0 H27", fill: "white", line: 0.8, flat: true },
      { r: [-8, -8, 16, 16, 2], fill: "gold", shine: true },
      { p: "M4 -8 Q12 -12 6 -2", fill: "grey" },
      { p: "M6 -8 L10 -11", fill: "grey", line: 1.2 },
    ],
  },
  ufo: {
    box: [-25, -16, 25, 9],
    colours: ["green", "purple", "pink", "teal"],
    ops: ["colour", "move", "size"],
    draw: (it) => [
      { e: [0, -6, 10, 10], fill: "glass", o: 0.8 },
      { e: [0, 2, 25, 7], fill: it.c, shine: true },
      dot(-14, 3, 1.8, "yellow"),
      dot(0, 5, 1.8, "yellow"),
      dot(14, 3, 1.8, "yellow"),
    ],
  },
  comet: {
    box: [-32, -9, 9, 9],
    ops: ["flip", "move"],
    draw: () => [
      { p: "M0 -8 L-32 -2 L-24 0 L-32 4 L0 8Z", fill: "yellow", o: 0.6, flat: true },
      { e: [0, 0, 8.5, 8.5], fill: "white", shine: true },
    ],
  },
  // ---------------- bathroom ----------------
  bathtub: {
    box: [-84, -62, 84, 0],
    colours: ["white", "pink", "teal", "yellow"],
    ops: ["colour"],
    draw: (it) => [
      { r: [-70, -8, 8, 8, 2], fill: "gold" },
      { r: [62, -8, 8, 8, 2], fill: "gold" },
      { p: "M-82 -46 H82 V-34 Q82 -8 56 -8 H-56 Q-82 -8 -82 -34Z", fill: it.c, shine: true },
      { r: [-84, -50, 168, 6, 3], fill: it.c },
      { p: "M-70 -50 q8 -10 16 0 q8 -10 16 0 q8 -10 16 0", fill: "white", shine: true },
      { p: "M70 -50 V-60 H58", fill: "grey", line: 3 },
    ],
  },
  duck: {
    box: [-11, -17, 13, 0],
    colours: ["yellow", "orange", "pink", "blue"],
    ops: ["colour", "flip", "move"],
    draw: (it) => [
      { p: "M-11 -10 q0 10 11 10 q11 0 11 -8 q-4 2 -9 -2 Z", fill: it.c, shine: true },
      { e: [4, -12, 5.5, 5], fill: it.c, shine: true },
      { p: "M9 -12 l4 1 l-4 2Z", fill: "orange", flat: true },
      dot(5, -13.5, 0.9, "dark"),
    ],
  },
  mirror: {
    box: [-24, -30, 24, 30],
    variants: 3,
    ops: ["variant"],
    draw: (it) => {
      const frame: Shape =
        it.v === 0 ? { e: [0, 0, 24, 30], fill: "gold" } : it.v === 1 ? { r: [-22, -28, 44, 56, 4], fill: "gold" } : { p: "M-22 30 V-8 A22 22 0 0 1 22 -8 V30Z", fill: "gold" };
      const glass: Shape =
        it.v === 0 ? { e: [0, 0, 20, 26], fill: "glass", flat: true } : it.v === 1 ? { r: [-18, -24, 36, 48, 2], fill: "glass", flat: true } : { p: "M-18 26 V-8 A18 18 0 0 1 18 -8 V26Z", fill: "glass", flat: true };
      return [frame, glass, { p: "M-8 -12 l10 -8 M-8 -4 l14 -12", fill: "white", line: 2, flat: true }];
    },
  },
  toothcup: {
    box: [-9, -30, 9, 0],
    colours: ["teal", "pink", "blue", "yellow"],
    count: [1, 3],
    ops: ["count", "colour", "move"],
    draw: (it) => {
      const out: Shape[] = [];
      spread(it.n, 8).forEach((x, i) => out.push({ p: `M${f(x)} -12 L${f(x + (i - 1) * 2)} -28`, fill: after(it.c, i + 2), line: 2.4 }));
      out.push({ p: "M-8 -15 H8 L6 0 H-6Z", fill: it.c, shine: true });
      return out;
    },
  },
  soap: {
    box: [-11, -9, 11, 0],
    colours: ["pink", "teal", "yellow", "purple"],
    ops: ["colour", "move"],
    draw: (it) => [{ r: [-11, -9, 22, 9, 4], fill: it.c, shine: true }],
  },
  hangtowel: {
    box: [-16, -3, 16, 40],
    colours: ["red", "blue", "yellow", "teal", "pink"],
    variants: 2,
    ops: ["colour", "variant"],
    draw: (it) => [
      { r: [-15, 0, 30, 40, 2], fill: it.c },
      ...(it.v ? [{ p: "M-15 30 H15 M-15 34 H15", fill: "white", line: 2, flat: true } as Shape] : [{ r: [-15, 0, 30, 7, 0], fill: "white", flat: true, o: 0.6 } as Shape]),
      { r: [-16, -3, 32, 4, 2], fill: "grey" },
    ],
  },
  // ---------------- playground ----------------
  slide: {
    box: [-52, -94, 52, 0],
    colours: ["red", "yellow", "blue", "teal"],
    ops: ["colour"],
    draw: (it) => [
      { p: "M-46 0 V-90 M-26 0 V-90", fill: "grey", line: 3 },
      { p: "M-46 -18 H-26 M-46 -38 H-26 M-46 -58 H-26 M-46 -78 H-26", fill: "grey", line: 2.4 },
      { r: [-50, -94, 28, 6, 2], fill: it.c },
      { p: "M-24 -92 Q10 -70 24 -14 Q30 0 52 0 V-8 Q38 -8 32 -20 Q16 -78 -24 -84Z", fill: it.c, shine: true },
    ],
  },
  swing: {
    box: [-46, -95, 46, 2],
    colours: ["red", "blue", "yellow", "green", "purple"],
    count: [1, 2],
    ops: ["colour", "count"],
    draw: (it) => {
      const out: Shape[] = [{ p: "M-44 0 L-34 -92 L-24 0 M44 0 L34 -92 L24 0", fill: "teal", line: 3.4 }, { r: [-36, -94, 72, 5, 2], fill: "teal" }];
      const xs = it.n === 1 ? [0] : [-14, 14];
      for (const x of xs) out.push({ p: `M${x - 7} -89 V-28 M${x + 7} -89 V-28`, fill: "dark", line: 1.2 }, { r: [x - 9, -30, 18, 5, 2], fill: it.c });
      return out;
    },
  },
  seesaw: {
    box: [-38, -30, 38, 2],
    colours: ["red", "blue", "yellow", "green"],
    ops: ["colour", "flip"],
    draw: (it) => [
      { p: "M-8 0 L0 -14 L8 0Z", fill: "grey" },
      { p: "M-38 -4 L38 -24 L38 -18 L-38 2Z", fill: it.c, shine: true },
      { p: "M-30 -2 V-12 M30 -18 V-28", fill: "dark", line: 2 },
    ],
  },
  // ---------------- music room ----------------
  piano: {
    box: [-58, -84, 58, 0],
    colours: ["dark", "wood", "red"],
    ops: ["colour"],
    draw: (it) => {
      const out: Shape[] = [
        { r: [-52, -10, 6, 10, 1], fill: it.c },
        { r: [46, -10, 6, 10, 1], fill: it.c },
        { r: [-58, -84, 116, 44, 4], fill: it.c, shine: true },
        { r: [-58, -42, 116, 12, 2], fill: it.c },
        { r: [-54, -40, 108, 8, 0], fill: "white", flat: true },
      ];
      for (let i = 0; i < 15; i++) if (i % 7 !== 2 && i % 7 !== 6) out.push({ r: [-50 + i * 7, -40, 3.4, 5, 0], fill: "dark", flat: true });
      return out;
    },
  },
  guitar: {
    box: [-13, -60, 13, 0],
    colours: ["red", "wood", "blue", "orange", "teal"],
    ops: ["colour", "move"],
    draw: (it) => [
      { r: [-1.8, -56, 3.6, 34, 1], fill: "brown" },
      { r: [-3.5, -60, 7, 7, 1.5], fill: "brown" },
      { p: "M0 -26 q-12 -3 -9 7 q-4 4 -4 9 q0 10 13 10 q13 0 13 -10 q0 -5 -4 -9 q3 -10 -9 -7Z", fill: it.c, shine: true },
      dot(0, -14, 3.4, "dark", false),
      { r: [-5, -7, 10, 2, 1], fill: "dark" },
      { p: "M-4 -50 l-3 -3 M4 -50 l3 -3", fill: "grey", line: 1.2 },
    ],
  },
  note: {
    box: [-11, -14, 12, 10],
    colours: ["dark", "blue", "red", "purple"],
    variants: 2,
    ops: ["colour", "variant", "move"],
    draw: (it) =>
      it.v
        ? [{ e: [-6, 6, 4.6, 3.6], fill: it.c }, { e: [7, 3, 4.6, 3.6], fill: it.c }, { p: "M-2 6 V-12 L11 -14 V3", fill: it.c, line: 2 }, { p: "M-2 -8 L11 -10", fill: it.c, line: 3 }]
        : [{ e: [-3, 6, 5, 3.8], fill: it.c }, { p: "M1.5 6 V-13 q6 3 6 10", fill: it.c, line: 2 }],
  },
  maracas: {
    box: [-15, -28, 15, 0],
    colours: ["red", "yellow", "green", "orange", "purple"],
    ops: ["colour", "move"],
    draw: (it) => [
      { p: "M-4 0 L-7 -12 M4 0 L7 -12", fill: "wood", line: 3 },
      { e: [-9, -19, 6.5, 8.5], fill: it.c, shine: true },
      { e: [9, -19, 6.5, 8.5], fill: after(it.c, 2), shine: true },
      { p: "M-14 -19 q5 3 10 0 M4 -19 q5 3 10 0", fill: "white", line: 1.4, flat: true },
    ],
  },
  // ---------------- art studio ----------------
  easel: {
    box: [-32, -114, 32, 2],
    variants: 3,
    ops: ["variant"],
    draw: (it) => {
      const out: Shape[] = [
        { p: "M-26 0 L-6 -112 M26 0 L6 -112 M0 -40 L0 0", fill: "wood", line: 3.4 },
        { r: [-30, -44, 60, 5, 1], fill: "wood" },
        { r: [-28, -102, 56, 58, 2], fill: "white" },
      ];
      if (it.v === 0) out.push({ r: [-25, -99, 50, 52, 0], fill: "sky", flat: true }, { e: [10, -84, 8, 8], fill: "yellow", flat: true }, { p: "M-25 -47 L-6 -70 L8 -56 L25 -64 V-47Z", fill: "green", flat: true });
      if (it.v === 1) out.push({ r: [-25, -99, 50, 52, 0], fill: "cream", flat: true }, { e: [0, -73, 13, 13], fill: "red", flat: true }, { r: [-6, -64, 12, 12, 0], fill: "blue", flat: true });
      if (it.v === 2) out.push({ r: [-25, -99, 50, 52, 0], fill: "water", flat: true }, { p: "M-14 -58 H14 L8 -52 H-8Z M0 -60 V-86 L12 -62Z", fill: "white", flat: true });
      return out;
    },
  },
  paintpot: {
    box: [-9, -17, 9, 0],
    colours: ["red", "blue", "yellow", "green", "purple", "orange"],
    ops: ["colour", "move"],
    draw: (it) => [
      { r: [-9, -14, 18, 14, 2], fill: "white", shine: true },
      { r: [-9, -16, 18, 5, 2], fill: it.c },
      { p: "M-5 -12 v5", fill: it.c, line: 2.6, flat: true },
    ],
  },
  palette: {
    box: [-19, -13, 19, 13],
    count: [3, 5],
    ops: ["count", "flip", "move"],
    draw: (it) => {
      const out: Shape[] = [
        { p: "M-18 0 Q-18 -13 0 -13 Q18 -13 18 0 Q18 13 2 12 Q-4 12 -4 6 Q-4 2 -10 4 Q-18 6 -18 0Z", fill: "wood", shine: true },
        dot(10, 4, 3, "dark", false),
      ];
      const spots: [number, number, Role][] = [[-11, -4, "red"], [-3, -8, "yellow"], [6, -8, "blue"], [12, -2, "green"], [-12, 3, "purple"]];
      for (let i = 0; i < it.n; i++) out.push(dot(spots[i][0], spots[i][1], 3.2, spots[i][2], false));
      return out;
    },
  },
  // ---------------- picnic ----------------
  blanket: {
    box: [-58, -14, 58, 14],
    colours: ["red", "blue", "green", "yellow"],
    variants: 2,
    ops: ["colour", "variant"],
    draw: (it) => {
      const out: Shape[] = [{ p: "M-54 -14 H54 L58 14 H-58Z", fill: "white" }];
      if (it.v === 0) for (let i = 0; i < 8; i++) for (let r = 0; r < 2; r++) if ((i + r) % 2 === 0) out.push({ p: `M${f(-54 + i * 13.5 - r * 2)} ${-14 + r * 14} h13.5 l1 14 h-13.5Z`, fill: it.c, flat: true });
      if (it.v === 1) for (let i = 0; i < 4; i++) out.push({ p: `M${f(-54 + i * 30)} -14 h14 l1 28 h-14Z`, fill: it.c, flat: true });
      return out;
    },
  },
  sandwich: {
    box: [-13, -13, 13, 0],
    variants: 2,
    ops: ["variant", "move"],
    draw: (it) => [
      { p: "M-13 0 L0 -13 L13 0Z", fill: "tan" },
      { p: "M-11 -2 L0 -12 L11 -2", fill: it.v ? "red" : "leaf", line: 2.6, flat: true },
      { p: "M-12 -1 H12", fill: "yellow", line: 1.8, flat: true },
    ],
  },
  // ---------------- autumn wood ----------------
  maple: {
    box: [-48, -132, 48, 0],
    colours: ["orange", "red", "yellow", "green"],
    ops: ["colour"],
    draw: (it) => [
      { p: "M-4 -60 L-18 -82 M4 -64 L16 -88", fill: "brown", line: 3.4 },
      { p: "M-8 0 L-5 -64 L5 -64 L8 0Z", fill: "brown" },
      { e: [0, -96, 44, 34], fill: it.c, shine: true },
      { e: [-26, -76, 20, 16], fill: it.c, shine: true },
      { e: [26, -78, 20, 16], fill: it.c, shine: true },
      { e: [0, -118, 24, 14], fill: it.c, shine: true },
    ],
  },
  leaf: {
    box: [-9, -9, 9, 9],
    colours: ["orange", "red", "yellow", "brown"],
    ops: ["colour", "flip", "move"],
    draw: (it) => [
      { p: "M-8 6 Q-9 -6 6 -8 Q9 6 -8 6Z", fill: it.c },
      { p: "M-8 6 L4 -5", fill: "brown", line: 1, flat: true },
      { p: "M-8 6 l-1 3", fill: "brown", line: 1.4 },
    ],
  },
  squirrel: {
    box: [-17, -27, 14, 0],
    colours: ["orange", "brown", "grey"],
    ops: ["colour", "flip", "move"],
    draw: (it) => [
      { p: "M-4 -6 Q-18 -6 -16 -20 Q-14 -28 -6 -26 Q-12 -20 -8 -14 Q-6 -10 -4 -10Z", fill: it.c, shine: true },
      { e: [3, -8, 7, 8], fill: it.c, shine: true },
      { e: [7, -18, 5.5, 5], fill: it.c },
      { p: "M5 -22 l1 -4 l2 3Z", fill: it.c },
      dot(9, -19, 0.9, "dark"),
      { e: [5, -1.5, 4, 1.5], fill: it.c },
      dot(10, -10, 2.2, "brown", false),
    ],
  },
  hedgehog: {
    box: [-17, -17, 17, 0],
    ops: ["flip", "move"],
    draw: () => [
      { p: "M-16 -2 L-17 -8 L-13 -9 L-14 -14 L-9 -13 L-8 -17 L-3 -14 L0 -17 L3 -13 L7 -15 L8 -10 L12 -10 L10 -4 Z", fill: "brown" },
      { p: "M6 -10 Q16 -8 17 -3 Q12 0 4 0Z", fill: "tan" },
      { e: [-4, -1, 12, 2], fill: "brown", flat: true },
      dot(10, -6, 1, "dark"),
      dot(17, -3, 1.4, "dark"),
    ],
  },
  acorn: {
    box: [-14, -13, 14, 0],
    count: [1, 3],
    ops: ["count", "move"],
    draw: (it) =>
      spread(it.n, 16).flatMap((x) => [
        { e: [x, -5, 3.6, 5], fill: "wood", shine: true } as Shape,
        { p: `M${f(x - 4.5)} -8 Q${f(x)} -13 ${f(x + 4.5)} -8Z`, fill: "brown" } as Shape,
      ]),
  },
  // ---------------- city at night ----------------
  car: {
    box: [-31, -26, 31, 0],
    colours: ["red", "blue", "yellow", "teal", "purple", "green"],
    variants: 2,
    ops: ["colour", "variant", "flip", "move"],
    draw: (it) => [
      it.v
        ? { p: "M-30 -8 V-14 Q-30 -18 -24 -18 L-16 -26 H14 L22 -18 H26 Q30 -18 30 -12 V-8Z", fill: it.c, shine: true }
        : { p: "M-30 -8 V-14 Q-30 -18 -24 -18 L-12 -26 H6 L18 -18 H26 Q30 -18 30 -12 V-8Z", fill: it.c, shine: true },
      it.v ? { p: "M-14 -18 L-9 -23 H12 L17 -18Z", fill: "glass", flat: true } : { p: "M-10 -18 L-6 -23 H4 L12 -18Z", fill: "glass", flat: true },
      { e: [28, -13, 2.6, 2], fill: "yellow", flat: true },
      dot(-18, -6, 6, "dark", false),
      dot(18, -6, 6, "dark", false),
      dot(-18, -6, 2.2, "grey"),
      dot(18, -6, 2.2, "grey"),
    ],
  },
  tower: {
    box: [-30, -150, 30, 0],
    colours: ["navy", "purple", "brown", "teal"],
    count: [4, 8],
    ops: ["colour", "count"],
    draw: (it) => {
      const out: Shape[] = [{ r: [-30, -144, 60, 144, 1], fill: it.c }, { r: [-6, -150, 12, 6, 1], fill: it.c }];
      const spots: [number, number][] = [[-18, -126], [6, -104], [-18, -82], [6, -126], [-18, -60], [6, -60], [-18, -104], [6, -82]];
      spots.forEach(([x, y], i) => out.push({ r: [x, y, 12, 12, 1], fill: i < it.n ? "yellow" : "night", flat: i >= it.n }));
      return out;
    },
  },
  // ---------------- laundry ----------------
  washer: {
    box: [-32, -68, 32, 0],
    colours: ["white", "teal", "pink", "yellow"],
    variants: 2,
    ops: ["colour", "variant"],
    draw: (it) => [
      { r: [-32, -68, 64, 68, 4], fill: it.c, shine: true },
      { r: [-32, -68, 64, 12, 4], fill: it.c },
      dot(18, -62, 2.6, "dark", false),
      dot(10, -62, 2, "grey", false),
      { e: [0, -28, 20, 20], fill: "grey" },
      { e: [0, -28, 15, 15], fill: "glass", flat: true },
      it.v ? { p: "M-12 -24 q6 8 12 0 q6 8 12 0 V-18 Q0 -10 -12 -18Z", fill: "blue", flat: true } : { p: "M-12 -24 q6 8 12 0 q6 8 12 0 V-18 Q0 -10 -12 -18Z", fill: "red", flat: true },
    ],
  },
  sock: {
    box: [-8, -2, 9, 24],
    colours: ["red", "blue", "yellow", "green", "purple", "pink"],
    ops: ["colour", "flip", "move"],
    draw: (it) => [
      { p: "M-5 0 H4 V14 L8 18 Q9 23 4 23 L-4 20 Q-6 18 -5 14Z", fill: it.c },
      { r: [-5, 0, 9, 4, 0], fill: "white", flat: true },
      { r: [-2, -2, 3, 5, 1], fill: "wood" },
    ],
  },
  shirt: {
    box: [-17, -2, 17, 30],
    colours: ["red", "blue", "yellow", "green", "purple", "teal"],
    variants: 2,
    ops: ["colour", "variant", "move"],
    draw: (it) => [
      { p: "M-6 0 L-17 7 L-13 14 L-9 11 V30 H9 V11 L13 14 L17 7 L6 0 Q0 5 -6 0Z", fill: it.c },
      ...(it.v ? [{ p: "M-9 17 H9 M-9 23 H9", fill: "white", line: 2.4, flat: true } as Shape] : [{ p: star(0, 18, 5), fill: "white", flat: true } as Shape]),
      { r: [-8, -2, 3, 5, 1], fill: "wood" },
      { r: [5, -2, 3, 5, 1], fill: "wood" },
    ],
  },
  // ---------------- desert ----------------
  cactus: {
    box: [-18, -52, 18, 0],
    count: [0, 2],
    variants: 2,
    ops: ["count", "variant", "size"],
    draw: (it) => {
      const out: Shape[] = [];
      if (it.n >= 1) out.push({ p: "M-5 -22 H-12 Q-15 -22 -15 -26 V-38", fill: "green", line: 6 });
      if (it.n >= 2) out.push({ p: "M5 -28 H12 Q15 -28 15 -32 V-42", fill: "green", line: 6 });
      out.push({ r: [-6, -48, 12, 48, 6], fill: "green", shine: true }, { p: "M0 -44 V-4", fill: "leaf", line: 1, flat: true });
      if (it.v) out.push({ e: [0, -49, 4, 3], fill: "pink" });
      return out;
    },
  },
  camel: {
    box: [-30, -46, 30, 0],
    colours: ["red", "blue", "purple", "teal"],
    ops: ["colour", "flip", "move"],
    draw: (it) => [
      { r: [-18, -16, 4, 16, 1], fill: "tan" },
      { r: [-8, -16, 4, 16, 1], fill: "tan" },
      { r: [6, -16, 4, 16, 1], fill: "tan" },
      { r: [14, -16, 4, 16, 1], fill: "tan" },
      { p: "M-22 -16 Q-24 -30 -12 -32 Q-6 -44 2 -32 Q10 -42 16 -30 Q22 -28 20 -16Z", fill: "tan", shine: true },
      { p: "M18 -22 Q24 -28 22 -38 L28 -42 Q30 -38 27 -36 Q28 -24 20 -18Z", fill: "tan" },
      { p: "M-6 -33 H10 V-22 H-6Z", fill: it.c, flat: true },
      dot(26, -40, 0.9, "dark"),
    ],
  },
  lizard: {
    box: [-16, -7, 15, 0],
    colours: ["green", "teal", "orange"],
    ops: ["colour", "flip", "move"],
    draw: (it) => [
      { p: "M-16 -3 Q-6 -6 4 -5 Q12 -6 15 -3 Q12 0 4 -1 Q-6 0 -16 -3Z", fill: it.c, shine: true },
      { p: "M-2 -4 l-3 4 M6 -4 l3 4", fill: it.c, line: 1.6 },
      dot(12, -3.5, 0.8, "dark"),
    ],
  },
  // ---------------- workshop ----------------
  hammer: {
    box: [-15, -7, 15, 7],
    colours: ["red", "blue", "yellow", "wood"],
    ops: ["colour", "flip", "move"],
    draw: (it) => [
      { r: [-15, -2.5, 22, 5, 2], fill: it.c },
      { p: "M6 -7 H13 Q15 -7 15 -4 V5 Q15 7 12 7 H6Z", fill: "grey", shine: true },
    ],
  },
  wrench: {
    box: [-17, -6, 17, 6],
    colours: ["red", "blue", "yellow", "green"],
    ops: ["colour", "move"],
    draw: (it) => [
      { r: [-11, -2.5, 20, 5, 2], fill: "grey" },
      { p: "M8 -6 A6 6 0 1 1 8 6 L11 2 H14 V-2 H11Z", fill: "grey", shine: true },
      { r: [-17, -3.5, 12, 7, 3], fill: it.c },
    ],
  },
  saw: {
    box: [-23, -8, 23, 8],
    ops: ["flip", "move"],
    draw: () => {
      let teeth = "M-11 4";
      for (let i = 0; i < 11; i++) teeth += " l1.5 3 l1.5 -3";
      return [
        { p: "M-11 -6 H23 L23 4 H-11Z", fill: "grey", shine: true },
        { p: teeth, fill: "grey", line: 1 },
        { r: [-23, -8, 13, 14, 4], fill: "red" },
        { r: [-19, -4, 6, 6, 2], fill: "cream", flat: true },
      ];
    },
  },
  paintcan: {
    box: [-12, -26, 12, 0],
    colours: ["red", "blue", "yellow", "green", "purple"],
    variants: 2,
    ops: ["colour", "variant", "move"],
    draw: (it) => [
      { p: "M-9 -20 q9 -12 18 0", fill: "dark", line: 1.4 },
      { r: [-11, -20, 22, 20, 2], fill: "grey", shine: true },
      { r: [-11, -14, 22, 9, 0], fill: it.c, flat: true },
      { r: [-12, -22, 24, 4, 1.5], fill: "grey" },
      ...(it.v ? [{ p: "M-11 -18 h8 v8 q-2 4 -4 0 v-3 q-2 4 -4 0Z", fill: it.c } as Shape] : []),
    ],
  },
  toolbox: {
    box: [-22, -24, 22, 0],
    colours: ["red", "blue", "yellow", "green"],
    ops: ["colour", "move"],
    draw: (it) => [
      { p: "M-8 -18 V-24 H8 V-18", fill: "dark", line: 2 },
      { r: [-22, -18, 44, 18, 2], fill: it.c, shine: true },
      { r: [-22, -12, 44, 2, 0], fill: "dark", flat: true, o: 0.5 },
      { r: [-3, -14, 6, 5, 1], fill: "grey" },
    ],
  },
  // ---------------- party ----------------
  balloon: {
    box: [-11, -15, 11, 34],
    colours: ["red", "blue", "yellow", "green", "purple", "pink", "orange"],
    ops: ["colour", "size", "move"],
    draw: (it) => [
      { p: "M0 13 q-4 6 0 11 q4 5 0 10", fill: "dark", line: 1 },
      { p: "M0 13 Q-11 6 -11 -3 Q-11 -15 0 -15 Q11 -15 11 -3 Q11 6 0 13Z", fill: it.c, shine: true },
      { p: "M-2 13 L2 13 L0 16Z", fill: it.c },
      { p: "M-6 -6 q1 -5 5 -6", fill: "white", line: 1.6, flat: true },
    ],
  },
  partyhat: {
    box: [-9, -26, 9, 0],
    colours: ["red", "blue", "yellow", "green", "purple", "pink"],
    variants: 2,
    ops: ["colour", "variant", "move"],
    draw: (it) => [
      { p: "M-9 0 L0 -22 L9 0Z", fill: it.c, shine: true },
      ...(it.v ? [dot(-3, -6, 1.8, "white"), dot(2, -12, 1.8, "white"), dot(4, -4, 1.8, "white")] : [{ p: "M-6 -6 L4 -10 M-3 -13 L2 -15", fill: "white", line: 2, flat: true } as Shape]),
      dot(0, -23, 3, "yellow", false),
    ],
  },
  // ---------------- sweet shop ----------------
  icecream: {
    box: [-9, -38, 9, 0],
    colours: ["pink", "yellow", "cream", "green", "brown"],
    count: [1, 3],
    ops: ["count", "colour", "move"],
    draw: (it) => {
      const out: Shape[] = [{ p: "M-6 -14 L0 0 L6 -14Z", fill: "tan" }, { p: "M-4 -12 L3 -4 M4 -12 L-3 -4", fill: "brown", line: 0.8, flat: true }];
      const cols: Role[] = [it.c, after(it.c === "cream" || it.c === "brown" ? "pink" : it.c, 3), "brown"];
      for (let i = 0; i < it.n; i++) out.push({ e: [0, -18 - i * 7, 7.5 - i * 0.4, 6], fill: i === it.n - 1 ? it.c : cols[(i + 1) % 3], shine: true });
      return out;
    },
  },
  lollipop: {
    box: [-11, -36, 11, 0],
    colours: ["red", "blue", "yellow", "green", "purple", "pink"],
    variants: 2,
    ops: ["colour", "variant", "move"],
    draw: (it) => [
      { r: [-1.2, -18, 2.4, 18, 1], fill: "white" },
      { e: [0, -26, 10, 10], fill: it.c, shine: true },
      it.v ? { p: "M0 -26 m-6 0 a6 6 0 1 1 6 6 a4 4 0 1 1 -4 -4", fill: "white", line: 1.8, flat: true } : { p: "M-9 -22 L9 -30 M-8 -31 L4 -35", fill: "white", line: 2, flat: true },
    ],
  },
  candy: {
    box: [-17, -10, 17, 0],
    colours: BRIGHT,
    count: [1, 3],
    ops: ["count", "colour", "move"],
    draw: (it) =>
      spread(it.n, 20).flatMap((x, i) => {
        const c = after(it.c, i * 2);
        return [{ p: `M${f(x - 7)} -9 L${f(x - 4)} -5 L${f(x - 7)} -1Z M${f(x + 7)} -9 L${f(x + 4)} -5 L${f(x + 7)} -1Z`, fill: c } as Shape, { e: [x, -5, 4.5, 4.5], fill: c, shine: true } as Shape];
      }),
  },
};
