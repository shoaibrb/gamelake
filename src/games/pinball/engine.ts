/**
 * Pinball: the Midnight Lake table, its rules and its physics. Pure and deterministic, so the online
 * race (tables/src/plugins/pinball.ts) can replay a player's flipper presses and get the same score.
 *
 * - Fixed timestep (HZ ticks a second). Inputs only change between ticks.
 * - Only + − × ÷ and Math.sqrt / floor / imul in the simulation (all exact in every JS engine);
 *   sine and cosine are our own series, never Math.sin/cos, whose last bits differ between browsers.
 * - Swept collision: every tick the ball's path is tested against every shape for the earliest
 *   touch, so a fast ball can't pass through a wall. The flippers are tested in their own turning
 *   frame in small slices, so a swinging flipper can't jump over the ball either.
 * - Flipper impulse: the flipper is driven (it doesn't slow down when it hits the ball), so the
 *   ball bounces off the flipper's surface speed at the contact point: v' = v − (1 + e)·((v − v_c)·n)·n.
 * - Ramps: a ball that rolls into a ramp's mouth leaves the playfield and rides the ramp's track,
 *   slowing on the climb. Too slow, and it rolls back down and out of the mouth.
 *
 * Table units: 560 wide, 1000 tall, y grows downwards (towards the flippers).
 */

export const TW = 560;
export const TH = 1000;
export const HZ = 240;
const DT = 1 / HZ;
/** Ball radius. */
export const R = 11;
const VMAX = 3640;

export type Mode = "easy" | "medium" | "hard";
type Rules = { g: number; balls: number; save: number; kickAlways: boolean };
export const RULES: Record<Mode, Rules> = {
  easy: { g: 1200, balls: 5, save: 15, kickAlways: true },
  medium: { g: 1540, balls: 3, save: 8, kickAlways: false },
  hard: { g: 1850, balls: 3, save: 4, kickAlways: false },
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

export type SegKind =
  | "wall"
  | "sling"
  | "moon"
  | "drop"
  | "gate"
  | "plunger";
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
export type CircKind = "post" | "bumper" | "bay" | "bubble";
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

/** A chain of wall segments through the given points (joints share a cap, so caps only at the ends). */
function chain(pts: number[][], e = 0.42): Seg[] {
  const out: Seg[] = [];
  for (let k = 0; k + 1 < pts.length; k++)
    out.push(
      seg(pts[k][0], pts[k][1], pts[k + 1][0], pts[k + 1][1], "wall", 0, e, true),
    );
  return out;
}

/** Points along a cubic Bézier (exact arithmetic only). */
function bez(
  p0: number[],
  p1: number[],
  p2: number[],
  p3: number[],
  n: number,
  skipFirst = false,
): number[][] {
  const out: number[][] = [];
  for (let k = skipFirst ? 1 : 0; k <= n; k++) {
    const t = k / n;
    const u = 1 - t;
    const a = u * u * u;
    const b = 3 * u * u * t;
    const c = 3 * u * t * t;
    const d = t * t * t;
    out.push([
      a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0],
      a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1],
    ]);
  }
  return out;
}
function arcPts(cx: number, cy: number, r: number, a0: number, a1: number, n: number) {
  const pts: number[][] = [];
  for (let k = 0; k <= n; k++) {
    const a = a0 + ((a1 - a0) * k) / n;
    pts.push([cx + r * cos(a), cy + r * sin(a)]);
  }
  return pts;
}

/** Playfield centre line: the flippers, slingshots and lanes are mirrored around it. */
export const CX = 259;
const mx = (x: number) => 2 * CX - x;

/** The cabinet's top arch, and the inner wall that makes the orbit lane round the top. */
export const ARCH = { x: 280, y: 300, r: 256 };
export const ARCH_PTS = arcPts(ARCH.x, ARCH.y, ARCH.r, PI, TAU, 40);
export const INNER = { x: 280, y: 300, r: 212, a0: PI, a1: TAU - 0.5776 };
export const INNER_PTS = [
  [68, 404],
  ...arcPts(INNER.x, INNER.y, INNER.r, INNER.a0, INNER.a1, 30),
];
/** The right orbit's inner guide (the lane runs between it and the shooter lane). */
export const RORBIT = { x: 458, top: 236, bottom: 548 };

/** Shooter lane: between the playfield's right wall and the cabinet wall. */
export const LANE = { x0: 494, x1: 536, top: 346, ball: 515, rest: 941 };

export const FLIP = {
  L: 84,
  r1: 13,
  r2: 7,
  rest: 0.52,
  up: -0.44,
  wUp: 26,
  wDown: 15,
  e: 0.38,
};
export const PIVOTS = [
  { x: 160.5, y: 905 },
  { x: mx(160.5), y: 905 },
];

/** The three lantern bumpers in the middle of the table. */
export const BUMPERS = [
  { x: 232, y: 288, r: 28 },
  { x: 326, y: 270, r: 28 },
  { x: 284, y: 352, r: 28 },
];
/** The bubble bumper in the top-left corner. */
export const BUBBLE = { x: 130, y: 196, r: 26 };

/** Reed Bay: the funnel on the left. Its wall, from the foot of the orbit round to the left inlane. */
export const BAY_WALL: number[][] = [
  ...bez([68, 404], [108, 404], [170, 424], [172, 470], 8),
  [172, 556],
  ...bez([172, 556], [172, 596], [104, 612], [92, 640], 8, true),
  [92, 812],
];
/** Reed Bay's three small bumpers. */
export const BAY_BUMPERS = [
  { x: 52, y: 470, r: 16 },
  { x: 112, y: 500, r: 16 },
  { x: 68, y: 556, r: 16 },
];
/** Reed Bay's floor: it turns the ball out of the bay into the left inlane. */
export const BAY_FLOOR = [
  [24, 612],
  ...bez([24, 612], [24, 650], [56, 664], [56, 700], 6, true),
];

/** L-A-K-E top lanes: the rollover centres, and the posts between them. */
export const LANES = [211, 253, 295, 337];
export const LANE_Y = 140;
export const LANE_POSTS = [190, 232, 274, 316, 358];

/** The Whirlpool: a hole that locks balls, behind three drop targets. */
export const WHIRL = { x: 262, y: 512, r: 14 };
export const DROPS = [232, 262, 292];
export const DROP_Y = 624;
export const DROP_W = 24;

/** M-O-O-N stand-up targets on the right orbit's guide, facing the playfield. */
export const MOONS = [430, 460, 490, 520];
export const MOON_X = 452;

/** Slingshots (left; the right one is mirrored): the kicking face runs a → c. */
export const SLING = { a: [112, 744], b: [112, 812], c: [156, 846] };
/** Outlane / inlane separator (left side): down, then a slope that meets the flipper at a tangent. */
export const SEPARATOR = [
  [56, 700],
  [56, 830],
  [165, 892.5],
];
/** Kickback in each outlane. */
export const KICK = { x: 40, y: 902, r: 15 };
/** The spinner across the left orbit. */
export const SPINNER = { x: 46, y: 250 };

/**
 * Ramps. `pts` is the track from the mouth up to where the ball comes off, `peak` the index of the
 * highest point (the ball slows before it and speeds up after), `mouth` the opening on the playfield.
 */
export type Ramp = {
  pts: number[][];
  /** Running length at each point. */
  at: number[];
  len: number;
  peak: number;
  /** The mouth: a ball crossing y = mouth.y between x0 and x1 going up rides the ramp. */
  mouth: { x0: number; x1: number; y: number };
  /** How hard the climb slows the ball (units/s²). */
  up: number;
};
function ramp(pts: number[][], peakPt: number, mouth: Ramp["mouth"], up: number): Ramp {
  const at = [0];
  for (let k = 1; k < pts.length; k++) {
    const dx = pts[k][0] - pts[k - 1][0];
    const dy = pts[k][1] - pts[k - 1][1];
    at.push(at[k - 1] + Math.sqrt(dx * dx + dy * dy));
  }
  return { pts, at, len: at[at.length - 1], peak: at[peakPt], mouth, up };
}
/** 0: the Reed Bay ramp, from beside the Whirlpool up and over into the bay. */
const bayTrack = [
  ...bez([197, 478], [194, 430], [176, 396], [150, 394], 10),
  ...bez([150, 394], [124, 392], [104, 410], [100, 442], 6, true),
];
/** 1: the Lighthouse ramp, up to the lighthouse and back down the wire to the right inlane. */
const lightTrack = [
  ...bez([374, 490], [386, 440], [420, 370], [446, 330], 10),
  [452, 306],
  ...bez([466, 318], [506, 380], [508, 600], [470, 690], 12),
  [446, 712],
];
export const RAMPS: Ramp[] = [
  ramp(bayTrack, 10, { x0: 181, x1: 213, y: 478 }, 6000),
  ramp(lightTrack, 11, { x0: 358, x1: 390, y: 490 }, 4000),
];
/** Ramp mouth walls (left, right) on the playfield. */
export const RAMP_MOUTHS = [
  [
    [180, 520],
    [180, 466],
    [214, 520],
    [214, 466],
  ],
  [
    [357, 532],
    [357, 478],
    [391, 532],
    [391, 478],
  ],
];
/** How much a ramp's run down speeds the ball up (units/s²). */
const RAMP_DOWN = 1200;

const statics: Seg[] = [];
const circles: Circ[] = [];
(() => {
  const arch = chain(ARCH_PTS, 0.35);
  for (const s of arch) s.caps = false;
  statics.push(...arch);
  // cabinet walls
  statics.push(seg(24, ARCH.y, 24, 1010, "wall", 0, 0.4, false));
  statics.push(seg(LANE.x1, ARCH.y, LANE.x1, 1010, "wall", 0, 0.4, false));
  // shooter lane's inner wall, the plunger tip, the one-way gate at the top
  statics.push(seg(LANE.x0, LANE.top, LANE.x0, 1010, "wall", 0, 0.4, true));
  statics.push(seg(LANE.x0, LANE.rest, LANE.x1, LANE.rest, "plunger", 0, 0.15, false));
  statics.push(seg(LANE.x1, 322, LANE.x0, LANE.top, "gate", 0, 0.3, false, true));
  // orbit: the inner wall round the top, and the right orbit's guide
  statics.push(...chain(INNER_PTS, 0.35));
  statics.push(seg(RORBIT.x, RORBIT.top, RORBIT.x, RORBIT.bottom, "wall", 0, 0.45, true));
  // Reed Bay's wall (its lower end is the left inlane's inner wall) and its floor
  statics.push(...chain(BAY_WALL, 0.4));
  statics.push(...chain(BAY_FLOOR, 0.35));
  // right inlane's inner wall
  statics.push(seg(mx(92), 700, mx(92), 812, "wall", 0, 0.4, true));
  for (const side of [0, 1]) {
    const X = (x: number) => (side ? mx(x) : x);
    const flip = (pts: number[][]) =>
      side ? pts.map(([x, y]) => [mx(x), y]).reverse() : pts;
    // outlane / inlane separator
    statics.push(...chain(flip(SEPARATOR), 0.35));
    // slingshot: two plain sides and the kicking face; a cap from its top to the inlane wall so no ball can rest between them
    const [a, b, c] = [SLING.a, SLING.b, SLING.c];
    statics.push(seg(X(92), 726, X(a[0]), a[1], "wall", 0, 0.4, true));
    statics.push(seg(X(a[0]), a[1], X(b[0]), b[1], "wall", side, 0.4, true));
    statics.push(seg(X(b[0]), b[1], X(c[0]), c[1], "wall", side, 0.4, true));
    statics.push(seg(X(a[0]), a[1], X(c[0]), c[1], "sling", side, 0.5, true));
  }
  // top lane posts
  for (const x of LANE_POSTS) statics.push(seg(x, 116, x, 156, "wall", 0, 0.5, true));
  // ramp mouths
  for (const m of RAMP_MOUTHS) {
    statics.push(seg(m[0][0], m[0][1], m[1][0], m[1][1], "wall", 0, 0.4, true));
    statics.push(seg(m[2][0], m[2][1], m[3][0], m[3][1], "wall", 0, 0.4, true));
  }
  // M-O-O-N targets, facing the playfield
  MOONS.forEach((y, i) =>
    statics.push(seg(MOON_X, y + 13, MOON_X, y - 13, "moon", i, 0.35, true)),
  );
  // drop targets: one-way, facing the flippers
  DROPS.forEach((x, i) =>
    statics.push(
      seg(x - DROP_W / 2, DROP_Y, x + DROP_W / 2, DROP_Y, "drop", i, 0.35, false, true),
    ),
  );
  BUMPERS.forEach((b, i) => circles.push({ ...b, kind: "bumper", i, e: 0.6 }));
  BAY_BUMPERS.forEach((b, i) => circles.push({ ...b, kind: "bay", i, e: 0.6 }));
  circles.push({ ...BUBBLE, kind: "bubble", i: 0, e: 0.6 });
  // rubber posts: round the orbit, in the bay, and above each slingshot
  for (const [x, y] of [
    [56, 700],
    [mx(56), 700],
  ])
    circles.push({ x, y, r: 5, kind: "post", i: 0, e: 0.6 });
})();
export const TABLE = { statics, circles };

/* ---------------- state ---------------- */

export type Ball = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Ticks left in the Whirlpool (0 = free). */
  held: number;
  /** Ticks during which the Whirlpool won't catch this ball again. */
  noCap: number;
  /** Tick at which this ball launches itself from the shooter lane (−1: waits for the player). */
  auto: number;
  /** Ticks the ball has hardly moved (unsticks a ball that comes to rest somewhere odd). */
  still: number;
  /** Which sensors the ball is over (bitmask), for edge detection. */
  over: number;
  /** On a ramp: its index (−1: on the playfield), the distance along it and the speed along it. */
  ramp: number;
  rs: number;
  rv: number;
  /** Ticks during which the ball can't enter a ramp again (it just rolled back out). */
  noRamp: number;
};

export type Ev = { k: string; x: number; y: number; v?: number; i?: number };

/** The six missions, in order; the sixth is the Midnight Lake mode, after which they start again. */
export const MISSIONS = ["lanes", "bay", "lock", "light", "moon", "final"] as const;
export type Mission = (typeof MISSIONS)[number];
/** How much each mission needs. */
export const MISSION_GOAL: Record<Mission, number> = {
  lanes: 4,
  bay: 25,
  lock: 3,
  light: 5,
  moon: 4,
  final: 3,
};
const MISSION_PTS: Record<Mission, number> = {
  lanes: 5000,
  bay: 7500,
  lock: 10000,
  light: 15000,
  moon: 20000,
  final: 50000,
};
/** The Midnight Lake mode lasts this long (ticks) before it starts over. */
const FINAL_TICKS = 40 * HZ;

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
  lanes: [boolean, boolean, boolean, boolean];
  skill: number;
  skillUntil: number;
  /** Ball save: armed for the next launch (ticks), or running until a tick. */
  saveArm: number;
  saveUntil: number;
  moon: [boolean, boolean, boolean, boolean];
  drops: [boolean, boolean, boolean];
  /** Tick at which the drop targets come back up (0 = not pending). */
  dropReset: number;
  /** Balls locked in the Whirlpool towards multiball (0–2). */
  locks: number;
  multiball: boolean;
  /** Multiball: the Whirlpool pays the jackpot (relit by a ramp or an orbit). */
  jackpotLit: boolean;
  kick: [boolean, boolean];
  kickRelight: [number, number];
  combo: number;
  comboUntil: number;
  /** Current mission (index into MISSIONS), its progress, how many rounds of missions are done. */
  mission: number;
  mProg: number;
  level: number;
  /** Midnight Lake mode: tick at which it runs out. */
  finalUntil: number;
  /** Spins of the spinner this ball (for the bonus). */
  spins: number;
  /** Cooldowns for switches that could otherwise fire every tick while touched. */
  cool: number[];
  /** Count of jackpots, multiballs, best combo, missions done: for the end card. */
  jackpots: number;
  multiballs: number;
  bestCombo: number;
  missions: number;
  over: boolean;
  /** Multiball: tick at which the second extra ball is put in the shooter lane (0 = none). */
  pendingMb: number;
  /** Effects for the screen; the caller empties it. Never read by the simulation. */
  ev: Ev[];
};

const SENS_LANE = [0, 1, 2, 3];
const SENS_SPIN = 4;
const SENS_LOOP = 5;
const SENS_RORBIT = 6;
const SENS_KICK_L = 7;
const SENS_KICK_R = 8;
type Sensor = { x: number; y: number; r: number };
export const SENSORS: Sensor[] = [
  ...LANES.map((x) => ({ x, y: LANE_Y, r: 13 })),
  { x: SPINNER.x, y: SPINNER.y, r: 18 },
  { x: 280, y: 66, r: 20 },
  { x: 476, y: 470, r: 16 },
  { x: KICK.x, y: KICK.y, r: KICK.r },
  { x: mx(KICK.x), y: KICK.y, r: KICK.r },
];

/** Cooldown slots: bumpers 0–2, slings 3–4, moon targets 5–8, bay bumpers 9–11, bubble 12. */
const CD_BUMP = 0;
const CD_SLING = 3;
const CD_MOON = 5;
const CD_BAY = 9;
const CD_BUBBLE = 12;

function rnd(g: Game): number {
  g.rs = (g.rs + 0x6d2b79f5) | 0;
  let t = g.rs;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export const newBall = (x: number, y: number, auto = -1): Ball => ({
  x,
  y,
  vx: 0,
  vy: 0,
  held: 0,
  noCap: 0,
  auto,
  still: 0,
  over: 0,
  ramp: -1,
  rs: 0,
  rv: 0,
  noRamp: 0,
});
const laneBall = (auto = -1): Ball => newBall(LANE.ball, LANE.rest - R, auto);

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
    lanes: [false, false, false, false],
    skill: 0,
    skillUntil: 0,
    saveArm: RULES[mode].save * HZ,
    saveUntil: 0,
    moon: [false, false, false, false],
    drops: [false, false, false],
    dropReset: 0,
    locks: 0,
    multiball: false,
    jackpotLit: false,
    kick: [RULES[mode].kickAlways, RULES[mode].kickAlways],
    kickRelight: [0, 0],
    combo: 0,
    comboUntil: 0,
    mission: 0,
    mProg: 0,
    level: 1,
    finalUntil: 0,
    spins: 0,
    cool: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    jackpots: 0,
    multiballs: 0,
    bestCombo: 0,
    missions: 0,
    over: false,
    pendingMb: 0,
    ev: [],
  };
  g.skill = Math.floor(rnd(g) * 4);
  return g;
}

/** A ball sits on the plunger, waiting for the player. */
export const canLaunch = (g: Game) =>
  !g.over &&
  g.balls.some((b) => b.auto < 0 && inLane(b) && Math.abs(b.vy) < 80);
const inLane = (b: Ball) => b.ramp < 0 && b.x > LANE.x0 && b.y > 780;
export const ballSaveOn = (g: Game) => g.saveUntil > g.tick;
/** The Whirlpool takes a ball when its three drop targets are down. */
export const whirlOpen = (g: Game) => g.drops.every(Boolean);
export const missionOf = (g: Game): Mission => MISSIONS[g.mission];

/** Speed off the plunger for a pull of 0–1. */
export const launchSpeed = (p: number) =>
  900 + 2200 * Math.max(0, Math.min(1, p));

/** Where a ball is on a ramp's track at distance s: position and unit direction of travel. */
export function rampAt(rp: Ramp, s: number) {
  const pts = rp.pts;
  let k = 1;
  while (k < pts.length - 1 && rp.at[k] < s) k++;
  const s0 = rp.at[k - 1];
  const s1 = rp.at[k];
  const u = s1 > s0 ? (s - s0) / (s1 - s0) : 0;
  const uu = u < 0 ? 0 : u > 1 ? 1 : u;
  const dx = pts[k][0] - pts[k - 1][0];
  const dy = pts[k][1] - pts[k - 1][1];
  const l = Math.sqrt(dx * dx + dy * dy) || 1;
  return {
    x: pts[k - 1][0] + dx * uu,
    y: pts[k - 1][1] + dy * uu,
    tx: dx / l,
    ty: dy / l,
  };
}
/** How high a ball on a ramp is, 0–1 (for drawing). */
export function rampLift(rp: Ramp, s: number) {
  if (s <= rp.peak) return rp.peak > 0 ? s / rp.peak : 1;
  const down = rp.len - rp.peak;
  return down > 0 ? 1 - (s - rp.peak) / down : 0;
}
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


/* ---------------- scoring and missions ---------------- */

function award(g: Game, pts: number, x: number, y: number, k = "pts") {
  const v = pts * g.mult;
  g.score += v;
  g.ev.push({ k, x, y, v });
}

function relightJackpot(g: Game) {
  if (!g.multiball || g.jackpotLit) return;
  g.jackpotLit = true;
  g.ev.push({ k: "jpLit", x: WHIRL.x, y: WHIRL.y });
}

/** A major shot (a ramp, an orbit, the Whirlpool, a completed bank): combos, and the Midnight Lake mode. */
function major(g: Game, x: number, y: number, shot = false) {
  g.combo = g.tick < g.comboUntil ? g.combo + 1 : 1;
  g.comboUntil = g.tick + 4 * HZ;
  if (g.combo >= 2) {
    award(g, 500 * g.combo, x, y, "combo");
    g.ev[g.ev.length - 1].i = g.combo;
    if (g.combo > g.bestCombo) g.bestCombo = g.combo;
  }
  if (shot && missionOf(g) === "final") {
    award(g, 10000 * g.level, x, y, "finalShot");
    progress(g, "final", 1, x, y);
  }
}

/** Progress on a mission (only the current one counts). */
function progress(g: Game, m: Mission, n: number, x: number, y: number, set = false) {
  if (missionOf(g) !== m) return;
  const goal = MISSION_GOAL[m];
  const was = g.mProg;
  g.mProg = set ? n : Math.min(goal, g.mProg + n);
  if (g.mProg !== was) g.ev.push({ k: "mProg", x, y, i: g.mProg, v: goal });
  if (g.mProg >= goal) completeMission(g, x, y);
}

function completeMission(g: Game, x: number, y: number) {
  const m = missionOf(g);
  award(g, MISSION_PTS[m] * g.level, x, y, "mission");
  g.ev[g.ev.length - 1].i = g.mission;
  g.missions++;
  g.bonus += 1000;
  g.mission++;
  g.mProg = 0;
  if (g.mission >= MISSIONS.length) {
    g.mission = 0;
    g.level++;
    g.finalUntil = 0;
  }
  startMission(g);
}

function startMission(g: Game) {
  const m = missionOf(g);
  if (m === "final") g.finalUntil = g.tick + FINAL_TICKS;
  // a mission already done on the table counts at once
  if (m === "lanes") g.mProg = g.lanes.filter(Boolean).length;
  if (m === "moon") g.mProg = g.moon.filter(Boolean).length;
  if (m === "lock") g.mProg = g.locks;
  g.ev.push({ k: "mStart", x: CX, y: 300, i: g.mission });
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
  } else if (c && c.kind === "bay") {
    if (g.cool[CD_BAY + c.i] > 0) return;
    g.cool[CD_BAY + c.i] = 8;
    award(g, 150, c.x, c.y, "bay");
    g.ev[g.ev.length - 1].i = c.i;
    g.bonus += 20;
    progress(g, "bay", 1, c.x, c.y);
  } else if (c && c.kind === "bubble") {
    if (g.cool[CD_BUBBLE] > 0) return;
    g.cool[CD_BUBBLE] = 8;
    award(g, 250, c.x, c.y, "bubble");
    g.bonus += 30;
  } else if (s && s.kind === "sling") {
    if (g.cool[CD_SLING + s.i] > 0 || impact < 42) return;
    g.cool[CD_SLING + s.i] = 10;
    award(g, 30, b.x, b.y, "sling");
    g.ev[g.ev.length - 1].i = s.i;
  } else if (s && s.kind === "moon") {
    if (g.cool[CD_MOON + s.i] > 0 || impact < 84 || h.nx > -0.5) return;
    g.cool[CD_MOON + s.i] = 30;
    const fresh = !g.moon[s.i];
    g.moon[s.i] = true;
    award(g, fresh ? 500 : 100, b.x, b.y, "moon");
    g.ev[g.ev.length - 1].i = s.i;
    g.bonus += 100;
    if (fresh) progress(g, "moon", 1, b.x, b.y);
    if (fresh && g.moon.every(Boolean)) {
      g.moon = [false, false, false, false];
      award(g, 2500, b.x, b.y, "moonAll");
      // M-O-O-N relights the kickbacks
      if (!g.kick[0] || !g.kick[1]) g.ev.push({ k: "kickLit", x: CX, y: 860 });
      g.kick = [true, true];
      major(g, b.x, b.y);
    }
  } else if (s && s.kind === "drop") {
    if (g.drops[s.i] || impact < 56 || h.ny < 0.3) return;
    g.drops[s.i] = true;
    award(g, 400, DROPS[s.i], DROP_Y, "drop");
    g.ev[g.ev.length - 1].i = s.i;
    g.bonus += 100;
    if (g.drops.every(Boolean)) {
      award(g, 2000, CX, DROP_Y, "drops");
      g.ev.push({ k: "whirlOpen", x: WHIRL.x, y: WHIRL.y });
      major(g, CX, DROP_Y);
    }
  }
}

/** Kicks that add speed: bumpers and slingshots push the ball off at a set speed. */
function kickOff(h: Hit, b: Ball, impact: number) {
  let want = 0;
  if (h.c && h.c.kind === "bumper") want = 1150;
  else if (h.c && h.c.kind === "bay") want = 980;
  else if (h.c && h.c.kind === "bubble") want = 1100;
  else if (h.s && h.s.kind === "sling" && impact >= 42) want = 1060;
  if (!want) return;
  const vn = b.vx * h.nx + b.vy * h.ny;
  if (vn < want) {
    b.vx += h.nx * (want - vn);
    b.vy += h.ny * (want - vn);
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
  const L = g.lanes;
  if (pressed & 1) g.lanes = [L[1], L[2], L[3], L[0]];
  if (pressed & 2) g.lanes = [L[3], L[0], L[1], L[2]];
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
    const b = g.balls.find((x) => x.auto < 0 && inLane(x) && Math.abs(x.vy) < 80);
    if (b) launchBall(g, b, launch / 20);
  }
  for (const b of g.balls)
    if (b.auto >= 0 && g.tick >= b.auto && inLane(b))
      launchBall(g, b, 0.62 + rnd(g) * 0.2);
  if (g.pendingMb && g.tick >= g.pendingMb && !g.balls.some(inLane)) {
    g.pendingMb = 0;
    g.balls.push(laneBall(g.tick + Math.round(0.3 * HZ)));
  }

  // the drop targets come back up after the Whirlpool has taken a ball (not in multiball)
  if (g.dropReset && g.tick >= g.dropReset) {
    g.dropReset = 0;
    if (!g.multiball) {
      g.drops = [false, false, false];
      g.ev.push({ k: "dropsUp", x: CX, y: DROP_Y });
    }
  }
  for (let k = 0; k < 2; k++)
    if (rules.kickAlways && !g.kick[k] && g.kickRelight[k] && g.tick >= g.kickRelight[k]) {
      g.kick[k] = true;
      g.kickRelight[k] = 0;
    }
  // the Midnight Lake mode runs out and starts again
  if (missionOf(g) === "final" && g.finalUntil && g.tick >= g.finalUntil) {
    g.mProg = 0;
    g.finalUntil = g.tick + FINAL_TICKS;
    g.ev.push({ k: "finalAgain", x: CX, y: 300 });
  }

  for (const b of g.balls) moveBall(g, b, rules.g);

  // balls knock each other (not while one rides a ramp above the other)
  for (let i = 0; i < g.balls.length; i++)
    for (let j = i + 1; j < g.balls.length; j++) {
      const p = g.balls[i];
      const q = g.balls[j];
      if (p.held || q.held || p.ramp !== q.ramp) continue;
      const dx = q.x - p.x;
      const dy = q.y - p.y;
      const d2 = dx * dx + dy * dy;
      if (d2 >= 4 * R * R || d2 === 0) continue;
      const d = Math.sqrt(d2);
      const nx = dx / d;
      const ny = dy / d;
      if (p.ramp < 0) {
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
    g.jackpotLit = false;
    g.dropReset = g.tick + HZ;
    g.ev.push({ k: "mbEnd", x: CX, y: 400 });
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
  const bonus = (g.bonus + g.spins * 25) * g.mult;
  g.score += bonus;
  g.ev.push({ k: "bonus", x: CX, y: 520, v: bonus, i: g.mult });
  g.left--;
  g.mult = 1;
  g.bonus = 0;
  g.spins = 0;
  g.lanes = [false, false, false, false];
  g.combo = 0;
  g.pendingMb = 0;
  if (!RULES[g.mode].kickAlways) g.kick = [false, false];
  if (missionOf(g) === "lanes") g.mProg = 0;
  if (g.left <= 0) {
    g.over = true;
    g.ev.push({ k: "over", x: CX, y: 520 });
    return;
  }
  g.ballNo++;
  g.balls.push(laneBall());
  g.saveArm = RULES[g.mode].save * HZ;
  g.skill = Math.floor(rnd(g) * 4);
  g.ev.push({ k: "newBall", x: LANE.ball, y: LANE.rest, i: g.ballNo });
}

/** A ball on a ramp: it slows on the climb and speeds up on the way down. */
function rideRamp(g: Game, b: Ball) {
  const rp = RAMPS[b.ramp];
  const a = b.rs < rp.peak ? -rp.up : RAMP_DOWN;
  b.rv += a * DT;
  if (b.rv > 2400) b.rv = 2400;
  b.rs += b.rv * DT;
  if (b.rs <= 0) {
    // rolled back out of the mouth
    const p = rampAt(rp, 0);
    b.x = p.x;
    b.y = p.y + 4;
    b.vx = -p.tx * Math.max(150, -b.rv);
    b.vy = -p.ty * Math.max(150, -b.rv);
    b.ramp = -1;
    b.noRamp = Math.round(0.4 * HZ);
    g.ev.push({ k: "rampBack", x: b.x, y: b.y, i: rp === RAMPS[0] ? 0 : 1 });
    return;
  }
  if (b.rs >= rp.len) {
    const p = rampAt(rp, rp.len);
    const v = Math.max(320, Math.min(1300, b.rv));
    b.x = p.x;
    b.y = p.y;
    b.vx = p.tx * v;
    b.vy = p.ty * v;
    const i = b.ramp;
    b.ramp = -1;
    b.noRamp = Math.round(0.3 * HZ);
    rampMade(g, i, b);
    return;
  }
  const p = rampAt(rp, b.rs);
  b.x = p.x;
  b.y = p.y;
  b.vx = p.tx * b.rv;
  b.vy = p.ty * b.rv;
}

function rampMade(g: Game, i: number, b: Ball) {
  if (i === 0) {
    award(g, g.multiball ? 3000 : 1500, b.x, b.y, "ramp");
    g.ev[g.ev.length - 1].i = 0;
    g.bonus += 150;
  } else {
    award(g, g.multiball ? 4000 : 2000, 452, 306, "ramp");
    g.ev[g.ev.length - 1].i = 1;
    g.bonus += 200;
    progress(g, "light", 1, 452, 306);
  }
  relightJackpot(g);
  major(g, b.x, b.y, true);
}

function moveBall(g: Game, b: Ball, grav: number) {
  if (b.held > 0) {
    b.held--;
    if (b.held === 0) {
      // the Whirlpool spits the ball out towards the left flipper
      b.vx = -330 - rnd(g) * 160;
      b.vy = 820;
      b.noCap = Math.round(0.5 * HZ);
      g.ev.push({ k: "kickOut", x: b.x, y: b.y });
    }
    return;
  }
  if (b.noCap > 0) b.noCap--;
  if (b.noRamp > 0) b.noRamp--;
  if (b.ramp >= 0) {
    rideRamp(g, b);
    return;
  }
  b.vy += grav * DT;
  const sp2 = b.vx * b.vx + b.vy * b.vy;
  if (sp2 > VMAX * VMAX) {
    const k = VMAX / Math.sqrt(sp2);
    b.vx *= k;
    b.vy *= k;
  }

  const y0 = b.y;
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
      const ee = impact < 63 ? 0 : e;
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
          if (impact > 700) g.ev.push({ k: "thud", x: b.x, y: b.y, v: impact });
      } else if (impact > 420 && Math.abs(g.fb[best.f] - g.fa[best.f]) > 0)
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

  // ramp mouths: a ball rolling up across a mouth line rides the ramp
  if (!b.noRamp && b.vy < 0)
    for (let i = 0; i < RAMPS.length; i++) {
      const m = RAMPS[i].mouth;
      if (y0 >= m.y && b.y < m.y && b.x > m.x0 && b.x < m.x1) {
        const p = rampAt(RAMPS[i], 0);
        const v = b.vx * p.tx + b.vy * p.ty;
        b.ramp = i;
        b.rs = 0;
        b.rv = v > 0 ? v : 0;
        g.ev.push({ k: "rampIn", x: b.x, y: b.y, i });
        return;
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

  // the Whirlpool
  if (!b.noCap && whirlOpen(g)) {
    const dx = b.x - WHIRL.x;
    const dy = b.y - WHIRL.y;
    if (dx * dx + dy * dy < WHIRL.r * WHIRL.r && b.vx * b.vx + b.vy * b.vy < 1540 * 1540)
      whirlpool(g, b);
  }

  // a ball balanced on top of the orbit's inner wall rolls off it
  if (b.y < 100 && b.vx * b.vx + b.vy * b.vy < 60 * 60) b.vx += b.x < INNER.x ? -8 : 8;

  // unstick a ball that has come to rest away from the flippers and the plunger
  if (b.held === 0 && b.vx * b.vx + b.vy * b.vy < 21 * 21 && b.y < 800 && !inLane(b)) {
    b.still++;
    if (b.still > 3 * HZ) {
      b.still = 0;
      b.vy = -530;
      b.vx = rnd(g) < 0.5 ? -310 : 310;
      g.ev.push({ k: "nudge", x: b.x, y: b.y });
    }
  } else b.still = 0;
}

function whirlpool(g: Game, b: Ball) {
  b.held = Math.round(1.2 * HZ);
  b.x = WHIRL.x;
  b.y = WHIRL.y;
  b.vx = 0;
  b.vy = 0;
  if (g.multiball && g.jackpotLit) {
    g.jackpots++;
    g.jackpotLit = false;
    award(g, 7500, WHIRL.x, WHIRL.y, "jackpot");
  } else if (g.multiball) award(g, 1000, WHIRL.x, WHIRL.y, "whirl");
  else {
    g.locks++;
    progress(g, "lock", 1, WHIRL.x, WHIRL.y);
    if (g.locks >= 3) {
      g.locks = 0;
      g.multiball = true;
      g.multiballs++;
      g.jackpotLit = true;
      award(g, 5000, WHIRL.x, WHIRL.y, "multiball");
      g.saveUntil = Math.max(g.saveUntil, g.tick + 12 * HZ);
      g.balls.push(laneBall(g.tick + Math.round(0.5 * HZ)));
      // the second extra ball waits until the first has left the lane
      g.pendingMb = g.tick + Math.round(1.6 * HZ);
    } else {
      award(g, 1500, WHIRL.x, WHIRL.y, "lock");
      g.ev[g.ev.length - 1].i = g.locks;
      // the drops come back up once the ball is out again
      g.dropReset = g.tick + Math.round(2.2 * HZ);
    }
  }
  g.bonus += 200;
  major(g, WHIRL.x, WHIRL.y, true);
}

function sensorHits(g: Game, b: Ball, entered: number) {
  for (const k of SENS_LANE) {
    if (!(entered & (1 << k))) continue;
    const x = LANES[k];
    if (g.tick < g.skillUntil) {
      g.skillUntil = 0;
      if (k === g.skill) award(g, 5000, x, LANE_Y, "skill");
    }
    if (!g.lanes[k]) {
      g.lanes[k] = true;
      award(g, 500, x, LANE_Y, "lane");
      g.ev[g.ev.length - 1].i = k;
      g.bonus += 100;
      progress(g, "lanes", g.lanes.filter(Boolean).length, x, LANE_Y, true);
      if (g.lanes.every(Boolean)) {
        g.lanes = [false, false, false, false];
        award(g, 1500, CX, LANE_Y, "lanesAll");
        if (g.mult < 5) {
          g.mult++;
          g.ev.push({ k: "mult", x: CX, y: LANE_Y + 40, i: g.mult });
        }
      }
    } else award(g, 100, x, LANE_Y, "pts");
  }
  if (entered & (1 << SENS_SPIN)) {
    const sp = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
    const n = Math.max(1, Math.min(12, Math.floor(sp / 180)));
    g.spins += n;
    award(g, 50 * n, SPINNER.x, SPINNER.y, "spin");
    g.ev[g.ev.length - 1].i = n;
  }
  // a full loop round the top (not the launch itself)
  if (entered & (1 << SENS_LOOP) && b.vx < -400 && g.tick >= g.skillUntil) {
    award(g, g.multiball ? 3000 : 1000, 280, 66, "orbit");
    relightJackpot(g);
    g.bonus += 150;
    major(g, 280, 66, true);
  }
  if (entered & (1 << SENS_RORBIT) && b.vy < -490) {
    award(g, 300, 476, 420, "pts");
  }
  for (const [k, side] of [
    [SENS_KICK_L, 0],
    [SENS_KICK_R, 1],
  ]) {
    if (!(entered & (1 << k)) || b.vy < 0) continue;
    if (g.kick[side]) {
      g.kick[side] = false;
      if (RULES[g.mode].kickAlways) g.kickRelight[side] = g.tick + 10 * HZ;
      b.vx = side ? -55 : 55;
      b.vy = -2170;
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
