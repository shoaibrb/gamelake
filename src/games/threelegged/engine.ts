/**
 * Three-Legged Dash: pairs race with their inner legs tied together. Plain TypeScript, deterministic (shared by the browser
 * and the tables Worker).
 *
 * The race runs to a beat. Beats alternate TIE (the tied inner legs step) and OUT (both outer legs step), and both partners
 * tap their Step on every beat. A beat is judged once its window has closed:
 * - both on the beat and with each other → a stride (full speed, the "in step" streak grows);
 * - both tapped but a little off → a wobble (slower, the streak ends);
 * - someone missed or tapped twice → a trip; two trips in a row and the pair tumbles (down for a moment).
 * Hurdles stand across every lane: both partners press Jump within `JUMP_SYNC` of each other while coming up to one, or
 * the pair runs into it and tumbles. A race is a few hundred beats at most; a cup is three races.
 *
 * Times are in ms on the race clock (0 = the countdown starts; the first beat that counts is `beatAt(r, 0)`).
 */

export const LANES = 4;
export const RUNNERS = LANES * 2;
/** Race clock step. */
export const STEP_MS = 1000 / 60;
/** A tap within this of the beat counts at all; within `PERFECT_MS` it's on the beat. */
export const WINDOW_MS = 190;
export const PERFECT_MS = 85;
/** Both partners' taps within this of each other: in step. */
export const SYNC_MS = 95;
/** Both Jumps within this of each other make a jump. */
export const JUMP_SYNC = 260;
/** Air time and the slowest speed a jump keeps (share of top speed). */
export const AIR_MS = 640;
/** How long a tumble keeps the pair down. */
export const DOWN_MS = 1150;
export const CRASH_MS = 1350;
/** Metres a pair covers per beat at full speed. */
export const STRIDE = 1.32;
/** Beats of countdown before the first beat that counts. */
export const COUNT_IN = 4;
/** Hurdles: the pair's front reaches one at x; a jump has to be in the air then. Coming-up zone shown from this far. */
export const APPROACH = 3.2;

export type Diff = "easy" | "medium" | "hard";
export type CourseDef = { id: string; len: number; bpm: Record<Diff, number>; hurdles: number[] };

/** The cup: three races, longer and with more hurdles each time. */
export const COURSES: CourseDef[] = [
  { id: "warmup", len: 40, bpm: { easy: 88, medium: 100, hard: 112 }, hurdles: [24] },
  { id: "hurdles", len: 60, bpm: { easy: 94, medium: 108, hard: 122 }, hurdles: [16, 30, 44] },
  { id: "final", len: 80, bpm: { easy: 100, medium: 116, hard: 132 }, hurdles: [14, 26, 38, 50, 62, 72] },
];
/** Cup points per place. */
export const POINTS = [4, 3, 2, 1];

/** Hops' pairs (and Hops as a partner) by difficulty: timing spread (ms), chance to miss a beat, chance to clear a hurdle. */
const BOT: Record<Diff, { sd: number; miss: number; hop: number }> = {
  easy: { sd: 84, miss: 0.07, hop: 0.7 },
  medium: { sd: 62, miss: 0.045, hop: 0.84 },
  hard: { sd: 44, miss: 0.022, hop: 0.92 },
};
/** Hops partnering a person keeps good time whatever the difficulty. */
const PARTNER = { sd: 22, miss: 0.004, hop: 1 };

export type Res = "step" | "wobble" | "trip" | "jump";
export type BeatMark = { k: number; e: [number | null, number | null]; res: Res };

export type Pair = {
  lane: number;
  /** Metres run, speed (m/s), speed it heads for. */
  x: number;
  v: number;
  target: number;
  /** Time left in the air / down (ms), and the jump's length for the picture. */
  air: number;
  down: number;
  /** Beats judged so far (index of the next one), the streak, the longest streak, beats in step, beats judged. */
  next: number;
  combo: number;
  best: number;
  good: number;
  total: number;
  trips: number;
  /** Last beats judged (newest last), for the step track. */
  hist: BeatMark[];
  /** Hurdles passed (index of the next one) and hurdles knocked over. */
  hurdle: number;
  knocked: number;
  /** Finish time on the race clock (ms) or -1. */
  fin: number;
  /** The hurdle a Hops pair has already decided about. */
  tried: number;
  /** A jump pressed early for this hurdle: it takes off when the hurdle is mid-jump (−1 = none). */
  hold: number;
  /** Which runners are bots (bit 0 = the near partner, bit 1 = the far one). */
  bots: number;
  /** The pair's last moment for the picture: "step" | "wobble" | "trip" | "jump" | "crash" | "tumble", and when. */
  fx: string;
  fxAt: number;
};

export type Race = {
  course: CourseDef;
  diff: Diff;
  bpm: number;
  beatMs: number;
  t: number;
  pairs: Pair[];
  /** Per runner: taps and jump presses not judged yet (race clock ms). */
  taps: number[][];
  jumps: number[][];
  /** Seed state for the bots. */
  seed: number;
  /** Judging waits this long past a beat's window (online: reports still on their way). */
  grace: number;
  done: boolean;
  events: string[];
};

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
/** A deterministic number in [0, 1) for (seed, a, b, c): bots don't depend on the order things are stepped in. */
export function hash01(seed: number, a: number, b: number, c = 0) {
  let h = (seed ^ Math.imul(a + 1, 0x9e3779b1) ^ Math.imul(b + 7, 0x85ebca6b) ^ Math.imul(c + 13, 0xc2b2ae35)) >>> 0;
  h = Math.imul(h ^ (h >>> 16), 0x7feb352d);
  h = Math.imul(h ^ (h >>> 15), 0x846ca68b);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
const gauss = (u: number, v: number) => Math.sqrt(-2 * Math.log(Math.max(1e-9, u))) * Math.cos(2 * Math.PI * v);

export const beatAt = (r: Race, k: number) => (COUNT_IN + k) * r.beatMs;
/** Index of the beat nearest to race time t (may be negative during the count-in). */
export const beatNear = (r: Race, t: number) => Math.round(t / r.beatMs) - COUNT_IN;
export const topSpeed = (r: Race) => (STRIDE * r.bpm) / 60;
/** TIE on even beats, OUT on odd ones. */
export const isTie = (k: number) => k % 2 === 0;

/** `bots`: per lane, which of its two runners Hops plays (3 = a whole Hops pair). */
export function newRace(courseIdx: number, diff: Diff, bots: number[], seed: number, grace = 0): Race {
  const course = COURSES[Math.max(0, Math.min(COURSES.length - 1, courseIdx))];
  const bpm = course.bpm[diff];
  const pairs: Pair[] = Array.from({ length: LANES }, (_, lane) => ({
    lane,
    x: 0,
    v: 0,
    target: 0,
    air: 0,
    down: 0,
    next: 0,
    combo: 0,
    best: 0,
    good: 0,
    total: 0,
    trips: 0,
    hist: [],
    hurdle: 0,
    knocked: 0,
    fin: -1,
    tried: -1,
    hold: -1,
    bots: bots[lane] ?? 3,
    fx: "",
    fxAt: 0,
  }));
  return { course, diff, bpm, beatMs: 60000 / bpm, t: 0, pairs, taps: Array.from({ length: RUNNERS }, () => []), jumps: Array.from({ length: RUNNERS }, () => []), seed: seed >>> 0, grace, done: false, events: [] };
}

/** A person's Step tap (runner = lane × 2 + 0 near / 1 far). */
export function tap(r: Race, runner: number, t: number) {
  if (runner < 0 || runner >= RUNNERS || !Number.isFinite(t)) return;
  const q = r.taps[runner];
  if (q.length < 24) q.push(t);
}
export function jump(r: Race, runner: number, t: number) {
  if (runner < 0 || runner >= RUNNERS || !Number.isFinite(t)) return;
  const q = r.jumps[runner];
  if (q.length < 8) q.push(t);
}

const botOf = (r: Race, p: Pair) => (p.bots === 3 ? BOT[r.diff] : PARTNER);

/** The bot runner's tap for beat k as an offset from the beat (ms), or null for a miss (the same every time it's asked). */
function botTap(r: Race, p: Pair, who: 0 | 1, k: number): number | null {
  const b = botOf(r, p);
  if (hash01(r.seed, p.lane * 2 + who, k, 1) < b.miss) return null;
  // a pair's two bots drift a little together, so a Hops pair keeps in step with itself
  const shared = gauss(hash01(r.seed, p.lane, k, 2), hash01(r.seed, p.lane, k, 3)) * b.sd * 0.6;
  const own = gauss(hash01(r.seed, p.lane * 2 + who, k, 4), hash01(r.seed, p.lane * 2 + who, k, 5)) * b.sd * 0.55;
  return shared + own;
}

/** Closest tap to `at` in a runner's queue within the window; taps before the window are dropped. */
function takeTap(q: number[], at: number): { e: number | null; extra: boolean } {
  let best = -1;
  let n = 0;
  for (let i = 0; i < q.length; i++) {
    const d = q[i] - at;
    if (d < -WINDOW_MS || d > WINDOW_MS) continue;
    n++;
    if (best < 0 || Math.abs(d) < Math.abs(q[best] - at)) best = i;
  }
  const e = best >= 0 ? q[best] - at : null;
  // drop everything up to the end of this window (those taps belonged to this beat or to none)
  for (let i = q.length - 1; i >= 0; i--) if (q[i] <= at + WINDOW_MS) q.splice(i, 1);
  return { e, extra: n > 1 };
}

function judge(r: Race, p: Pair, k: number) {
  const at = beatAt(r, k);
  const es: [number | null, number | null] = [null, null];
  let extra = false;
  for (const who of [0, 1] as const) {
    if (p.bots & (1 << who)) es[who] = botTap(r, p, who, k);
    else {
      const got = takeTap(r.taps[p.lane * 2 + who], at);
      es[who] = got.e;
      extra ||= got.extra;
    }
  }
  if (p.down > 0 || p.air > 0 || p.fin >= 0) {
    p.hist.push({ k, e: es, res: p.air > 0 ? "jump" : "trip" });
    if (p.hist.length > 6) p.hist.shift();
    return;
  }
  const top = topSpeed(r);
  const [a, b] = es;
  let res: Res;
  if (a !== null && b !== null && !extra && Math.abs(a) <= PERFECT_MS && Math.abs(b) <= PERFECT_MS && Math.abs(a - b) <= SYNC_MS) res = "step";
  else if (a !== null && b !== null) res = "wobble";
  else res = "trip";
  p.total++;
  if (res === "step") {
    p.good++;
    p.combo++;
    p.best = Math.max(p.best, p.combo);
    p.trips = 0;
    p.target = top * (1 + Math.min(p.combo, 12) * 0.012);
  } else if (res === "wobble") {
    p.combo = 0;
    p.trips = 0;
    p.target = top * 0.62;
  } else {
    p.combo = 0;
    p.trips++;
    p.target = top * 0.22;
    if (p.trips >= 2) {
      p.trips = 0;
      p.down = DOWN_MS;
      p.v = 0;
      p.target = 0;
      p.fx = "tumble";
      p.fxAt = r.t;
      r.events.push(`tumble${p.lane}`);
    }
  }
  if (p.down <= 0) {
    p.fx = res;
    p.fxAt = r.t;
  }
  r.events.push(`${res}${p.lane}`);
  p.hist.push({ k, e: es, res });
  if (p.hist.length > 6) p.hist.shift();
}

/** Jumps: both partners' presses within JUMP_SYNC (Hops partners press with the person; Hops pairs jump on their own). */
function jumps(r: Race, p: Pair) {
  const qa = r.jumps[p.lane * 2];
  const qb = r.jumps[p.lane * 2 + 1];
  const nextH = r.course.hurdles[p.hurdle];
  const dist = nextH === undefined ? Infinity : nextH - p.x;
  if (p.bots === 3) {
    // a Hops pair jumps when the hurdle is close; sometimes it misjudges and runs into it
    if (p.air <= 0 && p.down <= 0 && p.tried !== p.hurdle && dist < 1.25 && dist > 0.25) {
      p.tried = p.hurdle;
      // a miss runs on into the hurdle (the crash in step())
      if (hash01(r.seed, p.lane, p.hurdle, 9) < BOT[r.diff].hop) launch(r, p);
    }
    qa.length = 0;
    qb.length = 0;
    return;
  }
  if (p.bots) {
    // a Hops partner jumps with the person (a little after them)
    const q = p.bots & 1 ? qb : qa;
    const mine = p.bots & 1 ? qa : qb;
    for (const t of q) if (!mine.some((m) => Math.abs(m - t - 90) < 1)) mine.push(t + 90);
  }
  // drop presses that are too old to pair up
  const old = r.t - r.grace - JUMP_SYNC - 40;
  for (const q of [qa, qb]) for (let i = q.length - 1; i >= 0; i--) if (q[i] < old) q.splice(i, 1);
  for (let i = 0; i < qa.length; i++) {
    const j = qb.findIndex((t) => Math.abs(t - qa[i]) <= JUMP_SYNC);
    if (j < 0) continue;
    const at = Math.max(qa[i], qb[j]);
    qa.splice(i, 1);
    qb.splice(j, 1);
    if (p.air <= 0 && p.down <= 0 && p.fin < 0) {
      // a jump pressed while the hurdle is coming up but still too far to clear waits and takes off over it
      // (21 Nov 2026, Shoaib: the jump felt too short; the skill is jumping together, not guessing the take-off spot)
      if (dist <= APPROACH && dist > reach(r)) p.hold = p.hurdle;
      else {
        // online the presses arrive late: the jump starts when they were pressed, as far as it still can
        const late = Math.max(0, r.t - at);
        launch(r, p, Math.min(late, AIR_MS * 0.5));
      }
    }
    break;
  }
}

/** Metres a jump carries the pair. */
const reach = (r: Race) => topSpeed(r) * 0.95 * (AIR_MS / 1000);

function launch(r: Race, p: Pair, late = 0) {
  p.hold = -1;
  const top = topSpeed(r);
  p.air = AIR_MS - late;
  p.v = Math.max(p.v, top * 0.95);
  p.target = Math.max(p.target, top * 0.95);
  p.fx = "jump";
  p.fxAt = r.t - late;
  r.events.push(`jump${p.lane}`);
}

export function step(r: Race) {
  if (r.done) return;
  r.events = [];
  r.t += STEP_MS;
  const dt = STEP_MS / 1000;
  const top = topSpeed(r);
  for (const p of r.pairs) {
    // judge every beat whose window (and the grace) has passed
    while (beatAt(r, p.next) + WINDOW_MS + r.grace <= r.t) {
      judge(r, p, p.next);
      p.next++;
    }
    jumps(r, p);
    if (p.fin >= 0) {
      p.v = Math.max(0, p.v - 6 * dt);
      p.x += p.v * dt;
      continue;
    }
    if (p.down > 0) {
      p.down -= STEP_MS;
      p.v = 0;
      if (p.down <= 0) {
        p.down = 0;
        p.target = top * 0.4;
      }
      continue;
    }
    if (p.air > 0) p.air -= STEP_MS;
    else {
      const k = p.target > p.v ? 3.2 : 4.5;
      p.v += (p.target - p.v) * Math.min(1, k * dt);
      // with no beats judged for a while (nobody tapping), the pair slows to a stop
      p.target *= Math.pow(0.55, dt);
    }
    // a held jump takes off with the hurdle in the middle of the leap
    if (p.hold >= 0 && p.hold === p.hurdle && p.air <= 0 && r.course.hurdles[p.hurdle] - p.x <= reach(r) / 2) launch(r, p);
    const nx = p.x + p.v * dt;
    const h = r.course.hurdles[p.hurdle];
    if (h !== undefined && nx >= h - 0.05) {
      if (p.air > 0 || p.x >= h) {
        p.hurdle++;
        r.events.push(`clear${p.lane}`);
      } else {
        // ran into it: the hurdle goes over and the pair with it
        p.x = h - 0.35;
        p.v = 0;
        p.target = 0;
        p.down = CRASH_MS;
        p.combo = 0;
        p.knocked |= 1 << p.hurdle;
        p.hurdle++;
        p.fx = "crash";
        p.fxAt = r.t;
        r.events.push(`crash${p.lane}`);
        continue;
      }
    }
    p.x = nx;
    if (p.x >= r.course.len) {
      p.fin = r.t - ((p.x - r.course.len) / Math.max(0.1, p.v)) * 1000;
      r.events.push(`fin${p.lane}`);
    }
  }
  const people = r.pairs.filter((p) => p.bots !== 3);
  const lastHuman = Math.max(...people.map((p) => p.fin));
  const allPeople = people.length > 0 && people.every((p) => p.fin >= 0);
  const all = r.pairs.every((p) => p.fin >= 0);
  // ends when everyone has finished, or 2.5 s after the last pair of people did (Hops' pairs still running are placed by
  // distance); 6 minutes at most
  if (all || (allPeople && r.t - lastHuman > 2500) || r.t > 360000) {
    r.done = true;
    r.events.push("done");
  }
}

/** Places (0 = first) by finish time, then by distance for pairs still running. */
export function places(r: Race): number[] {
  const order = r.pairs
    .map((p, i) => ({ i, key: p.fin >= 0 ? p.fin : 1e9 - p.x * 1000 }))
    .sort((a, b) => a.key - b.key)
    .map((o) => o.i);
  const out = Array(r.pairs.length).fill(0);
  order.forEach((i, k) => (out[i] = k));
  return out;
}

/** In step: share of beats judged as strides (0–100). */
export const inStep = (p: Pair) => (p.total ? Math.round((p.good / p.total) * 100) : 0);

/** The run of beats around now for the step track: k from the last judged to a few ahead. */
export function upcoming(r: Race, n = 7): number[] {
  const k0 = Math.max(0, beatNear(r, r.t));
  return Array.from({ length: n }, (_, i) => k0 + i);
}
