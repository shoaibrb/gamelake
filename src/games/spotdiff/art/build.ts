/**
 * The level builder: from a scene and a seed it fills the slots (picture A), then picks the differences and applies each to
 * one picture or the other. Same scene + seed + difficulty = the same level for everyone (Daily, Challenge, boards).
 *
 * Rules for differences: one per slot; their tap boxes never overlap (with a margin); each is big enough for its difficulty;
 * Easy only uses plain changes (missing, colour, other variant, count), Hard also small and subtle ones (a step's move, a
 * slightly smaller thing, a neighbouring colour).
 */
import { makeItem, PROPS } from "./props";
import { sceneById } from "./scenes";
import type { Diff, Item, Layout, Level, Op, Role } from "./types";
import { H, W } from "./types";

export type Difficulty = "easy" | "medium" | "hard";
export const DIFF_COUNT: Record<Difficulty, number> = { easy: 5, medium: 7, hard: 9 };
/** Smallest tap box (area in scene px²) a difference may have. */
const MIN_AREA: Record<Difficulty, number> = { easy: 520, medium: 260, hard: 150 };
/** Extra room round a box when tapping (scene px). */
export const TAP_PAD = 6;

export function rng(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Box = [number, number, number, number];

/** An item's box in scene coordinates. */
export function boxOf(it: Item): Box {
  const [x0, y0, x1, y1] = PROPS[it.k].box;
  const a = it.f ? -x1 : x0;
  const b = it.f ? -x0 : x1;
  return [it.x + a * it.s, it.y + y0 * it.s, it.x + b * it.s, it.y + y1 * it.s];
}
const union = (a: Box, b: Box): Box => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])];
const area = (b: Box) => (b[2] - b[0]) * (b[3] - b[1]);
const overlaps = (a: Box, b: Box, m: number) => a[0] - m < b[2] && b[0] - m < a[2] && a[1] - m < b[3] && b[1] - m < a[3];

/** Colours next to each other (Hard's subtle colour change). */
const NEAR: Partial<Record<Role, Role[]>> = {
  red: ["orange", "pink"], orange: ["red", "yellow"], yellow: ["orange"], green: ["teal", "leaf"], teal: ["green", "blue"],
  blue: ["teal", "purple", "navy"], purple: ["blue", "pink"], pink: ["red", "purple"], white: ["cream", "yellow"], wood: ["brown"],
};

function pick<T>(list: T[], rand: () => number): T {
  return list[Math.floor(rand() * list.length)];
}

/** Picture A of a scene for a seed. */
export function layoutOf(sceneId: string, rand: () => number): Layout {
  const scene = sceneById(sceneId);
  const items = scene.slots.map((sl) => {
    if (!sl.fixed && rand() > (sl.fill ?? 0.8)) return null;
    const k = pick(sl.kinds, rand);
    const [lo, hi] = sl.s ?? [1, 1];
    return makeItem(k, sl.x, sl.y, +(lo + rand() * (hi - lo)).toFixed(2), rand);
  });
  return { scene: scene.id, bg: Math.floor(rand() * scene.bgVariants), items };
}

type Cand = { slot: number; op: Op; next: Item | null; box: Box };

/** Every change the layout could show at this difficulty. */
function candidates(a: Layout, d: Difficulty, rand: () => number): Cand[] {
  const scene = sceneById(a.scene);
  const out: Cand[] = [];
  const hard = d === "hard";
  scene.slots.forEach((sl, i) => {
    const it = a.items[i];
    if (!sl.fixed) {
      // something there in one picture only
      const there = it ?? makeItem(pick(sl.kinds, rand), sl.x, sl.y, sl.s ? sl.s[0] : 1, rand);
      out.push({ slot: i, op: "presence", next: it ? null : there, box: boxOf(there) });
    }
    if (!it) return;
    const def = PROPS[it.k];
    const plain = d === "easy";
    for (const op of def.ops) {
      if (plain && (op === "flip" || op === "move" || op === "size" || def.subtle?.includes(op))) continue;
      let next: Item | null = null;
      if (op === "colour" && def.colours && def.colours.length > 1) {
        const near = hard ? (NEAR[it.c] ?? []).filter((c) => def.colours!.includes(c)) : [];
        const pool = near.length ? near : def.colours.filter((c) => c !== it.c);
        next = { ...it, c: pick(pool, rand) };
      } else if (op === "variant" && (def.variants ?? 1) > 1) {
        const v = (it.v + 1 + Math.floor(rand() * (def.variants! - 1))) % def.variants!;
        next = { ...it, v };
      } else if (op === "count" && def.count) {
        const [lo, hi] = def.count;
        const n = it.n >= hi ? it.n - 1 : it.n <= lo ? it.n + 1 : it.n + (rand() < 0.5 ? -1 : 1);
        next = { ...it, n };
      } else if (op === "flip") next = { ...it, f: !it.f };
      else if (op === "size") next = { ...it, s: +(it.s * (hard ? 0.84 : 0.72)).toFixed(2) };
      else if (op === "move" && (sl.room ?? 0) > 0) {
        const r = Math.min(sl.room!, hard ? 7 : sl.room!);
        next = { ...it, x: it.x + (rand() < 0.5 ? -r : r) };
      }
      if (next) out.push({ slot: i, op, next, box: union(boxOf(it), boxOf(next)) });
    }
  });
  return out;
}

/** A level: picture A, picture B and where the differences are. */
export function buildLevel(sceneId: string, seed: number, d: Difficulty): Level {
  const rand = rng(seed);
  const base = layoutOf(sceneId, rand);
  const cands = candidates(base, d, rand).filter((c) => area(c.box) >= MIN_AREA[d] && c.box[0] >= -2 && c.box[1] >= -2 && c.box[2] <= W + 2 && c.box[3] <= H + 2);
  // shuffle, then take one change per slot with boxes apart
  for (let i = cands.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [cands[i], cands[j]] = [cands[j], cands[i]];
  }
  const want = DIFF_COUNT[d];
  const picked: Cand[] = [];
  for (const c of cands) {
    if (picked.length >= want) break;
    if (picked.some((p) => p.slot === c.slot || overlaps(p.box, c.box, 4))) continue;
    picked.push(c);
  }
  const a: Layout = { ...base, items: base.items.slice() };
  const b: Layout = { ...base, items: base.items.slice() };
  for (const c of picked) {
    // the change goes into one picture or the other
    if (rand() < 0.5) b.items[c.slot] = c.next;
    else {
      a.items[c.slot] = c.next;
      if (c.op === "presence" && !base.items[c.slot]) b.items[c.slot] = null;
    }
  }
  const diffs: Diff[] = picked.map((c) => ({ slot: c.slot, op: c.op, box: c.box }));
  return { scene: sceneId, seed, a, b, diffs };
}

/** The difference at a tap (scene coordinates), if any and not found yet. */
export function hit(level: Level, found: boolean[], x: number, y: number, pad = TAP_PAD): number {
  let best = -1;
  let bestD = Infinity;
  level.diffs.forEach((d, i) => {
    if (found[i]) return;
    const [x0, y0, x1, y1] = d.box;
    if (x < x0 - pad || x > x1 + pad || y < y0 - pad || y > y1 + pad) return;
    const dd = Math.hypot(x - (x0 + x1) / 2, y - (y0 + y1) / 2);
    if (dd < bestD) {
      bestD = dd;
      best = i;
    }
  });
  return best;
}
