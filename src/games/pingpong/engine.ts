/**
 * Ping Pong on the lake: the physics, scoring and Hops' paddle.
 *
 * Plain TypeScript with no browser APIs: the game, the tuning simulation and the online table
 * (tables/src/plugins/pingpong.ts) all run this same code. The table is a portrait rectangle
 * W × H; side 0 plays from the bottom edge, side 1 from the top. (On a wide screen the game draws
 * it turned on its side, so the paddles sit left and right.)
 *
 * The ball moves in fixed steps of STEP seconds using only + − × ÷, so a flight worked out from the
 * same start state lands on exactly the same numbers everywhere. That's what lets the online table
 * send just "the ball left here at this moment" and every screen draw the same ball.
 */

export const W = 300;
export const H = 400;
/** Ball radius. */
export const R = 6;
/** Paddle thickness and the distance of its centre from the end of the table. */
export const PT = 10;
export const PY = 30;
/** Physics step: 120 per second. */
export const STEP = 1 / 120;
export const STEP_MS = 1000 / 120;
/** Widest angle off a paddle edge (radians, from straight across the table). */
export const MAX_ANGLE = 0.95;
/** Sideways curve per unit of paddle speed at the moment of the hit, and its cap. */
export const SPIN_K = 1.5;
export const SPIN_MAX = 520;
/** How fast spin wears off (per second). */
export const SPIN_DECAY = 0.9;

export type Side = 0 | 1;
export type Diff = "easy" | "medium" | "hard";

/** Ball: position, velocity (units/s) and spin (sideways acceleration, units/s²). */
export type Ball = { x: number; y: number; vx: number; vy: number; s: number };

export type Tune = {
  /** Serve speed and first-hit speed. */
  v0: number;
  /** Extra speed per hit in a rally (the rally speed-up), and the top speed. */
  step: number;
  max: number;
  /** Paddle widths: [bottom player, top player]. */
  padW: [number, number];
};

export const TUNE: Record<Diff | "duel", Tune> = {
  easy: { v0: 255, step: 8, max: 400, padW: [66, 54] },
  medium: { v0: 280, step: 11, max: 500, padW: [58, 56] },
  hard: { v0: 305, step: 14, max: 610, padW: [56, 56] },
  /** Two people (one device or online): same paddles. */
  duel: { v0: 280, step: 12, max: 530, padW: [58, 58] },
};

/** First to 11 points, and you need a two-point lead. */
export const TARGET = 11;

export const clamp = (v: number, a: number, b: number) =>
  v < a ? a : v > b ? b : v;

/** The y of the ball's centre at the moment it touches `side`'s paddle face. */
export const lineY = (side: Side) =>
  side === 0 ? H - PY - PT / 2 - R : PY + PT / 2 + R;
/** Paddle centre y. */
export const padY = (side: Side) => (side === 0 ? H - PY : PY);
/** Keep a paddle of width w on the table. */
export const clampPad = (x: number, w: number) =>
  clamp(x, w / 2 - 4, W - w / 2 + 4);

/** One physics step. Returns true when the ball bounced off a side rail. */
export function stepBall(b: Ball): boolean {
  b.vx += b.s * STEP;
  b.s -= b.s * SPIN_DECAY * STEP;
  b.x += b.vx * STEP;
  b.y += b.vy * STEP;
  if (b.x < R) {
    b.x = 2 * R - b.x;
    b.vx = -b.vx;
    // the rail eats most of the spin and turns what's left, so the ball doesn't hug the rail
    b.s = -b.s * 0.5;
    return true;
  }
  if (b.x > W - R) {
    b.x = 2 * (W - R) - b.x;
    b.vx = -b.vx;
    b.s = -b.s * 0.5;
    return true;
  }
  return false;
}

/** The side the ball is travelling towards. */
export const towards = (b: Ball): Side => (b.vy > 0 ? 0 : 1);

/** Has the ball reached `side`'s paddle line? */
export const atLine = (b: Ball, side: Side) =>
  side === 0 ? b.y >= lineY(0) : b.y <= lineY(1);

export type Flight = {
  /** Steps until the ball reaches the paddle line it's heading for. */
  n: number;
  /** The ball at that moment. */
  at: Ball;
  side: Side;
  /** Rail bounces on the way. */
  rails: number;
  /** A few points along the way (for "Teach me"). */
  path: { x: number; y: number }[];
};

/** Follow the ball from `b` to the paddle line it's heading for. */
export function flight(b0: Ball, pathEvery = 0): Flight {
  const b = { ...b0 };
  const side = towards(b);
  let n = 0;
  let rails = 0;
  const path: { x: number; y: number }[] = pathEvery
    ? [{ x: b.x, y: b.y }]
    : [];
  while (!atLine(b, side) && n < 2400) {
    if (stepBall(b)) rails++;
    n++;
    if (pathEvery && n % pathEvery === 0) path.push({ x: b.x, y: b.y });
  }
  if (pathEvery) path.push({ x: b.x, y: b.y });
  return { n, at: b, side, rails, path };
}

/** The ball `n` steps after `b0` (no paddles). */
export function ballAfter(b0: Ball, n: number): Ball {
  const b = { ...b0 };
  for (let k = 0; k < n; k++) stepBall(b);
  return b;
}

/** Where on the paddle the ball meets it: −1 left edge … 0 middle … 1 right edge (beyond ±1: a miss). */
export const contactU = (ballX: number, padX: number, padW: number) =>
  (ballX - padX) / (padW / 2 + R);

/** The ball leaving `side`'s paddle. `rally`: hits so far this rally, counting this one. */
export function hitBall(
  at: Ball,
  padX: number,
  padV: number,
  padW: number,
  side: Side,
  rally: number,
  tune: Tune,
): Ball {
  const u = clamp(contactU(at.x, padX, padW), -1, 1);
  const ang = u * MAX_ANGLE;
  const sp = Math.min(tune.max, tune.v0 + rally * tune.step);
  const dir = side === 0 ? -1 : 1;
  return {
    x: at.x,
    y: lineY(side),
    vx: sp * Math.sin(ang),
    vy: dir * sp * Math.cos(ang),
    s: clamp(padV * SPIN_K, -SPIN_MAX, SPIN_MAX),
  };
}

/** A serve from `side`'s paddle. `r` in [0, 1) picks the angle. */
export function serveBall(
  side: Side,
  padX: number,
  padV: number,
  r: number,
  tune: Tune,
): Ball {
  const ang = (r - 0.5) * 0.7;
  const sp = tune.v0 * 0.92;
  return {
    x: padX,
    y: lineY(side),
    vx: sp * Math.sin(ang),
    vy: (side === 0 ? -1 : 1) * sp * Math.cos(ang),
    s: clamp(padV * SPIN_K * 0.6, -SPIN_MAX / 2, SPIN_MAX / 2),
  };
}

/** Who serves next: two serves each, then one each from 10–10. */
export function serverFor(score: [number, number], first: Side): Side {
  const total = score[0] + score[1];
  const other: Side = first === 0 ? 1 : 0;
  if (score[0] >= TARGET - 1 && score[1] >= TARGET - 1)
    return total % 2 === 0 ? first : other;
  return Math.floor(total / 2) % 2 === 0 ? first : other;
}

/** The winner once someone has 11 with a two-point lead. */
export function winnerOf(score: [number, number]): Side | null {
  if (score[0] >= TARGET && score[0] - score[1] >= 2) return 0;
  if (score[1] >= TARGET && score[1] - score[0] >= 2) return 1;
  return null;
}

/** One point from winning (and not the other player too). */
export function gamePoint(score: [number, number]): Side | null {
  for (const s of [0, 1] as Side[]) {
    const n = [...score] as [number, number];
    n[s]++;
    if (winnerOf(n) === s) return s;
  }
  return null;
}

/* ================================ a game on one device ================================ */

export type Phase = "serve" | "rally" | "point" | "over";

export type Ev =
  | {
      t: "hit";
      side: Side;
      u: number;
      speed: number;
      spin: number;
      rally: number;
    }
  | { t: "rail"; x: number; y: number }
  | { t: "serve"; side: Side }
  | { t: "point"; to: Side; x: number; rally: number }
  | { t: "over"; winner: Side };

export type Pad = { x: number; v: number };

export type Game = {
  tune: Tune;
  pads: [Pad, Pad];
  ball: Ball;
  phase: Phase;
  /** Seconds left in this phase (serve: until the automatic serve; point: until the next serve). */
  phaseT: number;
  score: [number, number];
  first: Side;
  server: Side;
  /** Hits in the current rally, and the longest rally this game. */
  rally: number;
  longest: number;
  /** Seconds the serve waits for each side before it goes by itself. */
  serveWait: [number, number];
  /** Set to serve now (a tap or Space). */
  serveNow: boolean;
  /** Who lost the last point (the ball flies off past them). */
  lastPoint: Side | null;
  /** Total points played and seconds of play. */
  t: number;
  events: Ev[];
  rand: () => number;
};

export function newGame(
  tune: Tune,
  first: Side,
  serveWait: [number, number],
  rand: () => number = Math.random,
): Game {
  return {
    tune,
    pads: [
      { x: W / 2, v: 0 },
      { x: W / 2, v: 0 },
    ],
    ball: { x: W / 2, y: lineY(first), vx: 0, vy: 0, s: 0 },
    phase: "serve",
    phaseT: serveWait[first],
    score: [0, 0],
    first,
    server: first,
    rally: 0,
    longest: 0,
    serveWait,
    serveNow: false,
    lastPoint: null,
    t: 0,
    events: [],
    rand,
  };
}

/** Advance the game one physics step. Paddles are moved by the caller (input or Hops). */
export function tickGame(g: Game) {
  g.t += STEP;
  if (g.phase === "over") return;
  if (g.phase === "serve") {
    // the ball sits on the server's paddle until it's served
    const p = g.pads[g.server];
    g.ball = { x: p.x, y: lineY(g.server), vx: 0, vy: 0, s: 0 };
    g.phaseT -= STEP;
    if (g.serveNow || g.phaseT <= 0) {
      g.serveNow = false;
      g.ball = serveBall(g.server, p.x, p.v, g.rand(), g.tune);
      g.phase = "rally";
      g.rally = 0;
      g.events.push({ t: "serve", side: g.server });
    }
    return;
  }
  if (g.phase === "point") {
    stepBall(g.ball);
    g.phaseT -= STEP;
    if (g.phaseT <= 0) {
      const w = winnerOf(g.score);
      if (w !== null) {
        g.phase = "over";
        g.events.push({ t: "over", winner: w });
        return;
      }
      g.server = serverFor(g.score, g.first);
      g.phase = "serve";
      g.phaseT = g.serveWait[g.server];
    }
    return;
  }
  // rally
  const side = towards(g.ball);
  const was = atLine(g.ball, side);
  if (stepBall(g.ball)) g.events.push({ t: "rail", x: g.ball.x, y: g.ball.y });
  if (!was && atLine(g.ball, side)) {
    const p = g.pads[side];
    const w = g.tune.padW[side];
    const u = contactU(g.ball.x, p.x, w);
    if (Math.abs(u) <= 1) {
      g.rally++;
      g.longest = Math.max(g.longest, g.rally);
      g.ball = hitBall(g.ball, p.x, p.v, w, side, g.rally, g.tune);
      g.events.push({
        t: "hit",
        side,
        u,
        speed: Math.hypot(g.ball.vx, g.ball.vy),
        spin: g.ball.s,
        rally: g.rally,
      });
    } else {
      // missed: the point goes to the other side, and the ball sails off the end
      const to: Side = side === 0 ? 1 : 0;
      g.score[to]++;
      g.lastPoint = side;
      g.phase = "point";
      g.phaseT = 1.0;
      g.events.push({ t: "point", to, x: g.ball.x, rally: g.rally });
    }
  }
}

/* ================================ Hops' paddle ================================ */

export type BotCfg = {
  /** Seconds before he starts moving after the ball turns towards him. */
  react: number;
  /** How far off his guess of the landing spot is (units, at serve speed; grows with speed). */
  err: number;
  /** Top paddle speed (units/s). */
  speed: number;
  /** 0–1: how much he aims away from you (0: hits it back with the middle). */
  aim: number;
  /** Chance per rally ball that he misreads it completely (a fluffed shot). */
  fluff: number;
  /** Swipes for spin (Hard). */
  spin: number;
};

export const BOTS: Record<Diff, BotCfg> = {
  easy: { react: 0.34, err: 26, speed: 165, aim: 0.15, fluff: 0.05, spin: 0 },
  medium: {
    react: 0.235,
    err: 15.5,
    speed: 235,
    aim: 0.4,
    fluff: 0.025,
    spin: 0.3,
  },
  hard: {
    react: 0.14,
    err: 7.5,
    speed: 325,
    aim: 0.75,
    fluff: 0.01,
    spin: 0.7,
  },
};

export type Bot = {
  cfg: BotCfg;
  side: Side;
  /** The ball he's planning for (its start), so he only re-plans when it changes. */
  plan: Ball | null;
  wait: number;
  target: number;
  /** Swipe direction just before the hit, for spin. */
  swipe: number;
};

export const newBot = (cfg: BotCfg, side: Side): Bot => ({
  cfg,
  side,
  plan: null,
  wait: 0,
  target: W / 2,
  swipe: 0,
});

/** Gaussian-ish noise in [-1, 1]·~1.5. */
const gauss = (rand: () => number) => (rand() + rand() + rand() - 1.5) / 0.5;

/**
 * Move Hops' paddle for `dt` seconds. `opp` is the other paddle (he aims away from it).
 * Returns the paddle's new x and velocity.
 */
export function botMove(
  bot: Bot,
  pad: Pad,
  padW: number,
  ball: Ball,
  phase: Phase,
  isServer: boolean,
  opp: Pad,
  dt: number,
  rand: () => number,
): Pad {
  const c = bot.cfg;
  const side = bot.side;
  let want = W / 2;
  let speed = c.speed;
  const coming = phase === "rally" && towards(ball) === side;
  if (phase === "serve" && isServer) {
    // line up a serve away from the other paddle
    want = opp.x < W / 2 ? W / 2 + 24 * c.aim : W / 2 - 24 * c.aim;
    speed *= 0.5;
  } else if (coming) {
    if (bot.plan !== ballKey(ball)) {
      bot.plan = ballKey(ball);
      bot.wait = c.react * (0.8 + rand() * 0.4);
      const f = flight(ball);
      const sp = Math.hypot(ball.vx, ball.vy);
      const slow = sp / 280;
      let land =
        f.at.x +
        gauss(rand) * c.err * slow +
        (f.rails ? gauss(rand) * c.err * 0.5 : 0);
      if (rand() < c.fluff * slow)
        land += (rand() < 0.5 ? -1 : 1) * (padW * 0.75 + 10);
      // aim: meet the ball off-centre so it flies away from the other paddle
      const reach = padW / 2 + R;
      const away = opp.x < W / 2 ? 1 : -1;
      const u = clamp(
        away * c.aim * (0.35 + rand() * 0.35) +
          (rand() - 0.5) * 0.3 * (1 - c.aim),
        -0.65,
        0.65,
      );
      // the ball sails the other way off the far edge (u > 0 sends it right)
      bot.swipe = rand() < c.spin ? (rand() < 0.5 ? -1 : 1) : 0;
      bot.target = land - u * reach - bot.swipe * 9;
    }
    if (bot.wait > 0) {
      bot.wait -= dt;
      return { x: pad.x, v: 0 };
    }
    want = bot.target;
    // a flick just before contact puts spin on it
    const f = Math.abs(lineY(side) - ball.y) / Math.max(1, Math.abs(ball.vy));
    if (bot.swipe && f < 0.08) {
      // start the flick a little to the other side, so the paddle is still under the ball at contact
      want += bot.swipe * 18;
      speed *= 1.3;
    }
  } else {
    bot.plan = null;
    // drift back towards the middle while the ball is away
    want = W / 2 + (ball.x - W / 2) * 0.25;
    speed *= 0.6;
  }
  const dx = want - pad.x;
  const step = Math.sign(dx) * Math.min(Math.abs(dx), speed * dt);
  const x = clampPad(pad.x + step, padW);
  return { x, v: (x - pad.x) / dt };
}

/** The ball object is replaced on every hit and serve, so the object itself says "a new shot". */
const ballKey = (b: Ball): Ball => b;

/* ================================ "Teach me" ================================ */

export type LessonKind =
  "serve" | "wall" | "curve" | "edge" | "middle" | "ready";

export type Lesson = {
  kind: LessonKind;
  /** Where the ball reaches your paddle line. */
  land: { x: number; y: number } | null;
  /** Where to put your paddle's centre. */
  goX: number;
  /** Which way to move: −1 left, 0 stay, 1 right (on the portrait table). */
  dir: -1 | 0 | 1;
  /** The ball's way there (for the dotted line). */
  path: { x: number; y: number }[];
  /** Which edge to hit with: −1 left, 1 right, 0 the middle. */
  edge: -1 | 0 | 1;
};

/** Hops' coaching for `side` right now: where the ball will arrive, where to stand and why. */
export function teach(g: Game, side: Side): Lesson | null {
  const me = g.pads[side];
  const opp = g.pads[side === 0 ? 1 : 0];
  const w = g.tune.padW[side];
  const reach = w / 2 + R;
  const dirOf = (to: number): -1 | 0 | 1 =>
    Math.abs(to - me.x) < 6 ? 0 : to < me.x ? -1 : 1;
  if (g.phase === "serve") {
    if (g.server !== side) return null;
    return { kind: "serve", land: null, goX: me.x, dir: 0, path: [], edge: 0 };
  }
  if (g.phase !== "rally") return null;
  if (towards(g.ball) !== side) {
    return {
      kind: "ready",
      land: null,
      goX: W / 2,
      dir: dirOf(W / 2),
      path: [],
      edge: 0,
    };
  }
  const f = flight(g.ball, 6);
  const land = { x: f.at.x, y: f.at.y };
  // aim away from the other paddle: hit with the edge on the side the ball should go
  const away: -1 | 1 = opp.x < W / 2 ? 1 : -1;
  const goX = clampPad(land.x - away * 0.55 * reach, w);
  const kind: LessonKind =
    f.rails > 0
      ? "wall"
      : Math.abs(g.ball.s) > 120
        ? "curve"
        : Math.abs(land.x - opp.x) > 0
          ? "edge"
          : "middle";
  return { kind, land, goX, dir: dirOf(goX), path: f.path, edge: away };
}
