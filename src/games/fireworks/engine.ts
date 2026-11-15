/**
 * Fireworks Countdown: tap the night sky to launch rockets. A rocket bursts where you tapped and leaves a
 * glowing ring that widens and fades; burst the next rocket inside a ring that's still glowing and the chain
 * (combo) grows. Chains fill the Big one meter: a giant gold shell that chains every ring in the sky.
 * Every show ends with a 10-second countdown finale (taps are gold and score double); Midnight mode counts
 * down to the visitor's own New Year.
 *
 * All positions are in world units: the sky is WORLD_W wide and `h` tall (h follows the canvas' shape).
 * Pure logic, no drawing: draw.ts paints this state.
 */

export type Level = "easy" | "medium" | "hard";
export type Mode = Level | "midnight";

export const WORLD_W = 400;
/** Seconds of a show (Midnight mode runs to the real midnight instead, or a practice minute). */
export const SHOW_SECS = 60;
/** The finale: the last seconds before the end are a big countdown; taps are gold and score double. */
export const FINALE_SECS = 10;
/** A rocket's flight from the rooftops to the tap. */
export const FLIGHT = 0.55;
/** At most this many rockets in the air at once (no spamming the sky). */
export const MAX_AIR = 3;

/** How long a ring glows, how wide it grows, and how close to its glowing edge a burst must land, per level. */
export const RING: Record<Level, { life: number; r: number; band: number }> = {
  easy: { life: 1.8, r: 90, band: 20 },
  medium: { life: 1.5, r: 80, band: 15 },
  hard: { life: 1.25, r: 72, band: 11 },
};
/** The chain's multiplier stops growing here. */
export const MAX_LINK = 10;
/** Points: a lone burst, then each link of a chain is worth LINK × its place in the chain. */
export const LONE = 5;
export const LINK = 8;
/** Each chain link fills this much of the Big one meter (0–1). */
export const METER_PER_LINK = 0.07;
/** The Big one: its ring, and points per ring it swallows. */
export const BIG_R = 190;
export const BIG_PER_RING = 50;

/** Firework colours, by chain step (the chain climbs through them). */
export const HUES = ["#FFD36B", "#FF5FA2", "#5FE3FF", "#C8F53B", "#B48CFF", "#FF8A57"];

export type Rocket = { id: number; x: number; y: number; t: number; big: boolean; gold: boolean };
export type Ring = { id: number; x: number; y: number; age: number; life: number; r: number; hue: string; link: number; big: boolean; used: boolean };
export type Burst = { x: number; y: number; ring: Ring; points: number; link: number; chained: boolean; big: boolean };

export type State = {
  level: Level;
  mode: Mode;
  /** Sky height in world units. */
  h: number;
  /** Seconds played. */
  time: number;
  /** Seconds left in the show (to midnight in Midnight mode). */
  left: number;
  score: number;
  /** The current chain (1 = a lone burst). */
  combo: number;
  bestCombo: number;
  bursts: number;
  chains: number;
  meter: number;
  bigs: number;
  rockets: Rocket[];
  rings: Ring[];
  seq: number;
  over: boolean;
};

export function newShow(mode: Mode, h: number, secs = SHOW_SECS): State {
  const level: Level = mode === "midnight" ? "medium" : mode;
  return {
    level,
    mode,
    h,
    time: 0,
    left: secs,
    score: 0,
    combo: 0,
    bestCombo: 0,
    bursts: 0,
    chains: 0,
    meter: 0,
    bigs: 0,
    rockets: [],
    rings: [],
    seq: 1,
    over: false,
  };
}

export const inFinale = (st: State) => !st.over && st.left <= FINALE_SECS;
/** Rockets launch from the rooftops; taps lower than this are lifted to it. */
export const roofY = (h: number) => h - 70;

/** A ring's radius now (eases out, so it opens fast and then hangs in the sky). */
export function ringRadius(g: Ring): number {
  const k = Math.min(1, g.age / g.life);
  return g.r * (1 - (1 - k) * (1 - k) * (1 - k));
}
/** Where to aim at a ring so the rocket bursts on its edge: its radius when the rocket gets there. */
export function ringRadiusIn(g: Ring, secs: number): number {
  const k = Math.min(1, (g.age + secs) / g.life);
  return g.r * (1 - (1 - k) * (1 - k) * (1 - k));
}
/** A ring still catches rockets while it glows. */
export const ringAlive = (g: Ring) => g.age < g.life;

/** Launch a rocket at a point of the sky. Returns false when too many are already up. */
export function launch(st: State, x: number, y: number, big = false): boolean {
  if (st.over) return false;
  if (!big && st.rockets.filter((r) => !r.big).length >= MAX_AIR) return false;
  const top = 40;
  st.rockets.push({
    id: st.seq++,
    x: Math.max(16, Math.min(WORLD_W - 16, x)),
    y: Math.max(top, Math.min(roofY(st.h) - 40, y)),
    t: 0,
    big,
    gold: big || inFinale(st),
  });
  return true;
}

/** Fire the Big one (needs a full meter): straight up the middle of the sky. */
export function fireBig(st: State): boolean {
  if (st.meter < 1 || st.over) return false;
  st.meter = 0;
  st.bigs++;
  return launch(st, WORLD_W / 2, st.h * 0.36, true);
}

/** Burst a rocket where it is. */
function burst(st: State, rk: Rocket): Burst {
  const lv = RING[st.level];
  const finale = inFinale(st);
  st.bursts++;
  if (rk.big) {
    const swallowed = st.rings.filter((g) => ringAlive(g) && !g.used).length;
    const pts = Math.max(1, swallowed) * BIG_PER_RING * (finale ? 2 : 1);
    st.score += pts;
    st.combo += swallowed;
    st.bestCombo = Math.max(st.bestCombo, st.combo);
    for (const g of st.rings) if (ringAlive(g)) g.used = true;
    const ring: Ring = { id: st.seq++, x: rk.x, y: rk.y, age: 0, life: lv.life * 1.6, r: BIG_R, hue: "#FFD36B", link: st.combo, big: true, used: true };
    st.rings.push(ring);
    return { x: rk.x, y: rk.y, ring, points: pts, link: st.combo, chained: swallowed > 0, big: true };
  }
  // a ring still glowing whose edge this rocket burst on (each ring links the chain once)
  let hit: Ring | null = null;
  for (const g of st.rings) {
    if (!ringAlive(g) || g.used) continue;
    const d = Math.hypot(g.x - rk.x, g.y - rk.y);
    if (Math.abs(d - ringRadius(g)) <= lv.band && (!hit || g.link > hit.link)) hit = g;
  }
  let pts: number;
  if (hit) {
    hit.used = true;
    st.combo = hit.link + 1;
    pts = LINK * Math.min(st.combo, MAX_LINK);
    st.chains++;
    st.meter = Math.min(1, st.meter + METER_PER_LINK);
  } else {
    st.combo = 1;
    pts = LONE;
  }
  if (finale) pts *= 2;
  st.score += pts;
  st.bestCombo = Math.max(st.bestCombo, st.combo);
  const ring: Ring = {
    id: st.seq++,
    x: rk.x,
    y: rk.y,
    age: 0,
    life: lv.life,
    r: lv.r,
    hue: rk.gold ? "#FFD36B" : HUES[(st.combo - 1) % HUES.length],
    link: st.combo,
    big: false,
    used: false,
  };
  st.rings.push(ring);
  return { x: rk.x, y: rk.y, ring, points: pts, link: st.combo, chained: !!hit, big: false };
}

/** Move the show on by dt seconds. Returns the bursts that happened. */
export function step(st: State, dt: number): Burst[] {
  if (st.over) return [];
  st.time += dt;
  st.left = Math.max(0, st.left - dt);
  const out: Burst[] = [];
  for (const g of st.rings) g.age += dt;
  st.rings = st.rings.filter((g) => g.age < g.life + 0.6);
  const flying: Rocket[] = [];
  for (const rk of st.rockets) {
    rk.t += dt / (rk.big ? FLIGHT * 1.5 : FLIGHT);
    if (rk.t >= 1) out.push(burst(st, rk));
    else flying.push(rk);
  }
  st.rockets = flying;
  if (st.left <= 0) st.over = true;
  return out;
}

/** Where a rocket is now (it curves a little on the way up). */
export function rocketPos(st: State, rk: Rocket): { x: number; y: number } {
  const x0 = rk.big ? WORLD_W / 2 : WORLD_W / 2 + (rk.x - WORLD_W / 2) * 0.55;
  const y0 = roofY(st.h) + 30;
  const k = 1 - (1 - rk.t) * (1 - rk.t);
  return { x: x0 + (rk.x - x0) * k, y: y0 + (rk.y - y0) * k };
}

/** Stars for a show, by level (tuned with a simulated player: a casual one gets 2, a sharp one 3). */
export const STAR_AT: Record<Level, [number, number, number]> = {
  easy: [600, 1600, 3000],
  medium: [500, 1400, 2700],
  hard: [400, 1200, 2300],
};
export function stars(level: Level, score: number): number {
  const [a, b, c] = STAR_AT[level];
  return score >= c ? 3 : score >= b ? 2 : score >= a ? 1 : 0;
}

/**
 * Teach me: the ring worth aiming at now, one that will still glow when a rocket gets there.
 * Prefers the longest chain, then the most glow left.
 */
export function coachTarget(st: State): Ring | null {
  let best: Ring | null = null;
  let bestKey = -1;
  for (const g of st.rings) {
    if (g.big || g.used) continue;
    const leftAfter = g.life - g.age - FLIGHT;
    if (leftAfter < 0.12) continue;
    const key = g.link * 10 + leftAfter;
    if (key > bestKey) {
      bestKey = key;
      best = g;
    }
  }
  return best;
}

/** Seconds from `now` to the next New Year's midnight in the visitor's own time zone. */
export function secondsToNewYear(now = new Date()): number {
  const ny = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0, 0);
  return (ny.getTime() - now.getTime()) / 1000;
}
/** Midnight mode is offered on the last day of the year (the countdown is real), else as a practice minute. */
export const MIDNIGHT_REAL_WITHIN = 24 * 3600;
