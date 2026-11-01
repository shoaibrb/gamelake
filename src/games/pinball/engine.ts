/**
 * Pinball: the table, its rules and its physics. Pure and deterministic, so the online race
 * (tables/src/plugins/pinball.ts) can replay a player's flipper presses and get the same score.
 *
 * - Fixed timestep (HZ ticks a second). Inputs only change between ticks.
 * - Only + − × ÷ and Math.sqrt / floor / imul in the simulation (all exact in every JS engine);
 *   sine and cosine are our own series, never Math.sin/cos, whose last bits differ between browsers.
 * - Swept collision: every tick the ball's path is tested against every shape for the earliest
 *   touch, so a fast ball can't pass through a wall. The flippers are tested in their own turning
 *   frame in small slices, so a swinging flipper can't jump over the ball either.
 * - Flipper impulse: the flipper is driven (it doesn't slow down when it hits the ball), so the
 *   ball bounces off the flipper's surface speed at the contact point: v' = v − (1 + e)·((v − v_c)·n)·n.
 *
 * Table units: 400 wide, 720 tall, y grows downwards (towards the flippers).
 */

export const TW = 400;
export const TH = 720;
export const HZ = 240;
const DT = 1 / HZ;
/** Ball radius. */
export const R = 9;
const VMAX = 2600;

export type Mode = "easy" | "medium" | "hard";
type Rules = { g: number; balls: number; save: number; kickAlways: boolean };
export const RULES: Record<Mode, Rules> = {
  easy: { g: 860, balls: 5, save: 15, kickAlways: true },
  medium: { g: 1100, balls: 3, save: 8, kickAlways: false },
  hard: { g: 1320, balls: 3, save: 4, kickAlways: false },
};

/* ---------------- deterministic trig ---------------- */

const PI = 3.141592653589793;
const TAU = 2 * PI;
const wrap = (x: number) => x - TAU * Math.floor((x + PI) / TAU);
export function sin(x: number): number {
  x = wrap(x);
  const q = x * x;
  return (
    x *
    (1 -
      (q / 6) *
        (1 -
          (q / 20) *
            (1 -
              (q / 42) *
                (1 -
                  (q / 72) *
                    (1 -
                      (q / 110) *
                        (1 -
                          (q / 156) *
                            (1 -
                              (q / 210) *
                                (1 -
                                  (q / 272) *
                                    (1 - (q / 342) * (1 - q / 420))))))))))
  );
}
export function cos(x: number): number {
  x = wrap(x);
  const q = x * x;
  return (
    1 -
    (q / 2) *
      (1 -
        (q / 12) *
          (1 -
            (q / 30) *
              (1 -
                (q / 56) *
                  (1 -
                    (q / 90) *
                      (1 -
                        (q / 132) *
                          (1 -
                            (q / 182) *
                              (1 -
                                (q / 240) *
                                  (1 - (q / 306) * (1 - q / 380)))))))))
  );
}

/* ---------------- the table ---------------- */

export type SegKind = "wall" | "sling" | "hop" | "drop" | "gate" | "plunger";
export type Seg = {
  ax: number;
  ay: number;
  bx: number;
  by: number;
  /** Unit direction a→b, length, and unit normal (left of a→b). */
  tx: number;
  ty: number;
  len: number;
  nx: number;
  ny: number;
  kind: SegKind;
  /** Index within its kind (which sling / target). */
  i: number;
  e: number;
  /** Only stops a ball coming from the normal side (the one-way gate). */
  oneWay?: boolean;
  /** Ends are rounded (posts, guides); plain walls joined end to end skip their end caps. */
  caps: boolean;
};
export type CircKind = "post" | "bumper";
export type Circ = {
  x: number;
  y: number;
  r: number;
  kind: CircKind;
  i: number;
  e: number;
};

function seg(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  kind: SegKind = "wall",
  i = 0,
  e = 0.42,
  caps = true,
  oneWay = false,
): Seg {
  const dx = bx - ax;
  const dy = by - ay;
  const len = Math.sqrt(dx * dx + dy * dy);
  const tx = dx / len;
  const ty = dy / len;
  return {
    ax,
    ay,
    bx,
    by,
    tx,
    ty,
    len,
    nx: -ty,
    ny: tx,
    kind,
    i,
    e,
    caps,
    oneWay,
  };
}

/** A chain of wall segments through the given points. */
function chain(pts: number[][], e = 0.42): Seg[] {
  const out: Seg[] = [];
  for (let k = 0; k + 1 < pts.length; k++)
    out.push(
      seg(
        pts[k][0],
        pts[k][1],
        pts[k + 1][0],
        pts[k + 1][1],
        "wall",
        0,
        e,
        true,
      ),
    );
  return out;
}

/** Playfield centre line (the table is mirrored around it, apart from the shooter lane). */
export const CX = 184;
const mx = (x: number) => 2 * CX - x;

/** The top arch: a half circle from the left wall to the right wall. */
export const ARCH = { x: 200, y: 190, r: 188 };
export const ARCH_PTS: number[][] = (() => {
  const pts: number[][] = [];
  const n = 28;
  for (let k = 0; k <= n; k++) {
    const a = PI + (PI * k) / n;
    pts.push([ARCH.x + ARCH.r * cos(a), ARCH.y + ARCH.r * sin(a)]);
  }
  return pts;
})();

/** Shooter lane: between the playfield's right wall and the cabinet wall. */
export const LANE = { x0: 356, x1: 388, top: 238, ball: 372, rest: 704 };

export const FLIP = {
  L: 58,
  r1: 11,
  r2: 6,
  rest: 0.52,
  up: -0.44,
  wUp: 26,
  wDown: 15,
  e: 0.38,
};
export const PIVOTS = [
  { x: 112, y: 632 },
  { x: mx(112), y: 632 },
];

/** Lotus bumpers. */
export const BUMPERS = [
  { x: 146, y: 172, r: 21 },
  { x: 222, y: 172, r: 21 },
  { x: 184, y: 236, r: 21 },
];
/** Top lily lanes: the rollover centres, and the posts between them. */
export const LANES = [144, 184, 224];
export const LANE_Y = 84;
const LANE_POSTS = [124, 164, 204, 244];
/** Lily pad drop targets: centre x, one row. */
export const DROPS = [136, 168, 200, 232];
export const DROP_Y = 344;
export const DROP_W = 28;
/** H-O-P stand-up targets on the left orbit guide. */
export const HOPS = [300, 336, 372];
export const HOP_X = 55;
/** Hop's hollow log: a saucer that holds the ball, then kicks it out. */
export const SAUCER = { x: 290, y: 292, r: 11 };
/** Slingshots (left; the right one is mirrored): the kicking face runs a → c. */
export const SLING = { a: [72, 482], b: [72, 548], c: [102, 576] };
/** Inlane / outlane separator (left side). */
export const SEPARATOR = [
  [44, 490],
  [44, 558.5],
  [119.2, 623.7],
];
export const ORBIT_GUIDE = { x: 50, top: 210, bottom: 420 };
export const KICK = { x: 27, y: 622, r: 15 };

const statics: Seg[] = [];
const circles: Circ[] = [];
(() => {
  const arch = chain(ARCH_PTS, 0.35);
  // the arch's segments join end to end, no caps needed
  for (const s of arch) s.caps = false;
  statics.push(...arch);
  // side walls
  statics.push(seg(12, ARCH.y, 12, 760, "wall", 0, 0.4, false));
  statics.push(seg(LANE.x1, ARCH.y, LANE.x1, 760, "wall", 0, 0.4, false));
  // shooter lane's inner wall (the playfield's right wall), the plunger tip, the one-way gate at the top
  statics.push(seg(LANE.x0, LANE.top, LANE.x0, 760, "wall", 0, 0.4, true));
  statics.push(
    seg(LANE.x0, LANE.rest, LANE.x1, LANE.rest, "plunger", 0, 0.15, false),
  );
  // gate: from the lane's top post up to the cabinet wall; normal faces up-left, so it only stops a ball coming down
  statics.push(
    seg(LANE.x1, 214, LANE.x0, LANE.top, "gate", 0, 0.3, false, true),
  );
  for (const side of [0, 1]) {
    const X = (x: number) => (side ? mx(x) : x);
    const flip = <T extends number[][]>(pts: T) =>
      side ? pts.map(([x, y]) => [mx(x), y]).reverse() : pts;
    // orbit guide
    statics.push(
      seg(
        X(ORBIT_GUIDE.x),
        ORBIT_GUIDE.top + (side ? 26 : 0),
        X(ORBIT_GUIDE.x),
        ORBIT_GUIDE.bottom,
        "wall",
        0,
        0.45,
        true,
      ),
    );
    // deflector at the foot of the orbit
    statics.push(seg(X(12), 430, X(30), 460, "wall", 0, 0.45, true));
    // inlane / outlane separator; its slope meets the flipper pivot at a tangent, so the ball rolls on smoothly
    statics.push(...chain(flip(SEPARATOR), 0.35));
    // slingshot: two plain sides and the kicking face
    const [a, b, c] = [SLING.a, SLING.b, SLING.c];
    statics.push(seg(X(a[0]), a[1], X(b[0]), b[1], "wall", side, 0.4, true));
    statics.push(seg(X(b[0]), b[1], X(c[0]), c[1], "wall", side, 0.4, true));
    statics.push(seg(X(a[0]), a[1], X(c[0]), c[1], "sling", side, 0.5, true));
  }
  // top lane posts
  for (const x of LANE_POSTS)
    statics.push(seg(x, 60, x, 100, "wall", 0, 0.5, true));
  // H-O-P targets
  HOPS.forEach((y, i) =>
    statics.push(seg(HOP_X, y - 12, HOP_X, y + 12, "hop", i, 0.35, true)),
  );
  // lily pad drop targets
  // one-way: they face the flippers; a ball coming over the top rolls across them instead of resting on a shelf
  DROPS.forEach((x, i) =>
    statics.push(
      seg(
        x - DROP_W / 2,
        DROP_Y,
        x + DROP_W / 2,
        DROP_Y,
        "drop",
        i,
        0.35,
        false,
        true,
      ),
    ),
  );
  BUMPERS.forEach((b, i) => circles.push({ ...b, kind: "bumper", i, e: 0.6 }));
  // a rubber post above each slingshot
  circles.push({ x: 44, y: 490, r: 5, kind: "post", i: 0, e: 0.6 });
  circles.push({ x: mx(44), y: 490, r: 5, kind: "post", i: 1, e: 0.6 });
})();
export const TABLE = { statics, circles };

/* ---------------- state ---------------- */

export type Ball = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Ticks left in the saucer (0 = free). */
  held: number;
  /** Ticks during which the saucer won't catch this ball again. */
  noCap: number;
  /** Tick at which this ball launches itself from the shooter lane (−1: waits for the player). */
  auto: number;
  /** Ticks the ball has hardly moved (unsticks a ball that comes to rest somewhere odd). */
  still: number;
  /** Which sensors the ball is over (bitmask), for edge detection. */
  over: number;
};

export type Ev = { k: string; x: number; y: number; v?: number; i?: number };

export type Game = {
  mode: Mode;
  seed: number;
  rs: number;
  tick: number;
  score: number;
  /** Balls still to play, including the one in play. */
  left: number;
  ballNo: number;
  balls: Ball[];
  /** Flipper angles at the start (a) and end (b) of the last tick. */
  fa: [number, number];
  fb: [number, number];
  bits: number;
  mult: number;
  bonus: number;
  lanes: [boolean, boolean, boolean];
  skill: number;
  skillUntil: number;
  /** Ball save: armed for the next launch (ticks), or running until a tick. */
  saveArm: number;
  saveUntil: number;
  hop: [boolean, boolean, boolean];
  drops: [boolean, boolean, boolean, boolean];
  dropReset: number;
  mbLit: boolean;
  multiball: boolean;
  /** Multiball: the saucer pays the jackpot (relit by an orbit shot). */
  jackpotLit: boolean;
  kick: [boolean, boolean];
  kickRelight: [number, number];
  combo: number;
  comboUntil: number;
  /** Cooldowns for switches that could otherwise fire every tick while touched. */
  cool: number[];
  /** Count of jackpots, multiballs, best combo: for the end card. */
  jackpots: number;
  multiballs: number;
  bestCombo: number;
  over: boolean;
  /** Multiball: tick at which the second extra ball is put in the shooter lane (0 = none). */
  pendingMb: number;
  /** Effects for the screen; the caller empties it. Never read by the simulation. */
  ev: Ev[];
};

const SENS_LANE = [0, 1, 2];
const SENS_ORBIT_L = 3;
const SENS_ORBIT_R = 4;
const SENS_KICK_L = 5;
const SENS_KICK_R = 6;
type Sensor = { x: number; y: number; r: number };
const SENSORS: Sensor[] = [
  ...LANES.map((x) => ({ x, y: LANE_Y, r: 11 })),
  { x: 31, y: 330, r: 14 },
  { x: mx(31), y: 340, r: 14 },
  { x: KICK.x, y: KICK.y, r: KICK.r },
  { x: mx(KICK.x), y: KICK.y, r: KICK.r },
];

/** Cooldown slots: bumpers 0–2, slings 3–4, hop targets 5–7. */
const CD_BUMP = 0;
const CD_SLING = 3;
const CD_HOP = 5;

function rnd(g: Game): number {
  g.rs = (g.rs + 0x6d2b79f5) | 0;
  let t = g.rs;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

const laneBall = (auto = -1): Ball => ({
  x: LANE.ball,
  y: LANE.rest - R,
  vx: 0,
  vy: 0,
  held: 0,
  noCap: 0,
  auto,
  still: 0,
  over: 0,
});

export function newGame(mode: Mode, seed: number): Game {
  const g: Game = {
    mode,
    seed: seed >>> 0,
    rs: seed | 0,
    tick: 0,
    score: 0,
    left: RULES[mode].balls,
    ballNo: 1,
    balls: [laneBall()],
    fa: [FLIP.rest, PI - FLIP.rest],
    fb: [FLIP.rest, PI - FLIP.rest],
    bits: 0,
    mult: 1,
    bonus: 0,
    lanes: [false, false, false],
    skill: 0,
    skillUntil: 0,
    saveArm: RULES[mode].save * HZ,
    saveUntil: 0,
    hop: [false, false, false],
    drops: [false, false, false, false],
    dropReset: 0,
    mbLit: false,
    multiball: false,
    jackpotLit: false,
    kick: [RULES[mode].kickAlways, RULES[mode].kickAlways],
    kickRelight: [0, 0],
    combo: 0,
    comboUntil: 0,
    cool: [0, 0, 0, 0, 0, 0, 0, 0],
    jackpots: 0,
    multiballs: 0,
    bestCombo: 0,
    over: false,
    pendingMb: 0,
    ev: [],
  };
  g.skill = Math.floor(rnd(g) * 3);
  return g;
}

/** A ball sits on the plunger, waiting for the player. */
export const canLaunch = (g: Game) =>
  !g.over &&
  g.balls.some((b) => b.auto < 0 && inLane(b) && Math.abs(b.vy) < 60);
const inLane = (b: Ball) => b.x > LANE.x0 && b.y > 560;
export const ballSaveOn = (g: Game) => g.saveUntil > g.tick;

/** Speed off the plunger for a pull of 0–1. */
export const launchSpeed = (p: number) =>
  650 + 1500 * Math.max(0, Math.min(1, p));

/* ---------------- collision tests ---------------- */

type Hit = {
  t: number;
  nx: number;
  ny: number;
  s?: Seg;
  c?: Circ;
  f?: number;
  slice?: number;
};

/** Moving point p + d·t (t in [0,1]) against a circle of radius rad: earliest touch while approaching. */
function sweepCirc(
  px: number,
  py: number,
  dx: number,
  dy: number,
  cx: number,
  cy: number,
  rad: number,
): Hit | null {
  const fx = px - cx;
  const fy = py - cy;
  const b = fx * dx + fy * dy;
  if (b >= 0) return null; // moving away (or still)
  const cc = fx * fx + fy * fy - rad * rad;
  if (cc < 0) {
    const l = Math.sqrt(fx * fx + fy * fy) || 1;
    return { t: 0, nx: fx / l, ny: fy / l };
  }
  const a = dx * dx + dy * dy;
  const disc = b * b - a * cc;
  if (disc < 0) return null;
  const t = (-b - Math.sqrt(disc)) / a;
  if (t > 1) return null;
  const hx = px + dx * t - cx;
  const hy = py + dy * t - cy;
  return { t, nx: hx / rad, ny: hy / rad };
}

/** Moving point against a segment thickened by rad (a capsule, or a slab when the ends aren't capped). */
function sweepSeg(
  px: number,
  py: number,
  dx: number,
  dy: number,
  s: Seg,
  rad: number,
): Hit | null {
  let nx = s.nx;
  let ny = s.ny;
  let d0 = (px - s.ax) * nx + (py - s.ay) * ny;
  if (d0 < 0) {
    if (s.oneWay) return null;
    nx = -nx;
    ny = -ny;
    d0 = -d0;
  }
  let best: Hit | null = null;
  const dn = dx * nx + dy * ny;
  if (dn < 0) {
    const t = d0 < rad ? 0 : (rad - d0) / dn;
    if (t <= 1) {
      const u = (px + dx * t - s.ax) * s.tx + (py + dy * t - s.ay) * s.ty;
      if (u >= 0 && u <= s.len) best = { t, nx, ny };
    }
  }
  if (s.caps && !s.oneWay) {
    for (const [ex, ey] of [
      [s.ax, s.ay],
      [s.bx, s.by],
    ]) {
      const h = sweepCirc(px, py, dx, dy, ex, ey, rad);
      if (h && (!best || h.t < best.t)) best = h;
    }
  }
  return best;
}

/* the flipper in its own frame: pivot at 0,0, tip at L,0 */
const FSIN = (FLIP.r1 - FLIP.r2) / FLIP.L;
const FCOS = Math.sqrt(1 - FSIN * FSIN);
const FSIDES = [-1, 1].map((sg) => {
  const nx = FSIN;
  const ny = sg * FCOS;
  return seg(
    FLIP.r1 * nx,
    FLIP.r1 * ny,
    FLIP.L + FLIP.r2 * nx,
    FLIP.r2 * ny,
    "wall",
    0,
    FLIP.e,
    false,
  );
});

function sweepFlipLocal(
  qx: number,
  qy: number,
  dx: number,
  dy: number,
): Hit | null {
  let best = sweepCirc(qx, qy, dx, dy, 0, 0, FLIP.r1 + R);
  const tip = sweepCirc(qx, qy, dx, dy, FLIP.L, 0, FLIP.r2 + R);
  if (tip && (!best || tip.t < best.t)) best = tip;
  for (const s of FSIDES) {
    const h = sweepSeg(qx, qy, dx, dy, s, R);
    if (h && (!best || h.t < best.t)) best = h;
  }
  return best;
}

/** Angle of flipper f at fraction s of the current tick. */
const angAt = (g: Game, f: number, s: number) =>
  g.fa[f] + (g.fb[f] - g.fa[f]) * s;

/**
 * Ball path p + d·u (u in [0,1], covering tick fractions s0 … s0 + span) against flipper f,
 * which turns from angAt(s0) to angAt(s0 + span). Tested in the flipper's frame in slices
 * small enough that neither the ball nor the flipper moves more than half a ball radius per slice.
 */
function sweepFlipper(
  g: Game,
  f: number,
  px: number,
  py: number,
  dx: number,
  dy: number,
  s0: number,
  span: number,
): Hit | null {
  const pv = PIVOTS[f];
  // quick reject: the path stays out of the flipper's reach
  const reach = FLIP.L + FLIP.r1 + R + 2;
  const ex = px - pv.x;
  const ey = py - pv.y;
  const dd = dx * dx + dy * dy;
  let u = dd > 0 ? -(ex * dx + ey * dy) / dd : 0;
  u = u < 0 ? 0 : u > 1 ? 1 : u;
  const cx = ex + dx * u;
  const cy = ey + dy * u;
  if (cx * cx + cy * cy > reach * reach) return null;
  const dth = (g.fb[f] - g.fa[f]) * span;
  const move = Math.sqrt(dd) + Math.abs(dth) * FLIP.L;
  let k = Math.ceil(move / (R * 0.5));
  k = k < 1 ? 1 : k > 16 ? 16 : k;
  let lx = 0;
  let ly = 0;
  for (let j = 0; j <= k; j++) {
    const uj = j / k;
    const th = angAt(g, f, s0 + span * uj);
    const c = cos(th);
    const sn = sin(th);
    const rx = px + dx * uj - pv.x;
    const ry = py + dy * uj - pv.y;
    const qx = rx * c + ry * sn;
    const qy = -rx * sn + ry * c;
    if (j > 0) {
      const h = sweepFlipLocal(lx, ly, qx - lx, qy - ly);
      if (h) {
        const uh = (j - 1 + h.t) / k;
        const ta = angAt(g, f, s0 + span * uh);
        const ca = cos(ta);
        const sa = sin(ta);
        return {
          t: uh,
          nx: h.nx * ca - h.ny * sa,
          ny: h.nx * sa + h.ny * ca,
          f,
        };
      }
    }
    lx = qx;
    ly = qy;
  }
  return null;
}

/** Signed gap between the ball's edge and flipper f at its end-of-tick angle, with the outward normal. */
function flipperGap(g: Game, f: number, x: number, y: number) {
  const pv = PIVOTS[f];
  const th = g.fb[f];
  const c = cos(th);
  const sn = sin(th);
  const rx = x - pv.x;
  const ry = y - pv.y;
  const qx = rx * c + ry * sn;
  const qy = -rx * sn + ry * c;
  let u = qx / FLIP.L;
  u = u < 0 ? 0 : u > 1 ? 1 : u;
  const ox = qx - u * FLIP.L;
  const oy = qy;
  const l = Math.sqrt(ox * ox + oy * oy) || 1e-9;
  const gap = l - (FLIP.r1 + (FLIP.r2 - FLIP.r1) * u) - R;
  const lnx = ox / l;
  const lny = oy / l;
  return { gap, nx: lnx * c - lny * sn, ny: lnx * sn + lny * c };
}

/* ---------------- scoring ---------------- */

function award(g: Game, pts: number, x: number, y: number, k = "pts") {
  const v = pts * g.mult;
  g.score += v;
  g.ev.push({ k, x, y, v });
}

function relightJackpot(g: Game) {
  if (!g.multiball || g.jackpotLit) return;
  g.jackpotLit = true;
  g.ev.push({ k: "jpLit", x: SAUCER.x, y: SAUCER.y });
}

function major(g: Game, x: number, y: number) {
  g.combo = g.tick < g.comboUntil ? g.combo + 1 : 1;
  g.comboUntil = g.tick + 4 * HZ;
  if (g.combo >= 2) {
    award(g, 500 * g.combo, x, y, "combo");
    g.ev[g.ev.length - 1].i = g.combo;
    if (g.combo > g.bestCombo) g.bestCombo = g.combo;
  }
}

function hitSwitch(g: Game, h: Hit, b: Ball, impact: number) {
  const s = h.s;
  const c = h.c;
  if (c && c.kind === "bumper") {
    if (g.cool[CD_BUMP + c.i] > 0) return;
    g.cool[CD_BUMP + c.i] = 8;
    award(g, 100, c.x, c.y, "bump");
    g.ev[g.ev.length - 1].i = c.i;
    g.bonus += 20;
  } else if (s && s.kind === "sling") {
    if (g.cool[CD_SLING + s.i] > 0 || impact < 30) return;
    g.cool[CD_SLING + s.i] = 10;
    award(g, 30, b.x, b.y, "sling");
    g.ev[g.ev.length - 1].i = s.i;
  } else if (s && s.kind === "hop") {
    if (g.cool[CD_HOP + s.i] > 0 || impact < 60 || h.nx < 0.5) return;
    g.cool[CD_HOP + s.i] = 30;
    const fresh = !g.hop[s.i];
    g.hop[s.i] = true;
    award(g, fresh ? 500 : 100, b.x, b.y, "hop");
    g.ev[g.ev.length - 1].i = s.i;
    g.bonus += 100;
    if (fresh && g.hop.every(Boolean)) {
      g.hop = [false, false, false];
      award(g, 1500, b.x, b.y, "hopAll");
      if (!g.multiball) {
        g.mbLit = true;
        g.ev.push({ k: "mbLit", x: SAUCER.x, y: SAUCER.y });
      }
      major(g, b.x, b.y);
    }
  } else if (s && s.kind === "drop") {
    if (g.drops[s.i] || impact < 40 || h.ny < 0.3) return;
    g.drops[s.i] = true;
    award(g, 400, DROPS[s.i], DROP_Y, "drop");
    g.ev[g.ev.length - 1].i = s.i;
    g.bonus += 100;
    if (g.drops.every(Boolean)) {
      award(g, 2000, CX, DROP_Y, "drops");
      g.dropReset = g.tick + Math.round(1.5 * HZ);
      // the whole bank lights both kickbacks
      if (!g.kick[0] || !g.kick[1])
        g.ev.push({ k: "kickLit", x: CX, y: DROP_Y });
      g.kick = [true, true];
      major(g, CX, DROP_Y);
    }
  }
}

/** Kicks that add speed: bumpers and slingshots push the ball off at a set speed. */
function kickOff(h: Hit, b: Ball, impact: number) {
  if (h.c && h.c.kind === "bumper") {
    const vn = b.vx * h.nx + b.vy * h.ny;
    const want = 820;
    if (vn < want) {
      b.vx += h.nx * (want - vn);
      b.vy += h.ny * (want - vn);
    }
  } else if (h.s && h.s.kind === "sling" && impact >= 30) {
    const vn = b.vx * h.nx + b.vy * h.ny;
    const want = 760;
    if (vn < want) {
      b.vx += h.nx * (want - vn);
      b.vy += h.ny * (want - vn);
    }
  }
}

const activeSeg = (g: Game, s: Seg) => s.kind !== "drop" || !g.drops[s.i];

/* ---------------- one tick ---------------- */

/**
 * Advance one tick. `bits`: 1 = left flipper held, 2 = right flipper held.
 * `launch`: plunger released this tick with a pull of 1–20 (0 = no launch).
 */
export function step(g: Game, bits: number, launch = 0) {
  if (g.over) return;
  const rules = RULES[g.mode];
  g.tick++;
  for (let i = 0; i < g.cool.length; i++) if (g.cool[i] > 0) g.cool[i]--;

  // lane change: a flipper press moves the lit lanes
  const pressed = bits & ~g.bits;
  if (pressed & 1) g.lanes = [g.lanes[1], g.lanes[2], g.lanes[0]];
  if (pressed & 2) g.lanes = [g.lanes[2], g.lanes[0], g.lanes[1]];
  if (pressed) g.ev.push({ k: "flip", x: 0, y: 0, i: pressed });
  g.bits = bits;

  // flippers
  for (let f = 0; f < 2; f++) {
    const held = (bits >> f) & 1;
    const restA = f ? PI - FLIP.rest : FLIP.rest;
    const upA = f ? PI - FLIP.up : FLIP.up;
    const dir = f ? 1 : -1; // direction of travel towards "up"
    const a = g.fb[f];
    let b = a + (held ? dir * FLIP.wUp : -dir * FLIP.wDown) * DT;
    if (f === 0) b = b < upA ? upA : b > restA ? restA : b;
    else b = b > upA ? upA : b < restA ? restA : b;
    g.fa[f] = a;
    g.fb[f] = b;
  }

  // the plunger
  if (launch > 0) {
    const b = g.balls.find(
      (x) => x.auto < 0 && inLane(x) && Math.abs(x.vy) < 60,
    );
    if (b) launchBall(g, b, launch / 20);
  }
  for (const b of g.balls)
    if (b.auto >= 0 && g.tick >= b.auto && inLane(b))
      launchBall(g, b, 0.62 + rnd(g) * 0.2);
  if (g.pendingMb && g.tick >= g.pendingMb && !g.balls.some(inLane)) {
    g.pendingMb = 0;
    g.balls.push(laneBall(g.tick + Math.round(0.3 * HZ)));
  }

  // drop targets come back up a moment after the bank was cleared
  if (g.dropReset && g.tick >= g.dropReset) {
    g.dropReset = 0;
    g.drops = [false, false, false, false];
    g.ev.push({ k: "dropsUp", x: CX, y: DROP_Y });
  }
  for (let k = 0; k < 2; k++)
    if (
      rules.kickAlways &&
      !g.kick[k] &&
      g.kickRelight[k] &&
      g.tick >= g.kickRelight[k]
    ) {
      g.kick[k] = true;
      g.kickRelight[k] = 0;
    }

  for (const b of g.balls) moveBall(g, b, rules.g);

  // balls knock each other
  for (let i = 0; i < g.balls.length; i++)
    for (let j = i + 1; j < g.balls.length; j++) {
      const p = g.balls[i];
      const q = g.balls[j];
      if (p.held || q.held) continue;
      const dx = q.x - p.x;
      const dy = q.y - p.y;
      const d2 = dx * dx + dy * dy;
      if (d2 >= 4 * R * R || d2 === 0) continue;
      const d = Math.sqrt(d2);
      const nx = dx / d;
      const ny = dy / d;
      const push = (2 * R - d) / 2;
      p.x -= nx * push;
      p.y -= ny * push;
      q.x += nx * push;
      q.y += ny * push;
      const rel = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
      if (rel < 0) {
        const j2 = (-(1 + 0.9) * rel) / 2;
        p.vx -= j2 * nx;
        p.vy -= j2 * ny;
        q.vx += j2 * nx;
        q.vy += j2 * ny;
      }
    }

  // drains
  for (let i = g.balls.length - 1; i >= 0; i--) {
    const b = g.balls[i];
    if (b.y < TH + 20) continue;
    g.balls.splice(i, 1);
    if (ballSaveOn(g)) {
      g.balls.push(laneBall(g.tick + Math.round(0.6 * HZ)));
      g.ev.push({ k: "saved", x: b.x, y: TH });
      continue;
    }
    g.ev.push({ k: "drain", x: b.x, y: TH, i: g.balls.length });
  }
  if (g.multiball && g.balls.length <= 1) {
    g.multiball = false;
    g.ev.push({ k: "mbEnd", x: CX, y: 300 });
  }
  if (g.balls.length === 0) endOfBall(g);
}

function launchBall(g: Game, b: Ball, p: number) {
  b.vy = -launchSpeed(p);
  b.auto = -1;
  g.ev.push({ k: "launch", x: b.x, y: b.y, v: p });
  if (g.saveArm > 0) {
    g.saveUntil = g.tick + g.saveArm;
    g.saveArm = 0;
    g.skillUntil = g.tick + 4 * HZ;
  }
}

function endOfBall(g: Game) {
  const bonus = g.bonus * g.mult;
  g.score += bonus;
  g.ev.push({ k: "bonus", x: CX, y: 400, v: bonus, i: g.mult });
  g.left--;
  g.mult = 1;
  g.bonus = 0;
  g.lanes = [false, false, false];
  g.combo = 0;
  g.mbLit = false;
  g.pendingMb = 0;
  if (!RULES[g.mode].kickAlways) g.kick = [false, false];
  if (g.left <= 0) {
    g.over = true;
    g.ev.push({ k: "over", x: CX, y: 400 });
    return;
  }
  g.ballNo++;
  g.balls.push(laneBall());
  g.saveArm = RULES[g.mode].save * HZ;
  g.skill = Math.floor(rnd(g) * 3);
  g.ev.push({ k: "newBall", x: LANE.ball, y: LANE.rest, i: g.ballNo });
}

function moveBall(g: Game, b: Ball, grav: number) {
  if (b.held > 0) {
    b.held--;
    if (b.held === 0) {
      b.vx = -300 - rnd(g) * 120;
      b.vy = 560;
      b.noCap = Math.round(0.4 * HZ);
      g.ev.push({ k: "kickOut", x: b.x, y: b.y });
    }
    return;
  }
  if (b.noCap > 0) b.noCap--;
  b.vy += grav * DT;
  const sp2 = b.vx * b.vx + b.vy * b.vy;
  if (sp2 > VMAX * VMAX) {
    const k = VMAX / Math.sqrt(sp2);
    b.vx *= k;
    b.vy *= k;
  }

  let rem = 1;
  for (let iter = 0; iter < 6 && rem > 1e-6; iter++) {
    const dx = b.vx * DT * rem;
    const dy = b.vy * DT * rem;
    const s0 = 1 - rem;
    let best: Hit | null = null;
    for (const s of statics) {
      if (!activeSeg(g, s)) continue;
      const h = sweepSeg(b.x, b.y, dx, dy, s, R);
      if (h && (!best || h.t < best.t)) {
        h.s = s;
        best = h;
      }
    }
    for (const c of circles) {
      const h = sweepCirc(b.x, b.y, dx, dy, c.x, c.y, c.r + R);
      if (h && (!best || h.t < best.t)) {
        h.c = c;
        best = h;
      }
    }
    for (let f = 0; f < 2; f++) {
      const h = sweepFlipper(g, f, b.x, b.y, dx, dy, s0, rem);
      if (h && (!best || h.t < best.t)) best = h;
    }
    if (!best) {
      b.x += dx;
      b.y += dy;
      break;
    }
    const t = best.t;
    b.x += dx * t;
    b.y += dy * t;
    // velocity of the surface at the contact point (only flippers move)
    let svx = 0;
    let svy = 0;
    let e = 0.4;
    if (best.f !== undefined) {
      const f = best.f;
      const w = (g.fb[f] - g.fa[f]) / DT;
      const pv = PIVOTS[f];
      const rx = b.x - best.nx * R - pv.x;
      const ry = b.y - best.ny * R - pv.y;
      svx = -w * ry;
      svy = w * rx;
      e = FLIP.e;
    } else if (best.s) e = best.s.e;
    else if (best.c) e = best.c.e;
    const rvx = b.vx - svx;
    const rvy = b.vy - svy;
    const vn = rvx * best.nx + rvy * best.ny;
    if (vn < 0) {
      const impact = -vn;
      // gentle touches don't bounce, so a ball can roll and come to rest
      const ee = impact < 45 ? 0 : e;
      b.vx -= (1 + ee) * vn * best.nx;
      b.vy -= (1 + ee) * vn * best.ny;
      // a little rolling friction along the surface
      const tvx = rvx - vn * best.nx;
      const tvy = rvy - vn * best.ny;
      const fr = best.f !== undefined ? 0.004 : 0.012;
      b.vx -= tvx * fr;
      b.vy -= tvy * fr;
      if (best.f === undefined) {
        hitSwitch(g, best, b, impact);
        kickOff(best, b, impact);
        if (best.c?.kind === "post" || best.s?.kind === "wall")
          if (impact > 500) g.ev.push({ k: "thud", x: b.x, y: b.y, v: impact });
      } else if (impact > 300 && Math.abs(g.fb[best.f] - g.fa[best.f]) > 0)
        g.ev.push({ k: "whack", x: b.x, y: b.y, v: impact, i: best.f });
    }
    // nudge off the surface so the next sweep starts clear of it
    b.x += best.nx * 0.01;
    b.y += best.ny * 0.01;
    rem *= 1 - t;
    if (t === 0) rem *= 0.999;
  }

  // rounding and resting contacts: push the ball back out of anything it overlaps
  for (const s of statics) {
    if (s.oneWay || !activeSeg(g, s)) continue;
    let u = (b.x - s.ax) * s.tx + (b.y - s.ay) * s.ty;
    if (!s.caps && (u < 0 || u > s.len)) continue;
    u = u < 0 ? 0 : u > s.len ? s.len : u;
    const ox = b.x - (s.ax + s.tx * u);
    const oy = b.y - (s.ay + s.ty * u);
    const d2 = ox * ox + oy * oy;
    if (d2 >= R * R || d2 === 0) continue;
    const d = Math.sqrt(d2);
    const nx = ox / d;
    const ny = oy / d;
    b.x += nx * (R - d);
    b.y += ny * (R - d);
    const vn = b.vx * nx + b.vy * ny;
    if (vn < 0) {
      b.vx -= vn * nx;
      b.vy -= vn * ny;
    }
  }
  for (const c of circles) {
    const ox = b.x - c.x;
    const oy = b.y - c.y;
    const d2 = ox * ox + oy * oy;
    const rr = c.r + R;
    if (d2 >= rr * rr || d2 === 0) continue;
    const d = Math.sqrt(d2);
    b.x += (ox / d) * (rr - d);
    b.y += (oy / d) * (rr - d);
  }

  // keep clear of the flippers at their new angle (resting on a flipper as it swings, rounding)
  for (let f = 0; f < 2; f++) {
    const fg = flipperGap(g, f, b.x, b.y);
    if (fg.gap < -0.01) {
      b.x -= fg.nx * fg.gap;
      b.y -= fg.ny * fg.gap;
      const w = (g.fb[f] - g.fa[f]) / DT;
      const pv = PIVOTS[f];
      const svx = -w * (b.y - pv.y);
      const svy = w * (b.x - pv.x);
      const vn = (b.vx - svx) * fg.nx + (b.vy - svy) * fg.ny;
      if (vn < 0) {
        b.vx -= vn * fg.nx;
        b.vy -= vn * fg.ny;
      }
    }
  }

  // sensors
  let now = 0;
  for (let k = 0; k < SENSORS.length; k++) {
    const sn = SENSORS[k];
    const dx = b.x - sn.x;
    const dy = b.y - sn.y;
    if (dx * dx + dy * dy < sn.r * sn.r) now |= 1 << k;
  }
  const entered = now & ~b.over;
  b.over = now;
  if (entered) sensorHits(g, b, entered);

  // the saucer
  if (!b.noCap) {
    const dx = b.x - SAUCER.x;
    const dy = b.y - SAUCER.y;
    if (
      dx * dx + dy * dy < SAUCER.r * SAUCER.r &&
      b.vx * b.vx + b.vy * b.vy < 1100 * 1100
    )
      saucer(g, b);
  }

  // unstick a ball that has come to rest away from the flippers and the plunger
  if (
    b.held === 0 &&
    b.vx * b.vx + b.vy * b.vy < 15 * 15 &&
    b.y < 570 &&
    !inLane(b)
  ) {
    b.still++;
    if (b.still > 3 * HZ) {
      b.still = 0;
      b.vy = -380;
      b.vx = rnd(g) < 0.5 ? -220 : 220;
      g.ev.push({ k: "nudge", x: b.x, y: b.y });
    }
  } else b.still = 0;
}

function saucer(g: Game, b: Ball) {
  b.held = Math.round((g.mbLit && !g.multiball ? 2 : 1) * HZ);
  b.x = SAUCER.x;
  b.y = SAUCER.y;
  b.vx = 0;
  b.vy = 0;
  if (g.multiball && g.jackpotLit) {
    g.jackpots++;
    g.jackpotLit = false;
    award(g, 5000, SAUCER.x, SAUCER.y, "jackpot");
  } else if (g.multiball) award(g, 750, SAUCER.x, SAUCER.y, "saucer");
  else if (g.mbLit) {
    g.mbLit = false;
    g.multiball = true;
    g.multiballs++;
    g.jackpotLit = true;
    award(g, 2500, SAUCER.x, SAUCER.y, "multiball");
    g.saveUntil = Math.max(g.saveUntil, g.tick + 12 * HZ);
    g.balls.push(laneBall(g.tick + Math.round(0.5 * HZ)));
    // the second extra ball waits until the first has left the lane
    g.pendingMb = g.tick + Math.round(1.6 * HZ);
  } else award(g, 750, SAUCER.x, SAUCER.y, "saucer");
  g.bonus += 200;
  major(g, SAUCER.x, SAUCER.y);
}

function sensorHits(g: Game, b: Ball, entered: number) {
  for (const k of SENS_LANE) {
    if (!(entered & (1 << k))) continue;
    const x = LANES[k];
    if (g.tick < g.skillUntil) {
      g.skillUntil = 0;
      if (k === g.skill) {
        award(g, 3000, x, LANE_Y, "skill");
      }
    }
    if (!g.lanes[k]) {
      g.lanes[k] = true;
      award(g, 500, x, LANE_Y, "lane");
      g.ev[g.ev.length - 1].i = k;
      g.bonus += 100;
      if (g.lanes.every(Boolean)) {
        g.lanes = [false, false, false];
        award(g, 1000, CX, LANE_Y, "lanesAll");
        if (g.mult < 5) {
          g.mult++;
          g.ev.push({ k: "mult", x: CX, y: LANE_Y + 30, i: g.mult });
        }
      }
    } else award(g, 100, x, LANE_Y, "pts");
  }
  for (const [k, x, y] of [
    [SENS_ORBIT_L, SENSORS[SENS_ORBIT_L].x, SENSORS[SENS_ORBIT_L].y],
    [SENS_ORBIT_R, SENSORS[SENS_ORBIT_R].x, SENSORS[SENS_ORBIT_R].y],
  ]) {
    if (!(entered & (1 << k)) || b.vy > -350) continue;
    award(g, g.multiball ? 3000 : 1000, x, y, "orbit");
    relightJackpot(g);
    g.bonus += 150;
    major(g, x, y);
  }
  for (const [k, side] of [
    [SENS_KICK_L, 0],
    [SENS_KICK_R, 1],
  ]) {
    if (!(entered & (1 << k)) || b.vy < 0) continue;
    if (g.kick[side]) {
      g.kick[side] = false;
      if (RULES[g.mode].kickAlways) g.kickRelight[side] = g.tick + 10 * HZ;
      b.vx = side ? -40 : 40;
      b.vy = -1550;
      award(g, 500, b.x, b.y, "kickback");
      g.ev[g.ev.length - 1].i = side;
    }
  }
}

/* ---------------- input tape (online race) ---------------- */

/**
 * A game's inputs as a compact string, one token per change: the ticks since the previous token in
 * base 36, then a letter. W X Y Z = flipper bits 0–3 from that tick on; A–T = plunger released with a
 * pull of 1–20 on that tick. Replaying a tape from the same seed gives exactly the same game.
 */
export type Tape = { bits: number; at: number; pos: number };
export const newTape = (): Tape => ({ bits: 0, at: 0, pos: 0 });
export const tapeToken = (delta: number, code: string) =>
  `${delta.toString(36)}${code}`;
export const bitsCode = (bits: number) => "WXYZ"[bits & 3];
export const launchCode = (level: number) =>
  String.fromCharCode(64 + Math.max(1, Math.min(20, level)));

/**
 * Play `log` (from where `tape` stopped) and then hold the last inputs until tick `until`.
 * Returns false if the tape is malformed or goes back in time. Effects are discarded.
 */
export function runTape(
  g: Game,
  tape: Tape,
  log: string,
  until: number,
): boolean {
  const re = /([0-9a-z]{1,6})([A-Z])/y;
  for (;;) {
    re.lastIndex = tape.pos;
    const m = re.exec(log);
    if (!m) {
      if (tape.pos !== log.length) return false;
      break;
    }
    const at = tape.at + parseInt(m[1], 36);
    if (at <= g.tick && !g.over) return false;
    if (at > until) break;
    while (g.tick < at - 1 && !g.over) {
      step(g, tape.bits, 0);
      g.ev.length = 0;
    }
    // every token on this tick
    let cur = tape.at;
    let pos = tape.pos;
    let launch = 0;
    for (;;) {
      re.lastIndex = pos;
      const mm = re.exec(log);
      if (!mm) break;
      const a = cur + parseInt(mm[1], 36);
      if (a !== at) break;
      const c = mm[2];
      if (c >= "W" && c <= "Z") tape.bits = c.charCodeAt(0) - 87;
      else if (c >= "A" && c <= "T") launch = c.charCodeAt(0) - 64;
      else return false;
      pos = re.lastIndex;
      cur = a;
    }
    tape.pos = pos;
    tape.at = at;
    if (!g.over) {
      step(g, tape.bits, launch);
      g.ev.length = 0;
    }
  }
  while (g.tick < until && !g.over) {
    step(g, tape.bits, 0);
    g.ev.length = 0;
  }
  return true;
}
