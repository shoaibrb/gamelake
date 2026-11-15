/**
 * Mahjong solitaire: match pairs of free tiles until the board is clear.
 * A tile is free when nothing lies on top of it and its left or right side is open.
 * Deals are built by playing a random game backwards, so every deal can be cleared.
 */
import { mulberry32 } from "../cards/cards";

export type Difficulty = "easy" | "medium" | "hard";
export type Slot = { x: number; y: number; z: number };
export type State = { slots: Slot[]; kinds: (number | null)[] }; // kinds[i] = tile kind, null once removed

/** 34 regular kinds (3 suits x 9, 4 winds, 3 gems) + 4 flowers + 4 seasons. */
export const KIND_COUNT = 42;
/** Tiles that match each other: identical regular tiles, or any flower with any flower, any season with any season. */
export const matchKey = (k: number) => (k < 34 ? k : k < 38 ? 100 : 101);

function rect(z: number, x0: number, y0: number, w: number, h: number): Slot[] {
  const out: Slot[] = [];
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) out.push({ x: x0 + x, y: y0 + y, z });
  return out;
}

/** Portrait layouts that read well on a phone; numbers are tile units. */
export const LAYOUTS: Record<Difficulty, Slot[]> = {
  // 48 + 24 = 72
  easy: [...rect(0, 0, 0, 6, 8), ...rect(1, 1, 1, 4, 6)],
  // 64 + 36 + 8 = 108
  medium: [
    ...rect(0, 0, 0, 8, 8),
    ...rect(1, 1, 1, 6, 6),
    ...rect(2, 2, 3, 4, 2),
  ],
  // 80 + 48 + 16 = 144
  hard: [
    ...rect(0, 0, 0, 8, 10),
    ...rect(1, 1, 1, 6, 8),
    ...rect(2, 2, 3, 4, 4),
  ],
};

/** Rows centred in an 8-wide board, one width per row from `y0` down: the Christmas tree layouts. */
function rows(z: number, y0: number, widths: number[]): Slot[] {
  return widths.flatMap((w, i) => rect(z, (8 - w) / 2, y0 + i, w, 1));
}

/** Christmas Mahjong: the tiles stacked as a Christmas tree (layers get narrower towards the top). */
export const XMAS_LAYOUTS: Record<Difficulty, Slot[]> = {
  // 42 + 18 + 4 = 64
  easy: [...rows(0, 0, [2, 4, 4, 6, 6, 8, 8, 2, 2]), ...rows(1, 1, [2, 2, 4, 4, 6]), ...rows(2, 3, [2, 2])],
  // 50 + 24 + 8 + 2 = 84
  medium: [...rows(0, 0, [2, 4, 4, 6, 6, 8, 8, 8, 2, 2]), ...rows(1, 1, [2, 2, 4, 4, 6, 6]), ...rows(2, 3, [2, 2, 4]), ...rows(3, 4, [2])],
  // 56 + 34 + 16 + 6 + 2 = 114 slots over 5 layers (112 tiles after the even trim)
  hard: [
    ...rows(0, 0, [2, 4, 6, 6, 8, 8, 8, 8, 2, 2]),
    ...rows(1, 1, [2, 4, 4, 6, 6, 6, 6]),
    ...rows(2, 2, [2, 2, 4, 4, 4]),
    ...rows(3, 3, [2, 2, 2]),
    ...rows(4, 4, [2]),
  ],
};

const at = (slots: Slot[], alive: boolean[]) => {
  const m = new Map<string, number>();
  slots.forEach((s, i) => alive[i] && m.set(`${s.x},${s.y},${s.z}`, i));
  return m;
};

export function freeMask(slots: Slot[], alive: boolean[]): boolean[] {
  const m = at(slots, alive);
  return slots.map((s, i) => {
    if (!alive[i]) return false;
    if (m.has(`${s.x},${s.y},${s.z + 1}`)) return false;
    const left = m.has(`${s.x - 1},${s.y},${s.z}`);
    const right = m.has(`${s.x + 1},${s.y},${s.z}`);
    return !left || !right;
  });
}

/** Pairs of kinds for `n` tiles: every regular kind appears as two pairs before any repeats. */
function kindPairs(n: number, rand: () => number): number[][] {
  const pairs: number[][] = [];
  const full: number[][] = [];
  for (let k = 0; k < 34; k++) full.push([k, k], [k, k]);
  full.push([34, 35], [36, 37], [38, 39], [40, 41]);
  // shuffle and take as many as needed
  for (let i = full.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [full[i], full[j]] = [full[j], full[i]];
  }
  for (let i = 0; i < n / 2; i++) pairs.push(full[i % full.length]);
  return pairs;
}

/** Fill the given slots (indices) with tiles so they can be cleared, by removing random free pairs. */
function fillSolvable(
  slots: Slot[],
  use: number[],
  rand: () => number,
): Map<number, number> | null {
  const alive = slots.map((_, i) => use.includes(i));
  const order: [number, number][] = [];
  for (let step = 0; step < use.length / 2; step++) {
    const free = freeMask(slots, alive)
      .map((f, i) => (f ? i : -1))
      .filter((i) => i >= 0);
    if (free.length < 2) return null;
    // prefer pairs that don't take both tiles from the same spot, keeps boards open
    const a = free[Math.floor(rand() * free.length)];
    const rest = free.filter((i) => i !== a);
    const b = rest[Math.floor(rand() * rest.length)];
    alive[a] = false;
    alive[b] = false;
    order.push([a, b]);
  }
  const pairs = kindPairs(use.length, rand);
  const kinds = new Map<number, number>();
  order.forEach(([a, b], i) => {
    kinds.set(a, pairs[i][0]);
    kinds.set(b, pairs[i][1]);
  });
  return kinds;
}

export function deal(d: Difficulty, seed: number, slots: Slot[] = LAYOUTS[d]): State {
  const rand = mulberry32(seed);
  for (let tries = 0; tries < 50; tries++) {
    const kinds = fillSolvable(
      slots,
      slots.map((_, i) => i),
      rand,
    );
    if (kinds) return { slots, kinds: slots.map((_, i) => kinds.get(i)!) };
  }
  throw new Error("could not deal");
}

export const aliveMask = (s: State) => s.kinds.map((k) => k !== null);
export const remaining = (s: State) => s.kinds.filter((k) => k !== null).length;

export function canMatch(s: State, a: number, b: number) {
  if (a === b) return false;
  const ka = s.kinds[a];
  const kb = s.kinds[b];
  if (ka === null || kb === null || matchKey(ka) !== matchKey(kb)) return false;
  const free = freeMask(s.slots, aliveMask(s));
  return free[a] && free[b];
}

export function remove(s: State, a: number, b: number): State {
  const kinds = s.kinds.slice();
  kinds[a] = null;
  kinds[b] = null;
  return { slots: s.slots, kinds };
}

/** All matchable pairs right now. */
export function moves(s: State): [number, number][] {
  const free = freeMask(s.slots, aliveMask(s));
  const byKey = new Map<number, number[]>();
  free.forEach((f, i) => {
    if (!f) return;
    const k = matchKey(s.kinds[i]!);
    byKey.set(k, [...(byKey.get(k) ?? []), i]);
  });
  const out: [number, number][] = [];
  for (const list of byKey.values())
    for (let i = 0; i < list.length; i++)
      for (let j = i + 1; j < list.length; j++) out.push([list[i], list[j]]);
  return out;
}

/** Re-deal the tiles still on the board so the game can still be finished. */
export function shuffle(s: State, seed: number): State {
  const use = s.kinds
    .map((k, i) => (k === null ? -1 : i))
    .filter((i) => i >= 0);
  const rand = mulberry32(seed);
  const left = use.map((i) => s.kinds[i]!);
  for (let tries = 0; tries < 60; tries++) {
    const alive = s.slots.map((_, i) => s.kinds[i] !== null);
    const order: [number, number][] = [];
    let ok = true;
    for (let step = 0; step < use.length / 2; step++) {
      const free = freeMask(s.slots, alive)
        .map((f, i) => (f ? i : -1))
        .filter((i) => i >= 0);
      if (free.length < 2) {
        ok = false;
        break;
      }
      const a = free[Math.floor(rand() * free.length)];
      const rest = free.filter((i) => i !== a);
      const b = rest[Math.floor(rand() * rest.length)];
      alive[a] = alive[b] = false;
      order.push([a, b]);
    }
    if (!ok) continue;
    // regroup the remaining tiles into matching pairs, then hand them out in that order
    const groups = new Map<number, number[]>();
    left.forEach((k) =>
      groups.set(matchKey(k), [...(groups.get(matchKey(k)) ?? []), k]),
    );
    const pairs: number[][] = [];
    for (const g of groups.values())
      for (let i = 0; i + 1 < g.length; i += 2) pairs.push([g[i], g[i + 1]]);
    for (let i = pairs.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
    }
    const kinds = s.kinds.slice();
    order.forEach(([a, b], i) => {
      kinds[a] = pairs[i][0];
      kinds[b] = pairs[i][1];
    });
    return { slots: s.slots, kinds };
  }
  return s;
}

/* ------------------------------------------------------------------ */
/* "Teach me"                                                          */
/* ------------------------------------------------------------------ */

/** Who touches whom: tiles right on top, beside (left/right) and right underneath. */
type Geo = {
  above: number[];
  left: number[];
  right: number[];
  below: number[];
};
const geoCache = new WeakMap<Slot[], Geo>();
function geoOf(slots: Slot[]): Geo {
  let g = geoCache.get(slots);
  if (g) return g;
  const m = new Map<string, number>();
  slots.forEach((p, i) => m.set(`${p.x},${p.y},${p.z}`, i));
  const find = (x: number, y: number, z: number) =>
    m.get(`${x},${y},${z}`) ?? -1;
  g = {
    above: slots.map((p) => find(p.x, p.y, p.z + 1)),
    left: slots.map((p) => find(p.x - 1, p.y, p.z)),
    right: slots.map((p) => find(p.x + 1, p.y, p.z)),
    below: slots.map((p) => find(p.x, p.y, p.z - 1)),
  };
  geoCache.set(slots, g);
  return g;
}

const isFree = (g: Geo, alive: boolean[], i: number) => {
  if (!alive[i]) return false;
  const on = (j: number) => j >= 0 && alive[j];
  return !on(g.above[i]) && (!on(g.left[i]) || !on(g.right[i]));
};

/** How many tiles a tile holds back: the stack under it, plus the row it ends. */
function holds(g: Geo, alive: boolean[], i: number) {
  let n = 0;
  for (let j = g.below[i]; j >= 0 && alive[j]; j = g.below[j]) n++;
  const on = (j: number) => j >= 0 && alive[j];
  // a tile at the end of a row keeps the rest of that row waiting
  const side = !on(g.left[i]) ? g.right : !on(g.right[i]) ? g.left : null;
  if (side) for (let j = side[i]; on(j); j = side[j]) n++;
  return n;
}

/** Tiles that become free once `a` and `b` are gone. */
function newlyFree(g: Geo, alive: boolean[], a: number, b: number) {
  const before = alive.map((_, i) => isFree(g, alive, i));
  const after = alive.slice();
  after[a] = after[b] = false;
  let n = 0;
  for (let i = 0; i < after.length; i++)
    if (after[i] && !before[i] && isFree(g, after, i)) n++;
  return n;
}

/**
 * Can the board still be cleared? A depth-first search that remembers dead
 * ends and takes "safe" pairs without branching (when every tile of a kind
 * left is free, matching two of them can never hurt). Gives up (null) after
 * `budget` positions, so it always stays quick.
 */
const proven = new Map<string, boolean>(); // positions already known to be winnable or stuck
const posId = (kinds: (number | null)[], alive: boolean[]) =>
  kinds.map((k, i) => (alive[i] ? k : "")).join(",");

function solvable(s: State, budget: { n: number }): boolean | null {
  const g = geoOf(s.slots);
  const alive = aliveMask(s);
  const keys = s.kinds.map((k) => (k === null ? -1 : matchKey(k)));
  if (proven.size > 200_000) proven.clear();
  let left = alive.filter(Boolean).length;
  const rec = (): boolean | null => {
    if (!left) return true;
    const id = posId(s.kinds, alive);
    const known = proven.get(id);
    if (known !== undefined) return known;
    if (--budget.n < 0) return null;
    const freeBy = new Map<number, number[]>();
    const aliveBy = new Map<number, number>();
    alive.forEach((a, i) => {
      if (!a) return;
      aliveBy.set(keys[i], (aliveBy.get(keys[i]) ?? 0) + 1);
      if (isFree(g, alive, i))
        freeBy.set(keys[i], [...(freeBy.get(keys[i]) ?? []), i]);
    });
    const tryPair = (a: number, b: number) => {
      alive[a] = alive[b] = false;
      left -= 2;
      const r = rec();
      alive[a] = alive[b] = true;
      left += 2;
      return r;
    };
    let result: boolean | null = false;
    const safe = [...freeBy.entries()].find(
      ([k, l]) => l.length >= 2 && l.length === aliveBy.get(k),
    );
    if (safe) result = tryPair(safe[1][0], safe[1][1]);
    else {
      const pairs: [number, number, number][] = [];
      for (const l of freeBy.values())
        for (let x = 0; x < l.length; x++)
          for (let y = x + 1; y < l.length; y++)
            pairs.push([
              l[x],
              l[y],
              holds(g, alive, l[x]) + holds(g, alive, l[y]),
            ]);
      pairs.sort((p, q) => q[2] - p[2]);
      for (const [a, b] of pairs) {
        const r = tryPair(a, b);
        if (r !== false) {
          result = r;
          break;
        }
      }
    }
    if (result !== null) proven.set(id, result);
    return result;
  };
  return rec();
}

export type LessonKind =
  | "only"
  | "bury"
  | "careful"
  | "four"
  | "three"
  | "frees"
  | "plain"
  | "shuffle"
  | "lost";
export type Lesson = {
  kind: LessonKind;
  pair: [number, number] | null;
  n?: number;
};

/**
 * "Teach me": the pair a careful player would take, and why. Pairs that free
 * the most tiles go first (tiles on top of stacks and at the ends of long
 * rows); with three or four of a kind free, the right two; and the pick is
 * checked with a quick search so it never leaves the board stuck.
 */
export function teach(s: State): Lesson {
  const g = geoOf(s.slots);
  const alive = aliveMask(s);
  const all = moves(s);
  if (!all.length) return { kind: "shuffle", pair: null };
  const ranked = all
    .map(([a, b]) => ({
      pair: [a, b] as [number, number],
      frees: newlyFree(g, alive, a, b),
      holds: holds(g, alive, a) + holds(g, alive, b),
    }))
    .sort((p, q) => q.frees - p.frees || q.holds - p.holds);

  let pick = ranked[0];
  let topIsTrap = false;
  if (all.length > 1) {
    // keep the board winnable: first pair (best first) the search can clear the board after
    const budget = { n: 2500 };
    let unknown: (typeof ranked)[number] | null = null;
    let found = false;
    let allDead = true;
    for (const c of ranked) {
      const r = solvable(remove(s, ...c.pair), budget);
      if (r === true) {
        pick = c;
        found = true;
        break;
      }
      if (r === null) {
        allDead = false;
        unknown ??= c;
      } else if (c === ranked[0]) topIsTrap = true;
      // once the search budget is spent, only positions already proven are checked
    }
    if (!found) {
      if (allDead) return { kind: "lost", pair: null };
      if (unknown) pick = unknown;
    }
  } else return { kind: "only", pair: pick.pair };

  const [a, b] = pick.pair;
  const key = matchKey(s.kinds[a]!);
  const same = s.kinds
    .map((k, i) => (k !== null && matchKey(k) === key ? i : -1))
    .filter((i) => i >= 0);
  const freeSame = same.filter((i) => isFree(g, alive, i));
  if (freeSame.length === 3 && same.length === 4) {
    // is the last one buried under one of the free three? then that one must go now
    const last = same.find((i) => !freeSame.includes(i))!;
    const onTop = freeSame.find((i) => {
      for (let j = g.below[i]; j >= 0; j = g.below[j])
        if (j === last) return true;
      return false;
    });
    if (onTop !== undefined && (onTop === a || onTop === b))
      return { kind: "bury", pair: pick.pair };
  }
  if (topIsTrap && pick !== ranked[0])
    return { kind: "careful", pair: pick.pair };
  if (freeSame.length === 4) return { kind: "four", pair: pick.pair };
  if (freeSame.length === 3) return { kind: "three", pair: pick.pair };
  if (pick.frees > 0) return { kind: "frees", pair: pick.pair, n: pick.frees };
  return { kind: "plain", pair: pick.pair };
}
