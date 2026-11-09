/**
 * Draw Together: two people paint one canvas at the same time, each on their own device.
 *
 * Shared by the browser and the table server (tables/src/plugins/drawtogether.ts), so keep it free of
 * React and browser APIs. A painting is an ordered log of operations ("ops"): finished strokes, undo and
 * redo of a stroke, and a fresh canvas. The table puts every finished stroke in one order and both
 * browsers replay the log in that order, so wet paint mixes the same way on both screens.
 *
 * Online, while a stroke is still being drawn its points travel in small batches (every ~150 ms, never
 * one message per pointer event) and the partner sees a light preview; the stroke joins the log when the
 * pen lifts.
 */

/* ---------------- brushes and canvas ---------------- */

export const BRUSHES = ["pencil", "ink", "marker", "water", "oil", "crayon", "air", "soft", "calli", "sparkle", "neon", "blend"] as const;
/** Tools that make a stroke: the brushes plus the eraser and the fill bucket. */
export const TOOLS = [...BRUSHES, "eraser", "fill"] as const;
export type BrushId = (typeof BRUSHES)[number];
export type ToolId = (typeof TOOLS)[number];

/** Canvas shapes: pixel size of the painting. Kept near one megapixel so phones replay it quickly. */
export const SHAPES = { square: [1024, 1024], portrait: [896, 1120], wide: [1280, 720], story: [768, 1366] } as const;
export type ShapeId = keyof typeof SHAPES;
export const SHAPE_IDS = Object.keys(SHAPES) as ShapeId[];
export const isShape = (v: unknown): v is ShapeId => typeof v === "string" && Object.prototype.hasOwnProperty.call(SHAPES, v);

/** Papers under the paint (drawn below the canvas; the eraser shows the paper again). */
export const PAPERS = ["smooth", "watercolour", "canvas", "kraft", "night"] as const;
export type PaperId = (typeof PAPERS)[number];
export const isPaper = (v: unknown): v is PaperId => typeof v === "string" && (PAPERS as readonly string[]).includes(v);

/**
 * How a stroke is painted. Every number is 0–100 unless noted.
 * b brush · c colour #rrggbb · w size in canvas px (1–160) · o opacity · h softness (fill: tolerance)
 * g paper grain · wet how much the paint picks up and mixes what is under it · tp taper the ends (0/1)
 * m mirror drawing: 0 off, 1 side to side, 2 four-way (both axes), 3 eight-way (turned and mirrored around the centre)
 */
export type Head = { b: ToolId; c: string; w: number; o: number; h: number; g: number; wet: number; tp: 0 | 1; m?: Mirror };
export type Mirror = 0 | 1 | 2 | 3;

export type StrokeOp = {
  k: "s";
  id: string;
  /** Seat that painted it (0 on this device). */
  s: number;
  hd: Head;
  /** Points: chunks from encodePts joined with "." */
  p: string;
  /** Eraser only: seats whose paint this eraser leaves alone (they switched "partner can erase my lines" off). */
  x?: number[];
};
export type Op = StrokeOp | { k: "u"; id: string } | { k: "r"; id: string } | { k: "x" };

export const MAX_SIZE = 160;
/** One stroke's points, in characters of the encoded string. */
export const MAX_STROKE_CHARS = 24_000;
/** The whole painting at a table, in characters (the table saves its state as one value). */
export const MAX_BYTES = 1_200_000;
export const MAX_OPS = 9_000;
/** Strokes between the browser's saved snapshots (undo replays from the nearest one). */
export const CHECK_EVERY = 24;
/** Snapshots kept; undo reaches back as far as the oldest one. */
export const CHECKS_KEPT = 6;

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
    w: clamp(r.w, 1, MAX_SIZE, 12),
    o: clamp(r.o, 1, 100, 100),
    h: clamp(r.h, 0, 100, 50),
    g: clamp(r.g, 0, 100, 0),
    wet: clamp(r.wet, 0, 100, 0),
    tp: r.tp === 1 ? 1 : 0,
    ...(r.m === 1 || r.m === 2 || r.m === 3 ? { m: r.m as Mirror } : {}),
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

/**
 * The copies a mirrored stroke paints, as functions of a point (canvas w × h). The first copy is the stroke
 * itself. Eight-way turns the stroke a quarter at a time around the centre and mirrors each turn.
 */
export function mirrorCopies(m: Mirror | undefined, w: number, h: number): ((x: number, y: number) => [number, number])[] {
  const id = (x: number, y: number): [number, number] => [x, y];
  if (!m) return [id];
  const fx = (x: number, y: number): [number, number] => [w - x, y];
  if (m === 1) return [id, fx];
  const fy = (x: number, y: number): [number, number] => [x, h - y];
  const fxy = (x: number, y: number): [number, number] => [w - x, h - y];
  if (m === 2) return [id, fx, fy, fxy];
  const cx = w / 2, cy = h / 2;
  // a quarter turn around the centre (on a non-square canvas the turned copies may fall partly off the edge)
  const rot = (k: number) => (x: number, y: number): [number, number] => {
    let dx = x - cx, dy = y - cy;
    for (let i = 0; i < k; i++) [dx, dy] = [-dy, dx];
    return [cx + dx, cy + dy];
  };
  return [0, 1, 2, 3].flatMap((k) => [rot(k), (x: number, y: number) => rot(k)(w - x, y)]);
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
  /** "My partner may not erase my lines", per seat. */
  lock: boolean[];
  /** Asked for a fresh canvas, per seat (it happens when both ask). */
  ask: boolean[];
  paper: PaperId;
  shape: ShapeId;
  full: boolean;
  /** Saved state needs writing: 1 soon, 2 now (settings the other person should see at once). */
  dirty: 0 | 1 | 2;
  savedAt: number;
  /** A host may bring the painting from their device while nobody else has painted yet. */
  seedable: boolean;
  /** A long brought-along stroke arriving in several messages (`m: 1` on every part but the last). */
  seedBuf?: { i: string; hd: Head; s: number; x?: number[]; p: string[]; len: number } | null;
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

export const LIVE_HZ = 10;
/** Longest piece of a stroke the table takes in one go (a 150 ms batch is far smaller). */
export const PIECE_CHARS = 6000;
const OPEN_MAX = 4;
/** Preview text waiting for one seat (a seat that's away stops getting previews; it gets the finished strokes). */
const PV_CHARS = 40_000;
const SNAP_CHARS = 14_000;

export function liveInit(seats: number, now: number, shape: unknown): Live {
  return {
    ops: [],
    base: 0,
    bytes: 0,
    del: {},
    sent: new Array(seats).fill(0),
    own: new Array(seats).fill(true),
    pv: Array.from({ length: seats }, () => []),
    open: Array.from({ length: seats }, () => ({})),
    lock: new Array(seats).fill(false),
    ask: new Array(seats).fill(false),
    paper: "smooth",
    shape: isShape(shape) ? shape : "square",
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
        if (st.hd.b === "eraser" && s.lock[other]) op.x = [other];
        if (commit(s, op) && st.hd.b !== "eraser") s.seedable = s.seedable && seat === 0;
      }
    }
  }
  // a painting brought from the host's device (a new table after the partner left): whole strokes
  // Each stroke keeps whose it was (`s`: 0 the host, 1 the other person), so an eraser that skipped
  // someone's paint still skips it. A stroke longer than one message comes in parts marked `m: 1`.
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
          commit(s, { k: "s", id: buf.i, s: buf.s, hd: buf.hd, p: buf.p.join("."), ...(buf.x ? { x: buf.x } : {}) });
          s.seedBuf = null;
        }
        continue;
      }
      const hd = cleanHead(r.hd);
      if (!hd) continue;
      const who = r.s === 1 ? 1 : 0;
      const x = hd.b === "eraser" && Array.isArray(r.x) ? r.x.filter((v): v is number => v === 0 || v === 1) : undefined;
      if (more) {
        s.seedBuf = { i: r.i, hd, s: who, ...(x ? { x } : {}), p: [r.p], len: r.p.length };
        continue;
      }
      commit(s, { k: "s", id: r.i, s: who, hd, p: r.p, ...(x ? { x } : {}) });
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
  if (typeof m.l === "boolean") {
    s.lock[seat] = m.l;
    s.dirty = 2;
  }
  // the canvas shape can change until the first stroke is painted
  if (isShape(m.sh) && !s.ops.some((o) => o.k === "s")) {
    s.shape = m.sh;
    s.dirty = 2;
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

/** Save now and then while people paint, at once for settings. */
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
  return { lock: s.lock, ask: s.ask, paper: s.paper, shape: s.shape, n: s.base + s.ops.length, full: s.full };
}
export type LiveView = ReturnType<typeof liveView>;

/** A short random stroke id. */
export function newId(rand: () => number = Math.random): string {
  const a = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  let s = "";
  for (let i = 0; i < 10; i++) s += a[Math.floor(rand() * a.length)];
  return s;
}
