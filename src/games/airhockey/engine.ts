/**
 * Air Hockey engine: a lake table, two lily-pad mallets and a pearl puck.
 *
 * Pure TypeScript with no browser APIs, so the same rules run in the page, in the tuning scripts and
 * (if online play is switched on) on the table server.
 *
 * World units: the table is W × H (portrait). Seat 0 defends the bottom goal (y = H), seat 1 the top
 * goal (y = 0). The page rotates the picture for landscape screens; the engine never changes.
 *
 * Physics: fixed 120 Hz ticks, each split into SUB sub-steps. Mallets are kinematic (they go where the
 * finger, mouse or Hops sends them, up to a top speed) and their velocity is part of every hit, so a
 * moving mallet drives the puck. The puck is capped at the mode's top speed. With the caps below the
 * puck and a mallet can close at most about 10 units per sub-step, while they touch at 60 units apart,
 * so a hit can never be skipped (no tunnelling); walls are clamped every sub-step.
 */

export const W = 500;
export const H = 800;
export const PUCK_R = 22;
export const MALLET_R = 38;
/** Width of each goal mouth, centred on the end wall. */
export const GOAL_W = 190;
export const HZ = 120;
export const SUB = 4;
export const WIN_SCORE = 7;
/** Fastest a finger/mouse-driven mallet can move, units per second. */
export const HAND_SPEED = 3000;
/** Keyboard players steer at this speed. */
export const KEY_SPEED = 1150;
/** Ticks the table rests after a goal before the puck is served. */
export const GOAL_PAUSE = Math.round(HZ * 1.1);

const E_MALLET = 0.88;
const E_WALL = 0.9;
/** Gentle air drag: the puck keeps gliding but slowly settles. Per second. */
const DRAG = 0.22;
const POSTS = [
  { x: W / 2 - GOAL_W / 2, y: 0 },
  { x: W / 2 + GOAL_W / 2, y: 0 },
  { x: W / 2 - GOAL_W / 2, y: H },
  { x: W / 2 + GOAL_W / 2, y: H },
];

export type Level = "easy" | "medium" | "hard";
/** Puck speed cap per level (units per second). Easy is calm enough for a young player. */
export const PUCK_CAP: Record<Level, number> = {
  easy: 1050,
  medium: 1350,
  hard: 1650,
};

export type Puck = { x: number; y: number; vx: number; vy: number };
export type Mallet = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Where the player wants the mallet (finger, mouse or Hops' plan). */
  tx: number;
  ty: number;
  /** Top speed for this mallet. */
  speed: number;
};

export type Ev =
  | { k: "hit"; seat: 0 | 1; x: number; y: number; power: number }
  | { k: "wall"; x: number; y: number; power: number }
  | { k: "post"; x: number; y: number }
  | { k: "goal"; seat: 0 | 1; x: number }
  | { k: "serve"; seat: 0 | 1 }
  | { k: "over"; winner: 0 | 1 };

export type State = {
  tick: number;
  cap: number;
  puck: Puck;
  m: [Mallet, Mallet];
  score: [number, number];
  /** Ticks left of the rest after a goal (0 while playing). */
  rest: number;
  /** Who gets the puck next (the seat that was scored on). */
  serveTo: 0 | 1;
  /** Seat that touched the puck last. */
  last: 0 | 1 | null;
  /** Ticks since the puck last touched a mallet. */
  idle: number;
  winner: 0 | 1 | null;
  /** Events from the last tick (sounds, sparkles). */
  ev: Ev[];
  /** Fastest shot of the match per seat, units per second (for the end card). */
  fastest: [number, number];
  hits: [number, number];
};

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

/** Where each seat's mallet is allowed: its own half, inside the rails. */
export function malletBounds(seat: 0 | 1) {
  return seat === 0
    ? { x0: MALLET_R, x1: W - MALLET_R, y0: H / 2 + MALLET_R, y1: H - MALLET_R }
    : { x0: MALLET_R, x1: W - MALLET_R, y0: MALLET_R, y1: H / 2 - MALLET_R };
}

/** The spot each mallet starts at: in front of its own goal. */
export function homeOf(seat: 0 | 1) {
  return { x: W / 2, y: seat === 0 ? H - 110 : 110 };
}

/** Where the puck is placed for `seat` to serve: on that seat's side, a little off centre. */
export function servePoint(seat: 0 | 1) {
  return { x: W / 2, y: seat === 0 ? H * 0.68 : H * 0.32 };
}

function mallet(seat: 0 | 1): Mallet {
  const h = homeOf(seat);
  return { x: h.x, y: h.y, vx: 0, vy: 0, tx: h.x, ty: h.y, speed: HAND_SPEED };
}

export function newGame(level: Level, serveTo: 0 | 1 = 0): State {
  const sp = servePoint(serveTo);
  return {
    tick: 0,
    cap: PUCK_CAP[level],
    puck: { x: sp.x, y: sp.y, vx: 0, vy: 0 },
    m: [mallet(0), mallet(1)],
    score: [0, 0],
    rest: 0,
    serveTo,
    last: null,
    idle: 0,
    winner: null,
    ev: [],
    fastest: [0, 0],
    hits: [0, 0],
  };
}

/** Ask seat's mallet to head for (x, y); it's kept on its own half. */
export function aim(st: State, seat: 0 | 1, x: number, y: number) {
  const b = malletBounds(seat);
  const m = st.m[seat];
  m.tx = clamp(x, b.x0, b.x1);
  m.ty = clamp(y, b.y0, b.y1);
}

export const speedOf = (p: { vx: number; vy: number }) =>
  Math.hypot(p.vx, p.vy);

/** One 120 Hz tick. */
export function step(st: State) {
  st.ev.length = 0;
  if (st.winner !== null) return;
  st.tick++;
  const dt = 1 / HZ;
  const sdt = dt / SUB;

  if (st.rest > 0) {
    st.rest--;
    for (const seat of [0, 1] as const) moveMallet(st, seat, dt);
    if (st.rest === 0) serve(st);
    return;
  }

  const starts = st.m.map((m) => ({ x: m.x, y: m.y }));
  for (const seat of [0, 1] as const) moveMallet(st, seat, dt);
  const ends = st.m.map((m) => ({ x: m.x, y: m.y }));
  const p = st.puck;
  let wallHit: { x: number; y: number; power: number } | null = null;

  for (let k = 1; k <= SUB; k++) {
    const f = k / SUB;
    p.x += p.vx * sdt;
    p.y += p.vy * sdt;
    // mallets, at their position part-way through the tick
    for (const seat of [0, 1] as const) {
      const m = st.m[seat];
      const mx = starts[seat].x + (ends[seat].x - starts[seat].x) * f;
      const my = starts[seat].y + (ends[seat].y - starts[seat].y) * f;
      const dx = p.x - mx;
      const dy = p.y - my;
      const d2 = dx * dx + dy * dy;
      const R = PUCK_R + MALLET_R;
      if (d2 >= R * R) continue;
      const d = Math.sqrt(d2) || 0.0001;
      const nx = d2 > 0 ? dx / d : 0;
      const ny = d2 > 0 ? dy / d : seat === 0 ? -1 : 1;
      // out of the mallet
      p.x = mx + nx * R;
      p.y = my + ny * R;
      const rvx = p.vx - m.vx;
      const rvy = p.vy - m.vy;
      const vn = rvx * nx + rvy * ny;
      if (vn < 0) {
        p.vx -= (1 + E_MALLET) * vn * nx;
        p.vy -= (1 + E_MALLET) * vn * ny;
        capPuck(st);
        const power = speedOf(p);
        st.ev.push({
          k: "hit",
          seat,
          x: mx + nx * MALLET_R,
          y: my + ny * MALLET_R,
          power,
        });
        st.last = seat;
        st.idle = 0;
        st.hits[seat]++;
        if (power > st.fastest[seat]) st.fastest[seat] = power;
      }
      // pinned against a rail: the mallet gives way instead of squeezing the puck through it
      const cx = clamp(p.x, PUCK_R, W - PUCK_R);
      if (cx !== p.x) {
        p.x = cx;
        m.x = clamp(p.x - nx * R, malletBounds(seat).x0, malletBounds(seat).x1);
        ends[seat].x = m.x;
      }
      if (!inMouth(p.x)) {
        const cy = clamp(p.y, PUCK_R, H - PUCK_R);
        if (cy !== p.y) {
          p.y = cy;
          m.y = clamp(
            p.y - ny * R,
            malletBounds(seat).y0,
            malletBounds(seat).y1,
          );
          ends[seat].y = m.y;
        }
      }
    }
    // side rails
    if (p.x < PUCK_R) {
      p.x = PUCK_R;
      if (p.vx < 0) {
        wallHit = { x: 0, y: p.y, power: -p.vx };
        p.vx = -p.vx * E_WALL;
      }
    } else if (p.x > W - PUCK_R) {
      p.x = W - PUCK_R;
      if (p.vx > 0) {
        wallHit = { x: W, y: p.y, power: p.vx };
        p.vx = -p.vx * E_WALL;
      }
    }
    // end rails, except across the goal mouths
    if (!inMouth(p.x)) {
      if (p.y < PUCK_R) {
        p.y = PUCK_R;
        if (p.vy < 0) {
          wallHit = { x: p.x, y: 0, power: -p.vy };
          p.vy = -p.vy * E_WALL;
        }
      } else if (p.y > H - PUCK_R) {
        p.y = H - PUCK_R;
        if (p.vy > 0) {
          wallHit = { x: p.x, y: H, power: p.vy };
          p.vy = -p.vy * E_WALL;
        }
      }
    }
    // goal posts (the corners of each mouth)
    for (const q of POSTS) {
      const dx = p.x - q.x;
      const dy = p.y - q.y;
      const d2 = dx * dx + dy * dy;
      if (d2 >= PUCK_R * PUCK_R || d2 === 0) continue;
      const d = Math.sqrt(d2);
      const nx = dx / d;
      const ny = dy / d;
      p.x = q.x + nx * PUCK_R;
      p.y = q.y + ny * PUCK_R;
      const vn = p.vx * nx + p.vy * ny;
      if (vn < 0) {
        p.vx -= (1 + E_WALL) * vn * nx;
        p.vy -= (1 + E_WALL) * vn * ny;
        st.ev.push({ k: "post", x: q.x, y: q.y });
      }
    }
    // goal: the puck's centre is over the line inside a mouth
    if (p.y < 0 || p.y > H) {
      scored(st, p.y < 0 ? 0 : 1);
      return;
    }
  }
  if (wallHit && wallHit.power > 60) st.ev.push({ k: "wall", ...wallHit });

  const drag = Math.exp(-DRAG * dt);
  p.vx *= drag;
  p.vy *= drag;
  st.idle++;
  // a puck that has come to rest exactly on the centre line, out of both reaches, is nudged to the
  // side that touched it least recently
  if (
    st.idle > HZ * 4 &&
    speedOf(p) < 8 &&
    Math.abs(p.y - H / 2) < PUCK_R + 4
  ) {
    p.vy = st.last === 0 ? -60 : 60;
    st.idle = 0;
  }
}

const inMouth = (x: number) => Math.abs(x - W / 2) < GOAL_W / 2;

function capPuck(st: State) {
  const p = st.puck;
  const v = speedOf(p);
  if (v > st.cap) {
    p.vx *= st.cap / v;
    p.vy *= st.cap / v;
  }
}

function moveMallet(st: State, seat: 0 | 1, dt: number) {
  const m = st.m[seat];
  const b = malletBounds(seat);
  const tx = clamp(m.tx, b.x0, b.x1);
  const ty = clamp(m.ty, b.y0, b.y1);
  const dx = tx - m.x;
  const dy = ty - m.y;
  const d = Math.hypot(dx, dy);
  const max = m.speed * dt;
  const k = d > max ? max / d : 1;
  const nx = m.x + dx * k;
  const ny = m.y + dy * k;
  m.vx = (nx - m.x) / dt;
  m.vy = (ny - m.y) / dt;
  m.x = nx;
  m.y = ny;
}

function scored(st: State, seat: 0 | 1) {
  const p = st.puck;
  st.score[seat]++;
  st.ev.push({ k: "goal", seat, x: p.x });
  p.vx = 0;
  p.vy = 0;
  // park the puck out of play in the goal until the serve
  p.y = seat === 0 ? -PUCK_R * 2 : H + PUCK_R * 2;
  st.serveTo = seat === 0 ? 1 : 0;
  st.last = null;
  if (st.score[seat] >= WIN_SCORE) {
    st.winner = seat;
    st.ev.push({ k: "over", winner: seat });
    return;
  }
  st.rest = GOAL_PAUSE;
}

function serve(st: State) {
  const sp = servePoint(st.serveTo);
  // never drop the puck onto a mallet
  const m = st.m[st.serveTo];
  let x = sp.x;
  if (Math.hypot(m.x - x, m.y - sp.y) < PUCK_R + MALLET_R + 6)
    x = m.x < W / 2 ? sp.x + 90 : sp.x - 90;
  st.puck = { x, y: sp.y, vx: 0, vy: 0 };
  st.idle = 0;
  st.ev.push({ k: "serve", seat: st.serveTo });
}

/** Where the puck will be after `secs`, bouncing off the rails but ignoring the mallets. */
export function predict(
  p: Puck,
  secs: number,
  stepS = 1 / 60,
  /** Stop bouncing after this many rails: the path just carries on straight (a guess that can't read banks). */
  bounces = 99,
): { x: number; y: number; vx: number; vy: number; t: number }[] {
  const out: { x: number; y: number; vx: number; vy: number; t: number }[] = [];
  let { x, y, vx, vy } = p;
  let left = bounces;
  const drag = Math.exp(-DRAG * stepS);
  for (let t = stepS; t <= secs + 1e-9; t += stepS) {
    x += vx * stepS;
    y += vy * stepS;
    if (left > 0 && x < PUCK_R) {
      x = 2 * PUCK_R - x;
      vx = -vx * E_WALL;
      left--;
    } else if (left > 0 && x > W - PUCK_R) {
      x = 2 * (W - PUCK_R) - x;
      vx = -vx * E_WALL;
      left--;
    }
    if (!inMouth(x)) {
      if (y < PUCK_R) {
        y = 2 * PUCK_R - y;
        vy = -vy * E_WALL;
      } else if (y > H - PUCK_R) {
        y = 2 * (H - PUCK_R) - y;
        vy = -vy * E_WALL;
      }
    }
    vx *= drag;
    vy *= drag;
    out.push({ x, y, vx, vy, t });
    if (y < -PUCK_R || y > H + PUCK_R) break;
  }
  return out;
}

/** A copy of the game state, for previews and the online client's prediction. */
export function clone(st: State): State {
  return {
    ...st,
    puck: { ...st.puck },
    m: [{ ...st.m[0] }, { ...st.m[1] }],
    score: [st.score[0], st.score[1]],
    ev: [],
    fastest: [st.fastest[0], st.fastest[1]],
    hits: [st.hits[0], st.hits[1]],
  };
}
