/**
 * Mini Golf 3D ("Lake Course"): the physics. The course is flat pieces of fairway (a centre line with a
 * width, rounded at every joint and end, rails all round) that can climb and fall: a point's height comes
 * from the piece it is on. The ball rolls in x/y (y = forward, north) with slopes pulling it downhill;
 * the 3D picture (scene.ts) is built from these same numbers, so what you see is what the ball hits.
 *
 * Deterministic on purpose (own sin/cos, integer shots, fixed step): the same shot from the same spot at
 * the same tick always ends in the same place, so Teach me, the par checker and (later) online play agree.
 */
import { dsin, dcos } from "./dmath";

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
/** Gravel (Canyon Mesas' dry riverbeds): slows a ball down, less than sand. */
const MU_GRAVEL = 4.2;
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
export type Piece = {
  pts: [number, number, number?][];
  w?: number;
  kind?: Kind;
  /**
   * Square-ended instead of round: each stretch is a box from point to point (as wide as `w`), and the piece's two
   * outer ends get corners rounded this much. Big open fields use it, so their corners aren't wasted on round caps.
   */
  box?: number;
};
export type Circle = { x: number; y: number; r: number };
export type P = { x: number; y: number };
/** A windmill across the fairway: `deg` is the way the fairway runs through it; the sails sweep the gap. */
export type Mill = { x: number; y: number; deg: number; span: number; gap?: number; period: number; phase?: number };
/** A log sliding to and fro between a and b (half sizes hx, hy, axis-aligned). */
export type Mover = { a: P; b: P; hx: number; hy: number; period: number; phase?: number; skin?: "log" | "weed" | "cart" | "boulder" | "sled" | "snowball" | "mower" | "snowman" };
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
/** A solid round obstacle: a rock pillar or a cactus (no kick, unlike a bumper post). */
export type Rock = {
  x: number;
  y: number;
  r: number;
  cactus?: boolean;
  /** Only the picture (Frost Peak): a pine tree, a snowman or an ice crystal instead of a rock pillar. */
  skin?: "pine" | "snowman" | "crystal";
};
/**
 * A chasm: a drop in the fairway (half sizes hx along `deg`, hy across) with no rail round it. A ball that rolls
 * into it falls (back to where it was struck, plus a stroke). `bridges` are plank strips across it (centred `at`
 * along its length, `w` wide) where the ball can cross.
 */
export type Chasm = { x: number; y: number; hx: number; hy: number; deg?: number; bridges?: { at: number; w: number }[] };
/**
 * A jump: a kicker ramp (half sizes hx along `deg`, hy across) with its lip at the far end. A ball crossing the lip
 * fast enough flies: no friction, no rails or obstacles, then lands (in a chasm or off the course it falls).
 */
export type Jump = { x: number; y: number; deg: number; hx: number; hy: number };
/** A gravel strip (a box like a block, half sizes hx along `deg`, hy across): slow going. */
export type Gravel = { x: number; y: number; hx: number; hy: number; deg?: number };
/** Lip height of a jump (for the picture and the ball's height on it). */
export const JUMP_H = 0.34;
/** Slowest speed along a jump that takes off. */
export const JUMP_MIN = 3.2;
const G_AIR = 9;
/** Levels: gravity for falls and flights, how bouncy the ground is, and the slowest landing that bounces. */
const G_FALL = 14;
const E_GROUND = 0.34;
const BOUNCE_MIN = 2.2;
/** Levels: upward speed off a jump's lip per unit of speed along it. */
const JUMP_VZ = 0.42;
/** Levels: how near the edge a drop line must be to let the ball off. */
const DROP_W = 0.35;
/** How high a ball flies on a jump that keeps it in the air for `T` ticks. */
export const airPeak = (T: number) => (G_AIR * (T / HZ) ** 2) / 8;
/** Height above the ground `j` ticks into a flight of `T` ticks (starting from the lip). */
export const airLift = (T: number, j: number) => {
  const u = Math.max(0, Math.min(1, j / T));
  return JUMP_H * (1 - u) + 4 * airPeak(T) * u * (1 - u);
};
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
  rocks?: Rock[];
  chasms?: Chasm[];
  jumps?: Jump[];
  gravel?: Gravel[];
  /** Ice patches (boxes like gravel): almost no friction, the ball slides a long way. */
  ice?: Gravel[];
  /** Stone arches: only scenery, high over the gap between two rock pillars (the ball rolls under them). */
  arches?: { x: number; y: number; span: number; deg?: number; rise?: number }[];
  /**
   * Levels (puzzle holes): pieces stand at different heights. The ball rolls only on pieces at its own height, a
   * higher piece is a cliff to it, and it falls for real (and bounces) off an edge with a drop on it. Jumps fly
   * for real too. Everything on the hole works only at the height it stands on.
   */
  levels?: boolean;
  /** Edges with no rail (levels): a ball rolling over one drops to whatever is below (nothing: out, a stroke back). */
  drops?: { a: P; b: P }[];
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
  /** A square-ended stretch (box pieces): corner rounding at its start and end (0 where it joins the next). */
  box?: { ra: number; rb: number; ja: boolean; jb: boolean };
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
  /** Levels: the height each thing stands on (worked out once from the pieces). */
  lz?: LevelZ;
};
type LevelZ = { cup: number; posts: number[]; rocks: number[]; blocks: number[]; mills: number[]; tubes: number[]; spinners: number[]; movers: number[]; pads: number[]; boxes: number[]; sand: number[]; gravel: number[]; ice: number[]; chasms: number[]; jumps: number[]; ponds: number[]; floor: number };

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
      const ja = i > 0;
      const jb = i + 2 < pc.pts.length;
      const box = pc.box === undefined ? undefined : { ra: ja ? 0 : pc.box, rb: jb ? 0 : pc.box, ja, jb };
      segs.push({ ax, ay, bx, by, ux: (bx - ax) / len, uy: (by - ay) / len, len, hw, ha, hb, kind: pc.kind ?? "felt", box });
    }
    for (let i = 0; i < pc.pts.length; i++) {
      const [x, y] = pc.pts[i];
      // a box piece's square ends don't reach past their points: only across the stretch
      let ex = hw;
      let ey = hw;
      if (pc.box !== undefined && pc.pts.length > 1) {
        const [qx, qy] = pc.pts[i > 0 ? i - 1 : 1];
        const l = Math.hypot(x - qx, y - qy) || 1;
        ex = (Math.abs(y - qy) / l) * hw;
        ey = (Math.abs(x - qx) / l) * hw;
      }
      minX = Math.min(minX, x - ex);
      maxX = Math.max(maxX, x + ex);
      minY = Math.min(minY, y - ey);
      maxY = Math.max(maxY, y + ey);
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
  const out: Hole = { ...h, segs, millsC, padsC, tubesC, minX, maxX, minY, maxY };
  if (h.levels) {
    const at = (p: P) => topAt(out, p.x, p.y);
    const hs = segs.flatMap((q) => [q.ha, q.hb]);
    out.lz = {
      cup: at(h.cup),
      posts: (h.posts ?? []).map(at),
      rocks: (h.rocks ?? []).map(at),
      blocks: (h.blocks ?? []).map(at),
      mills: (h.mills ?? []).map(at),
      tubes: (h.tubes ?? []).map((t) => at(t.a)),
      spinners: (h.spinners ?? []).map(at),
      movers: (h.movers ?? []).map((m) => at(m.a)),
      pads: (h.pads ?? []).map(at),
      boxes: (h.boxes ?? []).map(at),
      sand: (h.sand ?? []).map(at),
      gravel: (h.gravel ?? []).map(at),
      ice: (h.ice ?? []).map(at),
      chasms: (h.chasms ?? []).map(at),
      jumps: (h.jumps ?? []).map(at),
      ponds: (h.ponds ?? []).map(at),
      floor: Math.min(...hs) - 4,
    };
  }
  return out;
}

/** Signed distance from (x, y) to one segment's edge (negative inside), where along it, and the point it is measured from. */
function segDist(s: Seg, x: number, y: number): { d: number; t: number; cx: number; cy: number; ext: boolean } {
  let t = (x - s.ax) * s.ux + (y - s.ay) * s.uy;
  let cx: number, cy: number, d: number;
  let ext = false;
  if (s.box) {
    const lu = t - s.len / 2;
    const ln = -(x - s.ax) * s.uy + (y - s.ay) * s.ux;
    const rc = Math.min(lu < 0 ? s.box.ra : s.box.rb, s.hw);
    const join = lu < 0 ? s.box.ja : s.box.jb;
    const past = Math.abs(lu) - s.len / 2;
    const qx = join ? -Infinity : Math.abs(lu) - (s.len / 2 - rc);
    const qy = Math.abs(ln) - (s.hw - rc);
    let gu: number, gn: number;
    if (qx > 0 && qy > 0) {
      const l = Math.sqrt(qx * qx + qy * qy);
      d = l - rc;
      gu = qx / l;
      gn = qy / l;
    } else if (qx > qy) {
      d = qx - rc;
      gu = 1;
      gn = 0;
    } else {
      d = qy - rc;
      gu = 0;
      gn = 1;
    }
    if (join && past > 0) {
      ext = true;
      if (past - 1 > d) {
        d = past - 1;
        gu = 1;
        gn = 0;
      }
      d += past * 1e-6;
    }
    gu *= lu < 0 ? -1 : 1;
    gn *= ln < 0 ? -1 : 1;
    cx = x - (gu * s.ux - gn * s.uy);
    cy = y - (gu * s.uy + gn * s.ux);
    t = t < 0 ? 0 : t > s.len ? s.len : t;
  } else {
    t = t < 0 ? 0 : t > s.len ? s.len : t;
    cx = s.ax + s.ux * t;
    cy = s.ay + s.uy * t;
    d = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2) - s.hw;
  }
  return { d, t, cx, cy, ext };
}
const segH = (s: Seg, t: number) => s.ha + ((s.hb - s.ha) * t) / s.len;

/** Levels: how close (in height) a piece must be to the ball to carry it. */
const LV_TOL = 0.2;

/** Levels: the top surface at (x, y): the highest piece the point is on (-Infinity off every piece). */
export function topAt(h: Hole, x: number, y: number, below = Infinity): number {
  // a box piece's join reaches a little past its end (so a turn has no edge on its outside corner): that reach only
  // counts where no stretch really covers the point, so the corner of a ramp has the ramp's height, not the next stretch's
  let top = -Infinity;
  let topExt = -Infinity;
  for (const s of h.segs) {
    const q = segDist(s, x, y);
    if (q.d >= 0) continue;
    const z = segH(s, q.t);
    if (z > below) continue;
    if (q.ext) {
      if (z > topExt) topExt = z;
    } else if (z > top) top = z;
  }
  return top > -Infinity ? top : topExt;
}

/** Levels: `nearest`, but only over the pieces at height z (the ones that carry a ball there). */
export function nearestAt(h: Hole, x: number, y: number, z: number): { i: number; d: number; t: number; cx: number; cy: number } {
  let best = -1,
    bd = Infinity,
    bt = 0,
    bcx = 0,
    bcy = 0;
  for (let i = 0; i < h.segs.length; i++) {
    const q = segDist(h.segs[i], x, y);
    if (Math.abs(segH(h.segs[i], q.t) - z) > LV_TOL) continue;
    if (q.d < bd) {
      bd = q.d;
      best = i;
      bt = q.t;
      bcx = q.cx;
      bcy = q.cy;
    }
  }
  if (best < 0) return nearest(h, x, y);
  return { i: best, d: bd, t: bt, cx: bcx, cy: bcy };
}

/**
 * Levels: the stretch carrying a ball at (x, y, z), for its height and slope: one that really covers the point (not
 * another's reach past a join, see topAt), the highest near z; else the nearest at that height.
 */
function supportAt(h: Hole, x: number, y: number, z: number): { i: number; t: number; inside: boolean } {
  // the highest surface near the ball's height (a ramp lying on a level carries the ball up it)
  let best = -1;
  let bz = 0;
  let bt = 0;
  for (let i = 0; i < h.segs.length; i++) {
    const q = segDist(h.segs[i], x, y);
    if (q.d >= 0 || q.ext) continue;
    const hz = segH(h.segs[i], q.t);
    if (Math.abs(hz - z) > LV_TOL) continue;
    if (best < 0 || hz > bz) {
      best = i;
      bz = hz;
      bt = q.t;
    }
  }
  if (best >= 0) return { i: best, t: bt, inside: true };
  const n = nearestAt(h, x, y, z);
  return { i: n.i, t: n.t, inside: n.d < 0 };
}

/** Levels: is a thing standing at height oz within the ball's reach? (Always, on a hole without levels.) */
const reach = (h: Hole, b: { z: number }, oz: number | undefined, r = 0.5) => !h.lz || oz === undefined || Math.abs(b.z - oz) < r;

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
    let cx: number, cy: number, d: number;
    if (s.box) {
      // a rounded box: signed distance in its own frame; (cx, cy) is set one unit back along the way out, so
      // (x, y) − (cx, cy) points out of the nearest edge like it does for a round piece
      const lu = t - s.len / 2;
      const ln = -(x - s.ax) * s.uy + (y - s.ay) * s.ux;
      const rc = Math.min(lu < 0 ? s.box.ra : s.box.rb, s.hw);
      // where it joins the next stretch of the same piece there is no edge: that end reaches on, and the stretch
      // the point is really on wins a tie by a hair, so heights come from the right one
      const join = lu < 0 ? s.box.ja : s.box.jb;
      const past = Math.abs(lu) - s.len / 2;
      const qx = join ? -Infinity : Math.abs(lu) - (s.len / 2 - rc);
      const qy = Math.abs(ln) - (s.hw - rc);
      let gu: number, gn: number;
      if (qx > 0 && qy > 0) {
        const l = Math.sqrt(qx * qx + qy * qy);
        d = l - rc;
        gu = qx / l;
        gn = qy / l;
      } else if (qx > qy) {
        d = qx - rc;
        gu = 1;
        gn = 0;
      } else {
        d = qy - rc;
        gu = 0;
        gn = 1;
      }
      // a join reaches on only a little (the next stretch takes over), never on past the piece's far end
      if (join && past > 0) {
        if (past - 1 > d) {
          d = past - 1;
          gu = 1;
          gn = 0;
        }
        d += past * 1e-6;
      }
      gu *= lu < 0 ? -1 : 1;
      gn *= ln < 0 ? -1 : 1;
      cx = x - (gu * s.ux - gn * s.uy);
      cy = y - (gu * s.uy + gn * s.ux);
      t = t < 0 ? 0 : t > s.len ? s.len : t;
    } else {
      t = t < 0 ? 0 : t > s.len ? s.len : t;
      cx = s.ax + s.ux * t;
      cy = s.ay + s.uy * t;
      d = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2) - s.hw;
    }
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
  if (h.levels) {
    const t = topAt(h, x, y);
    if (t > -Infinity) return t;
  }
  const n = nearest(h, x, y);
  const s = h.segs[n.i];
  return s.ha + ((s.hb - s.ha) * n.t) / s.len;
}

/** `z`: the ball's height on a hole with levels (a patch only counts at its own height). */
export function inSand(h: Hole, x: number, y: number, z?: number) {
  const sand = h.sand ?? [];
  for (let i = 0; i < sand.length; i++) {
    const c = sand[i];
    if ((x - c.x) ** 2 + (y - c.y) ** 2 < c.r * c.r && (z === undefined || reach(h, { z }, h.lz?.sand[i]))) return true;
  }
  return false;
}

/** Local coordinates of (x, y) in a box turned `deg`: along and across. */
function local(x: number, y: number, cx: number, cy: number, deg: number): [number, number] {
  const [ux, uy] = dirDeg(deg);
  const rx = x - cx;
  const ry = y - cy;
  return [rx * ux + ry * uy, -rx * uy + ry * ux];
}

export function inIce(h: Hole, x: number, y: number, z?: number) {
  const list = h.ice ?? [];
  for (let i = 0; i < list.length; i++) {
    const g = list[i];
    const [lu, ln] = local(x, y, g.x, g.y, g.deg ?? 0);
    if (Math.abs(lu) < g.hx && Math.abs(ln) < g.hy && (z === undefined || reach(h, { z }, h.lz?.ice[i]))) return true;
  }
  return false;
}

export function inGravel(h: Hole, x: number, y: number, z?: number) {
  const list = h.gravel ?? [];
  for (let i = 0; i < list.length; i++) {
    const g = list[i];
    const [lu, ln] = local(x, y, g.x, g.y, g.deg ?? 0);
    if (Math.abs(lu) < g.hx && Math.abs(ln) < g.hy && (z === undefined || reach(h, { z }, h.lz?.gravel[i]))) return true;
  }
  return false;
}

/** Over a chasm (and not on one of its bridges): the ball falls. `m` grows the chasm by a margin. */
export function inChasm(h: Hole, x: number, y: number, m = 0, z?: number) {
  const list = h.chasms ?? [];
  for (let i = 0; i < list.length; i++) {
    const c = list[i];
    if (z !== undefined && !reach(h, { z }, h.lz?.chasms[i])) continue;
    const [lu, ln] = local(x, y, c.x, c.y, c.deg ?? 0);
    if (Math.abs(lu) >= c.hx + m || Math.abs(ln) >= c.hy + m) continue;
    if ((c.bridges ?? []).some((b) => Math.abs(lu - b.at) < b.w / 2 - m)) continue;
    return true;
  }
  return false;
}

/** Extra height of the ball on a jump's ramp (0 off it): for the picture. */
export function rampLift(h: Hole, x: number, y: number) {
  for (const j of h.jumps ?? []) {
    const [lu, ln] = local(x, y, j.x, j.y, j.deg);
    if (Math.abs(lu) < j.hx && Math.abs(ln) < j.hy) return (JUMP_H * (lu + j.hx)) / (2 * j.hx);
  }
  return 0;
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

export type EvKind = "rail" | "post" | "block" | "sand" | "tube" | "pad" | "lip" | "box" | "jump" | "land" | "fall" | "drop" | "bounce";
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
  /** Levels: the ball's height per tick (when recorded). */
  pz?: Float32Array | null;
};

/** z: the ball's height (levels; 0 elsewhere). */
type B = { x: number; y: number; vx: number; vy: number; z: number };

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
  /** In the air off a jump: ticks left of the flight, and its length (0 = on the ground). */
  air: number;
  airT: number;
  jumpCool: number;
  /** Levels: falling or flying for real (vertical speed vz), off a drop or a jump. */
  fly: boolean;
  vz: number;
  /** Off a drop: the highest it may land (lower than where it left, so it never lands back on the edge it rolled off). */
  lip: number;
  /** Times it has been nudged out of a spinner's or sliding bar's sweep instead of stopping there. */
  clear: number;
  /** Party sabotage Tiny Cup: the cup is small for this ball. */
  small?: boolean;
};

/** How high a ball is above the ground under it (jump ramps and flights): for the picture. */
export function ballLift(h: Hole, b: BallState) {
  if (h.lz) return b.z - heightAt(h, b.x, b.y) + (b.fly ? 0 : rampLift(h, b.x, b.y));
  return b.air > 0 ? airLift(b.airT, b.airT - b.air) : rampLift(h, b.x, b.y);
}

/** The same for a recorded roll at tick k (from its jump events). */
export function rollLift(h: Hole, r: Roll, k: number) {
  if (h.lz && r.pz && r.path) {
    const kk = Math.max(0, Math.min(Math.floor(k), r.ticks));
    return r.pz[kk] - heightAt(h, r.path[kk * 2], r.path[kk * 2 + 1]);
  }
  for (let i = r.events.length - 1; i >= 0; i--) {
    const e = r.events[i];
    if (e.e !== "jump" || e.k > k) continue;
    const T = e.i ?? 0;
    if (k - e.k < T) return airLift(T, k - e.k);
    break;
  }
  const kk = Math.max(0, Math.min(Math.floor(k), r.ticks));
  return r.path ? rampLift(h, r.path[kk * 2], r.path[kk * 2 + 1]) : 0;
}

/** `h`: the hole (needed on a hole with levels, for the height the ball starts at). */
export function launch(sx: number, sy: number, shot: Shot, taken = false, h?: Hole): BallState {
  const [dx, dy] = dirOf(shot.a);
  const sp0 = (VMAX * shot.p) / POW;
  const z = h?.levels ? topAt(h, sx, sy) : 0;
  return { x: sx, y: sy, z: z > -Infinity ? z : 0, vx: dx * sp0, vy: dy * sp0, item: shot.item ?? null, taken, k: 0, still: 0, wasSand: false, tubeCool: 0, lastLip: -99, box: -1, events: [], air: 0, airT: 0, jumpCool: 0, fly: false, vz: 0, lip: Infinity, clear: 0 };
}

/** One tick of a rolling ball at the hole's tick `tick`: "cup", "water" or "stop" when the roll ends there. */
export function stepBall(h: Hole, b: BallState, tick: number): "cup" | "water" | "stop" | null {
  const ghost = b.item === "ghost";
  const sticky = b.item === "sticky";
  const magnet = b.item === "magnet";
  const ck = (h.cupK ?? 1) * (b.small ? 0.55 : 1);
  const capR = magnet ? CUP_R * 1.9 : CUP_R * ck;
  const capV = magnet ? CAPTURE * 1.5 : CAPTURE * (1 + (ck - 1) * 0.6);
  const events = b.events;
  const k = b.k;
  const note = (e: EvKind, s: number, i?: number) => {
    if (events.length < 500) events.push({ k, e, x: b.x, y: b.y, s, i });
  };
  if (b.jumpCool > 0) b.jumpCool--;
  if (h.lz && b.fly) return flyStep(h, b, tick, ghost, note);
  // flying off a jump: straight on with a little drag, over everything, then down
  if (b.air > 0) {
    const f = 1 - DRAG * 0.5 * DT;
    b.vx *= f;
    b.vy *= f;
    b.x += b.vx * DT;
    b.y += b.vy * DT;
    if (--b.air > 0) return null;
    const sp = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
    // landed: off the course or into a chasm, it falls
    if (nearest(h, b.x, b.y).d > -BALL_R * 0.5 || inChasm(h, b.x, b.y)) {
      note("fall", sp);
      return "water";
    }
    for (const c of h.ponds ?? []) if ((b.x - c.x) ** 2 + (b.y - c.y) ** 2 < c.r * c.r) return "water";
    note("land", sp);
    b.vx *= 0.8;
    b.vy *= 0.8;
    collide(h, b, tick + 1, ghost, note);
    return null;
  }
  const seg = h.segs[h.lz ? supportAt(h, b.x, b.y, b.z).i : nearest(h, b.x, b.y).i];
  // speed pads
  for (let pi = 0; pi < h.padsC.length; pi++) {
    const p = h.padsC[pi];
    if ((b.x - p.x) ** 2 + (b.y - p.y) ** 2 < p.r * p.r && reach(h, b, h.lz?.pads[pi])) {
      if (!events.length || events[events.length - 1].e !== "pad") note("pad", 0);
      b.vx += p.ux * PAD_ACC * DT;
      b.vy += p.uy * PAD_ACC * DT;
    }
  }
  // rolling friction
  let sp = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
  const lvz = h.lz ? b.z : undefined;
  const sand = inSand(h, b.x, b.y, lvz);
  const gravel = !sand && inGravel(h, b.x, b.y, lvz);
  if ((sand || gravel) && !b.wasSand) note("sand", sp);
  b.wasSand = sand || gravel;
  if (sp > 0) {
    // on a slope the rolling friction is lighter than the pull, so a ball there always rolls back down
    const sloped = seg.ha !== seg.hb && !sticky;
    const mu = sand ? MU_SAND : gravel ? MU_GRAVEL : (h.ice?.length && inIce(h, b.x, b.y, lvz)) ? MU_ICE : seg.kind === "ice" ? MU_ICE : sloped ? MU * 0.4 : MU;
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
  const cupHere = reach(h, b, h.lz?.cup, 0.25);
  if (cupHere && cd2 < lip * lip && sp < capV && cd2 > 1e-12) {
    const cd = Math.sqrt(cd2);
    b.vx += (cx / cd) * PULL * (magnet ? 2 : 1) * DT;
    b.vy += (cy / cd) * PULL * (magnet ? 2 : 1) * DT;
  }
  b.x += b.vx * DT;
  b.y += b.vy * DT;

  collide(h, b, tick + 1, ghost, note);
  if (h.lz) {
    // off a drop: falling now
    if (b.fly) return null;
    // the height of the ground under the ball (up and down ramps)
    const q = supportAt(h, b.x, b.y, b.z);
    if (q.inside) b.z = segH(h.segs[q.i], q.t);
  }

  // off the lip of a jump, fast enough: take off
  if (b.jumpCool === 0)
    for (let ji = 0; ji < (h.jumps?.length ?? 0); ji++) {
      const j = h.jumps![ji];
      if (!reach(h, b, h.lz?.jumps[ji])) continue;
      const [lu, ln] = local(b.x, b.y, j.x, j.y, j.deg);
      if (Math.abs(ln) > j.hy || lu < j.hx - 0.4 || lu > j.hx + 0.05) continue;
      const [ux, uy] = dirDeg(j.deg);
      const vu = b.vx * ux + b.vy * uy;
      if (vu < JUMP_MIN) continue;
      const T = Math.round(Math.min(1.25, 0.1 * vu + 0.12) * HZ);
      if (h.lz) {
        // levels: a real flight from the lip, landing wherever it comes down (a lower level, or out)
        b.fly = true;
        b.z += JUMP_H;
        b.vz = JUMP_VZ * vu;
        b.jumpCool = 30;
        note("jump", vu, T);
        return null;
      }
      b.air = b.airT = T;
      b.jumpCool = T + 30;
      note("jump", vu, T);
      return null;
    }
  // into a chasm
  if (inChasm(h, b.x, b.y, 0, lvz)) {
    note("fall", sp);
    return "water";
  }

  // into a hollow log, out of the other end
  if (b.tubeCool > 0) b.tubeCool--;
  else
    for (let i = 0; i < h.tubesC.length; i++) {
      const tb = h.tubesC[i];
      if ((b.x - tb.a.x) ** 2 + (b.y - tb.a.y) ** 2 < TUBE_R * TUBE_R && reach(h, b, h.lz?.tubes[i])) {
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
      if ((b.x - q.x) ** 2 + (b.y - q.y) ** 2 < BOX_R * BOX_R && reach(h, b, h.lz?.boxes[i])) {
        b.box = i;
        note("box", 0, i);
        break;
      }
    }
  // water: a pond on the green, or (never meant to happen) off the course
  const ponds = h.ponds ?? [];
  for (let i = 0; i < ponds.length; i++) {
    const c = ponds[i];
    if ((b.x - c.x) ** 2 + (b.y - c.y) ** 2 < c.r * c.r && reach(h, b, h.lz?.ponds[i])) return "water";
  }
  // (with levels the rails and cliffs keep it on; checking every 8th tick is plenty and keeps the bots quick)
  if (h.lz ? (k & 7) === 0 && nearestAt(h, b.x, b.y, b.z).d > 0.25 : nearest(h, b.x, b.y).d > 0.25) return "water";
  // the cup
  sp = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
  const ex = b.x - h.cup.x;
  const ey = b.y - h.cup.y;
  const e2 = ex * ex + ey * ey;
  if (cupHere && e2 < capR * capR) {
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
    const s2 = h.segs[h.lz ? supportAt(h, b.x, b.y, b.z).i : nearest(h, b.x, b.y).i];
    const onSlope = !sticky && s2.ha !== s2.hb;
    if (++b.still >= (onSlope ? 90 : 30)) {
      // never come to rest where a spinner's bar or a sliding bar sweeps (it would pass through a resting
      // ball): roll gently out of its way first
      const out = b.clear < 6 ? sweepOut(h, b) : null;
      if (out) {
        b.clear++;
        b.still = 0;
        b.vx = out[0] * 1.6;
        b.vy = out[1] * 1.6;
        return null;
      }
      b.vx = 0;
      b.vy = 0;
      return "stop";
    }
  } else b.still = 0;
  return null;
}

/** If the ball sits where a spinner's bar or a sliding bar sweeps: the way out of it (unit vector), else null. */
function sweepOut(h: Hole, b: BallState): [number, number] | null {
  const sp = h.spinners ?? [];
  for (let i = 0; i < sp.length; i++) {
    const s = sp[i];
    if (!reach(h, b, h.lz?.spinners[i])) continue;
    const dx = b.x - s.x;
    const dy = b.y - s.y;
    const d = Math.sqrt(dx * dx + dy * dy);
    if (d >= s.len + SPIN_HW + BALL_R + 0.05) continue;
    return d > 1e-6 ? [dx / d, dy / d] : [1, 0];
  }
  const mv = h.movers ?? [];
  for (let i = 0; i < mv.length; i++) {
    const m = mv[i];
    if (!reach(h, b, h.lz?.movers[i])) continue;
    const x0 = Math.min(m.a.x, m.b.x) - m.hx - BALL_R - 0.05;
    const x1 = Math.max(m.a.x, m.b.x) + m.hx + BALL_R + 0.05;
    const y0 = Math.min(m.a.y, m.b.y) - m.hy - BALL_R - 0.05;
    const y1 = Math.max(m.a.y, m.b.y) + m.hy + BALL_R + 0.05;
    if (b.x <= x0 || b.x >= x1 || b.y <= y0 || b.y >= y1) continue;
    // out sideways from the run, toward the nearer side
    const alongX = Math.abs(m.b.x - m.a.x) >= Math.abs(m.b.y - m.a.y);
    if (alongX) return [0, b.y - (y0 + y1) / 2 >= 0 ? 1 : -1];
    return [b.x - (x0 + x1) / 2 >= 0 ? 1 : -1, 0];
  }
  return null;
}

export function roll(h: Hole, sx: number, sy: number, shot: Shot, record = false, taken = false): Roll {
  const b = launch(sx, sy, shot, taken, h);
  const path = record ? new Float32Array(MAX_TICKS * 2 + 2) : null;
  const pz = record && h.lz ? new Float32Array(MAX_TICKS + 1) : null;
  let k = 0;
  const done = (result: Roll["result"]): Roll => ({
    result,
    x: b.x,
    y: b.y,
    ticks: k,
    path: path ? path.slice(0, (k + 1) * 2) : null,
    events: b.events,
    box: b.box,
    pz: pz ? pz.slice(0, k + 1) : null,
  });
  for (k = 0; k < MAX_TICKS; k++) {
    if (path) {
      path[k * 2] = b.x;
      path[k * 2 + 1] = b.y;
      if (pz) pz[k] = b.z + (b.fly ? 0 : rampLift(h, b.x, b.y));
    }
    b.k = k;
    const r = stepBall(h, b, shot.t + k);
    if (r) return done(r);
  }
  return done("stop");
}

type Note = (e: EvKind, s: number, i?: number) => void;

/** Keep the ball inside the rails and bounce it off everything on the hole. */
function collide(h: Hole, b: B & { fly?: boolean; vz?: number; lip?: number }, tick: number, ghost: boolean, note: Note) {
  // rails: the edge of the pieces (their rounded union; with levels, of the pieces at the ball's height)
  for (let pass = 0; pass < 3 && !b.fly; pass++) {
    const n = h.lz ? nearestAt(h, b.x, b.y, b.z) : nearest(h, b.x, b.y);
    const pen = n.d + BALL_R;
    if (pen <= 0) break;
    let nx = b.x - n.cx;
    let ny = b.y - n.cy;
    const l = Math.sqrt(nx * nx + ny * ny) || 1;
    nx /= l;
    ny /= l;
    // an edge with a drop on it: no rail, the ball rolls off and falls
    if (h.drops?.length && b.vx * nx + b.vy * ny > 0 && onDrop(h, b.x - nx * n.d, b.y - ny * n.d)) {
      b.fly = true;
      b.vz = 0;
      b.lip = b.z - 0.3;
      note("drop", Math.sqrt(b.vx * b.vx + b.vy * b.vy));
      break;
    }
    b.x -= nx * pen;
    b.y -= ny * pen;
    const vn = b.vx * nx + b.vy * ny;
    if (vn > 0) {
      if (vn > 0.4) note("rail", vn);
      b.vx -= (1 + E_RAIL) * vn * nx;
      b.vy -= (1 + E_RAIL) * vn * ny;
    }
  }
  if (h.lz) cliffs(h, b, note);
  if (ghost) return;
  // bumper posts
  const posts = h.posts ?? [];
  for (let pi = 0; pi < posts.length; pi++) {
    const p = posts[pi];
    if (!reach(h, b, h.lz?.posts[pi])) continue;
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
  for (let mi = 0; mi < h.millsC.length; mi++) {
    const m = h.millsC[mi];
    if (!reach(h, b, h.lz?.mills[mi], 0.9)) continue;
    const nx = -m.uy;
    const ny = m.ux;
    const off = m.gap / 2 + m.side / 2;
    rect(b, m.x + nx * off, m.y + ny * off, m.ux, m.uy, 0.55, m.side / 2, 0, 0, note);
    rect(b, m.x - nx * off, m.y - ny * off, m.ux, m.uy, 0.55, m.side / 2, 0, 0, note);
    if (millAt(m, tick).block) rect(b, m.x - m.ux * SAIL_OFF, m.y - m.uy * SAIL_OFF, m.ux, m.uy, 0.09, m.gap / 2, 0, 0, note);
  }
  // hollow logs: the way in lies beyond its opening, the way out behind its opening; both are solid
  for (let ti = 0; ti < h.tubesC.length; ti++) {
    const tb = h.tubesC[ti];
    if (!reach(h, b, h.lz?.tubes[ti])) continue;
    rect(b, tb.a.x + tb.vx * (LOG_LEN / 2 + 0.02), tb.a.y + tb.vy * (LOG_LEN / 2 + 0.02), tb.vx, tb.vy, LOG_LEN / 2, LOG_R, 0, 0, note);
    rect(b, tb.b.x - tb.ux * (LOG_LEN / 2 + 0.02), tb.b.y - tb.uy * (LOG_LEN / 2 + 0.02), tb.ux, tb.uy, LOG_LEN / 2, LOG_R, 0, 0, note);
  }
  // blocks
  const blocks = h.blocks ?? [];
  for (let bi = 0; bi < blocks.length; bi++) {
    const bk = blocks[bi];
    if (!reach(h, b, h.lz?.blocks[bi], 0.9)) continue;
    const [ux, uy] = dirDeg(bk.deg ?? 0);
    rect(b, bk.x, bk.y, ux, uy, bk.hx, bk.hy, 0, 0, note);
  }
  // rocks and cacti: solid circles
  const rocks = h.rocks ?? [];
  for (let ri = 0; ri < rocks.length; ri++) {
    const rk = rocks[ri];
    if (!reach(h, b, h.lz?.rocks[ri], 1.2)) continue;
    const dx = b.x - rk.x;
    const dy = b.y - rk.y;
    const r = rk.r + BALL_R;
    const d2 = dx * dx + dy * dy;
    if (d2 < r * r && d2 > 1e-12) {
      const d = Math.sqrt(d2);
      const nx = dx / d;
      const ny = dy / d;
      b.x = rk.x + nx * r;
      b.y = rk.y + ny * r;
      const vn = b.vx * nx + b.vy * ny;
      if (vn < 0) {
        if (vn < -0.4) note("block", -vn);
        b.vx -= (1 + E_BLOCK) * vn * nx;
        b.vy -= (1 + E_BLOCK) * vn * ny;
      }
    }
  }
  // spinners: each arm is a thin bar moving with the turn (speed = turn rate × distance from the pivot)
  const spinners = h.spinners ?? [];
  for (let si = 0; si < spinners.length; si++) {
    const sp = spinners[si];
    if (!reach(h, b, h.lz?.spinners[si])) continue;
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
  const movers = h.movers ?? [];
  for (let mi = 0; mi < movers.length; mi++) {
    const mv = movers[mi];
    if (!reach(h, b, h.lz?.movers[mi], 0.7)) continue;
    const p = moverAt(mv, tick);
    const q = moverAt(mv, tick + 1);
    rect(b, p.x, p.y, 1, 0, mv.hx, mv.hy, (q.x - p.x) * HZ, (q.y - p.y) * HZ, note);
  }
}

/** Levels: is (x, y) on an edge with a drop? */
function onDrop(h: Hole, x: number, y: number) {
  for (const d of h.drops ?? []) {
    const ex = d.b.x - d.a.x;
    const ey = d.b.y - d.a.y;
    const l2 = ex * ex + ey * ey || 1;
    let t = ((x - d.a.x) * ex + (y - d.a.y) * ey) / l2;
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    const px = d.a.x + ex * t - x;
    const py = d.a.y + ey * t - y;
    if (px * px + py * py < DROP_W * DROP_W) return true;
  }
  return false;
}

/** Levels: pieces higher than the ball are cliffs: it bounces off their sides. */
function cliffs(h: Hole, b: B, note: Note) {
  for (const s of h.segs) {
    const q = segDist(s, b.x, b.y);
    // (a stretch's reach past a join isn't a cliff: the next stretch of the same piece is what's there)
    if (q.d >= BALL_R || q.ext || segH(s, q.t) <= b.z + LV_TOL) continue;
    let nx = b.x - q.cx;
    let ny = b.y - q.cy;
    const l = Math.sqrt(nx * nx + ny * ny) || 1;
    nx /= l;
    ny /= l;
    const pen = BALL_R - q.d;
    b.x += nx * pen;
    b.y += ny * pen;
    const vn = b.vx * nx + b.vy * ny;
    if (vn < 0) {
      if (vn < -0.4) note("rail", -vn);
      b.vx -= (1 + E_RAIL) * vn * nx;
      b.vy -= (1 + E_RAIL) * vn * ny;
    }
  }
}

/** Levels: a tick of a ball in the air (off a drop or a jump): gravity, cliffs, things at its height, then landing. */
function flyStep(h: Hole, b: BallState, tick: number, ghost: boolean, note: Note): "water" | null {
  const f = 1 - DRAG * 0.5 * DT;
  b.vx *= f;
  b.vy *= f;
  const z0 = b.z;
  b.vz -= G_FALL * DT;
  b.x += b.vx * DT;
  b.y += b.vy * DT;
  b.z += b.vz * DT;
  collide(h, b, tick + 1, ghost, note);
  if (b.vz <= 0) {
    const s = topAt(h, b.x, b.y, Math.min(z0 - 1e-6, b.lip));
    if (s > -Infinity && b.z <= s) {
      const hit = -b.vz;
      b.z = s;
      b.lip = Infinity;
      // into a chasm or a pond at that height: gone
      const ponds = h.ponds ?? [];
      for (let i = 0; i < ponds.length; i++)
        if ((b.x - ponds[i].x) ** 2 + (b.y - ponds[i].y) ** 2 < ponds[i].r ** 2 && reach(h, b, h.lz?.ponds[i])) return "water";
      if (inChasm(h, b.x, b.y, 0, s)) {
        note("fall", hit);
        return "water";
      }
      if (hit > BOUNCE_MIN) {
        // a bounce: up again, a little slower
        b.vz = hit * E_GROUND;
        b.vx *= 0.9;
        b.vy *= 0.9;
        note("bounce", hit);
      } else {
        b.fly = false;
        b.vz = 0;
        b.vx *= 0.94;
        b.vy *= 0.94;
        note("land", hit);
      }
      return null;
    }
  }
  if (b.z < h.lz!.floor) {
    note("fall", -b.vz);
    return "water";
  }
  return null;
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
