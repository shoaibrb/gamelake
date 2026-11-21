/**
 * More of the prop kit (beach, café, classroom, living room, garden, winter, under the sea, campsite, bakery). Same rules as
 * props.ts: drawn round the origin (standing things: bottom centre; wall and floating things: centre), colour roles only.
 *
 * The site's content rules hold for every prop (and no flags, text, brands or alcohol).
 */
import type { PropDef, Role, Shape } from "./types";

const dot = (x: number, y: number, r: number, fill: Role, flat = true): Shape => ({ e: [x, y, r, r], fill, flat });
const f = (n: number) => n.toFixed(1);

/** A five-point star path around (x, y). */
function star(x: number, y: number, r: number, points = 5, inner = 0.45): string {
  let d = "";
  for (let i = 0; i < points * 2; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / points;
    const rr = i % 2 ? r * inner : r;
    d += `${i ? "L" : "M"}${f(x + Math.cos(a) * rr)} ${f(y + Math.sin(a) * rr)}`;
  }
  return d + "Z";
}
/** n things spread evenly across a width, centred on 0. */
const spread = (n: number, w: number) => Array.from({ length: n }, (_, i) => (n === 1 ? 0 : -w / 2 + (i * w) / (n - 1)));

export const MORE_PROPS: Record<string, PropDef> = {
  // ---------------- beach ----------------
  umbrella: {
    box: [-34, -62, 34, 0],
    colours: ["red", "blue", "yellow", "teal", "pink", "orange"],
    variants: 2,
    ops: ["colour", "variant", "flip", "move"],
    draw: (it) => {
      const out: Shape[] = [{ p: "M0 0 L4 -50", fill: "white", line: 2.4 }, { p: "M-34 -40 Q0 -78 34 -40 Q17 -46 0 -40 Q-17 -46 -34 -40Z", fill: it.c, shine: true }];
      if (it.v === 0) out.push({ p: "M-17 -45 Q-10 -66 0 -59 Q-6 -50 -17 -45Z M17 -45 Q10 -66 0 -59 Q6 -50 17 -45Z", fill: "white", flat: true });
      else out.push(dot(-14, -52, 3, "white"), dot(4, -60, 3, "white"), dot(18, -50, 3, "white"));
      return out;
    },
  },
  towel: {
    box: [-30, -8, 30, 8],
    colours: ["red", "blue", "yellow", "teal", "purple", "pink"],
    variants: 3,
    ops: ["colour", "variant", "move"],
    draw: (it) => {
      const out: Shape[] = [{ p: "M-30 -6 L26 -8 L30 6 L-26 8Z", fill: it.c }];
      if (it.v === 1) out.push({ p: "M-14 -7 L-12 7 M2 -7 L4 7 M18 -8 L20 7", fill: "white", line: 3, flat: true });
      if (it.v === 2) out.push({ p: "M-29 -1 L28 -2", fill: "white", line: 3.5, flat: true });
      return out;
    },
  },
  sandcastle: {
    box: [-24, -40, 24, 0],
    count: [1, 3],
    variants: 2,
    ops: ["count", "variant", "size"],
    draw: (it) => {
      const out: Shape[] = [{ p: "M-24 0 L-21 -18 H21 L24 0Z", fill: "tan" }];
      const xs = spread(it.n, 26);
      for (const x of xs) {
        out.push({ p: `M${f(x - 7)} -18 V-32 h3 v3 h3 v-3 h2 v3 h3 v-3 h3 V-18Z`, fill: "tan" });
        if (it.v === 1) out.push(dot(x, -35, 2.6, "pink", false));
      }
      out.push({ r: [-4, -11, 8, 11, 4], fill: "brown", flat: true });
      return out;
    },
  },
  shell: {
    box: [-8, -11, 8, 0],
    colours: ["pink", "cream", "orange", "white"],
    ops: ["colour", "flip", "move", "size"],
    draw: (it) => [
      { p: "M0 -1 L-8 -7 Q0 -15 8 -7Z", fill: it.c },
      { p: "M0 -1 L-4 -11 M0 -1 L0 -12 M0 -1 L4 -11", fill: "brown", line: 0.9, flat: true },
      { r: [-2.5, -2, 5, 2, 1], fill: it.c },
    ],
  },
  starfish: {
    box: [-11, -11, 11, 11],
    colours: ["orange", "red", "pink", "yellow", "purple"],
    ops: ["colour", "move", "size"],
    draw: (it) => [{ p: star(0, 0, 11, 5, 0.42), fill: it.c, shine: true }, dot(-2, -2, 1.1, "white"), dot(3, 1, 1.1, "white"), dot(-1, 4, 1.1, "white")],
  },
  crab: {
    box: [-16, -16, 16, 0],
    colours: ["red", "orange", "pink"],
    variants: 2,
    ops: ["colour", "variant", "flip", "move"],
    draw: (it) => [
      { p: "M-8 -5 l-6 5 M-4 -3 l-4 4 M8 -5 l6 5 M4 -3 l4 4", fill: it.c, line: 2 },
      { e: [0, -7, 11, 7], fill: it.c, shine: true },
      { e: [-13, -14, 4.5, 3.5], fill: it.c },
      { e: [13, it.v ? -16 : -12, 4.5, 3.5], fill: it.c },
      { p: "M-3 -13 v-4 M3 -13 v-4", fill: "dark", line: 1.2 },
      dot(-3, -17.5, 1.6, "dark"),
      dot(3, -17.5, 1.6, "dark"),
    ],
  },
  sailboat: {
    box: [-24, -50, 26, 4],
    colours: ["red", "white", "yellow", "blue", "teal"],
    variants: 2,
    ops: ["colour", "variant", "flip", "move"],
    draw: (it) => [
      { p: "M1 -6 V-48", fill: "brown", line: 2 },
      { p: it.v ? "M3 -46 L24 -10 H3Z" : "M3 -46 Q22 -26 20 -10 H3Z", fill: it.c },
      { p: "M-1 -40 L-16 -11 H-1Z", fill: "white" },
      { p: "M-24 -7 H26 L18 4 H-16Z", fill: "wood" },
    ],
  },
  palm: {
    box: [-34, -92, 34, 0],
    count: [4, 6],
    variants: 2,
    ops: ["count", "variant", "flip"],
    draw: (it) => {
      const out: Shape[] = [{ p: "M-4 0 Q-2 -48 4 -84 L9 -84 Q5 -48 6 0Z", fill: "wood" }];
      for (let i = 0; i < it.n; i++) {
        const a = Math.PI + (i * Math.PI) / (it.n - 1);
        const x = Math.cos(a) * 32;
        const y = -84 + Math.sin(a) * 14 + 10;
        out.push({ p: `M6 -84 Q${f(x * 0.5 + 6)} ${f(y - 20)} ${f(x + 6)} ${f(y)} Q${f(x * 0.4 + 6)} ${f(y - 6)} 6 -84Z`, fill: i % 2 ? "green" : "leaf" });
      }
      if (it.v === 1) out.push(dot(2, -80, 3.6, "brown", false), dot(9, -79, 3.6, "brown", false));
      return out;
    },
  },
  surfboard: {
    box: [-8, -54, 8, 0],
    colours: ["red", "blue", "yellow", "teal", "pink", "orange"],
    variants: 2,
    ops: ["colour", "variant", "move"],
    draw: (it) => [{ e: [0, -27, 8, 27], fill: it.c, shine: true }, it.v ? { p: "M0 -52 V-2", fill: "white", line: 2.4, flat: true } : { p: "M-6 -32 L6 -24", fill: "white", line: 3, flat: true }],
  },

  // ---------------- café and bakery ----------------
  cake: {
    box: [-18, -34, 18, 0],
    colours: ["pink", "white", "yellow", "purple", "brown"],
    variants: 2,
    count: [1, 3],
    ops: ["colour", "count", "variant", "move"],
    draw: (it) => {
      const out: Shape[] = [
        { r: [-20, -3, 40, 3, 1.5], fill: "white" },
        { r: [-16, -22, 32, 19, 3], fill: "brown", shine: true },
        { p: "M-16 -16 Q-12 -10 -8 -16 Q-4 -10 0 -16 Q4 -10 8 -16 Q12 -10 16 -16 V-22 H-16Z", fill: it.c, flat: true },
      ];
      for (const x of spread(it.n, 18)) {
        if (it.v === 0) out.push(dot(x, -25, 3.6, "red", false));
        else out.push({ p: `M${f(x)} -22 v-8`, fill: "yellow", line: 2.6 }, dot(x, -32, 1.8, "orange"));
      }
      return out;
    },
  },
  cupcake: {
    box: [-9, -22, 9, 0],
    colours: ["pink", "white", "yellow", "purple", "teal"],
    variants: 2,
    ops: ["colour", "variant", "move", "size"],
    draw: (it) => [
      { p: "M-7 -9 H7 L5 0 H-5Z", fill: "wood" },
      { p: "M-9 -9 Q-9 -16 -3 -17 Q0 -22 3 -17 Q9 -16 9 -9Z", fill: it.c, shine: true },
      it.v ? dot(0, -20, 2.4, "red", false) : { p: "M-4 -13 l2 -1 M2 -15 l2 1 M-1 -11 l2 0", fill: "blue", line: 1.2, flat: true },
    ],
  },
  croissant: {
    box: [-14, -10, 14, 0],
    ops: ["flip", "move", "size"],
    draw: () => [
      { p: "M-14 -2 Q-10 -10 -4 -10 Q0 -12 4 -10 Q10 -10 14 -2 Q8 -5 4 -4 Q0 -2 -4 -4 Q-8 -5 -14 -2Z", fill: "gold", shine: true },
      { p: "M-5 -9 L-3 -4 M0 -11 V-3 M5 -9 L3 -4", fill: "brown", line: 1, flat: true },
    ],
  },
  bread: {
    box: [-18, -14, 18, 0],
    variants: 2,
    count: [2, 4],
    ops: ["count", "variant", "move"],
    draw: (it) => {
      const out: Shape[] = [it.v ? { e: [0, -7, 18, 7], fill: "gold", shine: true } : { p: "M-16 0 Q-18 -14 0 -14 Q18 -14 16 0Z", fill: "wood", shine: true }];
      for (const x of spread(it.n, 18)) out.push({ p: `M${f(x - 2)} -11 l4 6`, fill: "brown", line: 1.4, flat: true });
      return out;
    },
  },
  pie: {
    box: [-16, -10, 16, 0],
    colours: ["red", "purple", "orange", "yellow"],
    variants: 2,
    ops: ["colour", "variant", "move"],
    draw: (it) => [
      { p: "M-16 -6 H16 L13 0 H-13Z", fill: "gold" },
      { e: [0, -7, 15, 4], fill: it.v ? "gold" : it.c },
      ...(it.v ? [{ p: "M-9 -9 L9 -5 M-9 -5 L9 -9 M0 -10 V-4", fill: "brown", line: 1, flat: true } as Shape, dot(-4, -7, 1.5, it.c), dot(5, -7, 1.5, it.c)] : [{ p: "M-12 -8 Q-6 -11 0 -8 Q6 -11 12 -8", fill: "gold", line: 1.6 } as Shape]),
    ],
  },
  cookies: {
    box: [-14, -6, 14, 0],
    count: [2, 4],
    ops: ["count", "move"],
    draw: (it) => spread(it.n, 18).flatMap((x) => [{ e: [x, -3, 5, 3], fill: "gold" } as Shape, dot(x - 1.5, -3.5, 0.9, "brown"), dot(x + 2, -2.5, 0.9, "brown")]),
  },
  cup: {
    box: [-9, -14, 13, 0],
    colours: ["white", "blue", "teal", "pink", "yellow"],
    variants: 2,
    ops: ["colour", "variant", "flip", "move"],
    draw: (it) => [
      { e: [0, -1, 11, 2], fill: "white" },
      { p: "M6 -10 q6 0 6 3.5 q0 3.5 -6 3.5", fill: it.c, line: 2 },
      { p: "M-8 -12 H8 L6 -2 H-6Z", fill: it.c, shine: true },
      ...(it.v ? [{ p: "M-2 -16 q-2 -3 0 -6 M3 -16 q-2 -3 0 -6", fill: "grey", line: 1.2, flat: true } as Shape] : []),
    ],
  },
  coffeemachine: {
    box: [-18, -44, 18, 0],
    colours: ["red", "grey", "teal", "dark", "cream"],
    variants: 2,
    ops: ["colour", "variant"],
    draw: (it) => [
      { r: [-18, -44, 36, 12, 3], fill: it.c, shine: true },
      { r: [-14, -32, 28, 30, 2], fill: it.c },
      { r: [-18, -4, 36, 4, 1], fill: "grey" },
      { r: [-7, -32, 14, 6, 1], fill: "grey", flat: true },
      dot(-10, -38, 2, it.v ? "green" : "red"),
      dot(-4, -38, 2, "white"),
      { p: "M-5 -16 H5 L4 -5 H-4Z", fill: "white" },
    ],
  },
  pendant: {
    box: [-13, -36, 13, 0],
    colours: ["yellow", "teal", "red", "dark", "white"],
    variants: 2,
    ops: ["colour", "variant"],
    draw: (it) => [
      { p: "M0 -36 V-14", fill: "dark", line: 1.2 },
      { p: it.v ? "M-13 0 Q-13 -14 0 -14 Q13 -14 13 0Z" : "M-11 0 L-5 -14 H5 L11 0Z", fill: it.c, shine: true },
      { e: [0, 1, 5, 2.4], fill: "yellow", flat: true },
    ],
  },
  chalkboard: {
    box: [-34, -24, 34, 24],
    variants: 3,
    count: [2, 4],
    ops: ["count", "variant"],
    draw: (it) => {
      const out: Shape[] = [{ r: [-34, -24, 68, 48, 2], fill: "wood" }, { r: [-30, -20, 60, 40, 1], fill: "dark", flat: true }];
      if (it.v === 0) out.push({ p: star(-17, -6, 7), fill: "yellow", flat: true });
      if (it.v === 1) out.push({ e: [-17, -6, 7, 7], fill: "pink", flat: true });
      if (it.v === 2) out.push({ p: "M-24 1 L-17 -12 L-10 1Z", fill: "teal", flat: true });
      it.n > 0 && spread(it.n, 26).forEach((y) => out.push({ p: `M2 ${f(y * 0.55 - 1)} h${18 + (Math.abs(y) % 7)}`, fill: "white", line: 1.6, flat: true }));
      return out;
    },
  },
  stool: {
    box: [-12, -30, 12, 0],
    colours: ["red", "wood", "teal", "yellow", "dark"],
    ops: ["colour", "move"],
    draw: (it) => [{ p: "M-9 0 L-6 -26 M9 0 L6 -26 M-8 -10 H8", fill: "dark", line: 2 }, { e: [0, -27, 12, 3.5], fill: it.c, shine: true }],
  },
  display: {
    box: [-40, -44, 40, 0],
    colours: ["wood", "white", "teal"],
    ops: ["colour"],
    draw: (it) => [
      { r: [-40, -18, 80, 18, 2], fill: it.c },
      { r: [-38, -44, 76, 26, 3], fill: "glass", o: 0.55 },
      { p: "M-30 -40 l8 -2", fill: "white", line: 1.6, flat: true },
    ],
  },
  scale: {
    box: [-14, -22, 14, 0],
    colours: ["red", "teal", "white", "yellow"],
    ops: ["colour", "move", "flip"],
    draw: (it) => [
      { r: [-12, -12, 24, 12, 3], fill: it.c, shine: true },
      { e: [0, -6, 4.5, 4.5], fill: "white", flat: true },
      { p: "M0 -6 l3 -2", fill: "dark", line: 1, flat: true },
      { p: "M-14 -16 Q0 -10 14 -16 L12 -18 H-12Z", fill: "grey" },
    ],
  },

  // ---------------- classroom and living room ----------------
  desk: {
    box: [-30, -34, 30, 0],
    colours: ["wood", "teal", "blue"],
    ops: ["colour"],
    draw: (it) => [{ r: [-30, -34, 60, 6, 2], fill: it.c }, { r: [-27, -28, 5, 28, 1], fill: "grey" }, { r: [22, -28, 5, 28, 1], fill: "grey" }, { r: [-22, -28, 44, 10, 1], fill: it.c }],
  },
  globe: {
    box: [-11, -32, 11, 0],
    colours: ["blue", "teal", "navy"],
    variants: 2,
    ops: ["colour", "variant", "flip", "move"],
    draw: (it) => [
      { p: "M-8 0 H8 L5 -4 H-5Z", fill: "wood" },
      { p: "M0 -4 V-8 M-11 -20 A11 11 0 0 0 7 -10", fill: "gold", line: 1.6 },
      { e: [0, -20, 9, 9], fill: it.c, shine: true },
      { p: it.v ? "M-6 -24 q3 -4 7 -1 q1 4 -3 4 q-4 4 -4 -3Z M3 -16 q4 -1 3 3 q-3 2 -3 -3Z" : "M-4 -27 q6 1 6 5 q-4 3 -8 1Z M-1 -16 q5 -1 6 3 q-4 2 -6 -3Z", fill: "green", flat: true },
    ],
  },
  pencils: {
    box: [-8, -26, 8, 0],
    colours: ["red", "blue", "green", "yellow", "purple"],
    count: [2, 4],
    ops: ["colour", "count", "move"],
    draw: (it) => {
      const out: Shape[] = [];
      const cols: Role[] = ["yellow", "red", "blue", "green"];
      spread(it.n, 8).forEach((x, i) => out.push({ p: `M${f(x)} -10 L${f(x * 1.6)} -24`, fill: cols[i % 4], line: 2.6 }));
      out.push({ r: [-7, -13, 14, 13, 2], fill: it.c, shine: true });
      return out;
    },
  },
  backpack: {
    box: [-13, -30, 13, 0],
    colours: ["red", "blue", "yellow", "green", "purple", "orange"],
    variants: 2,
    ops: ["colour", "variant", "flip", "move"],
    draw: (it) => [
      { p: "M-6 -28 Q0 -36 6 -28", fill: it.c, line: 2.4 },
      { r: [-13, -28, 26, 28, 7], fill: it.c, shine: true },
      { r: [-9, -14, 18, 11, 3], fill: it.c },
      it.v ? dot(0, -21, 2.4, "yellow") : { p: "M-9 -14 H9", fill: "white", line: 1.4, flat: true },
    ],
  },
  ruler: {
    box: [-20, -3, 20, 3],
    colours: ["yellow", "teal", "white"],
    ops: ["colour", "move", "size"],
    draw: (it) => [{ r: [-20, -3, 40, 6, 1], fill: it.c }, { p: "M-15 -3 v3 M-10 -3 v2 M-5 -3 v3 M0 -3 v2 M5 -3 v3 M10 -3 v2 M15 -3 v3", fill: "dark", line: 0.8, flat: true }],
  },
  plane: {
    box: [-14, -7, 14, 7],
    colours: ["white", "yellow", "sky", "pink"],
    ops: ["colour", "flip", "move"],
    draw: (it) => [{ p: "M-14 -2 L14 -7 L-6 7Z", fill: it.c }, { p: "M-14 -2 L14 -7 L-4 2Z", fill: "grey", o: 0.35 }],
  },
  sofa: {
    box: [-56, -42, 56, 0],
    colours: ["red", "blue", "teal", "green", "purple", "orange"],
    ops: ["colour"],
    draw: (it) => [
      { r: [-48, -42, 96, 26, 8], fill: it.c, shine: true },
      { r: [-56, -26, 18, 22, 6], fill: it.c, shine: true },
      { r: [38, -26, 18, 22, 6], fill: it.c, shine: true },
      { r: [-40, -20, 80, 16, 4], fill: it.c },
      { p: "M0 -20 V-4", fill: "dark", line: 1, flat: true },
      { r: [-48, -4, 6, 4, 1], fill: "brown" },
      { r: [42, -4, 6, 4, 1], fill: "brown" },
    ],
  },
  tv: {
    box: [-30, -44, 30, 0],
    colours: ["dark", "grey", "wood"],
    variants: 3,
    ops: ["variant", "colour"],
    draw: (it) => {
      const out: Shape[] = [
        { p: "M-10 0 L-4 -8 M10 0 L4 -8", fill: "dark", line: 2 },
        { r: [-30, -44, 60, 36, 3], fill: it.c },
        { r: [-26, -40, 52, 28, 1], fill: "sky", flat: true },
      ];
      if (it.v === 0) out.push({ p: "M-26 -12 L-10 -28 L0 -20 L10 -32 L26 -12Z", fill: "green", flat: true });
      if (it.v === 1) out.push({ e: [0, -26, 7, 7], fill: "yellow", flat: true }, { r: [-26, -18, 52, 6, 0], fill: "water", flat: true });
      if (it.v === 2) out.push({ p: star(0, -26, 8), fill: "pink", flat: true });
      return out;
    },
  },
  bookcase: {
    box: [-26, -76, 26, 0],
    colours: ["wood", "white", "brown"],
    ops: ["colour"],
    draw: (it) => [
      { r: [-26, -76, 52, 76, 2], fill: it.c },
      { r: [-22, -72, 44, 22, 1], fill: "brown", flat: true, o: 0.5 },
      { r: [-22, -47, 44, 22, 1], fill: "brown", flat: true, o: 0.5 },
      { r: [-22, -22, 44, 19, 1], fill: "brown", flat: true, o: 0.5 },
    ],
  },
  fishbowl: {
    box: [-14, -26, 14, 0],
    count: [1, 3],
    colours: ["orange", "red", "yellow", "teal"],
    ops: ["count", "colour", "move"],
    draw: (it) => {
      const out: Shape[] = [{ e: [0, -13, 14, 13], fill: "glass", o: 0.6 }, { p: "M-12 -18 H12 L12 -6 Q0 2 -12 -6Z", fill: "water", o: 0.55, flat: true }];
      spread(it.n, 12).forEach((x, i) => {
        const y = -12 + (i % 2) * 4;
        out.push({ e: [x, y, 3.6, 2.4], fill: it.c, flat: true }, { p: `M${f(x + 3)} ${y} l3 -2 v4Z`, fill: it.c, flat: true });
      });
      out.push({ r: [-8, -27, 16, 3, 1.5], fill: "glass" });
      return out;
    },
  },
  radio: {
    box: [-16, -24, 16, 0],
    colours: ["red", "teal", "cream", "yellow", "blue"],
    variants: 2,
    ops: ["colour", "variant", "move", "flip"],
    draw: (it) => [
      { p: "M8 -18 L14 -30", fill: "grey", line: 1.4 },
      { r: [-16, -18, 32, 18, 4], fill: it.c, shine: true },
      { e: [-7, -9, 5.5, 5.5], fill: "brown", flat: true },
      { r: [3, -13, 9, 4, 1], fill: "white", flat: true },
      dot(6, -4, 1.8, it.v ? "red" : "dark"),
      dot(10, -4, 1.8, "dark"),
    ],
  },
  candle: {
    box: [-5, -22, 5, 0],
    colours: ["white", "red", "yellow", "teal", "pink"],
    ops: ["colour", "size", "move"],
    draw: (it) => [{ r: [-4, -14, 8, 14, 1], fill: it.c, shine: true }, { p: "M0 -14 V-16", fill: "dark", line: 1 }, { p: "M0 -22 Q3 -18 0 -16 Q-3 -18 0 -22Z", fill: "orange" }],
  },

  // ---------------- garden ----------------
  wateringcan: {
    box: [-18, -20, 18, 0],
    colours: ["green", "blue", "red", "yellow", "teal"],
    ops: ["colour", "flip", "move"],
    draw: (it) => [
      { p: "M8 -10 L18 -20", fill: it.c, line: 3 },
      { p: "M-6 -20 Q0 -26 6 -20", fill: it.c, line: 2.4 },
      { p: "M-12 -18 H8 L6 0 H-10Z", fill: it.c, shine: true },
      { p: "M-12 -14 Q-20 -10 -12 -4", fill: it.c, line: 2.4 },
    ],
  },
  wheelbarrow: {
    box: [-30, -24, 30, 0],
    colours: ["red", "green", "blue", "yellow"],
    variants: 2,
    ops: ["colour", "variant", "flip"],
    draw: (it) => [
      { p: "M8 -12 L30 -2", fill: "brown", line: 2.4 },
      { p: "M-26 -22 H12 L6 -8 H-20Z", fill: it.c, shine: true },
      ...(it.v ? [dot(-10, -24, 4, "orange", false), dot(-2, -25, 4, "red", false)] : [{ p: "M-22 -22 Q-8 -30 8 -22Z", fill: "brown", flat: true } as Shape]),
      { e: [-8, -5, 5, 5], fill: "dark" },
      { e: [-8, -5, 2, 2], fill: "grey", flat: true },
    ],
  },
  birdhouse: {
    box: [-14, -60, 14, 0],
    colours: ["red", "blue", "yellow", "teal", "wood"],
    variants: 2,
    ops: ["colour", "variant"],
    draw: (it) => [
      { r: [-2, -36, 4, 36, 1], fill: "wood" },
      { r: [-11, -52, 22, 18, 2], fill: it.c, shine: true },
      { p: "M-14 -50 L0 -60 L14 -50Z", fill: it.v ? "red" : "brown" },
      { e: [0, -44, 3.6, 3.6], fill: "dark", flat: true },
    ],
  },
  gnome: {
    box: [-9, -30, 9, 0],
    colours: ["red", "blue", "green", "purple"],
    variants: 2,
    ops: ["colour", "variant", "flip", "move"],
    draw: (it) => [
      { r: [-8, -12, 16, 12, 3], fill: it.v ? "blue" : "teal" },
      { p: "M-7 -14 Q0 -2 7 -14Z", fill: "white" },
      { e: [0, -16, 5, 4.5], fill: "pink" },
      { p: "M-7 -18 L0 -30 L7 -18Z", fill: it.c },
    ],
  },
  snail: {
    box: [-14, -14, 14, 0],
    colours: ["orange", "brown", "pink", "yellow"],
    ops: ["colour", "flip", "move"],
    draw: (it) => [
      { p: "M-14 0 H10 Q14 -2 12 -8 L9 -10", fill: "tan" },
      { p: "M9 -10 L8 -15 M11 -10 L13 -15", fill: "tan", line: 1.2 },
      { e: [-2, -7, 8, 7], fill: it.c, shine: true },
      { p: "M-2 -7 m-3 0 a3 3 0 1 1 3 3", fill: "brown", line: 1.2, flat: true },
    ],
  },
  bee: {
    box: [-8, -6, 8, 6],
    ops: ["flip", "move"],
    draw: () => [
      { e: [-1, -6, 4, 3], fill: "white", o: 0.85 },
      { e: [3, -6, 4, 3], fill: "white", o: 0.85 },
      { e: [0, 0, 7, 5], fill: "yellow" },
      { p: "M-2 -4.5 V4.5 M2 -4.5 V4.5", fill: "dark", line: 1.6, flat: true },
    ],
  },
  hedge: {
    box: [-30, -28, 30, 0],
    count: [2, 3],
    ops: ["count", "size"],
    draw: (it) => spread(it.n, 30).map((x, i) => ({ e: [x, -12 - (i % 2) * 3, 16, 14], fill: (i % 2 ? "leaf" : "green") as Role, shine: true })),
  },
  shed: {
    box: [-40, -70, 40, 0],
    colours: ["red", "blue", "wood", "teal"],
    variants: 2,
    ops: ["colour", "variant"],
    draw: (it) => [
      { r: [-34, -48, 68, 48, 0], fill: it.c },
      { p: "M-40 -46 L0 -70 L40 -46Z", fill: "brown" },
      { r: [-12, -34, 20, 34, 1], fill: "wood" },
      dot(4, -16, 1.6, "gold"),
      ...(it.v ? [{ r: [16, -36, 12, 12, 1], fill: "glass" } as Shape] : []),
    ],
  },

  // ---------------- winter ----------------
  snowman: {
    box: [-16, -52, 16, 0],
    colours: ["red", "blue", "green", "purple", "orange"],
    variants: 2,
    ops: ["colour", "variant", "flip", "move"],
    draw: (it) => [
      { e: [0, -12, 14, 12], fill: "white", shine: true },
      { e: [0, -31, 10, 10], fill: "white", shine: true },
      { e: [0, -44, 7.5, 7.5], fill: "white", shine: true },
      { r: [-9, -37, 18, 4, 2], fill: it.c },
      it.v ? { p: "M-7 -49 H7 V-54 H-7Z M-9 -49 H9", fill: "dark" } : { p: "M-7 -48 Q0 -60 7 -48Z", fill: it.c },
      dot(-3, -45, 1.1, "dark"),
      dot(3, -45, 1.1, "dark"),
      { p: "M0 -43 l5 1.5 l-5 1Z", fill: "orange", flat: true },
      dot(0, -29, 1.3, "dark"),
      dot(0, -24, 1.3, "dark"),
    ],
  },
  pine: {
    box: [-22, -62, 22, 0],
    variants: 3,
    count: [0, 4],
    ops: ["variant", "count", "size"],
    draw: (it) => {
      const out: Shape[] = [
        { r: [-3, -10, 6, 10, 1], fill: "brown" },
        { p: "M-22 -8 L0 -40 L22 -8Z", fill: "green" },
        { p: "M-17 -28 L0 -56 L17 -28Z", fill: "green" },
        { p: "M-10 -44 L0 -62 L10 -44Z", fill: "green" },
      ];
      if (it.v === 1) out.push({ p: "M-18 -9 Q0 -14 18 -9 M-13 -29 Q0 -33 13 -29 M-7 -45 Q0 -48 7 -45", fill: "white", line: 2.4, flat: true });
      if (it.v === 2) out.push({ p: star(0, -62, 4.5), fill: "gold" });
      const spots: [number, number][] = [[-9, -16], [8, -22], [-4, -34], [5, -46]];
      const cols: Role[] = ["red", "yellow", "blue", "pink"];
      for (let i = 0; i < it.n; i++) out.push(dot(spots[i][0], spots[i][1], 2.6, cols[i], false));
      return out;
    },
  },
  house: {
    box: [-40, -78, 40, 0],
    colours: ["red", "blue", "yellow", "teal", "cream"],
    count: [1, 3],
    ops: ["colour", "count"],
    draw: (it) => {
      const out: Shape[] = [
        { r: [20, -78, 9, 18, 1], fill: "brown" },
        { r: [-34, -46, 68, 46, 0], fill: it.c },
        { p: "M-40 -44 L0 -74 L40 -44Z", fill: "brown" },
        { p: "M-38 -45 L0 -73 L38 -45", fill: "white", line: 3, flat: true },
        { r: [-7, -26, 14, 26, 1], fill: "wood" },
      ];
      const spots: [number, number][] = [[-24, -36], [24, -36], [0, -58]];
      for (let i = 0; i < it.n; i++) out.push({ r: [spots[i][0] - 6, spots[i][1] - 6, 12, 12, 1], fill: "yellow" });
      return out;
    },
  },
  sled: {
    box: [-20, -14, 20, 0],
    colours: ["red", "blue", "wood", "green"],
    ops: ["colour", "flip", "move"],
    draw: (it) => [
      { p: "M-20 -2 H14 Q20 -2 20 -8", fill: "grey", line: 2.2 },
      { p: "M-12 -2 V-7 M8 -2 V-7", fill: "grey", line: 1.8 },
      { r: [-18, -13, 32, 6, 2], fill: it.c, shine: true },
      { p: "M14 -10 Q22 -16 26 -12", fill: "dark", line: 1.2 },
    ],
  },
  present: {
    box: [-11, -22, 11, 0],
    colours: ["red", "blue", "green", "purple", "yellow", "pink"],
    variants: 2,
    ops: ["colour", "variant", "move", "size"],
    draw: (it) => [
      { r: [-11, -18, 22, 18, 1], fill: it.c, shine: true },
      { r: [-2, -18, 4, 18, 0], fill: it.v ? "gold" : "white", flat: true },
      { p: "M0 -18 Q-8 -26 -6 -18 M0 -18 Q8 -26 6 -18", fill: it.v ? "gold" : "white", line: 2 },
    ],
  },
  mittens: {
    box: [-14, -14, 14, 0],
    colours: ["red", "blue", "green", "purple", "pink"],
    ops: ["colour", "move", "flip"],
    draw: (it) => [
      { p: "M-12 0 V-9 Q-12 -14 -7 -14 Q-2 -14 -2 -9 V0Z M-12 -6 Q-15 -8 -13 -11", fill: it.c },
      { p: "M2 0 V-9 Q2 -14 7 -14 Q12 -14 12 -9 V0Z", fill: it.c },
      { r: [-12, -3, 10, 3, 0], fill: "white", flat: true },
      { r: [2, -3, 10, 3, 0], fill: "white", flat: true },
    ],
  },
  snowflake: {
    box: [-8, -8, 8, 8],
    ops: ["size", "move"],
    draw: () => [{ p: "M0 -8 V8 M-7 -4 L7 4 M-7 4 L7 -4", fill: "white", line: 1.8 }],
  },

  // ---------------- under the sea ----------------
  fish: {
    box: [-14, -9, 14, 9],
    colours: ["orange", "yellow", "red", "blue", "purple", "pink", "teal"],
    variants: 2,
    ops: ["colour", "variant", "flip", "move"],
    draw: (it) => [
      { p: "M8 0 L16 -7 V7Z", fill: it.c },
      { e: [-1, 0, 11, 8], fill: it.c, shine: true },
      ...(it.v ? [{ p: "M-3 -7 V7 M3 -7 V7", fill: "white", line: 2, flat: true } as Shape] : [{ p: "M-2 -8 L4 -12 L6 -7Z", fill: it.c } as Shape]),
      dot(-7, -2, 1.8, "dark"),
    ],
  },
  coral: {
    box: [-18, -34, 18, 0],
    colours: ["pink", "orange", "red", "purple", "yellow"],
    count: [3, 5],
    ops: ["colour", "count", "flip"],
    draw: (it) => {
      const out: Shape[] = [];
      spread(it.n, 26).forEach((x, i) => {
        const h = 18 + ((i * 7) % 13);
        out.push({ p: `M0 0 Q${f(x * 0.4)} ${f(-h * 0.5)} ${f(x)} ${f(-h)}`, fill: it.c, line: 4 });
        out.push(dot(x, -h, 3, it.c, false));
      });
      return out;
    },
  },
  seaweed: {
    box: [-10, -50, 10, 0],
    count: [2, 3],
    ops: ["count", "size", "flip"],
    draw: (it) =>
      spread(it.n, 10).map((x, i) => ({ p: `M${f(x)} 0 Q${f(x + 8)} -14 ${f(x)} -26 Q${f(x - 8)} -38 ${f(x + 2)} ${f(-46 + i * 4)}`, fill: (i % 2 ? "leaf" : "green") as Role, line: 4 })),
  },
  turtle: {
    box: [-20, -13, 22, 13],
    colours: ["green", "teal", "leaf"],
    variants: 2,
    ops: ["colour", "variant", "flip", "move"],
    draw: (it) => [
      { e: [-12, -10, 6, 3], fill: "leaf" },
      { e: [-12, 10, 6, 3], fill: "leaf" },
      { e: [8, -10, 5, 3], fill: "leaf" },
      { e: [8, 10, 5, 3], fill: "leaf" },
      { e: [17, 0, 6, 5], fill: "leaf" },
      { e: [0, 0, 14, 10], fill: it.c, shine: true },
      { p: it.v ? "M-8 0 H8 M0 -9 V9" : "M-6 -4 L0 -8 L6 -4 L6 4 L0 8 L-6 4Z", fill: "dark", line: 1, flat: true },
      dot(19, -1.5, 1.4, "dark"),
    ],
  },
  jellyfish: {
    box: [-11, -12, 11, 22],
    colours: ["pink", "purple", "blue", "white"],
    count: [3, 5],
    ops: ["colour", "count", "move"],
    draw: (it) => {
      const out: Shape[] = spread(it.n, 14).map((x) => ({ p: `M${f(x)} 0 q3 6 0 10 q-3 5 0 10`, fill: it.c, line: 1.4 }) as Shape);
      out.push({ p: "M-11 0 Q-11 -12 0 -12 Q11 -12 11 0Z", fill: it.c, o: 0.85, shine: true });
      return out;
    },
  },
  chest: {
    box: [-20, -26, 20, 0],
    variants: 2,
    ops: ["variant", "move"],
    draw: (it) => [
      ...(it.v ? [dot(-6, -20, 4, "gold", false), dot(3, -22, 4, "gold", false), dot(10, -19, 3.4, "gold", false)] : []),
      { r: [-18, -18, 36, 18, 2], fill: "wood" },
      it.v ? { p: "M-18 -18 L-14 -28 H22 L18 -18Z", fill: "brown" } : { p: "M-18 -18 Q0 -30 18 -18Z", fill: "brown" },
      { r: [-3, -14, 6, 7, 1], fill: "gold" },
      { p: "M-18 -10 H18", fill: "gold", line: 2 },
    ],
  },
  bubbles: {
    box: [-8, -30, 8, 0],
    count: [2, 5],
    ops: ["count", "move"],
    draw: (it) => Array.from({ length: it.n }, (_, i) => ({ e: [((i * 5) % 9) - 4, -4 - i * 6.5, 2 + (i % 3), 2 + (i % 3)], fill: "white" as Role, o: 0.5 })),
  },
  rock: {
    box: [-24, -18, 24, 0],
    colours: ["grey", "brown", "tan"],
    ops: ["colour", "size"],
    draw: (it) => [{ p: "M-24 0 Q-22 -14 -8 -18 Q8 -20 20 -10 Q25 -4 24 0Z", fill: it.c, shine: true }],
  },
  submarine: {
    box: [-30, -24, 30, 12],
    colours: ["yellow", "red", "orange", "teal"],
    count: [2, 3],
    ops: ["colour", "count", "flip", "move"],
    draw: (it) => {
      const out: Shape[] = [
        { r: [-6, -22, 14, 12, 3], fill: it.c },
        { p: "M4 -22 V-28 H10", fill: "grey", line: 2 },
        { e: [0, 0, 30, 12], fill: it.c, shine: true },
        { p: "M-34 -6 L-28 0 L-34 6Z", fill: it.c },
      ];
      spread(it.n, 26).forEach((x) => out.push({ e: [x, -1, 4, 4], fill: "glass" }));
      return out;
    },
  },

  // ---------------- campsite at night ----------------
  tent: {
    box: [-40, -48, 40, 0],
    colours: ["orange", "red", "green", "blue", "yellow"],
    variants: 2,
    ops: ["colour", "variant", "flip"],
    draw: (it) => [
      { p: "M-40 0 L-4 -48 L36 0Z", fill: it.c, shine: true },
      { p: it.v ? "M-14 0 L-4 -26 L6 0Z" : "M-4 -48 L-4 0 L14 0Z", fill: "dark", o: 0.6, flat: true },
      { p: "M-4 -48 L-8 -54", fill: "dark", line: 1.4 },
    ],
  },
  campfire: {
    box: [-16, -28, 16, 0],
    variants: 2,
    ops: ["variant", "size"],
    draw: (it) => [
      { p: "M-14 -2 L12 -8 M-12 -8 L14 -2", fill: "brown", line: 4 },
      { p: "M-9 -6 Q-12 -18 -2 -28 Q-2 -18 4 -20 Q12 -12 9 -6Z", fill: "orange" },
      { p: "M-4 -6 Q-6 -14 0 -20 Q2 -12 5 -12 Q6 -8 4 -6Z", fill: "yellow", flat: true },
      ...(it.v ? [{ p: "M8 -20 l1 -4 M-10 -22 l-1 -4 M2 -32 v-3", fill: "yellow", line: 1.4, flat: true } as Shape] : []),
    ],
  },
  moon: {
    box: [-16, -16, 16, 16],
    variants: 2,
    ops: ["variant", "size"],
    draw: (it) => (it.v ? [{ e: [0, 0, 15, 15], fill: "cream", shine: true }, dot(-4, -3, 3, "grey"), dot(5, 5, 2, "grey")] : [{ p: "M4 -15 A15 15 0 1 0 4 15 A11 11 0 1 1 4 -15Z", fill: "cream", shine: true }]),
  },
  stars: {
    box: [-26, -10, 26, 10],
    count: [2, 4],
    ops: ["count"],
    draw: (it) => spread(it.n, 44).map((x, i) => ({ p: star(x, i % 2 ? 4 : -4, 4.5), fill: "yellow" as Role, flat: true })),
  },
  lantern: {
    box: [-8, -24, 8, 0],
    colours: ["red", "teal", "dark", "green", "blue"],
    ops: ["colour", "move", "size"],
    draw: (it) => [
      { p: "M-5 -20 Q0 -28 5 -20", fill: it.c, line: 1.6 },
      { r: [-6, -20, 12, 4, 1], fill: it.c },
      { r: [-5, -16, 10, 13, 2], fill: "yellow", o: 0.9 },
      { r: [-7, -3, 14, 3, 1], fill: it.c },
    ],
  },
  log: {
    box: [-24, -12, 24, 0],
    ops: ["move", "size"],
    draw: () => [{ r: [-24, -12, 48, 12, 6], fill: "wood", shine: true }, { e: [20, -6, 4, 6], fill: "tan" }, { e: [20, -6, 2, 3], fill: "brown", flat: true }],
  },
  owl: {
    box: [-10, -24, 10, 0],
    colours: ["brown", "grey", "tan", "white"],
    variants: 2,
    ops: ["colour", "variant", "flip"],
    draw: (it) => [
      { e: [0, -11, 9, 11], fill: it.c, shine: true },
      { p: "M-9 -19 L-6 -25 L-3 -20 M9 -19 L6 -25 L3 -20", fill: it.c },
      { e: [-3.5, -16, 3.4, 3.4], fill: "white", flat: true },
      { e: [3.5, -16, 3.4, 3.4], fill: "white", flat: true },
      ...(it.v ? [{ p: "M-6 -16 h5 M1 -16 h5", fill: "dark", line: 1.2, flat: true } as Shape] : [dot(-3.5, -16, 1.6, "dark"), dot(3.5, -16, 1.6, "dark")]),
      { p: "M-1.5 -13 L1.5 -13 L0 -10Z", fill: "orange", flat: true },
    ],
  },
  kettle: {
    box: [-12, -20, 14, 0],
    colours: ["blue", "red", "grey", "teal"],
    ops: ["colour", "flip", "move"],
    draw: (it) => [
      { p: "M6 -10 L14 -16", fill: it.c, line: 2.6 },
      { p: "M-8 -16 Q0 -24 8 -16", fill: "dark", line: 1.6 },
      { p: "M-10 0 Q-12 -14 0 -16 Q12 -14 10 0Z", fill: it.c, shine: true },
    ],
  },
};
