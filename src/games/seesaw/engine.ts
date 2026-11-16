/**
 * Seesaw: a co-op balancing game for two. Two friends share planks balanced on pivots: drop onto one end and
 * the other end flings your partner up; stand on the same side and the plank tips. Collect every treat on the
 * screen. Deterministic fixed-step physics (same input, same result), y grows UP, 1 unit ≈ one body height.
 *
 * A level is one screen, WORLD_W × WORLD_H units. Things in it:
 *   plats   boxes you stand on (kind: ground, ice = slippery, bounce = throws you up), some bob or slide
 *   planks  seesaws: a pivot point and a half length; weight on one side tips them, a landing swings them
 *           hard and whoever rides the end that comes up is launched when the plank hits its stop
 *   hz      hazards (spikes, brambles, hot hobs that switch on and off): touching one sends you back
 *   treats  collect them all (either player) to finish
 * Falling below the bottom also sends you back to your spawn.
 */

export const STEP = 1 / 60;
export const WORLD_W = 24;
export const WORLD_H = 13.5;
export const G = 34;
export const WALK = 5.4;
export const ACCEL = 42;
export const AIR_ACCEL = 26;
export const JUMP = 12.2;
export const SLAM = 19;
export const BOUNCE = 17.5;
export const PW = 0.8;
export const PH = 1.0;
export const MAX_FALL = 26;
/** Plank surface sits this far above the pivot line. */
export const THICK = 0.18;
const COYOTE = 0.08;
const BUFFER = 0.1;
/** Landing speed → spin, and spin → launch speed. */
export const KL = 1.12;
export const LAUNCH_MIN = 5;
export const LAUNCH_MAX = 20;
const PLANK_MASS = 1.4;
const DAMP = 0.9;
const SLIDE = 0.5;
const FLIP_MIN = 6;
const SLIDE_ICE = 0.14;
const RESPAWN = 0.7;
/** Highest step you walk up without jumping. */
const STEP_UP = 0.75;

export type Input = { left: boolean; right: boolean; jump: boolean; down: boolean };
export const NO_INPUT: Input = { left: false, right: false, jump: false, down: false };

/** A slow back-and-forth: amplitude in x and y, period in seconds, phase 0–1. */
export type Bob = { ax: number; ay: number; p: number; ph: number };
export type PlatKind = "ground" | "ice" | "bounce";
export type Plat = { x: number; y: number; w: number; h: number; kind: PlatKind; bob?: Bob };
/** A weight that sits on a plank (crate, snowman, jar) at offset s, mass in player units. */
export type Crate = { s: number; m: number };
export type PlankDef = { x: number; y: number; L: number; max: number; a0?: number; crates?: Crate[]; bob?: Bob; ice?: boolean };
/** A hazard box; with p it's on for duty × p seconds of every p (a hob), starting at phase ph. */
export type Hazard = { x: number; y: number; w: number; h: number; p?: number; duty?: number; ph?: number };

export type LevelDef = {
  id: string;
  world: number;
  plats: Plat[];
  planks: PlankDef[];
  treats: [number, number][];
  spawn: [[number, number], [number, number]];
  hz?: Hazard[];
  /** Bot's time to clear, seconds: stars come from it. */
  par: number;
};

/** flip: a landing swinging the plank to its other stop (dir −1/+1, angular speed, launch speed it gives). */
export type Plank = { d: PlankDef; px: number; py: number; a: number; w: number; pa: number; hit: number; flip: { dir: number; ws: number; v: number } | null };

export type Body = {
  x: number; // centre
  y: number; // feet
  vx: number;
  vy: number;
  face: 1 | -1;
  /** What we stand on: plat index, plank index (offset s along it) or nothing. */
  on: { k: "plat"; i: number } | { k: "plank"; i: number; s: number } | null;
  coyote: number;
  buffer: number;
  wasJump: boolean;
  slam: boolean;
  /** Launched by a plank or a bounce: letting go of jump doesn't cut the flight. */
  thrown: boolean;
  /** Back at the spawn when this reaches 0 (while > 0 the body is out of play). */
  out: number;
  sx: number;
  sy: number;
  /** Plank landings so far, and the last one's speed (online: the partner's device replays them). */
  ln: number;
  lv: number;
};

export type Event = "treat" | "land" | "launch" | "bounce" | "splash" | "ouch" | "slam" | "jump" | "win";

export type Game = {
  lv: LevelDef;
  t: number;
  p: [Body, Body];
  planks: Plank[];
  got: boolean[];
  /** Times someone fell or got hurt. */
  falls: number;
  events: Event[];
  /** Who launched last: player index or -1. */
  launched: number;
  done: boolean;
  /** Online: the one friend this device steers and judges (treats, hazards, falls); the other is played from reports. */
  only?: number;
};

const bobAt = (b: Bob | undefined, t: number): [number, number] => {
  if (!b) return [0, 0];
  const k = Math.sin(((t / b.p + b.ph) % 1) * Math.PI * 2);
  return [b.ax * k, b.ay * k];
};

export function platAt(p: Plat, t: number): Plat {
  if (!p.bob) return p;
  const [dx, dy] = bobAt(p.bob, t);
  return { ...p, x: p.x + dx, y: p.y + dy };
}

export const hazardOn = (h: Hazard, t: number) => !h.p || ((t / h.p + (h.ph ?? 0)) % 1) < (h.duty ?? 0.5);

function body(x: number, y: number): Body {
  return { x, y, vx: 0, vy: 0, face: 1, on: null, coyote: 0, buffer: 0, wasJump: false, slam: false, thrown: false, out: 0, sx: x, sy: y, ln: 0, lv: 0 };
}

export function newGame(lv: LevelDef): Game {
  const planks = lv.planks.map((d) => {
    const [dx, dy] = bobAt(d.bob, 0);
    return { d, px: d.x + dx, py: d.y + dy, a: d.a0 ?? 0, w: 0, pa: d.a0 ?? 0, hit: 0, flip: null };
  });
  return {
    lv,
    t: 0,
    p: [body(lv.spawn[0][0], lv.spawn[0][1]), body(lv.spawn[1][0], lv.spawn[1][1])],
    planks,
    got: lv.treats.map(() => false),
    falls: 0,
    events: [],
    launched: -1,
    done: false,
  };
}

/** A point on a plank's top surface at offset s. */
export function surface(k: Plank, s: number): [number, number] {
  const c = Math.cos(k.a);
  const sn = Math.sin(k.a);
  return [k.px + s * c - THICK * sn, k.py + s * sn + THICK * c];
}

/** Signed height of (x, y) above a plank's top line, and its offset along the plank. */
function rel(k: Plank, a: number, px: number, py: number, x: number, y: number): [number, number] {
  const c = Math.cos(a);
  const sn = Math.sin(a);
  const dx = x - px;
  const dy = y - py;
  return [dx * c + dy * sn, -dx * sn + dy * c - THICK];
}

const riders = (g: Game, i: number) => g.p.filter((b) => b.out <= 0 && b.on?.k === "plank" && b.on.i === i);

function stepPlank(g: Game, k: Plank, i: number) {
  const d = k.d;
  k.pa = k.a;
  const [bx, by] = bobAt(d.bob, g.t);
  k.px = d.x + bx;
  k.py = d.y + by;
  const on = riders(g, i);
  let moment = 0; // Σ m·s
  let inertia = (PLANK_MASS * d.L * d.L) / 3;
  for (const b of on) {
    const s = (b.on as { s: number }).s;
    moment += s;
    inertia += s * s;
  }
  for (const c of d.crates ?? []) {
    moment += c.m * c.s;
    inertia += c.m * c.s * c.s;
  }
  if (k.hit > 0) k.hit -= STEP;
  if (k.flip) {
    // a landing swings it over to the other stop, whatever the weights say
    const f = k.flip;
    k.w = f.dir * f.ws;
    k.a += k.w * STEP;
    if (k.a * f.dir >= d.max) {
      k.a = f.dir * d.max;
      for (const b of on) {
        const s = (b.on as { s: number }).s;
        if (f.dir * s <= 0.3) continue; // only the end that came up throws
        const v = Math.min(LAUNCH_MAX, Math.max(LAUNCH_MIN, f.v * (Math.abs(s) / d.L)));
        b.on = null;
        b.vy = v;
        b.vx = 0;
        b.thrown = true;
        b.slam = false;
        b.coyote = 0;
        b.buffer = 0;
        g.launched = g.p.indexOf(b);
        g.events.push("launch");
      }
      k.flip = null;
      k.w = 0;
      k.hit = 0.25;
    }
    return;
  }
  // weight on the right (+s) pulls the right end down (−a); an empty plank slowly levels itself
  let torque = -moment * G * Math.cos(k.a);
  if (on.length === 0 && !(d.crates ?? []).length) torque += -k.a * 6 * inertia;
  k.w += (torque / inertia - DAMP * k.w) * STEP;
  k.a += k.w * STEP;
  if (Math.abs(k.a) > d.max) {
    k.a = Math.sign(k.a) * d.max;
    k.w = 0;
  }
}

function solidHit(g: Game, b: Body, plats: Plat[]): number {
  for (let i = 0; i < plats.length; i++) {
    const p = plats[i];
    if (b.x + PW / 2 > p.x && b.x - PW / 2 < p.x + p.w && b.y + PH > p.y - p.h && b.y < p.y) return i;
  }
  return -1;
}

function respawn(g: Game, b: Body, ev: Event) {
  if (b.out > 0) return;
  b.out = RESPAWN;
  b.on = null;
  b.vx = 0;
  b.vy = 0;
  g.falls++;
  g.events.push(ev);
}

function stepBody(g: Game, b: Body, inp: Input, plats: Plat[], prevPlats: Plat[]) {
  if (b.out > 0) {
    b.out -= STEP;
    if (b.out <= 0) {
      b.x = b.sx;
      b.y = b.sy;
      b.vx = 0;
      b.vy = 0;
      b.on = null;
      b.thrown = false;
      b.slam = false;
    }
    return;
  }
  const dir = (inp.right ? 1 : 0) - (inp.left ? 1 : 0);
  if (dir) b.face = dir as 1 | -1;
  const jumpPress = inp.jump && !b.wasJump;
  b.wasJump = inp.jump;
  if (jumpPress) b.buffer = BUFFER;
  else if (b.buffer > 0) b.buffer -= STEP;

  // ---- riding a plank: move along it
  if (b.on?.k === "plank") {
    const k = g.planks[b.on.i];
    const ice = !!k.d.ice;
    const slide = Math.abs(k.a) > (ice ? SLIDE_ICE : SLIDE);
    const acc = ice ? ACCEL * 0.3 : ACCEL;
    const target = dir * WALK;
    if (dir) b.vx += Math.sign(target - b.vx) * Math.min(Math.abs(target - b.vx), acc * STEP);
    else if (!slide) b.vx -= Math.sign(b.vx) * Math.min(Math.abs(b.vx), acc * STEP * (ice ? 0.35 : 1));
    if (slide) b.vx += -Math.sign(k.a) * G * Math.sin(Math.abs(k.a)) * (ice ? 0.55 : 0.35) * STEP;
    let s = b.on.s + b.vx * STEP;
    const L = k.d.L;
    if (Math.abs(s) > L - 0.25 && Math.sign(s) !== dir && !dir) {
      // a little lip at each end: sliding stops there, walking on carries you off
      s = Math.sign(s) * (L - 0.25);
      b.vx = 0;
    }
    if (Math.abs(s) > L + 0.45) {
      const [x, y] = surface(k, Math.sign(s) * L);
      b.x = x + Math.sign(s) * 0.12;
      b.y = y;
      b.on = null;
      b.coyote = COYOTE;
      b.vy = Math.min(0, k.w * Math.sign(s) * L);
    } else {
      const [x, y] = surface(k, s);
      const ox = b.x;
      const oy = b.y;
      b.x = x;
      b.y = y;
      const hit = solidHit(g, b, plats);
      if (hit >= 0 && plats[hit].y - y <= STEP_UP && plats[hit].y - y > -0.3) {
        // a low step: up onto the box
        b.y = plats[hit].y;
        b.on = { k: "plat", i: hit };
      } else if (hit >= 0) {
        b.x = ox;
        b.y = oy;
        b.vx = 0;
      } else b.on.s = s;
      b.coyote = COYOTE;
    }
  } else if (b.on?.k === "plat") {
    // ---- on a box: carried by its bob
    const p = plats[b.on.i];
    const q = prevPlats[b.on.i];
    b.x += p.x - q.x;
    b.y = p.y;
    const ice = p.kind === "ice";
    const acc = ice ? ACCEL * 0.3 : ACCEL;
    const target = dir * WALK;
    if (dir) b.vx += Math.sign(target - b.vx) * Math.min(Math.abs(target - b.vx), acc * STEP);
    else b.vx -= Math.sign(b.vx) * Math.min(Math.abs(b.vx), acc * STEP * (ice ? 0.3 : 1));
    b.x += b.vx * STEP;
    b.coyote = COYOTE;
    // a plank just above our feet: step onto it; one cutting through our body: a wall (never walk under it).
    // Online the partner gets onto planks only from their reports (follow.ts), never by itself here.
    const replayed = g.only !== undefined && g.p[g.only] !== b;
    for (let i = 0; i < g.planks.length && !replayed; i++) {
      const k = g.planks[i];
      const [sa, h] = rel(k, k.a, k.px, k.py, b.x, b.y);
      if (Math.abs(sa) > k.d.L + 0.2) continue;
      if (h < 0.02 && h > -STEP_UP) {
        landPlank(g, b, i, Math.max(-k.d.L, Math.min(k.d.L, sa)), true);
        return;
      }
      if (h <= -STEP_UP && h > -PH - 0.2) {
        b.x -= b.vx * STEP;
        b.vx = 0;
      }
    }
    // walked off the edge?
    if (b.x + PW / 2 < p.x || b.x - PW / 2 > p.x + p.w) {
      b.on = null;
      b.vy = 0;
    } else {
      const hit = solidHit(g, b, plats);
      if (hit >= 0 && hit !== b.on.i) {
        const o = plats[hit];
        if (o.y - b.y <= STEP_UP && o.y - b.y > 0) {
          b.y = o.y;
          b.on = { k: "plat", i: hit };
        } else {
          b.x = b.vx > 0 ? o.x - PW / 2 - 0.001 : o.x + o.w + PW / 2 + 0.001;
          b.vx = 0;
        }
      }
    }
  } else {
    // ---- in the air
    const target = dir * WALK;
    if (dir) b.vx += Math.sign(target - b.vx) * Math.min(Math.abs(target - b.vx), AIR_ACCEL * STEP);
    else if (!b.thrown) b.vx -= Math.sign(b.vx) * Math.min(Math.abs(b.vx), AIR_ACCEL * 0.4 * STEP);
    if (b.coyote > 0) b.coyote -= STEP;
    if (inp.down && !b.slam && b.vy < 6) {
      b.slam = true;
      b.vy = -SLAM;
      b.vx *= 0.3;
      g.events.push("slam");
    }
    const grav = !b.thrown && !inp.jump && b.vy > 0 ? G * 1.9 : G;
    b.vy = Math.max(-MAX_FALL, b.vy - grav * STEP);
    if (b.slam) b.vy = Math.min(b.vy, -SLAM);
    // x, then y, against boxes
    const ox = b.x;
    const oy = b.y;
    b.x += b.vx * STEP;
    let hit = solidHit(g, b, plats);
    if (hit >= 0) {
      const o = plats[hit];
      b.x = ox < o.x + o.w / 2 ? o.x - PW / 2 - 0.001 : o.x + o.w + PW / 2 + 0.001;
      b.vx = 0;
    }
    b.x = Math.max(PW / 2, Math.min(WORLD_W - PW / 2, b.x));
    b.y += b.vy * STEP;
    hit = solidHit(g, b, plats);
    if (hit >= 0) {
      const o = plats[hit];
      const q = prevPlats[hit];
      if (b.vy <= 0 && oy >= q.y - 0.05) landPlat(g, b, hit, o);
      else if (b.vy > 0) {
        b.y = o.y - o.h - PH - 0.001;
        b.vy = 0;
      }
    }
    // planks (one-way, from above)
    if (b.on === null && b.vy <= 0 && (g.only === undefined || g.p[g.only] === b)) {
      for (let i = 0; i < g.planks.length; i++) {
        const k = g.planks[i];
        const [s0, h0] = rel(k, k.pa, k.px, k.py, ox, oy);
        const [s1, h1] = rel(k, k.a, k.px, k.py, b.x, b.y);
        if (h0 >= -0.12 && h1 < 0.02 && Math.abs(s1) <= k.d.L + 0.4 && Math.abs(s0) <= k.d.L + 0.8) {
          landPlank(g, b, i, Math.max(-k.d.L - 0.4, Math.min(k.d.L + 0.4, s1)));
          break;
        }
      }
    }
  }

  // ---- jump
  if (b.buffer > 0 && (b.on || b.coyote > 0)) {
    b.buffer = 0;
    b.coyote = 0;
    let base = 0;
    if (b.on?.k === "plank") {
      const k = g.planks[b.on.i];
      base = Math.max(0, k.w * b.on.s);
      // pushing off kicks the plank a little
      k.w -= (b.on.s * JUMP * 0.25) / ((PLANK_MASS * k.d.L * k.d.L) / 3 + b.on.s * b.on.s);
    }
    b.on = null;
    b.vy = JUMP + base;
    b.thrown = false;
    b.slam = false;
    g.events.push("jump");
  }

  if (b.y < -1.5 && (g.only === undefined || g.p[g.only] === b)) respawn(g, b, "splash");
}

function landPlat(g: Game, b: Body, i: number, o: Plat) {
  const v = -b.vy;
  b.y = o.y;
  b.thrown = false;
  if (o.kind === "bounce") {
    b.vy = BOUNCE + (b.slam ? 3 : 0);
    b.slam = false;
    b.thrown = true;
    b.on = null;
    b.coyote = 0;
    b.buffer = 0;
    g.events.push("bounce");
    return;
  }
  b.vy = 0;
  b.slam = false;
  b.on = { k: "plat", i };
  if (v > 8) g.events.push("land");
}

export function landPlank(g: Game, b: Body, i: number, s: number, step = false) {
  const k = g.planks[i];
  const v = step ? 0 : -b.vy;
  b.ln++;
  b.lv = v;
  const was = b.slam;
  b.on = { k: "plank", i, s };
  b.vy = 0;
  b.thrown = false;
  b.slam = false;
  const [x, y] = surface(k, s);
  b.x = x;
  b.y = y;
  // a real landing out on one side swings the plank over to that side; the other end throws whoever rides it
  const dir = -Math.sign(s);
  if (v >= FLIP_MIN && Math.abs(s) > 0.6 && k.a * dir < k.d.max - 0.02) {
    const room = k.d.max - k.a * dir; // how far it has to swing
    const ws = Math.max(3.5, Math.min(11, (v * Math.abs(s)) / k.d.L * 0.55));
    const pow = v * KL * (0.6 + (0.4 * Math.abs(s)) / k.d.L);
    k.flip = { dir, ws, v: pow * Math.min(1, 0.55 + room / (2 * k.d.max)) };
  } else if (v > 3) k.w += dir * Math.min(1.5, v * 0.08);
  g.events.push(was ? "slam" : "land");
}

export function step(g: Game, inp: [Input, Input]) {
  g.events = [];
  if (g.done) return;
  const prevPlats = g.lv.plats.map((p) => platAt(p, g.t));
  g.t += STEP;
  const plats = g.lv.plats.map((p) => platAt(p, g.t));
  for (let i = 0; i < g.planks.length; i++) stepPlank(g, g.planks[i], i);
  stepBody(g, g.p[0], inp[0], plats, prevPlats);
  stepBody(g, g.p[1], inp[1], plats, prevPlats);
  for (const b of g.p) {
    if (b.out > 0) continue;
    if (g.only !== undefined && g.p[g.only] !== b) continue;
    for (const h of g.lv.hz ?? []) {
      if (hazardOn(h, g.t) && b.x + PW / 2 > h.x && b.x - PW / 2 < h.x + h.w && b.y + PH > h.y && b.y < h.y + h.h) respawn(g, b, "ouch");
    }
    if (b.out > 0) continue;
    const cy = b.y + PH / 2;
    g.lv.treats.forEach(([tx, ty], i) => {
      if (!g.got[i] && Math.abs(b.x - tx) < 0.75 && Math.abs(cy - ty) < 0.8) {
        g.got[i] = true;
        g.events.push("treat");
      }
    });
  }
  if (g.got.every(Boolean)) {
    g.done = true;
    g.events.push("win");
  }
}

export const gotCount = (g: Game) => g.got.filter(Boolean).length;
/** Treats collected as bits (online), and joining the partner's into ours. */
export const treatMask = (g: Game) => g.got.reduce((m, v, i) => (v ? m | (1 << i) : m), 0);
export function joinTreats(g: Game, mask: number) {
  g.got.forEach((v, i) => {
    if (!v && mask & (1 << i)) g.got[i] = true;
  });
}
/** 3 stars at par × 1.5 (+4 s), 2 at par × 3 (+8 s), else 1. */
export function starsFor(lv: LevelDef, t: number): number {
  if (t <= lv.par * 1.5 + 4) return 3;
  if (t <= lv.par * 3 + 8) return 2;
  return 1;
}
