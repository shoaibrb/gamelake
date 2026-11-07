/**
 * River Crossing: get everyone across a river in a small boat without anyone being eaten.
 *
 * Every puzzle is a Spec: which animals there are, how many fit in the boat and which animal eats which.
 * A position is just how many of each kind stand on each bank and where the boat is, so a breadth-first search
 * gives the fewest crossings (par), the next move for "Teach me" and whether a level can be solved at all.
 */

export type Kind = "fox" | "chicken" | "corn";
export type Side = 0 | 1; // 0 = start bank, 1 = safe bank

/** `outnumber`: foxes win only when there are more foxes than chickens (the classic puzzle).
 *  `any`: they cannot be left alone together at all (fox, chicken and corn with a farmer). */
export type Danger = { pred: Kind; prey: Kind; mode: "outnumber" | "any" };

export type Spec = {
  kinds: Kind[];
  /** How many of each kind, in the order of `kinds`. */
  counts: number[];
  /** Seats in the boat. */
  cap: number;
  /** A farmer rows: the boat may cross empty and the rule only matters on the bank the farmer left. */
  farmer: boolean;
  danger: Danger[];
};

export type Counts = number[];
export type Pos = { l: Counts; r: Counts; side: Side };

const FOX_RULE: Danger[] = [{ pred: "fox", prey: "chicken", mode: "outnumber" }];

const classic = (c: number, f: number, cap: number): Spec => ({ kinds: ["chicken", "fox"], counts: [c, f], cap, farmer: false, danger: FOX_RULE });

export type Level = { n: number; id: string; spec: Spec };

/** The seven levels, easiest first. Every one is checked solvable by `par()` (see scripts below). */
export const LEVELS: Level[] = [
  {
    n: 1,
    id: "corn",
    spec: {
      kinds: ["fox", "chicken", "corn"],
      counts: [1, 1, 1],
      cap: 1,
      farmer: true,
      danger: [
        { pred: "fox", prey: "chicken", mode: "any" },
        { pred: "chicken", prey: "corn", mode: "any" },
      ],
    },
  },
  { n: 2, id: "two", spec: classic(2, 2, 2) },
  { n: 3, id: "three2", spec: classic(3, 2, 2) },
  { n: 4, id: "three", spec: classic(3, 3, 2) },
  { n: 5, id: "four", spec: classic(4, 4, 3) },
  { n: 6, id: "five", spec: classic(5, 5, 3) },
  { n: 7, id: "six", spec: classic(6, 6, 4) },
];

export const DAILY_LEVEL = "daily";
export type Tier = "easy" | "medium" | "hard";
/** The leaderboard tier of a level (scores are kept per easy / medium / hard). */
export const tierOf = (n: number): Tier => (n <= 2 ? "easy" : n <= 4 ? "medium" : "hard");

// ---------- rules ----------

const idx = (s: Spec, k: Kind) => s.kinds.indexOf(k);

/** Is this bank safe to leave as it is, with nobody watching it? */
export function bankSafe(s: Spec, bank: Counts): boolean {
  for (const d of s.danger) {
    const a = idx(s, d.pred);
    const b = idx(s, d.prey);
    if (a < 0 || b < 0) continue;
    const pred = bank[a];
    const prey = bank[b];
    if (prey <= 0) continue;
    if (d.mode === "any" ? pred > 0 : pred > prey) return false;
  }
  return true;
}

export const sum = (c: Counts) => c.reduce((a, b) => a + b, 0);
const key = (p: Pos) => `${p.side}|${p.l.join(",")}`;

export function start(s: Spec): Pos {
  return { l: [...s.counts], r: s.counts.map(() => 0), side: 0 };
}

export const isDone = (p: Pos) => sum(p.l) === 0;

/** Does a crossing with this load keep every bank safe? In the farmer puzzle only the bank he leaves matters. */
export function crossingOk(s: Spec, p: Pos, load: Counts): boolean {
  const next = apply(p, load);
  if (s.farmer) {
    // the farmer is on the arrival bank; the bank he left must hold no danger
    return bankSafe(s, p.side === 0 ? next.l : next.r);
  }
  return bankSafe(s, next.l) && bankSafe(s, next.r);
}

/** The position after a crossing with `load` (counts per kind, taken from the bank the boat is at). */
export function apply(p: Pos, load: Counts): Pos {
  const from = p.side === 0 ? p.l : p.r;
  const to = p.side === 0 ? p.r : p.l;
  const nf = from.map((v, i) => v - load[i]);
  const nt = to.map((v, i) => v + load[i]);
  return p.side === 0 ? { l: nf, r: nt, side: 1 } : { l: nt, r: nf, side: 0 };
}

/** All loads that fit in the boat from this bank (at least one passenger unless a farmer rows). */
export function loads(s: Spec, p: Pos): Counts[] {
  const from = p.side === 0 ? p.l : p.r;
  const out: Counts[] = [];
  const cur: number[] = [];
  const go = (i: number, left: number) => {
    if (i === from.length) {
      if (s.farmer || left < s.cap) out.push([...cur]);
      return;
    }
    for (let v = 0; v <= Math.min(from[i], left); v++) {
      cur[i] = v;
      go(i + 1, left - v);
    }
  };
  go(0, s.cap);
  return out.filter((l) => (s.farmer ? sum(l) <= s.cap : sum(l) >= 1 && sum(l) <= s.cap));
}

// ---------- solver ----------

export type Plan = { load: Counts; pos: Pos };

/** Shortest list of crossings from `p` to everyone across, or null when this position is stuck. */
export function solve(s: Spec, p: Pos): Plan[] | null {
  if (isDone(p)) return [];
  const prev = new Map<string, { from: string; load: Counts; pos: Pos } | null>();
  const q: Pos[] = [p];
  prev.set(key(p), null);
  const byKey = new Map<string, Pos>([[key(p), p]]);
  for (let h = 0; h < q.length; h++) {
    const cur = q[h];
    for (const load of loads(s, cur)) {
      if (!crossingOk(s, cur, load)) continue;
      const nx = apply(cur, load);
      const k = key(nx);
      if (prev.has(k)) continue;
      prev.set(k, { from: key(cur), load, pos: nx });
      byKey.set(k, nx);
      if (isDone(nx)) {
        const plan: Plan[] = [];
        let at: string | undefined = k;
        while (at) {
          const e = prev.get(at);
          if (!e) break;
          plan.unshift({ load: e.load, pos: e.pos });
          at = e.from;
        }
        return plan;
      }
      q.push(nx);
    }
  }
  return null;
}

/** The fewest crossings for a whole puzzle (null if it cannot be solved). */
export function par(s: Spec): number | null {
  const r = solve(s, start(s));
  return r ? r.length : null;
}

export function starsFor(steps: number, parN: number, hints: number): number {
  const base = steps <= parN ? 3 : steps <= parN + 3 ? 2 : 1;
  return Math.max(1, base - Math.min(hints, 2));
}

// ---------- daily puzzles ----------

const mulberry32 = (a: number) => () => {
  a |= 0;
  a = (a + 0x6d2b79f5) | 0;
  let t = Math.imul(a ^ (a >>> 15), 1 | a);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const hashSeed = (str: string) => {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return h >>> 0;
};

/** Every solvable fox and chicken puzzle worth a daily: not trivial, not endless. Built once, in a fixed order. */
let pool: { spec: Spec; par: number }[] | null = null;
export function dailyPool() {
  if (pool) return pool;
  const out: { spec: Spec; par: number }[] = [];
  for (let cap = 2; cap <= 4; cap++)
    for (let c = 2; c <= 7; c++)
      for (let f = 2; f <= c; f++) {
        const spec = classic(c, f, cap);
        const n = par(spec);
        if (n !== null && n >= 5 && n <= 25 && c + f <= 13) out.push({ spec, par: n });
      }
  pool = out;
  return out;
}

/**
 * Today's puzzle: walk a shuffled copy of the pool each round, so it does not repeat soon.
 * The new order starts on the first day of the round, never mid-day.
 */
export function dailyIndex(n: number, day: string): number {
  const [y, m, d] = day.split("-").map(Number);
  const i = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2026, 10, 9)) / 86_400_000);
  const round = Math.floor(i / n);
  const order = (r: number) => {
    const a = Array.from({ length: n }, (_, k) => k);
    const rand = mulberry32(hashSeed(`rivercrossing-round-${r}`));
    for (let k = a.length - 1; k > 0; k--) {
      const j = Math.floor(rand() * (k + 1));
      [a[k], a[j]] = [a[j], a[k]];
    }
    return a;
  };
  const cur = order(round);
  // never the same puzzle two days running across rounds
  if (n > 1 && cur[0] === order(round - 1)[n - 1]) [cur[0], cur[1]] = [cur[1], cur[0]];
  return cur[((i % n) + n) % n];
}

export function dailyPuzzle(day: string): { spec: Spec; par: number } {
  const p = dailyPool();
  return p[dailyIndex(p.length, day)];
}
