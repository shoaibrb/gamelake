/**
 * Love Tester: two people tap on the beat. A round is a fixed beat track; every beat scores how close each
 * tap was to the beat and, above all, how close the two taps were to each other. The love meter is the
 * average over the beats. Shared by the page and the online table (tables/src/plugins/lovetester.ts), so
 * a result reads the same on both phones.
 */

export type TrackId = "slow" | "pop" | "speed";
export const TRACK_IDS: TrackId[] = ["slow", "pop", "speed"];
export const TRACKS: Record<TrackId, { bpm: number }> = {
  slow: { bpm: 76 },
  pop: { bpm: 104 },
  speed: { bpm: 132 },
};

/** The round: a short count-in, then beats until ROUND_MS. Times are ms from the start. */
export const LEAD_MS = 1600;
export const ROUND_MS = 30000;
/** A tap further than this from every beat is ignored. */
export const WINDOW_MS = 300;

export function beatTimes(track: TrackId): number[] {
  const step = 60000 / TRACKS[track].bpm;
  const out: number[] = [];
  for (let t = LEAD_MS; t <= ROUND_MS - 200; t += step) out.push(Math.round(t));
  return out;
}

/** The beat a tap at `ms` belongs to, or -1 when it's too far from every beat. */
export function beatOf(beats: number[], ms: number): number {
  let best = -1;
  let d = Infinity;
  for (let k = 0; k < beats.length; k++) {
    const e = Math.abs(ms - beats[k]);
    if (e < d) {
      d = e;
      best = k;
    }
  }
  return d <= WINDOW_MS ? best : -1;
}

/** One player's tap errors per beat (ms, + = late), or null where they missed. The first tap of a beat counts. */
export type Taps = (number | null)[];

export function emptyTaps(n: number): Taps {
  return new Array(n).fill(null);
}

/** Record a tap at `ms`; returns the beat and its error, or null when it's off every beat or already tapped. */
export function tap(beats: number[], taps: Taps, ms: number): { k: number; err: number } | null {
  const k = beatOf(beats, ms);
  if (k < 0 || taps[k] !== null) return null;
  const err = Math.round(ms - beats[k]);
  taps[k] = err;
  return { k, err };
}

export type Grade = "perfect" | "good" | "early" | "late";
export function gradeOf(err: number): Grade {
  const a = Math.abs(err);
  return a <= 60 ? "perfect" : a <= 130 ? "good" : err < 0 ? "early" : "late";
}

/** Score of one beat, 0–1: half for being together, a quarter each for being on the beat. */
export function beatScore(a: number | null, b: number | null): number {
  const q = (e: number | null) => (e === null ? 0 : Math.max(0, 1 - Math.abs(e) / 220));
  const sync = a !== null && b !== null ? Math.max(0, 1 - Math.abs(a - b) / 160) : 0;
  return 0.5 * sync + 0.25 * (q(a) + q(b));
}

export type Result = {
  /** 0–100 */
  love: number;
  /** Share of beats where both tapped within 80 ms of each other, 0–100. */
  sync: number;
  /** Beats where both were perfect. */
  perfect: number;
  bestStreak: number;
  beats: number;
  /** Each player's average error (ms, + = late) over the beats they hit, and how many they hit. */
  lean: [number, number];
  hits: [number, number];
};

/** The love meter so far, after `upto` beats (all when left out). */
export function score(a: Taps, b: Taps, upto = a.length): Result {
  const n = Math.max(0, Math.min(upto, a.length, b.length));
  let sum = 0;
  let sync = 0;
  let perfect = 0;
  let streak = 0;
  let best = 0;
  for (let k = 0; k < n; k++) {
    sum += beatScore(a[k], b[k]);
    const both = a[k] !== null && b[k] !== null;
    const close = both && Math.abs((a[k] as number) - (b[k] as number)) <= 80;
    if (close) sync++;
    if (both && Math.abs(a[k] as number) <= 60 && Math.abs(b[k] as number) <= 60) perfect++;
    if (close) best = Math.max(best, ++streak);
    else streak = 0;
  }
  const avg = n ? sum / n : 0;
  const lean = (t: Taps): [number, number] => {
    const hit = t.slice(0, n).filter((x): x is number => x !== null);
    return [hit.length ? Math.round(hit.reduce((s, x) => s + x, 0) / hit.length) : 0, hit.length];
  };
  const la = lean(a);
  const lb = lean(b);
  return {
    // a little generous at the top: a good couple should reach "Soulmates"
    love: Math.round(100 * Math.min(1, Math.pow(avg, 0.85) * 1.04)),
    sync: n ? Math.round((100 * sync) / n) : 0,
    perfect,
    bestStreak: best,
    beats: n,
    lean: [la[0], lb[0]],
    hits: [la[1], lb[1]],
  };
}

export type Level = "ice" | "luke" | "warm" | "sparks" | "hot" | "soul";
export const LEVELS: Level[] = ["ice", "luke", "warm", "sparks", "hot", "soul"];
export function levelOf(love: number): Level {
  return love >= 90 ? "soul" : love >= 75 ? "hot" : love >= 60 ? "sparks" : love >= 40 ? "warm" : love >= 20 ? "luke" : "ice";
}

/** Hops as a partner: taps every beat with a small human wobble (and now and then a miss). */
export function hopsTaps(beats: number[], rand: () => number, skill = 0.8): Taps {
  return beats.map(() => {
    if (rand() > 0.94 + skill * 0.05) return null;
    const spread = 40 + (1 - skill) * 140;
    return Math.round((rand() + rand() + rand() - 1.5) * spread);
  });
}

/** Checks a tap list sent by a browser: the right length, numbers inside the window. */
export function cleanTaps(raw: unknown, n: number): Taps | null {
  if (!Array.isArray(raw) || raw.length !== n) return null;
  const out: Taps = [];
  for (const v of raw) {
    if (v === null) out.push(null);
    else if (typeof v === "number" && Number.isFinite(v) && Math.abs(v) <= WINDOW_MS) out.push(Math.round(v));
    else return null;
  }
  return out;
}
