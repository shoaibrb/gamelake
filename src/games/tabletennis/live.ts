/**
 * Table Tennis 3D against a person online: the table's referee (runs in the tables Worker's Durable Object)
 * and the browser's side of it. Plain TypeScript, no browser APIs.
 *
 * Shot by shot: the flight of a ball between two hits is plain, deterministic physics (`stepBall`), so the
 * only things that travel are the hits. Each browser plays its own end with no delay: when you hit, your
 * browser sends the ball as it leaves your paddle; the other browser loads it (fast-forwarded by the time
 * it took to arrive) and flies it on. The far player's paddle is drawn from their reports (15 a second).
 *
 * The table keeps the score. From each shot it works out the whole flight itself: a shot into the net,
 * off the table or onto the hitter's own side loses at once; a good shot must come back before it bounces
 * twice or flies past the receiver (plus `GRACE_MS` for lag), or the hitter wins the point. A return only
 * counts if it was hit from where the table's own flight says the ball was at that moment.
 *
 * Coordinates: the table uses the engine's world with seat 0 at the near end (z = 0). A seat-1 browser
 * also sees itself at the near end, so its balls and paddle are turned round (x → −x, z → TL − z).
 */
import { HIT_BACK, PAD_X, PAD_Z_MAX, PAD_Z_MIN, STEP, TL, gameWinner, serverAt, stepBall, type Ball, type Side } from "./engine";

export const LIVE_HZ = 15;
export const FIRST_MS = 2600;
export const POINT_MS = 1700;
/** How long after a good shot has gone past the receiver the table still waits for their return (lag). */
export const GRACE_MS = 650;
/** How far (cm) a reported return may be from where the table's flight says the ball was. */
const NEAR = 45;

export type Shot = { b: Ball; t: number; by: Side; n: number };
export type Ph = "start" | "serve" | "rally" | "point" | "over";
export type Why = "net" | "out" | "miss" | "double";
type Pad = { x: number; z: number; t: number };

/** Browser → table (table world). */
export type LiveIn =
  | { k: "sync"; c: number }
  | { k: "p"; x: number; z: number; t?: number }
  | { k: "hit"; b: Ball; t: number };

export type LiveSnap = {
  k: "s";
  now: number;
  ph: Ph;
  end: number;
  sc: [number, number];
  sv: Side;
  win: Side | null;
  shot: Shot | null;
  pads: [Pad, Pad];
  /** Points played so far, and the last one (who won it and why). */
  pts: number;
  last: { to: Side; why: Why } | null;
  best: number;
};
export type LiveOut = { k: "sync"; c: number; s: number } | LiveSnap;

export type LiveMatch = {
  sc: [number, number];
  ph: Ph;
  end: number;
  first: Side;
  sv: Side;
  win: Side | null;
  shot: Shot | null;
  /** When the current shot's point is decided if nothing else happens, and who gets it. */
  due: { at: number; to: Side; why: Why } | null;
  pads: [Pad, Pad];
  pts: number;
  last: { to: Side; why: Why } | null;
  rally: number;
  best: number;
  /** Shots so far in the match (each shot's `n`, never reset). */
  shots: number;
  dirty?: boolean;
};

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const fin = (v: unknown) => typeof v === "number" && Number.isFinite(v);

/** What happens to a shot hit by `by` if nobody touches it again: decided at `at` seconds after the hit.
 *  ok = it's a good shot (the receiver must return it from `from` seconds on, before `at`). */
export function flight(b0: Ball, by: Side): { ok: boolean; why: Why; at: number; from: number } {
  const b = { ...b0 };
  const recv = (1 - by) as Side;
  const line = recv === 0 ? -HIT_BACK : TL + HIT_BACK;
  const past = recv === 0 ? PAD_Z_MIN - 25 : TL - (PAD_Z_MIN - 25);
  let bounces = 0;
  let from = -1;
  for (let n = 1; n < 900; n++) {
    const pz = b.z;
    const r = stepBall(b, STEP);
    const at = n * STEP;
    if (r === "net") return { ok: false, why: "net", at, from };
    if (r === "bounce") {
      const side: Side = b.z < TL / 2 ? 0 : 1;
      if (side === by) return { ok: false, why: "out", at, from };
      bounces++;
      if (bounces === 1) from = at;
      if (bounces >= 2) return { ok: true, why: "double", at, from };
    } else if (r === "floor") return bounces > 0 ? { ok: true, why: "miss", at, from } : { ok: false, why: "out", at, from };
    if (bounces === 0 && (recv === 0 ? pz > line && b.z <= line : pz < line && b.z >= line)) return { ok: false, why: "out", at, from };
    if (recv === 0 ? b.z < past : b.z > past) return { ok: true, why: "miss", at, from };
  }
  return { ok: true, why: "miss", at: 900 * STEP, from };
}

/** The ball `secs` after a shot (no paddles). */
export function flyFor(b0: Ball, secs: number): Ball {
  const b = { ...b0 };
  const n = Math.min(900, Math.floor(secs / STEP));
  for (let i = 0; i < n; i++) stepBall(b, STEP);
  return b;
}

export function liveInit(now: number, round: number): LiveMatch {
  const first: Side = round % 2 === 1 ? 0 : 1;
  return {
    sc: [0, 0],
    ph: "start",
    end: now + FIRST_MS,
    first,
    sv: first,
    win: null,
    shot: null,
    due: null,
    pads: [
      { x: 0, z: -HIT_BACK, t: now },
      { x: 0, z: TL + HIT_BACK, t: now },
    ],
    pts: 0,
    last: null,
    rally: 0,
    best: 0,
    shots: 0,
  };
}

function cleanBall(d: unknown): Ball | null {
  const b = d as Partial<Ball> | null;
  if (!b || typeof b !== "object") return null;
  if (![b.x, b.y, b.z, b.vx, b.vy, b.vz, b.top, b.curve].every(fin)) return null;
  return {
    x: clamp(b.x as number, -PAD_X - 30, PAD_X + 30),
    y: clamp(b.y as number, 0, 140),
    z: clamp(b.z as number, PAD_Z_MIN - 40, TL - PAD_Z_MIN + 40),
    vx: clamp(b.vx as number, -900, 900),
    vy: clamp(b.vy as number, -900, 900),
    vz: clamp(b.vz as number, -1600, 1600),
    top: clamp(b.top as number, -1, 1),
    curve: clamp(b.curve as number, -400, 400),
  };
}

function point(m: LiveMatch, to: Side, why: Why, now: number) {
  m.sc[to]++;
  m.pts++;
  m.last = { to, why };
  m.due = null;
  m.dirty = true;
  m.best = Math.max(m.best, m.rally);
  m.rally = 0;
  const w = gameWinner(m.sc);
  if (w !== null) {
    m.win = w;
    m.ph = "over";
    return;
  }
  m.ph = "point";
  m.end = now + POINT_MS;
}

/** A player's message. Returns a reply for that player only (clock sync), or null. */
export function liveInput(m: LiveMatch, seat: Side, d: unknown, now: number): LiveOut | null {
  const msg = d as Partial<LiveIn> & Record<string, unknown>;
  if (!msg || typeof msg !== "object") return null;
  if (msg.k === "sync") return fin(msg.c) ? { k: "sync", c: msg.c as number, s: now } : null;
  if (msg.k === "p") {
    if (!fin(msg.x) || !fin(msg.z)) return null;
    const z = msg.z as number;
    m.pads[seat] = {
      x: clamp(msg.x as number, -PAD_X, PAD_X),
      z: seat === 0 ? clamp(z, PAD_Z_MIN, PAD_Z_MAX) : clamp(z, TL - PAD_Z_MAX, TL - PAD_Z_MIN),
      t: now,
    };
    return null;
  }
  if (msg.k !== "hit" || !fin(msg.t)) return null;
  const b = cleanBall(msg.b);
  if (!b) return null;
  const t = clamp(msg.t as number, now - 800, now);
  if (m.ph === "serve") {
    // the server's serve, from their own end
    if (seat !== m.sv) return null;
    if (seat === 0 ? b.z > 10 : b.z < TL - 10) return null;
  } else if (m.ph === "rally") {
    const s = m.shot;
    if (!s || s.by === seat || t < s.t) return null;
    const f = flight(s.b, s.by);
    const secs = (t - s.t) / 1000;
    if (!f.ok || f.from < 0 || secs < f.from - 0.2 || secs > f.at + GRACE_MS / 1000) return null;
    // the return was hit where the ball really was then
    const w = flyFor(s.b, secs);
    if (Math.hypot(w.x - b.x, w.y - b.y, w.z - b.z) > NEAR + Math.abs(w.vz) * 0.06) return null;
  } else return null;
  m.ph = "rally";
  m.rally++;
  m.shots++;
  m.shot = { b, t, by: seat, n: m.shots };
  const f = flight(b, seat);
  const recv = (1 - seat) as Side;
  m.due = f.ok ? { at: t + f.at * 1000 + GRACE_MS, to: seat, why: f.why } : { at: t + f.at * 1000, to: recv, why: f.why };
  m.dirty = true;
  return null;
}

/** Advance to `now`. True when something worth saving changed (a point, the serve, the end). */
export function liveTick(m: LiveMatch, now: number): boolean {
  if (m.ph === "over") {
    const d = !!m.dirty;
    m.dirty = false;
    return d;
  }
  if ((m.ph === "start" || m.ph === "point") && now >= m.end) {
    m.sv = serverAt(m.sc, m.first);
    m.ph = "serve";
    m.shot = null;
    m.dirty = false;
    return true;
  }
  if (m.ph === "rally" && m.due && now >= m.due.at) {
    point(m, m.due.to, m.due.why, now);
    m.dirty = false;
    return true;
  }
  const d = !!m.dirty;
  m.dirty = false;
  return d;
}

export function liveSnap(m: LiveMatch, now: number): LiveSnap {
  return {
    k: "s",
    now,
    ph: m.ph,
    end: m.end,
    sc: [m.sc[0], m.sc[1]],
    sv: m.sv,
    win: m.win,
    shot: m.shot ? { ...m.shot, b: { ...m.shot.b } } : null,
    pads: [{ ...m.pads[0] }, { ...m.pads[1] }],
    pts: m.pts,
    last: m.last,
    best: Math.max(m.best, m.rally),
  };
}

/* ================================ the browser's side ================================ */

/** Turn a ball round for seat 1 (it sees itself at the near end); the same both ways. */
export function turnBall(seat: Side, b: Ball): Ball {
  return seat === 1 ? { ...b, x: -b.x, z: TL - b.z, vx: -b.vx, vz: -b.vz, curve: -b.curve } : { ...b };
}
export function turnPad(seat: Side, p: { x: number; z: number }) {
  return seat === 1 ? { x: -p.x, z: TL - p.z } : { x: p.x, z: p.z };
}
export const turnSide = (seat: Side, s: Side): Side => (seat === 1 ? ((1 - s) as Side) : s);

/** The browser's view of a live match (clock sync, what to send, what's new in a snap). */
export class TtLiveClient {
  seat: Side;
  offset = 0;
  rtt = 160;
  private bestRtt = Infinity;
  private syncs = 0;
  private lastSync = -1e9;
  private lastPad = -1e9;
  snap: LiveSnap | null = null;
  out: LiveIn[] = [];
  /** The last shot and point this browser has already played out. */
  shotN = 0;
  pts = -1;
  /** The far paddle, smoothed (local coordinates). */
  far = { x: 0, z: TL + HIT_BACK };

  constructor(seat: Side) {
    this.seat = seat;
  }
  serverNow(local: number) {
    return local + this.offset;
  }
  onMsg(d: LiveOut, local: number) {
    if (d.k === "sync") {
      const rtt = local - d.c;
      const off = d.s - (d.c + rtt / 2);
      if (rtt <= this.bestRtt * 1.25 || this.syncs < 3) {
        this.bestRtt = Math.min(this.bestRtt, rtt);
        this.rtt = rtt;
        this.offset = this.syncs === 0 ? off : this.offset * 0.6 + off * 0.4;
      }
      this.syncs++;
      return;
    }
    if (this.syncs === 0) this.offset = d.now - local;
    this.snap = d;
  }
  /** Clock syncs (often at first, then now and then) and my paddle, 15 a second. */
  pump(local: number, pad: { x: number; z: number }) {
    const every = this.syncs < 5 ? 300 : 4000;
    if (local - this.lastSync > every) {
      this.lastSync = local;
      this.out.push({ k: "sync", c: local });
    }
    if (local - this.lastPad > 1000 / LIVE_HZ) {
      this.lastPad = local;
      const p = turnPad(this.seat, pad);
      this.out.push({ k: "p", x: Math.round(p.x * 10) / 10, z: Math.round(p.z * 10) / 10, t: Math.round(this.serverNow(local)) });
    }
  }
  /** I hit the ball (local coordinates, as it leaves my paddle). */
  hit(local: number, b: Ball) {
    this.out.push({ k: "hit", b: turnBall(this.seat, b), t: Math.round(this.serverNow(local)) });
  }
  /** The other player's newest shot I haven't played yet: the ball where it is now (local), or null. */
  newShot(local: number): { b: Ball; bounces: number } | null {
    const s = this.snap?.shot;
    if (!s || s.n <= this.shotN) return null;
    this.shotN = s.n;
    if (s.by === this.seat) return null;
    const secs = Math.max(0, (this.serverNow(local) - s.t) / 1000);
    const b = { ...s.b };
    let bounces = 0;
    const n = Math.min(240, Math.floor(secs / STEP));
    for (let i = 0; i < n; i++) if (stepBall(b, STEP) === "bounce" && (s.by === 0 ? b.z > TL / 2 : b.z < TL / 2)) bounces++;
    return { b: turnBall(this.seat, b), bounces };
  }
  /** The far paddle (local), gliding towards its last report. */
  farPad(dt: number) {
    const p = this.snap?.pads[this.seat === 0 ? 1 : 0];
    if (p) {
      const q = turnPad(this.seat, p);
      const k = Math.min(1, dt * 14);
      this.far.x += (q.x - this.far.x) * k;
      this.far.z += (q.z - this.far.z) * k;
    }
    return this.far;
  }
  /** Score and server as I see them (me = 0). */
  myScore(): [number, number] {
    const sc = this.snap?.sc ?? [0, 0];
    return this.seat === 0 ? [sc[0], sc[1]] : [sc[1], sc[0]];
  }
}

