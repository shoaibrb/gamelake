/**
 * Penalty Shootout engine (Shoaib, 21 Nov 2026). Pure and deterministic: the browser, the bots and the online table (tables Worker)
 * all judge a kick with THIS file, so both pages replay exactly the flight the table decided.
 * Only + - * / and sqrt are used (no Math.pow, sin, cos), so every JS engine gives the same numbers.
 *
 * World: metres. The goal line is z = 0, the goal is centred at x = 0 (7.32 wide, 2.44 high), the penalty spot is at z = -SPOT and
 * a shot travels towards +z. x is to the shooter's right on the screen of the one shooting; y is up.
 *
 * A kick = a `Shot` (aim point on the goal plane, power, curl, chip) against a `Dive` (where and when the keeper goes).
 * `aim` is where the ball would arrive with no curl and no wind (the dotted preview on Easy shows the real flight, bend included).
 */

export const GOAL_W = 7.32;
export const GOAL_H = 2.44;
export const SPOT = 11;
export const BALL_R = 0.11;
const POST = 0.06; // half thickness of a post
const BAR = 0.06; // half thickness of the bar
const G = 9.81;
const DRAG = 0.0105; // a = DRAG * v² (a size 5 ball)
const MAGNUS = 15; // sideways acceleration at full curl and 25 m/s
const DT = 1 / 240;
export const SAMPLE_EVERY = 4; // flight samples every 1/60 s
export const KICKS_EACH = 5;
export const MAX_KICKS = 40;

export type Level = "easy" | "normal" | "hard";
export type Shot = {
  /** Aim point on the goal plane (m): x from the centre (right +), y up. */
  x: number;
  y: number;
  /** 0..1: speed 61–122 km/h; on a chip, how high it loops (apex 1.9–2.8 m). */
  power: number;
  /** -1..1: bends the ball sideways in flight (right +). */
  curl: number;
  chip: boolean;
};
export type Dive = {
  /** Where the keeper's hands go on the goal plane. */
  x: number;
  y: number;
  /** Ms after the strike he sets off; negative = before it (a smart kicker sees that). */
  at: number;
};
export type Out = "goal" | "saved" | "post" | "bar" | "wide" | "over";
export type Result = {
  out: Out;
  /** Where the ball crossed the goal plane. */
  bx: number;
  by: number;
  /** Seconds from the strike to the goal plane. */
  tb: number;
  /** Launch speed in km/h. */
  kmh: number;
  /** Keeper got a hand on it (a parry still goes in when `out` is goal: never, a touch that doesn't stop it is not a save). */
  touch: boolean;
};
export type Flight = { res: Result; pts: number[]; tEnd: number };

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const hyp = (a: number, b: number) => Math.sqrt(a * a + b * b);

export const clampShot = (s: Shot): Shot => ({
  x: clamp(s.x, -5.5, 5.5),
  y: clamp(s.y, 0.05, 3.6),
  power: clamp(s.power, 0, 1),
  curl: clamp(s.curl, -1, 1),
  chip: !!s.chip,
});
export const clampDive = (d: Dive): Dive => ({ x: clamp(d.x, -4.4, 4.4), y: clamp(d.y, 0.1, 2.6), at: clamp(d.at, -700, 700) });

/** Launch speed in m/s. */
export const speedOf = (s: Shot) => (s.chip ? Math.hypot(...((b) => [b.vx, b.vy, b.vz])(launch(s))) : 17 + 17 * s.power);
export const kmhOf = (s: Shot) => Math.round(speedOf(s) * 3.6);
/** A chip's highest point (m off the ground, at least half a metre over the aim point): a dink loops up and drops in under the bar. */
export const chipApex = (y: number, power: number) => Math.max(y + 0.5, 1.9 + 0.9 * Math.min(1, Math.max(0, power)));

type Ball = { x: number; y: number; z: number; vx: number; vy: number; vz: number };

function step(b: Ball, curl: number, wind: number) {
  const v = Math.sqrt(b.vx * b.vx + b.vy * b.vy + b.vz * b.vz);
  const dr = DRAG * v;
  // Magnus: sideways, scaled by the forward speed (v/25), only the horizontal turn
  const hz = Math.sqrt(b.vx * b.vx + b.vz * b.vz) || 1;
  const m = curl * MAGNUS * (v / 25);
  b.vx += (-dr * b.vx + m * (b.vz / hz) + wind) * DT;
  b.vz += (-dr * b.vz - m * (b.vx / hz)) * DT;
  b.vy += (-dr * b.vy - G) * DT;
  b.x += b.vx * DT;
  b.y += b.vy * DT;
  b.z += b.vz * DT;
  if (b.y < BALL_R && b.vy < 0) {
    b.y = BALL_R;
    b.vy = -b.vy * 0.62;
    b.vx *= 0.92;
    b.vz *= 0.92;
  }
}

/** Launch velocity that reaches the aim point with no curl and no wind (the straight flight, drag included). */
export function launch(s: Shot): Ball {
  const sp = s.chip ? 0 : speedOf(s);
  const dz = SPOT;
  let tx = s.x;
  let ty = s.y;
  let ball: Ball = { x: 0, y: BALL_R, z: -SPOT, vx: 0, vy: 0, vz: 0 };
  // two passes: aim at a shifted point until the straight flight lands on the real one (drag drops it a little)
  for (let pass = 0; pass < 4; pass++) {
    const gx = tx;
    const gy = ty - BALL_R;
    let Tf: number;
    let vy: number;
    if (s.chip) {
      // a loop: rise to the apex, come down through the aim point (a dink over a keeper who has already gone)
      const apex = chipApex(gy, s.power);
      vy = Math.sqrt(2 * G * apex);
      Tf = (vy + Math.sqrt(Math.max(0, vy * vy - 2 * G * gy))) / G;
    } else {
      Tf = Math.sqrt(gx * gx + dz * dz + gy * gy) / sp;
      vy = (gy + 0.5 * G * Tf * Tf) / Tf;
    }
    ball = { x: 0, y: BALL_R, z: -SPOT, vx: gx / Tf, vz: dz / Tf, vy };
    const f = { ...ball };
    let n = 0;
    while (f.z < 0 && n < 900) {
      step(f, 0, 0);
      n++;
    }
    tx += s.x - f.x;
    ty += s.y - f.y;
  }
  return ball;
}

/** Where the keeper's hands are `t` s after the strike (t may be negative), for the page's dive and the save test. */
export function keeperAt(d: Dive, t: number): { x: number; y: number; p: number } {
  const dist = hyp(d.x, d.y - 1);
  const T = 0.26 + 0.075 * dist;
  const u = clamp((t - d.at / 1000) / T, 0, 1);
  const p = u * (2 - u); // eases out: quick off the mark
  return { x: d.x * p, y: 1 + (d.y - 1) * p, p };
}
export const diveSeconds = (d: Dive) => 0.26 + 0.075 * hyp(d.x, d.y - 1);

/** Hands' reach: arms out on a full dive. */
const reachOf = (p: number) => 0.55 + 0.55 * p;

/** Fly one kick. `pts` = [t, x, y, z] every 1/60 s until the ball is in the net, off the pitch or gone. */
export function fly(shot: Shot, dive: Dive, wind: number): Flight {
  const s = clampShot(shot);
  const d = clampDive(dive);
  const b = launch(s);
  const pts: number[] = [0, b.x, b.y, b.z];
  let n = 0;
  let t = 0;
  let res: Result | null = null;
  let px = b.x;
  let py = b.y;
  let pz = b.z;
  while (n < 1200) {
    step(b, s.curl, wind);
    n++;
    t = n * DT;
    if (n % SAMPLE_EVERY === 0) pts.push(t, b.x, b.y, b.z);
    if (b.z >= 0 && !res) {
      const k = (0 - pz) / (b.z - pz || 1);
      const bx = px + (b.x - px) * k;
      const by = py + (b.y - py) * k;
      const tb = t - DT * (1 - k);
      res = judge(bx, by, tb, d, kmhOf(s));
      pts.push(tb, bx, by, 0);
      break;
    }
    px = b.x;
    py = b.y;
    pz = b.z;
    if (b.y < -1) break;
  }
  if (!res) res = { out: "wide", bx: b.x, by: b.y, tb: t, kmh: kmhOf(s), touch: false };
  return { res, pts, tEnd: t };
}

function judge(bx: number, by: number, tb: number, d: Dive, kmh: number): Result {
  const half = GOAL_W / 2;
  const ax = Math.abs(bx);
  let out: Out;
  if (ax >= half + POST + BALL_R || by >= GOAL_H + 2 * BAR + BALL_R) out = ax >= half + POST + BALL_R ? "wide" : "over";
  else if (ax >= half - POST - BALL_R || by >= GOAL_H - BAR - BALL_R) out = by >= GOAL_H - BAR - BALL_R && ax < half - POST - BALL_R ? "bar" : "post";
  else out = "goal";
  const k = keeperAt(d, tb);
  const reach = reachOf(k.p);
  const touch = hyp(bx - k.x, by - k.y) < reach;
  if (out === "goal" && touch) out = "saved";
  return { out, bx, by, tb, kmh, touch };
}

/** Result only (no samples kept): the table and the sims use this. */
export const judgeKick = (shot: Shot, dive: Dive, wind: number): Result => fly(shot, dive, wind).res;

// ---------- the shootout ----------

export type Kick = { shot: Shot; dive: Dive; wind: number; res: Result };
export type Match = {
  /** Side that kicks first (0 = you / seat 0). */
  first: 0 | 1;
  kicks: Kick[];
};
export const newMatch = (first: 0 | 1 = 0): Match => ({ first, kicks: [] });
/** Side taking kick `i` (0-based). */
export const shooterOf = (m: Match, i: number): 0 | 1 => ((i % 2 === 0 ? m.first : 1 - m.first) as 0 | 1);
export const goalsOf = (m: Match): [number, number] => {
  const g: [number, number] = [0, 0];
  m.kicks.forEach((k, i) => {
    if (k.res.out === "goal") g[shooterOf(m, i)]++;
  });
  return g;
};
/** Kicks each side has taken. */
export const takenOf = (m: Match): [number, number] => {
  const t: [number, number] = [0, 0];
  for (let i = 0; i < m.kicks.length; i++) t[shooterOf(m, i)]++;
  return t;
};
/** Kicks per side shown: 5, then 6, 7 … in sudden death. */
export const roundsShown = (m: Match) => Math.max(KICKS_EACH, Math.ceil(m.kicks.length / 2) + (m.kicks.length % 2 === 0 && m.kicks.length >= 2 * KICKS_EACH ? 1 : 0));

/** Winner side once decided: best of five with an early finish, then sudden death in pairs. */
export function winnerOf(m: Match): 0 | 1 | null {
  const g = goalsOf(m);
  const t = takenOf(m);
  const n = m.kicks.length;
  if (n < 2 * KICKS_EACH) {
    const rem: [number, number] = [KICKS_EACH - t[0], KICKS_EACH - t[1]];
    if (g[0] > g[1] + rem[1]) return 0;
    if (g[1] > g[0] + rem[0]) return 1;
    return null;
  }
  if (n % 2 === 1) return null; // a pair still to finish
  if (g[0] !== g[1]) return g[0] > g[1] ? 0 : 1;
  if (n >= MAX_KICKS) return ((n >> 1) & 1 ? 1 : 0) as 0 | 1; // never reached in practice
  return null;
}
export const nextShooter = (m: Match): 0 | 1 => shooterOf(m, m.kicks.length);
export const isSudden = (m: Match) => m.kicks.length >= 2 * KICKS_EACH;

/** Wind for a kick: a lateral acceleration in m/s² (Hard only; seeded per kick so both pages and the table agree). */
export function windFor(seed: number, i: number, level: Level | "off"): number {
  if (level !== "hard") return 0;
  const r = rng(seed * 31 + i * 977 + 13);
  const v = (r() * 2 - 1) * 6;
  return Math.round(v * 10) / 10;
}

export type Stats = { goals: number; saves: number; corners: number; fastest: number; taken: number; faced: number };
/** `side`'s numbers: its goals, the saves it made as keeper, its goals in the top corners, its fastest goal (km/h). */
export function statsOf(m: Match, side: 0 | 1): Stats {
  const s: Stats = { goals: 0, saves: 0, corners: 0, fastest: 0, taken: 0, faced: 0 };
  m.kicks.forEach((k, i) => {
    if (shooterOf(m, i) === side) {
      s.taken++;
      if (k.res.out === "goal") {
        s.goals++;
        if (isTopCorner(k.res.bx, k.res.by)) s.corners++;
        s.fastest = Math.max(s.fastest, k.res.kmh);
      }
    } else {
      s.faced++;
      if (k.res.out === "saved") s.saves++;
    }
  });
  return s;
}
export const isTopCorner = (bx: number, by: number) => Math.abs(bx) > 2.1 && by > 1.35;

/** Zone words for a placement (Goal! banner): col -1/0/1 (left/centre/right as the shooter sees it), row 0/1 (low/high). */
export function zoneOf(bx: number, by: number): { col: -1 | 0 | 1; row: 0 | 1 } {
  return { col: bx < -1.2 ? -1 : bx > 1.2 ? 1 : 0, row: by > 1.3 ? 1 : 0 };
}

// ---------- randomness ----------

export function rng(seed: number): () => number {
  let a = seed | 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

// ---------- the keeper bot (you shoot) ----------

/** What the keeper bot remembers of how you shot (sides of your last kicks: -1, 0, 1) and which corner rows. */
export type Hist = { sides: number[]; highs: number[] };
export const emptyHist = (): Hist => ({ sides: [], highs: [] });
export const pushHist = (h: Hist, shot: Shot): Hist => ({
  sides: [...h.sides, shot.x < -1.2 ? -1 : shot.x > 1.2 ? 1 : 0].slice(-8),
  highs: [...h.highs, shot.y > 1.3 ? 1 : 0].slice(-8),
});

/**
 * Hops in goal. Easy guesses; Normal reads your run-up (a noisy look at where you aim and how hard); Hard also punishes a placement
 * you keep repeating. Reaction time is fixed per level; nothing here sees more than the shot and your earlier kicks (all on screen).
 */
export function botKeeper(level: Level, shot: Shot, hist: Hist, rand: () => number): Dive {
  const s = clampShot(shot);
  const sideOf = (x: number) => (x < -1.2 ? -1 : x > 1.2 ? 1 : 0);
  let side: number;
  let high: boolean;
  const pick = (w: [number, number, number]) => {
    const r = rand() * (w[0] + w[1] + w[2]);
    return r < w[0] ? -1 : r < w[0] + w[1] ? 0 : 1;
  };
  const read = level === "easy" ? 0 : level === "normal" ? 0.22 : 0.34; // chance he reads the run-up right
  if (rand() < read) {
    side = sideOf(s.x);
    high = s.y > 1.3;
    if (s.power > 0.85 && rand() < 0.5) high = s.y > 1.0; // a hard shot gives its height away
  } else {
    // a guess; Hard leans against what you did before
    const w: [number, number, number] = [0.42, 0.16, 0.42];
    if (level === "hard" && hist.sides.length >= 2) {
      const c: [number, number, number] = [0, 0, 0];
      hist.sides.forEach((v) => c[v + 1]++);
      const tot = hist.sides.length;
      for (let i = 0; i < 3; i++) w[i] = 0.1 + (c[i] / tot) * 1.3;
    }
    side = pick(w);
    high = rand() < (level === "hard" && hist.highs.length >= 2 ? 0.2 + (hist.highs.reduce((a, b) => a + b, 0) / hist.highs.length) * 0.6 : 0.5);
  }
  const react = level === "easy" ? 150 + rand() * 120 : level === "normal" ? 80 + rand() * 90 : 40 + rand() * 80;
  const kx = side === 0 ? (rand() - 0.5) * 0.8 : side * (2.3 + rand() * 0.9);
  const ky = side === 0 ? 0.9 + rand() * 0.5 : high ? 1.4 + rand() * 0.6 : 0.35 + rand() * 0.5;
  // a chip lets him stand tall: he mostly guesses a side, so the centre is open
  return clampDive({ x: kx, y: ky, at: Math.round(react) });
}

// ---------- the kicker bot (you keep) ----------

/** What you can read in the run-up: which side he starts from (-1 your left … 1 your right) and how fast he comes. */
export type RunUp = { side: number; pace: number };
export type BotKick = { shot: Shot; run: RunUp };

/** How often the run-up tells the truth. */
const TELL: Record<Level, number> = { easy: 0.85, normal: 0.68, hard: 0.5 };
const AIM_ERR: Record<Level, number> = { easy: 0.6, normal: 0.4, hard: 0.28 };

/** `hist` = sides the keeper went to before (Hard changes its mind about a corner he keeps going to). */
export function botShooter(level: Level, hist: number[], rand: () => number): BotKick {
  let side = rand() < 0.1 ? 0 : rand() < 0.5 ? -1 : 1;
  // a repeated corner gets a change of mind on Hard
  if (level === "hard" && hist.length >= 2 && side !== 0) {
    const same = hist.filter((h) => h === side).length / hist.length;
    if (same > 0.6 && rand() < 0.5) side = -side;
  }
  const high = rand() < 0.55;
  const power = clamp((high ? 0.72 : 0.5) + rand() * 0.25, 0, 1);
  let tx = side === 0 ? (rand() - 0.5) * 1.2 : side * (2.4 + rand() * 0.95);
  let ty = high ? 1.65 + rand() * 0.6 : 0.25 + rand() * 0.55;
  let chip = false;
  tx += (rand() - 0.5) * 2 * AIM_ERR[level];
  ty += (rand() - 0.5) * 2 * AIM_ERR[level] * 0.7;
  if (level === "hard" && rand() < 0.07) {
    chip = true;
    tx = (rand() - 0.5) * 1.2;
    ty = 1.2 + rand() * 0.6;
  }
  const shot: Shot = { x: tx, y: ty, power: chip ? 0.3 + rand() * 0.3 : power, curl: 0, chip };
  // the run-up: it tells the side the ball goes (as you see it) most of the time, and a quick one means power
  const honest = rand() < TELL[level];
  const sd = honest ? side : -side || (rand() < 0.5 ? -1 : 1);
  const run: RunUp = { side: clamp(sd * (0.55 + rand() * 0.45), -1, 1), pace: clamp(chip ? 0.2 : power + (rand() - 0.5) * 0.2, 0, 1) };
  return { shot, run };
}

/** A kicker who saw the keeper commit early goes the other way (call with the dive; only Normal and Hard look). */
export function peekShot(level: Level, bk: BotKick, dive: Dive, rand: () => number): BotKick {
  if (level === "easy" || dive.at > -120) return bk;
  const away = dive.x > 0.6 ? -1 : dive.x < -0.6 ? 1 : rand() < 0.5 ? -1 : 1;
  const x = Math.abs(bk.shot.x) < 1.2 ? away * 2.6 : away * Math.abs(bk.shot.x);
  return { shot: { ...bk.shot, x }, run: bk.run };
}

// ---------- scoring a kick for fun: Teach me, the board ----------

/** Words Teach me can use about a run-up, from the keeper's point of view. */
export function readRun(r: RunUp): { side: -1 | 0 | 1; hard: boolean } {
  return { side: r.side < -0.3 ? -1 : r.side > 0.3 ? 1 : 0, hard: r.pace > 0.75 };
}

// ---------- Daily Shootout ----------

export const DAILY_FROM = "2026-11-22";
export const DAILY_KICKS = KICKS_EACH;
export type DailyKick = { dive: Dive; wind: number };
/** Today's five kicks: where the keeper goes and the wind, the same for everyone. */
export function dailyKicks(day: string): DailyKick[] {
  const r = rng(hashStr(`penalty-${day}`));
  const out: DailyKick[] = [];
  const sides = [-1, 1, -1, 1, 0].sort(() => r() - 0.5);
  for (let i = 0; i < DAILY_KICKS; i++) {
    const side = sides[i];
    const high = r() < 0.5;
    out.push({
      dive: {
        x: side === 0 ? (r() - 0.5) * 0.8 : side * (2.4 + r() * 1.0),
        y: side === 0 ? 1 + r() * 0.4 : high ? 1.5 + r() * 0.6 : 0.4 + r() * 0.5,
        at: Math.round(90 + r() * 60),
      },
      wind: Math.round((r() * 2 - 1) * 2.0 * 10) / 10,
    });
  }
  return out;
}
/** Board points for a daily: goals first, then top corners, then speed. */
export const dailyPoints = (goals: number, corners: number, fastest: number) => goals * 100 + corners * 10 + Math.min(9, Math.floor(fastest / 14));

/** Stars for a match: win = 2, a win by 2+ or with no goal against = 3, a loss that was close = 1. */
export function starsOf(m: Match, me: 0 | 1): number {
  const g = goalsOf(m);
  const w = winnerOf(m);
  if (w === null) return 0;
  const mine = g[me];
  const theirs = g[(1 - me) as 0 | 1];
  if (w === me) return mine - theirs >= 2 || theirs === 0 ? 3 : 2;
  return mine >= theirs - 1 ? 1 : 0;
}
export const XP = { goal: 6, save: 10, win: 25, play: 8 };
