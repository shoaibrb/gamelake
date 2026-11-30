// Lantern Night: the idle economy. Pure and deterministic (shared with the Challenge table, tables/src/plugins/lanternnight.ts).
// Light is the money. A tap on an unlit lantern lights it, and every unlit lantern within its reach lights from it, and so
// on: a chain. Each lantern in a chain pays a little more than the one before. A lit lantern stays lit for a while, then
// goes dark and can be lit again; tapping a lit one gives a small spark (every tap pays). Long chains send sky lanterns up; when the sky holds SKY_GOAL the festival moves on to a
// new town (the glow bonus and the lantern book stay). Lamplighters tap for you. Same fixed rules for everyone: what a
// lamplighter lights and which design a chain finds come only from the seed and the counters (fair play).
import { KINDS, TOWNS, spotAt, town, type Kind, type Spot, type TownId } from "./towns";

export { KINDS, TOWNS, type Kind, type TownId };
export type UpId = "glow" | "bright" | "burn" | "drum" | "quick" | "night";

export type KindDef = { k: Kind; value: number; cost: number; growth: number; open: number; reach: number };
/** what each lantern pays, costs and how far its glow reaches (× the town's reach); kinds open by light gathered in a town */
export const KIND: Record<Kind, KindDef> = {
  paper: { k: "paper", value: 1, cost: 8, growth: 1.15, open: 0, reach: 1 },
  post: { k: "post", value: 4, cost: 60, growth: 1.17, open: 0, reach: 1.05 },
  bridge: { k: "bridge", value: 16, cost: 2_500, growth: 1.18, open: 2_000, reach: 1 },
  river: { k: "river", value: 70, cost: 45_000, growth: 1.2, open: 40_000, reach: 1.4 },
  kite: { k: "kite", value: 500, cost: 1_500_000, growth: 1.9, open: 1_000_000, reach: 3 },
  great: { k: "great", value: 4_000, cost: 40_000_000, growth: 2.6, open: 25_000_000, reach: 2.5 },
};
/** lanterns you start a town with */
export const FREE: Partial<Record<Kind, number>> = { paper: 3, post: 1 };
/** every 25 lanterns of a kind, that kind pays double */
export const MILESTONE = 25;

export type UpDef = { id: UpId; cost: number; growth: number; max: number };
export const UPS: UpDef[] = [
  { id: "glow", cost: 40, growth: 2.1, max: 20 },
  { id: "bright", cost: 300, growth: 5, max: 40 },
  { id: "burn", cost: 900, growth: 3.6, max: 6 },
  { id: "quick", cost: 4_000, growth: 3, max: 10 },
  { id: "drum", cost: 20_000, growth: 4.5, max: 10 },
  { id: "night", cost: 250_000, growth: 6, max: 4 },
];
export const HELPER_COST = 300;
export const HELPER_GROWTH = 2.3;
export const MAX_HELPERS = 12;
/** a lamplighter taps every HELP_S (Quick hands shorten it); several share the work */
export const HELP_S = 6;

export const REACH0 = 1.45;
export const REACH_UP = 1.15;
/** how long a lantern stays lit (Shoaib, 27 Nov 2026: 6 s made you wait between taps) */
export const LIT_S = 3;
/** a tap on a lit lantern: this share of its value (Bright sparks adds SPARK_UP a level) */
export const SPARK_K = 0.25;
export const SPARK_UP = 0.125;
/** each lantern in a chain pays this much more than the one before (share of its own value) */
export const CHAIN_K = 0.02;
/** the festival's sky: SKY_GOAL lanterns rise as the town gathers light, the last one at the town's goal */
export const SKY_GOAL = 200;
export const GOAL0 = 2e9;
export const GOAL_X = 1.25;
/** a chain this long sends a sky lantern up of its own (it pays SKY_PAY of the chain once more) */
export const SKY_MIN = 40;
export const SKY_PAY = 0.25;
export const TOWN_BONUS = 0.5;
export const BOOK_BONUS = 0.03;
export const BOOK_N = 30;
export const OFFLINE_S = 8 * 3600;
export const OFFLINE_SHARE = 0.5;

export type State = {
  v: 1;
  seed: number;
  town: TownId;
  light: number;
  total: number; // light gathered in this town (opens kinds)
  life: number; // light gathered in every town
  t: number; // seconds played (all towns)
  st: number; // seconds in this town
  taps: number;
  chains: number;
  lv: Record<Kind, number>;
  up: Record<UpId, number>;
  helpers: number;
  helpN: number; // lamplighter taps so far (picks their lanterns)
  nextHelp: number; // st of the next lamplighter tap
  lit: number[]; // per spot of this town: st it stays lit until
  sky: number; // sky lanterns long chains sent up (all towns)
  bestChain: number; // this town
  best: number; // longest chain ever
  towns: number; // festivals finished
  found: number[]; // book designs
  born: number; // ms of the last Start over (a later one wins across devices)
};

export function hash(a: number, b: number): number {
  let h = (a ^ Math.imul(b + 0x9e3779b9, 0x85ebca6b)) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
  h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
  h ^= h >>> 15;
  return (h >>> 0) / 4294967296;
}

const recK = <T,>(v: (k: Kind) => T) => Object.fromEntries(KINDS.map((k) => [k, v(k)])) as Record<Kind, T>;

export function newState(seed: number, id: TownId = "river"): State {
  const tw = town(id);
  return {
    v: 1, seed: seed >>> 0, town: id, light: 0, total: 0, life: 0, t: 0, st: 0, taps: 0, chains: 0,
    lv: recK((k) => Math.min(FREE[k] ?? 0, tw.order[k].length)),
    up: { glow: 0, bright: 0, burn: 0, quick: 0, drum: 0, night: 0 },
    helpers: 0, helpN: 0, nextHelp: 0, lit: tw.spots.map(() => -1), sky: 0, bestChain: 0, best: 0, towns: 0, found: [], born: 0,
  };
}

// ------------------------------------------------------------------------------------------------ prices and values
export const costOf = (k: Kind, lv: number) => Math.ceil(KIND[k].cost * Math.pow(KIND[k].growth, Math.max(0, lv - (FREE[k] ?? 0))));
export const upCost = (id: UpId, lv: number) => {
  const u = UPS.find((x) => x.id === id)!;
  return Math.ceil(u.cost * Math.pow(u.growth, lv));
};
export const helperCost = (n: number) => Math.ceil(HELPER_COST * Math.pow(HELPER_GROWTH, n));
export const room = (s: State, k: Kind) => town(s.town).order[k].length;
export const opened = (s: State, k: Kind) => s.total >= KIND[k].open || s.lv[k] > 0;

export const townMult = (s: State) => 1 + s.towns * TOWN_BONUS;
export const bookMult = (s: State) => 1 + s.found.length * BOOK_BONUS;
export const mult = (s: State) => Math.pow(1.4, s.up.bright) * townMult(s) * bookMult(s);
export const kindValue = (s: State, k: Kind) => KIND[k].value * Math.pow(2, Math.floor(s.lv[k] / MILESTONE)) * mult(s);
export const reach = (s: State) => REACH0 * Math.pow(REACH_UP, s.up.glow);
export const litFor = (_s: State) => LIT_S;
export const sparkK = (s: State) => SPARK_K + SPARK_UP * s.up.burn;
export const helpGap = (s: State) => (s.helpers > 0 ? (HELP_S * Math.pow(0.85, s.up.quick)) / s.helpers : Infinity);
export const chainK = (s: State) => CHAIN_K + 0.005 * s.up.drum;
export const goalOf = (s: State) => GOAL0 * Math.pow(GOAL_X, s.towns);
/** how full the sky is (0..1) by light gathered in this town: steady on a log scale, so every stretch of the town shows */
export const skyShare = (s: State) => Math.min(1, Math.pow(Math.max(0, Math.log10(1 + s.total) / Math.log10(goalOf(s))), 2.2));
export const skyCount = (s: State) => (s.total >= goalOf(s) ? SKY_GOAL : Math.min(SKY_GOAL - 1, Math.floor(SKY_GOAL * skyShare(s))));

/** the spots the player owns in this town (indices), by kind in shop order */
export function ownedSpots(s: State): number[] {
  const tw = town(s.town), out: number[] = [];
  for (const k of KINDS) for (let i = 0; i < s.lv[k]; i++) out.push(tw.order[k][i]);
  return out;
}
const OWN = new WeakMap<State, { key: string; set: Uint8Array }>();
function ownSet(s: State): Uint8Array {
  const key = s.town + KINDS.map((k) => s.lv[k]).join(",");
  const c = OWN.get(s);
  if (c && c.key === key) return c.set;
  const set = new Uint8Array(town(s.town).spots.length);
  for (const i of ownedSpots(s)) set[i] = 1;
  OWN.set(s, { key, set });
  return set;
}
export const isLit = (s: State, i: number, at = s.st) => s.lit[i] > at;

// ------------------------------------------------------------------------------------------------ chains
/** `order` = every lantern the flame passed (lit ones are relit, so a group stays in step); `fresh` = how many of them were dark
 *  (only those pay and count as the chain) */
export type Chain = { order: number[]; depth: number[]; fresh: number; got: number; sky: number; find: number; spark?: boolean };
/**
 * What a tap on spot `i` would light at time `at` (nothing is changed): the flame spreads to every owned lantern within reach,
 * breadth first; a lantern that is still lit passes it on (and is relit) but pays nothing. `depth` is how many hops from the
 * tap (the 3D town spaces the lighting by it).
 */
export function chainFrom(s: State, i: number, at = s.st): Chain | null {
  const tw = town(s.town), own = ownSet(s);
  if (!own[i] || isLit(s, i, at)) return null;
  const pos = tw.spots.map((sp) => spotAt(sp, at));
  const r = reach(s);
  const seen = new Uint8Array(tw.spots.length);
  const order = [i], depth = [0];
  seen[i] = 1;
  const cand = ownedSpots(s);
  for (let q = 0; q < order.length; q++) {
    const a = order[q], pa = pos[a], ra = r * KIND[tw.spots[a].k].reach;
    const r2 = ra * ra;
    for (const j of cand) {
      if (seen[j]) continue;
      const pb = pos[j];
      const dx = pb[0] - pa[0], dy = pb[1] - pa[1], dz = pb[2] - pa[2];
      if (dx * dx + dy * dy + dz * dz <= r2) {
        seen[j] = 1;
        order.push(j);
        depth.push(depth[q] + 1);
      }
    }
  }
  let got = 0, fresh = 0;
  for (const j of order) {
    if (isLit(s, j, at)) continue;
    got += kindValue(s, tw.spots[j].k) * (1 + chainK(s) * fresh);
    fresh++;
  }
  // a long chain sends a sky lantern up, which pays part of the chain once more
  const sky = fresh >= SKY_MIN ? 1 : 0;
  if (sky) got *= 1 + SKY_PAY;
  return { order, depth, fresh, got, sky, find: -1 };
}

function gain(s: State, n: number) {
  s.light += n;
  s.total += n;
  s.life += n;
}
/** light given outside the rules both players share (the solo combo and golden firefly; never in a Challenge) */
export const gift = (s: State, n: number) => gain(s, n);

/** light the chain from spot i now (a person's tap or a lamplighter's); null when it was lit already or isn't owned */
function fire(s: State, i: number, at: number): Chain | null {
  const c = chainFrom(s, i, at);
  if (!c) return null;
  const until = at + litFor(s);
  for (const j of c.order) s.lit[j] = until;
  gain(s, c.got);
  s.chains++;
  s.sky += c.sky;
  const n = c.fresh;
  if (n > s.bestChain) s.bestChain = n;
  if (n > s.best) s.best = n;
  // a long chain sometimes finds a lantern design for the book
  if (n >= 20 && s.found.length < BOOK_N && hash(s.seed + 7, s.chains) < 0.012) {
    const pool: number[] = [];
    for (let d = 0; d < BOOK_N; d++) if (!s.found.includes(d)) pool.push(d);
    c.find = pool[Math.floor(hash(s.seed + 9, s.chains) * pool.length)];
    s.found.push(c.find);
  }
  return c;
}

/** a tap on an owned lantern that is still lit: a small spark of its own (it stays lit as it was) */
export function sparkFrom(s: State, i: number, at = s.st): Chain | null {
  if (!ownSet(s)[i] || !isLit(s, i, at)) return null;
  return { order: [i], depth: [0], fresh: 0, got: kindValue(s, town(s.town).spots[i].k) * sparkK(s), sky: 0, find: -1, spark: true };
}
/** what a person's tap on spot i would do now: a chain from a dark lantern, a spark from a lit one */
export const tapFrom = (s: State, i: number, at = s.st) => chainFrom(s, i, at) ?? sparkFrom(s, i, at);

/** a person's tap on spot i (lamplighters only ever start chains) */
export function tap(s: State, i: number): Chain | null {
  const c = fire(s, i, s.st);
  if (c) {
    s.taps++;
    return c;
  }
  const k = sparkFrom(s, i, s.st);
  if (!k) return null;
  gain(s, k.got);
  s.taps++;
  return k;
}

export type HelperTap = { at: number; spot: number; chain: Chain };
/** advance time (seconds): lamplighters tap on their own clock; returns their chains (the 3D town shows them) */
export function step(s: State, dt: number, out?: HelperTap[]) {
  let left = Math.max(0, dt);
  if (s.helpers > 0 && s.nextHelp <= 0) s.nextHelp = s.st + helpGap(s);
  for (let guard = 0; left > 1e-9 && guard < 100000; guard++) {
    const h = s.helpers > 0 ? Math.min(left, Math.max(0, s.nextHelp - s.st)) : left;
    s.st += h;
    s.t += h;
    left -= h;
    if (s.helpers > 0 && s.st >= s.nextHelp - 1e-9) {
      const free = ownedSpots(s).filter((j) => !isLit(s, j));
      if (free.length) {
        const spot = free[Math.floor(hash(s.seed + 3, s.helpN) * free.length)];
        const c = fire(s, spot, s.st);
        if (c && out && out.length < 400) out.push({ at: s.st, spot, chain: c });
      }
      s.helpN++;
      s.nextHelp = s.st + helpGap(s);
    }
  }
}

// ------------------------------------------------------------------------------------------------ buying
export const canBuy = (s: State, k: Kind) => opened(s, k) && s.lv[k] < room(s, k) && s.light >= costOf(k, s.lv[k]);
export function buy(s: State, k: Kind): boolean {
  if (!canBuy(s, k)) return false;
  s.light -= costOf(k, s.lv[k]);
  s.lv[k]++;
  return true;
}
export const canUp = (s: State, id: UpId) => s.up[id] < UPS.find((u) => u.id === id)!.max && s.light >= upCost(id, s.up[id]);
export function buyUp(s: State, id: UpId): boolean {
  if (!canUp(s, id)) return false;
  s.light -= upCost(id, s.up[id]);
  s.up[id]++;
  return true;
}
export const canHire = (s: State) => s.helpers < MAX_HELPERS && s.light >= helperCost(s.helpers);
export function hire(s: State): boolean {
  if (!canHire(s)) return false;
  s.light -= helperCost(s.helpers);
  s.helpers++;
  s.nextHelp = s.st + helpGap(s);
  return true;
}

// ------------------------------------------------------------------------------------------------ festivals
export const festivalDone = (s: State) => s.total >= goalOf(s);
/** The festival moves to town `id`: lanterns, light and upgrades start over; the glow bonus, the book and the records stay. */
export function moveOn(s: State, id: TownId): State {
  if (!festivalDone(s)) return s;
  const n = newState(s.seed + (s.towns + 1) * 7919, id);
  n.towns = s.towns + 1;
  n.found = s.found.slice();
  n.best = s.best;
  n.life = s.life;
  n.t = s.t;
  n.taps = s.taps;
  n.sky = s.sky;
  n.born = s.born;
  return n;
}

// ------------------------------------------------------------------------------------------------ estimates, offline, Teach me
/** groups of owned lanterns that light each other (from the first of each, all dark), with what each chain pays */
export function groups(s: State): { start: number; size: number; pay: number }[] {
  const dark: State = { ...s, lit: s.lit.map(() => -1) };
  const left = new Set(ownedSpots(s));
  const out: { start: number; size: number; pay: number }[] = [];
  while (left.size) {
    const start = left.values().next().value as number;
    const c = chainFrom(dark, start, s.st)!;
    for (const j of c.order) left.delete(j);
    out.push({ start, size: c.order.length, pay: c.got });
  }
  return out;
}
/** light a second, roughly: each group relit as often as taps allow (lamplighters plus `taps` of your own a second) */
export function estRate(s: State, taps = 0): number {
  const g = groups(s);
  if (!g.length) return 0;
  const per = (s.helpers > 0 ? 1 / helpGap(s) : 0) + taps;
  if (per <= 0) return 0;
  const lit = litFor(s);
  const all = g.reduce((a, x) => a + x.pay, 0);
  // a tap lands on a group by its size; a group can pay at most once per `lit` seconds
  const n = g.reduce((a, x) => a + x.size, 0);
  let r = 0;
  for (const x of g) r += Math.min(x.pay / lit, per * (x.size / n) * x.pay);
  // your own taps that land on lit lanterns spark (about half of them once chains are going)
  const spark = taps > 0 ? taps * 0.5 * sparkK(s) * (all / n) : 0;
  return Math.min(r, all / lit) + spark;
}

/** light earned while away (s): the lamplighters, at half speed, capped (Long night adds hours) */
export function offline(s: State, away: number): number {
  const cap = OFFLINE_S + s.up.night * 2 * 3600;
  const t = Math.min(cap, Math.max(0, away));
  if (t < 60 || s.helpers <= 0) return 0;
  const got = estRate(s) * t * OFFLINE_SHARE;
  gain(s, got);
  return got;
}

export type Advice =
  | { kind: "tap"; spot: number; n: number }
  | { kind: "buy"; k: Kind }
  | { kind: "up"; id: UpId }
  | { kind: "hire" }
  | { kind: "move" }
  | { kind: "wait" };

/** the unlit lantern that starts the best chain now (null when everything is lit) */
export function bestTap(s: State): { spot: number; chain: Chain } | null {
  const own = ownedSpots(s).filter((j) => !isLit(s, j));
  const seen = new Set<number>();
  let best: { spot: number; chain: Chain } | null = null;
  for (const j of own) {
    if (seen.has(j)) continue;
    const c = chainFrom(s, j)!;
    for (const x of c.order) seen.add(x);
    // a kite or great lantern reaches further than others reach it: start from it when it's in the group
    const head = c.order.find((x) => !isLit(s, x) && (town(s.town).spots[x].k === "kite" || town(s.town).spots[x].k === "great"));
    const c2 = head !== undefined && head !== j ? chainFrom(s, head) : null;
    const pick = c2 && c2.got > c.got ? { spot: head!, chain: c2 } : { spot: j, chain: c };
    if (!best || pick.chain.got > best.chain.got) best = pick;
  }
  return best;
}

/** what to buy next: the purchase that pays back fastest, counting the wait to afford it */
export function bestBuy(s: State, taps = 1): Advice | null {
  const r0 = estRate(s, taps);
  const r = Math.max(0.5, r0);
  let best: Advice | null = null, score = Infinity;
  const consider = (a: Advice, cost: number, apply: (x: State) => void) => {
    if (!isFinite(cost)) return;
    const x: State = { ...s, lv: { ...s.lv }, up: { ...s.up } };
    apply(x);
    const gain = estRate(x, taps) - r0;
    if (gain <= 0) return;
    const sc = cost / gain + Math.max(0, cost - s.light) / r;
    if (sc < score) {
      score = sc;
      best = a;
    }
  };
  // a few at once too: one more lantern or one more step of reach often links nothing, four of them may link two groups
  for (const k of KINDS) {
    if (!opened(s, k) || s.lv[k] >= room(s, k)) continue;
    for (const n of [1, 4]) {
      if (s.lv[k] + n > room(s, k)) break;
      let cost = 0;
      for (let i = 0; i < n; i++) cost += costOf(k, s.lv[k] + i);
      consider({ kind: "buy", k }, cost, (x) => (x.lv[k] += n));
    }
  }
  for (const u of UPS) {
    if (s.up[u.id] >= u.max || u.id === "night") continue;
    for (const n of u.id === "glow" ? [1, 2, 4, 7] : [1]) {
      if (s.up[u.id] + n > u.max) break;
      let cost = 0;
      for (let i = 0; i < n; i++) cost += upCost(u.id, s.up[u.id] + i);
      consider({ kind: "up", id: u.id }, cost, (x) => (x.up[u.id] += n));
    }
  }
  if (s.helpers < MAX_HELPERS) consider({ kind: "hire" }, helperCost(s.helpers), (x) => x.helpers++);
  return best;
}

export function advise(s: State): Advice {
  if (festivalDone(s)) return { kind: "move" };
  const t = bestTap(s);
  const b = bestBuy(s);
  if (b && ((b.kind === "buy" && s.light >= costOf(b.k, s.lv[b.k])) || (b.kind === "up" && s.light >= upCost(b.id, s.up[b.id])) || (b.kind === "hire" && s.light >= helperCost(s.helpers)))) return b;
  if (t) return { kind: "tap", spot: t.spot, n: t.chain.fresh };
  return b ?? { kind: "wait" };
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

/** the save is newer/further than the other copy (cloud saves keep the better one) */
export function further(a: State, b: State): boolean {
  if (a.born !== b.born) return a.born > b.born;
  if (a.towns !== b.towns) return a.towns > b.towns;
  return a.life > b.life;
}

export function sanitize(raw: unknown, seed: number): State {
  if (!raw || typeof raw !== "object") return newState(seed);
  const r = raw as Partial<State>;
  const num = (x: unknown, d = 0) => (typeof x === "number" && isFinite(x) && x >= 0 ? x : d);
  const int = (x: unknown, max = 1e6) => Math.min(max, Math.floor(num(x)));
  const id = (TOWNS as string[]).includes(r.town as string) ? (r.town as TownId) : "river";
  const s = newState(num(r.seed, seed) >>> 0, id);
  const tw = town(id);
  s.light = num(r.light);
  s.total = Math.max(num(r.total), s.light);
  s.life = Math.max(num(r.life), s.total);
  s.t = num(r.t);
  s.st = num(r.st);
  s.taps = int(r.taps, 1e12);
  s.chains = int(r.chains, 1e12);
  for (const k of KINDS) s.lv[k] = Math.max(s.lv[k], Math.min(tw.order[k].length, int((r.lv as Record<string, unknown> | undefined)?.[k])));
  for (const u of UPS) s.up[u.id] = Math.min(u.max, int((r.up as Record<string, unknown> | undefined)?.[u.id]));
  s.helpers = Math.min(MAX_HELPERS, int(r.helpers));
  s.helpN = int(r.helpN, 1e12);
  s.nextHelp = Math.min(num(r.nextHelp), s.st + HELP_S * 2);
  if (Array.isArray(r.lit) && r.lit.length === tw.spots.length) s.lit = r.lit.map((x) => (typeof x === "number" && isFinite(x) ? Math.min(x, s.st + 60) : -1));
  s.sky = int(r.sky, 1e9);
  s.bestChain = int(r.bestChain, 1e5);
  s.best = Math.max(int(r.best, 1e5), s.bestChain);
  s.towns = int(r.towns, 1e5);
  if (Array.isArray(r.found)) s.found = [...new Set(r.found.filter((x): x is number => Number.isInteger(x) && x >= 0 && x < BOOK_N))];
  s.born = num(r.born);
  return s;
}
export type { Spot };
