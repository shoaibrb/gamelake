/**
 * Spot the Difference (Shoaib approved the looks canvas, 21 Nov 2026): which level is which, the clock and the stars.
 * Pure: the online table (tables/src/plugins/spotdiff.ts) builds the same levels from the same numbers.
 *
 * Levels never repeat: level n of a difficulty has its own seed, and the scenes come round in a shuffled order that is
 * shuffled again every lap, so the same room comes back with other things in it and other differences.
 */
import { buildLevel, DIFF_COUNT, hit, TAP_PAD, type Difficulty } from "./art/build";
import { SCENES } from "./art/scenes";
import type { Level } from "./art/types";

export { buildLevel, DIFF_COUNT, hit, TAP_PAD, type Difficulty, type Level };

/** A wrong tap adds this much to the clock (no lives). */
export const MISS_MS = 5000;
/** Times for three stars (with the misses counted); two stars up to twice that. */
export const PAR_S: Record<Difficulty, number> = { easy: 45, medium: 80, hard: 130 };
/** The first Daily. */
export const DAILY_FROM = "2026-11-22";

/** A 32-bit seed from a string (FNV-1a). */
export function seedOf(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

function shuffled<T>(list: T[], seed: number): T[] {
  const out = list.slice();
  let s = seed || 1;
  for (let i = out.length - 1; i > 0; i--) {
    s = (Math.imul(s ^ (s >>> 15), 0x2c1b3c6d) + 0x297a2d39) >>> 0;
    const j = s % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const IDS = SCENES.map((s) => s.id);

/** The scene of the n-th pick (0-based) in a walk named `name`: every scene once per lap, a new order each lap. */
function sceneAt(name: string, n: number): string {
  const lap = Math.floor(n / IDS.length);
  return shuffled(IDS, seedOf(`${name}-lap-${lap}`))[n % IDS.length];
}

/** Level n (1, 2, …) of a difficulty: the same for everyone. */
export function levelFor(d: Difficulty, n: number): Level {
  return buildLevel(sceneAt(`spotdiff-${d}`, n - 1), seedOf(`spotdiff-${d}-${n}`), d);
}

/** Days since the first Daily (0 on DAILY_FROM). */
export function dayIndex(day: string): number {
  return Math.max(0, Math.round((Date.parse(`${day}T00:00:00Z`) - Date.parse(`${DAILY_FROM}T00:00:00Z`)) / 86_400_000));
}

/** Today's Daily: a Normal level, the same for everyone. */
export function dailyLevel(day: string): Level {
  const i = dayIndex(day);
  return buildLevel(sceneAt("spotdiff-daily", i), seedOf(`spotdiff-daily-${day}`), "medium");
}

/** The scenes the first online tables chose from: a table that doesn't name its scene picked from these. */
const FIRST = IDS.slice(0, 12);
/** The scene a new online table plays (the table names it in its view, so pages and table always agree). */
export const onlineScene = (seed: number) => IDS[seed % IDS.length];

/** An online round's level, from the table's seed and scene. */
export function onlineLevel(seed: number, scene?: string, d: Difficulty = "medium"): Level {
  return buildLevel(scene && IDS.includes(scene) ? scene : FIRST[seed % FIRST.length], seed, d);
}

export function starsFor(d: Difficulty, secs: number): 1 | 2 | 3 {
  return secs <= PAR_S[d] ? 3 : secs <= PAR_S[d] * 2 ? 2 : 1;
}

/** Where on the picture a box is, as one of nine areas (Hops' hint): 0 top-left … 8 bottom-right. */
export function areaOf(box: [number, number, number, number]): number {
  const cx = (box[0] + box[2]) / 2;
  const cy = (box[1] + box[3]) / 2;
  const col = cx < 133 ? 0 : cx < 267 ? 1 : 2;
  const row = cy < 93 ? 0 : cy < 187 ? 1 : 2;
  return row * 3 + col;
}
