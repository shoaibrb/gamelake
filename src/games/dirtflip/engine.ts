/**
 * Dirt Flip: a side-on stunt bike. Pure and deterministic (fixed 240 Hz steps, own sin/cos), so the online
 * table replays a run from its inputs and gets exactly the browser's time.
 *
 * World: metres, x to the right, y up. The bike is one rigid body (chassis + rider) with two wheels that
 * touch the track through a spring-damper (the suspension) and roll; gas drives the rear wheel, brake holds
 * both, lean turns the bike (wheelies on the ground, flips in the air). The rider's head or back touching
 * anything is a crash: the run goes back to the last flag. Every full turn in the air, landed on the wheels,
 * takes FLIP_BONUS seconds off the clock.
 */
import { dcos, dsin } from "../minigolf/lake/dmath";

export const HZ = 240;
export const DT = 1 / HZ;
export const G = 14;
export const WHEEL_R = 0.37;
/** Wheel centres in the bike's own frame (origin on the ground under the middle, y up), at rest. */
export const REAR = { x: -0.66, y: 0.45 };
export const FRONT = { x: 0.66, y: 0.45 };
/** Rider parts that crash the run when they touch the track. */
const HEAD = { x: -0.05, y: 1.85, r: 0.22 };
const BACK = { x: -0.32, y: 1.35, r: 0.24 };
/** What else rests on the track while the bike tumbles after a crash: the frame, the rider's back and head. */
const LIMP_POINTS = [{ x: 0, y: 0.55, r: 0.3 }, BACK, HEAD, { x: 0.45, y: 0.9, r: 0.22 }];
const MASS = 1;
const INERTIA = 0.75;
const SPRING = 1800;
const DAMP = 34;
const DRIVE = 28; // m/s² of push from the rear wheel at full grip
const TOP_SPEED = 21;
const BRAKE = 30;
const GRIP = 1.15; // friction coefficient
const LEAN_AIR = 13; // rad/s² of spin from leaning in the air
const LEAN_GROUND = 9;
const MAX_SPIN = 7.2;
const GAS_SPIN = 2.2;
const AIR_DRAG = 0.02;
const ROLL = 0.35; // rolling resistance, m/s²
/** Wheelies: leaning back puts the rider's weight behind the back axle, so the back tyre's push (which acts below the
 * centre of mass) lifts the nose. The rider feathers the throttle as the nose nears WHEELIE_A, so holding lean back
 * holds a wheelie; easing off drops the front. Gas alone keeps the nose down. Hard braking dips the nose. */
const WHEELIE_H = Number((globalThis as { __WH?: number }).__WH ?? 1.0);
const WHEELIE_A = Number((globalThis as { __WA?: number }).__WA ?? 1.2);
const WHEELIE_DAMP = Number((globalThis as { __WD?: number }).__WD ?? 3);
const STOPPIE_H = Number((globalThis as { __SH?: number }).__SH ?? 0.2);
export const FLIP_BONUS = 1.5;
/** Seconds the crash shows before the run goes back to the flag. */
export const CRASH_S = 1.1;

export const enum Key {
  Gas = 1,
  Brake = 2,
  Back = 4,
  Fwd = 8,
}

export type Seg = { ax: number; ay: number; bx: number; by: number; k: number };
/** What a stretch of track is made of: 0 dirt, 1 wooden ramp, 2 crate, 3 barrel, 4 log, 5 a pit's floor. */
export type Surface = 0 | 1 | 2 | 3 | 4 | 5;

export type Level = {
  id: string;
  world: number;
  /** Ground outline, left to right (x must not go back), plus the obstacles' outlines. */
  segs: Seg[];
  /** Where the flags stand (x) and the start. */
  start: number;
  flags: number[];
  finish: number;
  /** Star times in seconds: 3 stars under par[0], 2 under par[1]. */
  par: [number, number];
  /** Drawing hints: ramps with legs, crates and barrels (see track.ts). */
  deco: Deco[];
  /** The dirt line the scene draws (ramps and crates stand on it) and the wooden surfaces. */
  dirt: [number, number][];
  wood: [number, number][][];
};
export type Deco = { kind: "kicker" | "landing" | "crate" | "barrel" | "log" | "bridge"; x: number; y: number; w: number; h: number; dir?: 1 | -1 };

export type Bike = {
  x: number;
  y: number;
  a: number;
  vx: number;
  vy: number;
  w: number;
  /** Wheel spin (radians) and how far each spring is pressed (for drawing the suspension). */
  rs: number;
  fs: number;
  rc: number;
  fc: number;
  /** Ground contact this step (rear, front). */
  rg: boolean;
  fg: boolean;
};

export type State = {
  lv: Level;
  bike: Bike;
  t: number; // steps since the start (the clock)
  bonus: number; // seconds taken off by flips
  flips: number;
  crashes: number;
  flag: number; // index of the last flag passed, −1 = start
  air: number; // radians turned since leaving the ground
  airSteps: number;
  maxAir: number; // longest jump, steps
  airTotal: number; // all air, steps
  crash: number; // steps left of a crash showing, 0 = riding
  done: boolean;
  /** Events this step, for sounds and pop-ups: 1 flip landed, 2 crash, 4 flag, 8 finish, 16 land. */
  ev: number;
  lastFlips: number;
  grid: Map<number, number[]>;
};

const CELL = 4;
function gridOf(segs: Seg[]): Map<number, number[]> {
  const g = new Map<number, number[]>();
  segs.forEach((s, i) => {
    const x0 = Math.floor(Math.min(s.ax, s.bx) / CELL) - 1;
    const x1 = Math.floor(Math.max(s.ax, s.bx) / CELL) + 1;
    for (let c = x0; c <= x1; c++) {
      let l = g.get(c);
      if (!l) g.set(c, (l = []));
      l.push(i);
    }
  });
  return g;
}

export function spawn(lv: Level, x: number): Bike {
  // stand on level ground: a flag just before bumps or a slope put a wheel inside the rise at a flat angle, and the
  // spring threw the bike over backwards straight into another crash. Step back (up to 4 m) to where both wheels sit
  // flat; with no flat ground there, stand on the slope at its own angle with both wheels on it.
  for (let k = 0; k <= 16; k++) {
    const t = x - k * 0.25;
    const g = groundY(lv, t);
    if (Math.abs(groundY(lv, t + REAR.x - 0.4) - g) < 0.03 && Math.abs(groundY(lv, t + FRONT.x + 0.4) - g) < 0.03) {
      return { x: t, y: g + 0.02, a: 0, vx: 0, vy: 0, w: 0, rs: 0, fs: 0, rc: 0, fc: 0, rg: true, fg: true };
    }
  }
  const gr = groundY(lv, x + REAR.x);
  const gf = groundY(lv, x + FRONT.x);
  const m = Math.max(-0.8, Math.min(0.8, (gf - gr) / (FRONT.x - REAR.x)));
  // atan by its series (plain arithmetic, the same on every engine; the table replays runs)
  const a = m - (m * m * m) / 3 + (m * m * m * m * m) / 5 - (m * m * m * m * m * m * m) / 7;
  return { x, y: (gr + gf) / 2 + 0.04, a, vx: 0, vy: 0, w: 0, rs: 0, fs: 0, rc: 0, fc: 0, rg: true, fg: true };
}

/** Height of the top of the track at x (the highest segment over it). */
export function groundY(lv: Level, x: number): number {
  let best = -50;
  for (const s of lv.segs) {
    const lo = Math.min(s.ax, s.bx);
    const hi = Math.max(s.ax, s.bx);
    if (x < lo || x > hi || hi - lo < 1e-6) continue;
    const y = s.ay + ((x - s.ax) / (s.bx - s.ax)) * (s.by - s.ay);
    if (y > best) best = y;
  }
  return best;
}

export function newRun(lv: Level): State {
  return {
    lv,
    bike: spawn(lv, lv.start),
    t: 0,
    bonus: 0,
    flips: 0,
    crashes: 0,
    flag: -1,
    air: 0,
    airSteps: 0,
    maxAir: 0,
    airTotal: 0,
    crash: 0,
    done: false,
    ev: 0,
    lastFlips: 0,
    grid: gridOf(lv.segs),
  };
}

/** The run's clock in seconds, flips taken off. */
export const timeOf = (s: State) => Math.max(0, s.t * DT - s.bonus);
export const starsOf = (lv: Level, secs: number) => (secs <= lv.par[0] ? 3 : secs <= lv.par[1] ? 2 : 1);

/** Nearest point of the track to a circle (centre px,py, radius r): push-out normal and depth, or null. */
function touch(s: State, px: number, py: number, r: number): { nx: number; ny: number; d: number; k: number } | null {
  const c = Math.floor(px / CELL);
  const list = s.grid.get(c);
  if (!list) return null;
  let best: { nx: number; ny: number; d: number; k: number } | null = null;
  for (const i of list) {
    const g = s.lv.segs[i];
    const ex = g.bx - g.ax;
    const ey = g.by - g.ay;
    const l2 = ex * ex + ey * ey;
    let u = l2 > 0 ? ((px - g.ax) * ex + (py - g.ay) * ey) / l2 : 0;
    u = u < 0 ? 0 : u > 1 ? 1 : u;
    const qx = g.ax + ex * u;
    const qy = g.ay + ey * u;
    const dx = px - qx;
    const dy = py - qy;
    const d2 = dx * dx + dy * dy;
    if (d2 >= r * r) continue;
    const d = Math.sqrt(d2);
    let nx: number, ny: number;
    if (d > 1e-6) {
      nx = dx / d;
      ny = dy / d;
    } else {
      const l = Math.sqrt(l2) || 1;
      nx = -ey / l;
      ny = ex / l;
    }
    const depth = r - d;
    if (!best || depth > best.d) best = { nx, ny, d: depth, k: g.k };
  }
  return best;
}

/** A wheel down on a pit's floor: the jump fell short. */
function inPit(s: State, b: Bike, c: number, sn: number): boolean {
  for (const lw of [REAR, FRONT]) {
    const p = bodyPoint(b, lw.x, lw.y, c, sn);
    const h = touch(s, p.x, p.y, WHEEL_R + 0.02);
    if (h && h.k === 5) return true;
  }
  return false;
}

function bodyPoint(b: Bike, lx: number, ly: number, c: number, sn: number) {
  return { x: b.x + lx * c - ly * sn, y: b.y + lx * sn + ly * c };
}

/** One 240 Hz step with the keys held (a Key bit mask). */
export function step(s: State, keys: number): void {
  s.ev = 0;
  if (s.done) return;
  const b = s.bike;
  if (s.crash > 0) {
    // the bike tumbles on without the rider's input, then the run goes back to the flag
    physics(s, 0, true);
    s.crash--;
    if (s.crash === 0) {
      const fx = s.flag < 0 ? s.lv.start : s.lv.flags[s.flag];
      s.bike = spawn(s.lv, fx);
      s.air = 0;
      s.airSteps = 0;
    }
    s.t++;
    return;
  }
  const wasAir = !b.rg && !b.fg;
  physics(s, keys, false);
  const nowAir = !b.rg && !b.fg;
  if (nowAir) {
    s.air += b.w * DT;
    s.airSteps++;
    s.airTotal++;
  }
  // crash: head or back on the track, or out of the world
  const c = dcos(b.a);
  const sn = dsin(b.a);
  const hp = bodyPoint(b, HEAD.x, HEAD.y, c, sn);
  const bp = bodyPoint(b, BACK.x, BACK.y, c, sn);
  if (touch(s, hp.x, hp.y, HEAD.r) || touch(s, bp.x, bp.y, BACK.r) || b.y < -25 || inPit(s, b, c, sn)) {
    s.crash = Math.round(CRASH_S * HZ);
    s.crashes++;
    s.ev |= 2;
    s.air = 0;
    s.airSteps = 0;
    s.t++;
    return;
  }
  if (wasAir && !nowAir) {
    s.ev |= 16;
    if (s.airSteps > s.maxAir) s.maxAir = s.airSteps;
    const turns = Math.floor((Math.abs(s.air) + 0.5) / (2 * Math.PI));
    if (turns > 0) {
      s.flips += turns;
      s.bonus += turns * FLIP_BONUS;
      s.lastFlips = turns;
      s.ev |= 1;
    }
    s.air = 0;
    s.airSteps = 0;
  }
  while (s.flag + 1 < s.lv.flags.length && b.x >= s.lv.flags[s.flag + 1]) {
    s.flag++;
    s.ev |= 4;
  }
  s.t++;
  if (b.x >= s.lv.finish) {
    s.done = true;
    s.ev |= 8;
  }
}

function physics(s: State, keys: number, limp: boolean): void {
  const b = s.bike;
  let fx = 0;
  let fy = -G * MASS;
  let tq = 0;
  const c = dcos(b.a);
  const sn = dsin(b.a);
  b.rg = false;
  b.fg = false;
  let pitch = 0;
  const leanBack = !limp && (keys & Key.Back) !== 0 && (keys & Key.Fwd) === 0;
  // how much the rider still pushes for a wheelie: all of it with the nose down, nothing at WHEELIE_A
  const feather = Math.max(0, Math.min(1, 1 - b.a / WHEELIE_A));
  const gas = !limp && (keys & Key.Gas) !== 0;
  const brake = !limp && (keys & Key.Brake) !== 0;
  for (let wi = 0; wi < 2; wi++) {
    const lw = wi === 0 ? REAR : FRONT;
    const p = bodyPoint(b, lw.x, lw.y, c, sn);
    const hit = touch(s, p.x, p.y, WHEEL_R);
    // velocity of the wheel centre
    const rx = p.x - b.x;
    const ry = p.y - b.y;
    const vx = b.vx - b.w * ry;
    const vy = b.vy + b.w * rx;
    if (wi === 0) b.rc = hit ? hit.d : 0;
    else b.fc = hit ? hit.d : 0;
    if (!hit) {
      continue;
    }
    if (wi === 0) b.rg = true;
    else b.fg = true;
    const vn = vx * hit.nx + vy * hit.ny;
    let n = SPRING * hit.d - DAMP * vn;
    if (n < 0) n = 0;
    // tangent pointing "forward" along the surface
    const tx = hit.ny;
    const ty = -hit.nx;
    const vt = vx * tx + vy * ty;
    let ft = 0;
    const lim = GRIP * n;
    if (wi === 0 && gas) {
      const want = vt < TOP_SPEED ? DRIVE * MASS * (1 - Math.max(0, vt) / TOP_SPEED) * 1.6 : 0;
      ft = Math.min(want, lim);
      // a wheelie is the clutch popped: the tyre pushes as hard as its grip allows, whatever the speed
      if (leanBack) pitch += Math.min(DRIVE * MASS * 1.6, lim) * WHEELIE_H * feather;
    }
    if (brake) {
      const stop = -Math.sign(vt) * Math.min(Math.abs(vt) * 60, BRAKE * 0.5 * MASS);
      const fb = Math.max(-lim, Math.min(lim, stop));
      ft += fb;
      pitch += fb * STOPPIE_H;
    }
    if (!gas && !brake) ft -= Math.sign(vt) * Math.min(Math.abs(vt) * 20, ROLL * MASS * 0.5);
    const fxw = hit.nx * n + tx * ft;
    const fyw = hit.ny * n + ty * ft;
    fx += fxw;
    fy += fyw;
    tq += rx * fyw - ry * fxw;
    // wheel spin for drawing
    const spin = vt / WHEEL_R;
    if (wi === 0) b.rs += (gas ? Math.max(spin, 6) : spin) * DT;
    else b.fs += spin * DT;
  }
  if (!b.rg && gas) b.rs += 30 * DT;
  if (limp) {
    for (const q of LIMP_POINTS) {
      const p = bodyPoint(b, q.x, q.y, c, sn);
      const hit = touch(s, p.x, p.y, q.r);
      if (!hit) continue;
      const rx = p.x - b.x;
      const ry = p.y - b.y;
      const vx = b.vx - b.w * ry;
      const vy = b.vy + b.w * rx;
      const vn = vx * hit.nx + vy * hit.ny;
      let n = SPRING * hit.d - DAMP * vn;
      if (n < 0) n = 0;
      const tx = hit.ny;
      const ty = -hit.nx;
      const vt = vx * tx + vy * ty;
      // scraping along the dirt: strong friction
      const ft = -Math.sign(vt) * Math.min(Math.abs(vt) * 40, 0.8 * n);
      const fxw = hit.nx * n + tx * ft;
      const fyw = hit.ny * n + ty * ft;
      fx += fxw;
      fy += fyw;
      tq += rx * fyw - ry * fxw;
    }
  }
  if (!limp) {
    tq += pitch;
    // up on the back wheel the rider holds the bike steady (and his lean only pushes while the nose is below the
    // wheelie's height), so a held wheelie settles instead of going over
    const wheelie = b.rg && !b.fg;
    if (wheelie && leanBack) tq -= WHEELIE_DAMP * b.w * INERTIA;
    const lean = ((keys & Key.Back) !== 0 ? 1 : 0) - ((keys & Key.Fwd) !== 0 ? 1 : 0);
    if (lean !== 0) {
      const air = !b.rg && !b.fg;
      // on the ground the rider's weight can bring the nose down but can't lift the back wheel off the dirt: leaning
      // forward with the front tyre down does nothing (it used to stand the bike on its nose and the rear lost grip)
      if (air || lean > 0 || !b.fg) tq += lean * (air ? LEAN_AIR : LEAN_GROUND) * INERTIA * (!air && lean > 0 && wheelie ? feather : 1);
    }
    // the rear wheel spinning up in the air turns the bike back a little (as on a real bike)
    if (gas && !b.rg && !b.fg) tq += GAS_SPIN * INERTIA;
  }
  fx -= b.vx * AIR_DRAG * Math.abs(b.vx);
  b.vx += (fx / MASS) * DT;
  b.vy += (fy / MASS) * DT;
  b.w += (tq / INERTIA) * DT;
  if (b.w > MAX_SPIN) b.w = MAX_SPIN;
  if (b.w < -MAX_SPIN) b.w = -MAX_SPIN;
  b.x += b.vx * DT;
  b.y += b.vy * DT;
  b.a += b.w * DT;
  if (b.a > Math.PI) b.a -= 2 * Math.PI;
  if (b.a < -Math.PI) b.a += 2 * Math.PI;
}

/** Inputs as a list of [step, keys] changes; play them from the start. */
export type Inputs = [number, number][];
export function replay(lv: Level, inputs: Inputs, maxSteps = HZ * 600): State {
  const s = newRun(lv);
  let i = 0;
  let keys = 0;
  while (!s.done && s.t < maxSteps) {
    while (i < inputs.length && inputs[i][0] <= s.t) keys = inputs[i++][1];
    step(s, keys);
  }
  return s;
}
/** Progress 0..1 along the level. */
export const progressOf = (s: State) =>
  s.done ? 1 : Math.max(0, Math.min(0.999, (s.bike.x - s.lv.start) / (s.lv.finish - s.lv.start)));
