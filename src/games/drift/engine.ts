/**
 * Drift racing physics (arcade, metres and seconds). Each car is a rigid body on the ground: position,
 * heading, velocity and yaw rate. The tyres pull the sideways part of the velocity towards zero; how fast
 * depends on the surface and on whether the car is drifting (handbrake, or a hard flick at speed), so a
 * drifting car slides with its nose into the corner and you hold it with the steering.
 *
 * Drifting fills the Nitro meter and scores style points (angle × speed, with a combo that grows the longer
 * you hold it). Crashes have consequences: a wall hit costs speed in proportion to how hard you hit, spins
 * you if you hit at an angle, cuts your combo and some Nitro; cars bump each other with real impulses
 * (mass, where they touched), so a hit from behind pushes, and a hit on the rear corner spins the other car.
 *
 * The browser runs this at a fixed step (`STEP`). Bots drive the same cars with the same inputs.
 */
import { KERB, locate, surfaceAt, type Surface, type Track } from "./track";

export const STEP = 1 / 120;
export const LAPS = 2;
export const CAR_LEN = 4.4;
export const CAR_W = 1.9;
/** Two circles per car (front and rear) for car-to-car contact. */
const CR = 0.98;
const COFF = 1.15;

export type Input = { steer: number; throttle: number; brake: number; drift: boolean; nitro: boolean };
export const NO_INPUT: Input = { steer: 0, throttle: 0, brake: 0, drift: false, nitro: false };

export type Spec = { top: number; accel: number; grip: number; mass: number };
/** Car classes: top speed (m/s), acceleration, grip, mass. Bots use the same specs. */
export const SPECS: Record<"gt" | "hatch" | "muscle", Spec> = {
  gt: { top: 66, accel: 15, grip: 1, mass: 1300 },
  hatch: { top: 61, accel: 16.5, grip: 1.08, mass: 1100 },
  muscle: { top: 69, accel: 14, grip: 0.93, mass: 1550 },
};

export type Car = {
  id: number;
  spec: Spec;
  x: number;
  z: number;
  h: number;
  vx: number;
  vz: number;
  w: number;
  steer: number;
  /** Track position (sample index hint), distance raced (laps × len + s), lap, finished time. */
  ti: number;
  dist: number;
  lap: number;
  lastS: number;
  done: number | null;
  off: number;
  surf: Surface;
  /** Drift state: angle (rad), held time, current combo points and multiplier, banked score. */
  slip: number;
  drifting: boolean;
  held: number;
  combo: number;
  mult: number;
  idle: number;
  score: number;
  /** Nitro 0…1 and whether it's firing. */
  nitro: number;
  boosting: boolean;
  /** After a crash: seconds of wobble, and the last impact (for sound / shake). */
  stun: number;
  hit: number;
  /** Best drift (points) and the number of wall hits this race. */
  best: number;
  crashes: number;
};

export type Ev =
  | { t: "wall"; id: number; power: number; x: number; z: number }
  | { t: "bump"; a: number; b: number; power: number; x: number; z: number }
  | { t: "bank"; id: number; points: number; mult: number }
  | { t: "lost"; id: number; points: number }
  | { t: "lap"; id: number; lap: number }
  | { t: "finish"; id: number; place: number };

export type Race = { T: Track; cars: Car[]; time: number; ev: Ev[]; order: number[]; started: boolean; finished: number };

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const wrapA = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

/** Grid slots behind the start line: two columns, 8 m apart in rows. */
export function gridSlot(T: Track, k: number) {
  const n = T.S.length;
  const back = 10 + Math.floor(k / 2) * 8;
  const i = (n - Math.round(back / (T.len / n))) % n;
  const p = T.S[i];
  const side = k % 2 === 0 ? 2.6 : -2.6;
  return { x: p.x + p.nx * side, z: p.z + p.nz * side, h: Math.atan2(p.tx, p.tz), i };
}

export function newCar(T: Track, id: number, k: number, spec: Spec): Car {
  const g = gridSlot(T, k);
  return {
    id, spec, x: g.x, z: g.z, h: g.h, vx: 0, vz: 0, w: 0, steer: 0,
    ti: g.i, dist: -(T.len - T.S[g.i].s), lap: 0, lastS: T.S[g.i].s, done: null, off: 0, surf: "road",
    slip: 0, drifting: false, held: 0, combo: 0, mult: 1, idle: 0, score: 0,
    nitro: 0.25, boosting: false, stun: 0, hit: 0, best: 0, crashes: 0,
  };
}

export function newRace(T: Track, specs: Spec[]): Race {
  return { T, cars: specs.map((s, i) => newCar(T, i, i, s)), time: 0, ev: [], order: specs.map((_, i) => i), started: false, finished: 0 };
}

const GRIP: Record<Surface, number> = { road: 1, kerb: 0.9, slick: 0.55, runoff: 0.5 };
const DRAG: Record<Surface, number> = { road: 0, kerb: 0.06, slick: 0.02, runoff: 0.5 };

export const speedOf = (c: Car) => Math.hypot(c.vx, c.vz);

/** One step for one car. `inp` is what its driver does this step. */
export function stepCar(R: Race, c: Car, inp: Input, dt = STEP) {
  const T = R.T;
  const fx = Math.sin(c.h);
  const fz = Math.cos(c.h);
  // left of the car
  const lx = fz;
  const lz = -fx;
  let vl = c.vx * fx + c.vz * fz; // forward speed
  let vs = c.vx * lx + c.vz * lz; // sideways (+ = sliding left)
  const sp = Math.hypot(vl, vs);
  const loc = locate(T, c.x, c.z, c.ti);
  c.ti = loc.i;
  c.off = loc.off;
  c.surf = surfaceAt(T, loc.s, loc.off);
  const g = GRIP[c.surf] * c.spec.grip;
  const stun = c.stun > 0;
  if (stun) c.stun = Math.max(0, c.stun - dt);
  const live = R.started && c.done === null;
  const thr = live && !stun ? inp.throttle : 0;
  const brk = live ? inp.brake : 0;
  // steering eases in and is gentler at speed
  const want = clamp(inp.steer, -1, 1) * (live ? 1 : 0);
  c.steer += (want - c.steer) * Math.min(1, dt * 9);
  // engine, nitro, brakes, rolling drag
  c.boosting = live && inp.nitro && c.nitro > 0.02 && !stun;
  const top = c.spec.top * (c.boosting ? 1.22 : 1) * (1 - DRAG[c.surf] * 0.6);
  let acc = thr * c.spec.accel * (c.boosting ? 1.6 : 1) * Math.max(0, 1 - vl / top);
  if (vl > top) acc -= (vl - top) * 0.8;
  if (c.boosting) c.nitro = Math.max(0, c.nitro - dt * 0.28);
  if (brk > 0) acc -= brk * (vl > 0.5 ? 26 : vl > -8 ? 6 : 0);
  acc -= vl * (0.012 + DRAG[c.surf]) + Math.sign(vl) * 0.4;
  vl += acc * dt;
  // drift: starts with the Drift button (handbrake) and holds while you keep the throttle on and steer into it
  const driftOn = live && vl > 9 && (inp.drift || (c.drifting && Math.abs(c.slip) > 0.14 && thr > 0.3 && Math.abs(c.steer) > 0.15));
  // yaw: the steering turns the car; while drifting it turns harder and keeps rotating. The slide holds itself
  // around 30-45 degrees: past that the tyres bite harder, so a drift doesn't become a spin by itself
  const over = Math.max(0, Math.abs(c.slip) - 0.62);
  const grip = driftOn ? (0.9 + over * 7) * g : (c.drifting ? 2.6 : 5.2) * g;
  const yawTarget = c.steer * clamp(vl / 7, -1, 1) * (driftOn ? 2.0 : 1.35) * (1 / (1 + Math.max(0, vl - 20) / 55));
  c.w += (yawTarget - c.w) * Math.min(1, dt * (driftOn ? 3.2 : 7.5));
  if (inp.drift && vl > 9 && live) vl -= 3.5 * dt; // the handbrake scrubs a little speed
  // engine and brakes act along the old heading; the world velocity keeps its direction while the car turns
  c.vx = fx * vl + lx * vs;
  c.vz = fz * vl + lz * vs;
  c.h = wrapA(c.h + c.w * dt);
  const nfx = Math.sin(c.h);
  const nfz = Math.cos(c.h);
  const nlx = nfz;
  const nlz = -nfx;
  vl = c.vx * nfx + c.vz * nfz;
  vs = c.vx * nlx + c.vz * nlz;
  // the tyres pull the sideways velocity away (slowly while sliding), turning some of it forward
  const sp0 = Math.hypot(vl, vs);
  const keep = Math.exp(-grip * dt);
  const lost = Math.abs(vs * (1 - keep));
  vs *= keep;
  // the tyres turn the car's speed into the new direction, scrubbing a little (more while sliding)
  const sp1 = Math.hypot(vl, vs) || 1;
  const kept = Math.max(0, sp0 - lost * (driftOn ? 0.32 : 0.08));
  vl *= kept / sp1;
  vs *= kept / sp1;
  c.vx = nfx * vl + nlx * vs;
  c.vz = nfz * vl + nlz * vs;
  c.x += c.vx * dt;
  c.z += c.vz * dt;

  // drift scoring
  c.slip = sp > 3 ? Math.atan2(vs, Math.max(1, vl)) : 0;
  const ang = Math.abs(c.slip);
  c.drifting = driftOn && ang > 0.2 && sp > 11;
  if (c.drifting && live) {
    c.held += dt;
    c.idle = 0;
    c.mult = Math.min(5, 1 + Math.floor(c.held / 1.6));
    c.combo += ang * sp * dt * 12;
    c.nitro = Math.min(1, c.nitro + dt * ang * 0.22);
  } else if (c.combo > 0) {
    c.idle += dt;
    if (c.idle > 0.7) bank(R, c);
  }
  // walls
  const wall = T.wall;
  if (Math.abs(loc.off) > wall - CAR_W / 2) {
    const p = T.S[loc.i];
    const s = Math.sign(loc.off);
    const nx = -p.nx * s;
    const nz = -p.nz * s; // points back to the track
    const vn = c.vx * nx + c.vz * nz;
    const push = Math.abs(loc.off) - (wall - CAR_W / 2);
    c.x += nx * push;
    c.z += nz * push;
    if (vn < 0) {
      const power = -vn;
      // bounce a little, lose speed along the wall too, and spin if it was a hard, angled hit
      c.vx -= nx * vn * 1.35;
      c.vz -= nz * vn * 1.35;
      const keepT = Math.max(0.45, 1 - power * 0.025);
      c.vx *= keepT;
      c.vz *= keepT;
      const fdot = Math.sin(c.h) * -nx + Math.cos(c.h) * -nz; // how nose-on
      c.w += clamp(power * 0.12, 0, 3) * Math.sign(s * (fdot >= 0 ? 1 : -1)) * (1 - Math.abs(fdot));
      if (power > 6) {
        crash(R, c, power);
        R.ev.push({ t: "wall", id: c.id, power, x: c.x - nx * 1, z: c.z - nz * 1 });
      }
    }
  }
  // laps
  const sNow = loc.s;
  let ds = sNow - c.lastS;
  if (ds < -T.len / 2) ds += T.len;
  if (ds > T.len / 2) ds -= T.len;
  c.lastS = sNow;
  if (c.done === null) {
    const before = c.dist;
    c.dist += ds;
    const lapNow = Math.floor(c.dist / T.len);
    if (lapNow > c.lap && before < c.dist) {
      c.lap = lapNow;
      if (c.lap >= LAPS) {
        c.done = R.time;
        if (c.combo > 0) bank(R, c);
        R.finished++;
        R.ev.push({ t: "finish", id: c.id, place: R.finished });
      } else R.ev.push({ t: "lap", id: c.id, lap: c.lap });
    }
  }
}

function bank(R: Race, c: Car) {
  if (c.combo <= 0) return;
  const pts = Math.round(c.combo * c.mult);
  c.score += pts;
  c.best = Math.max(c.best, pts);
  R.ev.push({ t: "bank", id: c.id, points: pts, mult: c.mult });
  c.combo = 0;
  c.mult = 1;
  c.held = 0;
  c.idle = 0;
}

/** A crash: the combo is lost, some Nitro spills, and the car wobbles for a moment. */
function crash(R: Race, c: Car, power: number) {
  if (c.combo > 0) R.ev.push({ t: "lost", id: c.id, points: Math.round(c.combo * c.mult) });
  c.combo = 0;
  c.mult = 1;
  c.held = 0;
  c.nitro = Math.max(0, c.nitro - Math.min(0.35, power * 0.02));
  c.stun = Math.min(0.9, power * 0.05);
  c.hit = power;
  c.crashes++;
}

/** Car-to-car contact: two circles per car, impulse with restitution, spin from where they touched. */
export function collide(R: Race, a: Car, b: Car) {
  const ca = circles(a);
  const cb = circles(b);
  for (const p of ca) for (const q of cb) {
    const dx = q[0] - p[0];
    const dz = q[1] - p[1];
    const d = Math.hypot(dx, dz);
    if (d >= CR * 2 || d < 1e-4) continue;
    const nx = dx / d;
    const nz = dz / d;
    const ma = a.spec.mass;
    const mb = b.spec.mass;
    // separate
    const pen = CR * 2 - d;
    a.x -= nx * pen * (mb / (ma + mb));
    a.z -= nz * pen * (mb / (ma + mb));
    b.x += nx * pen * (ma / (ma + mb));
    b.z += nz * pen * (ma / (ma + mb));
    const rv = (b.vx - a.vx) * nx + (b.vz - a.vz) * nz;
    if (rv >= 0) continue;
    const e = 0.35;
    const j = (-(1 + e) * rv) / (1 / ma + 1 / mb);
    a.vx -= (j * nx) / ma;
    a.vz -= (j * nz) / ma;
    b.vx += (j * nx) / mb;
    b.vz += (j * nz) / mb;
    // spin: an off-centre push turns the car (rear-corner hits spin it most)
    const power = -rv;
    spinFrom(a, p, -nx, -nz, (j / ma) * 0.5);
    spinFrom(b, q, nx, nz, (j / mb) * 0.5);
    if (power > 5) {
      if (power > 9) {
        crash(R, a, power * 0.6);
        crash(R, b, power * 0.6);
      } else {
        // a nudge: the combo survives, but you wobble
        a.stun = Math.max(a.stun, 0.15);
        b.stun = Math.max(b.stun, 0.15);
      }
      R.ev.push({ t: "bump", a: a.id, b: b.id, power, x: (p[0] + q[0]) / 2, z: (p[1] + q[1]) / 2 });
    }
    return;
  }
}

function circles(c: Car): [number, number][] {
  const fx = Math.sin(c.h);
  const fz = Math.cos(c.h);
  return [
    [c.x + fx * COFF, c.z + fz * COFF],
    [c.x - fx * COFF, c.z - fz * COFF],
  ];
}

function spinFrom(c: Car, at: [number, number], nx: number, nz: number, k: number) {
  const rx = at[0] - c.x;
  const rz = at[1] - c.z;
  // torque from the push direction (nx,nz) at lever (rx,rz), about the vertical axis
  const tq = rx * nz - rz * nx;
  c.w += clamp(tq * k * 0.35, -2.5, 2.5);
}

/** Race order: finished cars by time, then by distance. */
export function standings(R: Race): number[] {
  return [...R.cars]
    .sort((a, b) => (a.done !== null && b.done !== null ? a.done - b.done : a.done !== null ? -1 : b.done !== null ? 1 : b.dist - a.dist))
    .map((c) => c.id);
}

/** One step of the whole race: every car's input, then contacts. */
export function stepRace(R: Race, inputs: Input[], dt = STEP) {
  if (R.started) R.time += dt;
  for (const c of R.cars) stepCar(R, c, inputs[c.id] ?? NO_INPUT, dt);
  for (let i = 0; i < R.cars.length; i++) for (let j = i + 1; j < R.cars.length; j++) collide(R, R.cars[i], R.cars[j]);
  R.order = standings(R);
}

/* ---------------- bots ---------------- */

export type BotSkill = { pace: number; line: number; react: number; drift: number; mistakes: number };
export const BOT_SKILL: Record<"easy" | "medium" | "hard", BotSkill> = {
  easy: { pace: 0.8, line: 0.6, react: 0.6, drift: 0.4, mistakes: 0.02 },
  medium: { pace: 0.9, line: 0.8, react: 0.8, drift: 0.7, mistakes: 0.008 },
  hard: { pace: 0.98, line: 0.95, react: 1, drift: 0.9, mistakes: 0.003 },
};

export type Bot = { skill: BotSkill; lane: number; wobble: number; rand: () => number };

/** A bot looks ahead along the track, aims for its lane, slows for the curvature ahead and drifts the tight ones. */
export function botInput(R: Race, c: Car, b: Bot): Input {
  const T = R.T;
  const S = T.S;
  const n = S.length;
  const sp = speedOf(c);
  const look = Math.round(8 + sp * 0.55);
  const tgt = S[(c.ti + look) % n];
  // the racing line: hug the inside of the corner ahead
  let kAhead = 0;
  for (let k = 10; k < 60; k += 5) kAhead += S[(c.ti + k) % n].k;
  kAhead /= 10;
  const inside = clamp(kAhead * 260, -1, 1) * (T.hw - 2) * b.skill.line;
  const off = clamp(b.lane + inside, -T.hw + 1.5, T.hw - 1.5);
  const tx = tgt.x + tgt.nx * off;
  const tz = tgt.z + tgt.nz * off;
  const want = Math.atan2(tx - c.x, tz - c.z);
  let err = wrapA(want - c.h);
  if (b.rand() < b.skill.mistakes) b.wobble = (b.rand() - 0.5) * 1.2;
  b.wobble *= 0.97;
  err += b.wobble * 0.2;
  // target speed from the sharpest bend coming up
  let kMax = 0;
  for (let k = 6; k < 40 + sp; k += 4) kMax = Math.max(kMax, Math.abs(S[(c.ti + k) % n].k));
  const vMax = Math.sqrt(13 * c.spec.grip / Math.max(kMax, 1e-3)) * b.skill.pace;
  const target = Math.min(c.spec.top * b.skill.pace, vMax);
  const steer = clamp(err * 2.4 * b.skill.react + c.slip * -0.6, -1, 1);
  // drift the bends: a tap of the handbrake on the way in, then throttle through
  const bend = kMax > 1 / 70 && sp > 18;
  const tap = bend && !c.drifting && Math.abs(err) > 0.08 && b.rand() < b.skill.drift * 0.3;
  return {
    steer,
    throttle: c.drifting ? 0.75 : sp < target ? 1 : sp < target * 1.06 ? 0.3 : 0,
    brake: sp > target * 1.15 && !c.drifting ? 0.8 : 0,
    drift: tap,
    nitro: c.nitro > 0.6 && kMax < 1 / 120,
  };
}

export const kmh = (ms: number) => Math.round(ms * 3.6);
export { KERB };
