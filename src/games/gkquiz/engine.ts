/**
 * General Knowledge Quiz: ten questions, 15 seconds each, from a bank of 200 written for GameLake (bank/<locale>.json:
 * the same question at the same index in every language, so a friend reading another language plays the same round).
 * A row is [question, right answer, wrong, wrong, wrong, fact]; eight topics in blocks of 25 (CATS).
 *
 * Pure and deterministic, shared with the online table (tables/src/plugins/gkquiz.ts), which only needs the indexes and
 * the answer order: which questions and in what order come only from the seed (the day or a match's seed), never from how
 * anyone has played (fair-play rule).
 */

export type Row = [string, string, string, string, string, string];
export const CATS = ["science", "history", "geography", "art", "sport", "nature", "food", "space"] as const;
export type Cat = (typeof CATS)[number];
export const BANK_SIZE = 200;
export const PER_CAT = 25;
export const catOf = (i: number): Cat => CATS[Math.floor(i / PER_CAT)] ?? "science";

/** Questions in a round. */
export const ROUND = 10;
/** Time for one question. */
export const Q_MS = 15000;
/** The daily walk starts here (a new order only ever from a future day). */
export const DAILY_FROM = "2026-12-01";

/** One question of a round: the bank index and the order its four answers are shown in (o[k] = answer k of the row). */
export type Q = { i: number; o: number[] };

export function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}
export function rng(seed: number) {
  let a = seed >>> 0 || 1;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const shuffle = <T,>(a: T[], r: () => number) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** Answer order: 0 is the right answer of the row; where it lands comes from the seed. */
function order(r: () => number): number[] {
  return shuffle([0, 1, 2, 3], r);
}
export const rightOf = (q: Q) => q.o.indexOf(0);

const dayNo = (day: string) => Math.round((Date.parse(day + "T00:00:00Z") - Date.parse(DAILY_FROM + "T00:00:00Z")) / 864e5);
/** Today's number for the "Quiz No." line (1 on the first day). */
export const quizNo = (day: string) => Math.max(0, dayNo(day)) + 1;

/** Today's ten: a shuffled walk through the whole bank, a new shuffle every lap, so nothing repeats for 20 days. */
export function dailyRound(day: string): Q[] {
  const k = Math.max(0, dayNo(day));
  const perLap = Math.floor(BANK_SIZE / ROUND);
  const lap = Math.floor(k / perLap);
  const pos = (k % perLap) * ROUND;
  const walk = shuffle(
    Array.from({ length: BANK_SIZE }, (_, i) => i),
    rng(hash("gkquiz-lap-" + lap)),
  );
  const r = rng(hash("gkquiz-day-" + k));
  return walk.slice(pos, pos + ROUND).map((i) => ({ i, o: order(r) }));
}

/** A match or a practice round: ten questions from a seed, at most two from one topic. */
export function seededRound(seed: number, n = ROUND): Q[] {
  const r = rng(seed);
  const all = shuffle(
    Array.from({ length: BANK_SIZE }, (_, i) => i),
    r,
  );
  const per = new Map<Cat, number>();
  const out: Q[] = [];
  for (const i of all) {
    const c = catOf(i);
    if ((per.get(c) ?? 0) >= 2) continue;
    per.set(c, (per.get(c) ?? 0) + 1);
    out.push({ i, o: order(r) });
    if (out.length >= n) break;
  }
  return out;
}

/** Points for an answer: 100 for a right one plus up to 50 for speed; a hinted one scores half. */
export function points(ok: boolean, ms: number, hinted = false): number {
  if (!ok) return 0;
  const left = Math.max(0, Math.min(1, 1 - ms / Q_MS));
  const p = 100 + Math.round(50 * left);
  return hinted ? Math.round(p / 2) : p;
}

/** Hops' 50/50: the two wrong answers he crosses out (shown positions), from the seed of the question. */
export function crossOut(q: Q, seed: number): number[] {
  const wrong = [0, 1, 2, 3].filter((k) => q.o[k] !== 0);
  return shuffle(wrong, rng(seed ^ (q.i * 2654435761))).slice(0, 2);
}

/** How likely an ordinary player is to know a topic (the rival plays at this level, times its skill). */
const KNOW: Record<Cat, number> = { science: 0.66, history: 0.64, geography: 0.7, art: 0.62, sport: 0.68, nature: 0.72, food: 0.7, space: 0.68 };
/** The rival's answer: the right one with its chance, else a wrong one; and when (ms into the question). */
export function botAnswer(q: Q, rand: () => number, skill = 1): { pick: number; ms: number } {
  const knows = rand() < Math.min(0.93, KNOW[catOf(q.i)] * skill);
  const wrong = [0, 1, 2, 3].filter((k) => q.o[k] !== 0);
  const ms = (knows ? 2600 : 4200) + rand() * (knows ? 5200 : 7000);
  return { pick: knows ? rightOf(q) : wrong[Math.floor(rand() * 3)], ms: Math.min(Q_MS - 600, ms) };
}

/** The online score: points first, then fewer seconds in all. */
export const gkScore = (pts: number, ms: number) => pts * 1000 + Math.max(0, 999 - Math.floor(ms / 1000));
