import pics from "../../../src/games/colorbynumber/pics.json";
import { boardOf, hopsStroke, PIC_IDS, type Board, type Diff, type PicFile } from "../../../src/games/colorbynumber/engine";
import type { LivePlugin, Rand, TableCtx } from "./types";

/**
 * Color by Number online: 2–4 people paint ONE picture together, each with their own brush (and cursor). Every stroke goes to
 * the table, which checks each cell against the picture (only the right number paints) and passes it on at once to the
 * others; cursors go the same way. It has no clock: it wakes for Hops' brushwork, and saves a few seconds after people paint
 * (a finished picture at once). Nobody wins: the picture is done when every cell is painted, then anyone may start the next
 * one (`{go: 1}`). Hops (empty seats) paints a small patch every few seconds.
 */
type S = {
  pic: string;
  d: Diff;
  gen: number;
  /** Per cell: 0 = open, seat + 1 = who painted it. */
  own: number[];
  painted: number[];
  /** Per seat: cells painted by others not yet sent there, as [cell, seat] pairs flattened. */
  q: number[][];
  /** Per seat: the cursor [x, y] in cells, and a version that goes up when it moves. */
  cur: ([number, number] | null)[];
  cv: number[];
  /** Per seat: the cursor versions of every other seat it has been sent. */
  seen: number[][];
  bots: boolean[];
  botAt: number[];
  botFrom: number[];
  rng: number;
  done: boolean;
  dirty: number;
  savedAt: number;
};

const FILE = pics as unknown as PicFile;
const SAVE_MS = 3000;
const BOT_MIN = 2200;
const BOT_SPAN = 1800;
const MAX_CELLS = 240;

const boards = new Map<string, Board>();
function boardFor(s: S): Board {
  const key = `${s.pic}:${s.d}`;
  let b = boards.get(key);
  if (!b) {
    b = boardOf(FILE, s.pic, s.d)!;
    boards.set(key, b);
  }
  return b;
}

function r01(s: S): number {
  let t = (s.rng = (s.rng + 0x6d2b79f5) | 0);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

function fresh(s: S, pic: string, now: number) {
  const b = boardFor({ ...s, pic });
  s.pic = pic;
  s.own = new Array(b.cells.length).fill(0);
  s.painted = s.painted.map(() => 0);
  s.q = s.q.map(() => []);
  s.done = false;
  s.gen++;
  s.botFrom = s.botFrom.map(() => -1);
  s.botAt = s.bots.map((on) => (on ? now + BOT_MIN + r01(s) * BOT_SPAN : 0));
  s.dirty = 2;
}

/** Paints what's right in `cells` for `seat`; returns how many cells it painted. */
function paint(s: S, seat: number, cells: number[], k: number): number {
  const b = boardFor(s);
  let n = 0;
  for (const i of cells) {
    if (!Number.isInteger(i) || i < 0 || i >= b.cells.length || s.own[i] || b.cells[i] !== k) continue;
    s.own[i] = seat + 1;
    s.painted[seat]++;
    n++;
    s.q.forEach((q, to) => {
      if (to !== seat) q.push(i, seat);
    });
  }
  if (n) {
    if (s.own.every((o) => o > 0)) {
      s.done = true;
      s.dirty = 2;
    } else s.dirty = Math.max(s.dirty, 1);
  }
  return n;
}

export const colorbynumber: LivePlugin<S> = {
  kind: "live",
  hz: 0,
  init(seats, rand: Rand, _round, now, ctx?: TableCtx) {
    const d = (["easy", "medium", "hard"] as const).find((x) => x === ctx?.options?.diff) ?? "medium";
    const s: S = {
      pic: PIC_IDS[Math.floor(rand() * PIC_IDS.length)],
      d,
      gen: 0,
      own: [],
      painted: new Array(seats).fill(0),
      q: Array.from({ length: seats }, () => []),
      cur: new Array(seats).fill(null),
      cv: new Array(seats).fill(0),
      seen: Array.from({ length: seats }, () => new Array(seats).fill(0)),
      bots: Array.from({ length: seats }, (_, i) => !!ctx?.bots?.[i]),
      botAt: new Array(seats).fill(0),
      botFrom: new Array(seats).fill(-1),
      rng: Math.floor(rand() * 2 ** 31),
      done: false,
      dirty: 0,
      savedAt: now,
    };
    fresh(s, s.pic, now);
    return s;
  },
  input(s, seat, d, now) {
    if (seat < 0 || seat >= s.cur.length || !d || typeof d !== "object") return null;
    const m = d as { p?: unknown; k?: unknown; c?: unknown; go?: unknown };
    if (Array.isArray(m.c) && m.c.length === 2 && m.c.every((v) => typeof v === "number" && Number.isFinite(v))) {
      const n = boardFor(s).n;
      s.cur[seat] = [Math.max(-1, Math.min(n + 1, Math.round(m.c[0] * 10) / 10)), Math.max(-1, Math.min(n + 1, Math.round(m.c[1] * 10) / 10))];
      s.cv[seat]++;
    }
    if (Array.isArray(m.p) && typeof m.k === "number" && !s.done) paint(s, seat, (m.p as unknown[]).slice(0, MAX_CELLS) as number[], m.k);
    if (m.go === 1 && s.done) {
      const i = PIC_IDS.indexOf(s.pic as (typeof PIC_IDS)[number]);
      fresh(s, PIC_IDS[(i + 1) % PIC_IDS.length], now);
    }
    return null;
  },
  tick(s, now, _rand, ctx) {
    if (ctx?.bots) {
      ctx.bots.forEach((on, i) => {
        if (i >= s.bots.length) return;
        if (on && !s.bots[i]) s.botAt[i] = now + BOT_MIN + r01(s) * BOT_SPAN;
        if (!on) s.botAt[i] = 0;
        s.bots[i] = on;
      });
    }
    if (!s.done) {
      const b = boardFor(s);
      s.botAt.forEach((at, seat) => {
        if (!at || now < at || s.done) return;
        const painted = Uint8Array.from(s.own, (o) => (o ? 1 : 0));
        const cells = hopsStroke(b, painted, s.botFrom[seat], 3 + Math.floor(r01(s) * 5));
        if (cells.length) {
          const last = cells[cells.length - 1];
          s.botFrom[seat] = last;
          paint(s, seat, cells, b.cells[cells[0]]);
          s.cur[seat] = [(last % b.n) + 0.5, Math.floor(last / b.n) + 0.5];
          s.cv[seat]++;
        }
        s.botAt[seat] = now + BOT_MIN + r01(s) * BOT_SPAN;
      });
    }
    if (s.dirty === 2 || (s.dirty === 1 && now - s.savedAt >= SAVE_MS)) {
      s.dirty = 0;
      s.savedAt = now;
      return true;
    }
    return false;
  },
  flushAt(s) {
    const t: number[] = s.botAt.filter((x) => x > 0);
    if (s.dirty === 2) t.push(0);
    else if (s.dirty === 1) t.push(s.savedAt + SAVE_MS);
    return t.length ? Math.min(...t) : null;
  },
  snap(s, seat) {
    if (seat < 0 || seat >= s.q.length) return null;
    const out: { g: number; p?: number[]; c?: [number, number, number][] } = { g: s.gen };
    if (s.q[seat].length) out.p = s.q[seat].splice(0, 2 * MAX_CELLS);
    const c: [number, number, number][] = [];
    s.cv.forEach((v, other) => {
      if (other === seat || s.seen[seat][other] === v) return;
      s.seen[seat][other] = v;
      const at = s.cur[other];
      if (at) c.push([other, at[0], at[1]]);
    });
    if (c.length) out.c = c;
    return out.p || out.c ? out : null;
  },
  result: () => null,
  view(s) {
    return { pic: s.pic, d: s.d, gen: s.gen, own: s.own.join(""), painted: s.painted, done: s.done };
  },
};

export type CbnView = { pic: string; d: Diff; gen: number; own: string; painted: number[]; done: boolean };
