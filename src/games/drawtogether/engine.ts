/**
 * Draw Together: two people draw one picture at the same time, each on their own device.
 *
 * Shared by the browser and the table server (tables/src/plugins/drawtogether.ts), so keep it free of
 * React and browser APIs. A drawing is an ordered log of operations ("ops"): finished strokes, undo and
 * redo of a stroke, and a fresh canvas. The table puts every finished stroke in one order and both
 * browsers draw the log in that order, so both screens show the same picture.
 *
 * Online, while a stroke is still being drawn its points travel in small batches (every ~150 ms, never
 * one message per pointer event) and the partner sees it appear; the stroke joins the log when the pen lifts.
 *
 * Every tool is a plain line or shape the browser draws in one go (no paint mixing, no per-dab work), so a
 * stroke costs well under a millisecond however detailed the drawing gets.
 */

/* ---------------- tools and canvas ---------------- */

/** Drawing tools (the eraser and fill bucket are separate buttons). */
export const BRUSHES = ["pen", "marker", "crayon", "rainbow", "stamp"] as const;
export const TOOLS = [...BRUSHES, "eraser", "fill"] as const;
export type BrushId = (typeof BRUSHES)[number];
export type ToolId = (typeof TOOLS)[number];
/** Stamps: heart, star, flower. */
export const STAMPS = 3;

/** The drawing's size in pixels (square). */
export const SIZE_PX = 1024;

/** Paper colours under the drawing (the eraser shows the paper again). */
export const PAPERS = ["paper", "white", "night"] as const;
export type PaperId = (typeof PAPERS)[number];
export const isPaper = (v: unknown): v is PaperId => typeof v === "string" && (PAPERS as readonly string[]).includes(v);

/** How a stroke is drawn: b tool · c colour #rrggbb · w size in canvas px · k stamp kind (0 heart, 1 star, 2 flower). */
export type Head = { b: ToolId; c: string; w: number; k?: number };

export type StrokeOp = {
  k: "s";
  id: string;
  /** Seat that drew it (0 on this device). */
  s: number;
  hd: Head;
  /** Points: chunks from encodePts joined with "." */
  p: string;
};
export type Op = StrokeOp | { k: "u"; id: string } | { k: "r"; id: string } | { k: "x" };

export const MIN_SIZE = 2;
export const MAX_SIZE = 90;
/** One stroke's points, in characters of the encoded string. */
export const MAX_STROKE_CHARS = 24_000;
/** The whole drawing at a table, in characters (the table saves its state as one value). */
export const MAX_BYTES = 1_200_000;
export const MAX_OPS = 9_000;

const clamp = (v: unknown, lo: number, hi: number, def: number) => {
  const n = typeof v === "number" && Number.isFinite(v) ? Math.round(v) : def;
  return Math.max(lo, Math.min(hi, n));
};

/** A stroke's settings from the network, made safe; null if it isn't a stroke at all. */
export function cleanHead(raw: unknown): Head | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.b !== "string" || !(TOOLS as readonly string[]).includes(r.b)) return null;
  if (typeof r.c !== "string" || !/^#[0-9a-fA-F]{6}$/.test(r.c)) return null;
  return {
    b: r.b as ToolId,
    c: r.c.toLowerCase(),
    w: clamp(r.w, MIN_SIZE, MAX_SIZE, 8),
    ...(r.b === "stamp" ? { k: clamp(r.k, 0, STAMPS - 1, 0) } : {}),
  };
}

/* ---------------- points: zigzag varints in base64 ---------------- */

const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";
const B64I: Record<string, number> = Object.fromEntries([...B64].map((ch, i) => [ch, i]));
export const validPts = (p: unknown, max = MAX_STROKE_CHARS): p is string => typeof p === "string" && p.length <= max && /^[A-Za-z0-9_.-]*$/.test(p);

/**
 * Points [x, y, pressure] → text. x and y are stored in half pixels, pressure 0–63. Each chunk starts
 * from zero, so chunks sent one after another can simply be joined with ".".
 */
export function encodePts(pts: { x: number; y: number; p: number }[]): string {
  const bytes: number[] = [];
  const put = (v: number) => {
    let z = v < 0 ? -2 * v - 1 : 2 * v;
    while (z >= 32) {
      bytes.push((z & 31) | 32);
      z = Math.floor(z / 32);
    }
    bytes.push(z);
  };
  let px = 0, py = 0, pp = 0;
  for (const q of pts) {
    const x = Math.round(q.x * 2), y = Math.round(q.y * 2), p = Math.max(0, Math.min(63, Math.round(q.p * 63)));
    put(x - px);
    put(y - py);
    put(p - pp);
    px = x;
    py = y;
    pp = p;
  }
  // 6-bit groups: each varint digit already fits in 6 bits (5 data bits + "more" flag)
  return bytes.map((b) => B64[b]).join("");
}

export function decodePts(s: string): { x: number; y: number; p: number }[] {
  const out: { x: number; y: number; p: number }[] = [];
  for (const chunk of s.split(".")) {
    let i = 0;
    const get = () => {
      let z = 0, mul = 1;
      for (;;) {
        if (i >= chunk.length) return null;
        const d = B64I[chunk[i++]];
        if (d === undefined) return null;
        z += (d & 31) * mul;
        if (!(d & 32)) break;
        mul *= 32;
      }
      return z & 1 ? -(z + 1) / 2 : z / 2;
    };
    let x = 0, y = 0, p = 0;
    for (;;) {
      const dx = get();
      if (dx === null) break;
      const dy = get(), dp = get();
      if (dy === null || dp === null) break;
      x += dx;
      y += dy;
      p += dp;
      out.push({ x: x / 2, y: y / 2, p: Math.max(0, Math.min(63, p)) / 63 });
    }
  }
  return out;
}

/* ---------------- the table (online) ---------------- */

/** A piece of a stroke still being drawn: id, settings (first piece only), points, end. */
export type Piece = { i: string; hd?: Head; p: string; e?: 1 };
/** Ops sent to a seat that painted them carry no points (that browser already has them). */
export type OpOut = Op | { k: "s"; id: string; s: number; me: 1 };

export type Live = {
  /** Ops since the last fresh canvas; ops[0] has absolute index `base`. */
  ops: Op[];
  base: number;
  bytes: number;
  /** Strokes undone right now (id → true). */
  del: Record<string, true>;
  /** Absolute index of the next op each seat should get. */
  sent: number[];
  /** This seat's browser came in fresh and needs its own strokes' points too. */
  own: boolean[];
  /** Preview pieces waiting for each seat (from the other seat). */
  pv: (Piece & { s: number })[][];
  /** Strokes being drawn, per seat. */
  open: Record<string, { hd: Head; p: string[]; len: number }>[];
  /** Asked for a fresh canvas, per seat (it happens when both ask). */
  ask: boolean[];
  paper: PaperId;
  full: boolean;
  /** Saved state needs writing: 1 soon, 2 now (settings the other person should see at once). */
  dirty: 0 | 1 | 2;
  savedAt: number;
  /** A host may bring the painting from their device while nobody else has painted yet. */
  seedable: boolean;
  /** A long brought-along stroke arriving in several messages (`m: 1` on every part but the last). */
  seedBuf?: { i: string; hd: Head; s: number; p: string[]; len: number } | null;
};

/** Longest message text the browser sends at once (the table drops messages over 20,000 characters). */
export const SEND_CHARS = 15_000;

/**
 * Split a stroke's points into parts of at most `max` characters, only at the "." between chunks
 * (each chunk starts from zero, so the parts join back with "."). A chunk is a few points, never near `max`.
 */
export function splitPts(p: string, max = SEND_CHARS): string[] {
  if (p.length <= max) return [p];
  const out: string[] = [];
  let cur = "";
  for (const ch of p.split(".")) {
    if (cur && cur.length + 1 + ch.length > max) {
      out.push(cur);
      cur = ch;
    } else cur = cur ? `${cur}.${ch}` : ch;
  }
  if (cur) out.push(cur);
  return out;
}

/** The table has no clock for this game: it passes strokes on the moment they arrive (see the plug-in). */
export const LIVE_HZ = 0;
/** Longest piece of a stroke the table takes in one go (a 150 ms batch is far smaller). */
export const PIECE_CHARS = 6000;
const OPEN_MAX = 4;
/** Preview text waiting for one seat (a seat that's away stops getting previews; it gets the finished strokes). */
const PV_CHARS = 40_000;
const SNAP_CHARS = 14_000;

export function liveInit(seats: number, now: number): Live {
  return {
    ops: [],
    base: 0,
    bytes: 0,
    del: {},
    sent: new Array(seats).fill(0),
    own: new Array(seats).fill(true),
    pv: Array.from({ length: seats }, () => []),
    open: Array.from({ length: seats }, () => ({})),
    ask: new Array(seats).fill(false),
    paper: "paper",
    full: false,
    dirty: 0,
    savedAt: now,
    seedable: true,
  };
}

const validId = (v: unknown): v is string => typeof v === "string" && /^[A-Za-z0-9]{4,16}$/.test(v);
const strokeOf = (s: Live, id: string) => {
  for (let i = s.ops.length - 1; i >= 0; i--) {
    const o = s.ops[i];
    if (o.k === "s" && o.id === id) return o;
  }
  return null;
};

function commit(s: Live, op: StrokeOp): boolean {
  if (strokeOf(s, op.id)) return false;
  const len = op.p.length + 120;
  if (s.bytes + len > MAX_BYTES || s.ops.length >= MAX_OPS) {
    if (!s.full) s.dirty = 2;
    s.full = true;
    return false;
  }
  s.ops.push(op);
  s.bytes += len;
  if (s.dirty < 1) s.dirty = 1;
  return true;
}

/** A message from a seat. Returns nothing: everything reaches the browsers through `liveSnap`. */
export function liveInput(s: Live, seat: number, d: unknown): void {
  if (!d || typeof d !== "object" || seat < 0 || seat >= s.sent.length) return;
  const m = d as Record<string, unknown>;
  const other = seat === 0 ? 1 : 0;
  const end = s.base + s.ops.length;
  // hello: how much of the log this browser already has (0 and f = 1: a fresh page)
  if (typeof m.h === "number") {
    s.sent[seat] = Math.max(s.base, Math.min(end, Math.floor(m.h)));
    s.own[seat] = m.f === 1;
  }
  if (Array.isArray(m.a)) {
    for (const raw of m.a.slice(0, 24)) {
      if (!raw || typeof raw !== "object") continue;
      const pc = raw as Record<string, unknown>;
      if (!validId(pc.i) || !validPts(pc.p, PIECE_CHARS)) continue;
      const open = s.open[seat];
      let st: (typeof open)[string] | undefined = open[pc.i];
      // settings come only with a stroke's first piece: a stroke that starts again (resent whole after a
      // dropped connection) replaces what arrived before, so no point is painted twice
      if (st && pc.hd) {
        delete open[pc.i];
        st = undefined;
      }
      if (!st) {
        const hd = cleanHead(pc.hd);
        if (!hd) continue;
        const ids = Object.keys(open);
        if (ids.length >= OPEN_MAX) delete open[ids[0]];
        st = open[pc.i] = { hd, p: [], len: 0 };
      }
      if (pc.p) {
        if (st.len + pc.p.length + 1 > MAX_STROKE_CHARS) continue;
        st.p.push(pc.p);
        st.len += pc.p.length + 1;
      }
      const q = s.pv[other];
      if (q && q.reduce((n, x) => n + x.p.length, 0) + pc.p.length < PV_CHARS) q.push({ s: seat, i: pc.i, ...(pc.hd ? { hd: st.hd } : {}), p: pc.p, ...(pc.e === 1 ? { e: 1 as const } : {}) });
      if (pc.e === 1) {
        delete open[pc.i];
        if (!st.p.length) continue;
        const op: StrokeOp = { k: "s", id: pc.i, s: seat, hd: st.hd, p: st.p.join(".") };
        if (commit(s, op) && st.hd.b !== "eraser") s.seedable = s.seedable && seat === 0;
      }
    }
  }
  // a painting brought from the host's device (a new table after the partner left): whole strokes
  // Each stroke keeps whose it was (`s`: 0 the host, 1 the other person), so undo stays with its owner.
  // A stroke longer than one message comes in parts marked `m: 1`.
  if (Array.isArray(m.seed) && seat === 0 && s.seedable) {
    for (const raw of m.seed.slice(0, 40)) {
      if (!raw || typeof raw !== "object") continue;
      const r = raw as Record<string, unknown>;
      if (!validId(r.i) || !validPts(r.p) || !r.p) continue;
      const more = r.m === 1;
      const buf = s.seedBuf;
      if (buf && buf.i === r.i) {
        if (buf.len + r.p.length + 1 > MAX_STROKE_CHARS) {
          s.seedBuf = null;
          continue;
        }
        buf.p.push(r.p);
        buf.len += r.p.length + 1;
        if (!more) {
          commit(s, { k: "s", id: buf.i, s: buf.s, hd: buf.hd, p: buf.p.join(".") });
          s.seedBuf = null;
        }
        continue;
      }
      const hd = cleanHead(r.hd);
      if (!hd) continue;
      const who = r.s === 1 ? 1 : 0;
      if (more) {
        s.seedBuf = { i: r.i, hd, s: who, p: [r.p], len: r.p.length };
        continue;
      }
      commit(s, { k: "s", id: r.i, s: who, hd, p: r.p });
    }
  }
  // undo / redo one of your own strokes
  for (const k of ["u", "r"] as const) {
    if (!validId(m[k])) continue;
    const id = m[k] as string;
    const st = strokeOf(s, id);
    if (!st || st.s !== seat) continue;
    const isDel = !!s.del[id];
    if (k === "u" && !isDel) s.del[id] = true;
    else if (k === "r" && isDel) delete s.del[id];
    else continue;
    s.ops.push({ k, id });
    if (s.dirty < 1) s.dirty = 1;
  }
  if (isPaper(m.pp)) {
    s.paper = m.pp;
    s.dirty = 2;
  }
  if (typeof m.ask === "boolean") {
    s.ask[seat] = m.ask;
    s.dirty = 2;
    if (s.ask.every(Boolean)) {
      // both asked: a fresh canvas. Everything before it is dropped from the table.
      s.base = s.base + s.ops.length;
      s.ops = [{ k: "x" }];
      s.bytes = 0;
      s.del = {};
      s.full = false;
      s.seedBuf = null;
      s.ask = s.ask.map(() => false);
    }
  }
}

/** When the table should next save, if something is waiting to be saved (null: nothing). */
export function liveFlushAt(s: Live): number | null {
  return s.dirty === 2 ? 0 : s.dirty === 1 ? s.savedAt + 2500 : null;
}

/** Save now and then while people draw, at once for settings. */
export function liveTick(s: Live, now: number): boolean {
  if (s.dirty === 2 || (s.dirty === 1 && now - s.savedAt > 2500)) {
    s.dirty = 0;
    s.savedAt = now;
    return true;
  }
  return false;
}

/** What a seat gets this tick: new ops (in order) and the other person's stroke previews. Null if nothing. */
export function liveSnap(s: Live, seat: number): { b: number; n?: number; o?: OpOut[]; pv?: (Piece & { s: number })[] } | null {
  const out: { b: number; n?: number; o?: OpOut[]; pv?: (Piece & { s: number })[] } = { b: s.base };
  let from = Math.max(s.sent[seat] ?? 0, s.base);
  const end = s.base + s.ops.length;
  if (from < end) {
    const list: OpOut[] = [];
    let chars = 0;
    out.n = from;
    while (from < end && (chars < SNAP_CHARS || !list.length)) {
      const op = s.ops[from - s.base];
      if (op.k === "s" && op.s === seat && !s.own[seat]) {
        list.push({ k: "s", id: op.id, s: op.s, me: 1 });
        chars += 40;
      } else {
        list.push(op);
        chars += op.k === "s" ? op.p.length + 120 : 30;
      }
      from++;
    }
    out.o = list;
    s.sent[seat] = from;
    if (from >= end) s.own[seat] = false;
  }
  const q = s.pv[seat];
  if (q?.length) out.pv = q.splice(0, 80);
  return out.o || out.pv ? out : null;
}

/** Sent with the table's normal state messages: settings both people see. */
export function liveView(s: Live) {
  return { ask: s.ask, paper: s.paper, n: s.base + s.ops.length, full: s.full };
}
export type LiveView = ReturnType<typeof liveView>;

/** A short random stroke id. */
export function newId(rand: () => number = Math.random): string {
  const a = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  let s = "";
  for (let i = 0; i < 10; i++) s += a[Math.floor(rand() * a.length)];
  return s;
}
