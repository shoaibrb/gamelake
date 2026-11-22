/**
 * Table tennis (the realistic mode of Ping Pong, Nov 2026): a ball with height that bounces on the
 * table, clips the net or flies out, with topspin, backspin and sidespin; serves switch every 2 points
 * (every point from 10–10); games to 11, win by 2. The near player is side 0 (z = 0 is their end of the
 * table), the far player side 1. Units are centimetres and seconds; time runs a little slow (gravity is
 * lower than real) so it plays well on a phone.
 *
 * Your paddle moves across AND forward / back (z), and it hits the ball wherever it meets it after the
 * bounce on your side. The contact point picks the line (the middle is safe, the edges aim wide and can
 * miss the table); swinging forward into the ball gives topspin and pace, pulling back gives backspin,
 * a sideways swing curves it, and swinging hard into a high ball smashes it (as does the Smash meter).
 * Pure (no browser APIs); the AI takes a random source so tests can seed it.
 */

/** Table: width (x, centred on 0) and length (z, 0 = your end); net height; ball radius. */
export const TW = 152.5;
export const TL = 274;
export const NET_H = 15.25;
export const R = 2;
export const G = 700;
export const STEP = 1 / 120;
/** Each player hits when the ball crosses this distance behind their end of the table. */
export const HIT_BACK = 18;
/** How far a paddle can go sideways (centre). */
export const PAD_X = TW / 2 + 40;
/** How far back and forward (over your half) your paddle can go, and how close in depth it must meet the ball. */
export const PAD_Z_MIN = -80;
export const PAD_Z_MAX = 75;
export const HIT_DEPTH = 15;
/** Forward paddle speed (cm/s) that counts as a full swing: topspin 1, and a smash on a high ball. */
export const SWING = 620;
/** A ball this high (cm over the table) can be smashed by swinging hard into it. */
export const SMASH_HEIGHT = 34;
/** Restitution of a table bounce. */
const BOUNCE = 0.86;

export type Side = 0 | 1;
export type Diff = "easy" | "medium" | "hard";
export type Ball = {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  /** Topspin (+) / backspin (−), −1 … 1. */
  top: number;
  /** Sideways curve (acceleration, cm/s²). */
  curve: number;
};

export type Ev =
  | { t: "hit"; side: Side; x: number; y: number; z: number; power: number; smash: boolean; top: number; curve: number }
  | { t: "bounce"; side: Side; x: number; z: number }
  | { t: "net"; x: number }
  | { t: "point"; to: Side; why: "miss" | "out" | "net" | "double" | "serve" }
  | { t: "serve"; side: Side }
  | { t: "game"; to: Side }
  | { t: "match"; to: Side };

/** An opponent's (or Hops') way of playing. */
export type Style = {
  /** Sideways speed (cm/s) and how long it takes to react to a shot (s). */
  speed: number;
  react: number;
  /** Paddle reach (half width, cm). */
  reach: number;
  /** Chance a return goes wrong (out or into the net), and how wide it aims (0 … 1 of the half table). */
  err: number;
  wide: number;
  /** How often it plays spin, and how much sidespin it curves. */
  spin: number;
  curve: number;
  /** Flight time of a normal shot (s): lower is faster. */
  pace: number;
  /** Chance to play a short drop shot, and to smash a high ball. */
  drop: number;
  smash: number;
};

export const STYLES: Record<Diff, Style> = {
  easy: { speed: 230, react: 0.32, reach: 18, err: 0.16, wide: 0.45, spin: 0.15, curve: 0, pace: 0.95, drop: 0, smash: 0 },
  medium: { speed: 300, react: 0.24, reach: 19, err: 0.1, wide: 0.6, spin: 0.35, curve: 120, pace: 0.82, drop: 0.06, smash: 0.2 },
  hard: { speed: 380, react: 0.17, reach: 21, err: 0.06, wide: 0.75, spin: 0.55, curve: 200, pace: 0.7, drop: 0.1, smash: 0.45 },
};

/** Your paddle's reach (half width, cm) by difficulty: a little kinder on Easy. */
export const PLAYER_REACH: Record<Diff, number> = { easy: 24, medium: 21, hard: 19 };
/** Flight time of your normal shot (s) by difficulty. */
export const PLAYER_PACE: Record<Diff, number> = { easy: 0.92, medium: 0.82, hard: 0.74 };
/** Rally hits to fill the Smash meter. */
export const SMASH_FILL = 8;
export const TARGET = 11;

export type Phase = "serve" | "rally" | "point" | "over";
/** sx / sz: your swing over the last moment (cm/s), so a swipe just before the ball still counts. */
export type Pad = { x: number; z: number; vx: number; vz: number; sx?: number; sz?: number };
/** The swing is averaged over about the last 50 ms. */
const SWING_KEEP = 20;
/** Pulling back this fast (cm/s) is a full backspin chop: much gentler than a full forward swing. */
export const CHOP = 260;
/** Sideways swing (cm/s) that counts as full sidespin: the ball curves and heads that way. */
export const SIDE = 320;
/** How quickly your paddle catches up with your finger (1/s). */
const FOLLOW = 45;
/** Reach while swiping (× your reach): a swipe moves the hand, so the hit window widens with it. */
const SWIPE_REACH = 1.7;
/** A stroke smaller than this is a still paddle (a block). */
const STROKE_MIN = 0.3;
/** A stroke this big is complete: the ball goes at once. */
const STROKE_FULL = 0.9;
/** How long the ball may wait on your paddle for a swipe that starts just after it arrives (s). */
const GRACE = 0.12;
export type Match = {
  diff: Diff;
  style: Style;
  ball: Ball;
  pads: [Pad, Pad];
  /** Points in the current game, games won, games needed. */
  score: [number, number];
  games: [number, number];
  bestOf: number;
  phase: Phase;
  /** Who serves this point, and who served first in this game. */
  server: Side;
  first: Side;
  /** The last player to hit, and bounces on each side since that hit. */
  last: Side;
  bounces: [number, number];
  /** Rally length (hits this point) and longest rally. */
  rally: number;
  best: number;
  /** Smash meter (0 … SMASH_FILL) and whether the next hit is a smash. */
  meter: number;
  armed: boolean;
  /** The ball is a smash (in flight). */
  smashing: boolean;
  /** Seconds in the current phase. */
  t: number;
  /** Total seconds played. */
  time: number;
  events: Ev[];
  /** The AI's plan: where it wants its paddle, when it may start moving. */
  ai: { aim: number; wait: number; plan: number };
  /** Speed factor ("Teach me" slows the game a little). */
  pace: number;
  /** Your swipe at the moment of the hit (keyboard / old input): topspin (+) / backspin (−) −1 … 1. */
  swipe: number;
  /** The finger's (or mouse's) stroke over the last moment, from the page: x = sideways (+ right), y = forward (+) / pulled back (−),
   *  each about −1 … 1 (1 = a quick, full swipe). Null with no pointer stroke (keyboard): the paddle's own swing is read instead. */
  stroke: { x: number; y: number } | null;
  /** Seconds the ball has waited on your paddle for your swipe to play out (see GRACE), and the strongest stroke seen meanwhile. */
  hold: number;
  peak: { x: number; y: number } | null;
  /** Online: side 1 is a person far away. Their paddle and hits come from the table (see live.ts), the
   *  points and serves too; this browser only plays its own side. */
  remote?: boolean;
};

export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

/** Who serves at this score: two serves each, then one each from 10–10. */
export function serverAt(score: [number, number], first: Side): Side {
  const n = score[0] + score[1];
  const k = n >= 2 * (TARGET - 1) ? n : Math.floor(n / 2);
  return (k % 2 === 0 ? first : 1 - first) as Side;
}
export function gameWinner(score: [number, number]): Side | null {
  const [a, b] = score;
  if (a >= TARGET && a - b >= 2) return 0;
  if (b >= TARGET && b - a >= 2) return 1;
  return null;
}

export function newMatch(diff: Diff, style: Style, bestOf = 1, first: Side = 0): Match {
  const m: Match = {
    diff,
    style,
    ball: { x: 0, y: 30, z: -HIT_BACK, vx: 0, vy: 0, vz: 0, top: 0, curve: 0 },
    pads: [
      { x: 0, z: -HIT_BACK, vx: 0, vz: 0 },
      { x: 0, z: TL + HIT_BACK, vx: 0, vz: 0 },
    ],
    score: [0, 0],
    games: [0, 0],
    bestOf,
    phase: "serve",
    server: first,
    first,
    last: first,
    bounces: [0, 0],
    rally: 0,
    best: 0,
    meter: 0,
    armed: false,
    smashing: false,
    t: 0,
    time: 0,
    events: [],
    ai: { aim: 0, wait: 0, plan: 0 },
    pace: 1,
    swipe: 0,
    stroke: null,
    hold: 0,
    peak: null,
  };
  placeServe(m);
  return m;
}

/** Online: the table says who serves next. */
export function serveFrom(m: Match, server: Side) {
  m.server = server;
  placeServe(m);
}

/** The ball waits in front of the server's paddle. */
function placeServe(m: Match) {
  const s = m.server;
  const p = m.pads[s];
  m.ball = { x: p.x * 0.9, y: 26, z: s === 0 ? Math.min(-6, p.z + 4) : TL + HIT_BACK - 4, vx: 0, vy: 0, vz: 0, top: 0, curve: 0 };
  m.bounces = [0, 0];
  m.rally = 0;
  m.smashing = false;
  m.hold = 0;
  m.peak = null;
  m.phase = "serve";
  m.t = 0;
  m.events.push({ t: "serve", side: s });
}

/** Velocity that takes the ball from where it is to land at (tx, tz) after T seconds, clearing the net. */
export function aimAt(b: Ball, tx: number, tz: number, T: number, curve: number, top: number) {
  let t = T;
  let vx = 0;
  let vy = 0;
  let vz = 0;
  for (let k = 0; k < 12; k++) {
    vz = (tz - b.z) / t;
    vy = (R - b.y + (G * t * t) / 2) / t;
    vx = (tx - b.x - (curve * t * t) / 2) / t;
    // net clearance: the height when it crosses the middle
    const tn = (TL / 2 - b.z) / vz;
    if (tn <= 0 || tn >= t) break;
    const yn = b.y + vy * tn - (G * tn * tn) / 2;
    if (yn >= NET_H + R + 5) break;
    t *= 1.08;
  }
  b.vx = vx;
  b.vy = vy;
  b.vz = vz;
  b.curve = curve;
  b.top = top;
}

/**
 * Hit the ball from `side`. u: where it met the paddle (−1 … 1, from the hitter's view: + = to their right);
 * top: −1 … 1; curve: sideways acceleration; pace: flight time of a normal shot; smash: a fast deep shot.
 * Returns the landing spot it aimed for.
 */
export function strike(m: Match, side: Side, u: number, top: number, curve: number, pace: number, smash: boolean, drop = false) {
  const b = m.ball;
  // seen from the hitter: + is to their right, which is −x for the far player
  const dir = side === 0 ? 1 : -1;
  const wide = clamp(u, -1.25, 1.25) * 0.98;
  const tx = dir * wide * (TW / 2);
  const deep = smash ? 0.86 : drop ? 0.58 : top >= 0 ? 0.76 + top * 0.1 : 0.72 + top * 0.08;
  const tz = side === 0 ? TL * deep : TL * (1 - deep);
  const speedUp = Math.min(0.22, m.rally * 0.012);
  let T = pace * (1 - speedUp) * (1 - 0.22 * top);
  if (drop) T *= 1.25;
  if (smash) T = pace * 0.48;
  aimAt(b, tx, tz, T, smash ? 0 : curve, smash ? 0.5 : top);
  m.last = side;
  m.bounces = [0, 0];
  m.rally++;
  m.best = Math.max(m.best, m.rally);
  m.smashing = smash;
  m.events.push({ t: "hit", side, x: b.x, y: b.y, z: b.z, power: Math.hypot(b.vx, b.vz), smash, top: b.top, curve: b.curve });
  return { tx, tz };
}

/** Advance the ball one step. Returns what happened (if anything). */
export function stepBall(b: Ball, dt: number): "bounce" | "net" | "floor" | null {
  const pz = b.z;
  const py = b.y;
  b.vy -= G * dt;
  b.vx += b.curve * dt;
  b.x += b.vx * dt;
  b.y += b.vy * dt;
  b.z += b.vz * dt;
  // the net: crossing the middle too low
  if ((pz - TL / 2) * (b.z - TL / 2) <= 0 && pz !== b.z && Math.abs(b.x) < TW / 2 + 15) {
    const k = (TL / 2 - pz) / (b.z - pz);
    const yAt = py + (b.y - py) * k;
    if (yAt < NET_H + R) {
      b.z = TL / 2 - Math.sign(b.vz) * (R + 0.5);
      b.vz = -b.vz * 0.15;
      b.vx *= 0.3;
      return "net";
    }
  }
  if (b.y <= R && b.vy < 0) {
    if (Math.abs(b.x) <= TW / 2 && b.z >= 0 && b.z <= TL) {
      b.y = R;
      b.vy = -b.vy * BOUNCE * (1 - 0.1 * b.top);
      b.vz *= 1 + 0.16 * b.top;
      b.curve *= 0.3;
      b.top *= 0.5;
      return "bounce";
    }
    if (b.y <= -76) return "floor";
  }
  return null;
}

/** Where (x) and when the ball will cross `side`'s hitting line, following bounces (null if it won't). */
export function predict(b0: Ball, side: Side, at?: number): { x: number; y: number; n: number; bounces: number } | null {
  const b = { ...b0 };
  const line = at ?? (side === 0 ? -HIT_BACK : TL + HIT_BACK);
  let bounces = 0;
  for (let n = 0; n < 600; n++) {
    const r = stepBall(b, STEP);
    if (r === "bounce" && (side === 0 ? b.z < TL / 2 : b.z > TL / 2)) bounces++;
    if (r === "net" || r === "floor") return null;
    if ((side === 0 ? b.z <= line : b.z >= line) && (at === undefined || bounces > 0)) return { x: b.x, y: b.y, n, bounces };
  }
  return null;
}

function award(m: Match, to: Side, why: Extract<Ev, { t: "point" }>["why"]) {
  m.score[to]++;
  m.phase = "point";
  m.t = 0;
  m.smashing = false;
  m.events.push({ t: "point", to, why });
  const w = gameWinner(m.score);
  if (w !== null) {
    m.games[w]++;
    m.events.push({ t: "game", to: w });
    if (m.games[w] > m.bestOf / 2) {
      m.phase = "over";
      m.events.push({ t: "match", to: w });
    }
  }
}

/** After a point: the next serve (or the next game). */
function nextPoint(m: Match) {
  if (gameWinner(m.score) !== null) {
    m.score = [0, 0];
    m.first = (1 - m.first) as Side;
  }
  m.server = serverAt(m.score, m.first);
  placeServe(m);
}

/** Serve (the server presses / the AI decides). u aims it, like a hit. */
export function serve(m: Match, side: Side, u: number, top = 0) {
  if (m.phase !== "serve" || m.server !== side) return false;
  m.phase = "rally";
  m.t = 0;
  m.rally = 0;
  const p = side === 0 ? PLAYER_PACE[m.diff] : m.style.pace;
  strike(m, side, u * 0.7, top * 0.6, 0, p * 1.12, false);
  m.rally = 0;
  return true;
}

/** One physics step. `you` is where your paddle is heading (x across, z forward / back); the AI moves side 1. */
export function tick(m: Match, you: { x: number; z: number }, rand: () => number, dt = STEP) {
  dt *= m.pace;
  m.t += dt;
  m.time += dt;
  // your paddle: glides after your finger. An even exponential follow (not a speed cap): pointer moves arrive once a
  // frame and the physics steps twice as often, so a capped step moved, stopped, moved, and the paddle pumped back and forth
  const p0 = m.pads[0];
  const pzBefore = p0.z;
  const follow = 1 - Math.exp(-FOLLOW * dt);
  const dx = (clamp(you.x, -PAD_X, PAD_X) - p0.x) * follow;
  const dz = (clamp(you.z, PAD_Z_MIN, PAD_Z_MAX) - p0.z) * follow;
  const ease = 1 - Math.exp(-14 * dt);
  p0.vx += (dx / dt - p0.vx) * ease;
  p0.vz += (dz / dt - p0.vz) * ease;
  p0.x += dx;
  p0.z += dz;
  // the swing over the last moment (a short average, so a swipe just before the ball still counts)
  const keep = 1 - Math.exp(-SWING_KEEP * dt);
  p0.sx = (p0.sx ?? 0) + (p0.vx - (p0.sx ?? 0)) * keep;
  p0.sz = (p0.sz ?? 0) + (p0.vz - (p0.sz ?? 0)) * keep;
  if (!m.remote) moveAi(m, rand, dt);

  if (m.phase === "point") {
    // let the ball finish its flight for a moment, then the next serve (online: the table says when)
    stepBall(m.ball, dt);
    if (m.t > 1.1 && !m.remote) nextPoint(m);
    return;
  }
  if (m.phase === "over") return;
  if (m.phase === "serve") {
    const s = m.server;
    m.ball.x = m.pads[s].x * 0.9;
    m.ball.y = 26 + Math.sin(m.t * 5) * 3;
    if (s === 1 && !m.remote && m.t > 0.9 + rand() * 0.6) serve(m, 1, (rand() - 0.5) * 1.2, rand() < m.style.spin ? (rand() < 0.5 ? -0.7 : 0.7) : 0);
    // nobody waits forever: your serve goes by itself after a while
    if (s === 0 && m.t > 6) serve(m, 0, m.pads[0].x / (TW / 2));
    return;
  }

  const b = m.ball;
  if (m.hold > 0) {
    // the ball is on your paddle for a moment while your swipe plays out: the shot takes its strongest part (a swipe read as it
    // just began looked like a small sideways one, so diagonals came out as sidespin)
    const st = m.stroke;
    if (st && Math.hypot(st.x, st.y) > Math.hypot(m.peak?.x ?? 0, m.peak?.y ?? 0)) m.peak = { ...st };
    const pk = m.peak ? Math.hypot(m.peak.x, m.peak.y) : 0;
    if (!st || pk >= STROKE_FULL || m.hold >= GRACE) return hitNow(m, 0, rand);
    m.hold += dt;
    return;
  }
  const pz = b.z;
  const r = stepBall(b, dt);
  if (r === "bounce") {
    const side: Side = b.z < TL / 2 ? 0 : 1;
    m.events.push({ t: "bounce", side, x: b.x, z: b.z });
    if (side === m.last) {
      // a hit that lands on your own side: your point is lost
      return award(m, (1 - m.last) as Side, "out");
    }
    m.bounces[side]++;
    if (m.bounces[side] >= 2) {
      // a short ball bouncing twice: the receiver steps in and plays it if their paddle is close enough
      const reach = side === 0 ? PLAYER_REACH[m.diff] : m.style.reach;
      if (side === 1 && !m.remote && Math.abs(b.x - m.pads[side].x) <= reach + R) return hitNow(m, side, rand);
      return award(m, (1 - side) as Side, "double");
    }
  } else if (r === "net") {
    m.events.push({ t: "net", x: b.x });
    return award(m, (1 - m.last) as Side, "net");
  } else if (r === "floor") {
    const recv = (1 - m.last) as Side;
    // it landed on the receiver's side first: they missed it; otherwise it was out
    return award(m, m.bounces[recv] > 0 ? m.last : recv, m.bounces[recv] > 0 ? "miss" : "out");
  }

  if (m.last === 1) {
    // your side: the ball must bounce first; then your paddle plays it wherever it meets it
    if (m.bounces[0] === 0) {
      if (pz > -HIT_BACK && b.z <= -HIT_BACK) return award(m, 0, "out"); // long: it never touched your side
      return;
    }
    const p = m.pads[0];
    // a swiping paddle reaches further: the swipe itself carries the hand off the line, and that should never cost the shot
    const st = m.stroke;
    const reach = PLAYER_REACH[m.diff] * (st && Math.hypot(st.x, st.y) > 0.35 ? SWIPE_REACH : 1.2);
    // met: the ball is level with the paddle, or the two passed each other this step (a quick swing forward)
    const crossed = (pz - pzBefore) * (b.z - p.z) <= 0 && Math.abs(b.z - p.z) < 40;
    if (Math.abs(b.x - p.x) <= reach + R && (Math.abs(b.z - p.z) <= HIT_DEPTH || crossed) && b.y <= 85) {
      // a pointer player: wait a moment for the swipe to play out (people swipe as they see the ball arrive)
      if (st && Math.hypot(st.x, st.y) < STROKE_FULL) {
        m.hold = dt;
        m.peak = { ...st };
        return;
      }
      return hitNow(m, 0, rand);
    }
    if (b.z < PAD_Z_MIN - 25) return award(m, 1, "miss");
    return;
  }
  // online: the far player's own browser plays their side (the table sends their hit)
  if (m.remote) return;
  // the far side's hitting line
  const line = TL + HIT_BACK;
  if (pz < line && b.z >= line) {
    if (m.bounces[1] === 0) return award(m, 1, "out");
    const reach = m.style.reach * (m.smashing ? 0.55 : 1);
    if (Math.abs(b.x - m.pads[1].x) > reach + R || b.y > 90) return award(m, 0, "miss");
    return hitNow(m, 1, rand);
  }
}

/**
 * What your stroke means (Shoaib, 22 Nov 2026: "swipe sideways for spin, diagonal for smash, pull back for backspin"):
 * read from the finger's last moment (or, with keys, the paddle's own swing). A still paddle blocks it back with a little topspin;
 * forward is a topspin drive; pulled back is backspin; sideways curves it with sidespin and sends it that way; forward and
 * sideways together (a diagonal) is a smash towards that side.
 */
export function readShot(m: Match, pad: Pad): { top: number; curve: number; aim: number | null; smash: boolean } {
  const st = m.stroke;
  const vz = pad.sz ?? pad.vz;
  const vx = pad.sx ?? pad.vx;
  const gx = clamp(st ? st.x : vx / SIDE, -1.5, 1.5);
  const gy = clamp(st ? st.y : vz >= 0 ? vz / SWING : vz / CHOP, -1.5, 1.5);
  const mag = Math.hypot(gx, gy);
  if (mag < STROKE_MIN) return { top: 0.15, curve: 0, aim: null, smash: false };
  // the stroke's angle: 90° straight forward, −90° straight back, 0° sideways
  const ang = (Math.atan2(gy, Math.abs(gx)) * 180) / Math.PI;
  const way = Math.sign(gx);
  const amt = clamp(mag, 0, 1);
  if (ang <= -35) return { top: -clamp(0.45 + amt * 0.55, 0, 1), curve: 0, aim: null, smash: false };
  if (ang >= 18 && ang <= 72 && mag >= 0.4) return { top: 0.5, curve: 0, aim: way * 0.55, smash: true };
  if (ang > 72) return { top: clamp(0.35 + amt * 0.65, 0, 1), curve: 0, aim: null, smash: false };
  return { top: 0.2, curve: way * 240 * amt, aim: way * (0.35 + amt * 0.45), smash: false };
}

/** `side` plays the ball where it is. */
function hitNow(m: Match, side: Side, rand: () => number) {
  m.hold = 0;
  const held = m.peak;
  m.peak = null;
  if (side === 0 && held && m.stroke) m.stroke = held;
  const b = m.ball;
  const pad = m.pads[side];
  const reach = side === 0 ? PLAYER_REACH[m.diff] : m.style.reach;
  const off = b.x - pad.x;
  const u = clamp((side === 0 ? off : -off) / (reach + R), -1.2, 1.2);
  if (side === 0) {
    const shot = readShot(m, pad);
    const power = m.armed && m.meter >= SMASH_FILL;
    const smash = power || shot.smash;
    if (power) {
      m.armed = false;
      m.meter = 0;
    }
    const pace = PLAYER_PACE[m.diff] * (1 - clamp(shot.top, -0.3, 1) * 0.12);
    // aim: where the ball meets the paddle, unless the swipe points somewhere: then it goes that way
    const aimU = clamp(shot.aim !== null ? shot.aim : u * 0.75, -0.92, 0.92);
    strike(m, 0, aimU, smash ? 0.5 : clamp(shot.top + m.swipe, -1, 1), shot.curve, pace, smash);
    if (!power) m.meter = Math.min(SMASH_FILL, m.meter + 1);
  } else aiShot(m, u, rand);
}

/** The AI's return: aims within its width, plays spin and the odd drop shot or smash, and sometimes errs. */
function aiShot(m: Match, u: number, rand: () => number) {
  const st = m.style;
  const b = m.ball;
  // the longer the rally, the wider it goes looking for a winner
  let aim = (rand() * 2 - 1) * Math.min(0.95, st.wide * (1 + Math.min(0.45, m.rally * 0.035)));
  if (rand() < st.err * 0.85) aim = (rand() < 0.5 ? -1 : 1) * (1.12 + rand() * 0.25); // a miss: out wide
  // aim from where it met the ball, a little: a stretch makes a wilder shot
  aim += u * 0.15;
  const spin = rand() < st.spin ? (rand() < 0.6 ? 0.6 + rand() * 0.4 : -(0.5 + rand() * 0.4)) : 0;
  const curve = (rand() * 2 - 1) * st.curve;
  const smash = b.y > 34 && rand() < st.smash;
  const drop = !smash && rand() < st.drop;
  strike(m, 1, aim, spin, curve, st.pace, smash, drop);
  m.ai.wait = 0;
}

function moveAi(m: Match, rand: () => number, dt: number) {
  const st = m.style;
  const p = m.pads[1];
  const ai = m.ai;
  ai.plan -= dt;
  if (m.phase === "rally" && m.last === 0) {
    ai.wait += dt;
    if (ai.wait > st.react && ai.plan <= 0) {
      ai.plan = 0.12;
      const f = predict(m.ball, 1);
      // aim for where the ball will be, with a little error that shrinks as it gets close
      if (f) ai.aim = f.x + (rand() - 0.5) * st.reach * (f.n > 40 ? 1.2 : 0.6);
    }
  } else if (m.phase === "rally") {
    // drift back to the middle while the ball goes away
    ai.aim = ai.aim * 0.98;
  } else if (m.phase === "serve") ai.aim = m.server === 1 ? ai.aim : 0;
  const max = st.speed * dt;
  const dx = clamp(ai.aim - p.x, -max, max);
  p.vx = dx / dt;
  p.x = clamp(p.x + dx, -PAD_X, PAD_X);
}

/** The ball's hitting spot on your side for "Teach me": where to put the paddle (null when it isn't coming to you). */
export function coach(m: Match): { x: number; z: number; landX: number; landZ: number } | null {
  if (m.phase !== "rally" || m.last !== 1) return null;
  // where the ball will be when it reaches your paddle's depth (or the usual spot behind the table)
  const z = Math.min(m.pads[0].z, 10);
  const f = predict(m.ball, 0, z) ?? predict(m.ball, 0);
  if (!f) return null;
  // where it bounces on your side
  const b = { ...m.ball };
  let land: { x: number; z: number } | null = null;
  for (let n = 0; n < 600 && !land; n++) {
    if (stepBall(b, STEP) === "bounce" && b.z < TL / 2) land = { x: b.x, z: b.z };
  }
  return { x: f.x, z, landX: land?.x ?? f.x, landZ: land?.z ?? 20 };
}

/** A seeded random source. */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
