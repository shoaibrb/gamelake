/**
 * Air Hockey engine: the Midnight Arena table, two glossy mallets and a pearl puck.
 *
 * Pure TypeScript with no browser APIs, so the same rules run in the page, in the tuning scripts and
 * on the table server (online play: see live.ts).
 *
 * World units: the table is W × H (portrait). Seat 0 defends the bottom goal (y = H), seat 1 the top
 * goal (y = 0). The page rotates the picture for landscape screens; the engine never changes.
 *
 * Physics: fixed 120 Hz ticks, each split into SUB sub-steps. Mallets are kinematic (they go where the
 * finger, mouse or Hops sends them, up to a top speed) and their velocity is part of every hit, so a
 * moving mallet drives the puck. The puck is capped at the mode's top speed. With the caps below the
 * puck and a mallet can close at most about 10 units per sub-step, while they touch at 60 units apart,
 * so a hit can never be skipped (no tunnelling); walls are clamped every sub-step.
 *
 * Spin: a mallet sweeping across the puck as it hits (an off-centre hit) sets it spinning, and a
 * spinning puck curves (its velocity turns at `spin` radians a second, fading away). Rails and posts
 * take most of the spin off.
 *
 * Party mode (optional): power-up tokens appear on the middle of the table; the player who last hit
 * the puck that runs over one gets it: a second puck, a wider goal for the opponent, or a shield
 * across their own goal that stops one shot.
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
/** The match lengths on offer (first to 5, 7 or 10); anything else is the usual 7. */
export const MATCH_TO = [5, 7, 10] as const;
export const goalsToWin = (v: unknown): number => {
  const n = Number(v);
  return (MATCH_TO as readonly number[]).includes(n) ? n : WIN_SCORE;
};
/** Fastest a finger/mouse-driven mallet can move, units per second. */
export const HAND_SPEED = 3000;
/** Keyboard players steer at this speed. */
export const KEY_SPEED = 1150;
/** Ticks the table rests after a goal before the puck is served. */
export const GOAL_PAUSE = Math.round(HZ * 1.1);
/** Shown shot speed: table units per second → km/h (a full-power hard shot reads about 60). */
export const KMH = 0.036;

const E_MALLET = 0.88;
const E_WALL = 0.9;
/** Gentle air drag: the puck keeps gliding but slowly settles. Per second. */
const DRAG = 0.22;
/** exp(-DRAG / HZ) and exp(-SPIN_FADE / HZ) written out: Math.exp may differ in the last digit between JS
 * engines, and online every browser must step the match exactly alike (rollback.ts). */
const DRAG_TICK = 0.9981683461956866;
const FADE_TICK = 0.973685749353145;
/**
 * Spin from a mallet's sweep across the puck (rad/s per unit/s), its cap and how fast it fades. Kept small
 * (12 Nov 2026): a big curve made shots go anywhere but where they were aimed. A hard sideways swipe still
 * bends the puck a little, and the bend is gone within about a second.
 */
const SPIN_K = 0.00025;
const SPIN_MAX = 0.7;
export const SPIN_FADE = 3.2;
/**
 * Grip: how much of the mallet's sideways motion (along the contact) the puck takes on. With none, the puck
 * only bounced off the contact normal, so a swing's direction barely mattered; with grip it goes the way you swing.
 */
const GRIP = 0.45;
/** A puck within this of a mallet it was touching still counts as touching it (it rests on the face). */
const CONTACT = 2;
/** A touch this soon after the last one, and this gentle, is the same hit going on (no new sound). */
const RATTLE_T = 8;
const RATTLE_V = 250;
/** A hit this close to the top speed is a power shot (it glows for POWER_T ticks). */
const POWER_AT = 0.86;
const POWER_T = Math.round(HZ * 0.7);

/* party mode */
export const TOKEN_R = 24;
export type PowerKind = "multi" | "wide" | "shield";
export const POWER_KINDS: PowerKind[] = ["multi", "wide", "shield"];
/** How long a wider goal / a shield / the second puck last, ticks. */
export const WIDE_T = HZ * 10;
export const SHIELD_T = HZ * 10;
export const MULTI_T = HZ * 12;
/** Goal width while widened. */
export const WIDE_W = Math.round(GOAL_W * 1.45);
const TOKEN_EVERY = HZ * 7;
const TOKEN_LIFE = HZ * 9;

export type Level = "easy" | "medium" | "hard";
/** Puck speed cap per level (units per second). Easy is calm enough for a young player. */
export const PUCK_CAP: Record<Level, number> = {
  easy: 1050,
  medium: 1350,
  hard: 1650,
};

export type Puck = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Turning rate of the velocity, rad/s (positive turns clockwise on screen). */
  spin: number;
  /** Ticks left of a power shot's glow. */
  power: number;
  /** Mallets (bit per seat) the puck is still touching from the sub-step before: a follow-through, not a new hit. */
  touch?: number;
};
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
export type Token = { x: number; y: number; kind: PowerKind; life: number };

export type Ev =
  | { k: "hit"; seat: 0 | 1; x: number; y: number; power: number; spin: number; big: boolean }
  | { k: "wall"; x: number; y: number; power: number }
  | { k: "post"; x: number; y: number }
  | { k: "goal"; seat: 0 | 1; x: number; extra: boolean }
  | { k: "serve"; seat: 0 | 1 }
  | { k: "token"; x: number; y: number; kind: PowerKind }
  | { k: "power"; seat: 0 | 1; kind: PowerKind; x: number; y: number }
  | { k: "block"; seat: 0 | 1; x: number }
  | { k: "fade"; what: "multi" | "wide" | "shield"; seat: 0 | 1 }
  | { k: "over"; winner: 0 | 1 };

export type State = {
  tick: number;
  /** Goals that win the match (first to 5, 7 or 10). */
  to: number;
  cap: number;
  puck: Puck;
  /** Party mode's second puck (null when there isn't one). */
  extra: Puck | null;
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
  /* party mode */
  party: boolean;
  tokens: Token[];
  nextToken: number;
  /** Width of the goal each seat defends (seat 0: the bottom goal). */
  goalW: [number, number];
  /** Ticks left of a widened goal, of a shield, of the second puck. */
  wide: [number, number];
  shield: [number, number];
  multi: number;
  /** Who touched the second puck last. */
  lastExtra: 0 | 1 | null;
  seed: number;
  /** Tick of each mallet's last touch on a puck. */
  hitAt?: [number, number];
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

const newPuck = (x: number, y: number): Puck => ({ x, y, vx: 0, vy: 0, spin: 0, power: 0 });

export function newGame(level: Level, serveTo: 0 | 1 = 0, opts: { party?: boolean; seed?: number; to?: number } = {}): State {
  const sp = servePoint(serveTo);
  return {
    tick: 0,
    to: goalsToWin(opts.to),
    cap: PUCK_CAP[level],
    puck: newPuck(sp.x, sp.y),
    extra: null,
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
    party: !!opts.party,
    tokens: [],
    nextToken: Math.round(HZ * 4),
    goalW: [GOAL_W, GOAL_W],
    wide: [0, 0],
    shield: [0, 0],
    multi: 0,
    lastExtra: null,
    seed: (opts.seed ?? 12345) >>> 0 || 1,
  };
}

/** A small deterministic random number generator kept in the state (party mode's tokens). */
function rnd(st: State) {
  st.seed = (st.seed * 16807) % 2147483647;
  return st.seed / 2147483647;
}

/** Ask seat's mallet to head for (x, y); it's kept on its own half. */
export function aim(st: State, seat: 0 | 1, x: number, y: number) {
  const b = malletBounds(seat);
  const m = st.m[seat];
  m.tx = clamp(x, b.x0, b.x1);
  m.ty = clamp(y, b.y0, b.y1);
}

/** Plain square root, never Math.hypot: online the same match runs in two browsers and on the table
 * (rollback.ts), and Math.hypot / Math.exp may differ in the last digit between JS engines. sqrt is exact. */
export const speedOf = (p: { vx: number; vy: number }) => Math.sqrt(p.vx * p.vx + p.vy * p.vy);

/** Is x inside the mouth of the goal on side `goalSeat` (0: bottom)? */
export const inMouth = (st: { goalW: [number, number] } | null, x: number, goalSeat: 0 | 1) =>
  Math.abs(x - W / 2) < (st ? st.goalW[goalSeat] : GOAL_W) / 2;

/** The four goal posts (the corners of each mouth), for this state's goal widths. */
export function postsOf(st: { goalW: [number, number] } | null) {
  const b = st ? st.goalW[0] : GOAL_W;
  const t = st ? st.goalW[1] : GOAL_W;
  return [
    { x: W / 2 - t / 2, y: 0 },
    { x: W / 2 + t / 2, y: 0 },
    { x: W / 2 - b / 2, y: H },
    { x: W / 2 + b / 2, y: H },
  ];
}

/** One 120 Hz tick. */
export function step(st: State) {
  st.ev.length = 0;
  if (st.winner !== null) return;
  st.tick++;
  const dt = 1 / HZ;

  if (st.rest > 0) {
    st.rest--;
    for (const seat of [0, 1] as const) moveMallet(st, seat, dt);
    keepOff(st);
    if (st.rest === 0) serve(st);
    return;
  }

  const starts = st.m.map((m) => ({ x: m.x, y: m.y }));
  for (const seat of [0, 1] as const) moveMallet(st, seat, dt);
  const ends = st.m.map((m) => ({ x: m.x, y: m.y }));

  // the second puck first: it can score without stopping play
  if (st.extra) {
    const r = movePuck(st, st.extra, starts, ends, true);
    if (r !== null) {
      st.extra = null;
      st.multi = 0;
      scored(st, r, true);
      if (st.winner !== null) return;
    }
  }
  const r = movePuck(st, st.puck, starts, ends, false);
  if (r !== null) {
    st.extra = null;
    st.multi = 0;
    scored(st, r, false);
    return;
  }

  if (st.party) party(st);

  st.idle++;
  // a puck that has come to rest exactly on the centre line, out of both reaches, is nudged to the
  // side that touched it least recently
  const p = st.puck;
  if (st.idle > HZ * 4 && speedOf(p) < 8 && Math.abs(p.y - H / 2) < PUCK_R + 4) {
    p.vy = st.last === 0 ? -60 : 60;
    st.idle = 0;
  }
}

/** Move one puck through a tick: mallets, rails, posts, shields. Returns the seat that scored, if any. */
function movePuck(
  st: State,
  p: Puck,
  starts: { x: number; y: number }[],
  ends: { x: number; y: number }[],
  extra: boolean,
): 0 | 1 | null {
  const dt = 1 / HZ;
  const sdt = dt / SUB;
  let wallHit: { x: number; y: number; power: number } | null = null;
  const posts = postsOf(st);
  for (let k = 1; k <= SUB; k++) {
    const f = k / SUB;
    // spin turns the velocity a little each sub-step
    if (p.spin !== 0) {
      const a = p.spin * sdt;
      const c = 1 - (a * a) / 2;
      const vx = p.vx * c - p.vy * a;
      const vy = p.vx * a + p.vy * c;
      p.vx = vx;
      p.vy = vy;
    }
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
      const bit = 1 << seat;
      if (d2 >= R * R) {
        if (d2 >= (R + CONTACT) * (R + CONTACT)) p.touch = (p.touch ?? 0) & ~bit;
        continue;
      }
      const touching = ((p.touch ?? 0) & bit) !== 0;
      p.touch = (p.touch ?? 0) | bit;
      const d = Math.sqrt(d2) || 0.0001;
      const nx = d2 > 0 ? dx / d : 0;
      const ny = d2 > 0 ? dy / d : seat === 0 ? -1 : 1;
      // Still touching from the step before: the swing following through after a hit. The shot has
      // already been struck, so the mallet only carries the puck on along its own line (no second hit:
      // pushing it out along the contact normal again sent it off sideways, and each push counted as a
      // new hit with its own sound and spin).
      if (touching) {
        const sp = speedOf(p);
        if (sp > 1 && (p.vx * nx + p.vy * ny) / sp > 0.35) {
          const ux = p.vx / sp;
          const uy = p.vy / sp;
          const b = dx * ux + dy * uy;
          const t = -b + Math.sqrt(Math.max(0, b * b - (d2 - R * R)));
          p.x += ux * t;
          p.y += uy * t;
        } else {
          // a glancing carry: out along the contact, moving no faster into the mallet than it moves
          p.x = mx + nx * R;
          p.y = my + ny * R;
          const vn = (p.vx - m.vx) * nx + (p.vy - m.vy) * ny;
          if (vn < 0) {
            p.vx -= vn * nx;
            p.vy -= vn * ny;
            capPuck(st, p);
          }
        }
        pinned(st, p, seat, nx, ny, R, ends);
        continue;
      }
      // out of the mallet
      p.x = mx + nx * R;
      p.y = my + ny * R;
      const rvx = p.vx - m.vx;
      const rvy = p.vy - m.vy;
      const vn = rvx * nx + rvy * ny;
      if (vn < 0) {
        p.vx -= (1 + E_MALLET) * vn * nx;
        p.vy -= (1 + E_MALLET) * vn * ny;
        // the puck takes on part of the mallet's motion along the contact, so it follows the swing
        const tx = -ny, ty = nx;
        const vtRel = rvx * tx + rvy * ty;
        p.vx -= GRIP * vtRel * tx;
        p.vy -= GRIP * vtRel * ty;
        // the mallet sweeping across the puck sets it spinning
        const vt = m.vx * -ny + m.vy * nx;
        p.spin = clamp(p.spin * 0.3 - vt * SPIN_K, -SPIN_MAX, SPIN_MAX);
        capPuck(st, p);
        const power = speedOf(p);
        const big = power > st.cap * POWER_AT;
        if (big) p.power = POWER_T;
        if (extra) st.lastExtra = seat;
        else {
          st.last = seat;
          st.idle = 0;
        }
        // a puck rattling between a mallet and a rail touches it many times: one hit, one sound
        const at = st.hitAt ?? (st.hitAt = [-99, -99]);
        const onRail = p.x < PUCK_R + 4 || p.x > W - PUCK_R - 4 || p.y < PUCK_R + 4 || p.y > H - PUCK_R - 4;
        if (st.tick - at[seat] > RATTLE_T || (-vn > RATTLE_V && !onRail)) {
          st.ev.push({ k: "hit", seat, x: mx + nx * MALLET_R, y: my + ny * MALLET_R, power, spin: p.spin, big });
          st.hits[seat]++;
        }
        at[seat] = st.tick;
        if (power > st.fastest[seat]) st.fastest[seat] = power;
      }
      pinned(st, p, seat, nx, ny, R, ends);
    }
    // side rails
    if (p.x < PUCK_R) {
      p.x = PUCK_R;
      if (p.vx < 0) {
        wallHit = { x: 0, y: p.y, power: -p.vx };
        p.vx = -p.vx * E_WALL;
        p.spin *= 0.35;
      }
    } else if (p.x > W - PUCK_R) {
      p.x = W - PUCK_R;
      if (p.vx > 0) {
        wallHit = { x: W, y: p.y, power: p.vx };
        p.vx = -p.vx * E_WALL;
        p.spin *= 0.35;
      }
    }
    // end rails, except across the goal mouths
    if (p.y < PUCK_R && !inMouth(st, p.x, 1)) {
      p.y = PUCK_R;
      if (p.vy < 0) {
        wallHit = { x: p.x, y: 0, power: -p.vy };
        p.vy = -p.vy * E_WALL;
        p.spin *= 0.35;
      }
    } else if (p.y > H - PUCK_R && !inMouth(st, p.x, 0)) {
      p.y = H - PUCK_R;
      if (p.vy > 0) {
        wallHit = { x: p.x, y: H, power: p.vy };
        p.vy = -p.vy * E_WALL;
        p.spin *= 0.35;
      }
    }
    // goal posts (the corners of each mouth)
    for (const q of posts) {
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
        p.spin *= 0.35;
        st.ev.push({ k: "post", x: q.x, y: q.y });
      }
    }
    // a shield across a goal stops one shot
    for (const seat of [0, 1] as const) {
      if (st.shield[seat] <= 0) continue;
      const lineY = seat === 0 ? H - 6 : 6;
      const past = seat === 0 ? p.y > lineY : p.y < lineY;
      const coming = seat === 0 ? p.vy > 0 : p.vy < 0;
      if (past && coming && inMouth(st, p.x, seat)) {
        p.y = seat === 0 ? lineY - 1 : lineY + 1;
        p.vy = -p.vy * E_WALL;
        p.spin = 0;
        st.shield[seat] = 0;
        st.ev.push({ k: "block", seat, x: p.x });
      }
    }
    // goal: the puck's centre is over the line inside a mouth
    if (p.y < 0 || p.y > H) return p.y < 0 ? 0 : 1;
  }
  if (wallHit && wallHit.power > 60) st.ev.push({ k: "wall", ...wallHit });

  p.vx *= DRAG_TICK;
  p.vy *= DRAG_TICK;
  p.spin *= FADE_TICK;
  if (Math.abs(p.spin) < 0.02) p.spin = 0;
  if (p.power > 0) p.power--;
  return null;
}

/** Pinned against a rail: the mallet gives way instead of squeezing the puck through it. */
function pinned(st: State, p: Puck, seat: 0 | 1, nx: number, ny: number, R: number, ends: { x: number; y: number }[]) {
  const m = st.m[seat];
  const cx = clamp(p.x, PUCK_R, W - PUCK_R);
  if (cx !== p.x) {
    p.x = cx;
    m.x = clamp(p.x - nx * R, malletBounds(seat).x0, malletBounds(seat).x1);
    ends[seat].x = m.x;
  }
  const goalSide: 0 | 1 = p.y > H / 2 ? 0 : 1;
  if (!inMouth(st, p.x, goalSide)) {
    const cy = clamp(p.y, PUCK_R, H - PUCK_R);
    if (cy !== p.y) {
      p.y = cy;
      m.y = clamp(p.y - ny * R, malletBounds(seat).y0, malletBounds(seat).y1);
      ends[seat].y = m.y;
    }
  }
}

/** Party mode: tokens appear, get picked up, and the power-ups run out. */
function party(st: State) {
  // timers
  for (const seat of [0, 1] as const) {
    if (st.wide[seat] > 0 && --st.wide[seat] === 0) {
      st.goalW[seat] = GOAL_W;
      st.ev.push({ k: "fade", what: "wide", seat });
    }
    if (st.shield[seat] > 0 && --st.shield[seat] === 0) st.ev.push({ k: "fade", what: "shield", seat });
  }
  if (st.extra && --st.multi <= 0) {
    st.ev.push({ k: "fade", what: "multi", seat: st.lastExtra ?? 0 });
    st.extra = null;
  }
  // a new token on the middle of the table
  if (--st.nextToken <= 0) {
    st.nextToken = TOKEN_EVERY + Math.round(rnd(st) * HZ * 3);
    if (st.tokens.length < 2) {
      const kind = POWER_KINDS[Math.floor(rnd(st) * POWER_KINDS.length)];
      const x = 80 + rnd(st) * (W - 160);
      const y = H * 0.4 + rnd(st) * H * 0.2;
      st.tokens.push({ x, y, kind, life: TOKEN_LIFE });
      st.ev.push({ k: "token", x, y, kind });
    }
  }
  // pick-ups: the seat that last hit the puck that runs over a token
  st.tokens = st.tokens.filter((t) => {
    for (const p of st.extra ? [st.puck, st.extra] : [st.puck]) {
      const who = p === st.puck ? st.last : st.lastExtra;
      if (who === null) continue;
      if (Math.hypot(p.x - t.x, p.y - t.y) > PUCK_R + TOKEN_R) continue;
      grant(st, who, t, p);
      return false;
    }
    return --t.life > 0;
  });
}

function grant(st: State, seat: 0 | 1, t: Token, p: Puck) {
  const opp: 0 | 1 = seat === 0 ? 1 : 0;
  st.ev.push({ k: "power", seat, kind: t.kind, x: t.x, y: t.y });
  if (t.kind === "wide") {
    st.goalW[opp] = WIDE_W;
    st.wide[opp] = WIDE_T;
  } else if (t.kind === "shield") st.shield[seat] = SHIELD_T;
  else {
    // a second puck splits off, heading away from the first
    const a = Math.atan2(p.vy, p.vx) + (p.vx >= 0 ? -0.7 : 0.7);
    const v = Math.max(420, speedOf(p) * 0.8);
    st.extra = { x: t.x, y: t.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, spin: 0, power: 0 };
    st.lastExtra = seat;
    st.multi = MULTI_T;
  }
}

function capPuck(st: State, p: Puck) {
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
  const d = Math.sqrt(dx * dx + dy * dy);
  const max = m.speed * dt;
  const k = d > max ? max / d : 1;
  const nx = m.x + dx * k;
  const ny = m.y + dy * k;
  m.vx = (nx - m.x) / dt;
  m.vy = (ny - m.y) / dt;
  m.x = nx;
  m.y = ny;
}

function scored(st: State, seat: 0 | 1, extra: boolean) {
  const p = st.puck;
  st.score[seat]++;
  st.ev.push({ k: "goal", seat, x: extra ? W / 2 : p.x, extra });
  if (st.score[seat] >= st.to) {
    if (!extra) parkPuck(st, seat);
    st.winner = seat;
    st.ev.push({ k: "over", winner: seat });
    return;
  }
  if (extra) return; // the main puck plays on
  parkPuck(st, seat);
  st.serveTo = seat === 0 ? 1 : 0;
  st.last = null;
  st.rest = GOAL_PAUSE;
}

/** Park the puck out of play in the goal until the serve. */
function parkPuck(st: State, seat: 0 | 1) {
  const p = st.puck;
  p.vx = 0;
  p.vy = 0;
  p.spin = 0;
  p.power = 0;
  p.y = seat === 0 ? -PUCK_R * 2 : H + PUCK_R * 2;
}

function serve(st: State) {
  const sp = servePoint(st.serveTo);
  // never drop the puck onto a mallet
  const m = st.m[st.serveTo];
  let x = sp.x;
  const ex = m.x - x;
  const ey = m.y - sp.y;
  if (ex * ex + ey * ey < (PUCK_R + MALLET_R + 6) * (PUCK_R + MALLET_R + 6)) x = m.x < W / 2 ? sp.x + 90 : sp.x - 90;
  st.puck = newPuck(x, sp.y);
  st.idle = 0;
  st.ev.push({ k: "serve", seat: st.serveTo });
}

/** While the puck waits for the serve it stands still and solid: a mallet stops at its edge. */
export function keepOff(st: State) {
  const p = st.puck;
  for (const seat of [0, 1] as const) {
    const m = st.m[seat];
    const dx = m.x - p.x;
    const dy = m.y - p.y;
    const d = Math.sqrt(dx * dx + dy * dy);
    const R = MALLET_R + PUCK_R;
    if (d >= R) continue;
    const nx = d > 1e-3 ? dx / d : 0;
    const ny = d > 1e-3 ? dy / d : m.y > p.y ? 1 : -1;
    const b = malletBounds(seat);
    m.x = Math.min(b.x1, Math.max(b.x0, p.x + nx * R));
    m.y = Math.min(b.y1, Math.max(b.y0, p.y + ny * R));
  }
}

/** Move only the mallets one tick (online: while the other player's browser runs the puck). */
export function stepMallets(st: State) {
  st.ev.length = 0;
  st.tick++;
  for (const seat of [0, 1] as const) moveMallet(st, seat, 1 / HZ);
}

/** The puck that matters most to `seat` right now: the one coming at its goal soonest (party mode can have two). */
export function focusPuck(st: State, seat: 0 | 1): Puck {
  const e = st.extra;
  if (!e) return st.puck;
  const toward = (p: Puck) => (seat === 1 ? -p.vy : p.vy);
  const dist = (p: Puck) => (seat === 1 ? p.y : H - p.y);
  const threat = (p: Puck) => (toward(p) > 60 ? dist(p) / toward(p) : 99 + dist(p) / 100);
  return threat(e) < threat(st.puck) ? e : st.puck;
}

/** Where the puck will be after `secs`, bouncing off the rails and curving with its spin, ignoring the mallets. */
export function predict(
  p: { x: number; y: number; vx: number; vy: number; spin?: number },
  secs: number,
  stepS = 1 / 60,
  /** Stop bouncing after this many rails: the path just carries on straight (a guess that can't read banks). */
  bounces = 99,
  st: { goalW: [number, number] } | null = null,
): { x: number; y: number; vx: number; vy: number; t: number }[] {
  const out: { x: number; y: number; vx: number; vy: number; t: number }[] = [];
  let { x, y, vx, vy } = p;
  let spin = p.spin ?? 0;
  let left = bounces;
  const drag = Math.exp(-DRAG * stepS);
  const fade = Math.exp(-SPIN_FADE * stepS);
  for (let t = stepS; t <= secs + 1e-9; t += stepS) {
    if (spin) {
      const a = spin * stepS;
      const nvx = vx * Math.cos(a) - vy * Math.sin(a);
      vy = vx * Math.sin(a) + vy * Math.cos(a);
      vx = nvx;
      spin *= fade;
    }
    x += vx * stepS;
    y += vy * stepS;
    if (left > 0 && x < PUCK_R) {
      x = 2 * PUCK_R - x;
      vx = -vx * E_WALL;
      spin *= 0.35;
      left--;
    } else if (left > 0 && x > W - PUCK_R) {
      x = 2 * (W - PUCK_R) - x;
      vx = -vx * E_WALL;
      spin *= 0.35;
      left--;
    }
    if (y < PUCK_R && !inMouth(st, x, 1)) {
      y = 2 * PUCK_R - y;
      vy = -vy * E_WALL;
    } else if (y > H - PUCK_R && !inMouth(st, x, 0)) {
      y = 2 * (H - PUCK_R) - y;
      vy = -vy * E_WALL;
    }
    vx *= drag;
    vy *= drag;
    out.push({ x, y, vx, vy, t });
    if (y < -PUCK_R || y > H + PUCK_R) break;
  }
  return out;
}

/** A copy of the game state, for previews, replays and the online client's prediction. */
export function clone(st: State): State {
  return {
    ...st,
    puck: { ...st.puck },
    extra: st.extra ? { ...st.extra } : null,
    m: [{ ...st.m[0] }, { ...st.m[1] }],
    score: [st.score[0], st.score[1]],
    ev: [],
    fastest: [st.fastest[0], st.fastest[1]],
    hits: [st.hits[0], st.hits[1]],
    tokens: st.tokens.map((t) => ({ ...t })),
    goalW: [st.goalW[0], st.goalW[1]],
    wide: [st.wide[0], st.wide[1]],
    shield: [st.shield[0], st.shield[1]],
    hitAt: st.hitAt ? [st.hitAt[0], st.hitAt[1]] : undefined,
  };
}
