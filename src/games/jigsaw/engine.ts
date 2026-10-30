/**
 * Jigsaw engine: the picture list, how each mode cuts the picture, and the
 * seeded tab-and-blank shape of every edge. Everything here is plain data and
 * math, so the same seed always gives the same cut (the Daily relies on that).
 */
import { hashSeed, mulberry32 } from "../minesweeper/engine";

export type Difficulty = "easy" | "medium" | "hard";
export type Mode = Difficulty | "daily";

/** A picture to cut: the site's own lake art. Covers are square, scenes are cropped to 4:3. */
export type Picture = { id: string; src: string; aspect: "square" | "wide" };

const COVERS = [
  "2048",
  "battleship",
  "chess",
  "connect4",
  "crossword",
  "freecell",
  "mahjong",
  "minesweeper",
  "snake",
  "solitaire",
  "spider",
  "sudoku",
  "tictactoe",
  "wordsearch",
];
const SCENES = [
  "battleship",
  "chess",
  "connect4",
  "crossword",
  "minesweeper",
  "sudoku",
  "tictactoe",
  "wordsearch",
];

export const pictures: Picture[] = [
  ...COVERS.map((id) => ({
    id: `c-${id}`,
    src: `/covers/${id}.webp`,
    aspect: "square" as const,
  })),
  ...SCENES.map((id) => ({
    id: `s-${id}`,
    src: `/scenes/${id}.webp`,
    aspect: "wide" as const,
  })),
];

export const pictureById = (id: string) =>
  pictures.find((p) => p.id === id) ?? pictures[0];

/** Columns × rows for each mode, per picture shape. Cells stay close to square. */
const GRIDS: Record<Mode, Record<Picture["aspect"], [number, number]>> = {
  easy: { square: [4, 4], wide: [4, 3] },
  medium: { square: [6, 6], wide: [7, 5] },
  hard: { square: [8, 8], wide: [9, 7] },
  daily: { square: [5, 5], wide: [6, 5] },
};

export const gridFor = (mode: Mode, pic: Picture) => GRIDS[mode][pic.aspect];
/** Width / height of the board. */
export const aspectOf = (pic: Picture) => (pic.aspect === "square" ? 1 : 4 / 3);

/** One shared edge between two pieces: which way the tab points and how it's wobbled. */
export type Edge = { dir: 1 | -1; c: number; h: number; w: number };

export type Cut = {
  cols: number;
  rows: number;
  seed: number;
  /** Horizontal edges: h[r][c] is the edge below row r-1 / above row r (r = 1…rows-1). */
  h: Edge[][];
  /** Vertical edges: v[r][c] is the edge left of column c (c = 1…cols-1). */
  v: Edge[][];
};

export function makeCut(cols: number, rows: number, seed: number): Cut {
  const rnd = mulberry32(seed);
  const edge = (): Edge => ({
    dir: rnd() < 0.5 ? 1 : -1,
    c: 0.5 + (rnd() - 0.5) * 0.12,
    h: 0.22 + (rnd() - 0.5) * 0.05,
    w: 0.12 + (rnd() - 0.5) * 0.025,
  });
  const h: Edge[][] = [];
  const v: Edge[][] = [];
  for (let r = 0; r < rows; r++) {
    h.push([]);
    v.push([]);
    for (let c = 0; c < cols; c++) {
      h[r].push(edge());
      v[r].push(edge());
    }
  }
  return { cols, rows, seed, h, v };
}

export const dailySeed = (day: string) => hashSeed(`jigsaw-${day}`);

/** The Daily's picture and cut come from the date, so everybody gets the same puzzle. */
export function dailyPick(day: string) {
  const rnd = mulberry32(dailySeed(day));
  const pic = pictures[Math.floor(rnd() * pictures.length)];
  return { pic, seed: Math.floor(rnd() * 2 ** 31) };
}

type Pt = [number, number];
/** A path as a start point and cubic segments [c1, c2, end]. */
type Seg = [Pt, Pt, Pt];

/**
 * One edge of unit length along u, with the knob bulging toward +v.
 * The neck pinches in, the head swells out: the classic jigsaw tab.
 */
function unitEdge(e: Edge): Seg[] {
  const { c, h, w } = e;
  const n = w * 0.5;
  return [
    [
      [0.25, 0],
      [c - n - 0.06, 0],
      [c - n, 0],
    ],
    [
      [c - n + 0.03, h * 0.3],
      [c - w, h * 0.22],
      [c - w, h * 0.58],
    ],
    [
      [c - w, h * 0.88],
      [c - w * 0.55, h],
      [c, h],
    ],
    [
      [c + w * 0.55, h],
      [c + w, h * 0.88],
      [c + w, h * 0.58],
    ],
    [
      [c + w, h * 0.22],
      [c + n - 0.03, h * 0.3],
      [c + n, 0],
    ],
    [
      [c + n + 0.06, 0],
      [0.75, 0],
      [1, 0],
    ],
  ];
}

/**
 * Builds the outline of piece (col, row) in board pixels with cell size cw × ch,
 * shifted by (ox, oy). Shared edges use the same curve from both sides, so
 * neighbours fit exactly.
 */
export function piecePath(
  cut: Cut,
  col: number,
  row: number,
  cw: number,
  ch: number,
  ox = 0,
  oy = 0,
): Path2D {
  const p = new Path2D();
  const x0 = col * cw + ox;
  const y0 = row * ch + oy;
  const x1 = x0 + cw;
  const y1 = y0 + ch;
  const k = Math.min(cw, ch);
  p.moveTo(x0, y0);
  // map a unit edge from A to B, knob toward the given normal (in pixels)
  const run = (
    a: Pt,
    b: Pt,
    e: Edge | null,
    nx: number,
    ny: number,
    reverse: boolean,
  ) => {
    if (!e) {
      p.lineTo(b[0], b[1]);
      return;
    }
    // the edge is defined from its "left/top" end; walking it backwards flips u
    const segs = unitEdge(e);
    const from = reverse ? b : a;
    const to = reverse ? a : b;
    const map = ([u, v]: Pt): Pt => [
      from[0] + (to[0] - from[0]) * u + nx * v * k * e.dir,
      from[1] + (to[1] - from[1]) * u + ny * v * k * e.dir,
    ];
    if (!reverse) {
      for (const [c1, c2, end] of segs) {
        const A = map(c1);
        const B = map(c2);
        const C = map(end);
        p.bezierCurveTo(A[0], A[1], B[0], B[1], C[0], C[1]);
      }
    } else {
      // walk the same curve end to start: reverse the segment list and swap the control points
      const pts: Pt[] = [[0, 0], ...segs.map((s) => s[2])];
      for (let i = segs.length - 1; i >= 0; i--) {
        const [c1, c2] = segs[i];
        const A = map(c2);
        const B = map(c1);
        const C = map(pts[i]);
        p.bezierCurveTo(A[0], A[1], B[0], B[1], C[0], C[1]);
      }
    }
  };
  // top: the edge between row-1 and row, positive dir bulges down (+y)
  run([x0, y0], [x1, y0], row > 0 ? cut.h[row][col] : null, 0, 1, false);
  // right: the edge between col and col+1, positive dir bulges right (+x)
  run(
    [x1, y0],
    [x1, y1],
    col < cut.cols - 1 ? cut.v[row][col + 1] : null,
    1,
    0,
    false,
  );
  // bottom: walk right to left along the edge below this row
  run(
    [x1, y1],
    [x0, y1],
    row < cut.rows - 1 ? cut.h[row + 1][col] : null,
    0,
    1,
    true,
  );
  // left: walk bottom to top along the edge left of this column
  run([x0, y1], [x0, y0], col > 0 ? cut.v[row][col] : null, 1, 0, true);
  p.closePath();
  return p;
}

/** How far a tab can stick out of its cell, as a share of the smaller cell side. */
export const TAB = 0.3;

export type Side = "top" | "bottom" | "left" | "right";
export function flatSides(cut: Cut, col: number, row: number): Side[] {
  const s: Side[] = [];
  if (row === 0) s.push("top");
  if (row === cut.rows - 1) s.push("bottom");
  if (col === 0) s.push("left");
  if (col === cut.cols - 1) s.push("right");
  return s;
}
export const isEdgePiece = (cut: Cut, col: number, row: number) =>
  flatSides(cut, col, row).length > 0;

/** Names a colour from its average RGB, for Hop's "match colours" tip. */
export type ColourName =
  | "blue"
  | "teal"
  | "green"
  | "yellow"
  | "orange"
  | "pink"
  | "purple"
  | "white"
  | "dark"
  | "brown";
export function colourName(r: number, g: number, b: number): ColourName {
  const max = Math.max(r, g, b) / 255;
  const min = Math.min(r, g, b) / 255;
  const l = (max + min) / 2;
  const d = max - min;
  if (l < 0.2) return "dark";
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  if (s < 0.18) return l > 0.65 ? "white" : "dark";
  const R = r / 255;
  const G = g / 255;
  const B = b / 255;
  let hue = 0;
  if (max === R) hue = ((G - B) / d) % 6;
  else if (max === G) hue = (B - R) / d + 2;
  else hue = (R - G) / d + 4;
  hue = (hue * 60 + 360) % 360;
  if (hue < 18 || hue >= 330) return l > 0.6 ? "pink" : "orange";
  if (hue < 42) return l < 0.4 ? "brown" : "orange";
  if (hue < 68) return "yellow";
  if (hue < 160) return "green";
  if (hue < 195) return "teal";
  if (hue < 255) return "blue";
  if (hue < 290) return "purple";
  return "pink";
}
