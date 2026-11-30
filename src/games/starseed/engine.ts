// Starseed: the idle economy. Pure and deterministic (shared with the Challenge table, tables/src/plugins/starseed.ts).
// Stardust is the money; `mass` is every bit of stardust this star ever pulled in, so spending never shrinks the star.
// The star grows through red dwarf, yellow, white and blue giant by mass; at 250M it can go supernova: worlds and
// stardust start over, starseeds (+50% each, for good), finds, boosts and star upgrades stay.
// Same fixed rules for everyone: comets, alignments and finds come only from the seed and the clock (fair play).

export type WorldId = "rocky" | "ocean" | "ice" | "gas" | "giant" | "deep";
export type Stage = 0 | 1 | 2 | 3 | 4; // red dwarf, yellow, white, blue giant, supernova ready
export type UpId = "pull" | "corona" | "gravity" | "harmony" | "night";
export type BoostId = "flare" | "shower" | "warp" | "lock";

export type WorldDef = { id: WorldId; cost: number; rate: number; stage: Stage; r0: number };
/** In orbit order, inside to outside. Costs grow ×1.15 a level; each world ~12× the last for ~7× the rate. */
export const WORLDS: WorldDef[] = [
  { id: "rocky", cost: 15, rate: 0.3, stage: 0, r0: 3.0 },
  { id: "ocean", cost: 450_000, rate: 1_500, stage: 3, r0: 4.25 },
  { id: "ice", cost: 180, rate: 2.2, stage: 0, r0: 5.5 },
  { id: "gas", cost: 2_600, rate: 15, stage: 1, r0: 7.2 },
  { id: "giant", cost: 2_400_000, rate: 6_200, stage: 3, r0: 9.6 },
  { id: "deep", cost: 38_000, rate: 110, stage: 2, r0: 12.4 },
];
/** the order worlds open in (the shop lists them this way) */
export const SHOP_ORDER: WorldId[] = ["rocky", "ice", "gas", "deep", "ocean", "giant"];
export const GROWTH = 1.15;
/** every 25 levels a world's output doubles */
export const MILESTONE = 25;
/** a moon doubles its world; it costs this many times the world's first price */
export const MOON_X = 60;

export type UpDef = { id: UpId; cost: number; growth: number; max: number };
export const UPS: UpDef[] = [
  { id: "pull", cost: 25, growth: 2.2, max: 60 },
  { id: "corona", cost: 600, growth: 3, max: 10 },
  { id: "gravity", cost: 3_000, growth: 3.4, max: 8 },
  { id: "harmony", cost: 50_000, growth: 4, max: 10 },
  { id: "night", cost: 200_000, growth: 6, max: 4 },
];

/** mass where each stage starts; at the last the star may go supernova */
export const STAGE_AT = [0, 10_000, 3_000_000, 1e9, 5e11];
/** every later system asks for more mass (starseeds make up most of it, so each system still comes a little faster) */
export const SYS_X = 3;
export const stageAt = (s: { systems: number }, i: number) => STAGE_AT[i] * Math.pow(SYS_X, s.systems);
export const SEED_BONUS = 0.5;
export const FIND_BONUS = 0.03;

// orbits: radius range in scene units, neighbours keep this ratio apart, two kinds of resonance
export const R_MIN = 2.6;
export const R_MAX = 15;
export const GAP = 1.15;
export const RATIOS = [
  { p: 2, q: 1, r: Math.pow(2, 2 / 3) }, // periods 2 : 1, radii ×1.587
  { p: 3, q: 2, r: Math.pow(1.5, 2 / 3) }, // periods 3 : 2, radii ×1.310
];
/** within this share of the exact radius a pair counts as tuned; drops snap inside SNAP */
export const TOL = 0.012;
export const SNAP = 0.03;

// comets, alignment, boosts, life
export const COMET_S = 55;
export const COMET_LIFE = 9;
export const COMET_PAY_S = 25; // a comet pays this many seconds of stardust
export const ALIGN_S = 90;
export const PERFECT_S = 0.35;
export const GOOD_S = 1.0;
export const ALIGN_X = [10, 3]; // perfect, good
export const ALIGN_FOR = 15;
export const BOOSTS: { id: BoostId; s: number }[] = [
  { id: "flare", s: 60 },
  { id: "shower", s: 30 },
  { id: "warp", s: 3600 },
  { id: "lock", s: 300 },
];
export const FLARE_X = 2;
export const LIFE_S = 150;
export const OFFLINE_S = 8 * 3600;
export const OFFLINE_SHARE = 0.5;

export const FINDS = [
  "algae", "plankton", "coral", "sponge", "jellyfish", "starfish", "shrimp", "squid", "fish", "ray", "turtle", "frog",
  "moss", "fern", "flower", "tree", "beetle", "butterfly", "bird", "owl", "deer", "wolf", "dolphin", "whale",
] as const;
export type FindId = (typeof FINDS)[number];

export type State = {
  v: 1;
  seed: number;
  dust: number;
  mass: number;
  t: number; // seconds played (all systems)
  st: number; // seconds into this system
  taps: number;
  lv: Record<WorldId, number>;
  moon: WorldId[];
  r: Record<WorldId, number>;
  up: Record<UpId, number>;
  boosts: Record<BoostId, number>;
  seeds: number;
  systems: number; // supernovas gone through
  found: FindId[];
  comets: number; // caught (all systems)
  nextComet: number; // st of the next comet
  comet: number; // st the current comet came, -1 = none
  nextAlign: number; // st of the next alignment
  alignX: number; // the flare's multiplier while it lasts
  alignLeft: number;
  flareLeft: number; // Solar flare boost
  showerLeft: number;
  lockLeft: number;
  nextLife: number; // st of the next find (ocean worlds only)
  best: number; // most starseeds held
  born: number; // ms of the last Start over (a later one wins across devices)
};

export function hash(a: number, b: number): number {
  let h = (a ^ Math.imul(b + 0x9e3779b9, 0x85ebca6b)) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
  h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
  h ^= h >>> 15;
  return (h >>> 0) / 4294967296;
}

const recW = <T,>(v: (w: WorldDef) => T) => Object.fromEntries(WORLDS.map((w) => [w.id, v(w)])) as Record<WorldId, T>;

export function newState(seed: number): State {
  const s: State = {
    v: 1, seed: seed >>> 0, dust: 0, mass: 0, t: 0, st: 0, taps: 0,
    lv: recW(() => 0), moon: [], r: recW((w) => w.r0),
    up: { pull: 0, corona: 0, gravity: 0, harmony: 0, night: 0 },
    boosts: { flare: 0, shower: 0, warp: 0, lock: 0 },
    seeds: 0, systems: 0, found: [], comets: 0, nextComet: 0, comet: -1, nextAlign: 0, alignX: 1, alignLeft: 0,
    flareLeft: 0, showerLeft: 0, lockLeft: 0, nextLife: 0, best: 0, born: 0,
  };
  s.nextComet = cometGap(s, 0) * 0.5;
  s.nextAlign = ALIGN_S;
  return s;
}

// ------------------------------------------------------------------------------------------------ worlds and orbits
export const wdef = (id: WorldId) => WORLDS.find((w) => w.id === id)!;
export const costOf = (id: WorldId, lv: number) => Math.ceil(wdef(id).cost * Math.pow(GROWTH, lv));
export const moonCost = (id: WorldId) => wdef(id).cost * MOON_X;
export const upCost = (id: UpId, lv: number) => {
  const u = UPS.find((x) => x.id === id)!;
  return Math.ceil(u.cost * Math.pow(u.growth, lv));
};
/** owned worlds, inside to outside by where they orbit now */
export function owned(s: State): WorldId[] {
  return WORLDS.filter((w) => s.lv[w.id] > 0).map((w) => w.id).sort((a, b) => s.r[a] - s.r[b]);
}

export type Pair = { a: WorldId; b: WorldId; ratio: number; k: number | null; x: number };
/** what a tuned pair multiplies by (Harmony raises it) */
export const pairX = (s: State, k: number) => (k === 0 ? 1.5 + 0.05 * s.up.harmony : 1.25 + 0.025 * s.up.harmony);
/** neighbouring worlds and whether they're in tune */
export function pairs(s: State): Pair[] {
  const o = owned(s), out: Pair[] = [];
  for (let i = 1; i < o.length; i++) {
    const ratio = s.r[o[i]] / s.r[o[i - 1]];
    let k: number | null = null;
    RATIOS.forEach((x, j) => {
      if (Math.abs(ratio / x.r - 1) <= TOL) k = j;
    });
    if (k === null && s.lockLeft > 0) k = 1;
    out.push({ a: o[i - 1], b: o[i], ratio, k, x: k === null ? 1 : pairX(s, k) });
  }
  return out;
}
export function resonance(s: State): number {
  let m = 1;
  for (const p of pairs(s)) m *= p.x;
  return m;
}
export const tuned = (s: State) => pairs(s).filter((p) => p.k !== null).length;

/** where a world may sit: R_MIN..R_MAX, GAP from its owned neighbours (by where they are now) */
export function orbitRange(s: State, id: WorldId): [number, number] {
  const o = owned(s).filter((x) => x !== id);
  let lo = R_MIN, hi = R_MAX;
  const r = s.r[id];
  for (const x of o) {
    if (s.r[x] <= r) lo = Math.max(lo, s.r[x] * GAP);
    else hi = Math.min(hi, s.r[x] / GAP);
  }
  return [lo, Math.max(lo, hi)];
}
/** The radius a drop at `want` lands on: inside the range, snapped to an exact 2 : 1 or 3 : 2 with a neighbour when near. */
export function snapOrbit(s: State, id: WorldId, want: number): number {
  const [lo, hi] = orbitRange(s, id);
  let r = Math.min(hi, Math.max(lo, want));
  const o = owned(s).filter((x) => x !== id);
  let best = r, bestD = SNAP;
  for (const x of o) {
    for (const q of RATIOS) {
      for (const c of [s.r[x] * q.r, s.r[x] / q.r]) {
        const d = Math.abs(c / r - 1);
        if (d < bestD && c >= lo - 1e-9 && c <= hi + 1e-9) {
          bestD = d;
          best = c;
        }
      }
    }
  }
  r = best;
  return Math.round(r * 1000) / 1000;
}
export function setOrbit(s: State, id: WorldId, want: number): boolean {
  if (s.lv[id] <= 0) return false;
  const r = snapOrbit(s, id, want);
  if (Math.abs(r - s.r[id]) < 1e-6) return false;
  s.r[id] = r;
  return true;
}

// ------------------------------------------------------------------------------------------------ rates
export const seedMult = (s: State) => 1 + s.seeds * SEED_BONUS;
export const findMult = (s: State) => 1 + s.found.length * FIND_BONUS;
export function worldRate(s: State, id: WorldId): number {
  const lv = s.lv[id];
  if (!lv) return 0;
  return wdef(id).rate * lv * Math.pow(2, Math.floor(lv / MILESTONE)) * (s.moon.includes(id) ? 2 : 1);
}
/** stardust a second from worlds, without the moment's flares */
export function baseRate(s: State): number {
  let r = 0;
  for (const w of WORLDS) r += worldRate(s, w.id);
  return r * resonance(s) * seedMult(s) * findMult(s);
}
export const now = (s: State) => (s.alignLeft > 0 ? s.alignX : 1) * (s.flareLeft > 0 ? FLARE_X : 1);
export const rate = (s: State) => baseRate(s) * now(s);
export const tapValue = (s: State) => ((1 + 2 * s.up.pull) * seedMult(s) * findMult(s) + baseRate(s) * 0.02) * now(s);
/** the star's own taps a second (Corona) */
export const autoTaps = (s: State) => s.up.corona * 0.5;
export const totalRate = (s: State) => rate(s) + autoTaps(s) * tapValue(s);

export function stage(s: State): Stage {
  for (let i = 4; i > 0; i--) if (s.mass >= stageAt(s, i)) return i as Stage;
  return 0;
}
/** starseeds a supernova would give now */
export const seedsFor = (s: State) => (s.mass < stageAt(s, 4) ? 0 : Math.floor(3 * Math.pow(s.mass / stageAt(s, 4), 0.62) * Math.pow(1.6, s.systems) + 1e-9));

/** Extra stardust from looks-only fun on this device (the tap combo, shooting stars): solo only, never in a race. */
export const gift = (s: State, n: number) => gain(s, n);
function gain(s: State, n: number) {
  s.dust += n;
  s.mass += n;
}

// ------------------------------------------------------------------------------------------------ the clock
export function cometGap(s: State, n: number): number {
  const g = COMET_S * Math.pow(0.88, s.up.gravity) * (s.lv.gas > 0 ? 0.75 : 1);
  return Math.max(16, g) * (0.75 + 0.5 * hash(s.seed + 11, n));
}
export const lifeGap = (s: State) => LIFE_S / (1 + s.lv.ocean / 25);
export const cometPay = (s: State) => Math.max(25, COMET_PAY_S * totalRate(s) / now(s)) * (s.lv.ice > 0 ? 2 : 1);

/** advance time (seconds); what can happen on the way does happen (comets come and go, flares end, life finds) */
export function step(s: State, dt: number) {
  let left = Math.max(0, dt);
  for (let guard = 0; left > 1e-9 && guard < 10000; guard++) {
    // the next moment anything changes
    let h = left;
    const ev = (x: number) => {
      if (x > s.st + 1e-9) h = Math.min(h, x - s.st);
    };
    if (s.alignLeft > 0) h = Math.min(h, s.alignLeft);
    if (s.flareLeft > 0) h = Math.min(h, s.flareLeft);
    if (s.showerLeft > 0) h = Math.min(h, s.showerLeft);
    if (s.lockLeft > 0) h = Math.min(h, s.lockLeft);
    ev(s.comet >= 0 ? s.comet + COMET_LIFE : s.nextComet);
    ev(s.nextAlign + GOOD_S);
    if (s.lv.ocean > 0 && s.found.length < FINDS.length) ev(s.nextLife);
    gain(s, totalRate(s) * h);
    s.t += h;
    s.st += h;
    left -= h;
    const dec = (k: "alignLeft" | "flareLeft" | "showerLeft" | "lockLeft") => {
      if (s[k] > 0) s[k] = Math.max(0, s[k] - h);
    };
    dec("alignLeft");
    dec("flareLeft");
    dec("showerLeft");
    dec("lockLeft");
    if (s.comet >= 0 && s.st >= s.comet + COMET_LIFE - 1e-9) {
      s.comet = -1;
      s.nextComet = s.st + (s.showerLeft > 0 ? 3.75 : cometGap(s, s.comets + Math.floor(s.st)));
    } else if (s.comet < 0 && s.st >= s.nextComet - 1e-9) s.comet = s.st;
    if (s.st >= s.nextAlign + GOOD_S - 1e-9) s.nextAlign += ALIGN_S;
    if (s.lv.ocean > 0 && s.found.length < FINDS.length && s.st >= s.nextLife - 1e-9) {
      if (s.nextLife > 0) findLife(s);
      s.nextLife = s.st + lifeGap(s);
    }
  }
  if (s.seeds > s.best) s.best = s.seeds;
}
function findLife(s: State) {
  const pool = FINDS.filter((f) => !s.found.includes(f));
  if (!pool.length) return;
  s.found.push(pool[Math.floor(hash(s.seed + 5, s.found.length) * pool.length)]);
}

// ------------------------------------------------------------------------------------------------ actions
export type TapResult = { got: number; flare?: 0 | 1 };
/** A tap on the star. Near an alignment (with tuned worlds) it's also the flare: ×10 perfect, ×3 near. */
export function tap(s: State): TapResult {
  let flare: 0 | 1 | undefined;
  const off = Math.abs(s.st - s.nextAlign);
  if (s.alignLeft <= 0 && tuned(s) > 0 && off <= GOOD_S) {
    flare = off <= PERFECT_S ? 0 : 1;
    s.alignX = ALIGN_X[flare];
    s.alignLeft = ALIGN_FOR;
    s.nextAlign += ALIGN_S;
    // a perfect flare drops a boost every other time
    if (flare === 0 && hash(s.seed + 13, Math.floor(s.st)) < 0.5) s.boosts.flare++;
  }
  const got = tapValue(s);
  gain(s, got);
  s.taps++;
  return { got, flare };
}
export type CatchResult = { got: number; boost?: BoostId };
export function catchComet(s: State): CatchResult | null {
  if (s.comet < 0) return null;
  const got = cometPay(s);
  gain(s, got);
  s.comets++;
  s.comet = -1;
  s.nextComet = s.st + (s.showerLeft > 0 ? 3.75 : cometGap(s, s.comets));
  let boost: BoostId | undefined;
  if (hash(s.seed + 17, s.comets) < 1 / 6) {
    boost = BOOSTS[Math.floor(hash(s.seed + 19, s.comets) * BOOSTS.length)].id;
    s.boosts[boost]++;
  }
  return { got, boost };
}
export const canBuyWorld = (s: State, id: WorldId) => stage(s) >= wdef(id).stage && s.dust >= costOf(id, s.lv[id]);
export function buyWorld(s: State, id: WorldId): boolean {
  if (!canBuyWorld(s, id)) return false;
  s.dust -= costOf(id, s.lv[id]);
  if (s.lv[id] === 0) {
    // a new world goes to its own orbit, or the nearest free one
    s.lv[id] = 1;
    s.r[id] = snapFree(s, id);
    if (id === "ocean") s.nextLife = s.st + lifeGap(s);
  } else s.lv[id]++;
  return true;
}
function snapFree(s: State, id: WorldId): number {
  const o = owned(s).filter((x) => x !== id);
  const ok = (r: number) => r >= R_MIN && r <= R_MAX && o.every((x) => Math.max(r, s.r[x]) / Math.min(r, s.r[x]) >= GAP - 1e-9);
  const r0 = wdef(id).r0;
  for (let i = 0; i < 400; i++) {
    for (const r of [r0 * (1 + i * 0.005), r0 * (1 - i * 0.005)]) if (ok(r)) return Math.round(r * 1000) / 1000;
  }
  return r0;
}
export const canBuyMoon = (s: State, id: WorldId) => s.lv[id] > 0 && !s.moon.includes(id) && s.dust >= moonCost(id);
export function buyMoon(s: State, id: WorldId): boolean {
  if (!canBuyMoon(s, id)) return false;
  s.dust -= moonCost(id);
  s.moon.push(id);
  return true;
}
export const canBuyUp = (s: State, id: UpId) => s.up[id] < UPS.find((u) => u.id === id)!.max && s.dust >= upCost(id, s.up[id]);
export function buyUp(s: State, id: UpId): boolean {
  if (!canBuyUp(s, id)) return false;
  s.dust -= upCost(id, s.up[id]);
  s.up[id]++;
  return true;
}
export function fireBoost(s: State, id: BoostId): boolean {
  if (s.boosts[id] <= 0) return false;
  if (id === "flare" && s.flareLeft > 0) return false;
  if (id === "shower" && s.showerLeft > 0) return false;
  if (id === "lock" && s.lockLeft > 0) return false;
  s.boosts[id]--;
  if (id === "flare") s.flareLeft = 60;
  else if (id === "shower") {
    s.showerLeft = 30;
    if (s.comet < 0) s.nextComet = Math.min(s.nextComet, s.st + 0.5);
  } else if (id === "lock") s.lockLeft = 300;
  else gain(s, baseRate(s) * 3600);
  return true;
}

export const canNova = (s: State) => s.mass >= stageAt(s, 4);
/** The star explodes: +starseeds for good; finds, boosts, star upgrades, the record and the clock stay. */
export function nova(s: State): State {
  if (!canNova(s)) return s;
  const n = newState(s.seed + s.systems * 7919 + 1);
  n.seeds = s.seeds + seedsFor(s);
  n.systems = s.systems + 1;
  n.found = s.found.slice();
  n.boosts = { ...s.boosts };
  n.up = { ...s.up };
  n.comets = s.comets;
  n.t = s.t;
  n.best = Math.max(s.best, n.seeds);
  n.born = s.born;
  return n;
}

/** stardust earned while away (s): worlds only, at half speed, capped (Long night adds hours) */
export function offline(s: State, away: number): number {
  const cap = OFFLINE_S + s.up.night * 3600;
  const t = Math.min(cap, Math.max(0, away));
  if (t < 60) return 0;
  const got = baseRate(s) * t * OFFLINE_SHARE;
  gain(s, got);
  return got;
}

// ------------------------------------------------------------------------------------------------ Teach me
export type Advice =
  | { kind: "world"; id: WorldId }
  | { kind: "moon"; id: WorldId }
  | { kind: "up"; id: UpId }
  | { kind: "tune"; id: WorldId; r: number; with: WorldId; k: number }
  | { kind: "comet" }
  | { kind: "align" }
  | { kind: "nova" }
  | { kind: "tap" };
/** the best orbit change: move one world into tune with a neighbour, if the gain is real */
export function bestTune(s: State): Advice | null {
  const base = resonance(s);
  let best: Advice | null = null, bestM = base * 1.0001;
  for (const id of owned(s)) {
    for (const x of owned(s)) {
      if (x === id) continue;
      for (let k = 0; k < RATIOS.length; k++) {
        for (const c of [s.r[x] * RATIOS[k].r, s.r[x] / RATIOS[k].r]) {
          const tryS = { ...s, r: { ...s.r } };
          const [lo, hi] = orbitRange(tryS, id);
          if (c < lo - 1e-9 || c > hi + 1e-9) continue;
          tryS.r[id] = c;
          // keep the order: a move may not jump past a neighbour
          if (owned(tryS).join() !== owned(s).join()) continue;
          const m = resonance(tryS);
          if (m > bestM) {
            bestM = m;
            best = { kind: "tune", id, r: Math.round(c * 1000) / 1000, with: x, k };
          }
        }
      }
    }
  }
  return best;
}
export function advise(s: State): Advice {
  if (s.comet >= 0) return { kind: "comet" };
  if (tuned(s) > 0 && s.alignLeft <= 0 && s.nextAlign - s.st < 6) return { kind: "align" };
  if (canNova(s) && seedsFor(s) >= Math.max(3, s.seeds * 0.5)) return { kind: "nova" };
  const t = bestTune(s);
  if (t) return t;
  const r = Math.max(0.05, totalRate(s) / now(s));
  const mult = resonance(s) * seedMult(s) * findMult(s);
  let best: Advice = { kind: "tap" }, score = Infinity;
  const consider = (a: Advice, cost: number, perS: number) => {
    if (perS <= 0) return;
    const sc = cost / perS + Math.max(0, cost - s.dust) / r;
    if (sc < score) {
      score = sc;
      best = a;
    }
  };
  const sg = stage(s);
  for (const w of WORLDS) {
    if (w.stage > sg) continue;
    const lv = s.lv[w.id];
    const next = wdef(w.id).rate * (lv + 1) * Math.pow(2, Math.floor((lv + 1) / MILESTONE)) - wdef(w.id).rate * lv * Math.pow(2, Math.floor(lv / MILESTONE));
    // a new world also opens a pair to tune: worth a little more
    consider({ kind: "world", id: w.id }, costOf(w.id, lv), next * (s.moon.includes(w.id) ? 2 : 1) * mult * (lv === 0 && owned(s).length ? 1.6 : 1));
    if (lv > 0 && !s.moon.includes(w.id)) consider({ kind: "moon", id: w.id }, moonCost(w.id), worldRate(s, w.id) * mult);
  }
  consider({ kind: "up", id: "pull" }, upCost("pull", s.up.pull), 2 * seedMult(s) * findMult(s) * 2.5);
  if (s.up.corona < 10) consider({ kind: "up", id: "corona" }, upCost("corona", s.up.corona), 0.5 * tapValue(s) / now(s));
  if (owned(s).length >= 2 && s.up.harmony < 10 && tuned(s) > 0) consider({ kind: "up", id: "harmony" }, upCost("harmony", s.up.harmony), r * 0.05 * tuned(s));
  return best;
}

// ------------------------------------------------------------------------------------------------ numbers and saves
export function fmt(n: number): string {
  if (n < 1000) return n < 10 && n % 1 ? n.toFixed(1) : String(Math.floor(n));
  const units = ["K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc"];
  let u = -1;
  while (n >= 1000 && u < units.length - 1) {
    n /= 1000;
    u++;
  }
  return (n >= 100 ? n.toFixed(0) : n >= 10 ? n.toFixed(1) : n.toFixed(2)).replace(/\.0+$|(\.\d*[1-9])0+$/, "$1") + units[u];
}

export function sanitize(raw: unknown, seed: number): State {
  const s = newState(seed);
  if (!raw || typeof raw !== "object") return s;
  const r = raw as Partial<State>;
  const num = (x: unknown, d = 0) => (typeof x === "number" && isFinite(x) && x >= 0 ? x : d);
  const int = (x: unknown, max = 1e6) => Math.min(max, Math.floor(num(x)));
  s.seed = num(r.seed, seed) >>> 0;
  s.dust = num(r.dust);
  s.mass = Math.max(num(r.mass), s.dust);
  s.t = num(r.t);
  s.st = num(r.st);
  s.taps = int(r.taps, 1e12);
  for (const w of WORLDS) {
    s.lv[w.id] = int((r.lv as Record<string, unknown> | undefined)?.[w.id], 100000);
    const rr = num((r.r as Record<string, unknown> | undefined)?.[w.id], w.r0);
    s.r[w.id] = Math.min(R_MAX, Math.max(R_MIN, rr));
  }
  if (Array.isArray(r.moon)) s.moon = r.moon.filter((x): x is WorldId => WORLDS.some((w) => w.id === x) && s.lv[x as WorldId] > 0);
  for (const u of UPS) s.up[u.id] = Math.min(u.max, int((r.up as Record<string, unknown> | undefined)?.[u.id]));
  for (const b of BOOSTS) s.boosts[b.id] = int((r.boosts as Record<string, unknown> | undefined)?.[b.id], 999);
  s.seeds = int(r.seeds, 1e9);
  s.systems = int(r.systems, 1e6);
  if (Array.isArray(r.found)) s.found = r.found.filter((x): x is FindId => (FINDS as readonly string[]).includes(x as string));
  s.comets = int(r.comets, 1e9);
  s.nextComet = num(r.nextComet, s.st + 30);
  s.comet = typeof r.comet === "number" && r.comet >= 0 && r.comet <= s.st ? r.comet : -1;
  s.nextAlign = Math.max(s.st - GOOD_S, num(r.nextAlign, s.st + ALIGN_S));
  s.alignX = ALIGN_X.includes(num(r.alignX, 1)) ? num(r.alignX, 1) : 1;
  s.alignLeft = Math.min(ALIGN_FOR, num(r.alignLeft));
  s.flareLeft = Math.min(60, num(r.flareLeft));
  s.showerLeft = Math.min(30, num(r.showerLeft));
  s.lockLeft = Math.min(300, num(r.lockLeft));
  s.nextLife = num(r.nextLife);
  s.best = Math.max(int(r.best, 1e9), s.seeds);
  s.born = num(r.born);
  return s;
}
