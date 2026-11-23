/**
 * The prop kit: every object a scene can hold, drawn around its own origin (standing things: bottom centre; wall things:
 * centre). Shapes use colour roles only, so the three looks can draw them their own way. Each prop says which changes it can
 * show between the two pictures (`ops`); the level builder only picks those.
 *
 * The site's content rules hold for every prop (and no flags, text or brands). New props must keep them.
 */
import type { Item, PropDef, Role, Shape } from "./types";
import { MORE_PROPS } from "./props2";
import { PROPS3 } from "./props3";

const ROW: Role[] = ["red", "blue", "yellow", "green", "purple", "orange", "teal", "pink"];
/** The n-th colour after `c` (books, blocks). */
const after = (c: Role, i: number): Role => {
  const k = ROW.indexOf(c);
  return ROW[((k < 0 ? 0 : k) + i * 3) % ROW.length];
};
const BLOCK: Role[] = ["red", "blue", "yellow", "green"];
const dot = (x: number, y: number, r: number, fill: Role, flat = true): Shape => ({ e: [x, y, r, r], fill, flat });

/** A five-point star path around (x, y). */
function star(x: number, y: number, r: number): string {
  let d = "";
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    d += `${i ? "L" : "M"}${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`;
  }
  return d + "Z";
}
const heart = (x: number, y: number, r: number) =>
  `M${x} ${y + r * 0.9} L${x - r} ${y - r * 0.05} A${r * 0.5} ${r * 0.5} 0 0 1 ${x} ${y - r * 0.6} A${r * 0.5} ${r * 0.5} 0 0 1 ${x + r} ${y - r * 0.05}Z`;

const BASE_PROPS: Record<string, PropDef> = {
  // ---------------- kitchen ----------------
  jar: {
    box: [-9, -27, 9, 0],
    colours: ["orange", "green", "red", "blue", "yellow", "purple"],
    variants: 2,
    ops: ["colour", "variant", "size", "move"],
    draw: (it) => [
      { r: [-8, -22, 16, 22, 3], fill: it.c, shine: true },
      { r: [-5, -16, 10, 7, 1], fill: "cream", flat: true },
      { r: [-9, -27, 18, 5, 2], fill: it.v ? "white" : "wood" },
      ...(it.v ? [{ p: "M-9 -24 l2 3 l2 -3 l2 3 l2 -3 l2 3 l2 -3 l2 3 l2 -3 l2 3", fill: "red", line: 1.2 } as Shape] : []),
    ],
  },
  mug: {
    box: [-8, -15, 12, 0],
    colours: ["red", "blue", "yellow", "green", "purple", "teal"],
    variants: 3,
    ops: ["colour", "variant", "flip", "move"],
    subtle: ["variant"],
    draw: (it) => [
      { p: "M4 -11 q7 0 7 4.5 q0 4.5 -7 4.5", fill: it.c, line: 2.4 },
      { r: [-7, -14, 12, 14, 2], fill: it.c, shine: true },
      ...(it.v === 1 ? [{ r: [-7, -9, 12, 3, 0], fill: "white", flat: true } as Shape] : []),
      ...(it.v === 2 ? [dot(-3, -9, 1.6, "white"), dot(1.5, -5, 1.6, "white"), dot(-3, -3, 1.6, "white")] : []),
    ],
  },
  plant: {
    box: [-15, -38, 15, 0],
    colours: ["orange", "blue", "white", "pink", "teal"],
    count: [3, 5],
    ops: ["count", "colour", "size", "move"],
    draw: (it) => {
      const out: Shape[] = [];
      for (let i = 0; i < it.n; i++) {
        const a = ((i - (it.n - 1) / 2) / Math.max(1, it.n - 1)) * 1.6;
        const x = Math.sin(a) * 9;
        const y = -14 - Math.cos(a) * 12;
        out.push({ p: `M0 -12 Q${(x * 0.6).toFixed(1)} ${(y + 6).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)} Q${(x * 0.4).toFixed(1)} ${(y + 1).toFixed(1)} 0 -12Z`, fill: i % 2 ? "leaf" : "green" });
        out.push({ e: [x, y - 6, 4.5, 8], fill: i % 2 ? "green" : "leaf" });
      }
      out.push({ p: "M-9 -13 h18 l-2.5 13 h-13 z", fill: it.c, shine: true });
      return out;
    },
  },
  teapot: {
    box: [-21, -29, 25, 0],
    colours: ["blue", "white", "red", "teal", "yellow"],
    variants: 2,
    ops: ["colour", "flip", "move"],
    draw: (it) => [
      { p: "M-12 -17 q-9 0 -9 6 q0 6 9 6", fill: it.c, line: 2.6 },
      { p: "M10 -14 l12 -9 l3 3 l-11 10 z", fill: it.c },
      { e: [0, -11, 13, 11], fill: it.c, shine: true },
      { e: [0, -22, 7, 3], fill: it.c },
      ...(it.v === 0 ? [{ e: [0, -26, 2.8, 2.8], fill: "red" } as Shape] : []),
    ],
  },
  bowl: {
    box: [-13, -16, 13, 0],
    colours: ["blue", "white", "yellow", "teal", "pink"],
    variants: 3,
    ops: ["colour", "variant", "move"],
    draw: (it) => [
      ...(it.v === 1 ? [{ e: [-4, -11, 5, 5], fill: "red" } as Shape, { e: [5, -11, 5, 5], fill: "red" } as Shape] : []),
      ...(it.v === 2 ? [{ e: [-4, -11, 5, 5], fill: "leaf" } as Shape, { e: [5, -11, 5, 5], fill: "leaf" } as Shape, { e: [0.5, -15, 4.5, 4.5], fill: "leaf" } as Shape] : []),
      { p: "M-13 -9 h26 q-2 9 -13 9 q-11 0 -13 -9 z", fill: it.c, shine: true },
    ],
  },
  fruit: {
    box: [-7, -15, 7, 0],
    variants: 3,
    ops: ["variant", "size", "move"],
    draw: (it) =>
      it.v === 0
        ? [{ e: [0, -6.5, 6.5, 6.5], fill: "red", shine: true }, { p: "M0 -12 q3 -4 6 -2 q-3 3 -6 2z", fill: "green" }]
        : it.v === 1
          ? [{ p: "M0 -15 q-3 4 -3 6 q-4 2 -4 5 q0 4 7 4 q7 0 7 -4 q0 -3 -4 -5 q0 -2 -3 -6z", fill: "orange", shine: true }]
          : [{ e: [0, -5.5, 7, 5.5], fill: "yellow", shine: true }],
  },
  vase: {
    box: [-11, -42, 11, 0],
    colours: ["blue", "teal", "white", "purple", "yellow"],
    variants: 3,
    count: [1, 3],
    ops: ["colour", "variant", "count", "move"],
    draw: (it) => {
      const fl: Role = (["red", "yellow", "pink"] as Role[])[it.v % 3];
      const out: Shape[] = [];
      const xs = it.n === 1 ? [0] : it.n === 2 ? [-5, 5] : [-7, 0, 7];
      xs.forEach((x, i) => {
        const y = -30 - (i === 1 && it.n === 3 ? 6 : 0);
        out.push({ p: `M0 -16 L${x} ${y}`, fill: "green", line: 1.6 });
        out.push({ e: [x, y, 4.2, 4.2], fill: fl });
        out.push(dot(x, y, 1.4, "yellow"));
      });
      out.push({ p: "M-4 0 q-7 -8 -2 -16 l1 -2 h2 l1 2 q5 8 -2 16 z", fill: it.c, shine: true });
      return out;
    },
  },
  cat: {
    box: [-14, -38, 22, 0],
    colours: ["orange", "grey", "dark", "brown"],
    variants: 2,
    ops: ["colour", "variant", "flip", "move"],
    draw: (it) => {
      const eye: Role = it.c === "dark" ? "yellow" : "dark";
      return [
        it.v === 0
          ? { p: "M9 -5 q12 0 10 -14 q-1 -6 -5 -4", fill: it.c, line: 3.4 }
          : { p: "M9 -3 q10 2 13 -1", fill: it.c, line: 3.4 },
        { e: [0, -12, 11, 12], fill: it.c, shine: true },
        { p: "M-5 -33 l-1 -7 l6 4 z", fill: it.c },
        { p: "M9 -33 l1 -7 l-6 4 z", fill: it.c },
        { e: [2, -28, 8.5, 7.5], fill: it.c, shine: true },
        { e: [-1, -29, 1.3, 1.6], fill: eye, flat: true },
        { e: [5, -29, 1.3, 1.6], fill: eye, flat: true },
        { e: [2, -25.5, 1.4, 1], fill: "pink", flat: true },
      ];
    },
  },
  yarn: {
    box: [-7, -13, 7, 0],
    colours: ["red", "blue", "purple", "yellow", "pink"],
    ops: ["colour", "size", "move"],
    draw: (it) => [
      { e: [0, -6.5, 6.5, 6.5], fill: it.c, shine: true },
      { p: "M-5 -9 q5 -3 9 2 M-6 -5 q6 -3 11 3 M-3 -12 q6 1 8 8", fill: "white", line: 1, flat: true },
    ],
  },
  cushion: {
    box: [-13, -11, 13, 0],
    colours: ["red", "blue", "yellow", "green", "purple", "pink"],
    variants: 3,
    ops: ["colour", "variant", "move"],
    draw: (it) => [
      { r: [-13, -11, 26, 11, 4.5], fill: it.c, shine: true },
      ...(it.v === 1 ? [dot(-6, -5.5, 1.7, "white"), dot(0, -5.5, 1.7, "white"), dot(6, -5.5, 1.7, "white")] : []),
      ...(it.v === 2 ? [{ r: [-3, -11, 6, 11, 0], fill: "white", flat: true } as Shape] : []),
    ],
  },
  frame: {
    box: [-17, -13, 17, 13],
    colours: ["wood", "gold", "dark", "white"],
    variants: 4,
    ops: ["variant", "colour", "size", "move"],
    subtle: ["colour"],
    draw: (it) => {
      const out: Shape[] = [{ r: [-17, -13, 34, 26, 2], fill: it.c }, { r: [-13, -9, 26, 18, 0], fill: "sky", flat: true }];
      if (it.v === 0) out.push({ p: "M-13 9 l9 -11 l6 6 l5 -5 l6 10 z", fill: "green", flat: true });
      if (it.v === 1) out.push({ e: [0, 0, 5, 5], fill: "yellow", flat: true });
      if (it.v === 2) out.push({ p: "M-7 5 h14 l-3 4 h-8 z M0 4 v-11 l6 9 z", fill: "white", flat: true });
      if (it.v === 3) out.push({ p: heart(0, -1, 6), fill: "pink", flat: true });
      return out;
    },
  },
  clock: {
    box: [-14, -14, 14, 14],
    colours: ["red", "blue", "wood", "dark", "green"],
    variants: 4,
    ops: ["variant", "colour"],
    subtle: ["variant"],
    draw: (it) => {
      const h = [[0, -6], [6, 0], [0, 6], [-6, 0]][it.v % 4];
      const m = [[7, -5], [-5, -7], [5, 7], [0, -9]][it.v % 4];
      return [
        { e: [0, 0, 14, 14], fill: it.c },
        { e: [0, 0, 11, 11], fill: "white", flat: true },
        { p: `M0 0 L${h[0]} ${h[1]}`, fill: "dark", line: 2.6 },
        { p: `M0 0 L${m[0]} ${m[1]}`, fill: "dark", line: 1.6 },
        dot(0, 0, 1.6, "dark"),
      ];
    },
  },
  window: {
    box: [-58, -54, 58, 50],
    colours: ["red", "blue", "green", "yellow", "pink"],
    variants: 3,
    ops: ["colour", "variant"],
    draw: (it) => {
      const out: Shape[] = [{ r: [-46, -46, 92, 92, 3], fill: "white" }, { r: [-41, -41, 82, 82, 0], fill: "sky", flat: true }];
      if (it.v === 0) out.push({ e: [18, -20, 10, 10], fill: "yellow" });
      if (it.v === 1) out.push({ p: "M4 -16 q0 -9 9 -9 q4 -7 11 -4 q8 0 8 8 q6 1 5 7 h-30 q-5 -1 -3 -2z", fill: "white" });
      if (it.v === 2) out.push({ p: "M8 -22 q4 -4 8 0 q4 -4 8 0", fill: "dark", line: 1.8 });
      out.push({ r: [-2, -41, 4, 82, 0], fill: "white", flat: true }, { r: [-41, -2, 82, 4, 0], fill: "white", flat: true });
      out.push({ p: "M-58 -50 h22 q-6 48 3 96 h-25 z", fill: it.c });
      out.push({ p: "M58 -50 h-22 q6 48 -3 96 h25 z", fill: it.c });
      out.push({ r: [-60, -54, 120, 5, 2], fill: "wood" });
      return out;
    },
  },
  fridge: {
    box: [-36, -170, 36, 0],
    colours: ["white", "sky", "teal", "cream"],
    ops: ["colour"],
    draw: (it) => [
      { r: [-36, -170, 72, 170, 9], fill: it.c, shine: true },
      { p: "M-36 -112 H36", fill: "dark", line: 2 },
      { r: [24, -150, 4, 26, 2], fill: "grey" },
      { r: [24, -96, 4, 40, 2], fill: "grey" },
    ],
  },
  magnet: {
    box: [-7, -7, 7, 7],
    colours: ["red", "yellow", "blue", "green", "purple"],
    variants: 3,
    ops: ["variant", "colour", "move"],
    subtle: ["colour", "variant"],
    draw: (it) => [it.v === 0 ? { p: heart(0, 0, 6.5), fill: it.c } : it.v === 1 ? { p: star(0, 0, 7), fill: it.c } : { e: [0, 0, 6, 6], fill: it.c, shine: true }],
  },
  table: {
    box: [-64, -46, 64, 0],
    colours: ["wood", "red", "blue", "green"],
    ops: ["colour"],
    draw: (it) => [
      { r: [-57, -37, 7, 37, 2], fill: it.c },
      { r: [50, -37, 7, 37, 2], fill: it.c },
      { r: [-64, -46, 128, 10, 3], fill: it.c, shine: true },
    ],
  },
  chair: {
    box: [-25, -84, 25, 0],
    colours: ["wood", "blue", "red", "green"],
    ops: ["colour"],
    draw: (it) => [
      { r: [-24, -84, 7, 84, 3], fill: it.c },
      { r: [18, -30, 6, 30, 2], fill: it.c },
      { r: [-25, -34, 50, 7, 3], fill: it.c, shine: true },
      { r: [-20, -74, 4, 36, 0], fill: "white", flat: true, o: 0.25 },
    ],
  },
  rug: {
    box: [-50, -10, 50, 10],
    colours: ["red", "blue", "teal", "purple", "orange"],
    variants: 3,
    ops: ["colour", "variant"],
    draw: (it) => [
      { e: [0, 0, 50, 10], fill: it.c },
      ...(it.v === 1 ? [{ e: [0, 0, 36, 6], fill: "white", line: 1.6, flat: true } as Shape, { e: [0, 0, 20, 3], fill: "white", line: 1.6, flat: true } as Shape] : []),
      ...(it.v === 2 ? [-30, -15, 0, 15, 30].map((x) => dot(x, 0, 2.4, "white")) : []),
    ],
  },
  basket: {
    box: [-16, -28, 16, 0],
    variants: 2,
    ops: ["variant", "move"],
    draw: (it) => [
      { p: "M-12 -14 q12 -22 24 0", fill: "wood", line: 2.2 },
      ...(it.v === 1 ? [{ e: [0, -17, 12, 6.5], fill: "red", shine: true } as Shape] : []),
      { p: "M-15 -15 h30 l-3 15 h-24 z", fill: "wood", shine: true },
      { p: "M-13 -10 H13 M-12 -5 H12", fill: "brown", line: 1.2, flat: true },
    ],
  },
  bucket: {
    box: [-12, -27, 12, 0],
    colours: ["red", "blue", "yellow", "green"],
    ops: ["colour", "move"],
    draw: (it) => [
      { p: "M-10 -18 q10 -16 20 0", fill: "dark", line: 1.8 },
      { p: "M-11 -19 h22 l-3 19 h-16 z", fill: it.c, shine: true },
      { r: [-11, -20, 22, 3, 1], fill: it.c },
    ],
  },
  books: {
    box: [-16, -27, 16, 0],
    colours: ["red", "blue", "yellow", "green", "purple"],
    count: [2, 5],
    ops: ["count", "colour"],
    draw: (it) => {
      const out: Shape[] = [];
      const w = 6;
      const x0 = -((it.n * w) / 2);
      for (let i = 0; i < it.n; i++) {
        const h = [24, 20, 26, 22, 18][i % 5];
        out.push({ r: [x0 + i * w, -h, w - 0.6, h, 1], fill: after(it.c, i) });
      }
      return out;
    },
  },
  lamp: {
    box: [-17, -62, 17, 0],
    colours: ["orange", "pink", "teal", "yellow", "white"],
    variants: 2,
    ops: ["colour", "move"],
    subtle: ["variant"],
    draw: (it) => [
      ...(it.v === 1 ? [{ e: [0, -36, 22, 20], fill: "yellow", flat: true, o: 0.35 } as Shape] : []),
      { e: [0, -2, 12, 3], fill: "grey" },
      { r: [-1.5, -44, 3, 42, 1], fill: "grey" },
      { p: "M-15 -40 l6 -22 h18 l6 22 z", fill: it.c, shine: true },
    ],
  },
  bed: {
    box: [-82, -72, 76, 0],
    colours: ["blue", "pink", "green", "purple", "yellow"],
    ops: ["colour"],
    draw: (it) => [
      { r: [-82, -72, 13, 72, 6], fill: "wood" },
      { r: [-76, -40, 152, 40, 8], fill: "wood" },
      { r: [-72, -48, 146, 28, 9], fill: it.c, shine: true },
    ],
  },
  pillow: {
    box: [-16, -14, 16, 0],
    colours: ["white", "yellow", "pink", "sky"],
    ops: ["colour", "move"],
    draw: (it) => [{ e: [0, -7, 16, 7], fill: it.c, shine: true }],
  },
  bear: {
    box: [-11, -34, 11, 0],
    colours: ["red", "blue", "green", "purple"],
    ops: ["colour", "flip", "move"],
    draw: (it) => [
      { e: [-6, -31, 3.5, 3.5], fill: "tan" },
      { e: [6, -31, 3.5, 3.5], fill: "tan" },
      { e: [0, -10, 9.5, 10], fill: "tan", shine: true },
      { e: [0, -24, 7.5, 7], fill: "tan", shine: true },
      { e: [2, -22, 2.6, 2], fill: "cream", flat: true },
      dot(-2.5, -25.5, 1.1, "dark"),
      dot(3.5, -25.5, 1.1, "dark"),
      // a scarf, big enough that its colour change shows
      { r: [-8, -18.5, 16, 4.5, 2], fill: it.c },
      { p: "M3 -15 l2 8 l4 -1 l-2 -7z", fill: it.c },
    ],
  },
  slippers: {
    box: [-16, -7, 16, 0],
    colours: ["pink", "blue", "red", "purple"],
    count: [1, 2],
    ops: ["count", "colour", "move"],
    draw: (it) => {
      const xs = it.n === 1 ? [-7] : [-7, 7];
      return xs.flatMap((x) => [{ e: [x, -3.5, 7, 3.5], fill: it.c, shine: true } as Shape, { e: [x + 3, -4.5, 3, 2], fill: "white", flat: true } as Shape]);
    },
  },
  blocks: {
    box: [-8, -42, 8, 0],
    colours: ["red", "blue", "yellow", "green"],
    count: [1, 3],
    ops: ["count", "colour", "move"],
    draw: (it) => {
      const out: Shape[] = [];
      // the four strong colours in turn (never pink, sky or cream: the walls behind them)
      const k = Math.max(0, BLOCK.indexOf(it.c));
      for (let i = 0; i < it.n; i++) out.push({ r: [-7 + (i % 2) * 1.5, -14 * (i + 1), 13, 13, 1.5], fill: BLOCK[(k + i) % 4], shine: true });
      return out;
    },
  },
  porthole: {
    box: [-34, -34, 34, 34],
    variants: 3,
    ops: ["variant"],
    draw: (it) => [
      { e: [0, 0, 34, 34], fill: "white" },
      { e: [0, 0, 28, 28], fill: "night", flat: true },
      ...(it.v === 0 ? [{ p: "M8 -14 a13 13 0 1 0 6 24 a10 10 0 1 1 -6 -24z", fill: "cream" } as Shape] : []),
      ...(it.v === 1 ? [{ p: star(4, -2, 11), fill: "cream" } as Shape] : []),
      ...(it.v === 2 ? [{ e: [6, -4, 11, 11], fill: "cream" } as Shape] : []),
      dot(-16, -10, 1.2, "cream"),
      dot(-10, 14, 1, "cream"),
    ],
  },
  // ---------------- outdoors ----------------
  sun: {
    box: [-22, -22, 22, 22],
    variants: 2,
    ops: ["variant", "size", "move"],
    draw: (it) => [
      ...(it.v === 0 ? [{ p: "M0 -22 V-17 M0 17 V22 M-22 0 H-17 M17 0 H22 M-15.5 -15.5 l3.5 3.5 M15.5 15.5 l-3.5 -3.5 M-15.5 15.5 l3.5 -3.5 M15.5 -15.5 l-3.5 3.5", fill: "yellow", line: 2.6 } as Shape] : []),
      { e: [0, 0, 13, 13], fill: "yellow", shine: true },
    ],
  },
  cloud: {
    box: [-26, -12, 26, 9],
    ops: ["size", "move", "flip"],
    draw: () => [{ p: "M-22 8 q-6 -1 -3 -8 q2 -6 10 -4 q2 -9 13 -8 q9 1 11 9 q8 -2 10 5 q2 6 -5 6 z", fill: "white", shine: true }],
  },
  gull: {
    box: [-10, -6, 10, 2],
    ops: ["move", "size"],
    draw: () => [{ p: "M-9 0 q4.5 -6 9 0 q4.5 -6 9 0", fill: "dark", line: 1.8 }],
  },
  bird: {
    box: [-10, -16, 12, 0],
    colours: ["blue", "red", "yellow", "orange"],
    ops: ["colour", "flip", "move"],
    draw: (it) => [
      { p: "M-6 -6 l-5 -2 l5 -2 z", fill: it.c },
      { e: [0, -7, 7, 6], fill: it.c, shine: true },
      { e: [5, -12, 4.5, 4.5], fill: it.c, shine: true },
      { p: "M9 -12 l4 1 l-4 1.5 z", fill: "orange" },
      dot(6.5, -13, 0.9, "dark"),
      { p: "M-1 -1 v2 M2 -1 v2", fill: "dark", line: 1 },
    ],
  },
  kite: {
    box: [-11, -15, 14, 34],
    colours: ["red", "yellow", "blue", "purple"],
    variants: 2,
    ops: ["colour", "variant", "move"],
    draw: (it) => {
      const bows = it.v ? [10, 20, 30] : [12, 26];
      return [
        { p: "M0 14 q6 8 2 20", fill: "dark", line: 1 },
        ...bows.map((y) => ({ p: `M-3 ${y - 2} l6 4 m0 -4 l-6 4`, fill: it.c, line: 2 }) as Shape),
        { p: "M0 -15 l11 14 l-11 15 l-10 -15 z", fill: it.c, shine: true },
        { p: "M0 -15 V14 M-10 -1 H11", fill: "white", line: 1, flat: true },
      ];
    },
  },
  tree: {
    box: [-52, -142, 52, 0],
    ops: [],
    draw: () => [
      { r: [-8, -60, 16, 60, 3], fill: "wood" },
      { e: [-24, -84, 30, 28], fill: "green", shine: true },
      { e: [22, -88, 30, 30], fill: "green", shine: true },
      { e: [0, -112, 36, 30], fill: "leaf", shine: true },
    ],
  },
  bench: {
    box: [-48, -40, 48, 0],
    colours: ["wood", "red", "blue", "green"],
    ops: ["colour"],
    draw: (it) => [
      { r: [-42, -20, 5, 20, 1], fill: "dark" },
      { r: [37, -20, 5, 20, 1], fill: "dark" },
      { r: [-46, -40, 92, 6, 2], fill: it.c },
      { r: [-46, -31, 92, 6, 2], fill: it.c },
      { r: [-48, -22, 96, 6, 2], fill: it.c, shine: true },
    ],
  },
  lamppost: {
    box: [-12, -112, 12, 0],
    colours: ["dark", "green", "navy"],
    variants: 2,
    ops: ["variant", "colour"],
    draw: (it) => [
      ...(it.v === 1 ? [{ e: [0, -96, 18, 16], fill: "yellow", flat: true, o: 0.35 } as Shape] : []),
      { r: [-6, -6, 12, 6, 1], fill: it.c },
      { r: [-2, -100, 4, 96, 1], fill: it.c },
      { p: "M-8 -92 h16 l-3 -12 h-10 z", fill: it.v === 1 ? "yellow" : "cream" },
      { p: "M-10 -104 h20 l-10 -8 z", fill: it.c },
    ],
  },
  flowers: {
    box: [-15, -26, 15, 0],
    colours: ["red", "yellow", "pink", "purple", "white"],
    count: [2, 4],
    ops: ["colour", "count", "move"],
    draw: (it) => {
      const out: Shape[] = [{ p: "M-12 0 q2 -10 6 -12 q0 8 -2 12z M12 0 q-2 -10 -6 -12 q0 8 2 12z", fill: "green" }];
      const xs = [[-8, -16], [6, -20], [-1, -23], [11, -12]];
      for (let i = 0; i < it.n; i++) {
        const [x, y] = xs[i];
        out.push({ p: `M${x} ${y} Q${x * 0.5} ${y / 2} 0 0`, fill: "green", line: 1.4 });
        out.push({ e: [x, y, 4.2, 4.2], fill: it.c });
        out.push(dot(x, y, 1.4, it.c === "yellow" ? "orange" : "yellow"));
      }
      return out;
    },
  },
  ball: {
    box: [-8, -15, 8, 0],
    colours: ["red", "blue", "yellow", "green"],
    variants: 2,
    ops: ["colour", "variant", "size", "move"],
    draw: (it) => [
      { e: [0, -7.5, 7.5, 7.5], fill: it.c, shine: true },
      ...(it.v === 1 ? [{ p: "M-7.5 -7.5 H7.5", fill: "white", line: 2.4, flat: true } as Shape] : [{ p: "M0 -15 V0", fill: "white", line: 2.4, flat: true } as Shape]),
    ],
  },
  mushroom: {
    box: [-10, -17, 10, 0],
    colours: ["red", "orange", "tan"],
    ops: ["colour", "move", "size"],
    draw: (it) => [
      { r: [-3.5, -9, 7, 9, 2], fill: "cream" },
      { p: "M-10 -8 q0 -9 10 -9 q10 0 10 9 z", fill: it.c, shine: true },
      dot(-4, -11, 1.6, "white"),
      dot(3, -13, 1.4, "white"),
      dot(5, -9.5, 1.2, "white"),
    ],
  },
  butterfly: {
    box: [-10, -8, 10, 8],
    colours: ["yellow", "blue", "pink", "orange"],
    ops: ["colour", "move"],
    draw: (it) => [
      { e: [-5, -3, 5, 4.5], fill: it.c },
      { e: [5, -3, 5, 4.5], fill: it.c },
      { e: [-4, 4, 3.5, 3], fill: it.c },
      { e: [4, 4, 3.5, 3], fill: it.c },
      { p: "M0 -6 V6", fill: "dark", line: 1.6 },
    ],
  },
  fence: {
    box: [-62, -30, 62, 0],
    colours: ["white", "wood"],
    variants: 2,
    ops: ["variant", "colour"],
    subtle: ["variant"],
    draw: (it) => {
      const out: Shape[] = [{ r: [-62, -22, 124, 4, 1], fill: it.c }, { r: [-62, -10, 124, 4, 1], fill: it.c }];
      for (let i = 0; i < 9; i++) {
        if (it.v === 1 && i === 5) continue;
        const x = -60 + i * 14.5;
        out.push({ p: `M${x} 0 V-26 l3.5 -4 l3.5 4 V0 z`, fill: it.c });
      }
      return out;
    },
  },
  pan: {
    box: [-11, -4, 11, 30],
    colours: ["dark", "red", "orange", "teal"],
    ops: ["colour", "move"],
    draw: (it) => [
      { r: [-1.5, -4, 3, 12, 1], fill: "wood" },
      { e: [0, 19, 11, 11], fill: it.c, shine: true },
      { e: [0, 19, 7, 7], fill: "grey", flat: true, o: 0.5 },
    ],
  },
};

export const PROPS: Record<string, PropDef> = { ...BASE_PROPS, ...MORE_PROPS, ...PROPS3 };

/** A fresh item of a kind (the builder fills colour, variant and count from `rand`). */
export function makeItem(k: string, x: number, y: number, s: number, rand: () => number): Item {
  const d = PROPS[k];
  const c = d.colours ? d.colours[Math.floor(rand() * d.colours.length)] : "white";
  const v = d.variants ? Math.floor(rand() * d.variants) : 0;
  const n = d.count ? d.count[0] + Math.floor(rand() * (d.count[1] - d.count[0] + 1)) : 1;
  return { k, x, y, s, c, v, n, f: false };
}
