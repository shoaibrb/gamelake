/**
 * The level builder: from a scene and a seed it fills the slots (picture A), then picks the differences and applies each to
 * one picture or the other. Same scene + seed + difficulty = the same level for everyone (Daily, Challenge, boards).
 *
 * Rules for differences: one per slot; their tap boxes never overlap (with a margin); each is big enough for its difficulty;
 * Easy only uses plain changes (missing, colour, other variant, count); moves and shrinks are always big enough to see (a
 * move is at least 40% of the thing's width, a third on Hard, within its slot's room and clear of its neighbours), Hard also subtle ones (a
 * slightly smaller thing, a neighbouring colour).
 */
import { makeItem, PROPS } from "./props";
import { PALETTES } from "./render";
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

/** Colours next to each other (Hard's subtle colour change), kept only where every look still tells them apart. */
const NEAR_ALL: Partial<Record<Role, Role[]>> = {
  red: ["orange", "pink"], orange: ["red", "yellow"], yellow: ["orange"], green: ["teal", "leaf"], teal: ["green", "blue"],
  blue: ["teal", "purple", "navy"], purple: ["blue", "pink"], pink: ["red", "purple"], white: ["cream", "yellow"], wood: ["brown"],
};
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** The smallest distance between two roles in any look (RGB). */
const apart = (a: Role, b: Role) =>
  Math.min(...Object.values(PALETTES).map((p) => {
    const x = rgb(p[a]);
    const y = rgb(p[b]);
    return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]);
  }));
const NEAR: Partial<Record<Role, Role[]>> = Object.fromEntries(
  Object.entries(NEAR_ALL).map(([a, list]) => [a, list!.filter((b) => apart(a as Role, b) >= 55)]),
);

function pick<T>(list: T[], rand: () => number): T {
  return list[Math.floor(rand() * list.length)];
}

/** Colours of the things drawn under a box (earlier slots it overlaps): a cushion on a sofa of its own colour would vanish. */
function under(items: (Item | null)[], before: number, b: Box, avoid: Role[] = []): Role[] {
  const out: Role[] = avoid.slice();
  for (let j = 0; j < before; j++) {
    const o = items[j];
    if (o && overlaps(boxOf(o), b, 0)) out.push(o.c);
  }
  return out;
}
/** `it` in a colour that stands out from what lies beneath it (unchanged when it already does, or has no choice). */
function standOut(it: Item, items: (Item | null)[], slot: number, rand: () => number, avoid?: Role[]): Item {
  const cols = PROPS[it.k].colours;
  if (!cols) return it;
  const bad = under(items, slot, boxOf(it), avoid);
  if (!bad.some((c) => apart(c, it.c) < 55)) return it;
  const ok = cols.filter((c) => !bad.some((u) => apart(u, c) < 55));
  return ok.length ? { ...it, c: pick(ok, rand) } : it;
}

/** Picture A of a scene for a seed. */
export function layoutOf(sceneId: string, rand: () => number): Layout {
  const scene = sceneById(sceneId);
  const items: (Item | null)[] = [];
  scene.slots.forEach((sl, i) => {
    if (!sl.fixed && rand() > (sl.fill ?? 0.8)) {
      items.push(null);
      return;
    }
    const k = pick(sl.kinds, rand);
    const [lo, hi] = sl.s ?? [1, 1];
    items.push(standOut(makeItem(k, sl.x, sl.y, +(lo + rand() * (hi - lo)).toFixed(2), rand), items, i, rand, sl.avoid));
  });
  return { scene: scene.id, bg: Math.floor(rand() * scene.bgVariants), items };
}

type Cand = { slot: number; op: Op; next: Item | null; box: Box };

/** Every change the layout could show at this difficulty. */
function candidates(a: Layout, d: Difficulty, rand: () => number): Cand[] {
  const scene = sceneById(a.scene);
  const out: Cand[] = [];
  const hard = d === "hard";
  // what stands loose in the picture (fixed furniture like tables and shelves holds things, so it never blocks a move)
  const loose: { i: number; b: Box }[] = [];
  a.items.forEach((it, i) => {
    if (it && !scene.slots[i].fixed) loose.push({ i, b: boxOf(it) });
  });
  const clear = (i: number, b: Box) => loose.every((o) => o.i === i || !overlaps(o.b, b, 1));
  // a change mostly covered by something drawn in front of it (a later slot) can't be seen
  const hidden = (i: number, b: Box) => {
    let cover = 0;
    for (let j = i + 1; j < a.items.length; j++) {
      const o = a.items[j];
      if (!o) continue;
      const c = boxOf(o);
      cover = Math.max(cover, Math.max(0, Math.min(b[2], c[2]) - Math.max(b[0], c[0])) * Math.max(0, Math.min(b[3], c[3]) - Math.max(b[1], c[1])));
    }
    return cover > area(b) * 0.5;
  };
  scene.slots.forEach((sl, i) => {
    const it = a.items[i];
    if (!sl.fixed) {
      // something there in one picture only
      const there = it ?? standOut(makeItem(pick(sl.kinds, rand), sl.x, sl.y, sl.s ? sl.s[0] : 1, rand), a.items, i, rand, sl.avoid);
      if (!hidden(i, boxOf(there))) out.push({ slot: i, op: "presence", next: it ? null : there, box: boxOf(there) });
    }
    if (!it) return;
    const def = PROPS[it.k];
    const plain = d === "easy";
    for (const op of def.ops) {
      if (plain && (op === "flip" || op === "move" || op === "size" || def.subtle?.includes(op))) continue;
      let next: Item | null = null;
      if (op === "colour" && def.colours && def.colours.length > 1) {
        const near = hard ? (NEAR[it.c] ?? []).filter((c) => def.colours!.includes(c)) : [];
        // every colour change must show in every look (Watercolour's white and cream are nearly the same paper)
        const beneath = under(a.items, i, boxOf(it), sl.avoid);
        const pool = (near.length ? near : def.colours.filter((c) => c !== it.c && apart(it.c, c) >= 55)).filter(
          (c) => !beneath.some((u) => apart(u, c) < 55),
        );
        if (pool.length) next = { ...it, c: pick(pool, rand) };
      } else if (op === "variant" && (def.variants ?? 1) > 1) {
        const v = (it.v + 1 + Math.floor(rand() * (def.variants! - 1))) % def.variants!;
        next = { ...it, v };
      } else if (op === "count" && def.count) {
        const [lo, hi] = def.count;
        const n = it.n >= hi ? it.n - 1 : it.n <= lo ? it.n + 1 : it.n + (rand() < 0.5 ? -1 : 1);
        next = { ...it, n };
      } else if (op === "flip") next = { ...it, f: !it.f };
      else if (op === "size") {
        // a shrink you can see: never on tiny things, and at least a quarter smaller
        const [x0, , x1] = boxOf(it);
        if (x1 - x0 >= 18) next = { ...it, s: +(it.s * (hard ? 0.74 : 0.66)).toFixed(2) };
      } else if (op === "move" && (sl.room ?? 0) > 0) {
        // a move must be plain once you compare the two: at least 40% of the thing's width (Hard a third), so only slots with
        // that much room (a shelf's few pixels would leave things hanging off its end), and it must land clear of its neighbours
        const [x0, , x1] = boxOf(it);
        const r = sl.room!;
        if (r < Math.max(9, (x1 - x0) * (hard ? 0.34 : 0.42))) continue;
        for (const dir of rand() < 0.5 ? [-1, 1] : [1, -1]) {
          const cand = { ...it, x: +(it.x + dir * r).toFixed(1) };
          if (clear(i, boxOf(cand))) {
            next = cand;
            break;
          }
        }
      }
      if (next) {
        const box = union(boxOf(it), boxOf(next));
        if (!hidden(i, box)) out.push({ slot: i, op, next, box });
      }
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
