/**
 * Whack-a-Mole rules, shared by the browser and the table server (tables/src/plugins/whackamole.ts).
 * Pure TypeScript: no React, no browser APIs.
 *
 * A round is a seeded schedule of pop-ups: which hole, what (mole, golden mole or the sleepy turtle),
 * when it rises and how long it stays up. The schedule is fixed by (level, seed), so the Daily and
 * an online race give everyone exactly the same round. A hit is (hole, time in ms since the start);
 * the score follows from the schedule and the list of hits alone, so the server can replay it.
 */

export type Level = "easy" | "medium" | "hard";
export type Kind = "mole" | "gold" | "turtle";

/** One pop-up: hole index, what pops out, when (ms since the start) and for how long (ms). */
export type Pop = { hole: number; kind: Kind; at: number; dur: number };

/** Length of a round. */
export const ROUND_MS = 60_000;
/** A hit this soon after a pop-up starts is too early to count (the mole has barely moved). */
export const HIT_MIN = 60;
/** How long a pop-up takes to rise and to sink (ms), for drawing. */
export const RISE_MS = 120;
export const SINK_MS = 150;

export const POINTS: Record<Kind, number> = { mole: 10, gold: 50, turtle: -25 };

type Cfg = {
  /** Holes in play: 6 (2 rows of 3) or 9 (3 × 3). */
  holes: number;
  /** Time between pop-ups at the start and at the end of the round (ms). */
  gap: [number, number];
  /** How long a mole stays up at the start and at the end (ms). */
  dur: [number, number];
  /** Most pop-ups up at once, at the start and at the end. */
  maxUp: [number, number];
  /** Chance a pop-up is a golden mole. */
  gold: number;
  /** Chance a pop-up is the turtle, at the start and at the end. */
  turtle: [number, number];
};

export const LEVELS: Record<Level, Cfg> = {
  easy: {
    holes: 6,
    gap: [1100, 720],
    dur: [1750, 1200],
    maxUp: [2, 2],
    gold: 0.07,
    turtle: [0.05, 0.1],
  },
  medium: {
    holes: 9,
    gap: [820, 470],
    dur: [1300, 820],
    maxUp: [2, 3],
    gold: 0.07,
    turtle: [0.08, 0.14],
  },
  hard: {
    holes: 9,
    gap: [600, 330],
    dur: [1000, 620],
    maxUp: [3, 4],
    gold: 0.08,
    turtle: [0.11, 0.18],
  },
};

export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A stable 31-bit number for a text (the Daily's seed from the date). */
export function hashText(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) & 0x7fffffff;
}

const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

/** The whole round's pop-ups, in order of when they rise. Same level + seed, same round. */
export function schedule(level: Level, seed: number): Pop[] {
  const c = LEVELS[level];
  const rand = mulberry32(seed);
  const pops: Pop[] = [];
  /** When each hole is free again (the last pop-up there has sunk, plus a short breather). */
  const freeAt = new Array<number>(c.holes).fill(0);
  let t = 700;
  let lastHole = -1;
  while (t < ROUND_MS - 450) {
    const p = t / ROUND_MS;
    const r = rand();
    const kind: Kind =
      r < c.gold
        ? "gold"
        : r < c.gold + lerp(c.turtle[0], c.turtle[1], p)
          ? "turtle"
          : "mole";
    const base = lerp(c.dur[0], c.dur[1], p) * (0.88 + rand() * 0.24);
    let dur = Math.round(
      kind === "gold" ? base * 0.72 : kind === "turtle" ? base * 1.35 : base,
    );
    dur = Math.min(dur, ROUND_MS - t);
    const up = pops.filter((x) => x.at <= t && x.at + x.dur > t).length;
    const maxUp = Math.round(lerp(c.maxUp[0], c.maxUp[1], p));
    const free = [];
    for (let h = 0; h < c.holes; h++)
      if (freeAt[h] <= t && h !== lastHole) free.push(h);
    if (up >= maxUp || !free.length || dur < 450) {
      t += 90;
      continue;
    }
    const hole = free[Math.floor(rand() * free.length)];
    pops.push({ hole, kind, at: Math.round(t), dur });
    freeAt[hole] = t + dur + 260;
    lastHole = hole;
    t += lerp(c.gap[0], c.gap[1], p) * (0.7 + rand() * 0.6);
  }
  return pops;
}

/** Combo multiplier for a streak of `n` hits in a row. */
export const multOf = (n: number) =>
  n >= 20 ? 4 : n >= 10 ? 3 : n >= 5 ? 2 : 1;

export type Ev =
  | {
      k: "hit";
      i: number;
      hole: number;
      kind: Kind;
      pts: number;
      mult: number;
      streak: number;
      up: boolean;
    }
  | { k: "escape"; i: number; hole: number; streak: number };

export type State = {
  level: Level;
  seed: number;
  pops: Pop[];
  /** Per pop-up: hit at this time (ms), or -1. */
  hitAt: number[];
  /** Pop-ups that have risen and not yet been dealt with (hit or gone), by index. */
  open: number[];
  /** Index of the next pop-up still to rise. */
  next: number;
  /** Game time (ms) everything up to which has been settled. */
  t: number;
  score: number;
  streak: number;
  bestStreak: number;
  hits: number;
  golds: number;
  turtles: number;
  escaped: number;
  /** Events since the caller last cleared them (sounds, sparkles). */
  ev: Ev[];
};

export function newGame(level: Level, seed: number): State {
  const pops = schedule(level, seed);
  return {
    level,
    seed,
    pops,
    hitAt: new Array(pops.length).fill(-1),
    open: [],
    next: 0,
    t: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    hits: 0,
    golds: 0,
    turtles: 0,
    escaped: 0,
    ev: [],
  };
}

/**
 * Move the clock to `t`: pop-ups that have started join `open`, and moles and golden moles that
 * sank without being hit break the streak. Time never goes backwards.
 */
export function advance(st: State, t: number) {
  t = Math.min(ROUND_MS, Math.max(st.t, t));
  while (st.next < st.pops.length && st.pops[st.next].at <= t)
    st.open.push(st.next++);
  if (st.open.length) {
    const keep: number[] = [];
    for (const i of st.open) {
      const p = st.pops[i];
      if (p.at + p.dur < t || (t >= ROUND_MS && p.at + p.dur <= t)) {
        if (p.kind !== "turtle") {
          st.escaped++;
          st.ev.push({ k: "escape", i, hole: p.hole, streak: st.streak });
          st.streak = 0;
        }
      } else keep.push(i);
    }
    st.open = keep;
  }
  st.t = t;
}

/** The pop-up a tap on `hole` at time `t` would hit, or -1. */
export function target(st: State, hole: number, t: number): number {
  for (const i of st.open) {
    const p = st.pops[i];
    if (p.hole === hole && t >= p.at + HIT_MIN && t <= p.at + p.dur) return i;
  }
  return -1;
}

/**
 * A tap on `hole` at game time `t` (ms). Returns the pop-up index it hit, or -1 for a whiff
 * (an empty hole costs nothing). Taps must come in time order.
 */
export function whack(st: State, hole: number, t: number): number {
  if (!Number.isFinite(t) || t < st.t || t > ROUND_MS) return -1;
  advance(st, t);
  const i = target(st, hole, t);
  if (i < 0) return -1;
  const p = st.pops[i];
  st.hitAt[i] = t;
  st.open = st.open.filter((x) => x !== i);
  if (p.kind === "turtle") {
    st.turtles++;
    const pts = Math.max(-st.score, POINTS.turtle);
    st.score += pts;
    st.ev.push({
      k: "hit",
      i,
      hole,
      kind: p.kind,
      pts,
      mult: 1,
      streak: 0,
      up: false,
    });
    st.streak = 0;
    return i;
  }
  const before = multOf(st.streak);
  st.streak++;
  st.bestStreak = Math.max(st.bestStreak, st.streak);
  st.hits++;
  if (p.kind === "gold") st.golds++;
  const mult = multOf(st.streak);
  const pts = POINTS[p.kind] * mult;
  st.score += pts;
  st.ev.push({
    k: "hit",
    i,
    hole,
    kind: p.kind,
    pts,
    mult,
    streak: st.streak,
    up: mult > before,
  });
  return i;
}

/** The round is over once the clock reaches the end. */
export const isOver = (st: State) => st.t >= ROUND_MS;

/** Moles and golden moles in the whole round (what a perfect round would hit). */
export const moleCount = (st: State) =>
  st.pops.filter((p) => p.kind !== "turtle").length;

/** Score for one, two and three stars, per level (tuned with a simulated player). */
export const STAR_AT: Record<Level, [number, number, number]> = {
  easy: [300, 800, 1500],
  medium: [400, 1200, 2400],
  hard: [500, 1600, 3200],
};
export function stars(level: Level, score: number): number {
  const s = STAR_AT[level];
  return score >= s[2] ? 3 : score >= s[1] ? 2 : score >= s[0] ? 1 : 0;
}

/* ---------- hits on the wire: "hole.time" pairs, comma-separated (race messages) ---------- */

export type Hit = [hole: number, t: number];

export const encodeHits = (hits: Hit[]) =>
  hits.map(([h, t]) => `${h}.${Math.round(t)}`).join(",");

/** Parse a hit list; null if malformed or longer than `max`. */
export function decodeHits(s: string, max = 400): Hit[] | null {
  if (s === "") return [];
  if (s.length > max * 9 || !/^[0-9.,]+$/.test(s)) return null;
  const out: Hit[] = [];
  for (const part of s.split(",")) {
    const m = /^(\d)\.(\d{1,5})$/.exec(part);
    if (!m) return null;
    out.push([Number(m[1]), Number(m[2])]);
  }
  return out.length > max ? null : out;
}
