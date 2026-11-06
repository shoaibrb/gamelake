/**
 * Mini Golf engine: the course tiles, the ball physics and the shots.
 *
 * Pure TypeScript with no browser APIs, so the table server replays exactly what the browser plays
 * (tables/src/plugins/minigolf.ts). The physics runs on a fixed 120 Hz step and uses only + − × ÷ and
 * Math.sqrt (all exactly rounded in IEEE doubles), plus our own sine below instead of Math.sin, whose
 * last digit may differ between browsers. Same shot in, same roll out, on every device.
 *
 * Units: one tile = 1. x grows to the right, y grows downwards. Ticks count 120ths of a second since the
 * hole started; moving logs and windmill sails are a pure function of the tick.
 */
import { HOLES, type HoleDef } from "./holes";

export const COLS = 9;
export const ROWS = 12;
export const HZ = 120;
export const DT = 1 / HZ;
export const BALL_R = 0.17;
export const CUP_R = 0.27;
export const POST_R = 0.27;
export const LOG_R = 0.2;
export const BLADE_R = 0.1;
/** Fastest putt, tiles per second. */
export const VMAX = 8.4;
/** Aim steps per full turn (1/8 of a degree) and power steps. */
export const ANG = 2880;
export const POW = 1000;
/** A roll never lasts longer than this. */
export const MAX_TICKS = HZ * 25;
/** Most strokes on one hole: after that the ball is picked up. */
export const MAX_STROKES = 10;

const MU = 1.75; // rolling friction, tiles/s²
const MU_SAND = 9.5;
const DRAG = 0.2; // extra slowing that grows with speed, 1/s
const SLOPE = 2.8; // a slope tile's pull, tiles/s² (more than MU: nothing rests on a slope)
const E_WALL = 0.8;
const E_LOG = 0.72;
const E_BLADE = 0.8;
const E_POST = 0.95;
const POST_KICK = 0.9;
const CAPTURE = 1.7; // slower than this over the cup: it drops
const PULL = 1.5; // the cup's lip pulls a slow ball in, tiles/s²
const STOP = 0.06;

/* ---------------- deterministic trig ---------------- */

const TAU = 6.283185307179586;
const PI = 3.141592653589793;
/** sin(x) from a Taylor series after range reduction: identical on every JS engine. */
export function dsin(x: number): number {
  let r = x - TAU * Math.round(x / TAU); // −π … π
  if (r > PI / 2) r = PI - r;
  else if (r < -PI / 2) r = -PI - r;
  const r2 = r * r;
  return (
    r *
    (1 -
      (r2 / 6) *
        (1 -
          (r2 / 20) *
            (1 -
              (r2 / 42) * (1 - (r2 / 72) * (1 - (r2 / 110) * (1 - r2 / 156))))))
  );
}
export const dcos = (x: number) => dsin(x + PI / 2);

/** Unit direction of an aim step (0 = right, ANG/4 = down). */
export function dirOf(a: number): [number, number] {
  const t = (a / ANG) * TAU;
  return [dcos(t), dsin(t)];
}
/** Aim step closest to a direction (browser side only; Math.atan2 is fine here, the step is what's sent). */
export function angOf(dx: number, dy: number): number {
  const a = Math.round((Math.atan2(dy, dx) / TAU) * ANG);
  return ((a % ANG) + ANG) % ANG;
}

/* ---------------- course ---------------- */

/** What a tile is. */
export const K = { Water: 0, Wall: 1, Fair: 2, Sand: 3 } as const;
export type Surface = "lily" | "dock" | "stone";
export type P = { x: number; y: number };
export type Log = {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  len: number;
  vert?: boolean;
  period: number;
  off?: number;
};
export type Mill = {
  x: number;
  y: number;
  len: number;
  arms: number;
  period: number;
  off?: number;
  ccw?: boolean;
};

export type Level = {
  id: string;
  name: string;
  par: number;
  base: Surface;
  kind: Uint8Array;
  /** 0 lily, 1 dock, 2 stone */
  surf: Uint8Array;
  /** 0 flat, 1 up, 2 right, 3 down, 4 left (the way the slope pushes) */
  slope: Uint8Array;
  tee: P;
  cup: P;
  posts: P[];
  logs: Log[];
  mills: Mill[];
};

const SURF: Surface[] = ["lily", "dock", "stone"];
const SLOPE_DIR: [number, number][] = [
  [0, 0],
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
];

/** A hole from its map. A trailing "m" on the id mirrors it left-to-right (Daily and race variety). */
export function level(id: string): Level {
  const mirror = id.endsWith("m");
  const def = HOLES.find((h) => h.id === (mirror ? id.slice(0, -1) : id));
  if (!def) throw new Error(`no hole ${id}`);
  return parse(mirror ? mirrored(def) : def, id);
}

function mirrored(h: HoleDef): HoleDef {
  const flip: Record<string, string> = { "<": ">", ">": "<" };
  return {
    ...h,
    map: h.map.map((row) =>
      [...row]
        .reverse()
        .map((ch) => flip[ch] ?? ch)
        .join(""),
    ),
    logs: (h.logs ?? []).map((l) => ({
      ...l,
      x0: COLS - l.x0,
      x1: COLS - l.x1,
    })),
    mills: (h.mills ?? []).map((m) => ({ ...m, x: COLS - m.x, ccw: !m.ccw })),
  };
}

function parse(h: HoleDef, id: string): Level {
  const n = COLS * ROWS;
  const kind = new Uint8Array(n);
  const surf = new Uint8Array(n);
  const slope = new Uint8Array(n);
  const baseI = SURF.indexOf(h.base);
  let tee: P = { x: 4.5, y: 9.5 };
  let cup: P = { x: 4.5, y: 2.5 };
  const posts: P[] = [];
  for (let r = 0; r < ROWS; r++) {
    const row = h.map[r] ?? "";
    for (let c = 0; c < COLS; c++) {
      const ch = row[c] ?? "~";
      const i = r * COLS + c;
      surf[i] = baseI;
      if (ch === "~" || ch === " ") kind[i] = K.Water;
      else if (ch === "#") kind[i] = K.Wall;
      else if (ch === "s") kind[i] = K.Sand;
      else {
        kind[i] = K.Fair;
        if (ch === ".") surf[i] = 0;
        else if (ch === "=") surf[i] = 1;
        else if (ch === ":") surf[i] = 2;
        else if (ch === "^") slope[i] = 1;
        else if (ch === ">") slope[i] = 2;
        else if (ch === "v") slope[i] = 3;
        else if (ch === "<") slope[i] = 4;
        else if (ch === "T") tee = { x: c + 0.5, y: r + 0.5 };
        else if (ch === "H") cup = { x: c + 0.5, y: r + 0.5 };
        else if (ch === "o") posts.push({ x: c + 0.5, y: r + 0.5 });
      }
    }
  }
  return {
    id,
    name: h.name,
    par: h.par,
    base: h.base,
    kind,
    surf,
    slope,
    tee,
    cup,
    posts,
    logs: h.logs ?? [],
    mills: h.mills ?? [],
  };
}

export const kindAt = (lv: Level, x: number, y: number): number => {
  if (x < 0 || y < 0 || x >= COLS || y >= ROWS) return K.Water;
  return lv.kind[Math.floor(y) * COLS + Math.floor(x)];
};

/* ---------------- moving obstacles ---------------- */

const posMod = (a: number, m: number) => ((a % m) + m) % m;

/** A log's centre and velocity (tiles/s) at a tick: it glides from one end of its track to the other and back. */
export function logAt(
  l: Log,
  tick: number,
): { x: number; y: number; vx: number; vy: number } {
  const u = posMod(tick + (l.off ?? 0), l.period) / l.period;
  const k = u < 0.5 ? 2 * u : 2 - 2 * u;
  const s = ((u < 0.5 ? 2 : -2) / l.period) * HZ;
  return {
    x: l.x0 + (l.x1 - l.x0) * k,
    y: l.y0 + (l.y1 - l.y0) * k,
    vx: (l.x1 - l.x0) * s,
    vy: (l.y1 - l.y0) * s,
  };
}
/** The two end points of a log's body at a tick. */
export function logEnds(l: Log, tick: number) {
  const p = logAt(l, tick);
  const h = l.len / 2;
  return l.vert
    ? { ax: p.x, ay: p.y - h, bx: p.x, by: p.y + h, ...p }
    : { ax: p.x - h, ay: p.y, bx: p.x + h, by: p.y, ...p };
}
/** The sails' turn at a tick (radians) and spin (radians/s). */
export function millAngle(m: Mill, tick: number): { a: number; w: number } {
  const u = posMod(tick + (m.off ?? 0), m.period) / m.period;
  const sign = m.ccw ? -1 : 1;
  return { a: sign * u * TAU, w: (sign * TAU * HZ) / m.period };
}

/* ---------------- shots and rolls ---------------- */

/** A putt: aim step, power step, and the hole tick it was taken on (which places the logs and sails). */
export type Shot = { a: number; p: number; t: number };
export type EvKind =
  "wall" | "post" | "log" | "mill" | "sand" | "slope" | "lip";
export type Ev = {
  k: number;
  e: EvKind;
  x: number;
  y: number;
  s: number;
  nx: number;
  ny: number;
};
export type Roll = {
  result: "cup" | "water" | "stop";
  /** Where the ball ends (where it splashed, for water). */
  x: number;
  y: number;
  ticks: number;
  /** x, y per tick (only when asked for). */
  path: Float32Array | null;
  events: Ev[];
};

export const validShot = (s: Shot) =>
  Number.isInteger(s.a) &&
  s.a >= 0 &&
  s.a < ANG &&
  Number.isInteger(s.p) &&
  s.p >= 1 &&
  s.p <= POW &&
  Number.isInteger(s.t) &&
  s.t >= 0 &&
  s.t < 1e9;

/** Roll a putt from (sx, sy) to the end: into the cup, into the water, or to a stop. */
export function roll(
  lv: Level,
  sx: number,
  sy: number,
  shot: Shot,
  record = false,
): Roll {
  const [dx, dy] = dirOf(shot.a);
  const sp0 = (VMAX * shot.p) / POW;
  const b = { x: sx, y: sy, vx: dx * sp0, vy: dy * sp0 };
  const events: Ev[] = [];
  const path = record ? new Float32Array(MAX_TICKS * 2 + 2) : null;
  let still = 0;
  let inSand = false;
  let onSlope = false;
  let k = 0;
  const note = (e: EvKind, nx: number, ny: number, s: number) => {
    if (events.length < 400) events.push({ k, e, x: b.x, y: b.y, s, nx, ny });
  };
  const done = (result: Roll["result"]): Roll => ({
    result,
    x: b.x,
    y: b.y,
    ticks: k,
    path: path ? path.slice(0, (k + 1) * 2) : null,
    events,
  });

  for (k = 0; k < MAX_TICKS; k++) {
    const tick = shot.t + k;
    if (path) {
      path[k * 2] = b.x;
      path[k * 2 + 1] = b.y;
    }
    const ci = Math.floor(b.y) * COLS + Math.floor(b.x);
    const kd = lv.kind[ci];
    // slope pull
    const sl = lv.slope[ci];
    if (sl) {
      b.vx += SLOPE_DIR[sl][0] * SLOPE * DT;
      b.vy += SLOPE_DIR[sl][1] * SLOPE * DT;
      if (!onSlope) note("slope", SLOPE_DIR[sl][0], SLOPE_DIR[sl][1], 0);
    }
    onSlope = sl > 0;
    // rolling friction
    let sp = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
    const sand = kd === K.Sand;
    if (sand && !inSand) note("sand", 0, 0, sp);
    inSand = sand;
    if (sp > 0) {
      const ns = sp - ((sand ? MU_SAND : MU) + DRAG * sp) * DT;
      const f = ns > 0 ? ns / sp : 0;
      b.vx *= f;
      b.vy *= f;
      sp = ns > 0 ? ns : 0;
    }
    // the cup's lip pulls a slow ball in
    const cx = lv.cup.x - b.x;
    const cy = lv.cup.y - b.y;
    const cd2 = cx * cx + cy * cy;
    const lip = CUP_R + BALL_R * 0.6;
    if (cd2 < lip * lip && sp < CAPTURE && cd2 > 1e-12) {
      const cd = Math.sqrt(cd2);
      b.vx += (cx / cd) * PULL * DT;
      b.vy += (cy / cd) * PULL * DT;
    }
    b.x += b.vx * DT;
    b.y += b.vy * DT;

    collide(lv, b, tick + 1, note);

    // water (or off the course)
    if (kindAt(lv, b.x, b.y) === K.Water) return done("water");
    // cup
    sp = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
    const ex = b.x - lv.cup.x;
    const ey = b.y - lv.cup.y;
    const e2 = ex * ex + ey * ey;
    if (e2 < CUP_R * CUP_R) {
      // a ball over the middle of the cup drops at a higher speed than one clipping the edge
      if (sp < CAPTURE * (1 - (0.6 * e2) / (CUP_R * CUP_R))) {
        b.x = lv.cup.x;
        b.y = lv.cup.y;
        return done("cup");
      }
      // too fast: it hops the hole and loses a little speed
      if (
        !events.length ||
        events[events.length - 1].e !== "lip" ||
        k - events[events.length - 1].k > 20
      )
        note("lip", 0, 0, sp);
      b.vx *= 0.985;
      b.vy *= 0.985;
    }
    if (sp < STOP) {
      if (++still >= 30) {
        b.vx = 0;
        b.vy = 0;
        return done("stop");
      }
    } else still = 0;
  }
  return done("stop");
}

type Ball = { x: number; y: number; vx: number; vy: number };
type Note = (e: EvKind, nx: number, ny: number, s: number) => void;

/** Push the ball out of anything it overlaps and bounce it: walls, posts, logs and sails. */
function collide(lv: Level, b: Ball, tick: number, note: Note) {
  for (let pass = 0; pass < 2; pass++) {
    let hit = false;
    // wall tiles: nearest point on each square, reflected angle-for-angle
    const c0 = Math.floor(b.x) - 1;
    const r0 = Math.floor(b.y) - 1;
    for (let r = r0; r <= r0 + 2; r++) {
      if (r < 0 || r >= ROWS) continue;
      for (let c = c0; c <= c0 + 2; c++) {
        if (c < 0 || c >= COLS || lv.kind[r * COLS + c] !== K.Wall) continue;
        const px = b.x < c ? c : b.x > c + 1 ? c + 1 : b.x;
        const py = b.y < r ? r : b.y > r + 1 ? r + 1 : b.y;
        if (bounce(b, px, py, BALL_R, 0, 0, E_WALL, 0, "wall", note))
          hit = true;
      }
    }
    for (const p of lv.posts) {
      if (
        bounce(
          b,
          p.x,
          p.y,
          BALL_R + POST_R,
          0,
          0,
          E_POST,
          POST_KICK,
          "post",
          note,
        )
      )
        hit = true;
    }
    for (const l of lv.logs) {
      const e = logEnds(l, tick);
      const q = nearest(b, e.ax, e.ay, e.bx, e.by);
      if (
        bounce(b, q[0], q[1], BALL_R + LOG_R, e.vx, e.vy, E_LOG, 0, "log", note)
      )
        hit = true;
    }
    for (const m of lv.mills) {
      const { a, w } = millAngle(m, tick);
      for (let i = 0; i < m.arms; i++) {
        const t = a + (i * TAU) / m.arms;
        const tx = m.x + dcos(t) * m.len;
        const ty = m.y + dsin(t) * m.len;
        const q = nearest(b, m.x, m.y, tx, ty);
        // the sail's own speed where it touches: ω × r
        const vx = -w * (q[1] - m.y);
        const vy = w * (q[0] - m.x);
        if (
          bounce(
            b,
            q[0],
            q[1],
            BALL_R + BLADE_R,
            vx,
            vy,
            E_BLADE,
            0,
            "mill",
            note,
          )
        )
          hit = true;
      }
    }
    if (!hit) return;
  }
}

function nearest(
  b: Ball,
  ax: number,
  ay: number,
  bx: number,
  by: number,
): [number, number] {
  const ux = bx - ax;
  const uy = by - ay;
  const l2 = ux * ux + uy * uy;
  let t = l2 > 0 ? ((b.x - ax) * ux + (b.y - ay) * uy) / l2 : 0;
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  return [ax + ux * t, ay + uy * t];
}

/**
 * The ball touches something at (px, py) closer than `reach`: push it out along the normal and, if it was
 * moving into it, mirror its velocity (in the obstacle's frame) and scale it by `e`. Mirroring the whole
 * vector keeps the angle out equal to the angle in, so bank shots go exactly where the geometry says.
 */
function bounce(
  b: Ball,
  px: number,
  py: number,
  reach: number,
  ovx: number,
  ovy: number,
  e: number,
  kick: number,
  what: EvKind,
  note: Note,
): boolean {
  const dx = b.x - px;
  const dy = b.y - py;
  const d2 = dx * dx + dy * dy;
  if (d2 >= reach * reach) return false;
  let nx: number;
  let ny: number;
  let d = Math.sqrt(d2);
  if (d < 1e-9) {
    // dead centre (a sail landing on a resting ball): push it the way the obstacle moves
    const os = Math.sqrt(ovx * ovx + ovy * ovy);
    nx = os > 0 ? ovx / os : 0;
    ny = os > 0 ? ovy / os : -1;
    d = 0;
  } else {
    nx = dx / d;
    ny = dy / d;
  }
  b.x += nx * (reach - d);
  b.y += ny * (reach - d);
  const rvx = b.vx - ovx;
  const rvy = b.vy - ovy;
  const vn = rvx * nx + rvy * ny;
  if (vn < 0) {
    let fx = (rvx - 2 * vn * nx) * e + ovx;
    let fy = (rvy - 2 * vn * ny) * e + ovy;
    if (kick) {
      fx += nx * kick;
      fy += ny * kick;
      const s = Math.sqrt(fx * fx + fy * fy);
      if (s > VMAX) {
        fx = (fx / s) * VMAX;
        fy = (fy / s) * VMAX;
      }
    }
    b.vx = fx;
    b.vy = fy;
    if (-vn > 0.35) note(what, nx, ny, -vn);
  } else if (ovx || ovy) {
    // a moving log or sail catching up with the ball nudges it along
    const on = ovx * nx + ovy * ny;
    if (on > 0 && vn < on) {
      b.vx += (on - vn) * nx;
      b.vy += (on - vn) * ny;
    }
  }
  return true;
}

/* ---------------- courses ---------------- */

export type Mode = "easy" | "medium" | "hard";
export const COURSE: Record<Mode, string[]> = {
  easy: ["e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9"],
  medium: ["m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8", "m9"],
  hard: ["h1", "h2", "h3", "h4", "h5", "h6", "h7", "h8", "h9"],
};

function mulberry(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * A mixed course from a seed (the Daily and online races): three easy, three medium and three hard holes,
 * each one maybe mirrored, played from easy to hard.
 */
export function mixCourse(seed: number): string[] {
  const rand = mulberry(seed);
  const out: string[] = [];
  for (const m of ["easy", "medium", "hard"] as Mode[]) {
    const pool = COURSE[m].slice();
    for (let i = 0; i < 3; i++) {
      const id = pool.splice(Math.floor(rand() * pool.length), 1)[0];
      out.push(rand() < 0.5 ? `${id}m` : id);
    }
  }
  return out;
}

/* ---------------- scoring ---------------- */

/** Points for one hole (leaderboards): a hole in one is worth most, then every stroke under par. */
export const holePoints = (strokes: number, par: number) =>
  strokes === 1 ? 300 : Math.max(20, 100 + 50 * (par - strokes));

/** Golf's names for a score against par. */
export function scoreName(
  strokes: number,
  par: number,
):
  | "ace"
  | "albatross"
  | "eagle"
  | "birdie"
  | "par"
  | "bogey"
  | "double"
  | "worse" {
  if (strokes === 1) return "ace";
  const d = strokes - par;
  return d <= -3
    ? "albatross"
    : d === -2
      ? "eagle"
      : d === -1
        ? "birdie"
        : d === 0
          ? "par"
          : d === 1
            ? "bogey"
            : d === 2
              ? "double"
              : "worse";
}

/** Stars for a finished course: at or under par, close to par, or just finished. */
export const starsFor = (total: number, par: number) =>
  total <= par ? 3 : total <= par + 5 ? 2 : 1;

/* ---------------- one player's way round a course (shared with the race table) ---------------- */

export type Card = {
  /** Holes of the course. */
  ids: string[];
  /** Hole being played (ids.length when finished). */
  hole: number;
  /** Strokes per finished hole. */
  strokes: number[];
  /** Strokes on the current hole so far. */
  cur: number;
  /** Where the ball rests on the current hole. */
  x: number;
  y: number;
};

export function newCard(ids: string[]): Card {
  const lv = level(ids[0]);
  return { ids, hole: 0, strokes: [], cur: 0, x: lv.tee.x, y: lv.tee.y };
}

/** Play a shot on the card: the roll, and the card after it (water: back to the last spot plus a stroke). */
export function playShot(
  card: Card,
  shot: Shot,
  record = false,
): { roll: Roll; card: Card; holed: boolean; pickedUp: boolean } {
  const lv = level(card.ids[card.hole]);
  const r = roll(lv, card.x, card.y, shot, record);
  let cur = card.cur + 1 + (r.result === "water" ? 1 : 0);
  const holed = r.result === "cup";
  const pickedUp = !holed && cur >= MAX_STROKES;
  if (pickedUp) cur = MAX_STROKES;
  if (holed || pickedUp) {
    const hole = card.hole + 1;
    const next = hole < card.ids.length ? level(card.ids[hole]) : null;
    return {
      roll: r,
      holed,
      pickedUp,
      card: {
        ...card,
        hole,
        strokes: [...card.strokes, Math.min(cur, MAX_STROKES)],
        cur: 0,
        x: next ? next.tee.x : 0,
        y: next ? next.tee.y : 0,
      },
    };
  }
  const back = r.result === "water";
  return {
    roll: r,
    holed,
    pickedUp,
    card: { ...card, cur, x: back ? card.x : r.x, y: back ? card.y : r.y },
  };
}

export const total = (strokes: number[]) => strokes.reduce((a, b) => a + b, 0);
export const parOf = (ids: string[]) =>
  ids.reduce((a, id) => a + level(id).par, 0);

/**
 * Race score: every finished hole is worth 100, minus its strokes. More holes always beats fewer,
 * and on the same number of holes, fewer strokes wins. Decoded again for the race strip.
 */
export const raceScore = (strokes: number[]) =>
  strokes.length * 100 - total(strokes);
export function raceDecode(score: number): { holes: number; strokes: number } {
  if (score <= 0) return { holes: 0, strokes: 0 };
  const holes = Math.ceil(score / 100);
  return { holes, strokes: holes * 100 - score };
}
