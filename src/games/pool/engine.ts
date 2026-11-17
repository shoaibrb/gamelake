/**
 * Pool: the table, the balls and the physics. Pure and deterministic (no browser APIs, no Math.random, no
 * trig inside the simulation), so the page, the bots and later the online table all get the same result.
 *
 * Units are metres and seconds. The table is a 9-foot table: playing surface 2.54 × 1.27, centre at 0,0, x along
 * the length (head string on the −x side, the rack on +x), y across. Balls are 57.15 mm.
 *
 * Each ball has a position, a velocity and a spin (wx, wy, wz). On the cloth a ball first slides (friction
 * pulls the contact point to rest, which is how draw and follow work), then rolls; wz is side spin and only
 * matters off the cushions and in ball-to-ball throw. Collisions are impulses: ball to ball with throw, ball to
 * cushion with the cushion nose as line segments (the pocket jaws are segments too), and a ball whose centre
 * goes past a pocket's mouth line into its throat drops.
 */

export const R = 0.028575;
export const HALF_L = 1.27;
export const HALF_W = 0.635;
const G = 9.81;
const MU_SLIDE = 0.2;
const MU_ROLL = 0.01;
const MU_SPIN = 0.044;
const E_BALL = 0.95;
const MU_BALL = 0.06;
const MU_CUSH = 0.2;
export const DT = 1 / 1000;
const STOP_V = 0.004;

export type Vec = { x: number; y: number };
export type Ball = {
  id: number; // 0 = cue ball, 1–15
  x: number;
  y: number;
  vx: number;
  vy: number;
  wx: number;
  wy: number;
  wz: number;
  /** in a pocket (index) or on the table (-1) */
  pocket: number;
};

export type Seg = { ax: number; ay: number; bx: number; by: number; nx: number; ny: number };
export type Pocket = {
  /** centre of the hole, for the picture */
  x: number;
  y: number;
  r: number;
  /** a ball drops when it is this far past the mouth line along `dx,dy` */
  mx: number;
  my: number;
  dx: number;
  dy: number;
  /** half the mouth's width, measured across `dx,dy` */
  half: number;
  side: boolean;
};

/**
 * The cushions and pockets are measured off the table model the page draws (public/pool/table.glb, scaled so its
 * cushion noses sit on ±HALF_L, ±HALF_W), so a ball bounces exactly where the cushion is seen. Every cushion is its
 * nose line plus a short rounded end and a straight jaw into the pocket.
 */
const CORNER_END = 1.1634; // where a long cushion's nose stops at a corner pocket (x)
const CORNER_END_Y = 0.5308; // where a short cushion's nose stops at a corner pocket (y)
const SIDE_END = 0.0843; // where a long cushion's nose stops at a side pocket (|x|)
/** a cushion end, in the (+,+) corner's frame: nose end → rounded edge → jaw end at the rail */
export const LONG_JAW: [number, number][] = [[CORNER_END, HALF_W], [1.1738, 0.6393], [1.2041, 0.6718]];
export const SHORT_JAW: [number, number][] = [[HALF_L, CORNER_END_Y], [1.2744, 0.5409], [1.3067, 0.5704]];
export const SIDE_JAW: [number, number][] = [[SIDE_END, HALF_W], [0.0758, 0.641], [0.0673, 0.6712]];

function seg(ax: number, ay: number, bx: number, by: number, into: Vec): Seg {
  // the normal points into the playing area (towards `into`)
  let nx = -(by - ay);
  let ny = bx - ax;
  const l = Math.sqrt(nx * nx + ny * ny);
  nx /= l;
  ny /= l;
  if ((into.x - ax) * nx + (into.y - ay) * ny < 0) {
    nx = -nx;
    ny = -ny;
  }
  return { ax, ay, bx, by, nx, ny };
}

/** The cushion noses and pocket jaws, and the six pockets. */
export function buildTable(): { segs: Seg[]; pockets: Pocket[] } {
  const segs: Seg[] = [];
  const pockets: Pocket[] = [];
  const centre = { x: 0, y: 0 };
  const line = (pts: [number, number][], sx: number, sy: number, into: Vec) => {
    for (let i = 0; i + 1 < pts.length; i++) segs.push(seg(sx * pts[i][0], sy * pts[i][1], sx * pts[i + 1][0], sy * pts[i + 1][1], into));
  };
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      // the jaws face the pocket's mouth: their normals point back towards the middle of the mouth
      const mx = (sx * CORNER_END + sx * HALF_L) / 2;
      const my = (sy * HALF_W + sy * CORNER_END_Y) / 2;
      line(LONG_JAW, sx, sy, { x: mx - sx * 0.05, y: my - sy * 0.05 });
      line(SHORT_JAW, sx, sy, { x: mx - sx * 0.05, y: my - sy * 0.05 });
      // the mouth runs from one cushion's end to the other's; the ball drops past it, across the diagonal
      const ax = HALF_L - CORNER_END;
      const ay = HALF_W - CORNER_END_Y;
      const l = Math.sqrt(ax * ax + ay * ay);
      pockets.push({ x: sx * 1.2524, y: sy * 0.6199, r: 0.066, mx, my, dx: (sx * ay) / l, dy: (sy * ax) / l, half: l / 2, side: false });
    }
  }
  for (const sy of [-1, 1]) {
    line(SIDE_JAW, 1, sy, { x: 0, y: sy * HALF_W });
    line(SIDE_JAW, -1, sy, { x: 0, y: sy * HALF_W });
    pockets.push({ x: 0, y: sy * 0.6732, r: 0.0667, mx: 0, my: sy * HALF_W, dx: 0, dy: sy, half: SIDE_END, side: true });
  }
  // the cushions themselves: two halves of each long rail, and the two short rails
  for (const sy of [-1, 1]) {
    segs.push(seg(-CORNER_END, sy * HALF_W, -SIDE_END, sy * HALF_W, centre));
    segs.push(seg(SIDE_END, sy * HALF_W, CORNER_END, sy * HALF_W, centre));
  }
  for (const sx of [-1, 1]) segs.push(seg(sx * HALF_L, -CORNER_END_Y, sx * HALF_L, CORNER_END_Y, centre));
  return { segs, pockets };
}

export const TABLE = buildTable();

/** Head string (the kitchen line) and the foot spot. */
export const HEAD_X = -HALF_L / 2;
export const FOOT_X = HALF_L / 2;

export function newBall(id: number, x: number, y: number): Ball {
  return { id, x, y, vx: 0, vy: 0, wx: 0, wy: 0, wz: 0, pocket: -1 };
}

/** A tiny deterministic random (mulberry32), for the rack order. */
export function rng(seed: number) {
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
 * The 8-ball rack: apex on the foot spot, the 8 in the middle of the third row, a solid and a stripe in the two
 * back corners, the rest shuffled from `seed`. Balls touch (a hair apart so the break spreads cleanly).
 */
export function rack8(seed: number): Ball[] {
  const rand = rng(seed);
  const solids = [1, 2, 3, 4, 5, 6, 7];
  const stripes = [9, 10, 11, 12, 13, 14, 15];
  const shuffle = (a: number[]) => {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
  };
  shuffle(solids);
  shuffle(stripes);
  const swap = rand() < 0.5;
  const cornerA = swap ? stripes.pop()! : solids.pop()!;
  const cornerB = swap ? solids.pop()! : stripes.pop()!;
  const rest = [...solids, ...stripes];
  shuffle(rest);
  const balls: Ball[] = [newBall(0, HEAD_X, 0)];
  const d = 2 * R + 0.0002;
  const rowX = d * 0.8660254037844386; // sqrt(3)/2
  for (let row = 0; row < 5; row++) {
    for (let i = 0; i <= row; i++) {
      const x = FOOT_X + row * rowX;
      const y = (i - row / 2) * d;
      let id: number;
      if (row === 2 && i === 1) id = 8;
      else if (row === 4 && i === 0) id = cornerA;
      else if (row === 4 && i === 4) id = cornerB;
      else id = rest.pop()!;
      balls.push(newBall(id, x, y));
    }
  }
  balls.sort((a, b) => a.id - b.id);
  return balls;
}

/** What happened during one shot, in order: the rules read this. */
export type Event = (
  | { k: "ball"; a: number; b: number; v: number }
  | { k: "cush"; a: number; v: number }
  | { k: "pot"; a: number; p: number }
  | { k: "off"; a: number }
) & { t?: number };

export type Strike = {
  /** aim direction (unit vector) */
  dx: number;
  dy: number;
  /** cue speed, m/s (about 0.5 soft to 11 for a big break) */
  v: number;
  /** tip offset as a fraction of the radius: side (+ = right english) and height (+ = top) */
  side: number;
  top: number;
};

export const MAX_SPEED = 11;
export const MAX_TIP = 0.55;

/** Put the cue's hit on the cue ball: speed along the aim, a little squirt away from side english, and spin. */
export function strike(cue: Ball, s: Strike) {
  const side = Math.max(-MAX_TIP, Math.min(MAX_TIP, s.side));
  const top = Math.max(-MAX_TIP, Math.min(MAX_TIP, s.top));
  // squirt: the cue ball leaves a touch off the aim line, away from the side spin
  const sq = -side * 0.028;
  const dx = s.dx - s.dy * sq;
  const dy = s.dy + s.dx * sq;
  const l = Math.sqrt(dx * dx + dy * dy);
  const ux = dx / l;
  const uy = dy / l;
  cue.vx = ux * s.v;
  cue.vy = uy * s.v;
  // follow / draw: spin about the horizontal axis across the shot; 0.4 R above centre is natural roll
  const wh = (5 * s.v * top) / (2 * R);
  cue.wx = -uy * wh;
  cue.wy = ux * wh;
  // right english spins clockwise seen from above
  cue.wz = -(5 * s.v * side) / (2 * R);
}

/** One step of every moving ball on the cloth. */
function cloth(b: Ball, dt: number) {
  // contact point velocity: v + w × (0,0,−R)
  const ux = b.vx - R * b.wy;
  const uy = b.vy + R * b.wx;
  const us = Math.sqrt(ux * ux + uy * uy);
  const speed = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
  if (us > 0.01) {
    // sliding: friction against the slip, which also turns the spin towards rolling
    const f = MU_SLIDE * G * dt;
    const fx = (-ux / us) * f;
    const fy = (-uy / us) * f;
    // don't overshoot: the slip shrinks 3.5× as fast as the velocity changes
    const k = Math.min(1, us / (3.5 * f));
    b.vx += fx * k;
    b.vy += fy * k;
    // torque (R F_y, −R F_x) / I with I = 2/5 m R²
    b.wx += ((5 / 2) * fy * k) / R;
    b.wy += ((-5 / 2) * fx * k) / R;
  } else if (speed > 0) {
    // rolling: slow down and keep the spin matched to the roll
    const dec = MU_ROLL * G * dt;
    const ns = Math.max(0, speed - dec);
    const s = ns / speed;
    b.vx *= s;
    b.vy *= s;
    b.wx = -b.vy / R;
    b.wy = b.vx / R;
  }
  // side spin bleeds off by itself
  if (b.wz !== 0) {
    const d = ((5 * MU_SPIN * G) / (2 * R)) * dt;
    b.wz = Math.abs(b.wz) <= d ? 0 : b.wz - Math.sign(b.wz) * d;
  }
  b.x += b.vx * dt;
  b.y += b.vy * dt;
}

function moving(b: Ball): boolean {
  return b.pocket < 0 && (b.vx * b.vx + b.vy * b.vy > STOP_V * STOP_V || Math.abs(b.wz) > 2 || b.wx * b.wx + b.wy * b.wy > 4);
}

function settle(b: Ball) {
  if (b.vx * b.vx + b.vy * b.vy <= STOP_V * STOP_V) {
    // stopped on the cloth: any leftover top/back spin dies with it
    const roll = b.wx * b.wx + b.wy * b.wy;
    if (roll <= 4) {
      b.vx = b.vy = 0;
      b.wx = b.wy = 0;
    }
  }
  if (Math.abs(b.wz) <= 2 && b.vx === 0 && b.vy === 0) b.wz = 0;
}

function ballBall(a: Ball, b: Ball, events: Event[]) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const d2 = dx * dx + dy * dy;
  const min = 2 * R;
  if (d2 >= min * min || d2 === 0) return;
  const d = Math.sqrt(d2);
  const nx = dx / d;
  const ny = dy / d;
  // push apart so they only just touch
  const over = (min - d) / 2;
  a.x -= nx * over;
  a.y -= ny * over;
  b.x += nx * over;
  b.y += ny * over;
  const rvn = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
  if (rvn <= 0) return;
  // equal masses: swap the normal parts (with a little loss)
  const jn = ((1 + E_BALL) / 2) * rvn;
  a.vx -= jn * nx;
  a.vy -= jn * ny;
  b.vx += jn * nx;
  b.vy += jn * ny;
  // throw: friction between the two balls at the contact pulls their surfaces together a little
  const tx = -ny;
  const ty = nx;
  const slip = (a.vx - b.vx) * tx + (a.vy - b.vy) * ty + R * (a.wz + b.wz);
  let p = -slip / 7;
  const cap = MU_BALL * jn;
  if (p > cap) p = cap;
  if (p < -cap) p = -cap;
  a.vx += p * tx;
  a.vy += p * ty;
  b.vx -= p * tx;
  b.vy -= p * ty;
  a.wz += (5 * p) / (2 * R);
  b.wz += (5 * p) / (2 * R);
  events.push({ k: "ball", a: a.id, b: b.id, v: rvn });
}

function ballSeg(b: Ball, s: Seg, events: Event[]): boolean {
  const ex = s.bx - s.ax;
  const ey = s.by - s.ay;
  const l2 = ex * ex + ey * ey;
  let t = ((b.x - s.ax) * ex + (b.y - s.ay) * ey) / l2;
  t = t < 0 ? 0 : t > 1 ? 1 : t;
  const px = s.ax + ex * t;
  const py = s.ay + ey * t;
  const dx = b.x - px;
  const dy = b.y - py;
  const d2 = dx * dx + dy * dy;
  if (d2 >= R * R) return false;
  const d = Math.sqrt(d2);
  // the push-out direction: from the closest point (round ends at the jaw tips), or the face normal
  let nx: number;
  let ny: number;
  if (d > 1e-9 && (t === 0 || t === 1)) {
    nx = dx / d;
    ny = dy / d;
  } else {
    nx = s.nx;
    ny = s.ny;
    // the ball got past the face's centre line: still push it out the playing side
    if (dx * nx + dy * ny < 0) {
      b.x += nx * (R + d);
      b.y += ny * (R + d);
    }
  }
  const dd = Math.max(0, dx * nx + dy * ny);
  b.x += nx * (R - dd);
  b.y += ny * (R - dd);
  const vn = b.vx * nx + b.vy * ny;
  if (vn >= 0) return true;
  // cushions give back less on hard hits
  const speed = -vn;
  const e = Math.max(0.55, 0.86 - 0.03 * speed);
  b.vx -= (1 + e) * vn * nx;
  b.vy -= (1 + e) * vn * ny;
  // side spin bites on the cushion and bends the rebound
  const tx = -ny;
  const ty = nx;
  const slip = b.vx * tx + b.vy * ty - R * b.wz;
  let p = -slip / 3.5;
  const cap = MU_CUSH * (1 + e) * speed;
  if (p > cap) p = cap;
  if (p < -cap) p = -cap;
  b.vx += p * tx;
  b.vy += p * ty;
  b.wz -= (5 * p) / (2 * R);
  // top/back spin mostly survives a cushion but the roll is broken up: keep some of it
  b.wx *= 0.6;
  b.wy *= 0.6;
  events.push({ k: "cush", a: b.id, v: speed });
  return true;
}

function potted(b: Ball): number {
  const ps = TABLE.pockets;
  for (let i = 0; i < ps.length; i++) {
    const p = ps[i];
    // over the hole itself (the side holes reach a little into the bed): it drops
    const hx = b.x - p.x;
    const hy = b.y - p.y;
    const hr = p.r - 0.003;
    if (hx * hx + hy * hy < hr * hr) return i;
    const rx = b.x - p.mx;
    const ry = b.y - p.my;
    const along = rx * p.dx + ry * p.dy;
    if (along < R * 0.55) continue;
    const across = Math.abs(-rx * p.dy + ry * p.dx);
    if (across < p.half + 0.03) return i;
  }
  return -1;
}

function offTable(b: Ball): boolean {
  return Math.abs(b.x) > HALF_L + 0.14 || Math.abs(b.y) > HALF_W + 0.14;
}

export type ShotResult = { events: Event[]; steps: number };

/**
 * Run a shot until every ball stops (or `maxSteps`). `onStep` (optional) sees the balls every `every` steps,
 * for recording frames to animate.
 */
export function simulate(balls: Ball[], maxSteps = 40000, onStep?: (step: number) => void, every = 8): ShotResult {
  const events: Event[] = [];
  const segs = TABLE.segs;
  let step = 0;
  const live = balls.filter((b) => b.pocket < 0);
  for (; step < maxSteps; step++) {
    const ev0 = events.length;
    let any = false;
    for (const b of live) {
      if (b.pocket >= 0) continue;
      if (moving(b)) {
        any = true;
        cloth(b, DT);
      } else settle(b);
    }
    if (!any) break;
    // collisions: only pairs where one ball moves
    for (let i = 0; i < live.length; i++) {
      const a = live[i];
      if (a.pocket >= 0) continue;
      for (let j = i + 1; j < live.length; j++) {
        const b = live[j];
        if (b.pocket >= 0) continue;
        if (a.vx === 0 && a.vy === 0 && b.vx === 0 && b.vy === 0) continue;
        ballBall(a, b, events);
      }
    }
    for (const b of live) {
      if (b.pocket >= 0 || (b.vx === 0 && b.vy === 0)) continue;
      // only balls near the edge can touch a cushion
      if (Math.abs(b.x) < HALF_L - R * 1.2 && Math.abs(b.y) < HALF_W - R * 1.2) continue;
      const p = potted(b);
      if (p >= 0) {
        b.pocket = p;
        b.vx = b.vy = b.wx = b.wy = b.wz = 0;
        events.push({ k: "pot", a: b.id, p });
        continue;
      }
      for (const s of segs) ballSeg(b, s, events);
      if (offTable(b)) {
        b.pocket = 99;
        b.vx = b.vy = b.wx = b.wy = b.wz = 0;
        events.push({ k: "off", a: b.id });
      }
    }
    for (let i = ev0; i < events.length; i++) events[i].t = step;
    if (onStep && step % every === 0) onStep(step);
  }
  for (const b of live) if (b.pocket < 0) settle(b);
  if (onStep) onStep(step);
  return { events, steps: step };
}

export function clone(balls: Ball[]): Ball[] {
  return balls.map((b) => ({ ...b }));
}

/** Is a spot free for the cue ball (ball in hand)? */
export function spotFree(balls: Ball[], x: number, y: number, kitchen = false): boolean {
  if (Math.abs(x) > HALF_L - R || Math.abs(y) > HALF_W - R) return false;
  if (kitchen && x > HEAD_X) return false;
  for (const b of balls) {
    if (b.id === 0 || b.pocket >= 0) continue;
    const dx = b.x - x;
    const dy = b.y - y;
    if (dx * dx + dy * dy < 4 * R * R * 1.02) return false;
  }
  return true;
}

/** Put a potted ball back near the foot spot (along the long string towards the foot rail if taken). */
export function respot(balls: Ball[], id: number) {
  const b = balls.find((x) => x.id === id)!;
  for (let x = FOOT_X; x < HALF_L - R; x += 0.002) {
    if (spotFree(balls, x, 0)) {
      Object.assign(b, newBall(id, x, 0));
      return;
    }
  }
  for (let x = FOOT_X; x > -HALF_L + R; x -= 0.002) {
    if (spotFree(balls, x, 0)) {
      Object.assign(b, newBall(id, x, 0));
      return;
    }
  }
}

/** Where a ray from (x,y) along (dx,dy) first meets a ball (excluding `skip`) or a cushion, for the aim line. */
export function castAim(balls: Ball[], x: number, y: number, dx: number, dy: number, skip = 0) {
  let best = Infinity;
  let hit: Ball | null = null;
  for (const b of balls) {
    if (b.id === skip || b.pocket >= 0) continue;
    // where the moving ball's centre comes within 2R of b's centre
    const fx = b.x - x;
    const fy = b.y - y;
    const t = fx * dx + fy * dy;
    if (t <= 0) continue;
    const c2 = fx * fx + fy * fy - t * t;
    const r2 = 4 * R * R;
    if (c2 > r2) continue;
    const d = t - Math.sqrt(r2 - c2);
    if (d < best) {
      best = d;
      hit = b;
    }
  }
  // the cushion lines, moved in by R
  let wall = Infinity;
  let wn: Vec = { x: 0, y: 0 };
  const lim = [
    { n: { x: 1, y: 0 }, c: -HALF_L + R },
    { n: { x: -1, y: 0 }, c: -(HALF_L - R) },
    { n: { x: 0, y: 1 }, c: -HALF_W + R },
    { n: { x: 0, y: -1 }, c: -(HALF_W - R) },
  ];
  for (const w of lim) {
    const den = dx * w.n.x + dy * w.n.y;
    if (den >= 0) continue;
    // a ball resting against a cushion and aimed into it hits at once (t is 0 or a hair below): never skip that cushion
    const t = Math.max(0, (w.c - (x * w.n.x + y * w.n.y)) / den);
    if (t < wall) {
      wall = t;
      wn = w.n;
    }
  }
  if (hit && best < wall) {
    const gx = x + dx * best;
    const gy = y + dy * best;
    // the object ball goes off along the line of centres; the cue ball along the tangent
    let ox = hit.x - gx;
    let oy = hit.y - gy;
    const ol = Math.sqrt(ox * ox + oy * oy);
    ox /= ol;
    oy /= ol;
    const dot = dx * ox + dy * oy;
    let cx = dx - ox * dot;
    let cy = dy - oy * dot;
    const cl = Math.sqrt(cx * cx + cy * cy);
    if (cl > 1e-6) {
      cx /= cl;
      cy /= cl;
    }
    return { kind: "ball" as const, dist: best, gx, gy, ball: hit, ox, oy, cx, cy, cut: dot };
  }
  const gx = x + dx * wall;
  const gy = y + dy * wall;
  // reflect the aim off the cushion
  const d2 = dx * wn.x + dy * wn.y;
  return { kind: "wall" as const, dist: wall, gx, gy, rx: dx - 2 * d2 * wn.x, ry: dy - 2 * d2 * wn.y };
}
