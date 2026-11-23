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
/** The combo multiplier at which a drift sets a fire trail. */
export const FIRE_MULT = 4;
export const LAPS = 2;
export const CAR_LEN = 4.4;
export const CAR_W = 1.9;

/** `drift` = the Drift button (a deep, high-scoring slide); `soft` = steering into a bend asks for a gentle slide
 *  (the game sets it when you hold the arrow toward a bend at speed). */
export type Input = { steer: number; throttle: number; brake: number; drift: boolean; nitro: boolean; soft?: boolean };
export const NO_INPUT: Input = { steer: 0, throttle: 0, brake: 0, drift: false, nitro: false };

/** `hl`/`hw`: half length and half width of the body (metres), the box used for car-to-car contact. */
export type Spec = { top: number; accel: number; grip: number; mass: number; hl: number; hw: number };
/** Car classes: top speed (m/s), acceleration, grip, mass. Bots use the same specs. */
export const SPECS: Record<"gt" | "hatch" | "muscle", Spec> = {
  gt: { top: 66, accel: 15, grip: 1, mass: 1300, hl: 2.28, hw: 0.97 },
  hatch: { top: 61, accel: 16.5, grip: 1.08, mass: 1100, hl: 2.05, hw: 0.92 },
  muscle: { top: 69, accel: 14, grip: 0.93, mass: 1550, hl: 2.4, hw: 0.99 },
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
  /** Braking (lights the brake lamps). */
  braking: boolean;
  /** A long combo (×4 and up) while sliding: the car leaves a fire trail. */
  fire: boolean;
  /** After a crash: seconds of wobble, and the last impact (for sound / shake). */
  stun: number;
  hit: number;
  /** Best drift (points) and the number of wall hits this race. */
  best: number;
  crashes: number;
  /** Seconds stuck (barely moving) or driving the wrong way, the drift's grace time, and after a reset,
   *  seconds of "ghost" (no contacts) while the car gets going again. */
  stuck: number;
  wrongT: number;
  dgrace: number;
  ghost: number;
  /** This slide was started (or upgraded) with the Drift button: deeper angle, more points. */
  deep: boolean;
  /** Seconds of side-by-side rubbing left to show (sparks and a scrape), and where it is. */
  rub: number;
  rubX: number;
  rubZ: number;
  /** After a knock from another car: extra yaw (rad/s, fades on its own, on top of what the driver steers) and
   *  seconds of looser grip, so a side or rear-corner hit turns the car and shoves it sideways like a real one. */
  kw: number;
  kg: number;
};

export type Ev =
  | { t: "wall"; id: number; power: number; x: number; z: number }
  | { t: "bump"; a: number; b: number; power: number; x: number; z: number }
  | { t: "bank"; id: number; points: number; mult: number }
  | { t: "lost"; id: number; points: number }
  | { t: "lap"; id: number; lap: number }
  | { t: "finish"; id: number; place: number }
  | { t: "reset"; id: number };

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
    nitro: 0.25, boosting: false, braking: false, fire: false, stun: 0, hit: 0, best: 0, crashes: 0, stuck: 0, wrongT: 0, dgrace: 0, ghost: 0, deep: false, rub: 0, rubX: 0, rubZ: 0, kw: 0, kg: 0,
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
  const drag = T.def.drag?.[c.surf] ?? DRAG[c.surf];
  const g = (T.def.grip?.[c.surf] ?? GRIP[c.surf]) * c.spec.grip;
  const stun = c.stun > 0;
  if (stun) c.stun = Math.max(0, c.stun - dt);
  c.kg = Math.max(0, c.kg - dt);
  const live = R.started && c.done === null;
  const thr = live && !stun ? inp.throttle : 0;
  const brk = live ? inp.brake : 0;
  // steering eases in and is gentler at speed
  const want = clamp(inp.steer, -1, 1) * (live ? 1 : 0);
  // in a slide the wheel moves slower (keys are all-or-nothing), so the car can't whip from side to side
  c.steer += (want - c.steer) * Math.min(1, dt * (c.drifting ? 5.5 : 9));
  c.rub = Math.max(0, c.rub - dt);
  // engine, nitro, brakes, rolling drag
  c.boosting = live && inp.nitro && c.nitro > 0.02 && !stun;
  const top = c.spec.top * (c.boosting ? 1.22 : 1) * (1 - drag * 0.6);
  let acc = thr * c.spec.accel * (c.boosting ? 1.6 : 1) * Math.max(0, 1 - vl / top);
  if (vl > top) acc -= (vl - top) * 0.8;
  if (c.boosting) c.nitro = Math.max(0, c.nitro - dt * 0.28);
  c.braking = brk > 0 && vl > 1;
  if (brk > 0) acc -= brk * (vl > 0.5 ? 26 : vl > -8 ? 6 : 0);
  acc -= vl * (0.012 + drag) + Math.sign(vl) * 0.4;
  vl += acc * dt;
  // drift: the Drift button starts a slide (any speed above a jog); it holds while you keep the button, or keep
  // steering with the gas on, and lets go a moment after you straighten up
  const wantDrift = live && (inp.drift || !!inp.soft || (c.drifting && Math.abs(c.steer) > 0.12 && thr > 0.2));
  if (live && inp.drift) c.deep = true;
  else if (!c.drifting && c.dgrace <= 0) c.deep = false;
  if (wantDrift) c.dgrace = 0.25;
  else c.dgrace = Math.max(0, c.dgrace - dt);
  const driftOn = live && sp > 8 && (wantDrift || (c.drifting && c.dgrace > 0));
  c.vx = fx * vl + lx * vs;
  c.vz = fz * vl + lz * vs;
  let delta = 0;
  if (driftOn) {
    // assisted slide: the steering bends the car's path (it carves the corner), and the body settles at a
    // comfortable angle on the side you turn, so holding a drift is about steering, not wrestling the car
    const spd0 = Math.hypot(c.vx, c.vz);
    let vdir = Math.atan2(c.vx, c.vz);
    // the path bends up to ~24 m/s² sideways (a tight drift line), less on a slippery surface
    const carve = c.steer * Math.min(1.35, (24 * g) / Math.max(6, spd0)) * clamp(spd0 / 10, 0, 1);
    // drift assist: the slide is drawn gently along the road ahead (and away from a wall it's heading for),
    // so a held drift follows the bend; your steering decides the angle and how tight you go
    const ahead = T.S[(c.ti + Math.round(6 + spd0 * 0.35)) % T.S.length];
    const roadDir = Math.atan2(ahead.tx, ahead.tz);
    const edge = Math.max(0, Math.abs(loc.off) - T.hw * 0.55) * Math.sign(loc.off);
    const pull = clamp(wrapA(roadDir - vdir) * 1.6 + (loc.off / T.hw) * 0.35 + (edge / T.hw) * 1.6, -1.3, 1.3); // off: + = right of travel
    vdir += (carve + pull * 0.75) * dt;
    delta = wrapA(c.h - vdir);
    const side = Math.abs(c.steer) > 0.12 ? Math.sign(c.steer) : Math.sign(delta) || 1;
    // a gentle slide (arrows) sits at ~17–25°, a Drift-button slide at ~29–43°
    const target = side * (c.deep ? 0.5 + 0.25 * Math.abs(c.steer) : 0.3 + 0.14 * Math.abs(c.steer));
    // the body swings toward that angle at a limited rate, like real weight transfer
    c.w = carve + clamp((target - delta) * 4.2, -2, 2);
    c.h = wrapA(c.h + c.w * dt);
    // a slide scrubs a little speed (more at a bigger angle); the gas, already applied, keeps it going.
    // Too fast for the bend ahead? The slide scrubs harder (like a driver opening the angle), so a drift
    // into a hairpin slows you enough to make it instead of carrying you into the wall.
    const kA = bendAhead(T, c.ti, 6 + spd0 * 1.1);
    const vOk = Math.sqrt((36 * g) / Math.max(1e-4, kA));
    const over = Math.max(0, spd0 - vOk);
    const spd = Math.max(0, spd0 - (1.2 + Math.abs(delta) * 3.2 + over * 1.3) * dt);
    c.vx = Math.sin(vdir) * spd;
    c.vz = Math.cos(vdir) * spd;
  } else {
    // grip: the steering turns the car, the tyres pull the sideways velocity away and carry the speed round
    const grip = (c.drifting || c.dgrace > 0 ? 3 : 5.4) * g * (c.kg > 0 ? 0.45 : 1);
    const yawTarget = c.steer * clamp(vl / 7, -1, 1) * 1.35 * (1 / (1 + Math.max(0, vl - 20) / 55));
    c.w += (yawTarget - c.w) * Math.min(1, dt * 7.5);
    c.h = wrapA(c.h + c.w * dt);
    const nfx = Math.sin(c.h);
    const nfz = Math.cos(c.h);
    const nlx = nfz;
    const nlz = -nfx;
    vl = c.vx * nfx + c.vz * nfz;
    vs = c.vx * nlx + c.vz * nlz;
    const sp0 = Math.hypot(vl, vs);
    const keep = Math.exp(-grip * dt);
    const lost = Math.abs(vs * (1 - keep));
    vs *= keep;
    const sp1 = Math.hypot(vl, vs) || 1;
    const kept = Math.max(0, sp0 - lost * 0.08);
    vl *= kept / sp1;
    vs *= kept / sp1;
    c.vx = nfx * vl + nlx * vs;
    c.vz = nfz * vl + nlz * vs;
  }
  // a knock's spin turns the body on top of the driver's steering and fades out (tyres scrubbing it away)
  if (c.kw !== 0) {
    c.h = wrapA(c.h + c.kw * dt);
    c.kw *= Math.exp(-KW_FADE * dt);
    if (Math.abs(c.kw) < 0.02) c.kw = 0;
  }
  c.x += c.vx * dt;
  c.z += c.vz * dt;
  const speed = Math.hypot(c.vx, c.vz);
  // slip: + when the car slides to its left (the nose points right of where it's going)
  c.slip = speed > 3 ? wrapA(Math.atan2(c.vx, c.vz) - c.h) : 0;

  // drift scoring: a combo carries on from bend to bend if you're sliding again within a second and a half
  const ang = Math.abs(c.slip);
  c.drifting = driftOn && ang > 0.15 && speed > 8;
  c.fire = c.drifting && c.mult >= FIRE_MULT;
  if (c.drifting && live) {
    c.held += dt;
    c.idle = 0;
    c.mult = Math.min(5, 1 + Math.floor(c.held / 1.1));
    c.combo += ang * speed * dt * 14 * (c.deep ? 1.35 : 0.65);
    c.nitro = Math.min(1, c.nitro + dt * ang * 0.3 * (c.deep ? 1.3 : 0.7));
  } else if (c.combo > 0) {
    c.idle += dt;
    if (c.idle > 1.5) bank(R, c);
  }
  // stuck against a wall, or driving the wrong way for a while: back on the track, facing the right way
  if (live) {
    c.ghost = Math.max(0, c.ghost - dt);
    const p = T.S[c.ti];
    const along = (c.vx * p.tx + c.vz * p.tz) / Math.max(1, speed);
    c.stuck = speed < 2.5 ? c.stuck + dt : Math.max(0, c.stuck - dt * 2);
    c.wrongT = speed > 4 && along < -0.3 ? c.wrongT + dt : Math.max(0, c.wrongT - dt * 2);
    if (c.stuck > 2.2 || c.wrongT > 3.5) respawn(R, c);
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

/** The tightest curvature (1/radius) on the next `dist` metres of road. */
export function bendAhead(T: Track, ti: number, dist: number): number {
  let k = 0;
  const n = T.S.length;
  for (let d = 0; d < dist; d += 2) k = Math.max(k, Math.abs(T.S[(ti + d) % n].k));
  return k;
}

/** Put a car back on the road at its place on the track, facing the right way, rolling, briefly a ghost. */
export function respawn(R: Race, c: Car) {
  const T = R.T;
  const p = T.S[(c.ti + 4) % T.S.length];
  const off = clamp(c.off, -T.hw + 2.5, T.hw - 2.5) * 0.5;
  c.x = p.x + p.nx * off;
  c.z = p.z + p.nz * off;
  c.h = Math.atan2(p.tx, p.tz);
  c.vx = p.tx * 10;
  c.vz = p.tz * 10;
  c.w = 0;
  c.kw = 0;
  c.kg = 0;
  c.steer = 0;
  c.stun = 0;
  c.stuck = 0;
  c.wrongT = 0;
  c.drifting = false;
  c.dgrace = 0;
  c.ghost = 1.6;
  if (c.combo > 0) R.ev.push({ t: "lost", id: c.id, points: Math.round(c.combo * c.mult) });
  c.combo = 0;
  c.mult = 1;
  c.held = 0;
  R.ev.push({ t: "reset", id: c.id });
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

/** Car-to-car contact: two circles per car. Cars are eased apart (no snapping), a real hit gets an impulse
 *  with a little bounce and spin; rubbing side by side only scrubs a bit of speed and makes sparks. */
/** The four corners of a car's body box. */
function boxOf(c: Car): [number, number][] {
  const fx = Math.sin(c.h);
  const fz = Math.cos(c.h);
  const { hl, hw } = c.spec;
  return [
    [c.x + fx * hl + fz * hw, c.z + fz * hl - fx * hw],
    [c.x + fx * hl - fz * hw, c.z + fz * hl + fx * hw],
    [c.x - fx * hl - fz * hw, c.z - fz * hl + fx * hw],
    [c.x - fx * hl + fz * hw, c.z - fz * hl - fx * hw],
  ];
}
const inBox = (c: Car, x: number, z: number) => {
  const dx = x - c.x;
  const dz = z - c.z;
  const fx = Math.sin(c.h);
  const fz = Math.cos(c.h);
  return Math.abs(dx * fx + dz * fz) <= c.spec.hl && Math.abs(dx * fz - dz * fx) <= c.spec.hw;
};

/** Two cars touching: their body boxes never pass through each other (pushed apart along the shallowest way out,
 *  most of the overlap each step), a soft touch only stops them closing and rubs (sparks, scrape), a real hit
 *  bounces a little and turns them. */
export function collide(R: Race, a: Car, b: Car) {
  if (a.ghost > 0 || b.ghost > 0) return;
  const dxc = b.x - a.x;
  const dzc = b.z - a.z;
  const reach = a.spec.hl + b.spec.hl;
  if (dxc * dxc + dzc * dzc > reach * reach) return;
  const A = boxOf(a);
  const B = boxOf(b);
  // separating axes: each car's forward and side directions
  let pen = Infinity;
  let nx = 0;
  let nz = 0;
  for (const h of [a.h, b.h]) {
    for (const [ax, az] of [
      [Math.sin(h), Math.cos(h)],
      [Math.cos(h), -Math.sin(h)],
    ]) {
      let a0 = Infinity, a1 = -Infinity, b0 = Infinity, b1 = -Infinity;
      for (const v of A) {
        const d = v[0] * ax + v[1] * az;
        a0 = Math.min(a0, d);
        a1 = Math.max(a1, d);
      }
      for (const v of B) {
        const d = v[0] * ax + v[1] * az;
        b0 = Math.min(b0, d);
        b1 = Math.max(b1, d);
      }
      const o = Math.min(a1, b1) - Math.max(a0, b0);
      if (o <= 0) return;
      if (o < pen) {
        pen = o;
        // the normal points from a to b
        const s = dxc * ax + dzc * az >= 0 ? 1 : -1;
        nx = ax * s;
        nz = az * s;
      }
    }
  }
  // where they touch: the corners inside the other car (or halfway between them), for sparks and spin
  let px = 0;
  let pz = 0;
  let pn = 0;
  for (const v of A) if (inBox(b, v[0], v[1])) (px += v[0]), (pz += v[1]), pn++;
  for (const v of B) if (inBox(a, v[0], v[1])) (px += v[0]), (pz += v[1]), pn++;
  const cx = pn ? px / pn : a.x + dxc / 2;
  const cz = pn ? pz / pn : a.z + dzc / 2;
  const ma = a.spec.mass;
  const mb = b.spec.mass;
  // push apart: most of the overlap each step (smooth at 120 Hz, never sinking in)
  const corr = Math.max(0, pen - 0.01) * 0.85;
  a.x -= nx * corr * (mb / (ma + mb));
  a.z -= nz * corr * (mb / (ma + mb));
  b.x += nx * corr * (ma / (ma + mb));
  b.z += nz * corr * (ma / (ma + mb));
  a.rub = b.rub = 0.12;
  a.rubX = b.rubX = cx;
  a.rubZ = b.rubZ = cz;
  // sliding along each other: a little friction, no shove
  const tx = -nz;
  const tz = nx;
  const rt = (b.vx - a.vx) * tx + (b.vz - a.vz) * tz;
  const f = rt * 0.04;
  a.vx += (tx * f * mb) / (ma + mb);
  a.vz += (tz * f * mb) / (ma + mb);
  b.vx -= (tx * f * ma) / (ma + mb);
  b.vz -= (tz * f * ma) / (ma + mb);
  const rv = (b.vx - a.vx) * nx + (b.vz - a.vz) * nz;
  if (rv >= 0) return;
  const power = -rv;
  // a soft touch just stops them closing; a real hit bounces a little
  const e = power > 6 ? 0.3 : 0;
  const j = (-(1 + e) * rv) / (1 / ma + 1 / mb);
  a.vx -= (j * nx) / ma;
  a.vz -= (j * nz) / ma;
  b.vx += (j * nx) / mb;
  b.vz += (j * nz) / mb;
  if (power > 2.5) {
    // spin: the push's angular impulse about each car's centre (a nudge on the rear corner turns a car most,
    // a hit square on the bumper or through the middle hardly at all); gentle taps fade in
    const k = Math.min(1, (power - 2.5) / 5);
    spinFrom(a, [cx, cz], -nx, -nz, j * k);
    spinFrom(b, [cx, cz], nx, nz, j * k);
  }
  if (power > 9) {
    crash(R, a, power * 0.6);
    crash(R, b, power * 0.6);
  }
  if (power > 5) R.ev.push({ t: "bump", a: a.id, b: b.id, power, x: cx, z: cz });
}

/** Knock spin: how strongly a hit turns a car (1 = a rigid box on ice; tyres take most of it), the most a
 *  knock can spin a car (rad/s) and how fast that fades: a hard rear-corner hit turns a car ~40–60°, not round. */
const SPIN_K = 0.5;
const KW_MAX = 2.6;
const KW_FADE = 2.8;

function spinFrom(c: Car, at: [number, number], nx: number, nz: number, j: number) {
  const rx = at[0] - c.x;
  const rz = at[1] - c.z;
  // angular impulse r × J about the vertical axis, over the body's moment of inertia (a box of 2hl × 2hw).
  // Heading h grows toward the car's left ((cos h, −sin h)), so a push that makes the struck point move along
  // the push gives rz·nx − rx·nz > 0 (the rear swings away from whoever hit it)
  const tq = rz * nx - rx * nz;
  const I = (c.spec.mass * (4 * c.spec.hl * c.spec.hl + 4 * c.spec.hw * c.spec.hw)) / 12;
  const dw = (tq * j * SPIN_K) / I;
  c.kw = clamp(c.kw + dw, -KW_MAX, KW_MAX);
  c.kg = Math.max(c.kg, Math.min(0.7, Math.abs(dw) * 0.3));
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
  easy: { pace: 0.5, line: 0.45, react: 0.7, drift: 0.6, mistakes: 0.012 },
  medium: { pace: 0.66, line: 0.75, react: 0.9, drift: 0.8, mistakes: 0.005 },
  hard: { pace: 0.8, line: 0.95, react: 1, drift: 1, mistakes: 0.002 },
};

export type Bot = { skill: BotSkill; lane: number; wobble: number; rand: () => number };

/** A bot drives like a person would: it looks ahead along the road, aims for its lane, drifts the bends
 *  (steering by where the car is going, as you do when you watch the screen) and holds back on the straights
 *  by its skill. */
export function botInput(R: Race, c: Car, b: Bot): Input {
  const T = R.T;
  const S = T.S;
  const n = S.length;
  const sp = speedOf(c);
  const tgt = S[(c.ti + Math.round(10 + sp * 0.5)) % n];
  let kMax = 0;
  let kSum = 0;
  for (let k = 8; k < 44; k += 4) {
    const kk = S[(c.ti + k) % n].k;
    kMax = Math.max(kMax, Math.abs(kk));
    kSum += kk;
  }
  // the racing line: a little to the inside of the bend ahead
  // (cutting to the inside of a drifting bend proved slower than holding a lane: the drift already tightens the line)
  const inside = 0 * kSum;
  const off = clamp(b.lane * (1 - Math.abs(inside) / T.hw) + inside, -T.hw + 1.5, T.hw - 1.5);
  const tx = tgt.x + tgt.nx * off;
  const tz = tgt.z + tgt.nz * off;
  const want = Math.atan2(tx - c.x, tz - c.z);
  const vdir = sp > 3 ? Math.atan2(c.vx, c.vz) : c.h;
  let err = wrapA(want - (c.drifting ? vdir : c.h));
  if (b.rand() < b.skill.mistakes) b.wobble = (b.rand() - 0.5) * 1.4;
  b.wobble *= 0.97;
  err += b.wobble * 0.25;
  const bend = kMax > 1 / 70;
  // how fast it dares to go: its pace on the straights, less into a tight bend it won't drift
  const drifts = b.skill.drift > 0.5 || b.lane > 0 === b.rand() < b.skill.drift;
  // into a bend: a drift speed that depends on skill, or the grip limit if it won't drift this one
  const vMax = bend ? (drifts ? 56 * b.skill.pace - 8 : Math.sqrt((15 * c.spec.grip) / Math.max(kMax, 1e-3))) : c.spec.top;
  const target = Math.min(c.spec.top * (0.5 + b.skill.pace * 0.6), vMax * (0.85 + b.skill.pace * 0.2));
  return {
    steer: clamp(err * 2.2 * b.skill.react, -1, 1),
    throttle: sp < target ? 1 : sp < target * 1.05 ? 0.4 : 0,
    brake: sp > target * 1.15 ? 0.7 : 0,
    drift: bend && drifts && sp > 15,
    nitro: c.nitro > 0.55 && !bend,
  };
}

export const kmh = (ms: number) => Math.round(ms * 3.6);
export { KERB };
