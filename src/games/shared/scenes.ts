import { COUPLE_SCENES } from "@/games/couples/scenes";
import { pickScene } from "./sceneId";
/**
 * The calm backdrops behind the boards, drawn in code (no pictures): a soft gradient in the game's own colours with
 * light from above, plus one quiet motif that belongs to that game, very faint and kept to the edges.
 * Every game has its own entry (looked up by game id); the older shared scene ids are kept as fallbacks so a new
 * game that only passes `scene="..."` still gets a fitting backdrop. Used by `SceneBackdrop` (DOM) and by
 * `paintScene` / `sceneCanvas` for games that draw their field on a canvas.
 */

/** One stroke or shape of a motif, in a 100×100 box, drawn in the scene's ink. */
export type Prim = {
  /** SVG path data. */
  d?: string;
  /** A single glyph (ghost letters, digits), centred on x/y. */
  t?: string;
  x?: number;
  y?: number;
  /** Font size of `t`, in box units. */
  fs?: number;
  /** Filled instead of stroked. */
  f?: boolean;
  /** Stroke width in box units (default 1.4). */
  w?: number;
  /** Opacity of this part, relative to the mark (default 1). */
  o?: number;
  /** Dash pattern, e.g. "3 5". */
  dash?: string;
};

/**
 * A motif placed on the backdrop: art, x/y, size in px (desktop), rotation, opacity. x/y work like
 * background-position: 0 puts the motif flush with the left/top edge, 100 flush with the right/bottom, 50 centres it.
 */
export type Mark = [art: string, x: number, y: number, size: number, rot?: number, alpha?: number];

/** Soft glow: centre x/y in %, radius in px (desktop), colour, and an optional height/width ratio (an oval). */
export type Blob = [x: number, y: number, r: number, color: string, oval?: number];

/** Fine surface textures (CSS only on the page; canvases skip them). */
export type Tex = "weave" | "grain" | "mow" | "dots" | "grid" | "ruled" | "lattice";

export type Scene = {
  /** Base gradient: top, middle, bottom (lighter at the top: light from above). */
  c: [string, string, string];
  /** Colour of the motif (default a soft white). */
  ink?: string;
  /** Opacity of the motif (default 0.06). */
  a?: number;
  blobs?: Blob[];
  tex?: Tex;
  /** A frame around the table: colour and width in px (desktop). */
  rim?: [string, number];
  /** Stitching just inside the rim (leather dice trays). */
  stitch?: boolean;
  /** A darker strip along the bottom (a shelf, a chalk tray): colour and height in px (desktop). */
  strip?: [string, number];
  marks?: Mark[];
};

/* ---------- path helpers (100×100 box) ---------- */
const n = (v: number) => Math.round(v * 100) / 100;
const ell = (x: number, y: number, rx: number, ry: number) =>
  `M${n(x - rx)} ${n(y)}a${n(rx)} ${n(ry)} 0 1 0 ${n(2 * rx)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-2 * rx)} 0Z`;
const cir = (x: number, y: number, r: number) => ell(x, y, r, r);
const rr = (x: number, y: number, w: number, h: number, r: number) =>
  `M${n(x + r)} ${n(y)}H${n(x + w - r)}Q${n(x + w)} ${n(y)} ${n(x + w)} ${n(y + r)}V${n(y + h - r)}Q${n(x + w)} ${n(
    y + h,
  )} ${n(x + w - r)} ${n(y + h)}H${n(x + r)}Q${n(x)} ${n(y + h)} ${n(x)} ${n(y + h - r)}V${n(y + r)}Q${n(x)} ${n(
    y,
  )} ${n(x + r)} ${n(y)}Z`;

/** A corner spider web: threads from the top-left corner and sagging rings between them. */
function web(): Prim[] {
  const angles = [6, 24, 42, 60, 78].map((a) => (a * Math.PI) / 180);
  const out: Prim[] = [{ d: angles.map((a) => `M0 0L${n(Math.cos(a) * 110)} ${n(Math.sin(a) * 110)}`).join("") }];
  for (const r of [26, 46, 68, 92]) {
    let d = "";
    angles.forEach((a, i) => {
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) d += `M${n(x)} ${n(y)}`;
      else {
        const m = (a + angles[i - 1]) / 2;
        d += `Q${n(Math.cos(m) * r * 0.9)} ${n(Math.sin(m) * r * 0.9)} ${n(x)} ${n(y)}`;
      }
    });
    out.push({ d, w: 1.1 });
  }
  return out;
}

/** A small pyramid of card outlines (rows of 1–4). */
function cardPyramid(): Prim[] {
  let d = "";
  for (let row = 0; row < 4; row++)
    for (let i = 0; i <= row; i++) d += rr(50 - row * 10 + i * 20 - 8, 8 + row * 21, 16, 22, 2.5);
  return [{ d, w: 1.2 }];
}

function dots(pts: [number, number][], r: number): Prim {
  return { d: pts.map(([x, y]) => cir(x, y, r)).join(""), f: true };
}

/** Small squares on a grid (tetrominoes, pixel art). */
function cells(pts: [number, number][], size: number, fill = false): Prim {
  return { d: pts.map(([x, y]) => rr(x * size, y * size, size - 2, size - 2, 1.5)).join(""), f: fill, w: 1.2 };
}

/** A five-petal flower seen from above (Mahjong's peony), each petal a soft loop from the centre. */
function peony(): Prim[] {
  let d = "";
  for (let i = 0; i < 5; i++) {
    const a = (i * 72 - 90) * (Math.PI / 180);
    const p = (r: number, da: number) => `${n(50 + Math.cos(a + da) * r)} ${n(50 + Math.sin(a + da) * r)}`;
    d += `M50 50C${p(30, -0.75)} ${p(52, -0.32)} ${p(46, 0)}C${p(52, 0.32)} ${p(30, 0.75)} 50 50Z`;
  }
  return [{ d, w: 1.3 }, { d: cir(50, 50, 7), f: true, o: 0.8 }];
}

/* ---------- the motifs ---------- */
export const ART: Record<string, Prim[]> = {
  /* a coffee cup's ring left on paper: one heavy rim, a faint inner edge, a small break where the cup lifted */
  cupring: [
    { d: "M50 4A46 46 0 1 1 18 17", w: 4.2 },
    { d: cir(50, 50, 41), w: 1, o: 0.55 },
  ],
  peony: peony(),
  // a magnifying glass (Spot the Difference)
  magnify: [{ d: cir(42, 42, 26), w: 2.2 }, { d: cir(42, 42, 20), w: 0.9, o: 0.5 }, { d: "M61 61L84 84", w: 6 }],
  // three cells of honeycomb (Word Hive)
  hexes: [
    { d: "M30 22L46 22L54 36L46 50L30 50L22 36Z" + "M54 36L70 36L78 50L70 64L54 64L46 50Z" + "M30 50L46 50L54 64L46 78L30 78L22 64Z", w: 1.4 },
  ],
  // two tangram triangles and a square (Tangram)
  tans: [{ d: "M14 80L50 44L86 80Z", w: 1.5 }, { d: "M50 44L68 26L86 44L68 62Z", w: 1.4, o: 0.8 }, { d: "M14 80L14 44L32 62Z", w: 1.3, o: 0.7 }],
  // a round fruit with a stem and a leaf (Fruit Merge)
  fruit: [{ d: cir(50, 58, 28), w: 1.6 }, { d: "M50 30Q52 20 60 16", w: 1.5 }, { d: "M56 22Q68 12 78 20Q66 30 56 22Z", w: 1.3, o: 0.8 }],
  /* the atelier's gold arch behind the shelves (Water Sort) */
  arch: [{ d: "M8 100V42A42 42 0 0 1 92 42V100", w: 0.7 }],
  rings: [{ d: ell(50, 50, 46, 17), w: 1.2 }, { d: ell(50, 50, 31, 11.5), w: 1.2, o: 0.8 }, { d: ell(50, 50, 16, 6), w: 1.2, o: 0.6 }],
  reeds: [
    { d: "M28 102C29 78 27 54 22 26M40 102C40 80 43 60 50 36M52 102C51 86 48 70 41 56M64 102C65 88 69 74 78 60M72 102C72 92 74 84 80 76", w: 1.6 },
    { d: ell(22.6, 30, 2.4, 8) + ell(49, 40, 2.4, 8), f: true },
  ],
  // a football: a circle with its middle pentagon
  football: [{ d: cir(50, 50, 30) + "M50 36L63 45L58 61H42L37 45Z", w: 1.6 }],
  pool: [{ d: cir(30, 60, 14), w: 1.6 }, { d: cir(70, 40, 14), w: 1.4, o: 0.8 }, { d: "M8 92L58 66", w: 2 }],
  seesaw: [{ d: "M6 46L94 30", w: 1.8 }, { d: "M50 38L40 70H60Z", w: 1.5 }, { d: cir(18, 34, 6), w: 1.3 }, { d: cir(82, 16, 6), w: 1.3, o: 0.8 }],
  note: [{ d: "M38 74V26L70 18V66", w: 1.6 }, { d: ell(32, 74, 7, 5.5) + ell(64, 66, 7, 5.5), f: true }],
  heart: [{ d: "M50 82C20 60 12 42 22 30C31 20 44 24 50 36C56 24 69 20 78 30C88 42 80 60 50 82Z", w: 1.6 }],
  spade: [{ d: "M50 14C30 36 16 48 22 62C27 72 40 72 48 64L44 84H56L52 64C60 72 73 72 78 62C84 48 70 36 50 14Z", w: 1.6 }],
  club: [{ d: cir(50, 32, 13) + cir(34, 55, 13) + cir(66, 55, 13) + "M47 60L43 84H57L53 60", w: 1.6 }],
  diamond: [{ d: "M50 14L76 50L50 86L24 50Z", w: 1.6 }],
  web: web(),
  cells: [{ d: rr(14, 14, 32, 32, 4) + rr(54, 14, 32, 32, 4) + rr(14, 54, 32, 32, 4) + rr(54, 54, 32, 32, 4), w: 1.3 }],
  pyramid: cardPyramid(),
  peaks: [
    { d: "M0 70L18 44L30 58L48 22L64 50L76 36L100 66", w: 1.4 },
    { d: "M0 88L22 66L40 80L60 58L80 76L100 62", w: 1.2, o: 0.6 },
  ],
  flag: [{ d: "M48 88V18M48 18L74 27L48 36", w: 1.6 }, { d: ell(48, 88, 16, 4.5), w: 1.3 }],
  star8: [{ d: "M22 22H78V78H22Z" + "M50 10L90 50L50 90L10 50Z" + cir(50, 50, 12), w: 1.3 }],
  pegs: [
    dots(Array.from({ length: 10 }, (_, i) => [5 + i * 10, 40] as [number, number]), 1.8),
    dots(Array.from({ length: 10 }, (_, i) => [5 + i * 10, 52] as [number, number]), 1.8),
  ],
  memory: [{ d: rr(16, 14, 38, 52, 5), w: 1.4 }, { d: rr(44, 34, 38, 52, 5), w: 1.4, o: 0.75 }],
  chat: [{ d: rr(8, 14, 54, 34, 10), w: 1.4 }, { d: "M22 48l-4 12 14-12", w: 1.4 }, { d: rr(38, 46, 54, 34, 10), w: 1.4, o: 0.75 }, { d: "M78 80l4 12-14-12", w: 1.4, o: 0.75 }],
  question: [{ d: cir(50, 50, 40), w: 1.4 }, { d: "M38 40c0-8 6-13 13-13s13 5 13 12c0 9-13 10-13 21", w: 1.6 }, { d: cir(51, 72, 2.4), f: true }],
  spark: [{ d: "M50 8L59 41L92 50L59 59L50 92L41 59L8 50L41 41Z", w: 1.4 }, { d: "M82 10L85 18L93 21L85 24L82 32L79 24L71 21L79 18Z", w: 1.2, o: 0.7 }],
  plane: [{ d: "M8 46L92 12L64 88L48 60Z", w: 1.5 }, { d: "M48 60L92 12", w: 1.3 }, { d: "M8 46L48 60", w: 1.3 }],
  thisor: [{ d: rr(10, 22, 36, 50, 8), w: 1.4 }, { d: rr(54, 30, 36, 50, 8), w: 1.4, o: 0.75 }, { d: "M50 52c-6-4-9-8-9-11 0-3 2-5 5-5 2 0 3 1 4 2 1-1 2-2 4-2 3 0 5 2 5 5 0 3-3 7-9 11z", w: 1.2 }],
  // a bingo ball
  bingoball: [{ d: cir(50, 50, 40), w: 1.5 }, { d: cir(50, 50, 22), w: 1.3, o: 0.8 }, { d: "M44 42h8v18M44 60h14", w: 1.4, o: 0.7 }],
  // a snowflake (Christmas Quiz)
  snow: [
    { d: "M50 10V90M15.4 30L84.6 70M15.4 70L84.6 30", w: 1.6 },
    { d: "M42 18L50 26L58 18M42 82L50 74L58 82M20 40L31 37L28 26M80 60L69 63L72 74M20 60L31 63L28 74M80 40L69 37L72 26", w: 1.3, o: 0.8 },
  ],
  // a pencil and a guess bubble (Hopsketch)
  sketchq: [
    { d: "M18 84L66 36L76 46L28 94L14 98Z", w: 1.5 },
    { d: "M62 40L72 50", w: 1.3 },
    { d: rr(52, 8, 40, 26, 13), w: 1.4, o: 0.75 },
    { d: "M66 34L60 42L72 34", w: 1.2, o: 0.75 },
  ],
  // a round brush and a loose stroke of paint (Draw Together)
  brushes: [
    { d: "M22 84L58 38M58 38C62 32 70 30 74 34C78 38 76 46 70 50L58 38Z", w: 1.5 },
    { d: "M12 90C14 84 20 82 24 84C26 88 22 94 16 94C14 94 12 92 12 90Z", f: true, o: 0.6 },
    { d: "M30 22C44 14 62 18 70 12M78 70C86 76 92 70 96 78", w: 1.3, o: 0.7 },
  ],
  pips5: [{ d: rr(14, 14, 72, 72, 12), w: 1.5 }, dots([[32, 32], [68, 32], [50, 50], [32, 68], [68, 68]], 6)],
  pips3: [{ d: rr(14, 14, 72, 72, 12), w: 1.5 }, dots([[32, 32], [50, 50], [68, 68]], 6)],
  bamboo: [
    { d: "M10 104V-4M22 104V-4", w: 1.3 },
    { d: "M8 22Q16 26 24 22M8 50Q16 54 24 50M8 78Q16 82 24 78", w: 1.3 },
    { d: "M23 34C36 24 52 22 68 26C54 34 38 37 23 34Z" + "M23 64C34 58 46 58 56 62C45 67 33 68 23 64Z", w: 1.2 },
  ],
  domino: [
    { d: rr(28, 6, 44, 88, 7) + "M32 50H68", w: 1.4 },
    dots([[39, 18], [50, 28], [61, 38], [39, 62], [61, 62], [39, 82], [61, 82]], 3.6),
  ],
  rack: [
    { d: rr(4, 66, 92, 16, 3), w: 1.4 },
    { d: rr(9, 40, 14, 22, 2) + rr(26, 40, 14, 22, 2) + rr(43, 40, 14, 22, 2) + rr(60, 40, 14, 22, 2) + rr(77, 40, 14, 22, 2), w: 1.2 },
    dots([[16, 47], [33, 47], [50, 47], [67, 47], [84, 47]], 2.2),
  ],
  points: [
    {
      d: [0, 1, 2, 3, 4, 5].map((i) => `M${i * 17} 100L${i * 17 + 8} 30L${i * 17 + 16} 100`).join(""),
      w: 1.3,
    },
  ],
  holes: [{ d: [0, 1, 2, 3, 4].map((i) => cir(50, 10 + i * 20, 7.5)).join(""), w: 1.4 }],
  xo: [{ d: "M14 16Q28 28 42 44M41 15Q29 30 15 43", w: 2 }, { d: cir(68, 68, 15), w: 2 }],
  box: [
    dots([[20, 20], [50, 20], [80, 20], [20, 50], [50, 50], [80, 50], [20, 80], [50, 80], [80, 80]], 2.6),
    { d: "M20 20H50V50H20ZM50 50H80V80", w: 1.5 },
    { d: "M22 22H48V48H22Z", f: true, o: 0.35 },
  ],
  star6: [{ d: "M50 6L88 72H12Z" + "M50 94L12 28H88Z", w: 1.3 }, dots([[50, 50]], 3)],
  discs: [{ d: cir(30, 40, 14), w: 1.5 }, { d: cir(60, 62, 14), f: true, o: 0.7 }, { d: cir(76, 28, 11), w: 1.5 }],
  bowl: [
    { d: ell(50, 56, 40, 24), w: 1.4 },
    { d: ell(38, 54, 5, 3.6) + ell(50, 60, 5, 3.6) + ell(60, 50, 5, 3.6) + ell(46, 46, 5, 3.6), f: true, o: 0.8 },
  ],
  sonar: [
    { d: "M0 70A30 30 0 0 1 30 100M0 45A55 55 0 0 1 55 100M0 20A80 80 0 0 1 80 100", w: 1.3 },
    { d: "M0 100L66 34", w: 1, o: 0.7 },
    dots([[40, 70], [58, 44]], 2.2),
  ],
  grid3: [
    { d: "M10 10H90V90H10ZM36.7 10V90M63.3 10V90M10 36.7H90M10 63.3H90", w: 1.3 },
    { t: "5", x: 23.3, y: 24, fs: 16 },
    { t: "3", x: 50, y: 50, fs: 16 },
    { t: "8", x: 76.7, y: 77, fs: 16 },
  ],
  pixels: [
    cells([[1, 4], [2, 3], [2, 4], [3, 2], [3, 3], [3, 4], [4, 1], [4, 2], [4, 3], [4, 4], [5, 2], [5, 3], [5, 4], [6, 3], [6, 4]], 13, true),
    { d: rr(10, 10, 84, 84, 3), w: 1, o: 0.6 },
  ],
  stack: [
    { d: rr(8, 46, 36, 36, 6), w: 1.4 },
    { d: rr(30, 18, 36, 36, 6), w: 1.4 },
    { d: rr(56, 50, 36, 36, 6), w: 1.4 },
    { t: "2", x: 26, y: 64, fs: 18 },
    { t: "4", x: 48, y: 36, fs: 18 },
    { t: "8", x: 74, y: 68, fs: 18 },
  ],
  tetro: [cells([[1, 1], [2, 1], [3, 1], [2, 2]], 14), cells([[3, 4], [4, 4], [4, 5], [5, 5]], 14)],
  piece: [
    {
      d: "M20 30H40C38 22 42 15 50 15C58 15 62 22 60 30H80V50C88 48 94 53 94 60C94 67 88 72 80 70V90H60C62 82 57 77 50 77C43 77 38 82 40 90H20V70C28 72 33 67 33 60C33 53 28 48 20 50Z",
      w: 1.5,
    },
  ],
  xword: [
    cells([[0, 0], [1, 0], [2, 0], [0, 1], [2, 1], [3, 1], [0, 2], [1, 2], [2, 2], [3, 2], [1, 3], [2, 3]], 22),
    cells([[1, 1], [3, 0], [0, 3]], 22, true),
  ],
  venn: [{ d: cir(38, 40, 24) + cir(62, 40, 24) + cir(50, 62, 24), w: 1.3 }],
  capsule: [
    { d: "M22 38H78A12 12 0 0 1 78 62H22A12 12 0 0 1 22 38Z", w: 1.5 },
    { t: "S", x: 30, y: 51, fs: 15 },
    { t: "E", x: 50, y: 51, fs: 15 },
    { t: "A", x: 70, y: 51, fs: 15 },
  ],
  tiles: [
    { d: rr(6, 34, 26, 26, 4) + rr(37, 28, 26, 26, 4) + rr(68, 38, 26, 26, 4), w: 1.4 },
    { t: "A", x: 19, y: 48, fs: 16 },
    { t: "R", x: 50, y: 42, fs: 16 },
    { t: "T", x: 81, y: 52, fs: 16 },
  ],
  compass: [
    { d: cir(50, 50, 30) + cir(50, 50, 22), w: 1.3 },
    { d: "M50 12L56 50L50 88L44 50Z", w: 1.3 },
    { d: "M12 50L50 44L88 50L50 56Z", w: 1.1, o: 0.7 },
  ],
  row5: [
    { d: [0, 1, 2, 3, 4].map((i) => rr(3 + i * 19.2, 41, 16, 16, 2.5)).join(""), w: 1.3 },
    { d: rr(41.4, 41, 16, 16, 2.5), f: true, o: 0.45 },
  ],
  ladder: [{ d: "M32 -4V104M68 -4V104" + [8, 26, 44, 62, 80, 98].map((y) => `M32 ${y}H68`).join(""), w: 1.4 }],
  curve: [
    { d: "M-4 64C14 52 26 76 44 64S74 50 104 62", w: 1.5 },
    { d: "M-4 78C16 68 28 90 48 78S78 66 104 76", w: 1.2, o: 0.6 },
  ],
  bubbles: [
    { d: cir(30, 70, 14) + cir(58, 44, 9) + cir(74, 18, 6) + cir(40, 30, 4) + cir(82, 64, 11), w: 1.3 },
    { d: "M22 64A9 9 0 0 1 28 59M53 40A6 6 0 0 1 57 37", w: 1.3, o: 0.8 },
  ],
  stars: [
    dots([[8, 12], [30, 6], [52, 22], [76, 10], [92, 30], [18, 40], [64, 46], [84, 62], [10, 72], [40, 66], [58, 86], [90, 90], [28, 92]], 0.9),
    dots([[40, 18], [70, 30], [24, 58], [76, 80]], 1.5),
  ],
  planet: [{ d: cir(50, 50, 17), w: 1.4 }, { d: "M14 62C10 54 40 40 66 36C92 32 94 40 84 46", w: 1.2 }],
  bumper: [{ d: cir(50, 50, 30), w: 1.5 }, { d: cir(50, 50, 20), w: 1.2, o: 0.7 }, { d: cir(50, 50, 6), f: true }],
  mound: [
    { d: "M4 92Q50 38 96 92", w: 1.5 },
    { d: "M24 92Q50 66 76 92", w: 1.2, o: 0.6 },
    { d: "M8 100Q10 90 6 82M14 100Q15 88 19 80M86 100Q85 90 89 82M92 100Q94 88 90 80", w: 1.3 },
  ],
  rink: [
    { d: "M100 20A80 80 0 0 0 20 100", w: 1.4 },
    { d: "M100 52A48 48 0 0 0 52 100", w: 1.2, o: 0.6 },
    dots([[74, 74]], 3),
  ],
  hills: [
    { d: "M0 100C8 84 18 64 32 62C46 60 54 50 68 50C82 50 92 70 100 100Z", f: true, o: 0.7 },
    { d: "M0 100C14 88 30 78 48 80C66 82 84 76 100 100Z", f: true },
  ],
  rally: [{ d: "M6 82Q50 -6 94 70", w: 1.4, dash: "3 5" }, { d: cir(94, 70, 4), f: true }],
  wall: [
    {
      d:
        "M0 18H100M0 40H100M0 62H100M0 84H100" +
        "M20 18V40M56 18V40M92 18V40M2 40V62M38 40V62M74 40V62M20 62V84M56 62V84M92 62V84",
      w: 1.2,
    },
  ],
  yard: [{ d: "M0 62A62 62 0 0 0 62 0", w: 1.4 }, { d: "M0 40A40 40 0 0 0 40 0", w: 1.2, o: 0.6 }],
};

/** Art keys starting with "ltr:" are a single glyph: ghost letters on the chalkboard. */
export function artFor(key: string): Prim[] {
  if (key.startsWith("ltr:")) return [{ t: key.slice(4), x: 50, y: 52, fs: 72 }];
  return ART[key] ?? [];
}

/* ---------- the scenes ---------- */
const FELT_RIM = "#2a1e17";
const corners = (art: string, size: number, alpha?: number): Mark[] => [
  [art, 3, 4, size, -12, alpha],
  [art, 97, 4, size, 12, alpha],
  [art, 3, 96, size, 12, alpha],
  [art, 97, 96, size, -12, alpha],
];

export const SCENES: Record<string, Scene> = {
  // the couples decks' backdrops (couples/scenes.ts, written from their metas)
  ...Object.fromEntries(
    Object.entries(COUPLE_SCENES).map(([id, d]) => [
      id,
      {
        c: [...d.c] as Scene["c"],
        blobs: d.glow ? [[50, -8, 340, d.glow]] : [],
        marks: [
          [d.mark, 3, 4, 110, -10],
          [d.mark, 97, 96, 110, 170],
        ],
      } as Scene,
    ]),
  ),
  /* --- card tables: felt, a fine weave and a wooden rim; each table its own cloth and corner sign --- */
  solitaire: {
    c: ["#1e5446", "#143a31", "#0e2822"],
    tex: "weave",
    rim: [FELT_RIM, 10],
    a: 0.05,
    marks: [
      ["spade", 3, 4, 70, -14],
      ["heart", 97, 4, 70, 14],
      ["diamond", 3, 96, 70, 10],
      ["club", 97, 96, 70, -10],
    ],
  },
  spider: {
    c: ["#1f4d4a", "#14332f", "#0e2523"],
    tex: "weave",
    rim: ["#261c16", 10],
    a: 0.055,
    marks: [
      ["web", 0, 0, 230, 0],
      ["web", 100, 100, 190, 180, 0.045],
    ],
  },
  freecell: {
    c: ["#1d4652", "#132f38", "#0d2229"],
    tex: "weave",
    rim: ["#241b15", 10],
    marks: [
      ["cells", 3, 96, 100, -8],
      ["cells", 97, 96, 100, 8],
    ],
  },
  pyramid: {
    c: ["#2f4a33", "#1f3324", "#16251a"],
    tex: "weave",
    rim: ["#2b2016", 10],
    marks: [
      ["pyramid", 3, 97, 140, -6],
      ["pyramid", 97, 97, 140, 6],
    ],
  },
  tripeaks: {
    c: ["#283f5a", "#1b2b40", "#131e2e"],
    tex: "weave",
    rim: ["#221a15", 10],
    marks: [
      ["peaks", 1, 100, 230, 0],
      ["peaks", 99, 100, 230, 0, 0.045],
    ],
  },
  golf: {
    c: ["#24563a", "#173d29", "#102d1e"],
    tex: "mow",
    rim: [FELT_RIM, 10],
    marks: [
      ["flag", 3, 96, 120, -6],
      ["flag", 97, 4, 90, 8, 0.045],
    ],
  },
  hearts: {
    c: ["#4a2433", "#331824", "#24111a"],
    tex: "weave",
    rim: ["#2a1a14", 10],
    marks: corners("heart", 74, 0.055),
  },
  spades: {
    c: ["#1f3352", "#15233a", "#0f192a"],
    tex: "weave",
    rim: ["#221a15", 10],
    marks: corners("spade", 74, 0.055),
  },
  belote: {
    c: ["#2e4436", "#1f2f25", "#16221b"],
    tex: "lattice",
    rim: ["#2e2018", 10],
    marks: [
      ["club", 3, 4, 66, -12, 0.05],
      ["club", 97, 96, 66, 168, 0.05],
    ],
  },
  toepen: {
    c: ["#6b3d1f", "#4a2812", "#2f190b"],
    tex: "weave",
    rim: ["#1d0f06", 12],
    marks: [
      ["diamond", 4, 5, 64, -12, 0.05],
      ["diamond", 96, 95, 64, 168, 0.05],
    ],
  },
  plump: {
    c: ["#27548a", "#1c3d66", "#132a47"],
    tex: "weave",
    rim: ["#0d1d33", 12],
    marks: [
      ["spade", 4, 5, 64, -12, 0.05],
      ["heart", 96, 95, 64, 168, 0.05],
    ],
  },
  klaverjassen: {
    c: ["#2f6a47", "#1f4c33", "#143524"],
    tex: "weave",
    rim: ["#3b2216", 12],
    marks: [
      ["club", 4, 5, 70, -14, 0.05],
      ["club", 96, 95, 70, 166, 0.05],
    ],
  },
  briscola: {
    c: ["#4a2a22", "#341c18", "#241210"],
    tex: "weave",
    rim: ["#1d100c", 10],
    marks: [
      ["diamond", 4, 5, 70, -14, 0.05],
      ["diamond", 96, 95, 70, 14, 0.05],
    ],
  },
  scopa: {
    c: ["#2c3b2a", "#1f2b1e", "#141d14"],
    tex: "weave",
    rim: ["#0f160f", 10],
    marks: [
      ["diamond", 4, 5, 70, -14, 0.05],
      ["diamond", 96, 95, 70, 14, 0.05],
    ],
  },
  tressette: {
    c: ["#16314f", "#0f233a", "#0a1828"],
    tex: "weave",
    rim: ["#0a1320", 10],
    marks: [
      ["diamond", 4, 5, 70, -14, 0.05],
      ["diamond", 96, 95, 70, 14, 0.05],
    ],
  },
  batak: {
    c: ["#1b4d3f", "#123629", "#0d271e"],
    tex: "weave",
    rim: ["#2a1d15", 10],
    marks: corners("star8", 96, 0.05),
  },
  pinochle: {
    c: ["#1f4a52", "#15343a", "#0f262b"],
    tex: "weave",
    rim: ["#2a1d15", 10],
    marks: [
      // the pinochle itself: the Queen of spades and the Jack of diamonds, one in each far corner
      ["spade", 3, 4, 72, -12, 0.055],
      ["diamond", 97, 96, 72, 12, 0.055],
    ],
  },
  burraco: {
    c: ["#2a4f5a", "#1a3a44", "#112a32"],
    tex: "weave",
    rim: ["#2a1d15", 10],
    marks: [
      // two melds fanned in opposite corners: a run in hearts and a set of kings
      ["heart", 4, 5, 70, -14, 0.055],
      ["spade", 96, 95, 70, 14, 0.055],
    ],
  },
  crazyeights: {
    // the same calm navy table as Spades, with clubs in the corners
    c: ["#1f3352", "#15233a", "#0f192a"],
    tex: "weave",
    rim: ["#221a15", 10],
    marks: corners("club", 74, 0.055),
  },
  scala40: {
    c: ["#4a2b3b", "#33202c", "#231620"],
    tex: "weave",
    rim: ["#26160f", 10],
    marks: [
      // a run of four in one corner and a joker's star in the other
      ["diamond", 4, 5, 70, -14, 0.055],
      ["club", 96, 95, 70, 14, 0.055],
    ],
  },
  machiavelli: {
    c: ["#2f4a3e", "#223a30", "#162a22"],
    tex: "weave",
    rim: ["#14231c", 10],
    marks: [
      ["spade", 4, 5, 70, -14, 0.055],
      ["heart", 96, 95, 70, 14, 0.055],
    ],
  },
  shutthebox: {
    c: ["#2a4a3a", "#1d3529", "#14261d"],
    tex: "grain",
    rim: ["#2a1a0e", 9],
    ink: "#ffe2bf",
    a: 0.07,
    marks: [
      ["pips5", 4, 5, 84, -14],
      ["pips3", 96, 95, 84, 12],
    ],
  },
  morris: {
    c: ["#3a3222", "#2a2419", "#1d1912"],
    tex: "grain",
    rim: ["#1a130b", 9],
    ink: "#ffe2bf",
    a: 0.06,
    marks: [
      ["rings", 4, 4, 150, 0],
      ["rings", 96, 96, 150, 0, 0.045],
    ],
  },  truco: {
    c: ["#1f4a3c", "#16362c", "#0f261f"],
    tex: "weave",
    rim: ["#24170e", 10],
    marks: [
      // a coin of the oros suit in two far corners
      ["rings", 4, 5, 110, 0, 0.05],
      ["rings", 96, 95, 110, 0, 0.05],
    ],
  },

  cribbage: {
    c: ["#4a3626", "#33251a", "#241a12"],
    tex: "grain",
    rim: ["#1a120d", 8],
    ink: "#ffe2bf",
    a: 0.07,
    marks: [
      ["pegs", 4, 2, 200, 0],
      ["pegs", 96, 98, 200, 0],
    ],
  },
  drawtogether: {
    c: ["#2a2f52", "#1d2340", "#141a30"],
    blobs: [
      [20, -10, 320, "rgba(255, 184, 201, 0.10)"],
      [86, 0, 300, "rgba(31, 209, 193, 0.08)"],
    ],
    marks: [
      ["brushes", 3, 96, 120, -8],
      ["brushes", 97, 4, 100, 172],
    ],
  },
  hopsketch: {
    // the Comic Strip frame's halftone paper (22 Nov 2026)
    c: ["#fff8e7", "#fbefd2", "#f5e4bd"],
    blobs: [[80, -10, 320, "rgba(255, 210, 63, 0.18)"]],
    marks: [],
  },
  bingo: {
    c: ["#2a2350", "#1b1838", "#120f26"],
    blobs: [[50, -8, 360, "rgba(255, 107, 44, 0.12)"], [92, 98, 260, "rgba(200, 245, 59, 0.06)"]],
    marks: [
      ["bingoball", 4, 6, 100, -10],
      ["bingoball", 96, 94, 90, 20],
    ],
  },
  /* Christmas Solitaire / Christmas Mahjong pages: pine felt and a deep red cloth, snow in the corners */
  "solitaire-christmas": {
    c: ["#1d5a3f", "#133f2d", "#0b291e"],
    tex: "weave",
    rim: ["#3a1a12", 10],
    blobs: [[50, -8, 360, "rgba(255, 211, 107, 0.12)"], [92, 100, 260, "rgba(233, 75, 75, 0.1)"]],
    a: 0.08,
    marks: [
      ["snow", 4, 6, 90, -10],
      ["snow", 96, 6, 70, 14],
      ["snow", 4, 94, 70, 10],
      ["snow", 96, 94, 100, -14],
    ],
  },
  "mahjong-christmas": {
    c: ["#5c1622", "#3f0f18", "#290a10"],
    blobs: [[50, -8, 380, "rgba(255, 211, 107, 0.14)"], [10, 100, 260, "rgba(46, 154, 99, 0.12)"]],
    a: 0.08,
    marks: [
      ["snow", 4, 6, 90, -10],
      ["snow", 96, 94, 110, 20],
    ],
  },
  /* Christmas Crossword: a dark pine night with a warm glow, a grid in one corner and snow in the other */
  "crossword-christmas": {
    c: ["#173a30", "#112b25", "#0b1f1b"],
    blobs: [[50, -8, 360, "rgba(255, 211, 107, 0.12)"], [92, 100, 260, "rgba(233, 75, 75, 0.1)"]],
    a: 0.08,
    marks: [
      ["xword", 3, 4, 110, -8],
      ["snow", 96, 94, 110, 20],
    ],
  },
  /* Valentine's pages (Love Letter crossword, Sweetheart Search): a deep rose evening, a grid and a heart in the corners */
  "crossword-valentine": {
    c: ["#4a1730", "#3a1228", "#2a0d1e"],
    blobs: [[50, -8, 360, "rgba(255, 143, 177, 0.14)"], [92, 100, 260, "rgba(255, 211, 107, 0.07)"]],
    a: 0.08,
    marks: [
      ["xword", 3, 4, 110, -8],
      ["heart", 96, 94, 100, 14],
    ],
  },
  "wordsearch-valentine": {
    c: ["#4a1730", "#3a1228", "#2a0d1e"],
    blobs: [[50, -8, 360, "rgba(255, 143, 177, 0.14)"]],
    a: 0.08,
    marks: [
      ["heart", 4, 6, 80, -12],
      ["heart", 96, 94, 100, 14],
    ],
  },
  xmasquiz: {
    c: ["#16352d", "#11282a", "#0c1f24"],
    blobs: [[50, -8, 360, "rgba(233, 75, 75, 0.12)"], [90, 100, 280, "rgba(255, 211, 107, 0.07)"]],
    marks: [
      ["snow", 4, 6, 90, -10],
      ["snow", 96, 94, 110, 20],
    ],
  },
  fortune: {
    c: ["#4a2e22", "#3a241a", "#2a1912"],
    blobs: [[40, 0, 340, "rgba(255, 200, 150, 0.12)"]],
    marks: [
      ["heart", 3, 4, 100, -10],
      ["heart", 97, 96, 100, 20],
    ],
  },
  coupleshow: {
    c: ["#2a0f3a", "#1a0a26", "#0f0618"],
    blobs: [[50, -8, 360, "rgba(255, 207, 90, 0.16)"]],
    marks: [
      ["spark", 3, 4, 100, -10],
      ["spark", 97, 96, 100, 20],
    ],
  },
  mash: {
    c: ["#1c2536", "#161e2d", "#121a28"],
    blobs: [[30, 10, 340, "rgba(255, 242, 122, 0.06)"]],
    marks: [
      ["question", 3, 4, 100, -10],
      ["question", 97, 96, 100, 20],
    ],
  },
  // Escape room for two: the clockmaker's bottle-green study, a lamp's warm pool, faint clock rings at the edges
  escaperoom: {
    c: ["#08100c", "#0e1a14", "#16261d"],
    blobs: [[50, -6, 360, "rgba(232, 190, 110, 0.12)"]],
    marks: [
      ["rings", 3, 4, 110, 0, 0.5],
      ["rings", 97, 96, 110, 0, 0.5],
    ],
  },
  twotruths: {
    c: ["#151827", "#1d2236", "#2a2f4a"],
    blobs: [[50, -6, 360, "rgba(255, 181, 71, 0.12)"]],
    marks: [
      ["question", 3, 4, 100, -10],
      ["question", 97, 96, 100, 20],
    ],
  },
  minddial: {
    c: ["#1b2240", "#2a1f3f", "#3d2440"],
    blobs: [[50, 108, 380, "rgba(255, 154, 92, 0.16)"]],
    marks: [
      ["spark", 3, 4, 100, -10],
      ["spark", 97, 96, 100, 20],
    ],
  },
  threelegged: {
    c: ["#8fd0f5", "#aee0f8", "#cfeefc"],
    blobs: [[84, 14, 300, "rgba(255, 255, 255, 0.35)"], [10, 96, 260, "rgba(98, 187, 82, 0.18)"]],
    marks: [],
  },
  goosquad: {
    c: ["#fdf7ee", "#f6eee2", "#efe4d4"],
    blobs: [[84, 14, 300, "rgba(239, 90, 160, 0.16)"], [10, 96, 260, "rgba(34, 179, 204, 0.14)"]],
    marks: [],
  },
  dominorush: {
    c: ["#f1ece1", "#ebe4d6", "#e2dacb"],
    blobs: [[84, 12, 300, "rgba(242, 183, 5, 0.18)"], [12, 92, 260, "rgba(214, 40, 40, 0.1)"]],
    marks: [],
  },
  shadowtag: {
    c: ["#5b616c", "#4f555f", "#454a54"],
    blobs: [[84, 12, 300, "rgba(255, 224, 102, 0.16)"], [12, 92, 260, "rgba(20, 22, 34, 0.25)"]],
    marks: [],
  },
  fireflychoir: {
    c: ["#070a1c", "#0e1433", "#1a1844"],
    blobs: [[86, 8, 320, "rgba(207, 216, 255, 0.14)"], [12, 90, 260, "rgba(255, 217, 138, 0.08)"]],
    marks: [],
  },
  kitefight: {
    c: ["#fbd9a6", "#f6c094", "#efa489"],
    blobs: [[12, 10, 320, "rgba(255, 244, 214, 0.5)"], [88, 92, 280, "rgba(226, 150, 170, 0.18)"]],
    marks: [],
  },
  huddleup: {
    c: ["#ffe2b8", "#ffb08a", "#ff9a84"],
    blobs: [[82, 16, 300, "rgba(255, 246, 216, 0.35)"], [12, 92, 260, "rgba(226, 84, 58, 0.12)"]],
    marks: [],
  },
  cindercove: {
    c: ["#111632", "#28315e", "#3b3566"],
    blobs: [[84, 14, 300, "rgba(246, 231, 196, 0.12)"], [10, 96, 260, "rgba(255, 138, 61, 0.12)"]],
    marks: [],
  },
  heartstring: {
    c: ["#1a1440", "#2c1d55", "#4a2a5e"],
    blobs: [[82, 10, 300, "rgba(255, 231, 191, 0.14)"]],
    marks: [
      ["heart", 3, 4, 100, -10],
      ["heart", 97, 96, 100, 170],
    ],
  },
  // Street Football: a warehouse at golden hour, brick red and ink navy with warm window light
  streetfootball: {
    c: ["#0b1620", "#2a1712", "#0f1c28"],
    blobs: [[50, 10, 360, "rgba(255, 184, 120, 0.12)"]],
    marks: [
      ["football", 4, 92, 100, -8],
      ["football", 96, 10, 70, 30],
    ],
  },
  // Football Grid: a sunny pitch, mown stripes, chalk lines
  footballgrid: {
    c: ["#123f24", "#1f6b3a", "#0f3520"],
    blobs: [[50, 8, 360, "rgba(255, 216, 74, 0.10)"]],
    marks: [
      ["football", 4, 92, 100, -8],
      ["football", 96, 10, 70, 30],
    ],
  },
  // Guess the Footballer: a navy desk under a lamp
  goalkeeper: {
    c: ["#0a1216", "#122028", "#0a1216"],
    blobs: [[50, 6, 380, "rgba(255, 138, 42, 0.08)"]],
    marks: [
      ["football", 4, 92, 100, -8],
      ["football", 96, 10, 70, 30],
    ],
  },
  guessfootballer: {
    c: ["#0f1a2e", "#14213a", "#0b1424"],
    blobs: [[50, 8, 360, "rgba(243, 236, 220, 0.08)"]],
    marks: [
      ["football", 4, 92, 100, -8],
      ["football", 96, 10, 70, 30],
    ],
  },
  // Football Bingo: a night stadium under floodlights
  footballbingo: {
    c: ["#080f26", "#0d1838", "#060b1d"],
    blobs: [[50, 8, 360, "rgba(255, 214, 140, 0.10)"]],
    marks: [
      ["football", 4, 92, 100, -8],
      ["football", 96, 10, 70, 30],
    ],
  },
  // Football Quiz: twilight over the stadium
  footballquiz: {
    c: ["#140b36", "#33175e", "#18223f"],
    blobs: [[50, 8, 360, "rgba(255, 179, 107, 0.12)"]],
    marks: [
      ["football", 4, 92, 100, -8],
      ["football", 96, 10, 70, 30],
    ],
  },
  // General Knowledge Quiz: the encyclopedia's paper on a dark desk, a question mark at the edges
  gkquiz: {
    c: ["#1b1a17", "#2a2823", "#16150f"],
    blobs: [[50, 8, 360, "rgba(244, 241, 234, 0.08)"]],
    marks: [
      ["question", 4, 92, 100, -8],
      ["question", 96, 10, 70, 16],
    ],
  },
  // Penalty Shootout: a floodlit night pitch, amber floodlight glow
  penalty: {
    c: ["#050912", "#0d2a1b", "#070d18"],
    blobs: [[50, 8, 360, "rgba(255, 181, 71, 0.12)"]],
    marks: [
      ["football", 4, 92, 100, -8],
      ["football", 96, 10, 70, 30],
    ],
  },
  pool: {
    c: ["#0b1220", "#12301f", "#0a111c"],
    blobs: [[50, 30, 340, "rgba(226, 180, 100, 0.12)"]],
    marks: [
      ["pool", 4, 92, 110, -8],
      ["pool", 96, 10, 70, 160],
    ],
  },
  seesaw: {
    c: ["#101a44", "#1d3166", "#2f4f8f"],
    blobs: [[18, 8, 300, "rgba(124, 255, 208, 0.12)"]],
    marks: [
      ["seesaw", 4, 92, 110, -6],
      ["snow", 96, 8, 70, 15],
    ],
  },
  duet: {
    c: ["#170b2a", "#241040", "#1a0d33"],
    blobs: [[50, -8, 340, "rgba(255, 111, 163, 0.16)"], [96, 100, 260, "rgba(79, 176, 255, 0.12)"]],
    marks: [
      ["note", 4, 92, 100, -8],
      ["note", 96, 8, 70, 12],
    ],
  },
  lovetester: {
    c: ["#4a0b1e", "#2c0614", "#16030b"],
    blobs: [[50, -8, 360, "rgba(255, 45, 95, 0.18)"]],
    marks: [
      ["heart", 3, 4, 110, -10],
      ["heart", 97, 96, 110, 170],
    ],
  },
  thisorthat: {
    c: ["#1d4d5e", "#143846", "#0e2733"],
    blobs: [[50, -8, 340, "rgba(255, 122, 162, 0.12)"]],
    marks: [
      ["thisor", 3, 4, 110, -10],
      ["thisor", 97, 96, 110, 170],
    ],
  },
  memory: {
    c: ["#283152", "#1b2139", "#141829"],
    blobs: [[50, -10, 360, "rgba(120, 130, 220, 0.12)"]],
    marks: [
      ["memory", 3, 4, 110, -14],
      ["memory", 97, 96, 110, 14],
      ["memory", 98, 4, 80, 22, 0.04],
    ],
  },

  /* --- dice trays: felt, a leather rim with stitching, pips in the corners --- */
  yatzy: {
    c: ["#1f3a52", "#152839", "#0f1d2a"],
    tex: "weave",
    rim: ["#3b2a1f", 10],
    stitch: true,
    marks: [
      ["pips5", 4, 5, 84, -16],
      ["pips3", 96, 95, 84, 14],
    ],
  },
  farkle: {
    c: ["#4a2a26", "#331c19", "#251412"],
    tex: "weave",
    rim: ["#2a1a14", 10],
    stitch: true,
    marks: [
      ["pips3", 96, 5, 84, 16],
      ["pips5", 4, 95, 84, -12],
    ],
  },

  /* --- tiles --- */
  /* Porcelain & Peony: a pale tea-house wall in rose and celadon, a peony and a bamboo stem at the edges */
  mahjong: {
    c: ["#f7eee8", "#efe2db", "#e3d3cb"],
    ink: "#2f4f8f",
    a: 0.09,
    tex: "grain",
    blobs: [
      [50, -8, 360, "rgba(255, 255, 255, 0.6)"],
      [8, 96, 260, "rgba(232, 149, 173, 0.18)"],
      [96, 10, 220, "rgba(156, 198, 160, 0.16)"],
    ],
    marks: [
      ["peony", 2, 94, 150, 12, 0.11],
      ["bamboo", 100, 10, 220, 180, 0.07],
    ],
  },
  dominoes: {
    c: ["#273443", "#1a232d", "#131a22"],
    blobs: [[50, -8, 320, "rgba(255, 236, 200, 0.05)"]],
    marks: [
      ["domino", 4, 6, 100, 62],
      ["domino", 96, 94, 100, -58],
    ],
  },
  okey: {
    c: ["#1b4250", "#122d37", "#0d2129"],
    tex: "weave",
    rim: ["#2a1d15", 10],
    marks: [
      ["rack", 3, 98, 140, 0],
      ["rack", 97, 98, 140, 0, 0.045],
    ],
  },
  backgammon: {
    c: ["#3a2622", "#281a17", "#1c1210"],
    tex: "weave",
    rim: ["#17100b", 10],
    ink: "#ffe2bf",
    marks: [
      ["points", 3, 0, 150, 180],
      ["points", 97, 100, 150, 0],
    ],
  },

  /* --- board games: the evening lake, each in its own light --- */
  chess: {
    c: ["#1b4152", "#10262f", "#0c1e26"],
    marks: [
      ["rings", 0, 4, 220, 0],
      ["rings", 100, 96, 240, 0],
      ["rings", 96, 3, 110, 0, 0.04],
    ],
  },
  checkers: {
    c: ["#3b2a5c", "#2a1c45", "#1b1230"],
    blobs: [[50, -8, 340, "rgba(180, 140, 255, 0.12)"]],
    marks: [
      ["discs", 3, 4, 110, 0],
      ["discs", 97, 96, 110, 180],
    ],
  },
  reversi: {
    c: ["#1a4636", "#112f24", "#0c231a"],
    marks: [
      ["discs", 3, 4, 110, 0],
      ["discs", 97, 96, 110, 180],
    ],
  },
  // Tower Defense: sea blue, faint gold hex rings at the edges
  towerdefense: {
    c: ["#3f8fb5", "#2f7fb0", "#24689a"],
    ink: "#f2c14e",
    a: 0.07,
    marks: [
      ["rings", 4, 8, 120, 0],
      ["rings", 96, 92, 110, 0, 0.05],
    ],
  },
  // Dirt Flip: navy dusk, faint lime arcs at the edges
  dirtflip: {
    c: ["#1f3d73", "#172e58", "#13213d"],
    ink: "#b6f23a",
    a: 0.07,
    marks: [
      ["rings", 4, 8, 120, 0],
      ["rings", 96, 92, 110, 0, 0.05],
    ],
  },
  // Goose Road: a summer sky over the sea, faint white rings
  goose: {
    c: ["#8fc3ec", "#a9d2ee", "#bfe0ea"],
    ink: "#ffffff",
    a: 0.08,
    marks: [
      ["rings", 4, 8, 120, 0],
      ["rings", 96, 92, 110, 0, 0.05],
    ],
  },
  // Isolation: warm Iznik glaze, faint cobalt rings in two corners
  isolation: {
    c: ["#f1e5c9", "#e5d2ad", "#d9c39a"],
    ink: "#1c3a8c",
    a: 0.06,
    marks: [
      ["rings", 4, 6, 130, 0],
      ["rings", 96, 94, 120, 0, 0.05],
    ],
  },
  // Karuta: woven tatami, faint plum rings in two corners
  karuta: {
    c: ["#d3c28d", "#c9b680", "#bda872"],
    tex: "weave",
    ink: "#3a2b52",
    a: 0.06,
    marks: [
      ["rings", 6, 10, 130, 0],
      ["rings", 94, 92, 110, 0, 0.05],
    ],
  },
  // Daifugō: a dark izakaya over a wooden counter, faint pink rings
  daifugo: {
    c: ["#2a1433", "#170b14", "#1c0e07"],
    tex: "grain",
    ink: "#ff5c8a",
    a: 0.05,
    marks: [
      ["rings", 6, 10, 130, 0],
      ["rings", 94, 92, 110, 0, 0.04],
    ],
  },
  // French Tarot: a brasserie at night, deep lacquer green with faint gold rings
  tarot: {
    c: ["#14261f", "#0c1914", "#2c180e"],
    tex: "grain",
    ink: "#c8a25a",
    a: 0.05,
    marks: [
      ["rings", 6, 10, 130, 0],
      ["rings", 94, 92, 110, 0, 0.04],
    ],
  },
  // Koi-Koi: black lacquer with a warm red glow, faint gold rings in two corners
  koikoi: {
    c: ["#2a1512", "#170b09", "#0b0605"],
    tex: "grain",
    ink: "#e3bb63",
    a: 0.05,
    marks: [
      ["rings", 6, 10, 140, 0],
      ["rings", 94, 92, 120, 0, 0.04],
    ],
  },
  // Gomoku: sumi ink stone room, five stones on a slant in two corners
  gomoku: {
    c: ["#2d2823", "#211d1a", "#161311"],
    tex: "grain",
    ink: "#f2e4cb",
    a: 0.055,
    marks: [
      ["holes", 6, 12, 150, -45],
      ["holes", 94, 90, 150, -45, 0.04],
    ],
  },
  connect4: {
    c: ["#1d3260", "#142344", "#0e1830"],
    marks: [
      ["holes", 0, 50, 300, 0, 0.05],
      ["holes", 100, 50, 300, 0, 0.05],
    ],
  },
  tictactoe: {
    c: ["#5a3440", "#40232e", "#2d1820"],
    blobs: [[50, -8, 340, "rgba(255, 190, 160, 0.12)"]],
    marks: [
      ["xo", 3, 4, 110, -8],
      ["xo", 97, 96, 110, 172],
    ],
  },
  dotsandboxes: {
    c: ["#22344a", "#172433", "#111b26"],
    tex: "dots",
    marks: [
      ["box", 3, 4, 100, 0],
      ["box", 97, 96, 100, 90],
    ],
  },
  ludo: {
    c: ["#2a3050", "#1c2038", "#151829"],
    blobs: [
      [0, 0, 170, "rgba(229, 90, 90, 0.1)"],
      [100, 0, 170, "rgba(90, 190, 120, 0.085)"],
      [100, 100, 170, "rgba(240, 200, 90, 0.085)"],
      [0, 100, 170, "rgba(90, 145, 235, 0.1)"],
    ],
    marks: [
      ["yard", 0, 0, 170, 0],
      ["yard", 100, 0, 170, 90],
      ["yard", 100, 100, 170, 180],
      ["yard", 0, 100, 170, 270],
    ],
  },
  chinesecheckers: {
    c: ["#232a50", "#181d38", "#11152a"],
    marks: [
      ["star6", 3, 4, 110, 0],
      ["star6", 97, 96, 110, 30],
      ["stars", 100, 0, 180, 0, 0.08],
      ["stars", 0, 100, 180, 90, 0.08],
    ],
  },
  mancala: {
    c: ["#3d2e26", "#2a201a", "#1e1713"],
    tex: "grain",
    ink: "#ffe2bf",
    marks: [
      ["bowl", 3, 4, 120, -8],
      ["bowl", 97, 96, 120, 8],
    ],
  },
  battleship: {
    c: ["#14304a", "#0c2033", "#08172a"],
    tex: "grid",
    marks: [
      ["sonar", 0, 100, 300, 0, 0.06],
      ["sonar", 100, 0, 220, 180, 0.05],
    ],
  },

  /* --- puzzles --- */
  // Star Battle: a moonlit chapel, stars in two corners
  starbattle: {
    c: ["#1c2440", "#11152a", "#0b0d14"],
    ink: "#dfe8ff",
    a: 0.06,
    marks: [
      ["stars", 6, 10, 130, -8],
      ["star8", 94, 90, 110, 12, 0.045],
    ],
  },
  // Word Hive: honey at night, honeycomb in the corners
  wordhive: {
    c: ["#241d14", "#1b1712", "#141210"],
    ink: "#f2a900",
    a: 0.07,
    marks: [
      ["hexes", 5, 12, 130, 0],
      ["hexes", 95, 88, 120, 30, 0.05],
    ],
  },
  // Tangram: kraft paper with paper pieces
  tangram: {
    c: ["#e9d9bd", "#dcc8a5", "#cdb68f"],
    tex: "grain",
    ink: "#6f5b43",
    a: 0.09,
    marks: [
      ["tans", 6, 88, 120, -10],
      ["tans", 94, 12, 100, 170, 0.07],
    ],
  },
  // Typing Practice: a mint study desk, faint ruled-paper lines at two corners
  typing: {
    c: ["#e8efe9", "#dce7df", "#d5e2d9"],
    ink: "#2a8a5f",
    a: 0.06,
    marks: [
      ["rings", 4, 90, 110, 0],
      ["rings", 96, 10, 90, 0, 0.05],
    ],
  },
  // Reaction Time: a dark lab panel, a signal ring at two corners
  reaction: {
    c: ["#161b24", "#10141b", "#0b0e13"],
    ink: "#22d27a",
    a: 0.07,
    marks: [
      ["rings", 6, 86, 120, 0],
      ["rings", 94, 12, 90, 0, 0.05],
    ],
  },
  // Stop!: a plum game-show stage, faint spotlight rings at two corners
  stop: {
    c: ["#3a1858", "#1d0f2e", "#14091f"],
    ink: "#ffc93c",
    a: 0.06,
    marks: [
      ["rings", 6, 86, 120, 0],
      ["rings", 94, 12, 90, 0, 0.05],
    ],
  },
  // Color by Number: warm studio paper, faint rings of paint at two corners
  colorbynumber: {
    c: ["#f6f1e6", "#efe7d6", "#e7dcc6"],
    ink: "#c9a27a",
    a: 0.07,
    marks: [
      ["rings", 6, 88, 110, 0],
      ["rings", 94, 10, 80, 0, 0.05],
    ],
  },
  // Arrow Words: a sun-bleached beach towel, faint sea-blue arrows at two corners
  arrowwords: {
    c: ["#f6ecd6", "#f1e3c6", "#e9d7b3"],
    ink: "#1d5f86",
    a: 0.07,
    // plain paper: the faint rings read as smudges on the board (25 Nov 2026)
    marks: [],
  },
  // Endless Lingle: the contributor's near-black table, no motif (the board is busy enough)
  lingle: {
    c: ["#1b1b1a", "#141413", "#0e0e0d"],
    ink: "#d6a73a",
    a: 0.04,
    marks: [],
  },
  // Color Lines: midnight velvet, faint brass rings at two corners
  colorlines: {
    c: ["#262c66", "#161a40", "#0e1130"],
    ink: "#e8c06a",
    a: 0.06,
    marks: [
      ["rings", 6, 86, 110, 0],
      ["rings", 94, 12, 80, 0, 0.05],
    ],
  },
  // Word Tiles: riso paper, faint blue rings at two corners
  wordtiles: {
    c: ["#f7f3ea", "#efe8d8", "#e6dcc6"],
    tex: "weave",
    ink: "#0078bf",
    a: 0.06,
    // plain paper: the faint rings read as smudges on the board (25 Nov 2026)
    marks: [],
  },
  // Word Chain: hanji paper, faint rings of ink at two corners
  wordchain: {
    c: ["#f8efdc", "#ead9b6", "#dcc69b"],
    tex: "weave",
    ink: "#b3261e",
    a: 0.07,
    marks: [
      ["rings", 6, 86, 120, 0],
      ["rings", 94, 12, 90, 0, 0.05],
    ],
  },
  // Shogi: washi paper, faint ink rings at two corners
  shogi: {
    c: ["#f3ecdd", "#efe6d4", "#e6dac2"],
    ink: "#8a5a28",
    a: 0.06,
    marks: [
      ["rings", 6, 86, 120, 0],
      ["rings", 94, 12, 90, 0, 0.05],
    ],
  },
  // Go: hanji paper in pale celadon, faint rings at two corners
  go: {
    c: ["#f2f5ef", "#eef1ea", "#e2e9e1"],
    ink: "#3f8f73",
    a: 0.06,
    marks: [
      ["rings", 6, 86, 120, 0],
      ["rings", 94, 12, 90, 0, 0.05],
    ],
  },
  // Janggi: a dark study desk, faint rings at two corners
  janggi: {
    c: ["#3a2a1c", "#2a1d13", "#1d140d"],
    ink: "#e5b96f",
    a: 0.06,
    marks: [
      ["rings", 6, 86, 120, 0],
      ["rings", 94, 12, 90, 0, 0.05],
    ],
  },
  // Yut Nori: the straw mat, faint rings at two corners
  yutnori: {
    c: ["#d4b06a", "#c49e57", "#b08a46"],
    tex: "weave",
    ink: "#b3261e",
    a: 0.07,
    marks: [
      ["rings", 6, 86, 120, 0],
      ["rings", 94, 12, 90, 0, 0.05],
    ],
  },
  // The Hardest Game: the night arena (navy steel, a faint cyan glow at two corners)
  hardest: {
    c: ["#0d1a30", "#091326", "#060c19"],
    ink: "#4fd1ff",
    a: 0.06,
    marks: [
      ["rings", 6, 86, 120, 0],
      ["rings", 94, 12, 90, 0, 0.05],
    ],
  },
  // Rift Patrol: the dusk street (shows only while the 3D loads)
  riftpatrol: {
    c: ["#2a1d4a", "#211741", "#1a1230"],
    ink: "#b46bff",
    a: 0.05,
    marks: [],
  },
  // Armory Range: the range's dark concrete behind the canvas (shows only while the frame loads)
  armory: {
    c: ["#1b1d21", "#16171a", "#111214"],
    ink: "#d9762b",
    a: 0.04,
    marks: [],
  },
  // Scribble Scuffle: plain paper behind the pencil game (shows only while the frame loads)
  scribble: {
    c: ["#f6f1e4", "#f2ecdd", "#eee7d6"],
    ink: "#1f1a17",
    a: 0.04,
    marks: [],
  },
  // Puddle to Sea: a meadow green behind the valley (the game fills its box; this shows only while it loads)
  puddle: {
    c: ["#7da35a", "#6a9150", "#587d44"],
    ink: "#bff3ff",
    a: 0.06,
    marks: [
      ["rings", 6, 86, 120, 0],
      ["rings", 94, 12, 90, 0, 0.05],
    ],
  },
  // Starseed: deep space behind the system (the game fills its box; this shows only while it loads)
  starseed: {
    c: ["#070b18", "#04060f", "#020309"],
    ink: "#ffd58a",
    a: 0.05,
    marks: [
      ["rings", 6, 86, 120, 0],
      ["rings", 94, 12, 90, 0, 0.05],
    ],
  },
  // Candy Counter: the shop's warm brown wall (the game fills its box; this shows only while it loads)
  candycounter: {
    c: ["#3a2119", "#2a1712", "#1f110d"],
    ink: "#ffd98a",
    a: 0.05,
    marks: [
      ["rings", 6, 86, 120, 0],
      ["rings", 94, 12, 90, 0, 0.05],
    ],
  },
  // Lantern Night: blue hour over the canal town, two faint lantern glows (the game fills its box; this shows only while it loads)
  lanternnight: {
    c: ["#1a2140", "#11162e", "#0a0d1e"],
    ink: "#ffb54a",
    a: 0.06,
    marks: [
      ["rings", 6, 86, 120, 0],
      ["rings", 94, 12, 90, 0, 0.05],
    ],
  },
  // Maze: a night garden, faint rings of lantern light at two corners
  maze: {
    c: ["#14281e", "#0f1f17", "#0a1611"],
    ink: "#e9c46a",
    a: 0.07,
    marks: [
      ["rings", 6, 86, 120, 0],
      ["rings", 94, 12, 90, 0, 0.05],
    ],
  },
  // Spot the Difference: each look's paper (Funny Pages newsprint, Watercolour paper, Clay's peach table), a magnifying glass
  spotdiff: {
    c: ["#f7f1e1", "#efe6cf", "#e6dabd"],
    tex: "weave",
    ink: "#1d1a16",
    a: 0.07,
    marks: [
      ["magnify", 6, 88, 120, -14],
      ["magnify", 94, 10, 90, 20, 0.05],
    ],
  },
  spotdiffWash: {
    c: ["#f8f2e6", "#efe4d0", "#e4d4b8"],
    tex: "weave",
    ink: "#7d5a40",
    a: 0.08,
    marks: [
      ["magnify", 6, 88, 120, -14],
      ["magnify", 94, 10, 90, 20, 0.05],
    ],
  },
  spotdiffClay: {
    c: ["#ffeedd", "#ffe0c8", "#f7cdb0"],
    ink: "#b06a4a",
    a: 0.08,
    marks: [
      ["magnify", 6, 88, 120, -14],
      ["magnify", 94, 10, 90, 20, 0.05],
    ],
  },
  // Hidden Objects: each look's ground (the sticker book's cream, the curio shop's lamplit walnut, pencil paper), a magnifying glass
  hidden: {
    c: ["#fdf3d8", "#f6e7bf", "#efdcae"],
    tex: "weave",
    ink: "#1d1a16",
    a: 0.07,
    marks: [
      ["magnify", 6, 88, 120, -14],
      ["magnify", 94, 10, 90, 20, 0.05],
    ],
  },
  hiddenCurio: {
    c: ["#4a2f1b", "#2b1b10", "#1c110a"],
    ink: "#c9a46a",
    a: 0.08,
    marks: [
      ["magnify", 6, 88, 120, -14],
      ["magnify", 94, 10, 90, 20, 0.05],
    ],
  },
  hiddenPencil: {
    c: ["#f8f3e6", "#f4eedf", "#ece4cf"],
    tex: "weave",
    ink: "#47423c",
    a: 0.07,
    marks: [
      ["magnify", 6, 88, 120, -14],
      ["magnify", 94, 10, 90, 20, 0.05],
    ],
  },
  // Apple Game: orchard linen, an apple at two corners
  applegame: {
    c: ["#f6ead2", "#eedcba", "#e3cb9f"],
    tex: "weave",
    ink: "#c4262e",
    a: 0.09,
    marks: [
      ["fruit", 6, 86, 120, -12],
      ["fruit", 94, 12, 90, 14, 0.07],
    ],
  },
  // Fruit Merge: a picnic cloth
  fruitmerge: {
    c: ["#fff3e0", "#fbe6c8", "#f3d6ad"],
    tex: "weave",
    ink: "#d6423a",
    a: 0.09,
    marks: [
      ["fruit", 6, 86, 120, -12],
      ["fruit", 94, 12, 90, 14, 0.07],
    ],
  },
  sudoku: {
    c: ["#243849", "#182733", "#121d27"],
    marks: [
      ["grid3", 3, 4, 110, -8],
      ["grid3", 97, 96, 110, 8],
    ],
  },
  nonograms: {
    c: ["#2c3340", "#1e232d", "#161a22"],
    tex: "grid",
    marks: [
      ["pixels", 3, 96, 110, 0],
      ["pixels", 97, 4, 90, 0, 0.045],
    ],
  },
  minesweeper: {
    c: ["#14404f", "#0e2f3b", "#0a222c"],
    marks: [
      ["reeds", 0, 100, 200, 0],
      ["reeds", 100, 100, 170, 0, 0.045],
      ["rings", 98, 4, 170, 0, 0.045],
    ],
  },
  /* Terrazzo: a slate room under a warm desk lamp, two faint stacks of stones at the edges */
  "2048": {
    c: ["#34404f", "#252d38", "#181d25"],
    ink: "#f2ece2",
    a: 0.05,
    blobs: [[30, 96, 420, "rgba(224, 164, 88, 0.14)"], [50, -8, 340, "rgba(255, 236, 205, 0.06)"]],
    marks: [
      ["stack", 3, 4, 110, -6],
      ["stack", 97, 96, 110, 6],
    ],
  },
  blockpuzzle: {
    c: ["#3a2d4a", "#1a1422", "#0d0a12"],
    blobs: [[50, -8, 360, "rgba(224, 184, 100, 0.08)"]],
    marks: [
      ["tetro", 3, 4, 120, 0],
      ["tetro", 97, 96, 120, 90],
    ],
  },
  jigsaw: {
    c: ["#2b3346", "#1d2331", "#151a25"],
    blobs: [[50, -8, 340, "rgba(255, 220, 160, 0.07)"]],
    marks: [
      ["piece", 3, 4, 110, -14],
      ["piece", 97, 96, 110, 18],
      ["piece", 98, 4, 70, 40, 0.04],
    ],
  },
  /* Jigsaw · The Gallery: a teal gallery wall lit from above, a darker wainscot along the bottom */
  jigsawGallery: {
    c: ["#22423d", "#1b3531", "#152b27"],
    ink: "#ecd08a",
    a: 0.08,
    blobs: [[50, 6, 300, "rgba(255, 226, 170, 0.12)"]],
    strip: ["#122521", 120],
  },
  /* Perfume Atelier: a blush atelier lit from above, a gold arch and soft light at the edges */
  watersort: {
    c: ["#fbf3ef", "#f3e1dc", "#e8cfcb"],
    ink: "#c9a46a",
    a: 0.35,
    blobs: [
      [50, -6, 360, "rgba(255, 255, 255, 0.7)"],
      [8, 90, 240, "rgba(232, 149, 173, 0.16)"],
      [94, 14, 200, "rgba(201, 164, 106, 0.14)"],
    ],
    marks: [["arch", 50, 52, 300, 0]],
  },

  /* Water Sort · Matcha Café: a warm café counter, cup rings in two corners */
  watersortMatcha: {
    c: ["#f7efe3", "#ead9c0", "#d8bf9c"],
    ink: "#8a5a36",
    a: 0.12,
    blobs: [
      [50, -6, 360, "rgba(255, 255, 255, 0.55)"],
      [8, 92, 240, "rgba(141, 181, 128, 0.16)"],
    ],
    marks: [
      ["cupring", 4, 6, 120, -10],
      ["cupring", 96, 94, 110, 20],
    ],
  },
  /* Water Sort · Moonlit Apothecary: a night sky over the shelves, stars at the top and a faint arch */
  watersortMoon: {
    c: ["#4a3a78", "#2a2350", "#17132e"],
    ink: "#e9dcff",
    a: 0.5,
    blobs: [
      [50, -8, 380, "rgba(192, 139, 255, 0.18)"],
      [90, 10, 160, "rgba(255, 240, 200, 0.10)"],
    ],
    marks: [
      ["stars", 0, 0, 260, 0, 0.7],
      ["stars", 100, 0, 220, 90, 0.6],
      ["arch", 50, 52, 300, 0, 0.18],
    ],
  },
  crossword: {
    c: ["#1f2a44", "#151d31", "#0f1524"],
    marks: [
      ["xword", 3, 4, 110, -8],
      ["xword", 97, 96, 110, 8],
    ],
  },
  groups: {
    c: ["#2d2546", "#1f1931", "#161224"],
    marks: [
      ["venn", 3, 4, 120, 0],
      ["venn", 97, 96, 120, 180],
    ],
  },
  wordsearch: {
    c: ["#463b2c", "#342b20", "#272017"],
    tex: "ruled",
    ink: "#fff1d6",
    marks: [
      ["capsule", 3, 4, 140, -18],
      ["capsule", 97, 96, 140, 22],
    ],
  },
  // the game draws its own dusk scene edge to edge (gallows look, 18 Nov 2026): the backdrop only shows round the frame
  hangman: {
    c: ["#262a5a", "#1b2147", "#121633"],
    ink: "#f4e9d0",
    a: 0.05,
    blobs: [
      [80, 16, 140, "rgba(255, 241, 200, 0.05)", 0.3],
      [14, 70, 170, "rgba(255, 201, 102, 0.035)", 0.32],
    ],
    marks: [],
  },
  scramble: {
    c: ["#2c4038", "#1e2d27", "#16221d"],
    ink: "#fff1d6",
    marks: [
      ["tiles", 3, 4, 120, -10],
      ["tiles", 97, 96, 120, 10],
    ],
  },
  flags: {
    c: ["#1d3b52", "#132a3b", "#0c1c28"],
    marks: [
      ["row5", 3, 4, 150, -6],
      ["row5", 97, 96, 150, 6],
    ],
  },
  mapquiz: {
    c: ["#16405a", "#0f2d40", "#0a1f2c"],
    marks: [
      ["compass", 4, 6, 130, -8],
      ["compass", 96, 94, 130, 8],
    ],
  },
  wordquad: {
    c: ["#26303e", "#1a212c", "#121820"],
    marks: [
      ["row5", 3, 4, 150, -6],
      ["row5", 97, 96, 150, 6],
    ],
  },
  /* Letterpress Café: warm cream paper lit from above, two coffee rings at the edges */
  wordguess: {
    c: ["#fbf6ee", "#f3eadb", "#eadcc6"],
    ink: "#8a5a2b",
    a: 0.13,
    tex: "grain",
    blobs: [[50, -8, 360, "rgba(255, 255, 255, 0.55)"]],
    marks: [
      ["cupring", 100, 12, 170, 20],
      ["cupring", 0, 96, 120, -40, 0.09],
    ],
  },
  rivercrossing: {
    c: ["#1b4a52", "#12333c", "#0d252c"],
    blobs: [
      [14, 10, 300, "rgba(63, 143, 132, 0.4)"],
      [88, 26, 260, "rgba(40, 99, 120, 0.5)"],
      [92, 8, 40, "rgba(255, 244, 199, 0.16)"],
      [8, 78, 44, "rgba(120, 200, 110, 0.14)"],
    ],
    marks: [
      ["reeds", 2, 78, 170, 0, 0.07],
      ["reeds", 98, 84, 150, 0, 0.07],
    ],
  },
  wordladder: {
    c: ["#1d3d4a", "#132a33", "#0e1f26"],
    marks: [
      ["ladder", 0, 20, 220, 0, 0.05],
      ["ladder", 100, 80, 220, 0, 0.05],
    ],
  },

  /* --- arcade --- */
  snake: {
    c: ["#c3cfb3", "#bac7aa", "#b5c2a4"],
    marks: [
      ["curve", 0, 3, 200, 0],
      ["curve", 100, 97, 200, 180],
    ],
  },
  bubbleshooter: {
    c: ["#1d2550", "#141a3a", "#0d1228"],
    marks: [
      ["bubbles", 3, 98, 140, 0],
      ["bubbles", 97, 2, 120, 180, 0.045],
    ],
  },
  brickbreaker: {
    c: ["#F3E8DB", "#EDE0CF", "#E8D9C6"],
    marks: [
      ["wall", 0, 0, 170, 0],
      ["wall", 100, 100, 170, 0, 0.045],
    ],
  },
  spacerocks: {
    c: ["#141a33", "#0e1226", "#0a0d1c"],
    a: 0.09,
    marks: [
      ["stars", 2, 3, 220, 0],
      ["stars", 98, 97, 220, 90],
      ["stars", 98, 3, 180, 45, 0.07],
      ["stars", 2, 97, 180, 135, 0.07],
      ["planet", 97, 94, 120, -14, 0.06],
    ],
  },
  minigolf: {
    c: ["#1f4a36", "#153325", "#0f261b"],
    tex: "mow",
    marks: [
      ["flag", 3, 96, 120, -6],
      ["flag", 97, 4, 90, 6, 0.045],
    ],
  },
  // Air Hockey "Midnight Arena" frame (Shoaib picked B, 22 Nov 2026): the dark arena, aqua on your side, pink on Hops'
  airhockey: {
    c: ["#0f2230", "#0b1820", "#08121a"],
    blobs: [[8, 50, 320, "rgba(127, 231, 214, 0.09)"], [92, 50, 320, "rgba(255, 122, 168, 0.09)"]],
    a: 0.06,
    marks: [],
  },
  pinball: {
    c: ["#1a2140", "#141a33", "#0f1428"],
    blobs: [[50, -8, 300, "rgba(233, 199, 127, 0.07)"]],
    a: 0.08,
    marks: [
      ["stars", 3, 4, 200, 0],
      ["stars", 97, 96, 200, 90],
    ],
  },
  /* New Year's Eve variants (bingo, quiz): a violet-navy night with gold and pink glows, sparks at the edges */
  newyear: {
    c: ["#1d1e52", "#141a3e", "#0d1420"],
    blobs: [[20, -6, 320, "rgba(255, 211, 107, 0.12)"], [86, 104, 300, "rgba(255, 95, 162, 0.1)"]],
    a: 0.08,
    marks: [
      ["spark", 4, 6, 80, -10],
      ["stars", 96, 94, 100, 0],
    ],
  },
  whackamole: {
    c: ["#3a2a5a", "#241c3a", "#1d1a3a"],
    marks: [
      ["mound", 2, 100, 150, 0],
      ["mound", 98, 100, 150, 0, 0.045],
    ],
  },
  dinorun: {
    c: ["#4a2450", "#2c1630", "#1d1020"],
    a: 0.07,
    marks: [
      ["hills", 0, 100, 240, 0, 0.06],
      ["hills", 100, 100, 200, 0, 0.045],
      ["stars", 50, 0, 260, 0, 0.08],
    ],
  },
  // Ping Pong "Sports Hall": warm maple light behind the room
  pingpong: {
    c: ["#d9a46a", "#c78c50", "#a9713c"],
    blobs: [
      [50, -6, 260, "rgba(255, 240, 210, 0.18)"],
    ],
    marks: [
      ["rally", 3, 96, 140, 0, 0.05],
      ["rally", 97, 4, 120, 180, 0.04],
    ],
  },
  drift: {
    c: ["#151633", "#0c0d22", "#070816"],
    blobs: [
      [15, -6, 240, "rgba(62, 240, 255, 0.07)"],
      [88, -6, 240, "rgba(255, 45, 111, 0.06)"],
    ],
  },
  rooftop: {
    c: ["#1d3a52", "#132a3c", "#0b1c2a"],
    blobs: [
      [16, -6, 240, "rgba(111, 168, 220, 0.09)"],
      [86, -6, 220, "rgba(200, 245, 59, 0.05)"],
    ],
  },
  stickragdoll: {
    c: ["#2b1838", "#1a1026", "#0e0817"],
    blobs: [
      [18, -6, 240, "rgba(255, 150, 80, 0.08)"],
      [86, -6, 220, "rgba(120, 200, 255, 0.06)"],
    ],
  },
  tabletennis: {
    c: ["#2a0e5a", "#16062f", "#0a0320"],
    blobs: [
      [20, -4, 220, "rgba(200, 225, 255, 0.08)"],
      [80, -4, 220, "rgba(200, 225, 255, 0.08)"],
    ],
    marks: [
      ["rally", 3, 96, 140, 0],
      ["rally", 97, 4, 120, 180, 0.045],
    ],
  },

  /* --- fields drawn on a canvas (the board itself, so no motif behind the play) --- */
  "bubbleshooter-field": { c: ["#1f4762", "#183a52", "#122d42"] },
  "minigolf-water": {
    c: ["#2b6f7d", "#215a68", "#1a4a57"],
    marks: [
      ["rings", 4, 6, 200, 0, 0.07],
      ["rings", 96, 94, 220, 0, 0.07],
      ["rings", 96, 6, 120, 0, 0.05],
    ],
  },

  /* --- a plain evening lake for anything else --- */
  lake: {
    c: ["#1b4152", "#10262f", "#0c1e26"],
    marks: [
      ["rings", 0, 4, 200, 0],
      ["rings", 100, 96, 220, 0],
    ],
  },
};

/** Which scene a game gets: its own when it has one, else the one for the scene id it passed, else the lake. */
export const sceneId = (game: string | null | undefined, scene?: string): string => pickScene((k) => !!SCENES[k], game, scene);

export const resolveScene = (game: string | null | undefined, scene?: string): Scene => SCENES[sceneId(game, scene)];

/** Top and bottom colour of every scene, e.g. for the area around the stage in full screen. */
export const SCENE_TINT: Record<string, { from: string; to: string }> = Object.fromEntries(
  Object.entries(SCENES).map(([k, v]) => [k, { from: v.c[0], to: v.c[2] }]),
);

/* ---------- canvas ---------- */
type Ctx = CanvasRenderingContext2D;

function drawPrims(ctx: Ctx, prims: Prim[], ink: string) {
  for (const p of prims) {
    ctx.save();
    ctx.globalAlpha *= p.o ?? 1;
    if (p.t) {
      ctx.fillStyle = ink;
      ctx.font = `700 ${p.fs ?? 16}px sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(p.t, p.x ?? 50, p.y ?? 50);
    } else if (p.d) {
      const path = new Path2D(p.d);
      if (p.f) {
        ctx.fillStyle = ink;
        ctx.fill(path);
      } else {
        ctx.strokeStyle = ink;
        ctx.lineWidth = p.w ?? 1.4;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        if (p.dash) ctx.setLineDash(p.dash.split(/\s+/).map(Number));
        ctx.stroke(path);
      }
    }
    ctx.restore();
  }
}

/**
 * Paint a scene onto a canvas area of w×h (in the context's current units). `k` scales the motif sizes
 * (1 = desktop px); `marks: false` paints only the colours, for fields the play happens on.
 */
export function paintScene(ctx: Ctx, w: number, h: number, id: string, opt: { k?: number; marks?: boolean } = {}) {
  const sc = resolveScene(id, id);
  const k = opt.k ?? 1;
  ctx.save();
  const base = ctx.createLinearGradient(0, 0, 0, h);
  base.addColorStop(0, sc.c[0]);
  base.addColorStop(0.55, sc.c[1]);
  base.addColorStop(1, sc.c[2]);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);
  // light from above
  const r0 = Math.max(w, h) * 0.75;
  const top = ctx.createRadialGradient(w / 2, -h * 0.08, 0, w / 2, -h * 0.08, r0);
  top.addColorStop(0, "rgba(255, 255, 255, 0.07)");
  top.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = top;
  ctx.fillRect(0, 0, w, h);
  for (const [x, y, r, col, oval = 1] of sc.blobs ?? []) {
    const cx = (x / 100) * w;
    const cy = (y / 100) * h;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, oval);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * k);
    g.addColorStop(0, col);
    g.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(-cx, -cy / oval, w, h / oval);
    ctx.restore();
  }
  if (opt.marks !== false)
    for (const [art, x, y, size, rot = 0, alpha] of sc.marks ?? []) {
      ctx.save();
      ctx.globalAlpha = alpha ?? sc.a ?? 0.06;
      // placed like background-position, then turned about its own centre
      const px = size * k;
      ctx.translate((x / 100) * (w - px) + px / 2, (y / 100) * (h - px) + px / 2);
      ctx.rotate((rot * Math.PI) / 180);
      ctx.scale(px / 100, px / 100);
      ctx.translate(-50, -50);
      drawPrims(ctx, artFor(art), sc.ink ?? "#ffffff");
      ctx.restore();
    }
  ctx.restore();
}

/** A ready canvas of the scene, w×h at the given pixel scale (cache it: it is meant to be drawn every frame). */
export function sceneCanvas(id: string, w: number, h: number, scale = 1, opt: { k?: number; marks?: boolean } = {}) {
  const cv = document.createElement("canvas");
  cv.width = Math.max(1, Math.round(w * scale));
  cv.height = Math.max(1, Math.round(h * scale));
  const ctx = cv.getContext("2d");
  if (ctx) {
    ctx.scale(scale, scale);
    paintScene(ctx, w, h, id, opt);
  }
  return cv;
}
