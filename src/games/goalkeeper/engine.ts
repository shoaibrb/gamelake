/**
 * Goalkeeper engine: pure, no three.js. The shots (who takes them, from where, how hard, with what spin), the ball's flight
 * (gravity, drag, spin), the goal frame and net, and the rules for what the keeper's body does to the ball: a catch, a scoop,
 * a fingertip push, a parry, a block. The page feeds it the keeper's real body (capsules taken from the animated skeleton
 * every sub-step), so what you see is what touches the ball.
 *
 * World: metres. Goal line z = 0, goal centred on x = 0 (7.32 × 2.44), the pitch runs to -z, the net sits behind (z > 0).
 * Shots travel towards +z. Seen from the keeper's camera behind the goal, +x is screen right.
 *
 * Fair play (the "skill decides" rule): every shot comes from the seed and the shot number only; nothing reads how you play.
 */

export const GOAL_W = 7.32;
export const GOAL_H = 2.44;
export const HALF_W = GOAL_W / 2;
export const BALL_R = 0.11;
export const POST_R = 0.06;
export const NET_BACK = 2.0;
export const NET_TOP_BACK = 1.0;
export const DT = 1 / 480;
export const GOALS_OUT = 3;
export const DAILY_SHOTS = 15;
export const MAX_SHOTS = 40;

const G = 9.81;
/** a = DRAG·|v|·v (½·ρ·Cd·A/m for a size 5 ball, Cd 0.25) */
const DRAG = 0.0133;
/** a = MAGNUS·(ω × v) */
const MAGNUS = 0.0029;
const SPIN_FADE = 0.35;

export type V3 = { x: number; y: number; z: number };
export const v3 = (x = 0, y = 0, z = 0): V3 => ({ x, y, z });

// ---------------------------------------------------------------- random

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

// ---------------------------------------------------------------- shooters

/**
 * Six kinds of shooter, each with a run-up you can learn to read:
 * power: long run-up, hit hard and low-ish, his hips tell the truth most of the time.
 * place: slow run-up, side-foot into a corner; sometimes a chip over a keeper who went early.
 * curl: comes in from an angle and bends it round you to the far post.
 * trick: stops in his run-up (a stutter) and his body lies more often than not.
 * poach: close range, a quick snap shot low at the near post.
 * long: from 25 m, a dipping, wobbling knuckleball.
 */
export const KINDS = ["power", "place", "curl", "trick", "poach", "long"] as const;
export type Kind = (typeof KINDS)[number];

export type Shot = {
  /** Shot number in this run (0-based). */
  n: number;
  kind: Kind;
  /** Hair colour index for the shooter (the page's palette). */
  hair: number;
  /** Ball on the ground before the kick. */
  from: { x: number; z: number };
  /** Where it would cross the goal plane with nobody in the way. */
  aim: { x: number; y: number };
  /** Launch velocity and spin (rad/s), solved so the flight really reaches `aim`. */
  v: V3;
  w: V3;
  /** Knuckleball: seeded wobble (m/s²) and its phases. */
  wob: number;
  ph: [number, number, number, number];
  chip: boolean;
  /** Run-up: metres back from the ball, seconds standing first, a stop half way (stutter). */
  back: number;
  wait: number;
  stutter: boolean;
  /** The body's read: -1 = his hips open to your left, 1 = to your right. `honest` = the shot goes that way. */
  tell: -1 | 1;
  honest: boolean;
  /** Side-foot (the "penalty" clip: longer run-up) or laces (the "jogstrike" clip). */
  foot: "side" | "laces";
  /** km/h at launch, for the pop-up. */
  kmh: number;
};

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

/** Shot `n` of the run seeded by `seed`. Harder as `n` grows: quicker, closer to the corners, run-ups that lie more. */
export function shotFor(seed: string, n: number): Shot {
  const r = rng(hashStr(`${seed}:${n}`));
  const t = clamp(n / 20, 0, 1);
  // the first shots come from the spot; the other kinds join as the run goes on
  const pool: Kind[] = n < 2 ? ["power", "place"] : n < 5 ? ["power", "place", "poach"] : n < 9 ? ["power", "place", "poach", "curl"] : [...KINDS];
  const kind = pool[Math.floor(r() * pool.length)];
  const side: -1 | 1 = r() < 0.5 ? -1 : 1;
  let fx = 0, fz = -11, speed = lerp(17, 24, t), ax = 0, ay = 0, spinY = 0, spinX = 0, chip = false, wob = 0, back = 4.5, wait = 0.8;
  let foot: Shot["foot"] = "laces";
  const corner = lerp(0.45, 0.92, t) + r() * 0.08;
  switch (kind) {
    case "power":
      fx = (r() - 0.5) * 2;
      fz = -11 - r() * 2;
      speed += 1.5 + r() * 1.5;
      ax = side * HALF_W * corner;
      ay = 0.25 + r() * (r() < 0.5 ? 0.6 : 1.7);
      spinX = -6 - r() * 6;
      back = 6;
      break;
    case "place":
      fx = (r() - 0.5) * 3;
      fz = -11 - r() * 3;
      speed -= 2 + r();
      ax = side * HALF_W * Math.min(0.96, corner + 0.06);
      ay = 0.2 + r() * 1.9;
      foot = "side";
      back = 3;
      wait = 1.3;
      if (n >= 4 && r() < 0.2) {
        chip = true;
        ax = (r() - 0.5) * 1.6;
        ay = 1.6 + r() * 0.6;
        speed = lerp(12, 14, t);
      }
      break;
    case "curl": {
      const s = r() < 0.5 ? -1 : 1;
      fx = s * (7 + r() * 5);
      fz = -15 - r() * 4;
      // the far post, bent in: spin about y bends the ball back towards the goal
      ax = -s * HALF_W * (0.6 + 0.35 * r());
      ay = 0.6 + r() * 1.5;
      speed += 0.5;
      spinY = s * (38 + r() * 22);
      back = 5;
      break;
    }
    case "trick":
      fx = (r() - 0.5) * 2;
      fz = -11 - r();
      speed -= 0.5;
      ax = side * HALF_W * corner;
      ay = 0.2 + r() * 1.6;
      back = 5;
      wait = 1;
      break;
    case "poach":
      fx = (r() < 0.5 ? -1 : 1) * (2 + r() * 4);
      fz = -7 - r() * 2.5;
      speed = lerp(16, 21, t);
      // near post, low
      ax = Math.sign(fx) * HALF_W * (0.55 + 0.4 * r());
      ay = 0.15 + r() * 0.5;
      back = 3;
      wait = 0.6;
      break;
    case "long":
      fx = (r() - 0.5) * 12;
      fz = -23 - r() * 5;
      speed = lerp(25, 30, t);
      ax = side * HALF_W * (0.35 + 0.55 * r());
      ay = 0.7 + r() * 1.5;
      spinX = -10 - r() * 10;
      wob = 2.2 + r() * 2.4;
      back = 6;
      break;
  }
  // every shot is taken from the penalty spot (Shoaib, 29 Nov 2026): the kinds differ in pace, spin, height and where they go
  fx = 0;
  fz = -11;
  const honestOdds = kind === "power" ? 0.78 : kind === "trick" ? 0.35 : kind === "place" ? 0.6 : 0.68;
  const honest = r() < honestOdds;
  const goesRight = ax > 0 ? 1 : -1;
  const tell = (honest ? goesRight : -goesRight) as -1 | 1;
  const ph: [number, number, number, number] = [r() * 6.283, r() * 6.283, r() * 6.283, r() * 6.283];
  const hair = Math.floor(r() * 8);
  const stutter = kind === "trick" || (kind === "place" && r() < 0.25);
  const base: Shot = {
    n, kind, hair, from: { x: fx, z: fz }, aim: { x: ax, y: ay }, v: v3(), w: v3(spinX, spinY, 0), wob, ph, chip,
    back, wait, stutter, tell, honest, foot, kmh: 0,
  };
  solve(base, speed);
  base.kmh = Math.round(Math.hypot(base.v.x, base.v.y, base.v.z) * 3.6);
  return base;
}

// ---------------------------------------------------------------- flight

export type Ball = { p: V3; v: V3; w: V3; t: number; wob: number; ph: [number, number, number, number] };

export function ballFrom(s: Shot): Ball {
  return { p: v3(s.from.x, BALL_R, s.from.z), v: { ...s.v }, w: { ...s.w }, t: 0, wob: s.wob, ph: s.ph };
}

/** One sub-step of free flight (no keeper): gravity, drag, spin, the wobble, the wet grass. */
export function fly(b: Ball, dt = DT) {
  const { v, w } = b;
  const sp = Math.hypot(v.x, v.y, v.z);
  let ax = -DRAG * sp * v.x, ay = -G - DRAG * sp * v.y, az = -DRAG * sp * v.z;
  ax += MAGNUS * (w.y * v.z - w.z * v.y);
  ay += MAGNUS * (w.z * v.x - w.x * v.z);
  az += MAGNUS * (w.x * v.y - w.y * v.x);
  if (b.wob > 0 && b.p.y > BALL_R * 2) {
    const k = b.wob * Math.min(1, sp / 20);
    ax += k * Math.sin(b.t * 9.1 + b.ph[0]) * Math.sin(b.t * 3.3 + b.ph[1]);
    ay += k * 0.7 * Math.sin(b.t * 7.7 + b.ph[2]) * Math.sin(b.t * 2.9 + b.ph[3]);
  }
  v.x += ax * dt; v.y += ay * dt; v.z += az * dt;
  const f = Math.exp(-SPIN_FADE * dt);
  w.x *= f; w.y *= f; w.z *= f;
  b.p.x += v.x * dt; b.p.y += v.y * dt; b.p.z += v.z * dt;
  b.t += dt;
  // the wet pitch: a low bounce that skids on
  if (b.p.y < BALL_R) {
    b.p.y = BALL_R;
    if (v.y < 0) {
      const hard = -v.y;
      v.y = hard > 1.2 ? hard * 0.52 : 0;
      v.x *= 0.93; v.z *= 0.93;
      w.x *= 0.5; w.y *= 0.6; w.z *= 0.5;
    }
  }
  if (b.p.y <= BALL_R + 1e-4 && Math.abs(v.y) < 1e-3) {
    // rolling on wet grass
    const s = Math.hypot(v.x, v.z);
    if (s > 0) {
      const k = Math.max(0, s - 1.1 * dt) / s;
      v.x *= k; v.z *= k;
    }
  }
}

/** Fly the shot with nobody in the way: where it crosses the goal plane (or null) and when. */
function crossing(s: Shot, z = 0): { x: number; y: number; t: number } | null {
  const b = ballFrom(s);
  let lastZ = b.p.z;
  for (let i = 0; i < 4 * 480; i++) {
    fly(b, 1 / 240);
    if (b.p.z >= z && lastZ < z) return { x: b.p.x, y: b.p.y, t: b.t };
    lastZ = b.p.z;
    if (b.p.z > 1) break;
  }
  return null;
}

/** Find the launch velocity that makes the flight (spin and wobble included) cross the goal plane at `aim`. */
function solve(s: Shot, speed: number) {
  const dx = s.aim.x - s.from.x, dz = -s.from.z;
  let yaw = Math.atan2(dx, dz);
  const dist = Math.hypot(dx, dz);
  let pitch = s.chip ? 0.62 : Math.atan2(s.aim.y - BALL_R, dist) + 0.5 * G * dist / (speed * speed);
  const setV = () => {
    s.v = v3(speed * Math.cos(pitch) * Math.sin(yaw), speed * Math.sin(pitch), speed * Math.cos(pitch) * Math.cos(yaw));
  };
  setV();
  for (let it = 0; it < 12; it++) {
    const c = crossing(s);
    if (!c) {
      pitch += 0.03;
      setV();
      continue;
    }
    const ex = s.aim.x - c.x, ey = s.aim.y - c.y;
    if (Math.abs(ex) < 0.01 && Math.abs(ey) < 0.01) break;
    // sensitivities: a radian of yaw moves the crossing about dist sideways, pitch about dist·cos up (chips: the other way)
    yaw += ex / (dist + 0.5);
    pitch += ey / (dist + 0.5);
    setV();
  }
}

/** Seconds from the strike to the goal plane (nobody in the way). */
export function flightTime(s: Shot): number {
  return crossing(s)?.t ?? 1;
}
/** Where and when the flight crosses the plane z (in front of the line: where a keeper's gloves meet it). */
export const passAt = (s: Shot, z: number) => crossing(s, z);
/** Where it crosses the goal plane (nobody in the way): Teach me's ring. */
export function crossPoint(s: Shot): { x: number; y: number } {
  const c = crossing(s);
  return c ? { x: c.x, y: c.y } : s.aim;
}

// ---------------------------------------------------------------- the goal frame and net

export type Hit = "post" | "bar" | "net" | "side" | "ground";

/** Posts, bar and net. Returns what the ball touched this sub-step (if anything). */
export function frame(b: Ball): Hit | null {
  const { p, v } = b;
  let hit: Hit | null = null;
  // posts: vertical cylinders just outside the mouth
  for (const sx of [-1, 1]) {
    const cx = sx * (HALF_W + POST_R);
    if (p.y < GOAL_H + POST_R) {
      const dx = p.x - cx, dz = p.z;
      const d = Math.hypot(dx, dz);
      if (d < BALL_R + POST_R && d > 1e-6) {
        const nx = dx / d, nz = dz / d;
        const vn = v.x * nx + v.z * nz;
        if (vn < 0) {
          v.x -= 1.62 * vn * nx;
          v.z -= 1.62 * vn * nz;
          hit = "post";
        }
        p.x = cx + nx * (BALL_R + POST_R);
        p.z = nz * (BALL_R + POST_R);
      }
    }
  }
  // the bar
  if (Math.abs(p.x) < HALF_W + POST_R * 2) {
    const dy = p.y - (GOAL_H + POST_R), dz = p.z;
    const d = Math.hypot(dy, dz);
    if (d < BALL_R + POST_R && d > 1e-6) {
      const ny = dy / d, nz = dz / d;
      const vn = v.y * ny + v.z * nz;
      if (vn < 0) {
        v.y -= 1.62 * vn * ny;
        v.z -= 1.62 * vn * nz;
        hit = "bar";
      }
      p.y = GOAL_H + POST_R + ny * (BALL_R + POST_R);
      p.z = nz * (BALL_R + POST_R);
    }
  }
  // inside the goal: back net, roof (flat to NET_TOP_BACK, then sloping down to the back), side nets
  if (p.z > 0 && Math.abs(p.x) < HALF_W && p.y < GOAL_H + BALL_R) {
    const roof = p.z < NET_TOP_BACK ? GOAL_H : GOAL_H * (1 - (p.z - NET_TOP_BACK) / (NET_BACK - NET_TOP_BACK));
    if (p.z > NET_BACK - BALL_R || p.y > roof - BALL_R) {
      // the net gives: most of the speed goes, it drops
      v.x *= 0.25; v.y = Math.min(v.y, 0) * 0.25; v.z = -Math.abs(v.z) * 0.12;
      p.z = Math.min(p.z, NET_BACK - BALL_R);
      hit = "net";
    }
    for (const sx of [-1, 1]) {
      if (sx * p.x > HALF_W - BALL_R) {
        v.x = -sx * Math.abs(v.x) * 0.2;
        v.z *= 0.5;
        p.x = sx * (HALF_W - BALL_R);
        hit = hit ?? "net";
      }
    }
  }
  // the side netting from outside (a shot just wide)
  if (p.z > 0.02 && p.z < NET_BACK && Math.abs(p.x) > HALF_W && Math.abs(p.x) < HALF_W + BALL_R + 0.02 && p.y < GOAL_H) {
    const sx = Math.sign(p.x);
    if (sx * v.x < 0) {
      v.x = sx * Math.abs(v.x) * 0.2;
      v.z *= 0.4;
      hit = "side";
    }
  }
  return hit;
}

/** Fully over the line between the posts and under the bar. */
export const inGoal = (p: V3) => p.z > BALL_R && Math.abs(p.x) < HALF_W && p.y < GOAL_H;

// ---------------------------------------------------------------- the keeper's body

/** One body part as a capsule (segment a–b, radius r) with its velocity this sub-step. */
export type Part = { a: V3; b: V3; r: number; v: V3; kind: "hand" | "arm" | "body" | "leg" | "head"; side: 0 | 1 };
/** What the keeper is doing: the clip family decides how firmly he can hold a ball. */
export type Act = "set" | "step" | "catch" | "dive" | "low" | "scoop" | "jump" | "down";

export type Touch = {
  how: "catch" | "grab" | "scoop" | "fingertip" | "parry" | "block";
  part: Part["kind"];
  speed: number;
  /** the glove that took it (0 left, 1 right), and whether both were on it: where the ball sits while he holds it */
  side?: 0 | 1;
  both?: boolean;
};

const sub = (a: V3, b: V3): V3 => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
const dot = (a: V3, b: V3) => a.x * b.x + a.y * b.y + a.z * b.z;
const len = (a: V3) => Math.hypot(a.x, a.y, a.z);

/** Closest point on segment a–b to p, and how far along (0..1). */
export function closest(p: V3, a: V3, b: V3): { c: V3; t: number } {
  const ab = sub(b, a);
  const l2 = dot(ab, ab);
  const t = l2 > 1e-9 ? clamp(dot(sub(p, a), ab) / l2, 0, 1) : 0;
  return { c: { x: a.x + ab.x * t, y: a.y + ab.y * t, z: a.z + ab.z * t }, t };
}

/** How fast a ball (relative to the gloves) can still be held: set and stay-big catches hold the most, a full stretch the least. */
const HOLD: Record<Act, number> = { set: 27, step: 24, catch: 28, dive: 21, low: 22, scoop: 25, jump: 17, down: 12 };

/**
 * The ball against the keeper for one sub-step. Hands take a ball firmly when both gloves are on it and it isn't too quick for the
 * move he's making; otherwise it's pushed away: off the fingertips (the outer end of one glove), a parry (palm or wrist), a block
 * (anything else). Returns null when nothing touched.
 */
/** `quiet`: right after a touch the same impulse must not fire again, but the ball still can't pass through any part: it's only
 * pushed out and loses the speed it had into him. */
export function contact(b: Ball, parts: Part[], act: Act, quiet = false): Touch | null {
  let best: { part: Part; c: V3; t: number; depth: number } | null = null;
  for (const part of parts) {
    const { c, t } = closest(b.p, part.a, part.b);
    const d = len(sub(b.p, c));
    const depth = part.r + BALL_R - d;
    if (depth > 0 && (!best || depth > best.depth)) best = { part, c, t, depth };
  }
  if (!best) return null;
  const { part, c, t } = best;
  const n0 = sub(b.p, c);
  const nl = len(n0) || 1;
  const n = { x: n0.x / nl, y: n0.y / nl, z: n0.z / nl };
  const rel = sub(b.v, part.v);
  const vn = dot(rel, n);
  if (vn >= 0) {
    // already leaving: just keep it out of the body
    b.p.x = c.x + n.x * (part.r + BALL_R); b.p.y = c.y + n.y * (part.r + BALL_R); b.p.z = c.z + n.z * (part.r + BALL_R);
    return null;
  }
  if (quiet) {
    b.v.x -= 1.15 * vn * n.x; b.v.y -= 1.15 * vn * n.y; b.v.z -= 1.15 * vn * n.z;
    b.p.x = c.x + n.x * (part.r + BALL_R); b.p.y = c.y + n.y * (part.r + BALL_R); b.p.z = c.z + n.z * (part.r + BALL_R);
    return null;
  }
  const speed = len(rel);
  // both gloves on it (hands close together), or the palm of one with the other right beside it?
  const hands = parts.filter((x) => x.kind === "hand");
  const onBall = hands.filter((h) => len(sub(b.p, closest(b.p, h.a, h.b).c)) < h.r + BALL_R + 0.09);
  const gap = hands.length === 2 ? len(sub(mid(hands[0]), mid(hands[1]))) : 9;
  const palm = part.kind === "hand" && t <= 0.62;
  const together = (onBall.length === 2 && gap < 0.42) || (palm && onBall.length >= 1 && gap < 0.3);
  const low = b.p.y < 0.42;
  // a dive, low save or jump that meets the ball with the palm (or both gloves) holds it: the clip shows a grab, so the ball stays
  const reach = act === "dive" || act === "low" || act === "jump";
  if ((part.kind === "hand" || (part.kind === "arm" && (act === "scoop" || act === "catch"))) && speed < HOLD[act] && (together || (reach && palm) || (act === "scoop" && low) || (act === "catch" && speed < 16))) {
    return { how: act === "scoop" ? "scoop" : reach ? "grab" : "catch", part: part.kind, speed, side: part.side, both: onBall.length === 2 && gap < 0.42 };
  }
  // pushed away. A keeper's palms, forearms and chest face the pitch, so the ball comes off them back out rather than skidding
  // along a glove into the net: the push is bent towards the pitch. Fingertips only get a side of it: they steer it round the
  // post or over the bar.
  const tip = part.kind === "hand" && t > 0.62 && onBall.length < 2;
  let m: V3;
  if (tip) {
    const sx = Math.sign(b.p.x) || 1;
    m = { x: n.x + 0.5 * sx, y: n.y + (b.p.y > 1.6 ? 0.5 : 0.1), z: n.z - 0.45 };
  } else {
    const k = part.kind === "hand" ? 1.1 : part.kind === "arm" ? 0.8 : 0.6;
    m = { x: n.x, y: n.y, z: n.z - k };
  }
  const ml = len(m) || 1;
  m = { x: m.x / ml, y: m.y / ml, z: m.z / ml };
  let vm = dot(rel, m);
  if (vm >= 0) (m = n), (vm = vn);
  const e = part.kind === "hand" ? (tip ? 0.3 : 0.42) : part.kind === "arm" ? 0.35 : 0.28;
  b.v.x -= (1 + e) * vm * m.x;
  b.v.y -= (1 + e) * vm * m.y;
  b.v.z -= (1 + e) * vm * m.z;
  // friction on the glove: some of the sliding speed goes
  const rv = sub(b.v, part.v);
  const rn = dot(rv, m);
  const tv = sub(rv, { x: m.x * rn, y: m.y * rn, z: m.z * rn });
  const f = tip ? 0.1 : 0.3;
  b.v.x -= tv.x * f; b.v.y -= tv.y * f; b.v.z -= tv.z * f;
  // a keeper is solid: a ball that hits his body, arms or palms comes back out, it never carries on into the net through him.
  // Only fingertips let it go on (round the post, over the bar).
  if (!tip && b.v.z > 0) b.v.z = -Math.max(0.8, b.v.z * 0.35);
  b.w.x *= 0.3; b.w.y *= 0.3; b.w.z *= 0.3;
  b.wob = 0;
  b.p.x = c.x + n.x * (part.r + BALL_R); b.p.y = c.y + n.y * (part.r + BALL_R); b.p.z = c.z + n.z * (part.r + BALL_R);
  return { how: tip ? "fingertip" : part.kind === "hand" || part.kind === "arm" ? "parry" : "block", part: part.kind, speed };
}
const mid = (p: Part): V3 => ({ x: (p.a.x + p.b.x) / 2, y: (p.a.y + p.b.y) / 2, z: (p.a.z + p.b.z) / 2 });

// ---------------------------------------------------------------- the outcome of one shot

export type Out = "goal" | "spilled" | "caught" | "saved" | "wide" | "over" | "post";
export type Verdict = {
  out: Out;
  /** The keeper's best touch (for the label and the points). */
  touch: Touch | null;
  /** Top corner: crossing high and near a post. */
  corner: boolean;
};

/** A save scores; caught/scoop beats a parry; a goal resets the streak. Wide/over/post (untouched) are the shooter's misses. */
export const isSave = (o: Out) => o === "caught" || o === "saved";
export const isGoal = (o: Out) => o === "goal" || o === "spilled";

/** Points for a save: 100, a clean catch +30, a fingertip +50, a top corner +50, times the streak multiplier (×1 … ×5). */
export function pointsFor(v: Verdict, streak: number): number {
  if (!isSave(v.out)) return 0;
  let p = 100;
  if (v.touch?.how === "catch" || v.touch?.how === "grab" || v.touch?.how === "scoop") p += 30;
  if (v.touch?.how === "fingertip") p += 50;
  if (v.corner) p += 50;
  return p * multOf(streak);
}
/** The streak multiplier for the save that makes the streak `streak` long: ×1 for the first, up to ×5. */
export const multOf = (streak: number) => Math.min(5, Math.max(1, 1 + Math.floor((streak - 1) / 2)));

// ---------------------------------------------------------------- a run

export type Run = {
  seed: string;
  /** Daily: a fixed number of shots; otherwise until GOALS_OUT goals. */
  shots: number | null;
  n: number;
  saves: number;
  goals: number;
  misses: number;
  streak: number;
  best: number;
  points: number;
  tips: number;
  outs: Out[];
  done: boolean;
};
export const newRun = (seed: string, shots: number | null = null): Run => ({
  seed, shots, n: 0, saves: 0, goals: 0, misses: 0, streak: 0, best: 0, points: 0, tips: 0, outs: [], done: false,
});

/** Add one shot's verdict to the run. */
export function record(run: Run, v: Verdict): Run {
  const r: Run = { ...run, outs: [...run.outs, v.out], n: run.n + 1 };
  if (isSave(v.out)) {
    r.saves++;
    r.streak++;
    r.best = Math.max(r.best, r.streak);
    r.points += pointsFor(v, r.streak);
    if (v.touch?.how === "fingertip") r.tips++;
  } else if (isGoal(v.out)) {
    r.goals++;
    r.streak = 0;
  } else r.misses++;
  r.done = r.shots !== null ? r.n >= r.shots : r.goals >= GOALS_OUT || r.n >= MAX_SHOTS;
  return r;
}

/** Points for a run that someone else could check: saves first, then points. */
export const raceScore = (r: Pick<Run, "saves" | "points">) => r.saves * 100000 + Math.min(99999, r.points);

// ---------------------------------------------------------------- the rival (a keeper who looks like any other player)

/**
 * The rival keeps goal against the same shots. He can't see the run-up like you do, so this is a plain chance per shot from how hard
 * it is (speed, how far into a corner, a chip, a lying run-up): good keepers stop about two in three early on, fewer later.
 */
export function rivalOut(s: Shot, skill: number, r: () => number): Out {
  const corner = Math.max(Math.abs(s.aim.x) / HALF_W, Math.abs(s.aim.y - 1.1) / 1.3);
  const kmh = s.kmh;
  let p = skill - 0.006 * Math.max(0, kmh - 60) - 0.35 * Math.max(0, corner - 0.45) - (s.honest ? 0 : 0.08) - (s.chip ? 0.05 : 0);
  p = clamp(p, 0.08, 0.92);
  const missChance = s.kind === "long" ? 0.12 : s.kind === "curl" ? 0.08 : 0.04;
  const x = r();
  if (x < missChance) return r() < 0.5 ? "wide" : "over";
  return r() < p ? (r() < 0.5 ? "caught" : "saved") : "goal";
}

/** The rival's whole run, so the scoreboard can show his saves shot by shot. */
export function rivalRun(seed: string, skill: number, rseed: number, shots: number | null = null): Run {
  let run = newRun(seed, shots);
  const r = rng(rseed);
  while (!run.done) run = record(run, { out: rivalOut(shotFor(seed, run.n), skill, r), touch: null, corner: false });
  return run;
}
