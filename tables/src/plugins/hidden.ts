import { hit, onlineLevel, onlineScene, TAP_PAD, type Level } from "../../../src/games/hidden/engine";
import { H, W } from "../../../src/games/spotdiff/art/types";
import type { LivePlugin, Rand, TableCtx } from "./types";
import { paceOf } from "./botLevel";

/**
 * Hidden Objects online: 2–4 people on ONE Normal picture (engine in src/games/hidden/engine.ts). Every tap goes to the table,
 * which judges it with the same `hit` as the page: a thing nobody has yet goes to whoever tapped it first, a tap on nothing
 * freezes that seat for `FREEZE_MS` (so nobody can win by tapping everywhere). Most things wins; a tie is a draw. Hops (in an
 * empty or left seat) finds one now and then. Clockless: the table wakes for the start, Hops' finds and the time limit.
 * The page may send how big a finger's reach is at its zoom (`p`, 6–20 picture units), as the solo game uses.
 */
type S = {
  seed: number;
  scene: string;
  /** Who found each difference (-1 = nobody yet). */
  found: number[];
  /** Per seat: frozen until (table time). */
  frozen: number[];
  misses: number[];
  startAt: number;
  endAt: number;
  /** The last thing that happened, for the pages' effects. */
  last: { seat: number; i: number; x: number; y: number; n: number } | null;
  n: number;
  bots: boolean[];
  /** Per seat: Hops' next find (table time, 0 = none). */
  botAt: number[];
  rng: number;
  done: boolean;
  /** A tap changed something since the last step (the table saves and sends after it). */
  dirty?: boolean;
};

const START_MS = 3500;
export const FREEZE_MS = 2000;
const ROUND_MS = 180_000;
/** Hops finds one every 9–17 s. */
const BOT_MIN = 9000;
const BOT_SPAN = 8000;

const levels = new Map<string, Level>();
function levelOf(seed: number, scene: string): Level {
  const key = `${seed}:${scene}`;
  let lv = levels.get(key);
  if (!lv) {
    lv = onlineLevel(seed, scene);
    if (levels.size > 64) levels.clear();
    levels.set(key, lv);
  }
  return lv;
}

function r01(s: S): number {
  let t = (s.rng = (s.rng + 0x6d2b79f5) | 0);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

const left = (s: S) => s.found.filter((f) => f < 0).length;

function finishIfDone(s: S, now: number) {
  if (!s.done && (left(s) === 0 || now >= s.endAt)) s.done = true;
}

export const hidden: LivePlugin<S> = {
  kind: "live",
  hz: 0,
  init(seats, rand: Rand, _round, now, ctx?: TableCtx) {
    const seed = Math.floor(rand() * 2 ** 31);
    const scene = onlineScene(seed);
    const lv = levelOf(seed, scene);
    const s: S = {
      seed,
      scene,
      found: lv.finds.map(() => -1),
      frozen: new Array(seats).fill(0),
      misses: new Array(seats).fill(0),
      startAt: now + START_MS,
      endAt: now + START_MS + ROUND_MS,
      last: null,
      n: 0,
      bots: Array.from({ length: seats }, (_, i) => !!ctx?.bots?.[i]),
      botAt: new Array(seats).fill(0),
      rng: Math.floor(rand() * 2 ** 31),
      done: false,
    };
    s.botAt = s.bots.map((b, i) => (b ? s.startAt + (BOT_MIN + r01(s) * BOT_SPAN) * paceOf(ctx, i) : 0));
    return s;
  },
  input(s, seat, d, now) {
    if (s.done || seat < 0 || seat >= s.frozen.length || now < s.startAt || !d || typeof d !== "object") return null;
    const m = d as { x?: unknown; y?: unknown; p?: unknown };
    if (typeof m.x !== "number" || typeof m.y !== "number" || !Number.isFinite(m.x) || !Number.isFinite(m.y)) return null;
    if (m.x < -TAP_PAD || m.x > W + TAP_PAD || m.y < -TAP_PAD || m.y > H + TAP_PAD) return null;
    if (now < s.frozen[seat]) return { frozen: s.frozen[seat] };
    const pad = typeof m.p === "number" && Number.isFinite(m.p) ? Math.min(20, Math.max(TAP_PAD, m.p)) : TAP_PAD;
    const i = hit(levelOf(s.seed, s.scene), s.found.map((f) => f >= 0), m.x, m.y, pad);
    s.n++;
    if (i < 0) {
      s.frozen[seat] = now + FREEZE_MS;
      s.misses[seat]++;
      s.last = { seat, i: -1, x: Math.round(m.x), y: Math.round(m.y), n: s.n };
      s.dirty = true;
      return { miss: 1, frozen: s.frozen[seat] };
    }
    s.found[i] = seat;
    s.last = { seat, i, x: Math.round(m.x), y: Math.round(m.y), n: s.n };
    s.dirty = true;
    finishIfDone(s, now);
    return { got: i };
  },
  tick(s, now, _rand, ctx) {
    if (s.done) {
      const d = !!s.dirty;
      s.dirty = false;
      return d;
    }
    if (ctx?.bots) {
      ctx.bots.forEach((b, i) => {
        if (i >= s.bots.length) return;
        if (b && !s.bots[i]) s.botAt[i] = Math.max(now, s.startAt) + (BOT_MIN + r01(s) * BOT_SPAN) * paceOf(ctx, i);
        if (!b) s.botAt[i] = 0;
        s.bots[i] = b;
      });
    }
    let changed = !!s.dirty;
    s.dirty = false;
    s.botAt.forEach((at, seat) => {
      if (!at || now < at || s.done) return;
      const open = s.found.map((f, i) => (f < 0 ? i : -1)).filter((i) => i >= 0);
      if (open.length) {
        const i = open[Math.floor(r01(s) * open.length)];
        const b = levelOf(s.seed, s.scene).finds[i].box;
        s.found[i] = seat;
        s.n++;
        s.last = { seat, i, x: Math.round((b[0] + b[2]) / 2), y: Math.round((b[1] + b[3]) / 2), n: s.n };
        changed = true;
      }
      s.botAt[seat] = now + (BOT_MIN + r01(s) * BOT_SPAN) * paceOf(ctx, seat);
    });
    const was = s.done;
    finishIfDone(s, now);
    return changed || s.done !== was;
  },
  flushAt(s) {
    if (s.done) return null;
    return Math.min(s.endAt, ...s.botAt.filter(Boolean));
  },
  snap: () => null,
  result(s) {
    if (!s.done) return null;
    const counts = s.frozen.map((_, seat) => s.found.filter((f) => f === seat).length);
    const best = Math.max(...counts);
    const top = counts.map((c, i) => (c === best ? i : -1)).filter((i) => i >= 0);
    return { winner: top.length === 1 ? top[0] : "draw" };
  },
  view(s) {
    return { seed: s.seed, scene: s.scene, found: s.found, frozen: s.frozen, misses: s.misses, startAt: s.startAt, endAt: s.endAt, last: s.last, done: s.done };
  },
};
