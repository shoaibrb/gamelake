/**
 * Firefly Choir: the garden, the choirs and every rule. Plain TypeScript with no DOM, shared by the browser (Hops' garden when
 * there's no table server) and the tables Worker (online rooms, live.ts), so both judge the same way.
 *
 * Each player is a lead firefly that flies on all the time. The whole garden keeps one beat (`BEAT_S`, counted from the room's
 * start). Blink on the beat and your choir sings: a ring of light (`pulseOf`) that brings in every wild firefly inside it and,
 * if your song is stronger than a rival's (`power`: your streak of beats in a row, a little for size), takes some of their
 * choir. A blink off the beat breaks your streak and mutes you until the next beat has gone (so tapping fast never works). A
 * choir that stops singing slowly drifts apart, and a lead with no choir left that is out-sung is scattered: the end of a run.
 * Everything runs on a fixed step (`STEP`) and its own seeded random, so a room plays the same from the same inputs.
 */
export const SEATS = 16;
/** The garden is a disc of this radius; past `R - EDGE` the hedge turns you back. */
export const R = 2000;
export const EDGE = 200;
export const STEP = 1 / 60;
export const SPEED = 165;
/** Big choirs fly a little slower (so a small one can get away). */
export const SLOW_MAX = 45;
export const TURN = 4.4;
/** The beat: 100 a minute. */
export const BEAT_S = 0.6;
/** How far from the beat a blink still counts, and the closer "perfect" part. Generous on purpose (23 Nov 2026, Shoaib: the
 *  old ±0.13 s felt punishing, phones add their own delay): near the beat counts. */
export const WINDOW = 0.19;
export const PERFECT = 0.07;
/** A blink off the beat hushes you this long (so fast tapping never sings: every off tap starts it again) and costs one step
 *  of your streak, not all of it. */
export const MISS_MUTE = 0.3;
/** Beats you may skip before the streak falls back to zero: you can rest between songs. */
export const REST_BEATS = 4;
/** A new lead starts with this many in its choir. */
export const START_N = 3;
export const STREAK_MAX = 12;
/** The ring a song makes: base radius, more for a long streak and a big choir. */
export const PULSE_BASE = 125;
export const SHIELD_S = 4;
/** Hops never goes after a lead that arrived less than this long ago (a new player's first moments). */
export const GRACE_S = 60;
/** Beats without a song before the choir starts drifting apart (one firefly every 2 beats after that). */
export const DRIFT_AFTER = 6;
/** A scattered lead fades this long before it's gone. */
export const FADE_S = 1.6;
/** Wild fireflies: always this many about, plus up to W_DROP from scattered and drifting choirs (they fade after DROP_S). */
export const W_BASE = 300;
/** A wild one brought in comes back somewhere else after this long, but only while the garden holds fewer than BUDGET
 *  fireflies in all (choirs and wild): there is only so much light to go round, so big choirs grow by out-singing others. */
export const W_BACK_S = 9;
export const BUDGET = 1100;
export const W_DROP = 420;
export const W_MAX = W_BASE + W_DROP;
export const DROP_S = 25;
/** At most this many of a rival's choir change sides in one song. */
const STEAL_MAX = 10;
/** A choir out-sung down to fewer than this scatters (the rest fly to the singer). */
export const SCATTER_UNDER = 3;

export type Ev =
  /** A song: who, where, how far it reached, which wild ones it brought in, perfect, streak after it, table time. */
  | { k: "sing"; v: number; x: number; y: number; r: number; c: number[]; p: 0 | 1; s: number; t: number }
  | { k: "miss"; v: number; t: number }
  | { k: "steal"; v: number; by: number; n: number; t: number }
  | { k: "out"; v: number; by: number; x: number; y: number; t: number }
  | { k: "drift"; v: number; n: number }
  | { k: "spawn"; v: number };

export type Lead = {
  id: number;
  /** Hops flies it (empty seats, leavers, every seat but yours offline). */
  bot: boolean;
  alive: boolean;
  /** Not in the room: a seat nobody holds in a party room with "Fill seats" off. */
  away?: boolean;
  /** Not in the garden at all (scattered, waiting to come back). */
  out: boolean;
  x: number;
  y: number;
  ang: number;
  /** Fireflies in the choir. */
  n: number;
  streak: number;
  /** The last beat sung (index), and until when the lead is muted (engine time) after a blink off the beat. */
  lastBeat: number;
  muteTo: number;
  lastBlink: number;
  /** Beats in a row without a song. */
  quiet: number;
  shield: number;
  /** Seconds since it was scattered, or since it went out. */
  down: number;
  age: number;
  peak: number;
  bestStreak: number;
  sings: number;
  glow: number;
  // Hops' flying and singing
  think: number;
  aim: number;
  skill: number;
  agg: number;
  wx: number;
  wy: number;
  /** When Hops blinks next (engine time), NaN = not planned. */
  planAt: number;
};

export type Game = {
  /** The garden's scale (a party room without bots plays in a smaller one; 1 = the whole garden). */
  z?: number;
  p: Lead[];
  /** Wild fireflies: x, y (x = NaN for an empty slot), life left (Infinity for the base ones). */
  wx: Float64Array;
  wy: Float64Array;
  wl: Float64Array;
  r: number;
  t: number;
  /** The last beat whose window has closed (for the quiet count). */
  beatDone: number;
  ev: Ev[];
  /** Wild slots changed since the last `takeWild`. */
  wCh: Set<number>;
};

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const wrap = (a: number) => ((((a + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) - Math.PI;

/** mulberry32 on the game's own state. */
export function rnd(g: Game) {
  g.r = (g.r + 0x6d2b79f5) | 0;
  let t = g.r;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

function randomSpot(g: Game, inner: number) {
  const a = rnd(g) * Math.PI * 2;
  const d = Math.sqrt(rnd(g)) * inner;
  return [Math.cos(a) * d, Math.sin(a) * d];
}

/** The radius of the garden in play. */
export const gardenR = (g: Pick<Game, "z">) => R * (g.z ?? 1);
/** Wild fireflies and the light the garden holds, fewer in a smaller garden so it's as full as the big one. */
const wildN = (g: Game) => Math.round(W_BASE * (g.z ?? 1) ** 2);
const budgetOf = (g: Game) => BUDGET * (g.z ?? 1) ** 2;

function placeWild(g: Game, k: number) {
  if (k >= wildN(g)) return;
  const [x, y] = randomSpot(g, gardenR(g) - EDGE - 40);
  g.wx[k] = x;
  g.wy[k] = y;
  g.wl[k] = Infinity;
  g.wCh.add(k);
}

function dropWild(g: Game, x: number, y: number) {
  for (let k = W_BASE; k < W_MAX; k++)
    if (Number.isNaN(g.wx[k])) {
      g.wx[k] = x;
      g.wy[k] = y;
      g.wl[k] = DROP_S;
      g.wCh.add(k);
      return;
    }
}

/** How far a song reaches. */
export const pulseOf = (n: number, streak: number, perfect: boolean) =>
  (PULSE_BASE + 5 * Math.sqrt(Math.min(n, 400)) + 8 * Math.min(streak, 8)) * (perfect ? 1.15 : 1);
/** How strong a song is (the stronger of two takes from the other). */
export const power = (n: number, streak: number, perfect = false) => 1 + Math.min(streak, STREAK_MAX) + (perfect ? 0.5 : 0) + Math.log2(1 + n) * 0.15;
export const speedOf = (n: number) => SPEED - Math.min(SLOW_MAX, n * 0.35);
/** The beat nearest a time, and how far off it is (seconds, + = late). */
export function nearestBeat(t: number) {
  const b = Math.round(t / BEAT_S);
  return { b, err: t - b * BEAT_S };
}

export function newGame(seed: number, bots: boolean[], o?: { z?: number; away?: boolean[] }): Game {
  const g: Game = {
    p: [],
    wx: new Float64Array(W_MAX).fill(NaN),
    wy: new Float64Array(W_MAX).fill(NaN),
    wl: new Float64Array(W_MAX).fill(0),
    r: seed | 0,
    t: 0,
    beatDone: -1,
    ev: [],
    wCh: new Set(),
  };
  if (o?.z && o.z < 1) g.z = o.z;
  for (let k = 0; k < W_BASE; k++) placeWild(g, k);
  for (let id = 0; id < SEATS; id++) {
    const k: Lead = {
      id, bot: bots[id] ?? true, alive: false, out: true, x: 0, y: 0, ang: 0, n: START_N, streak: 0, lastBeat: -9, muteTo: 0, lastBlink: -9,
      quiet: 0, shield: 0, down: 0, age: 99, peak: START_N, bestStreak: 0, sings: 0, glow: Math.floor(rnd(g) * 8), think: rnd(g) * 0.2, aim: 0,
      // three of Hops' choirs sing nearly perfectly and go after the biggest choir in the garden
      skill: id % 5 === 4 ? 0.85 + rnd(g) * 0.05 : 0.5 + rnd(g) * 0.4, agg: id % 5 === 4 ? 0.7 : 0.15 + rnd(g) * 0.35, wx: 0, wy: 0, planAt: NaN,
    };
    g.p.push(k);
    if (o?.away?.[id]) {
      k.away = true;
      continue;
    }
    launch(g, k);
    // a room starts with choirs of different sizes, so it looks lived-in from the first second
    k.n = START_N + Math.floor(rnd(g) * rnd(g) * 34);
    k.peak = k.n;
    k.shield = 0;
  }
  return g;
}

/** Put a lead in the garden: somewhere clear, a small choir, a moment of shield. */
export function launch(g: Game, k: Lead) {
  const clearOf = (x: number, y: number) => {
    let d = 1e9;
    for (const o of g.p) if (o !== k && o.alive) d = Math.min(d, Math.hypot(o.x - x, o.y - y));
    return d;
  };
  let best: number[] = [0, 0];
  let bd = -1;
  for (let tries = 0; tries < 12; tries++) {
    const c = randomSpot(g, gardenR(g) * 0.78);
    const d = Math.min(clearOf(c[0], c[1]), 800);
    if (d > bd) {
      bd = d;
      best = c;
    }
    if (d >= 650) break;
  }
  k.x = best[0];
  k.y = best[1];
  k.ang = Math.atan2(-k.y, -k.x) + (rnd(g) - 0.5) * 1.6;
  k.aim = k.ang;
  k.alive = true;
  k.out = false;
  k.away = false;
  k.n = START_N;
  k.peak = START_N;
  k.streak = 0;
  k.bestStreak = 0;
  k.sings = 0;
  k.quiet = 0;
  k.muteTo = 0;
  k.lastBeat = -9;
  k.down = 0;
  k.age = 0;
  k.shield = SHIELD_S;
  k.wx = k.x;
  k.wy = k.y;
  k.think = 0;
  k.planAt = NaN;
  g.ev.push({ k: "spawn", v: k.id });
}

/** A person takes over Hops' lead (or their own comes back): the choir stays, a moment of shield. */
export function takeOver(k: Lead) {
  k.bot = false;
  k.planAt = NaN;
  if (k.alive) k.shield = Math.max(k.shield, SHIELD_S);
}

/**
 * A blink at engine time `at` (a person's comes with the time it was pressed on their screen, see live.ts). On the beat: the
 * choir sings. Off it (or a second blink on a beat already sung, or while muted): the streak breaks and the lead is muted
 * until the next beat has gone by.
 */
export function blink(g: Game, k: Lead, at: number) {
  if (!k.alive) return;
  if (at - k.lastBlink < 0.12) return;
  k.lastBlink = at;
  const { b, err } = nearestBeat(at);
  if (Math.abs(err) > WINDOW || b === k.lastBeat || at < k.muteTo) {
    k.streak = Math.max(0, k.streak - 1);
    k.muteTo = at + MISS_MUTE;
    g.ev.push({ k: "miss", v: k.id, t: round3(at) });
    return;
  }
  const perfect = Math.abs(err) <= PERFECT;
  k.lastBeat = b;
  k.quiet = 0;
  k.streak = Math.min(STREAK_MAX * 4, k.streak + 1);
  k.bestStreak = Math.max(k.bestStreak, k.streak);
  k.sings++;
  sing(g, k, perfect, at);
}

const round3 = (v: number) => Math.round(v * 1000) / 1000;

function sing(g: Game, k: Lead, perfect: boolean, at: number) {
  const r = pulseOf(k.n, k.streak, perfect);
  const r2 = r * r;
  // wild ones inside the ring come in
  const caught: number[] = [];
  for (let s = 0; s < W_MAX; s++) {
    const sx = g.wx[s];
    if (Number.isNaN(sx)) continue;
    const dx = sx - k.x;
    if (dx > r || dx < -r) continue;
    const dy = g.wy[s] - k.y;
    if (dx * dx + dy * dy > r2) continue;
    caught.push(s);
    g.wx[s] = NaN;
    // a base slot waits, then comes back somewhere else
    if (s < W_BASE) g.wl[s] = W_BACK_S * (0.7 + rnd(g) * 0.6);
    g.wCh.add(s);
  }
  k.n += caught.length;
  g.ev.push({ k: "sing", v: k.id, x: Math.round(k.x), y: Math.round(k.y), r: Math.round(r), c: caught, p: perfect ? 1 : 0, s: k.streak, t: round3(at) });
  // rivals inside it whose song is weaker lose some of theirs to you
  if (k.shield > 0) {
    k.peak = Math.max(k.peak, k.n);
    return;
  }
  const mine = power(k.n, k.streak, perfect);
  for (const o of g.p) {
    if (o === k || !o.alive || o.shield > 0) continue;
    const d = Math.hypot(o.x - k.x, o.y - k.y);
    if (d > r) continue;
    // a choir more than twice your size is a big, slow target: an equal song is enough to take from it
    if (power(o.n, o.streak) >= mine + (o.n > k.n * 2 ? 0.75 : 0)) continue;
    const take = Math.min(o.n, STEAL_MAX, Math.max(2, Math.ceil(o.n * 0.14)));
    if (o.n - take < SCATTER_UNDER) {
      // the rest of that choir scatters into the garden (no light is made or lost)
      k.n += take;
      const left = o.n - take;
      for (let i = 0; i < left; i++) {
        const a = rnd(g) * Math.PI * 2;
        dropWild(g, o.x + Math.cos(a) * (30 + rnd(g) * 70), o.y + Math.sin(a) * (30 + rnd(g) * 70));
      }
      o.n = 0;
      scatter(g, o, k, at);
      continue;
    }
    o.n -= take;
    k.n += take;
    g.ev.push({ k: "steal", v: o.id, by: k.id, n: take, t: round3(at) });
  }
  k.peak = Math.max(k.peak, k.n);
}

/** Out-sung with no choir left: the lead goes dark. */
function scatter(g: Game, o: Lead, by: Lead, at: number) {
  o.alive = false;
  o.down = 0;
  o.streak = 0;
  o.planAt = NaN;
  g.ev.push({ k: "out", v: o.id, by: by.id, x: Math.round(o.x), y: Math.round(o.y), t: round3(at) });
}

/** One step. `aims[i]`: where seat i wants to head (null = straight on); `blinks[i]`: blink times pressed since the last step. */
export function step(g: Game, aims: (number | null)[], blinks: number[][], steered: (i: number) => boolean) {
  g.t += STEP;
  for (const k of g.p) {
    if (!k.alive) {
      if (!k.out) {
        k.down += STEP;
        if (k.down >= FADE_S) {
          k.out = true;
          k.down = 0;
        }
      } else if (k.bot && !k.away) {
        k.down += STEP;
        if (k.down > 3) launch(g, k);
      }
      continue;
    }
    if (k.shield > 0) k.shield = Math.max(0, k.shield - STEP);
    k.age += STEP;
    let want: number | null;
    if (steered(k.id)) {
      want = aims[k.id];
      for (const at of blinks[k.id] ?? []) blink(g, k, at);
    } else {
      fly(g, k);
      want = k.aim;
      if (!Number.isNaN(k.planAt) && g.t >= k.planAt) {
        const at = k.planAt;
        k.planAt = NaN;
        blink(g, k, at);
      }
    }
    // the hedge round the garden turns you back
    const d = Math.hypot(k.x, k.y);
    const GR = gardenR(g);
    if (d > GR - EDGE) {
      const home = Math.atan2(-k.y, -k.x);
      const f = clamp((d - (GR - EDGE)) / EDGE, 0, 1);
      want = want === null ? home : want + wrap(home - want) * f;
    }
    if (want !== null) k.ang += clamp(wrap(want - k.ang), -TURN * STEP, TURN * STEP);
    const sp = speedOf(k.n);
    k.x += Math.cos(k.ang) * sp * STEP;
    k.y += Math.sin(k.ang) * sp * STEP;
    if (d > GR) {
      k.x *= GR / d;
      k.y *= GR / d;
    }
  }
  // a beat's window has closed: who didn't sing it
  const closed = Math.floor((g.t - WINDOW) / BEAT_S);
  if (closed > g.beatDone) {
    g.beatDone = closed;
    for (const k of g.p) {
      if (!k.alive) continue;
      if (k.lastBeat === closed) continue;
      k.quiet++;
      if (k.quiet >= REST_BEATS) k.streak = 0;
      // a choir left quiet drifts apart, one firefly every other beat
      if (k.quiet >= DRIFT_AFTER && (k.quiet - DRIFT_AFTER) % 2 === 0 && k.n > SCATTER_UNDER && k.shield <= 0) {
        // a big choir drifts faster
        const n = Math.min(k.n - SCATTER_UNDER, Math.max(1, Math.floor(k.n * 0.03)));
        k.n -= n;
        for (let i = 0; i < n; i++) {
          const a = rnd(g) * Math.PI * 2;
          dropWild(g, k.x + Math.cos(a) * (40 + rnd(g) * 40), k.y + Math.sin(a) * (40 + rnd(g) * 40));
        }
        g.ev.push({ k: "drift", v: k.id, n });
      }
    }
    // Hops plans his next blink, for the beat after the one just closed
    for (const k of g.p) if (k.alive && (k.bot || !steered(k.id))) plan(g, k, closed + 2);
  }
  // brought-in base fireflies come back somewhere else, while the garden has room for them
  let total = -1;
  const wn = wildN(g);
  for (let s = 0; s < wn; s++) {
    if (!Number.isNaN(g.wx[s])) continue;
    g.wl[s] -= STEP;
    if (g.wl[s] > 0) continue;
    if (total < 0) total = lightIn(g);
    if (total >= budgetOf(g)) {
      g.wl[s] = 1 + rnd(g) * 2;
      continue;
    }
    placeWild(g, s);
    total++;
  }
  // dropped fireflies fade
  for (let s = W_BASE; s < W_MAX; s++) {
    if (Number.isNaN(g.wx[s])) continue;
    g.wl[s] -= STEP;
    if (g.wl[s] <= 0) {
      g.wx[s] = NaN;
      g.wCh.add(s);
    }
  }
}

/** Every firefly in the garden: in choirs and wild. */
export function lightIn(g: Game) {
  let n = 0;
  for (const k of g.p) if (k.alive) n += k.n;
  for (let s = 0; s < W_MAX; s++) if (!Number.isNaN(g.wx[s])) n++;
  return n;
}

/** A seat nobody holds in a party room without bots (on), or someone sitting down in it (off): an away lead is out of the
 *  garden, choir and all; coming back launches it. */
export function setAway(g: Game, k: Lead, on: boolean) {
  if (!on) {
    if (k.away) launch(g, k);
    return;
  }
  if (k.away) return;
  k.away = true;
  k.alive = false;
  k.out = true;
  k.down = 0;
}

/** A scattered person waits for Play again; then their lead comes back somewhere clear. */
export function respawn(g: Game, k: Lead) {
  if (k.alive) return;
  launch(g, k);
}

export function takeEvents(g: Game): Ev[] {
  const e = g.ev;
  g.ev = [];
  return e;
}

/** Wild slots changed since the last call, as [slot, x, y] (x = 1e9 for an empty slot). */
export function takeWild(g: Game): number[] {
  const out: number[] = [];
  g.wCh.forEach((k) => out.push(k, Number.isNaN(g.wx[k]) ? 1e9 : Math.round(g.wx[k]), Math.round(g.wy[k])));
  g.wCh.clear();
  return out;
}

/** Every wild firefly as it is now, [slot, x, y] for the full slots. */
export function allWild(g: Game): number[] {
  const out: number[] = [];
  for (let k = 0; k < W_MAX; k++) if (!Number.isNaN(g.wx[k])) out.push(k, Math.round(g.wx[k]), Math.round(g.wy[k]));
  return out;
}

/* ---------------- Hops ---------------- */

/** Wild fireflies within `r` of a point (a rough count, for choosing where to fly and when to sing). */
function wildNear(g: Game, x: number, y: number, r: number) {
  let n = 0;
  const r2 = r * r;
  for (let s = 0; s < W_MAX; s++) {
    const sx = g.wx[s];
    if (Number.isNaN(sx) || Math.abs(sx - x) > r) continue;
    const dy = g.wy[s] - y;
    if ((sx - x) ** 2 + dy * dy <= r2) n++;
  }
  return n;
}

/** Hops sings most beats, on time as well as his skill allows; now and then he slips (and is muted a beat, like anyone). */
function plan(g: Game, k: Lead, beat: number) {
  if (!Number.isNaN(k.planAt)) return;
  const worth = wildNear(g, k.x, k.y, pulseOf(k.n, k.streak, false) * 0.95) > 0 || g.p.some((o) => o !== k && o.alive && Math.hypot(o.x - k.x, o.y - k.y) < 260);
  // keeping a streak going is worth a blink even with nothing in reach
  if (!worth && rnd(g) > 0.55 + k.skill * 0.35) return;
  const hit = rnd(g) < k.skill;
  const spread = hit ? 0.02 + (1 - k.skill) * 0.09 : WINDOW + 0.03 + rnd(g) * 0.12;
  const err = (rnd(g) * 2 - 1) * spread;
  k.planAt = beat * BEAT_S + (hit ? clamp(err, -WINDOW * 0.95, WINDOW * 0.95) : Math.sign(err || 1) * Math.max(Math.abs(err), WINDOW + 0.02));
}

function nearestWild(g: Game, k: Lead, within: number) {
  let best = -1;
  let bd = within * within;
  for (let s = 0; s < W_MAX; s++) {
    const sx = g.wx[s];
    if (Number.isNaN(sx)) continue;
    const dx = sx - k.x;
    const dy = g.wy[s] - k.y;
    const ahead = Math.cos(Math.atan2(dy, dx) - k.ang);
    const d = (dx * dx + dy * dy) * (1.6 - ahead * 0.6) * (s >= W_BASE ? 0.6 : 1);
    if (d < bd) {
      bd = d;
      best = s;
    }
  }
  return best;
}

/** Decide where Hops' lead heads: away from a stronger choir close by, at a weaker one, else toward wild fireflies. */
function fly(g: Game, k: Lead) {
  k.think -= STEP;
  if (k.think > 0) return;
  k.think = 0.16 + rnd(g) * 0.16;
  const noise = (rnd(g) - 0.5) * 0.5 * (1 - k.skill);
  const mine = power(k.n, k.streak);
  // 1. danger: a stronger choir closing in
  let threat: Lead | null = null;
  let td = 1e9;
  for (const o of g.p) {
    if (o === k || !o.alive || o.shield > 0) continue;
    const d = Math.hypot(o.x - k.x, o.y - k.y);
    if (d > 360 || power(o.n, o.streak) <= mine + 0.5) continue;
    if (d < td) {
      td = d;
      threat = o;
    }
  }
  if (threat && rnd(g) < 0.5 + k.skill * 0.45) {
    k.aim = Math.atan2(k.y - threat.y, k.x - threat.x) + noise;
    return;
  }
  // 2. the best singers go after the biggest choir in the garden
  if (k.skill > 0.93 && k.streak >= 4) {
    let big: Lead | null = null;
    for (const o of g.p) if (o !== k && o.alive && o.shield <= 0 && o.age >= GRACE_S && o.n > k.n && (!big || o.n > big.n)) big = o;
    if (big && Math.hypot(big.x - k.x, big.y - k.y) < 1400) {
      k.aim = Math.atan2(big.y - k.y, big.x - k.x) + noise;
      return;
    }
  }
  // 3. a weaker choir within reach, if he's feeling bold
  if (rnd(g) < k.agg) {
    let tgt: Lead | null = null;
    let best = 420;
    for (const o of g.p) {
      if (o === k || !o.alive || o.shield > 0 || o.age < GRACE_S) continue;
      if (power(o.n, o.streak) >= mine - 0.3) continue;
      const d = Math.hypot(o.x - k.x, o.y - k.y) - o.n * 3;
      if (d < best) {
        best = d;
        tgt = o;
      }
    }
    if (tgt) {
      k.aim = Math.atan2(tgt.y - k.y, tgt.x - k.x) + noise * 1.4;
      return;
    }
  }
  // 4. wild fireflies, else wander
  const w = nearestWild(g, k, 650);
  if (w >= 0) k.aim = Math.atan2(g.wy[w] - k.y, g.wx[w] - k.x) + noise;
  else {
    if (Math.hypot(k.wx - k.x, k.wy - k.y) < 120) [k.wx, k.wy] = randomSpot(g, gardenR(g) * 0.7);
    k.aim = Math.atan2(k.wy - k.y, k.wx - k.x) + noise;
  }
}
