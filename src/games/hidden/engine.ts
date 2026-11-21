/**
 * Hidden Objects (Shoaib approved the canvas "Hidden Objects: looks and screens", 21 Nov 2026): one busy picture and a list of
 * things to find. Built on Spot the Difference's scenes and prop kit (src/games/spotdiff/art): a scene is filled, clutter is
 * piled on every place things stand, and the targets are tucked in among it, smaller and more covered on Hard.
 * Pure: the online table (tables/src/plugins/hidden.ts) builds the same levels from the same numbers.
 *
 * Rules for targets: each kind appears ONCE in the picture (nothing else of that kind anywhere, so "the snail" is never
 * ambiguous), it stands on a real surface, inside the frame, never more covered than its difficulty allows, never under
 * another target, and big enough to tap.
 */
import { boxOf, layoutOf, rng, type Box, type Difficulty } from "../spotdiff/art/build";
import { makeItem, PROPS } from "../spotdiff/art/props";
import { SCENES, sceneById } from "../spotdiff/art/scenes";
import type { Item, Layout } from "../spotdiff/art/types";
import { H, W } from "../spotdiff/art/types";

export type { Difficulty };
export const COUNT: Record<Difficulty, number> = { easy: 6, medium: 8, hard: 10 };
/** A wrong tap adds this much to the clock. */
export const MISS_MS = 5000;
/** Times for three stars (with the misses counted); two stars up to twice that. */
export const PAR_S: Record<Difficulty, number> = { easy: 50, medium: 90, hard: 150 };
export const DAILY_FROM = "2026-11-22";
export const TAP_PAD = 6;

/** Things to find: each has a name in every language (strings.ts `names`). */
export const TARGETS = [
  "snail", "duck", "bee", "sock", "note", "acorn", "lollipop", "magnifier", "teapot", "candle", "yarn", "globe", "lantern",
  "fish", "mug", "ruler", "shell", "pencils", "leaf", "plane", "starfish", "crab", "bird", "butterfly", "cupcake", "croissant",
  "present", "bucket", "ball", "mushroom", "hammer", "wrench", "paintpot", "carrots", "pumpkin", "icecream", "kettle", "bear",
  "robot", "rocket", "drum", "partyhat", "palette", "sandwich", "cat", "hen", "mittens", "maracas",
] as const;
export type Target = (typeof TARGETS)[number];
const TSET = new Set<string>(TARGETS);
/** Clutter: small things that pile up on shelves, counters and floors (never a target kind while it is one). */
const CLUTTER = [
  "jar", "mug", "bowl", "fruit", "cup", "candle", "books", "vase", "yarn", "bucket", "basket", "present", "ball", "shell", "pencils",
  "cupcake", "flowers", "bear", "toothcup", "paintpot", "soap", "crate", "pumpkin", "carrots", "maracas", "icecream", "candy",
  "lantern", "kettle", "teapot", "bookstack", "cookies", "croissant", "plant", "blocks", "slippers", "cushion", "drum", "suitcase",
  "toolbox", "paintcan", "sandwich", "lollipop", "acorn", "snail", "duck", "mushroom",
];

/** Per difficulty: target scale, most of a target that may be covered, clutter per standing place, smallest tap area. */
const RULES: Record<Difficulty, { s: [number, number]; cover: number; clutter: [number, number]; area: number }> = {
  easy: { s: [0.72, 0.86], cover: 0.12, clutter: [1, 2], area: 200 },
  medium: { s: [0.56, 0.7], cover: 0.3, clutter: [2, 3], area: 120 },
  hard: { s: [0.44, 0.58], cover: 0.45, clutter: [3, 4], area: 80 },
};

export type Find = { k: Target; box: Box; item: number };
export type Level = { scene: string; seed: number; d: Difficulty; layout: Layout; finds: Find[] };

const overlapArea = (a: Box, b: Box) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
const areaOf = (b: Box) => (b[2] - b[0]) * (b[3] - b[1]);
const inFrame = (b: Box) => b[0] >= 2 && b[1] >= 2 && b[2] <= W - 2 && b[3] <= H - 2;
/** A prop standing on y (its box's bottom on the line), at scale s. */
function stand(k: string, x: number, y: number, s: number, rand: () => number): Item {
  const it = makeItem(k, x, y, s, rand);
  return { ...it, y: +(y - PROPS[k].box[3] * s).toFixed(1), f: rand() < 0.4 };
}
/** Does this prop stand on something (its box ends at its origin)? */
const standing = (k: string) => PROPS[k].box[3] <= 4;
/** Things that hang, fly or grow up high: a slot that can hold one isn't a surface (no clutter in the trees or the sky). */
const AIRBORNE = new Set([
  "fruit", "butterfly", "bee", "gull", "kite", "cloud", "sun", "moon", "stars", "frame", "clock", "pendant", "magnet", "window",
  "porthole", "note", "balloon", "leaf", "comet", "ufo", "satellite", "planet", "jellyfish", "fish", "bubbles", "snowflake", "plane", "owl",
  "sock", "shirt", "hangtowel", "mirror",
]);

/** A level: the picture and what to find. */
export function buildLevel(sceneId: string, seed: number, d: Difficulty): Level {
  const rand = rng(seed);
  const R = RULES[d];
  const scene = sceneById(sceneId);
  const base = layoutOf(sceneId, rand);
  // places where things stand: every standing slot (not the furniture itself), a few spots either side of it
  type Spot = { x: number; y: number; after: number; room: number };
  const spots: Spot[] = [];
  const far: Spot[] = [];
  scene.slots.forEach((sl, i) => {
    if (sl.fixed || !sl.kinds.every(standing) || sl.kinds.some((k) => AIRBORNE.has(k)) || sl.kinds.every((k) => k === "bird")) return;
    for (const dx of [-24, -12, 12, 24]) {
      const x = sl.x + dx * (0.8 + rand() * 0.5);
      if (x > 14 && x < W - 14) spots.push({ x: +x.toFixed(1), y: sl.y, after: i, room: sl.room ?? 0 });
    }
    // a little further out too: only targets use these (sparse scenes like space need the room)
    for (const dx of [-38, 38]) {
      const x = sl.x + dx;
      if (x > 14 && x < W - 14) far.push({ x, y: sl.y, after: i, room: sl.room ?? 0 });
    }
  });
  // the targets: kinds not already in the picture
  const present = new Set(base.items.filter(Boolean).map((it) => it!.k));
  // ...and big enough at this difficulty's largest size to pass the tap-area floor
  const pool = TARGETS.filter((k) => {
    const [x0, y0, x1, y1] = PROPS[k].box;
    return !present.has(k) && (x1 - x0) * (y1 - y0) * R.s[1] * R.s[1] >= R.area * 1.15;
  });
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const want = COUNT[d];
  const taken: Target[] = pool.slice(0, Math.min(pool.length, want + 10));
  const targetKinds = new Set<string>(taken);
  // clutter, never of a target kind
  const clutterKinds = CLUTTER.filter((k) => !targetKinds.has(k));
  const extra: { after: number; it: Item; target?: Target }[] = [];
  for (const sp of spots) {
    const n = R.clutter[0] + Math.floor(rand() * (R.clutter[1] - R.clutter[0] + 1));
    for (let j = 0; j < n && rand() < 0.62; j++) {
      const k = clutterKinds[Math.floor(rand() * clutterKinds.length)];
      extra.push({ after: sp.after, it: stand(k, sp.x + (rand() - 0.5) * 10, sp.y, +(0.5 + rand() * 0.3).toFixed(2), rand) });
    }
  }
  // targets on spots, shuffled; tried in turn until enough of them pass
  const order = spots.slice();
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  order.push(...far);
  const placed: { after: number; it: Item; target: Target }[] = [];
  // each kind gets a few spots to fit; one that never fits (too tall for a shelf, off the edge) is skipped, never blocks the rest
  let ti = 0;
  let tries = 0;
  for (const sp of order) {
    if (placed.length >= want || ti >= taken.length) break;
    const k = taken[ti];
    const s = +(R.s[0] + rand() * (R.s[1] - R.s[0])).toFixed(2);
    const it = stand(k, sp.x, sp.y, s, rand);
    const b = boxOf(it);
    if (!inFrame(b) || areaOf(b) < R.area || placed.some((p) => overlapArea(boxOf(p.it), b) > 0)) {
      if (++tries >= 4) {
        ti++;
        tries = 0;
      }
      continue;
    }
    placed.push({ after: sp.after, it, target: k });
    ti++;
    tries = 0;
  }
  // the final order: each slot's item, then what was piled at it (targets among the clutter, so some of it covers them)
  const items: Item[] = [];
  const kinds: (Target | null)[] = [];
  base.items.forEach((it, i) => {
    if (it) {
      items.push(it);
      kinds.push(null);
    }
    const here = [...extra.filter((e) => e.after === i), ...placed.filter((p) => p.after === i)];
    for (let a = here.length - 1; a > 0; a--) {
      const b = Math.floor(rand() * (a + 1));
      [here[a], here[b]] = [here[b], here[a]];
    }
    for (const e of here) {
      items.push(e.it);
      kinds.push(e.target ?? null);
    }
  });
  // drop clutter that covers a target too much (and anything over another target); then keep the targets that show
  const keep = items.map(() => true);
  const finds: Find[] = [];
  items.forEach((it, i) => {
    const k = kinds[i];
    if (!k) return;
    const b = boxOf(it);
    let cover = 0;
    for (let j = i + 1; j < items.length; j++) {
      if (!keep[j]) continue;
      const o = overlapArea(b, boxOf(items[j]));
      if (!o) continue;
      if (kinds[j] || cover + o > areaOf(b) * R.cover) keep[j] = false;
      else cover += o;
    }
    // fixed furniture drawn after it (a table front, a counter) hiding it: then it can't be one
    const sceneCover = items.slice(i + 1).reduce((m, o, j) => (keep[i + 1 + j] ? Math.max(m, overlapArea(b, boxOf(o))) : m), 0);
    if (sceneCover > areaOf(b) * 0.5) {
      keep[i] = false;
      return;
    }
    finds.push({ k, box: b, item: i });
  });
  const kept: Item[] = [];
  const remap: number[] = [];
  items.forEach((it, i) => {
    if (keep[i]) {
      remap[i] = kept.length;
      kept.push(it);
    }
  });
  const out = finds.filter((f) => keep[f.item]).slice(0, want).map((f) => ({ ...f, item: remap[f.item] }));
  return { scene: sceneId, seed, d, layout: { scene: sceneId, bg: base.bg, items: kept }, finds: out };
}

/** The find at a tap (scene coordinates), if any and not found yet: the nearest one whose padded box holds the tap. */
export function hit(level: Level, found: boolean[], x: number, y: number, pad = TAP_PAD): number {
  let best = -1;
  let bestD = Infinity;
  level.finds.forEach((f, i) => {
    if (found[i]) return;
    const [x0, y0, x1, y1] = f.box;
    if (x < x0 - pad || x > x1 + pad || y < y0 - pad || y > y1 + pad) return;
    const dd = Math.hypot(x - (x0 + x1) / 2, y - (y0 + y1) / 2);
    if (dd < bestD) {
      bestD = dd;
      best = i;
    }
  });
  return best;
}

/** A 32-bit seed from a string (FNV-1a). */
export function seedOf(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}
function shuffled<T>(list: T[], seed: number): T[] {
  const out = list.slice();
  let s = seed || 1;
  for (let i = out.length - 1; i > 0; i--) {
    s = (Math.imul(s ^ (s >>> 15), 0x2c1b3c6d) + 0x297a2d39) >>> 0;
    const j = s % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
const IDS = SCENES.map((s) => s.id);
function sceneAt(name: string, n: number): string {
  const lap = Math.floor(n / IDS.length);
  return shuffled(IDS, seedOf(`${name}-lap-${lap}`))[n % IDS.length];
}
/** Level n (1, 2, …) of a difficulty: the same for everyone. */
export function levelFor(d: Difficulty, n: number): Level {
  return buildLevel(sceneAt(`hidden-${d}`, n - 1), seedOf(`hidden-${d}-${n}`), d);
}
export function dayIndex(day: string): number {
  return Math.max(0, Math.round((Date.parse(`${day}T00:00:00Z`) - Date.parse(`${DAILY_FROM}T00:00:00Z`)) / 86_400_000));
}
/** Today's picture: Normal, the same for everyone. */
export function dailyLevel(day: string): Level {
  return buildLevel(sceneAt("hidden-daily", dayIndex(day)), seedOf(`hidden-daily-${day}`), "medium");
}
/** The scene an online table plays (it names the scene in its view). */
export const onlineScene = (seed: number) => IDS[seed % IDS.length];
export function onlineLevel(seed: number, scene: string): Level {
  return buildLevel(IDS.includes(scene) ? scene : IDS[seed % IDS.length], seed, "medium");
}
export function starsFor(d: Difficulty, secs: number): 1 | 2 | 3 {
  return secs <= PAR_S[d] ? 3 : secs <= PAR_S[d] * 2 ? 2 : 1;
}
/** Where on the picture a box is, as one of nine areas (Hops' hint): 0 top-left … 8 bottom-right. */
export function areaIndex(box: Box): number {
  const cx = (box[0] + box[2]) / 2;
  const cy = (box[1] + box[3]) / 2;
  return (cy < 93 ? 0 : cy < 187 ? 1 : 2) * 3 + (cx < 133 ? 0 : cx < 267 ? 1 : 2);
}
export const isTarget = (k: string): k is Target => TSET.has(k);
