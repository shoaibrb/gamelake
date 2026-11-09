/**
 * Mini Golf 3D ("Lake Course"): the physics. The course is flat pieces of fairway (a centre line with a
 * width, rounded at every joint and end, rails all round) that can climb and fall: a point's height comes
 * from the piece it is on. The ball rolls in x/y (y = forward, north) with slopes pulling it downhill;
 * the 3D picture (scene.ts) is built from these same numbers, so what you see is what the ball hits.
 *
 * Deterministic on purpose (own sin/cos, integer shots, fixed step): the same shot from the same spot at
 * the same tick always ends in the same place, so Teach me, the par checker and (later) online play agree.
 */
import { dsin, dcos } from "../engine";

export const HZ = 120;
export const DT = 1 / HZ;
export const BALL_R = 0.17;
export const CUP_R = 0.3;
export const POST_R = 0.3;
export const TUBE_R = 0.55;
/** A hollow log: radius and length (both logs of a tube are solid, open at one end). */
export const LOG_R = 0.55;
export const LOG_LEN = 1.1;
export const BOX_R = 0.55;
/** Full-power putt speed, units/s (a full putt rolls about 25 units on the flat). */
export const VMAX = 11;
/** Aim steps round a full circle and power steps: shots are whole numbers. */
export const ANG = 2880;
export const POW = 1000;
export const MAX_TICKS = HZ * 30;
export const RAIL_H = 0.38;
/** A windmill's sails turn this far in front of its middle (on the tee side): that's where a sail blocks the ball. */
export const SAIL_OFF = 0.67;

const MU = 1.75;
const MU_SAND = 9;
const MU_ICE = 0.45;
const DRAG = 0.2;
const G = 9;
const PAD_ACC = 26;
const E_RAIL = 0.78;
/** Bumpers kick like pinball bumpers: the ball leaves faster than it came, plus a push. */
const E_POST = 1.05;
const POST_KICK = 2.8;
const E_BLOCK = 0.7;
/** A ball slower than this over the cup drops in (only a fast one skips across). */
const CAPTURE = 3.4;
const PULL = 2.6;
const STOP = 0.05;
const TAU = 6.283185307179586;

export type Kind = "felt" | "bridge" | "ice";
/** A piece of fairway: its centre line (x, y, height), its width and what it's made of. */
export type Piece = { pts: [number, number, number?][]; w?: number; kind?: Kind };
export type Circle = { x: number; y: number; r: number };
export type P = { x: number; y: number };
/** A windmill across the fairway: `deg` is the way the fairway runs through it; the sails sweep the gap. */
export type Mill = { x: number; y: number; deg: number; span: number; gap?: number; period: number; phase?: number };
/** A log sliding to and fro between a and b (half sizes hx, hy, axis-aligned). */
export type Mover = { a: P; b: P; hx: number; hy: number; period: number; phase?: number };
/**
 * A hollow log: `a` is the open end of the way in (the log lies beyond it, heading `adeg`, so the opening faces
 * a ball rolling that way); roll into it and come out at `b`, the open end of the way out, heading `deg`.
 * Both logs are solid: the ball bounces off their sides.
 */
export type Tube = { a: P; adeg: number; b: P; deg: number };
/** A speed pad pushing towards `deg`. */
export type Pad = { x: number; y: number; r: number; deg: number };
/** A solid block standing on the fairway (half sizes hx along `deg`, hy across). */
export type Block = { x: number; y: number; hx: number; hy: number; deg?: number };
/**
 * A spinner: `arms` bars of length `len` turning round a pivot, one turn every `period` ticks (`dir` -1 turns clockwise).
 * A bar hits the ball with its own speed where they touch, so the far end bats harder than the middle.
 */
export type Spinner = { x: number; y: number; len: number; period: number; arms?: number; dir?: number; phase?: number };
export const SPIN_HW = 0.12;
export const HUB_R = 0.28;

export type HoleDef = {
  id: string;
  par: number;
  tee: P;
  cup: P;
  pieces: Piece[];
  posts?: P[];
  sand?: Circle[];
  ponds?: Circle[];
  mills?: Mill[];
  movers?: Mover[];
  tubes?: Tube[];
  pads?: Pad[];
  boxes?: P[];
  blocks?: Block[];
  spinners?: Spinner[];
};

export type Seg = {
  ax: number;
  ay: number;
  bx: number;
  by: number;
  ux: number;
  uy: number;
  len: number;
  hw: number;
  ha: number;
  hb: number;
  kind: Kind;
};
type MillC = Mill & { ux: number; uy: number; gap: number; side: number };
type PadC = Pad & { ux: number; uy: number };
type TubeC = Tube & { ux: number; uy: number; vx: number; vy: number };

/** A hole ready to play: its pieces as segments and its things with their directions worked out. */
export type Hole = HoleDef & {
  /** Easy mode: the cup pulls the ball in from further away (× its reach). */
  cupK?: number;
  segs: Seg[];
  millsC: MillC[];
  padsC: PadC[];
  tubesC: TubeC[];
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
};

const rad = (deg: number) => (deg * TAU) / 360;
export const dirDeg = (deg: number): [number, number] => [dcos(rad(deg)), dsin(rad(deg))];

export function compile(h: HoleDef): Hole {
  const segs: Seg[] = [];
  let minX = Infinity,
    maxX = -Infinity,
    minY = Infinity,
    maxY = -Infinity;
  for (const pc of h.pieces) {
    const hw = (pc.w ?? 3.2) / 2;
    for (let i = 0; i + 1 < pc.pts.length; i++) {
      const [ax, ay, ha = 0] = pc.pts[i];
      const [bx, by, hb = 0] = pc.pts[i + 1];
      const len = Math.sqrt((bx - ax) ** 2 + (by - ay) ** 2);
      segs.push({ ax, ay, bx, by, ux: (bx - ax) / len, uy: (by - ay) / len, len, hw, ha, hb, kind: pc.kind ?? "felt" });
    }
    for (const [x, y] of pc.pts) {
      minX = Math.min(minX, x - hw);
      maxX = Math.max(maxX, x + hw);
      minY = Math.min(minY, y - hw);
      maxY = Math.max(maxY, y + hw);
    }
  }
  const millsC = (h.mills ?? []).map((m) => {
    const [ux, uy] = dirDeg(m.deg);
    const gap = m.gap ?? 1.0;
    return { ...m, ux, uy, gap, side: m.span - gap / 2 };
  });
  const padsC = (h.pads ?? []).map((p) => {
    const [ux, uy] = dirDeg(p.deg);
    return { ...p, ux, uy };
  });
  const tubesC = (h.tubes ?? []).map((t) => {
    const [ux, uy] = dirDeg(t.deg);
    const [vx, vy] = dirDeg(t.adeg);
    return { ...t, ux, uy, vx, vy };
  });
  return { ...h, segs, millsC, padsC, tubesC, minX, maxX, minY, maxY };
}

/** The piece a point is on (or nearest to): signed distance to its edge (negative inside), and where along it. */
export function nearest(h: Hole, x: number, y: number): { i: number; d: number; t: number; cx: number; cy: number } {
  let best = 0,
    bd = Infinity,
    bt = 0,
    bcx = 0,
    bcy = 0;
  for (let i = 0; i < h.segs.length; i++) {
    const s = h.segs[i];
    let t = (x - s.ax) * s.ux + (y - s.ay) * s.uy;
    t = t < 0 ? 0 : t > s.len ? s.len : t;
    const cx = s.ax + s.ux * t;
    const cy = s.ay + s.uy * t;
    const d = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2) - s.hw;
    if (d < bd) {
      bd = d;
      best = i;
      bt = t;
      bcx = cx;
      bcy = cy;
    }
  }
  return { i: best, d: bd, t: bt, cx: bcx, cy: bcy };
}

export function heightAt(h: Hole, x: number, y: number): number {
  const n = nearest(h, x, y);
  const s = h.segs[n.i];
  return s.ha + ((s.hb - s.ha) * n.t) / s.len;
}

export function inSand(h: Hole, x: number, y: number) {
  for (const c of h.sand ?? []) if ((x - c.x) ** 2 + (y - c.y) ** 2 < c.r * c.r) return true;
  return false;
}

/** Where a windmill's sails are at a tick: `a` is the turn of sail 0 from straight down; `block` = a sail fills the gap. */
export function millAt(m: Mill, tick: number): { a: number; block: boolean } {
  const ph = (((tick + (m.phase ?? 0)) % m.period) + m.period) % m.period;
  const a = (ph / m.period) * (TAU / 4);
  const w = m.period * 0.17;
  return { a, block: ph < w || ph > m.period - w };
}

/** A spinner's turn at a tick (radians, arm 0). */
export function spinAt(sp: Spinner, tick: number): number {
  const ph = (((tick + (sp.phase ?? 0)) % sp.period) + sp.period) % sp.period;
  return (sp.dir ?? 1) * (ph / sp.period) * TAU;
}

/** A sliding log's centre at a tick (eased at both ends). */
export function moverAt(m: Mover, tick: number): P {
  const ph = (((tick + (m.phase ?? 0)) % m.period) + m.period) % m.period;
  const s = ph / m.period;
  let f = s < 0.5 ? s * 2 : 2 - s * 2;
  f = f * f * (3 - 2 * f);
  return { x: m.a.x + (m.b.x - m.a.x) * f, y: m.a.y + (m.b.y - m.a.y) * f };
}

export function dirOf(a: number): [number, number] {
  const r = (a / ANG) * TAU;
  return [dcos(r), dsin(r)];
}
export function angOf(dx: number, dy: number): number {
  let a = Math.round((Math.atan2(dy, dx) / TAU) * ANG);
  if (a < 0) a += ANG;
  return a % ANG;
}

export type Item = "ghost" | "magnet" | "sticky" | "mulligan";
export const ITEMS: Item[] = ["ghost", "magnet", "sticky", "mulligan"];
/** A putt: aim (0..ANG), power (1..POW), the tick it was struck, and an item used on it. */
export type Shot = { a: number; p: number; t: number; item?: Item | null };
export const validShot = (s: Shot) =>
  Number.isInteger(s.a) && s.a >= 0 && s.a < ANG && Number.isInteger(s.p) && s.p >= 1 && s.p <= POW && Number.isInteger(s.t) && s.t >= 0;

export type EvKind = "rail" | "post" | "block" | "sand" | "tube" | "pad" | "lip" | "box";
export type Ev = { k: number; e: EvKind; x: number; y: number; s: number; i?: number };
export type Roll = {
  result: "cup" | "water" | "stop";
  x: number;
  y: number;
  ticks: number;
  /** x, y per tick (when recorded). */
  path: Float32Array | null;
  events: Ev[];
  /** Index of the first ? box the ball rolled through (or -1). */
  box: number;
};

type B = { x: number; y: number; vx: number; vy: number };

/** A ball on its way: position, speed and what the roll has met so far. One `stepBall` call is one tick. */
export type BallState = B & {
  item: Item | null;
  /** A ? box was already taken on this hole (rolling through another gives nothing). */
  taken: boolean;
  /** Ticks since the putt. */
  k: number;
  still: number;
  wasSand: boolean;
  tubeCool: number;
  lastLip: number;
  /** Index of the first ? box rolled through, or -1. */
  box: number;
  events: Ev[];
};

export function launch(sx: number, sy: number, shot: Shot, taken = false): BallState {
  const [dx, dy] = dirOf(shot.a);
  const sp0 = (VMAX * shot.p) / POW;
  return { x: sx, y: sy, vx: dx * sp0, vy: dy * sp0, item: shot.item ?? null, taken, k: 0, still: 0, wasSand: false, tubeCool: 0, lastLip: -99, box: -1, events: [] };
}

/** One tick of a rolling ball at the hole's tick `tick`: "cup", "water" or "stop" when the roll ends there. */
export function stepBall(h: Hole, b: BallState, tick: number): "cup" | "water" | "stop" | null {
  const ghost = b.item === "ghost";
  const sticky = b.item === "sticky";
  const magnet = b.item === "magnet";
  const ck = h.cupK ?? 1;
  const capR = magnet ? CUP_R * 1.9 : CUP_R * ck;
  const capV = magnet ? CAPTURE * 1.5 : CAPTURE * (1 + (ck - 1) * 0.6);
  const events = b.events;
  const k = b.k;
  const note = (e: EvKind, s: number, i?: number) => {
    if (events.length < 500) events.push({ k, e, x: b.x, y: b.y, s, i });
  };
  const n = nearest(h, b.x, b.y);
  const seg = h.segs[n.i];
  // speed pads
  for (const p of h.padsC)
    if ((b.x - p.x) ** 2 + (b.y - p.y) ** 2 < p.r * p.r) {
      if (!events.length || events[events.length - 1].e !== "pad") note("pad", 0);
      b.vx += p.ux * PAD_ACC * DT;
      b.vy += p.uy * PAD_ACC * DT;
    }
  // rolling friction
  let sp = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
  const sand = inSand(h, b.x, b.y);
  if (sand && !b.wasSand) note("sand", sp);
  b.wasSand = sand;
  if (sp > 0) {
    // on a slope the rolling friction is lighter than the pull, so a ball there always rolls back down
    const sloped = seg.ha !== seg.hb && !sticky;
    const mu = sand ? MU_SAND : seg.kind === "ice" ? MU_ICE : sloped ? MU * 0.4 : MU;
    const ns = sp - (mu * (sticky ? 1.6 : 1) + DRAG * sp) * DT;
    const f = ns > 0 ? ns / sp : 0;
    b.vx *= f;
    b.vy *= f;
    sp = ns > 0 ? ns : 0;
  }
  // slopes pull downhill after friction, so a ball never rests on a slope (a sticky ball ignores them)
  if (!sticky && seg.ha !== seg.hb) {
    const grade = (seg.hb - seg.ha) / seg.len;
    b.vx -= seg.ux * grade * G * DT;
    b.vy -= seg.uy * grade * G * DT;
    sp = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
  }
  // the cup's lip pulls a slow ball in
  const cx = h.cup.x - b.x;
  const cy = h.cup.y - b.y;
  const cd2 = cx * cx + cy * cy;
  const lip = capR + BALL_R * 0.6;
  if (cd2 < lip * lip && sp < capV && cd2 > 1e-12) {
    const cd = Math.sqrt(cd2);
    b.vx += (cx / cd) * PULL * (magnet ? 2 : 1) * DT;
    b.vy += (cy / cd) * PULL * (magnet ? 2 : 1) * DT;
  }
  b.x += b.vx * DT;
  b.y += b.vy * DT;

  collide(h, b, tick + 1, ghost, note);

  // into a hollow log, out of the other end
  if (b.tubeCool > 0) b.tubeCool--;
  else
    for (let i = 0; i < h.tubesC.length; i++) {
      const tb = h.tubesC[i];
      if ((b.x - tb.a.x) ** 2 + (b.y - tb.a.y) ** 2 < TUBE_R * TUBE_R) {
        note("tube", sp, i);
        const v = Math.max(2.2, Math.sqrt(b.vx * b.vx + b.vy * b.vy) * 0.85);
        b.x = tb.b.x;
        b.y = tb.b.y;
        b.vx = tb.ux * v;
        b.vy = tb.uy * v;
        b.tubeCool = 30;
        break;
      }
    }
  // ? boxes
  if (b.box < 0 && !b.taken)
    for (let i = 0; i < (h.boxes?.length ?? 0); i++) {
      const q = h.boxes![i];
      if ((b.x - q.x) ** 2 + (b.y - q.y) ** 2 < BOX_R * BOX_R) {
        b.box = i;
        note("box", 0, i);
        break;
      }
    }
  // water: a pond on the green, or (never meant to happen) off the course
  for (const c of h.ponds ?? []) if ((b.x - c.x) ** 2 + (b.y - c.y) ** 2 < c.r * c.r) return "water";
  if (nearest(h, b.x, b.y).d > 0.25) return "water";
  // the cup
  sp = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
  const ex = b.x - h.cup.x;
  const ey = b.y - h.cup.y;
  const e2 = ex * ex + ey * ey;
  if (e2 < capR * capR) {
    if (sp < capV * (1 - (0.3 * e2) / (capR * capR))) {
      b.x = h.cup.x;
      b.y = h.cup.y;
      return "cup";
    }
    if (k - b.lastLip > 20) note("lip", sp);
    b.lastLip = k;
    b.vx *= 0.985;
    b.vy *= 0.985;
  }
  // slow for a while: it has stopped (on a slope the pull keeps it moving, so this only happens on the
  // flat or rocking at the bottom of a dip)
  if (sp < STOP) {
    const s2 = h.segs[nearest(h, b.x, b.y).i];
    const onSlope = !sticky && s2.ha !== s2.hb;
    if (++b.still >= (onSlope ? 90 : 30)) {
      b.vx = 0;
      b.vy = 0;
      return "stop";
    }
  } else b.still = 0;
  return null;
}

export function roll(h: Hole, sx: number, sy: number, shot: Shot, record = false, taken = false): Roll {
  const b = launch(sx, sy, shot, taken);
  const path = record ? new Float32Array(MAX_TICKS * 2 + 2) : null;
  let k = 0;
  const done = (result: Roll["result"]): Roll => ({
    result,
    x: b.x,
    y: b.y,
    ticks: k,
    path: path ? path.slice(0, (k + 1) * 2) : null,
    events: b.events,
    box: b.box,
  });
  for (k = 0; k < MAX_TICKS; k++) {
    if (path) {
      path[k * 2] = b.x;
      path[k * 2 + 1] = b.y;
    }
    b.k = k;
    const r = stepBall(h, b, shot.t + k);
    if (r) return done(r);
  }
  return done("stop");
}

type Note = (e: EvKind, s: number, i?: number) => void;

/** Keep the ball inside the rails and bounce it off everything on the hole. */
function collide(h: Hole, b: B, tick: number, ghost: boolean, note: Note) {
  // rails: the edge of the pieces (their rounded union)
  for (let pass = 0; pass < 3; pass++) {
    const n = nearest(h, b.x, b.y);
    const pen = n.d + BALL_R;
    if (pen <= 0) break;
    let nx = b.x - n.cx;
    let ny = b.y - n.cy;
    const l = Math.sqrt(nx * nx + ny * ny) || 1;
    nx /= l;
    ny /= l;
    b.x -= nx * pen;
    b.y -= ny * pen;
    const vn = b.vx * nx + b.vy * ny;
    if (vn > 0) {
      if (vn > 0.4) note("rail", vn);
      b.vx -= (1 + E_RAIL) * vn * nx;
      b.vy -= (1 + E_RAIL) * vn * ny;
    }
  }
  if (ghost) return;
  // bumper posts
  for (const p of h.posts ?? []) {
    const dx = b.x - p.x;
    const dy = b.y - p.y;
    const r = POST_R + BALL_R;
    const d2 = dx * dx + dy * dy;
    if (d2 < r * r && d2 > 1e-12) {
      const d = Math.sqrt(d2);
      const nx = dx / d;
      const ny = dy / d;
      b.x = p.x + nx * r;
      b.y = p.y + ny * r;
      const vn = b.vx * nx + b.vy * ny;
      if (vn < 0) {
        note("post", -vn);
        b.vx -= (1 + E_POST) * vn * nx;
        b.vy -= (1 + E_POST) * vn * ny;
        b.vx += nx * POST_KICK;
        b.vy += ny * POST_KICK;
      }
    }
  }
  // windmills: the body either side of the gap, and a sail when it's down
  for (const m of h.millsC) {
    const nx = -m.uy;
    const ny = m.ux;
    const off = m.gap / 2 + m.side / 2;
    rect(b, m.x + nx * off, m.y + ny * off, m.ux, m.uy, 0.55, m.side / 2, 0, 0, note);
    rect(b, m.x - nx * off, m.y - ny * off, m.ux, m.uy, 0.55, m.side / 2, 0, 0, note);
    if (millAt(m, tick).block) rect(b, m.x - m.ux * SAIL_OFF, m.y - m.uy * SAIL_OFF, m.ux, m.uy, 0.09, m.gap / 2, 0, 0, note);
  }
  // hollow logs: the way in lies beyond its opening, the way out behind its opening; both are solid
  for (const tb of h.tubesC) {
    rect(b, tb.a.x + tb.vx * (LOG_LEN / 2 + 0.02), tb.a.y + tb.vy * (LOG_LEN / 2 + 0.02), tb.vx, tb.vy, LOG_LEN / 2, LOG_R, 0, 0, note);
    rect(b, tb.b.x - tb.ux * (LOG_LEN / 2 + 0.02), tb.b.y - tb.uy * (LOG_LEN / 2 + 0.02), tb.ux, tb.uy, LOG_LEN / 2, LOG_R, 0, 0, note);
  }
  // blocks
  for (const bk of h.blocks ?? []) {
    const [ux, uy] = dirDeg(bk.deg ?? 0);
    rect(b, bk.x, bk.y, ux, uy, bk.hx, bk.hy, 0, 0, note);
  }
  // spinners: each arm is a thin bar moving with the turn (speed = turn rate × distance from the pivot)
  for (const sp of h.spinners ?? []) {
    const a0 = spinAt(sp, tick);
    const w = ((sp.dir ?? 1) * TAU * HZ) / sp.period;
    const arms = sp.arms ?? 2;
    const rx = b.x - sp.x;
    const ry = b.y - sp.y;
    if (rx * rx + ry * ry > (sp.len + BALL_R + 0.2) ** 2) continue;
    for (let k = 0; k < arms; k++) {
      const a = a0 + (k * TAU) / arms;
      const ux = dcos(a);
      const uy = dsin(a);
      let t = rx * ux + ry * uy;
      t = t < 0 ? 0 : t > sp.len ? sp.len : t;
      // the bar's speed at the point nearest the ball
      const mvx = -uy * w * t;
      const mvy = ux * w * t;
      rect(b, sp.x + (ux * sp.len) / 2, sp.y + (uy * sp.len) / 2, ux, uy, sp.len / 2, SPIN_HW, mvx, mvy, note);
    }
    // the hub
    const dx = b.x - sp.x;
    const dy = b.y - sp.y;
    const r = HUB_R + BALL_R;
    const d2 = dx * dx + dy * dy;
    if (d2 < r * r && d2 > 1e-12) {
      const d = Math.sqrt(d2);
      const nx = dx / d;
      const ny = dy / d;
      b.x = sp.x + nx * r;
      b.y = sp.y + ny * r;
      const vn = b.vx * nx + b.vy * ny;
      if (vn < 0) {
        b.vx -= (1 + E_BLOCK) * vn * nx;
        b.vy -= (1 + E_BLOCK) * vn * ny;
      }
    }
  }
  // sliding logs
  for (const mv of h.movers ?? []) {
    const p = moverAt(mv, tick);
    const q = moverAt(mv, tick + 1);
    rect(b, p.x, p.y, 1, 0, mv.hx, mv.hy, (q.x - p.x) * HZ, (q.y - p.y) * HZ, note);
  }
}

/** A box centred at c, its first axis u, half sizes hu (along u) and hn (across), moving with velocity (mvx, mvy). */
function rect(b: B, cx: number, cy: number, ux: number, uy: number, hu: number, hn: number, mvx: number, mvy: number, note: Note) {
  const rx = b.x - cx;
  const ry = b.y - cy;
  const lu = rx * ux + ry * uy;
  const ln = -rx * uy + ry * ux;
  if (Math.abs(lu) > hu + BALL_R || Math.abs(ln) > hn + BALL_R) return;
  const qu = lu < -hu ? -hu : lu > hu ? hu : lu;
  const qn = ln < -hn ? -hn : ln > hn ? hn : ln;
  let nu: number, nn: number, pen: number;
  if (qu === lu && qn === ln) {
    // the centre got inside: out the nearest face
    const fu = hu - Math.abs(lu);
    const fn = hn - Math.abs(ln);
    // inside a moving box (a ball resting where a gate slides through): out across its track, never ahead of it
    const mu = Math.abs(mvx * ux + mvy * uy);
    const mn = Math.abs(-mvx * uy + mvy * ux);
    const moving = mu + mn > 1e-6;
    if (moving ? mn > mu : fu < fn) {
      nu = lu < 0 ? -1 : 1;
      nn = 0;
      pen = fu + BALL_R;
    } else {
      nu = 0;
      nn = ln < 0 ? -1 : 1;
      pen = fn + BALL_R;
    }
  } else {
    const du = lu - qu;
    const dn = ln - qn;
    const d = Math.sqrt(du * du + dn * dn);
    if (d >= BALL_R) return;
    nu = du / d;
    nn = dn / d;
    pen = BALL_R - d;
  }
  const nx = nu * ux - nn * uy;
  const ny = nu * uy + nn * ux;
  b.x += nx * pen;
  b.y += ny * pen;
  const rvx = b.vx - mvx;
  const rvy = b.vy - mvy;
  const vn = rvx * nx + rvy * ny;
  if (vn < 0) {
    if (vn < -0.4) note("block", -vn);
    b.vx = rvx - (1 + E_BLOCK) * vn * nx + mvx;
    b.vy = rvy - (1 + E_BLOCK) * vn * ny + mvy;
    // the end of a sliding gate: also nudge the ball off its track, so it can't ping-pong along it against a rail
    const ms = Math.sqrt(mvx * mvx + mvy * mvy);
    if (ms > 1e-6 && Math.abs((mvx * nx + mvy * ny) / ms) > 0.9) {
      const k = 0.5 * -vn;
      if (nu !== 0) {
        // hit by an end (along u): off to the side across the box
        const side = ln < 0 ? -1 : 1;
        b.vx += -uy * side * k;
        b.vy += ux * side * k;
      } else {
        // hit by a long face moving across: off along the box
        const side = lu < 0 ? -1 : 1;
        b.vx += ux * side * k;
        b.vy += uy * side * k;
      }
    }
  }
}

/* ---------------- a round ---------------- */

export type Card = {
  /** Holes of this round (indices into the course). */
  holes: number[];
  /** Position in `holes` (holes.length when done). */
  i: number;
  strokes: number[];
  cur: number;
  x: number;
  y: number;
  items: Item[];
  /** A ? box was already taken on this hole. */
  took: boolean;
  /** Where the last shot started (for a Mulligan). */
  prev: { x: number; y: number; cur: number } | null;
  seed: number;
};

export function mulberry(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const MAX_ITEMS = 3;

export function newCard(course: Hole[], holes: number[], seed: number): Card {
  const h = course[holes[0]];
  return { holes, i: 0, strokes: [], cur: 0, x: h.tee.x, y: h.tee.y, items: [], took: false, prev: null, seed };
}

/** The item a ? box gives: the same for everyone on that hole and stroke. */
export function boxItem(card: Card, hole: number): Item {
  const r = mulberry(card.seed * 31 + hole * 977 + card.cur * 13)();
  // Mulligans are the strongest: a little rarer
  return r < 0.3 ? "ghost" : r < 0.6 ? "magnet" : r < 0.85 ? "sticky" : "mulligan";
}

/** Play a shot: the roll and the card after it (water: back where it was struck, plus a stroke). */
export function playShot(
  course: Hole[],
  card: Card,
  shot: Shot,
  maxStrokes: number,
  record = false,
): { roll: Roll; card: Card; holed: boolean; pickedUp: boolean; got: Item | null } {
  const hi = card.holes[card.i];
  const h = course[hi];
  const items = card.items.slice();
  if (shot.item) {
    const at = items.indexOf(shot.item);
    if (at >= 0) items.splice(at, 1);
  }
  const r = roll(h, card.x, card.y, shot, record, card.took);
  let got: Item | null = null;
  if (r.box >= 0 && !card.took) {
    got = boxItem(card, hi);
    if (items.length < MAX_ITEMS) items.push(got);
    else got = null;
  }
  const took = card.took || r.box >= 0;
  let cur = card.cur + 1 + (r.result === "water" ? 1 : 0);
  const holed = r.result === "cup";
  const pickedUp = !holed && cur >= maxStrokes;
  if (pickedUp) cur = maxStrokes;
  const prev = { x: card.x, y: card.y, cur: card.cur };
  if (holed || pickedUp) {
    const i = card.i + 1;
    const next = i < card.holes.length ? course[card.holes[i]] : null;
    return {
      roll: r,
      holed,
      pickedUp,
      got,
      card: { ...card, i, strokes: [...card.strokes, cur], cur: 0, x: next ? next.tee.x : 0, y: next ? next.tee.y : 0, items, took: false, prev: null },
    };
  }
  const back = r.result === "water";
  return { roll: r, holed, pickedUp, got, card: { ...card, cur, x: back ? card.x : r.x, y: back ? card.y : r.y, items, took, prev } };
}

/** Undo the last shot (the Mulligan item). */
export function mulligan(card: Card): Card | null {
  if (!card.prev || !card.items.includes("mulligan")) return null;
  const items = card.items.slice();
  items.splice(items.indexOf("mulligan"), 1);
  return { ...card, x: card.prev.x, y: card.prev.y, cur: card.prev.cur, prev: null, items };
}

export const total = (s: number[]) => s.reduce((a, b) => a + b, 0);
export const holePoints = (strokes: number, par: number) => (strokes === 1 ? 300 : Math.max(20, 100 + 50 * (par - strokes)));
export const starsFor = (tot: number, par: number, holes: number) => (tot <= par ? 3 : tot <= par + Math.ceil(holes / 2) ? 2 : 1);
export function scoreName(strokes: number, par: number): "ace" | "albatross" | "eagle" | "birdie" | "par" | "bogey" | "double" | "worse" {
  if (strokes === 1) return "ace";
  const d = strokes - par;
  return d <= -3 ? "albatross" : d === -2 ? "eagle" : d === -1 ? "birdie" : d === 0 ? "par" : d === 1 ? "bogey" : d === 2 ? "double" : "worse";
}
