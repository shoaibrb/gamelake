/**
 * Reaction Time Test (반응속도 테스트) rules, shared by the browser and the table server (tables/src/plugins/reaction.ts).
 * Pure TypeScript: no React, no browser APIs.
 *
 * A test is TRIES signals. Each waits a random 1.5–4.5 s (seeded, so an online Challenge gives both players the same waits),
 * then the screen turns green (or a beep plays, or a target appears) and the time to the tap is measured on the player's own
 * device. Tapping before the signal is "too soon" and that try scores nothing.
 */

export const TRIES = 5;
/** Nobody reacts faster than this: a tap sooner after the signal is a guess. */
export const MIN_MS = 100;
/** A try that takes longer than this counts as this. */
export const MAX_MS = 1500;
/** "Too soon": the try is spent and scores nothing. */
export const EARLY = 0;

export type Test = "visual" | "sound" | "aim";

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

/** The waits before each signal (ms) and, for Aim, where each target appears (0–1 across, 0–1 down). */
export function plan(seed: number): { waits: number[]; spots: [number, number][] } {
  const r = mulberry32(seed);
  const waits: number[] = [];
  const spots: [number, number][] = [];
  for (let i = 0; i < TRIES; i++) {
    waits.push(Math.round(1500 + r() * 3000));
    spots.push([0.12 + r() * 0.76, 0.16 + r() * 0.68]);
  }
  return { waits, spots };
}

export const clampMs = (ms: number) => Math.max(MIN_MS, Math.min(MAX_MS, Math.round(ms)));

/** The average of the tries that counted (too-soon ones left out), or 0 when none did. */
export function average(tries: number[]): number {
  const ok = tries.filter((t) => t > EARLY);
  return ok.length ? Math.round(ok.reduce((a, b) => a + b, 0) / ok.length) : 0;
}

/** Points for one try (faster = more; a too-soon try = 0). Used for XP and the Challenge's score. */
export const pointsOf = (ms: number) => (ms > EARLY ? Math.max(0, 500 - ms) : 0);
export const totalPoints = (tries: number[]) => tries.reduce((a, t) => a + pointsOf(t), 0);

/** A word for an average, from fixed thresholds (no claim about other players). */
export function tierOf(avg: number, test: Test): 0 | 1 | 2 | 3 | 4 {
  // sound is a little quicker than sight for most people, aiming slower (the hand has to travel)
  const k = test === "sound" ? 0.88 : test === "aim" ? 1.9 : 1;
  const a = avg / k;
  return a <= 0 ? 4 : a < 200 ? 0 : a < 240 ? 1 : a < 290 ? 2 : a < 360 ? 3 : 4;
}

/** Online Challenge: the signals come at fixed moments from the start, the same for both players. */
export const RACE_LEAD = 1200;
/** Time after a signal before the next wait begins (to react, then see your time). */
export const RACE_GAP = 2200;
/** When signal i comes, in ms after the race starts. */
export function signalAt(waits: number[], i: number): number {
  let t = RACE_LEAD;
  for (let k = 0; k < i; k++) t += waits[k] + RACE_GAP;
  return t + waits[i];
}
/** When the whole Challenge is over (the last signal plus its gap). */
export const raceLength = (waits: number[]) => signalAt(waits, TRIES - 1) + RACE_GAP;
