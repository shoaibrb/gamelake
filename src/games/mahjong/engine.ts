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
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) out.push({ x: x0 + x, y: y0 + y, z });
  return out;
}

/** Portrait layouts that read well on a phone; numbers are tile units. */
export const LAYOUTS: Record<Difficulty, Slot[]> = {
  // 48 + 24 = 72
  easy: [...rect(0, 0, 0, 6, 8), ...rect(1, 1, 1, 4, 6)],
  // 64 + 36 + 8 = 108
  medium: [...rect(0, 0, 0, 8, 8), ...rect(1, 1, 1, 6, 6), ...rect(2, 2, 3, 4, 2)],
  // 80 + 48 + 16 = 144
  hard: [...rect(0, 0, 0, 8, 10), ...rect(1, 1, 1, 6, 8), ...rect(2, 2, 3, 4, 4)],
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
function fillSolvable(slots: Slot[], use: number[], rand: () => number): Map<number, number> | null {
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

export function deal(d: Difficulty, seed: number): State {
  const slots = LAYOUTS[d];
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
  for (const list of byKey.values()) for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) out.push([list[i], list[j]]);
  return out;
}

/** Re-deal the tiles still on the board so the game can still be finished. */
export function shuffle(s: State, seed: number): State {
  const use = s.kinds.map((k, i) => (k === null ? -1 : i)).filter((i) => i >= 0);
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
    left.forEach((k) => groups.set(matchKey(k), [...(groups.get(matchKey(k)) ?? []), k]));
    const pairs: number[][] = [];
    for (const g of groups.values()) for (let i = 0; i + 1 < g.length; i += 2) pairs.push([g[i], g[i + 1]]);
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
