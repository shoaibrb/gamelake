/**
 * Jigsaw engine: the picture list, how each mode cuts the picture, and the
 * seeded tab-and-blank shape of every edge. Everything here is plain data and
 * math, so the same seed always gives the same cut (the Daily relies on that).
 */
import { hashSeed, mulberry32 } from "../minesweeper/engine";
import { xmasPictures } from "./xmasPictures";

export type Difficulty = "easy" | "medium" | "hard";
export type Mode = Difficulty | "daily";

/** A picture to cut: illustrated puzzle scenes made for GameLake's jigsaws (4:3). */
export type Picture = { id: string; src: string; thumb: string; aspect: "square" | "wide" };

const SCENES = [
  "foxes",
  "balloons",
  "reef",
  "puffins",
  "pandas",
  "garden",
  "village",
  "savanna",
  "cabin",
  "owls",
  "rainforest",
  "penguins",
  "harbour",
  "japanese-garden",
  "farm",
  "meadow",
];

export const pictures: Picture[] = SCENES.map((id) => ({
  id: `j-${id}`,
  src: `/jigsaw/${id}.webp`,
  thumb: `/jigsaw/thumbs/${id}.webp`,
  aspect: "wide" as const,
}));

export const pictureById = (id: string) =>
  pictures.find((p) => p.id === id) ?? xmasPictures.find((p) => p.id === id) ?? pictures[0];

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
  const legacy = pictures[Math.floor(rnd() * pictures.length)];
  const seed = Math.floor(rnd() * 2 ** 31);
  if (day < ROTATION_FROM) return { pic: legacy, seed };
  // from ROTATION_FROM: every picture once per round (shuffled per round), never twice in a row
  const n = pictures.length;
  const [y, m, d] = day.split("-").map(Number);
  const idx = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2026, 0, 1)) / 86_400_000);
  const round = Math.floor(idx / n);
  const order = (r: number) => {
    const a = pictures.map((_, i) => i);
    const rand = mulberry32(hashSeed(`jigsaw-round-${r}`));
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const cur = order(round);
  if (cur[0] === order(round - 1)[n - 1]) [cur[0], cur[1]] = [cur[1], cur[0]];
  return { pic: pictures[cur[((idx % n) + n) % n]], seed };
}

/** First day of the rotating daily pictures; earlier days keep the puzzle players already saw. */
const ROTATION_FROM = "2026-11-06";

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

/** Names a colour from its average RGB, for Hops' "match colours" tip. */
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
