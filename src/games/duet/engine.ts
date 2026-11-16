/**
 * Duet Rhythm's rules: judging hits against the chart, scoring, the combo, and Harmony (the shared meter).
 * Plain TypeScript, no browser code (the online table uses `grade`).
 *
 * A press counts for the earliest note of that player in that lane within the window: Perfect ±50 ms, Great ±95 ms,
 * Good ±140 ms. A note left more than 140 ms behind is a miss. Duet notes (both players, chorus downbeats) are worth
 * more, and when both of you hit the same duet note Harmony jumps; any hit nudges it up, a miss pulls it down. Full
 * Harmony doubles both scores for 8 beats ("Duet mode").
 */
import type { Diff, Note } from "./songs";

export const WIN = { perfect: 0.05, great: 0.095, good: 0.14 };
export type Judge = "perfect" | "great" | "good" | "miss";
export const POINTS: Record<Judge, number> = { perfect: 100, great: 70, good: 40, miss: 0 };
/** Seconds a note is on screen before it reaches the line. */
export const LOOK: Record<Diff, number> = { easy: 2.1, medium: 1.7, hard: 1.35 };

export type Stats = { perfect: number; great: number; good: number; miss: number; combo: number; best: number; score: number };
export const noStats = (): Stats => ({ perfect: 0, great: 0, good: 0, miss: 0, combo: 0, best: 0, score: 0 });

export type Hit = { id: number; p: 0 | 1; j: Judge; at: number; lane: number; off: number };

export type Play = {
  notes: Note[];
  /** Per note: how it was judged (null = not yet). */
  done: (Judge | null)[];
  stats: [Stats, Stats];
  harmony: number;
  /** Duet mode runs until this song time (s). */
  dbl: number;
  /** Duet notes each player hit (by note id of player 0's duet note at that time → both). */
  duetHit: Map<number, [boolean, boolean]>;
  /** Times both hit a duet note together. */
  together: number;
  spb: number;
  /** Who this device judges (both on one device; one online). */
  mine: [boolean, boolean];
  events: Hit[];
};

export function newPlay(notes: Note[], spb: number, mine: [boolean, boolean] = [true, true]): Play {
  return { notes, done: notes.map(() => null), stats: [noStats(), noStats()], harmony: 0, dbl: -1e9, duetHit: new Map(), together: 0, spb, mine, events: [] };
}

const duetKey = (n: Note) => Math.round(n.t * 1000);

function apply(pl: Play, n: Note, j: Judge, now: number, off: number) {
  pl.done[n.id] = j;
  const s = pl.stats[n.p];
  s[j]++;
  if (j === "miss") {
    s.combo = 0;
    pl.harmony = Math.max(0, pl.harmony - 0.03);
  } else {
    s.combo++;
    s.best = Math.max(s.best, s.combo);
    const mult = (1 + Math.min(3, Math.floor(s.combo / 10)) * 0.25) * (now < pl.dbl ? 2 : 1) * (n.duet ? 2 : 1);
    s.score += Math.round(POINTS[j] * mult);
    pl.harmony = Math.min(1, pl.harmony + (j === "perfect" ? 0.008 : 0.004));
    if (n.duet) {
      const k = duetKey(n);
      const got = pl.duetHit.get(k) ?? [false, false];
      got[n.p] = true;
      pl.duetHit.set(k, got);
      if (got[0] && got[1]) {
        pl.together++;
        pl.harmony = Math.min(1, pl.harmony + 0.16);
      }
    }
    if (pl.harmony >= 1 && now >= pl.dbl) {
      pl.dbl = now + 8 * pl.spb;
      pl.harmony = 0;
    }
  }
  pl.events.push({ id: n.id, p: n.p, j, at: now, lane: n.lane, off });
}

/** A key press by player p in a lane at song time t. Returns the judgement, or null for a press that hit nothing. */
export function press(pl: Play, p: 0 | 1, lane: number, t: number): Judge | null {
  let best = -1;
  for (let i = 0; i < pl.notes.length; i++) {
    const n = pl.notes[i];
    if (n.t > t + WIN.good) break;
    if (n.p !== p || n.lane !== lane || pl.done[i] !== null) continue;
    if (Math.abs(n.t - t) <= WIN.good) {
      best = i;
      break;
    }
  }
  if (best < 0) return null;
  const n = pl.notes[best];
  const off = t - n.t;
  const a = Math.abs(off);
  const j: Judge = a <= WIN.perfect ? "perfect" : a <= WIN.great ? "great" : "good";
  apply(pl, n, j, t, off);
  return j;
}

/** Online: a note the partner judged on their device, shown and counted here too. */
export function remote(pl: Play, id: number, j: Judge, t: number) {
  const n = pl.notes[id];
  if (!n || pl.done[id] !== null || pl.mine[n.p]) return;
  apply(pl, n, j, t, 0);
}

/** Notes left behind become misses (only for the players this device judges). */
export function tick(pl: Play, t: number): Hit[] {
  const before = pl.events.length;
  for (let i = 0; i < pl.notes.length; i++) {
    const n = pl.notes[i];
    if (n.t > t) break;
    if (pl.done[i] === null && pl.mine[n.p] && t - n.t > WIN.good) apply(pl, n, "miss", t, 0);
  }
  return pl.events.slice(before);
}

/** Online: the partner's duet hits joined in (so Harmony and "together" count on both devices). */
export function partnerDuet(pl: Play, keys: number[], p: 0 | 1, t: number) {
  for (const k of keys) {
    const got = pl.duetHit.get(k) ?? [false, false];
    if (got[p]) continue;
    got[p] = true;
    pl.duetHit.set(k, got);
    if (got[0] && got[1]) {
      pl.together++;
      pl.harmony = Math.min(1, pl.harmony + 0.16);
      if (pl.harmony >= 1 && t >= pl.dbl) {
        pl.dbl = t + 8 * pl.spb;
        pl.harmony = 0;
      }
    }
  }
}
export const myDuetKeys = (pl: Play, p: 0 | 1) => [...pl.duetHit.entries()].filter(([, v]) => v[p]).map(([k]) => k);

/** Accuracy 0–1 for a player (Perfect 1, Great .75, Good .45, Miss 0). */
export function accuracy(s: Stats): number {
  const n = s.perfect + s.great + s.good + s.miss;
  return n ? (s.perfect + s.great * 0.75 + s.good * 0.45) / n : 0;
}
export type Grade = "S" | "A" | "B" | "C" | "D";
export function grade(acc: number): Grade {
  return acc >= 0.94 ? "S" : acc >= 0.86 ? "A" : acc >= 0.74 ? "B" : acc >= 0.6 ? "C" : "D";
}
export const starsOf = (g: Grade) => (g === "S" || g === "A" ? 3 : g === "B" ? 2 : g === "C" ? 1 : 0);
