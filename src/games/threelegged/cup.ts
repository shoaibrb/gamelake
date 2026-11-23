/**
 * Three-Legged Dash cup: three races in a row (COURSES), points per place, a short break between races. Plain TypeScript,
 * shared by the browser (same device) and the tables Worker (online), so both run the very same cup.
 */
import { COURSES, LANES, POINTS, newRace, places, step, STEP_MS, type Diff, type Race } from "./engine";

/** Break between races (the standings show), ms. */
export const BREAK_MS = 6500;

export type Cup = {
  diff: Diff;
  seed: number;
  /** Per lane, which runners Hops plays (bit 0 near, bit 1 far; 3 = a Hops pair). */
  bots: number[];
  idx: number;
  race: Race;
  pts: number[];
  /** Places of each finished race, per lane. */
  results: number[][];
  /** Time left of the break after a race (ms), 0 while racing. */
  rest: number;
  done: boolean;
  /** Wall time stepped so far (ms): race clock + breaks. */
  clock: number;
  grace: number;
};

export function newCup(diff: Diff, bots: number[], seed: number, grace = 0): Cup {
  const b = Array.from({ length: LANES }, (_, i) => bots[i] ?? 3);
  return { diff, seed, bots: b, idx: 0, race: newRace(0, diff, b, seed, grace), pts: Array(LANES).fill(0), results: [], rest: 0, done: false, clock: 0, grace };
}

/** Step the cup one race-clock step (or one step of a break). Returns true when a race or the cup has just ended. */
export function cupStep(c: Cup): "race" | "cup" | "next" | null {
  if (c.done) return null;
  c.clock += STEP_MS;
  if (c.rest > 0) {
    c.rest -= STEP_MS;
    if (c.rest <= 0) {
      c.rest = 0;
      c.idx++;
      c.race = newRace(c.idx, c.diff, c.bots, c.seed + c.idx * 7919, c.grace);
      return "next";
    }
    return null;
  }
  step(c.race);
  if (!c.race.done) return null;
  const pl = places(c.race);
  c.results.push(pl);
  pl.forEach((p, lane) => (c.pts[lane] += POINTS[p] ?? 0));
  if (c.idx >= COURSES.length - 1) {
    c.done = true;
    return "cup";
  }
  c.rest = BREAK_MS;
  return "race";
}

/** Cup standings: lanes in order (points, then the last race's place). */
export function standings(c: Cup): number[] {
  const last = c.results[c.results.length - 1] ?? [];
  return Array.from({ length: LANES }, (_, i) => i).sort((a, b) => c.pts[b] - c.pts[a] || (last[a] ?? 0) - (last[b] ?? 0));
}

/** Change who Hops plays mid-race (a person left or came back). */
export function setBots(c: Cup, bots: number[]) {
  for (let i = 0; i < LANES; i++) {
    const b = bots[i] ?? 3;
    c.bots[i] = b;
    c.race.pairs[i].bots = b;
  }
}
