// Candy Counter: the idle economy. Pure and deterministic (shared with the Challenge table, tables/src/plugins/candycounter.ts).
// Candy is the money; `made` is every sweet this shop ever made, so spending never shrinks the shop. The shop grows from a
// corner stall to an emporium by `made`; each stage has room for more machines on the counter. Machines next to each other
// make a mix (strawberry + lemon = pink lemonade …): both machines make more, and the first time a mix is made it goes in the
// recipe book for good (+10% each). Once the emporium is full the shop can move to a bigger town: candy and machines start over,
// sugar stars (+50% each), the recipe book and the shop upgrades stay.
// Same fixed rules for everyone: orders and finds come only from the seed and the clock (fair play).

export type MachineId = "taffy" | "kettle" | "gummy" | "lolly" | "cotton" | "choc" | "mint";
export type Flavour = "strawberry" | "lemon" | "orange" | "blueberry" | "vanilla" | "chocolate" | "mint";
export type Stage = 0 | 1 | 2 | 3 | 4; // corner stall, sweet shop, candy store, confectionery, emporium (ready to move)
export type UpId = "pull" | "helper" | "sign" | "recipe" | "sacks";

export type MachineDef = { id: MachineId; flavour: Flavour; cost: number; rate: number; stage: Stage };
/** in the order they open; each ~12× the last for ~7× the candy */
export const MACHINES: MachineDef[] = [
  { id: "taffy", flavour: "strawberry", cost: 15, rate: 0.3, stage: 0 },
  { id: "kettle", flavour: "lemon", cost: 180, rate: 2.2, stage: 0 },
  { id: "gummy", flavour: "orange", cost: 2_600, rate: 15, stage: 1 },
  { id: "lolly", flavour: "blueberry", cost: 38_000, rate: 110, stage: 1 },
  { id: "cotton", flavour: "vanilla", cost: 450_000, rate: 1_500, stage: 2 },
  { id: "choc", flavour: "chocolate", cost: 6_000_000, rate: 9_000, stage: 3 },
  { id: "mint", flavour: "mint", cost: 80_000_000, rate: 60_000, stage: 3 },
];
export const FLAVOURS: Flavour[] = ["strawberry", "lemon", "orange", "blueberry", "vanilla", "chocolate", "mint"];
/** counter slots at each stage */
export const SLOTS = [2, 4, 5, 7, 7];
export const GROWTH = 1.15;
export const MILESTONE = 25;

/** the 21 mixes, by flavour pair (in FLAVOURS order) and what they multiply both machines by */
export const MIXES = [
  "strawberry_lemon", "strawberry_orange", "strawberry_blueberry", "strawberry_vanilla", "strawberry_chocolate", "strawberry_mint",
  "lemon_orange", "lemon_blueberry", "lemon_vanilla", "lemon_chocolate", "lemon_mint",
  "orange_blueberry", "orange_vanilla", "orange_chocolate", "orange_mint",
  "blueberry_vanilla", "blueberry_chocolate", "blueberry_mint",
  "vanilla_chocolate", "vanilla_mint",
  "chocolate_mint",
] as const;
export type MixId = (typeof MIXES)[number];
const MIX_X: Record<MixId, number> = {
  strawberry_lemon: 2, strawberry_orange: 1.5, strawberry_blueberry: 2, strawberry_vanilla: 2.5, strawberry_chocolate: 2.5, strawberry_mint: 1.5,
  lemon_orange: 2, lemon_blueberry: 2, lemon_vanilla: 2.5, lemon_chocolate: 1.5, lemon_mint: 2,
  orange_blueberry: 1.5, orange_vanilla: 2.5, orange_chocolate: 3, orange_mint: 1.5,
  blueberry_vanilla: 2, blueberry_chocolate: 1.5, blueberry_mint: 2,
  vanilla_chocolate: 2.5, vanilla_mint: 2,
  chocolate_mint: 3,
};
export const mixOf = (a: Flavour, b: Flavour): MixId => {
  const i = FLAVOURS.indexOf(a), j = FLAVOURS.indexOf(b);
  return (i < j ? `${a}_${b}` : `${b}_${a}`) as MixId;
};
export const mixBase = (m: MixId) => MIX_X[m];

export type UpDef = { id: UpId; cost: number; growth: number; max: number };
export const UPS: UpDef[] = [
  { id: "pull", cost: 25, growth: 2.2, max: 60 }, // +2 candy a tap
  { id: "helper", cost: 600, growth: 3, max: 10 }, // half a tap a second, by itself
  { id: "sign", cost: 5_000, growth: 3.4, max: 8 }, // orders come sooner and pay more
  { id: "recipe", cost: 50_000, growth: 4, max: 10 }, // every mix a little stronger
  { id: "sacks", cost: 200_000, growth: 6, max: 4 }, // +1 h of candy while away
];

/** `made` where each stage starts; at the last the shop may move to a bigger town */
export const STAGE_AT = [0, 10_000, 3_000_000, 1e9, 5e11];
/** every later shop asks for more (sugar stars make up most of it) */
export const SHOP_X = 3;
export const stageAt = (s: { shops: number }, i: number) => STAGE_AT[i] * Math.pow(SHOP_X, s.shops);
export const STAR_BONUS = 0.5;
export const BOOK_BONUS = 0.04;
/** how much of a mix's strength counts (a ×3 mix makes each machine beside it ×2) */
export const MIX_K = 0.5;

// orders, rush hour, away
export const ORDER_S = 55; // about this long between orders
export const ORDER_LIFE = 20;
export const ORDER_PAY_S = 40; // an order pays this many seconds of candy
export const RUSH_X = 5;
export const RUSH_FOR = 30;
export const RUSH_CHARGE_S = 150;
export const OFFLINE_S = 8 * 3600;
export const OFFLINE_SHARE = 0.5;
export const TOWNS = 8; // names in strings; after the last the names go round with a number

export type State = {
  v: 1;
  seed: number;
  candy: number;
  made: number;
  t: number; // seconds played (all shops)
  st: number; // seconds in this shop
  taps: number;
  lv: Record<MachineId, number>;
  row: MachineId[]; // the counter, left to right (owned machines only)
  up: Record<UpId, number>;
  stars: number;
  shops: number; // moves to a bigger town
  book: MixId[]; // mixes found (kept for good)
  served: number; // orders served (all shops)
  orderAt: number; // st the current order came, -1 = none
  order: MixId | null;
  nextOrder: number;
  rush: number; // 0..1 charge
  rushLeft: number;
  best: number; // most sugar stars held
  born: number; // ms of the last Start over (a later one wins across devices)
};

export function hash(a: number, b: number): number {
  let h = (a ^ Math.imul(b + 0x9e3779b9, 0x85ebca6b)) >>> 0;
  h = Math.imul(h ^ (h >>> 15), 0x2c1b3c6d);
  h = Math.imul(h ^ (h >>> 12), 0x297a2d39);
  h ^= h >>> 15;
  return (h >>> 0) / 4294967296;
}

const recM = <T,>(v: (m: MachineDef) => T) => Object.fromEntries(MACHINES.map((m) => [m.id, v(m)])) as Record<MachineId, T>;

export function newState(seed: number): State {
  const s: State = {
    v: 1, seed: seed >>> 0, candy: 0, made: 0, t: 0, st: 0, taps: 0,
    lv: recM(() => 0), row: [], up: { pull: 0, helper: 0, sign: 0, recipe: 0, sacks: 0 },
    stars: 0, shops: 0, book: [], served: 0, orderAt: -1, order: null, nextOrder: 0, rush: 0, rushLeft: 0, best: 0, born: 0,
  };
  s.nextOrder = orderGap(s, 0);
  return s;
}

// ------------------------------------------------------------------------------------------------ machines and mixes
export const mdef = (id: MachineId) => MACHINES.find((m) => m.id === id)!;
export const costOf = (id: MachineId, lv: number) => Math.ceil(mdef(id).cost * Math.pow(GROWTH, lv));
export const upCost = (id: UpId, lv: number) => {
  const u = UPS.find((x) => x.id === id)!;
  return Math.ceil(u.cost * Math.pow(u.growth, lv));
};
export const slots = (s: State) => SLOTS[stage(s)];
/** what a mix multiplies by now (the Recipe upgrade adds 5% of its strength a level) */
export const mixX = (s: State, m: MixId) => 1 + (MIX_X[m] - 1) * MIX_K * (1 + 0.05 * s.up.recipe);
export type Pair = { a: MachineId; b: MachineId; mix: MixId; x: number };
export function pairs(s: State, row = s.row): Pair[] {
  const out: Pair[] = [];
  for (let i = 1; i < row.length; i++) {
    const mix = mixOf(mdef(row[i - 1]).flavour, mdef(row[i]).flavour);
    out.push({ a: row[i - 1], b: row[i], mix, x: mixX(s, mix) });
  }
  return out;
}
/** each machine: its own candy × the mixes on both sides */
export function machineRate(s: State, id: MachineId, row = s.row): number {
  const lv = s.lv[id];
  if (!lv) return 0;
  let r = mdef(id).rate * lv * Math.pow(2, Math.floor(lv / MILESTONE));
  const i = row.indexOf(id);
  if (i > 0) r *= mixX(s, mixOf(mdef(row[i - 1]).flavour, mdef(id).flavour));
  if (i >= 0 && i < row.length - 1) r *= mixX(s, mixOf(mdef(row[i + 1]).flavour, mdef(id).flavour));
  return r;
}
export const starMult = (s: State) => 1 + s.stars * STAR_BONUS;
export const bookMult = (s: State) => 1 + s.book.length * BOOK_BONUS;
export function baseRate(s: State, row = s.row): number {
  let r = 0;
  for (const id of row) r += machineRate(s, id, row);
  return r * starMult(s) * bookMult(s);
}
export const now = (s: State) => (s.rushLeft > 0 ? RUSH_X : 1);
export const rate = (s: State) => baseRate(s) * now(s);
export const tapValue = (s: State) => ((1 + 2 * s.up.pull) * starMult(s) * bookMult(s) + baseRate(s) * 0.02) * now(s);
export const autoTaps = (s: State) => s.up.helper * 0.5;
export const totalRate = (s: State) => rate(s) + autoTaps(s) * tapValue(s);

export function stage(s: State): Stage {
  for (let i = 4; i > 0; i--) if (s.made >= stageAt(s, i)) return i as Stage;
  return 0;
}
/** sugar stars a move would give now */
export const starsFor = (s: State) => (s.made < stageAt(s, 4) ? 0 : Math.floor(3 * Math.pow(s.made / stageAt(s, 4), 0.62) * Math.pow(1.6, s.shops) + 1e-9));

function gain(s: State, n: number) {
  s.candy += n;
  s.made += n;
}
/** sugar that isn't from the clock or a tap (a combo's extra, the golden candy): solo play only, never in a Challenge */
export function gift(s: State, n: number) {
  if (n > 0 && isFinite(n)) gain(s, n);
}
/** put every mix on the counter in the book */
function note(s: State): MixId[] {
  const got: MixId[] = [];
  for (const p of pairs(s)) if (!s.book.includes(p.mix)) {
    s.book.push(p.mix);
    got.push(p.mix);
  }
  return got;
}

// ------------------------------------------------------------------------------------------------ the clock
export function orderGap(s: State, n: number): number {
  return ORDER_S * Math.pow(0.9, s.up.sign) * (0.8 + 0.5 * hash(s.seed + 11, n));
}
/** the mix an order asks for: one the shop could make now, from the seed */
function pickOrder(s: State, n: number): MixId | null {
  const own = s.row.map((id) => mdef(id).flavour);
  if (own.length < 2) return null;
  const can: MixId[] = [];
  for (let i = 0; i < own.length; i++) for (let j = i + 1; j < own.length; j++) can.push(mixOf(own[i], own[j]));
  return can[Math.floor(hash(s.seed + 7, n) * can.length)];
}
export const orderPay = (s: State) => Math.max(40, ORDER_PAY_S * (1 + 0.15 * s.up.sign) * totalRate(s) / now(s));
/** an order is ready to serve when its two machines stand next to each other */
export const canServe = (s: State) => s.order !== null && pairs(s).some((p) => p.mix === s.order);

export function step(s: State, dt: number) {
  let left = Math.max(0, dt);
  for (let guard = 0; left > 1e-9 && guard < 10000; guard++) {
    let h = left;
    const ev = (x: number) => {
      if (x > s.st + 1e-9) h = Math.min(h, x - s.st);
    };
    if (s.rushLeft > 0) h = Math.min(h, s.rushLeft);
    ev(s.orderAt >= 0 ? s.orderAt + ORDER_LIFE : s.nextOrder);
    gain(s, totalRate(s) * h);
    if (s.rushLeft <= 0 && s.row.length) s.rush = Math.min(1, s.rush + h / RUSH_CHARGE_S);
    s.t += h;
    s.st += h;
    left -= h;
    if (s.rushLeft > 0) s.rushLeft = Math.max(0, s.rushLeft - h);
    if (s.orderAt >= 0 && s.st >= s.orderAt + ORDER_LIFE - 1e-9) {
      s.orderAt = -1;
      s.order = null;
      s.nextOrder = s.st + orderGap(s, s.served + Math.floor(s.st));
    } else if (s.orderAt < 0 && s.st >= s.nextOrder - 1e-9) {
      const o = pickOrder(s, s.served + Math.floor(s.st));
      if (o) {
        s.order = o;
        s.orderAt = s.st;
      } else s.nextOrder = s.st + orderGap(s, Math.floor(s.st));
    }
  }
  if (s.stars > s.best) s.best = s.stars;
}

// ------------------------------------------------------------------------------------------------ actions
export function tap(s: State): number {
  const got = tapValue(s);
  gain(s, got);
  s.taps++;
  return got;
}
export function serve(s: State): number | null {
  if (!canServe(s)) return null;
  const got = orderPay(s);
  gain(s, got);
  s.served++;
  s.order = null;
  s.orderAt = -1;
  s.nextOrder = s.st + orderGap(s, s.served);
  return got;
}
export const canRush = (s: State) => s.rush >= 1 - 1e-9 && s.rushLeft <= 0;
export function startRush(s: State): boolean {
  if (!canRush(s)) return false;
  s.rush = 0;
  s.rushLeft = RUSH_FOR;
  return true;
}
export const canBuy = (s: State, id: MachineId) =>
  stage(s) >= mdef(id).stage && s.candy >= costOf(id, s.lv[id]) && (s.lv[id] > 0 || s.row.length < slots(s));
/** buy a machine (a new one goes on the right end of the counter) or a level of one; returns the mixes this found */
export function buy(s: State, id: MachineId): MixId[] | null {
  if (!canBuy(s, id)) return null;
  s.candy -= costOf(id, s.lv[id]);
  s.lv[id]++;
  if (!s.row.includes(id)) s.row.push(id);
  return note(s);
}
export const canBuyUp = (s: State, id: UpId) => s.up[id] < UPS.find((u) => u.id === id)!.max && s.candy >= upCost(id, s.up[id]);
export function buyUp(s: State, id: UpId): boolean {
  if (!canBuyUp(s, id)) return false;
  s.candy -= upCost(id, s.up[id]);
  s.up[id]++;
  if (id === "sign" && s.orderAt < 0) s.nextOrder = Math.min(s.nextOrder, s.st + orderGap(s, s.served));
  return true;
}
/** move a machine to another place on the counter; returns the mixes this found (null = nothing moved) */
export function move(s: State, id: MachineId, to: number): MixId[] | null {
  const i = s.row.indexOf(id);
  if (i < 0) return null;
  const j = Math.max(0, Math.min(s.row.length - 1, Math.floor(to)));
  if (i === j) return null;
  s.row.splice(i, 1);
  s.row.splice(j, 0, id);
  return note(s);
}

export const canMove = (s: State) => s.made >= stageAt(s, 4);
/** Move to a bigger town: +sugar stars for good; the recipe book, shop upgrades, the record and the clock stay. */
export function newShop(s: State): State {
  if (!canMove(s)) return s;
  const n = newState(s.seed + (s.shops + 1) * 7919);
  n.stars = s.stars + starsFor(s);
  n.shops = s.shops + 1;
  n.book = s.book.slice();
  n.up = { ...s.up };
  n.served = s.served;
  n.t = s.t;
  n.best = Math.max(s.best, n.stars);
  n.born = s.born;
  return n;
}

/** candy made while away (s): machines only, at half speed, capped (Sacks add hours) */
export function offline(s: State, away: number): number {
  const cap = OFFLINE_S + s.up.sacks * 3600;
  const t = Math.min(cap, Math.max(0, away));
  if (t < 60) return 0;
  const got = baseRate(s) * t * OFFLINE_SHARE;
  gain(s, got);
  return got;
}

// ------------------------------------------------------------------------------------------------ the best counter
/** the order of machines that makes the most candy (up to 7 machines: 5040 orders, a few ms) */
export function bestRow(s: State): MachineId[] {
  const ids = s.row.slice();
  let best = ids.slice(), bestR = baseRate(s, ids);
  const perm = (a: MachineId[], k: number) => {
    if (k === a.length) {
      const r = baseRate(s, a);
      if (r > bestR * (1 + 1e-9)) {
        bestR = r;
        best = a.slice();
      }
      return;
    }
    for (let i = k; i < a.length; i++) {
      [a[k], a[i]] = [a[i], a[k]];
      perm(a, k + 1);
      [a[k], a[i]] = [a[i], a[k]];
    }
  };
  if (ids.length > 1 && ids.length <= 7) perm(ids, 0);
  return best;
}
/** a mix not in the book yet that one move would make (to try a new recipe), with where to move */
export function newMixMove(s: State): { id: MachineId; to: number; mix: MixId } | null {
  for (const id of s.row) {
    for (let to = 0; to < s.row.length; to++) {
      const r = s.row.filter((x) => x !== id);
      r.splice(to, 0, id);
      const fresh = pairs(s, r).find((p) => !s.book.includes(p.mix));
      if (fresh) return { id, to, mix: fresh.mix };
    }
  }
  return null;
}
/** the one move that brings `mix`'s two machines together */
export function moveFor(s: State, mix: MixId): { id: MachineId; to: number } | null {
  const [fa, fb] = mix.split("_") as [Flavour, Flavour];
  const a = s.row.find((id) => mdef(id).flavour === fa), b = s.row.find((id) => mdef(id).flavour === fb);
  if (!a || !b) return null;
  const ib = s.row.indexOf(b);
  const r = s.row.filter((x) => x !== a);
  const at = r.indexOf(b);
  // next to b on whichever side keeps more candy
  let best: { id: MachineId; to: number } | null = null, bestR = -1;
  for (const to of [at, at + 1]) {
    const rr = r.slice();
    rr.splice(to, 0, a);
    const v = baseRate(s, rr);
    if (v > bestR) {
      bestR = v;
      best = { id: a, to };
    }
  }
  return ib >= 0 ? best : null;
}

// ------------------------------------------------------------------------------------------------ Teach me
export type Advice =
  | { kind: "serve" }
  | { kind: "order"; id: MachineId; to: number }
  | { kind: "rush" }
  | { kind: "move"; id: MachineId; to: number }
  | { kind: "try"; id: MachineId; to: number; mix: MixId }
  | { kind: "buy"; id: MachineId }
  | { kind: "up"; id: UpId }
  | { kind: "shop" }
  | { kind: "tap" };
export function advise(s: State): Advice {
  if (canServe(s)) return { kind: "serve" };
  if (s.order) {
    const m = moveFor(s, s.order);
    if (m) return { kind: "order", ...m };
  }
  if (canRush(s)) return { kind: "rush" };
  if (canMove(s) && starsFor(s) >= Math.max(3, s.stars * 0.5)) return { kind: "shop" };
  const b = bestRow(s);
  if (b.join() !== s.row.join() && baseRate(s, b) > baseRate(s) * 1.05) {
    // the first machine out of place, to where it belongs
    for (let i = 0; i < b.length; i++) if (b[i] !== s.row[i]) return { kind: "move", id: b[i], to: i };
  }
  const t = newMixMove(s);
  if (t && s.book.length < MIXES.length && pairs(s).length && s.t > 20) return { kind: "try", ...t };
  const r = Math.max(0.05, totalRate(s) / now(s));
  let best: Advice = { kind: "tap" }, score = Infinity;
  const consider = (a: Advice, cost: number, perS: number) => {
    if (perS <= 0) return;
    const sc = cost / perS + Math.max(0, cost - s.candy) / r;
    if (sc < score) {
      score = sc;
      best = a;
    }
  };
  const sg = stage(s);
  const mult = starMult(s) * bookMult(s);
  for (const m of MACHINES) {
    if (m.stage > sg) continue;
    const lv = s.lv[m.id];
    if (!lv && s.row.length >= slots(s)) continue;
    const per = (l: number) => m.rate * l * Math.pow(2, Math.floor(l / MILESTONE));
    // a new machine also brings a mix: worth a little more
    const mixK = lv ? machineRate(s, m.id) / Math.max(1e-9, per(lv)) : s.row.length ? 2 : 1;
    consider({ kind: "buy", id: m.id }, costOf(m.id, lv), (per(lv + 1) - per(lv)) * mixK * mult);
  }
  consider({ kind: "up", id: "pull" }, upCost("pull", s.up.pull), 2 * mult * 2.5);
  if (s.up.helper < 10) consider({ kind: "up", id: "helper" }, upCost("helper", s.up.helper), 0.5 * tapValue(s) / now(s));
  if (s.row.length >= 2 && s.up.recipe < 10) consider({ kind: "up", id: "recipe" }, upCost("recipe", s.up.recipe), r * 0.06);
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
  s.candy = num(r.candy);
  s.made = Math.max(num(r.made), s.candy);
  s.t = num(r.t);
  s.st = num(r.st);
  s.taps = int(r.taps, 1e12);
  for (const m of MACHINES) s.lv[m.id] = int((r.lv as Record<string, unknown> | undefined)?.[m.id], 100000);
  const row = Array.isArray(r.row) ? r.row.filter((x, i, a): x is MachineId => MACHINES.some((m) => m.id === x) && a.indexOf(x) === i) : [];
  s.row = row.filter((id) => s.lv[id] > 0);
  for (const m of MACHINES) if (s.lv[m.id] > 0 && !s.row.includes(m.id)) s.row.push(m.id);
  for (const u of UPS) s.up[u.id] = Math.min(u.max, int((r.up as Record<string, unknown> | undefined)?.[u.id]));
  s.stars = int(r.stars, 1e9);
  s.shops = int(r.shops, 1e6);
  if (Array.isArray(r.book)) s.book = r.book.filter((x, i, a): x is MixId => (MIXES as readonly string[]).includes(x as string) && a.indexOf(x) === i);
  s.served = int(r.served, 1e9);
  s.order = (MIXES as readonly string[]).includes(r.order as string) ? (r.order as MixId) : null;
  s.orderAt = s.order && typeof r.orderAt === "number" && r.orderAt >= 0 && r.orderAt <= s.st ? r.orderAt : -1;
  if (s.orderAt < 0) s.order = null;
  s.nextOrder = num(r.nextOrder, s.st + 30);
  s.rush = Math.min(1, num(r.rush));
  s.rushLeft = Math.min(RUSH_FOR, num(r.rushLeft));
  s.best = Math.max(int(r.best, 1e9), s.stars);
  s.born = num(r.born);
  return s;
}
/** the save that's further along: a later Start over wins, then more stars and shops, then more made */
export function further(a: State, b: State): State {
  if (a.born !== b.born) return a.born > b.born ? a : b;
  if (a.shops !== b.shops) return a.shops > b.shops ? a : b;
  if (a.stars !== b.stars) return a.stars > b.stars ? a : b;
  return a.made >= b.made ? a : b;
}
