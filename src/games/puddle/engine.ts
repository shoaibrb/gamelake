// Puddle to Sea: the idle economy. Pure and deterministic (shared with the race table).
// Drops are the money; every drop ever collected (`total`) is water in the valley, so spending
// never shrinks the lake. The lake's width follows `total` (widthOf), and the camera pulls out with it.

export type SourceId = "drizzle" | "dew" | "stream" | "spring" | "river" | "waterfall" | "glacier" | "monsoon" | "tide";
export type SightId = "stones" | "reeds" | "jetty" | "ducks" | "rowboat" | "heron" | "island" | "sailboat" | "lighthouse";
export type Stage = 0 | 1 | 2 | 3 | 4; // puddle, pond, lake, big lake, sea

export type SourceDef = { id: SourceId; cost: number; rate: number; stage: Stage };
// Costs grow ×1.15 a level; each source is ~10× the last for ~6× the rate (the classic idle ladder).
export const SOURCES: SourceDef[] = [
  { id: "drizzle", cost: 15, rate: 0.1, stage: 0 },
  { id: "dew", cost: 100, rate: 1, stage: 0 },
  { id: "stream", cost: 1_100, rate: 8, stage: 1 },
  { id: "spring", cost: 12_000, rate: 47, stage: 1 },
  { id: "river", cost: 130_000, rate: 260, stage: 2 },
  { id: "waterfall", cost: 1_400_000, rate: 1_400, stage: 2 },
  { id: "glacier", cost: 20_000_000, rate: 7_800, stage: 3 },
  { id: "monsoon", cost: 330_000_000, rate: 44_000, stage: 3 },
  { id: "tide", cost: 5_100_000_000, rate: 260_000, stage: 4 },
];
export const GROWTH = 1.15;

// Sights: one-time buys that appear in the valley; each multiplies all production.
export type SightDef = { id: SightId; cost: number; mult: number; stage: Stage };
export const SIGHTS: SightDef[] = [
  { id: "stones", cost: 400, mult: 1.25, stage: 0 },
  { id: "reeds", cost: 6_000, mult: 1.3, stage: 1 },
  { id: "jetty", cost: 40_000, mult: 1.4, stage: 1 },
  { id: "ducks", cost: 600_000, mult: 1.4, stage: 2 },
  { id: "rowboat", cost: 5_000_000, mult: 1.5, stage: 2 },
  { id: "heron", cost: 90_000_000, mult: 1.5, stage: 3 },
  { id: "island", cost: 900_000_000, mult: 1.6, stage: 3 },
  { id: "sailboat", cost: 20_000_000_000, mult: 1.6, stage: 4 },
  { id: "lighthouse", cost: 300_000_000_000, mult: 1.8, stage: 4 },
];

// The cloud: each level adds to a tap and rains a little by itself.
export const CLOUD_COST = 10;
export const CLOUD_GROWTH = 1.55;
export const tapBase = (lv: number) => 1 + lv;
export const TAP_SHARE = 0.01; // a tap also gives 2% of a second's production (keeps taps worth it later)

// Lake width (m) from total water: log-log interpolation through these points.
const WIDTH: [number, number][] = [
  [0, 0.6], [4.4e04, 4], [7.6e06, 25], [4e09, 120], [1e12, 600], [2.2e14, 3000], [6.8e14, 15000],
];
export const STAGE_AT = [0, 4, 25, 120, 600]; // width where each stage starts
export function widthOf(total: number): number {
  const x = Math.log10(1 + total);
  for (let i = 1; i < WIDTH.length; i++) {
    const a = Math.log10(1 + WIDTH[i - 1][0]), b = Math.log10(1 + WIDTH[i][0]);
    if (x <= b || i === WIDTH.length - 1) {
      const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
      return Math.exp(Math.log(WIDTH[i - 1][1]) + t * (Math.log(WIDTH[i][1]) - Math.log(WIDTH[i - 1][1])));
    }
  }
  return WIDTH[WIDTH.length - 1][1];
}
export function totalForWidth(w: number): number {
  let lo = 0, hi = 1e16;
  for (let i = 0; i < 80; i++) { const m = Math.sqrt(Math.max(1, lo) * hi); if (widthOf(m) < w) lo = m; else hi = m; }
  return hi;
}
export const stageOf = (w: number): Stage => (w >= 600 ? 4 : w >= 120 ? 3 : w >= 25 ? 2 : w >= 4 ? 1 : 0);

// The valley book: finds come at fixed tap counts from the seed (same for everyone with that seed).
export type FindKind = "bird" | "fish" | "plant" | "thing" | "beast";
export type FindDef = { id: string; kind: FindKind; stage: Stage; rare?: boolean };
export const FINDS: FindDef[] = [
  { id: "snail", kind: "beast", stage: 0 }, { id: "dragonfly", kind: "beast", stage: 0 }, { id: "pebble", kind: "thing", stage: 0 },
  { id: "moss", kind: "plant", stage: 0 }, { id: "robin", kind: "bird", stage: 0 },
  { id: "tadpole", kind: "fish", stage: 1 }, { id: "minnow", kind: "fish", stage: 1 }, { id: "waterlily", kind: "plant", stage: 1 },
  { id: "kingfisher", kind: "bird", stage: 1, rare: true }, { id: "newt", kind: "beast", stage: 1 }, { id: "cattail", kind: "plant", stage: 1 },
  { id: "trout", kind: "fish", stage: 2 }, { id: "mallard", kind: "bird", stage: 2 }, { id: "otter", kind: "beast", stage: 2, rare: true },
  { id: "bottle", kind: "thing", stage: 2 }, { id: "willow", kind: "plant", stage: 2 }, { id: "beaver", kind: "beast", stage: 2 },
  { id: "pike", kind: "fish", stage: 3 }, { id: "swan", kind: "bird", stage: 3 }, { id: "deer", kind: "beast", stage: 3 },
  { id: "anchor", kind: "thing", stage: 3, rare: true }, { id: "salmon", kind: "fish", stage: 3 },
  { id: "gull", kind: "bird", stage: 4 }, { id: "seal", kind: "beast", stage: 4 }, { id: "crab", kind: "beast", stage: 4 },
  { id: "kelp", kind: "plant", stage: 4 }, { id: "message", kind: "thing", stage: 4, rare: true }, { id: "whale", kind: "fish", stage: 4, rare: true },
];
export const FIND_BONUS = 0.03; // +3% production a find

export const STORM_CHARGE_S = 150; // seconds of play to charge
export const STORM_S = 30;
export const STORM_MULT = 5;
export const OFFLINE_MAX_S = 8 * 3600;
export const OFFLINE_SHARE = 0.5;

export type State = {
  v: 1;
  seed: number;
  drops: number;
  total: number;
  taps: number;
  cloud: number;
  lv: Record<SourceId, number>;
  sights: SightId[];
  found: string[];
  nextFind: number; // tap count of the next find
  charge: number; // 0..1
  stormLeft: number; // seconds
  t: number; // seconds played
  best: number; // widest lake (m)
  /** seas reached in earlier valleys: each one is +SEA_BONUS rain for good (newValley) */
  seas: number;
  /** when the player last chose Start over / New valley (ms, 0 = the first valley): a later restart wins across devices */
  born: number;
};

export function newState(seed: number): State {
  const lv = {} as Record<SourceId, number>;
  for (const s of SOURCES) lv[s.id] = 0;
  return { v: 1, seed: seed >>> 0, drops: 0, total: 0, taps: 0, cloud: 0, lv, sights: [], found: [], nextFind: 12, charge: 0, stormLeft: 0, t: 0, best: 0.6, seas: 0, born: 0 };
}

// small deterministic hash
export function hash(a: number, b: number): number {
  let h = (a ^ Math.imul(b + 0x9e3779b9, 0x85ebca6b)) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d); h = Math.imul(h ^ (h >>> 12), 0x297a2d39); h ^= h >>> 15;
  return (h >>> 0) / 4294967296;
}

export const costOf = (s: SourceDef, lv: number) => Math.ceil(s.cost * Math.pow(GROWTH, lv));
export const cloudCost = (lv: number) => Math.ceil(CLOUD_COST * Math.pow(CLOUD_GROWTH, lv));
export function sightMult(st: State): number { let m = 1; for (const id of st.sights) m *= SIGHTS.find((s) => s.id === id)!.mult; return m; }
export const findMult = (st: State) => 1 + st.found.length * FIND_BONUS;
/** +50% rain for good for every sea reached in an earlier valley */
export const SEA_BONUS = 0.5;
export const seaMult = (st: State) => 1 + st.seas * SEA_BONUS;
/** the sea is reached: the player may start a new valley */
export const canNewValley = (st: State) => width(st) >= STAGE_AT[4];
/** Start again from a puddle after reaching the sea: the valley book (and its bonus), the widest lake and the time
 *  played stay, every sea reached adds SEA_BONUS rain for good, the rest starts over. Same rules for everyone. */
export function newValley(st: State, seed: number): State {
  if (!canNewValley(st)) return st;
  const n = newState(seed);
  n.found = st.found.slice(); n.best = st.best; n.t = st.t; n.seas = st.seas + 1;
  n.nextFind = 12;
  return n;
}
export const stormMult = (st: State) => (st.stormLeft > 0 ? STORM_MULT : 1);

/** drops a second from sources and the cloud, without the storm */
export function baseRate(st: State): number {
  let r = st.cloud * 0.15;
  for (const s of SOURCES) r += st.lv[s.id] * s.rate;
  return r * sightMult(st) * findMult(st) * seaMult(st);
}
export const rate = (st: State) => baseRate(st) * stormMult(st);
export const tapValue = (st: State) => (tapBase(st.cloud) * sightMult(st) * findMult(st) * seaMult(st) + baseRate(st) * TAP_SHARE) * stormMult(st);
export const width = (st: State) => widthOf(st.total);
export const stage = (st: State) => stageOf(width(st));

function gain(st: State, n: number) {
  st.drops += n; st.total += n;
  const w = widthOf(st.total); if (w > st.best) st.best = w;
}

/** advance time (seconds) */
/** drops that aren't from the clock or a tap (a combo's extra, a caught fish, the golden raindrop): solo play only, never in a Challenge */
export function gift(st: State, n: number) {
  if (n > 0 && isFinite(n)) gain(st, n);
}
/** a fish caught jumping goes in the valley book when one of this stage's fish is still missing */
export function catchFish(st: State): FindDef | undefined {
  const sg = stage(st);
  const f = FINDS.find((x) => x.kind === "fish" && !x.rare && x.stage <= sg && !st.found.includes(x.id));
  if (f) st.found.push(f.id);
  return f;
}
export function step(st: State, dt: number) {
  if (dt <= 0) return;
  const stormT = Math.min(dt, st.stormLeft);
  gain(st, baseRate(st) * (dt + stormT * (STORM_MULT - 1)));
  st.stormLeft = Math.max(0, st.stormLeft - dt);
  if (st.stormLeft <= 0) st.charge = Math.min(1, st.charge + dt / STORM_CHARGE_S);
  st.t += dt;
}

export type TapResult = { got: number; find?: FindDef };
export function tap(st: State): TapResult {
  const got = tapValue(st);
  gain(st, got);
  st.taps++;
  if (st.stormLeft <= 0) st.charge = Math.min(1, st.charge + 0.004);
  let find: FindDef | undefined;
  if (st.taps >= st.nextFind) {
    const sg = stage(st);
    const pool = FINDS.filter((f) => f.stage <= sg && !st.found.includes(f.id));
    if (pool.length) {
      find = pool[Math.floor(hash(st.seed, st.taps) * pool.length)];
      if (find.rare && hash(st.seed + 7, st.taps) < 0.5) find = pool.find((f) => !f.rare) ?? find;
      st.found.push(find.id);
    }
    // the next find comes a little later each time
    st.nextFind = st.taps + 20 + Math.floor(st.found.length * 6 + hash(st.seed + 3, st.taps) * 25);
  }
  return { got, find };
}

export function canBuySource(st: State, id: SourceId): boolean {
  const s = SOURCES.find((x) => x.id === id)!;
  return stage(st) >= s.stage && st.drops >= costOf(s, st.lv[id]);
}
export function buySource(st: State, id: SourceId): boolean {
  const s = SOURCES.find((x) => x.id === id)!;
  if (!canBuySource(st, id)) return false;
  st.drops -= costOf(s, st.lv[id]); st.lv[id]++; return true;
}
export function buyCloud(st: State): boolean {
  const c = cloudCost(st.cloud); if (st.drops < c) return false;
  st.drops -= c; st.cloud++; return true;
}
export function canBuySight(st: State, id: SightId): boolean {
  const s = SIGHTS.find((x) => x.id === id)!;
  return !st.sights.includes(id) && stage(st) >= s.stage && st.drops >= s.cost;
}
export function buySight(st: State, id: SightId): boolean {
  const s = SIGHTS.find((x) => x.id === id)!;
  if (!canBuySight(st, id)) return false;
  st.drops -= s.cost; st.sights.push(id); return true;
}
export function storm(st: State): boolean {
  if (st.charge < 1 || st.stormLeft > 0) return false;
  st.charge = 0; st.stormLeft = STORM_S; return true;
}

/** drops earned while away (s), at the base rate, capped and halved */
export function offline(st: State, away: number): number {
  const s = Math.min(OFFLINE_MAX_S, Math.max(0, away));
  if (s < 60) return 0;
  const got = baseRate(st) * s * OFFLINE_SHARE;
  gain(st, got);
  return got;
}

/** Teach me: the buy that pays for itself fastest (or the next sight), with the reason */
export type Advice = { kind: "source"; id: SourceId } | { kind: "sight"; id: SightId } | { kind: "cloud" } | { kind: "tap" } | { kind: "storm" };
export function advise(st: State): Advice {
  if (st.charge >= 1 && st.stormLeft <= 0) return { kind: "storm" };
  const r = Math.max(0.01, baseRate(st)), mult = sightMult(st) * findMult(st) * seaMult(st);
  let best: Advice = { kind: "tap" }, bestScore = Infinity;
  const consider = (a: Advice, cost: number, gainPerS: number) => {
    if (gainPerS <= 0) return;
    const wait = Math.max(0, cost - st.drops) / r;
    const score = cost / gainPerS + wait; // payback + time to afford
    if (score < bestScore) { bestScore = score; best = a; }
  };
  const sg = stage(st);
  for (const s of SOURCES) if (s.stage <= sg) consider({ kind: "source", id: s.id }, costOf(s, st.lv[s.id]), s.rate * mult);
  for (const s of SIGHTS) if (s.stage <= sg && !st.sights.includes(s.id)) consider({ kind: "sight", id: s.id }, s.cost, r * (s.mult - 1));
  // the cloud: a tap a second is what an active player gives it
  consider({ kind: "cloud" }, cloudCost(st.cloud), (tapBase(st.cloud + 1) - tapBase(st.cloud)) * mult * 1.5 + 0.15 * mult);
  return best;
}

export function fmt(n: number): string {
  if (n < 1000) return n < 10 && n % 1 ? n.toFixed(1) : String(Math.floor(n));
  const units = ["K", "M", "B", "T", "Qa", "Qi", "Sx"];
  let u = -1;
  while (n >= 1000 && u < units.length - 1) { n /= 1000; u++; }
  return (n >= 100 ? n.toFixed(0) : n >= 10 ? n.toFixed(1) : n.toFixed(2)).replace(/\.0+$|(\.\d*[1-9])0+$/, "$1") + units[u];
}
export function fmtWidth(w: number): string {
  if (w >= 1000) return (w / 1000).toFixed(w >= 10_000 ? 0 : 1) + " km";
  if (w >= 10) return Math.round(w) + " m";
  return w.toFixed(1) + " m";
}

export function sanitize(raw: unknown, seed: number): State {
  const st = newState(seed);
  if (!raw || typeof raw !== "object") return st;
  const r = raw as Partial<State>;
  const num = (x: unknown, d = 0) => (typeof x === "number" && isFinite(x) && x >= 0 ? x : d);
  st.seed = num(r.seed, seed) >>> 0; st.drops = num(r.drops); st.total = Math.max(num(r.total), st.drops);
  st.taps = Math.floor(num(r.taps)); st.cloud = Math.floor(num(r.cloud));
  if (r.lv && typeof r.lv === "object") for (const s of SOURCES) st.lv[s.id] = Math.floor(num((r.lv as Record<string, unknown>)[s.id]));
  if (Array.isArray(r.sights)) st.sights = r.sights.filter((x): x is SightId => SIGHTS.some((s) => s.id === x));
  if (Array.isArray(r.found)) st.found = r.found.filter((x): x is string => FINDS.some((f) => f.id === x));
  st.nextFind = Math.max(st.taps + 1, Math.floor(num(r.nextFind, 12)));
  st.charge = Math.min(1, num(r.charge)); st.stormLeft = Math.min(STORM_S, num(r.stormLeft));
  st.t = num(r.t); st.best = Math.max(num(r.best, 0.6), widthOf(st.total));
  st.seas = Math.min(99, Math.floor(num(r.seas))); st.born = num(r.born);
  return st;
}
