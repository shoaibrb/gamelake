/**
 * The levels: world 0 Pine Ridge (1–10), world 1 Golden Hour (11–20). Every level is proven by the bot
 * and its star times come from the bot's best run: 3 stars within 10% of it,
 * 2 within 40%. Same pieces for everyone (fair-play rule), nothing reads how you ride.
 */
import { buildLevel, type LevelSpec } from "./track";
import type { Level } from "./engine";

export const WORLDS = 2;
export const PER_WORLD = 10;

// PAR: written by check.ts from the bot's runs (keep the order of SPECS)
const PAR: [number, number][] = [
  [12.5, 17], [12.5, 17], [17.5, 24], [16, 22], [17.5, 24], [21, 28], [11.5, 16], [19, 26], [22.5, 30], [16.5, 22], [10.5, 14], [13, 17], [17.5, 24], [13.5, 18], [14.5, 20], [13.5, 18], [21, 28], [17.5, 24], [20.5, 27], [19.5, 26],
];

const SPECS: Omit<LevelSpec, "par">[] = [
  // ---- Pine Ridge ----
  { id: "warmup", world: 0, pieces: [["flat", 25], ["bumps", 3, 0.5, 3.5], ["flat", 15], ["kicker", 7, 1.6], ["gap", 4], ["landing", 8, 1.5], ["flat", 20], ["flag"], ["bumps", 4, 0.6, 3], ["flat", 25]] },
  { id: "first-gap", world: 0, pieces: [["flat", 25], ["kicker", 8, 2.2], ["gap", 5.5], ["landing", 9, 2], ["flat", 18], ["flag"], ["crate", 1.4, 0.7], ["flat", 15], ["kicker", 8, 2.4], ["gap", 6], ["landing", 9, 2.2], ["flat", 25]] },
  { id: "rollers", world: 0, pieces: [["flat", 20], ["bumps", 6, 0.7, 3], ["flat", 10], ["hill", 14, 3], ["flat", 8], ["hill", 14, -3], ["flag"], ["flat", 12], ["bumps", 5, 0.9, 3.4], ["kicker", 8, 2.2], ["gap", 5.5], ["landing", 9, 2], ["flat", 25]] },
  { id: "crate-yard", world: 0, pieces: [["flat", 20], ["crate", 1.6, 0.8], ["flat", 10], ["crate", 2.4, 1.1], ["flat", 12], ["barrel"], ["flat", 12], ["flag"], ["crate", 1.2, 0.6], ["flat", 6], ["crate", 1.6, 0.9], ["flat", 15], ["kicker", 8, 2.4], ["gap", 6], ["landing", 9, 2.2], ["flat", 25]] },
  { id: "tabletop", world: 0, pieces: [["flat", 22], ["table", 8, 10, 2.4], ["flat", 15], ["table", 8, 14, 3], ["flat", 12], ["flag"], ["bumps", 4, 0.7, 3], ["flat", 10], ["kicker", 9, 2.8], ["gap", 7], ["landing", 10, 2.6], ["flat", 25]] },
  { id: "log-run", world: 0, pieces: [["flat", 20], ["log", 0.3], ["flat", 8], ["log", 0.35], ["flat", 8], ["log", 0.3], ["flat", 14], ["kicker", 8, 2.6], ["gap", 6.5], ["landing", 9, 2.4], ["flag"], ["flat", 15], ["hill", 16, 4], ["flat", 6], ["hill", 16, -4], ["flat", 10], ["barrel"], ["flat", 25]] },
  { id: "double-gap", world: 0, pieces: [["flat", 25], ["kicker", 8, 2.6], ["gap", 6.5], ["landing", 8, 2.4], ["flat", 8], ["kicker", 8, 2.6], ["gap", 6.5], ["landing", 9, 2.4], ["flag"], ["flat", 15], ["bumps", 5, 0.8, 3], ["crate", 1.6, 1], ["flat", 25]] },
  { id: "hillside", world: 0, pieces: [["flat", 20], ["hill", 20, 5], ["flat", 10], ["kicker", 7, 1.8], ["gap", 6], ["landing", 9, 1.6], ["hill", 18, -5], ["flag"], ["flat", 12], ["step", 0.3], ["flat", 8], ["step", 0.3], ["flat", 8], ["hill", 14, -0.6], ["flat", 10], ["kicker", 9, 3], ["gap", 7], ["landing", 10, 2.8], ["flat", 25]] },
  { id: "lumber-camp", world: 0, pieces: [["flat", 20], ["crate", 2, 1.2], ["flat", 8], ["log", 0.35], ["flat", 8], ["table", 8, 8, 2.6], ["flat", 10], ["flag"], ["kicker", 9, 3], ["gap", 7], ["landing", 10, 2.8], ["flat", 10], ["barrel"], ["flat", 6], ["barrel"], ["flat", 12], ["flag"], ["bumps", 6, 0.9, 3], ["flat", 25]] },
  { id: "ridge-top", world: 0, pieces: [["flat", 20], ["hill", 22, 6], ["flat", 8], ["kicker", 8, 2.6], ["gap", 7, 6], ["landing", 10, 2.4], ["flat", 10], ["flag"], ["crate", 1.6, 1], ["flat", 6], ["crate", 2.4, 1.4], ["flat", 10], ["hill", 22, -6], ["flag"], ["flat", 10], ["kicker", 10, 3.4], ["gap", 8], ["landing", 11, 3.2], ["flat", 25]] },
  // ---- Golden Hour ----
  { id: "sundown", world: 1, pieces: [["flat", 25], ["kicker", 9, 3], ["gap", 7], ["landing", 10, 2.8], ["flat", 15], ["flag"], ["bumps", 5, 0.8, 3], ["table", 9, 10, 3], ["flat", 25]] },
  { id: "hay-bales", world: 1, pieces: [["flat", 20], ["crate", 2, 1.2], ["flat", 8], ["crate", 2, 1.2], ["flat", 8], ["flag"], ["kicker", 9, 3], ["gap", 7], ["landing", 10, 2.8], ["flat", 12], ["barrel"], ["flat", 25]] },
  { id: "amber-steps", world: 1, pieces: [["flat", 20], ["step", 0.35], ["flat", 6], ["step", 0.35], ["flat", 6], ["step", 0.35], ["flat", 10], ["kicker", 8, 2.4], ["gap", 7], ["landing", 10, 3.2], ["flag"], ["flat", 15], ["hill", 14, -1], ["bumps", 6, 0.9, 3], ["flat", 25]] },
  { id: "big-air", world: 1, pieces: [["flat", 30], ["kicker", 11, 4], ["gap", 9], ["landing", 12, 3.6], ["flat", 15], ["flag"], ["log", 0.35], ["flat", 10], ["kicker", 10, 3.4], ["gap", 8], ["landing", 11, 3.2], ["flat", 25]] },
  { id: "valley", world: 1, pieces: [["flat", 20], ["hill", 18, -5], ["flat", 8], ["hill", 18, 5], ["flat", 8], ["flag"], ["kicker", 9, 3], ["gap", 7], ["landing", 10, 2.8], ["flat", 8], ["hill", 18, -5], ["flat", 6], ["hill", 18, 5], ["flag"], ["crate", 1.6, 1], ["flat", 25]] },
  { id: "triple", world: 1, pieces: [["flat", 25], ["kicker", 8, 2.8], ["gap", 6.5], ["landing", 8, 2.6], ["flat", 6], ["kicker", 8, 2.8], ["gap", 6.5], ["landing", 8, 2.6], ["flag"], ["flat", 6], ["kicker", 9, 3.2], ["gap", 7], ["landing", 10, 3], ["flat", 25]] },
  { id: "barn-run", world: 1, pieces: [["flat", 20], ["barrel"], ["flat", 6], ["barrel"], ["flat", 6], ["crate", 2.4, 1.4], ["flat", 8], ["flag"], ["table", 10, 12, 3.4], ["flat", 8], ["log", 0.35], ["flat", 6], ["crate", 1.6, 1], ["flat", 8], ["flag"], ["kicker", 10, 3.4], ["gap", 8], ["landing", 11, 3.2], ["flat", 25]] },
  { id: "long-shadow", world: 1, pieces: [["flat", 20], ["hill", 24, 7], ["flat", 6], ["kicker", 9, 2.8], ["gap", 8, 7], ["landing", 11, 2.6], ["flag"], ["flat", 8], ["bumps", 5, 1, 3.2], ["flat", 6], ["hill", 24, -7], ["flag"], ["flat", 10], ["kicker", 10, 3.6], ["gap", 8.5], ["landing", 11, 3.4], ["flat", 25]] },
  { id: "dusk-gauntlet", world: 1, pieces: [["flat", 20], ["kicker", 8, 2.8], ["gap", 7], ["landing", 9, 2.6], ["crate", 1.6, 1], ["flat", 6], ["flag"], ["step", 0.35], ["flat", 6], ["step", 0.35], ["flat", 8], ["kicker", 9, 3], ["gap", 7], ["landing", 10, 3.6], ["flag"], ["flat", 8], ["log", 0.35], ["flat", 6], ["barrel"], ["flat", 10], ["kicker", 10, 3.6], ["gap", 8.5], ["landing", 11, 3.4], ["flat", 25]] },
  { id: "last-light", world: 1, pieces: [["flat", 25], ["kicker", 12, 4.4], ["gap", 9.5, 6], ["landing", 13, 4], ["flat", 10], ["flag"], ["table", 10, 10, 3.4], ["flat", 6], ["crate", 2.4, 1.4], ["flat", 6], ["flag"], ["hill", 20, 5], ["kicker", 9, 2.8], ["gap", 8, 8], ["landing", 11, 2.6], ["hill", 20, -5], ["flag"], ["flat", 8], ["kicker", 12, 4.4], ["gap", 9.5], ["landing", 13, 4], ["flat", 25]] },
];

export const LEVEL_COUNT = SPECS.length;
export const SPEC_LIST = SPECS;
const built: (Level | undefined)[] = [];
/** Level n (0-based), built once. */
export function levelAt(n: number): Level {
  const i = ((n % LEVEL_COUNT) + LEVEL_COUNT) % LEVEL_COUNT;
  let lv = built[i];
  if (!lv) lv = built[i] = buildLevel({ ...SPECS[i], par: PAR[i] ?? [60, 90] });
  return lv;
}
export const worldOf = (n: number) => SPECS[n]?.world ?? 0;

/** Today's Daily trail: a shuffled walk through every level, a new lap after the last (day key "YYYY-MM-DD"). */
export const DAILY_FROM = "2026-11-25";
export function dailyIndex(day: string): number {
  const d0 = Date.UTC(2026, 10, 25);
  const [y, m, d] = day.split("-").map(Number);
  const n = Math.max(0, Math.round((Date.UTC(y, m - 1, d) - d0) / 86400000));
  const lap = Math.floor(n / LEVEL_COUNT);
  const order = Array.from({ length: LEVEL_COUNT }, (_, i) => i);
  let seed = (lap + 1) * 2654435761;
  for (let i = order.length - 1; i > 0; i--) {
    seed = (seed * 1103515245 + 12345) >>> 0;
    const j = seed % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order[n % LEVEL_COUNT];
}
