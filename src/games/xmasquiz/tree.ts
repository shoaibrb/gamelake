import { hashSeed, mulberry32 } from "../minesweeper/engine";
import { ITEM_COUNT } from "./packs";

/**
 * Your tree (revamp of 5 Dec 2026): every Christmas question you get right hangs one bauble on it, once per question,
 * so the 130 questions make 130 baubles. Lights go on at 25, a gold garland goes round at 60, the star lights up at 130.
 * Kept in this browser only (gl-xq-tree: the item numbers answered right).
 */
const KEY = "gl-xq-tree";
export const LIGHTS_AT = 25;
export const GARLAND_AT = 60;
export const SLOTS = ITEM_COUNT;

export function loadTree(): number[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "[]") as unknown;
    return Array.isArray(v) ? (v.filter((x) => typeof x === "number" && x >= 0 && x < SLOTS) as number[]) : [];
  } catch {
    return [];
  }
}

/** Hang the baubles for these right answers; returns how many are new (a question already on the tree adds none). */
export function hangBaubles(ids: number[]): number {
  const have = loadTree();
  const set = new Set(have);
  const add = ids.filter((i) => i >= 0 && i < SLOTS && !set.has(i) && set.add(i));
  if (!add.length) return 0;
  try {
    localStorage.setItem(KEY, JSON.stringify([...have, ...add]));
  } catch {
    /* storage unavailable */
  }
  return add.length;
}

/** The next thing the tree gets, for the line under it. */
export function nextMilestone(n: number): { kind: "lights" | "garland" | "star" | "full"; left: number } {
  if (n < LIGHTS_AT) return { kind: "lights", left: LIGHTS_AT - n };
  if (n < GARLAND_AT) return { kind: "garland", left: GARLAND_AT - n };
  if (n < SLOTS) return { kind: "star", left: SLOTS - n };
  return { kind: "full", left: 0 };
}

/* ---------- where things hang (a 100 × 122 box: the tree's own units) ---------- */
export const BOX_W = 100;
export const BOX_H = 122;
const TOP = BOX_H * 0.13;
const BASE = BOX_H * 0.86;
const R = BOX_W * 0.4;
/** The three tiers of branches, as fractions of the way from the top to the base. */
export const TIERS: [number, number][] = [
  [0, 0.4],
  [0.26, 0.66],
  [0.5, 0.93],
];
export const GEO = { top: TOP, base: BASE, r: R, cx: BOX_W / 2 };

export function tierBox(t0: number, t1: number) {
  const y0 = TOP + (BASE - TOP) * t0 - BOX_H * 0.04;
  const y1 = TOP + (BASE - TOP) * t1;
  const hw = R * (t1 / 0.93) * 1.12;
  return { y0, y1, hw };
}

/** Half the tree's width at height y (inside the branches). */
function sil(y: number): number {
  let w = 0;
  for (const [t0, t1] of TIERS) {
    const { y0, y1, hw } = tierBox(t0, t1);
    if (y >= y0 && y <= y1) w = Math.max(w, (hw * (y - y0)) / (y1 - y0));
  }
  return Math.max(w, R * ((y - TOP) / (BASE - TOP)) * 0.7);
}

/** A spot on the front of the tree: a = 0 (left edge) to 1 (right edge), at height fraction t. */
function spot(t: number, a: number, spread: number) {
  const y = TOP + (BASE - TOP) * t;
  const r = sil(y) * spread;
  const th = (a - 0.5) * 2.6;
  return { x: BOX_W / 2 + r * (2 * a - 1) * 0.98, y: y + r * 0.12 * Math.cos(th) - r * 0.12 };
}

function rows(total = SLOTS, n = 13): number[] {
  const w = Array.from({ length: n }, (_, i) => i + 1);
  const s = w.reduce((a, b) => a + b, 0);
  const c = w.map((x) => Math.max(1, Math.round((x * total) / s)));
  c[n - 1] += total - c.reduce((a, b) => a + b, 0);
  return c;
}

/** The 130 bauble spots, and the order they fill in (spread over the tree, the same for everyone). */
export const BAUBLE_SPOTS: { x: number; y: number }[] = (() => {
  const out: { x: number; y: number }[] = [];
  rows().forEach((cnt, ri, all) => {
    const t = 0.05 + (0.87 * (ri + 1)) / all.length;
    for (let k = 0; k < cnt; k++) out.push(spot(t, (k + 0.5) / cnt, 0.95));
  });
  return out;
})();
export const FILL_ORDER: number[] = (() => {
  const a = Array.from({ length: SLOTS }, (_, i) => i);
  const rnd = mulberry32(hashSeed("xq-tree"));
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
})();

export const LIGHT_SPOTS: { x: number; y: number; c: number }[] = Array.from({ length: 78 }, (_, j) => {
  const t = 0.06 + (0.86 * j) / 78;
  const a = (j * 0.19 + (j % 2 ? 0.5 : 0)) % 1;
  return { ...spot(t, a, 1), c: j % 5 };
});

export const ORNAMENT_SPOTS: { x: number; y: number; kind: "cane" | "bow" }[] = Array.from({ length: 10 }, (_, j) => {
  const t = 0.2 + 0.72 * ((j * 0.37) % 1);
  return { ...spot(t, (j * 0.283) % 1, 0.85), kind: j % 2 ? "bow" : "cane" };
});
