/**
 * Brick Breaker engine (Sunset Arcade, Nov 2026): a ball bounces off a paddle and breaks bricks:
 * colour bricks, steel (2 hits), crystal (3), walls (never break), coin bricks (always drop a capsule),
 * TNT (blows up its neighbours, in a chain), cages (free a turtle), moving bricks and, every 10th level,
 * a boss. Levels have goals (clear / turtles / coins / boss / score); see ./gen for the endless levels.
 * (Internally the old names stay: "shell" = colour brick, "stone" = steel, "ice" = crystal, "rock" = wall,
 * "gold" = coin brick; the online race and its table server only ever see the hand-made levels.)
 *
 * Pure and deterministic (no browser APIs, no Math.random): the game, the playtest script and the
 * online race's table server all run this same code. The world is W × H units; the browser scales it.
 * Physics runs at a fixed TICK; the ball moves in short sub-steps so it can never pass through a
 * brick or the paddle (no tunnelling), whatever its speed.
 */
import { LEVELS, type LevelDef } from "./levels";

export const W = 240;
export const H = 320;
export const COLS = 12;
export const BW = W / COLS;
export const BH = 10;
/** Top of the first brick row (room for the ball above the bricks). */
export const TOP = 28;
export const PADDLE_Y = 286;
export const PADDLE_H = 8;
export const BALL_R = 3.6;
/** The lake's edge under the paddle: a ball or bubble past it is gone. */
export const WATER_Y = 304;
export const TICK = 1 / 120;
/** The longest a ball moves in one sub-step: well under its radius, so it can't skip a brick edge. */
const STEP = 1.2;
const MAX_BALLS = 6;
/** The ball always climbs or falls at least this steeply (sin of ~17°): no endless sideways loops. */
const MIN_DY = 0.3;
/** Paddle hits send the ball out at most this far from straight up (radians, ~62°). */
const MAX_ANGLE = 1.08;
/** No paddle touch and nothing broken for this long: nudge the ball's angle so it can't loop forever. */
const STUCK_S = 6;
/** No brick broken for this long: paddle bounces get a small tilt so a straight up-and-down loop can't go on. */
const DRY_S = 8;

export type Diff = "easy" | "medium" | "hard";
export type Kind = "shell" | "stone" | "ice" | "rock" | "gold" | "tnt" | "cage" | "boss";
export type Power =
  | "wide"
  | "multi"
  | "slow"
  | "sticky"
  | "laser"
  | "fire"
  | "shield"
  | "magnet"
  | "shrink"
  | "fast";
export const POWERS: Power[] = ["wide", "multi", "slow", "sticky", "laser", "fire", "shield", "magnet", "shrink", "fast"];
/** Capsules to dodge. */
export const BAD: Power[] = ["shrink", "fast"];
export type GoalKind = "clear" | "turtles" | "coins" | "boss" | "score";
export type Goal = { kind: GoalKind; need: number };
/** The shield line under the paddle (one save). */
export const SHIELD_Y = 299;
/** Points for each hit on the boss (it gives BASE.boss when it breaks). */
export const BOSS_HIT = 20;
/** A boss: 4 cells wide, 3 rows tall. */
export const BOSS_W = 4;
export const BOSS_H = 3;

export type Brick = {
  i: number;
  col: number;
  row: number;
  x: number;
  y: number;
  /** Size (a cell, or the boss's 4 × 3 cells). */
  w: number;
  h: number;
  /** Moving bricks (and the boss) slide between lo and hi (x) at v units/s. */
  move: { lo: number; hi: number; v: number } | null;
  kind: Kind;
  /** Shell colour 0–5. */
  color: number;
  hp: number;
  max: number;
  alive: boolean;
  /** Seconds since last hit (for the flash), large when untouched. */
  hit: number;
};
export type Ball = {
  x: number;
  y: number;
  /** Unit direction. */
  dx: number;
  dy: number;
  /** Resting on the paddle at this offset from its centre (serve or sticky catch), else null. */
  stuck: number | null;
  /** Seconds it has been resting. */
  held: number;
};
export type Drop = { id: number; kind: Power; x: number; y: number };
export type Shot = { x: number; y: number };

export type Ev =
  | {
      t: "brick";
      i: number;
      x: number;
      y: number;
      kind: Kind;
      color: number;
      broke: boolean;
      points: number;
      combo: number;
    }
  | { t: "rock"; x: number; y: number }
  | { t: "wall"; x: number; y: number }
  | { t: "paddle"; x: number; y: number; u: number }
  | { t: "drop"; kind: Power; x: number; y: number }
  | { t: "catch"; kind: Power; x: number; y: number }
  | { t: "miss"; kind: Power; x: number; y: number }
  | { t: "splash"; x: number }
  | { t: "life"; lives: number }
  | { t: "launch" }
  | { t: "clear" }
  | { t: "nudge" }
  /** TNT went off. */
  | { t: "boom"; x: number; y: number }
  /** A cage broke and its turtle is free. */
  | { t: "freed"; x: number; y: number }
  /** A coin brick broke. */
  | { t: "coin"; x: number; y: number }
  /** The shield saved a ball. */
  | { t: "shield"; x: number }
  /** The boss was hit (hp left). */
  | { t: "boss"; x: number; y: number; hp: number; max: number }
  /** The boss dropped a nasty capsule. */
  | { t: "attack"; kind: Power; x: number; y: number }
  /** A fireball burnt through a brick. */
  | { t: "burn"; x: number; y: number };

/** bonusLife: clearing a level gives a life back, up to this many (0 = never). */
export type Tune = {
  lives: number;
  paddle: number;
  speed0: number;
  speedMax: number;
  drop: number;
  fall: number;
  bonusLife: number;
};
export const TUNE: Record<Diff, Tune> = {
  easy: {
    lives: 5,
    paddle: 60,
    speed0: 125,
    speedMax: 170,
    drop: 0.22,
    fall: 44,
    bonusLife: 7,
  },
  medium: {
    lives: 3,
    paddle: 46,
    speed0: 155,
    speedMax: 215,
    drop: 0.16,
    fall: 54,
    bonusLife: 5,
  },
  hard: {
    lives: 3,
    paddle: 38,
    speed0: 180,
    speedMax: 250,
    drop: 0.12,
    fall: 62,
    bonusLife: 0,
  },
};
/** Seconds each power-up lasts (multi-ball has no timer). */
export const POWER_S: Record<Power, number> = {
  wide: 14,
  multi: 0,
  slow: 10,
  sticky: 12,
  laser: 8,
  fire: 7,
  shield: 25,
  magnet: 12,
  shrink: 9,
  fast: 8,
};
export const BASE: Record<Kind, number> = {
  shell: 10,
  stone: 25,
  ice: 40,
  gold: 50,
  rock: 0,
  tnt: 20,
  cage: 30,
  boss: 400,
};
const HP: Record<Kind, number> = {
  shell: 1,
  stone: 2,
  ice: 3,
  gold: 1,
  rock: 1,
  tnt: 1,
  cage: 2,
  boss: 16,
};
/** Bonus for clearing a level. */
export const CLEAR_BONUS = 200;
/** Bonus per life left when a whole run (or the Daily) is won. */
export const LIFE_BONUS = 100;

/** Combo ×1 for the 1st–3rd brick in a row without touching the paddle, ×2 for 4th–6th … up to ×5. */
export const multOf = (combo: number) =>
  1 + Math.min(4, Math.floor((Math.max(1, combo) - 1) / 3));
export const pointsFor = (kind: Kind, combo: number) =>
  BASE[kind] * multOf(combo);

/** A small fast hash: the same brick in the same seeded level always drops the same thing. */
function mix(a: number, b: number, c: number): number {
  let h = (a ^ 0x9e3779b9) >>> 0;
  h = Math.imul(h ^ b, 0x85ebca6b) >>> 0;
  h = Math.imul(h ^ (h >>> 13) ^ c, 0xc2b2ae35) >>> 0;
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
export function rngOf(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function hashStr(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** What a brick drops when it breaks (decided by the level seed, not by when it breaks). */
export function dropFor(
  seed: number,
  i: number,
  kind: Kind,
  chance: number,
): Power | null {
  if (kind === "boss" || kind === "rock") return null;
  if (kind !== "gold" && mix(seed, i, 1) >= chance) return null;
  const r = mix(seed, i, 2);
  // the good ones most of the time; coin bricks never drop a bad one
  const table: [Power, number][] = [
    ["wide", 0.16],
    ["multi", 0.15],
    ["slow", 0.1],
    ["sticky", 0.09],
    ["laser", 0.12],
    ["fire", 0.1],
    ["shield", 0.1],
    ["magnet", 0.06],
    ["shrink", 0.06],
    ["fast", 0.06],
  ];
  const list = kind === "gold" ? table.filter(([p]) => !BAD.includes(p)) : table;
  const sum = list.reduce((a, [, w]) => a + w, 0);
  let acc = 0;
  for (const [p, w] of list) {
    acc += w / sum;
    if (r < acc) return p;
  }
  return list[list.length - 1][0];
}

const isMover = (ch: string | undefined) => !!ch && ch >= "1" && ch <= "6";

/**
 * Bricks from a level's rows. Letters: a–f colour bricks, S steel, I crystal, # wall, G coin brick,
 * T TNT, C cage, 1–6 a moving colour brick (slides through the empty cells beside it), B the boss's
 * top-left cell (it takes 4 × 3 cells; leave the rest of its rows empty so it can slide).
 */
export function parseLevel(def: LevelDef): Brick[] {
  const out: Brick[] = [];
  def.rows.forEach((line, row) => {
    for (let col = 0; col < COLS; col++) {
      const ch = line[col] ?? ".";
      if (ch === ".") continue;
      const kind: Kind =
        ch === "S"
          ? "stone"
          : ch === "I"
            ? "ice"
            : ch === "#"
              ? "rock"
              : ch === "G"
                ? "gold"
                : ch === "T"
                  ? "tnt"
                  : ch === "C"
                    ? "cage"
                    : ch === "B"
                      ? "boss"
                      : "shell";
      const color =
        ch >= "a" && ch <= "f" ? ch.charCodeAt(0) - 97 : isMover(ch) ? ch.charCodeAt(0) - 49 : row % 6;
      const boss = kind === "boss";
      const hp = boss ? (def.bossHp ?? HP.boss) : HP[kind];
      let move: Brick["move"] = null;
      if (boss) move = { lo: 0, hi: W - BOSS_W * BW, v: 20 * (def.speedK ?? 1) };
      else if (isMover(ch)) {
        // the empty cells on each side; shared halfway with a neighbouring mover so they never overlap
        let l = 0;
        let k = col - 1;
        for (; k >= 0 && (line[k] ?? ".") === "."; k--) l++;
        if (isMover(line[k])) l = Math.floor(l / 2);
        let r = 0;
        k = col + 1;
        for (; k < COLS && (line[k] ?? ".") === "."; k++) r++;
        if (isMover(line[k])) r = Math.floor(r / 2);
        if (l + r > 0) move = { lo: (col - l) * BW, hi: (col + r) * BW, v: (out.length % 2 ? 1 : -1) * 18 * (def.speedK ?? 1) };
      }
      out.push({
        i: out.length,
        col,
        row,
        x: col * BW,
        y: TOP + row * BH,
        w: boss ? BOSS_W * BW : BW,
        h: boss ? BOSS_H * BH : BH,
        move,
        kind,
        color,
        hp,
        max: hp,
        alive: true,
        hit: 9,
      });
    }
  });
  return out;
}

/** The level's goal with its target number (from the bricks, or the level's score target). */
export function goalOf(def: LevelDef, bricks: Brick[]): Goal {
  const kind = def.goal ?? "clear";
  if (kind === "turtles") return { kind, need: bricks.filter((b) => b.kind === "cage").length };
  if (kind === "coins") return { kind, need: bricks.filter((b) => b.kind === "gold").length };
  if (kind === "boss") return { kind, need: 1 };
  if (kind === "score") return { kind, need: def.score ?? 1000 };
  return { kind: "clear", need: bricks.filter((b) => b.kind !== "rock").length };
}
/**
 * The Daily level: a mirrored pattern of shells, stones and ice from the day's seed,
 * with a couple of golden shells and the odd rock. Always clearable (rocks never seal a gap).
 */
export function dailyLevel(seed: number): LevelDef {
  const rand = rngOf(seed);
  const rows = 7 + Math.floor(rand() * 3);
  const half: string[][] = [];
  const shellA = "abcdef"[Math.floor(rand() * 6)];
  const shellB = "abcdef"[Math.floor(rand() * 6)];
  const style = Math.floor(rand() * 3);
  for (let r = 0; r < rows; r++) {
    const line: string[] = [];
    for (let c = 0; c < COLS / 2; c++) {
      const fill =
        style === 0
          ? 0.85
          : style === 1
            ? (r + c) % 2 === 0
              ? 0.95
              : 0.35
            : c >= r - 2
              ? 0.9
              : 0.2;
      let ch = ".";
      if (r > 0 && rand() < fill) {
        const k = rand();
        ch = k < 0.14 ? "S" : k < 0.22 ? "I" : r % 2 ? shellA : shellB;
      }
      line.push(ch);
    }
    half.push(line);
  }
  // one golden shell each side, and rocks only in the outer columns of the bottom row
  const gr = 1 + Math.floor(rand() * (rows - 2));
  half[gr][1 + Math.floor(rand() * 4)] = "G";
  if (rand() < 0.6) half[rows - 1][0] = "#";
  const full = half.map((l) => l.join("") + [...l].reverse().join(""));
  // never an empty level
  if (!full.some((l) => /[a-fSIG]/.test(l))) full[2] = "aaaaaaaaaaaa";
  return { rows: full };
}

/** The online race: the same order of levels for everyone at the table, Medium first, then Hard. */
export function raceCourse(seed: number): LevelDef[] {
  const rand = rngOf(seed);
  const shuffle = <T>(l: T[]) => {
    const a = [...l];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  return [...shuffle(LEVELS.medium), ...shuffle(LEVELS.hard)];
}
/** Seed for one level of a run, so its drops are fixed. */
export const levelSeed = (seed: number, n: number) =>
  (Math.imul(seed ^ 0x51ed27, 2654435761) + n * 7919) >>> 0;

export type State = {
  diff: Diff;
  tune: Tune;
  seed: number;
  bricks: Brick[];
  balls: Ball[];
  drops: Drop[];
  shots: Shot[];
  paddle: { x: number; w: number; vx: number };
  /** Seconds left on each timed power-up. */
  fx: Record<Power, number>;
  lives: number;
  score: number;
  combo: number;
  bestCombo: number;
  speed: number;
  broken: number;
  /** Bricks that must break to clear the level. */
  need: number;
  /** Seconds since the paddle touched a ball or a brick was hit. */
  idle: number;
  /** Seconds since a brick last broke: after a while paddle bounces get a small tilt. */
  dry: number;
  laserCd: number;
  nextId: number;
  serveDir: number;
  over: boolean;
  cleared: boolean;
  t: number;
  /** Speed factor ("Teach me" plays a little slower so there's time to follow Hops' line). */
  pace: number;
  /** Generated levels get a little faster (1 = the base speed). */
  speedK: number;
  goal: Goal;
  /** Turtles freed and coin bricks broken so far. */
  freed: number;
  coins: number;
  /** The boss: seconds until its next capsule, and how many it has dropped. */
  bossCd: number;
  bossDrops: number;
  events: Ev[];
};

export function newState(
  diff: Diff,
  def: LevelDef,
  seed: number,
  lives?: number,
  score = 0,
): State {
  const tune = TUNE[diff];
  const bricks = parseLevel(def);
  const speedK = def.speedK ?? 1;
  const st: State = {
    diff,
    tune,
    seed,
    bricks,
    balls: [],
    drops: [],
    shots: [],
    paddle: { x: W / 2, w: tune.paddle, vx: 0 },
    fx: { wide: 0, multi: 0, slow: 0, sticky: 0, laser: 0, fire: 0, shield: 0, magnet: 0, shrink: 0, fast: 0 },
    lives: lives ?? tune.lives,
    score,
    combo: 0,
    bestCombo: 0,
    speed: tune.speed0 * speedK,
    speedK,
    goal: goalOf(def, bricks),
    freed: 0,
    coins: 0,
    bossCd: 5,
    bossDrops: 0,
    broken: 0,
    need: bricks.filter((b) => b.kind !== "rock").length,
    idle: 0,
    dry: 0,
    laserCd: 0,
    nextId: 1,
    serveDir: 1,
    over: false,
    cleared: false,
    t: 0,
    pace: 1,
    events: [],
  };
  serve(st);
  return st;
}

/** A fresh ball resting on the middle of the paddle. */
export function serve(st: State) {
  st.balls = [
    { x: st.paddle.x, y: PADDLE_Y - BALL_R, dx: 0, dy: -1, stuck: 0, held: 0 },
  ];
}

/** Where the paddle's centre may go. */
export const clampPaddle = (st: State, x: number) =>
  Math.max(st.paddle.w / 2, Math.min(W - st.paddle.w / 2, x));

export function movePaddle(st: State, x: number) {
  st.paddle.x = clampPaddle(st, x);
}

/** Send every resting ball off the paddle. The further from the middle, the steeper the angle. */
export function launch(st: State) {
  let any = false;
  for (const b of st.balls) {
    if (b.stuck === null) continue;
    let u = b.stuck / (st.paddle.w / 2);
    if (Math.abs(u) < 0.18) {
      // from the middle: lean the way the paddle is moving, or alternate
      const dir =
        Math.abs(st.paddle.vx) > 20 ? Math.sign(st.paddle.vx) : st.serveDir;
      st.serveDir = -st.serveDir;
      u = 0.28 * dir;
    }
    const a = Math.max(-1, Math.min(1, u)) * MAX_ANGLE * 0.85;
    b.dx = Math.sin(a);
    b.dy = -Math.cos(a);
    b.stuck = null;
    b.held = 0;
    b.y = PADDLE_Y - BALL_R - 0.5;
    any = true;
  }
  if (any) st.events.push({ t: "launch" });
  return any;
}

export const hasStuck = (st: State) => st.balls.some((b) => b.stuck !== null);

/** Keep the direction a unit vector and steep enough (never close to flat). */
function fixDir(b: Ball) {
  const len = Math.hypot(b.dx, b.dy) || 1;
  b.dx /= len;
  b.dy /= len;
  if (Math.abs(b.dy) < MIN_DY) {
    const sy = b.dy < 0 ? -1 : 1;
    const sx = b.dx < 0 ? -1 : 1;
    b.dy = sy * MIN_DY;
    b.dx = sx * Math.sqrt(1 - MIN_DY * MIN_DY);
  }
}

function rotate(b: Ball, a: number) {
  const c = Math.cos(a);
  const s = Math.sin(a);
  const dx = b.dx * c - b.dy * s;
  const dy = b.dx * s + b.dy * c;
  b.dx = dx;
  b.dy = dy;
  fixDir(b);
}

function circleRect(
  cx: number,
  cy: number,
  r: number,
  x: number,
  y: number,
  w: number,
  h: number,
) {
  const nx = Math.max(x, Math.min(cx, x + w));
  const ny = Math.max(y, Math.min(cy, y + h));
  const ddx = cx - nx;
  const ddy = cy - ny;
  return ddx * ddx + ddy * ddy < r * r;
}

/** The paddle's width with Wide / Shrink. */
export const paddleWidth = (st: State) =>
  st.tune.paddle * (st.fx.wide > 0 ? 1.55 : 1) * (st.fx.shrink > 0 ? 0.62 : 1);
function resize(st: State) {
  st.paddle.w = paddleWidth(st);
  st.paddle.x = clampPaddle(st, st.paddle.x);
}

/** Damage a brick (dmg hits). Returns true if it broke. */
function hitBrick(st: State, br: Brick, dmg = 1): boolean {
  br.hit = 0;
  const cx = br.x + br.w / 2;
  const cy = br.y + br.h / 2;
  if (br.kind === "rock") {
    st.events.push({ t: "rock", x: cx, y: cy });
    return false;
  }
  br.hp -= dmg;
  st.idle = 0;
  const broke = br.hp <= 0;
  let points = 0;
  if (br.kind === "boss") {
    st.score += BOSS_HIT * dmg;
    st.dry = 0;
    st.events.push({ t: "boss", x: cx, y: cy, hp: Math.max(0, br.hp), max: br.max });
  }
  if (broke) {
    br.alive = false;
    st.dry = 0;
    st.broken++;
    st.combo++;
    st.bestCombo = Math.max(st.bestCombo, st.combo);
    points = pointsFor(br.kind, st.combo);
    st.score += points;
    // the ball speeds up a little with every brick
    st.speed =
      Math.min(
        st.tune.speedMax,
        st.tune.speed0 + st.broken * ((st.tune.speedMax - st.tune.speed0) / Math.max(20, st.need)),
      ) * st.speedK;
    if (br.kind === "cage") {
      st.freed++;
      st.events.push({ t: "freed", x: cx, y: cy });
    } else if (br.kind === "gold") {
      st.coins++;
      st.events.push({ t: "coin", x: cx, y: cy });
    }
    const p = dropFor(st.seed, br.i, br.kind, st.tune.drop);
    if (p) {
      st.drops.push({ id: st.nextId++, kind: p, x: cx, y: cy });
      st.events.push({ t: "drop", kind: p, x: cx, y: cy });
    }
  }
  st.events.push({
    t: "brick",
    i: br.i,
    x: cx,
    y: cy,
    kind: br.kind,
    color: br.color,
    broke,
    points,
    combo: broke ? st.combo : 0,
  });
  if (broke && br.kind === "tnt") explode(st, br);
  return broke;
}

/** TNT: everything touching it breaks (the boss takes 3 hits), and other TNT goes off too. */
function explode(st: State, tnt: Brick) {
  st.events.push({ t: "boom", x: tnt.x + BW / 2, y: tnt.y + BH / 2 });
  const x0 = tnt.x - BW + 1;
  const y0 = tnt.y - BH + 1;
  const x1 = tnt.x + 2 * BW - 1;
  const y1 = tnt.y + 2 * BH - 1;
  for (const b of st.bricks) {
    if (!b.alive || b === tnt || b.kind === "rock") continue;
    if (b.x + b.w <= x0 || b.x >= x1 || b.y + b.h <= y0 || b.y >= y1) continue;
    hitBrick(st, b, b.kind === "boss" ? 3 : b.hp);
  }
}

/** The level's goal is reached (or the board is clear, which always counts). */
export function goalMet(st: State): boolean {
  if (st.broken >= st.need) return true;
  const g = st.goal;
  if (g.kind === "turtles") return st.freed >= g.need;
  if (g.kind === "coins") return st.coins >= g.need;
  if (g.kind === "boss") return !st.bricks.some((b) => b.kind === "boss" && b.alive);
  if (g.kind === "score") return st.score >= g.need;
  return false;
}
/** How far along the goal is: [have, need]. */
export function goalProgress(st: State): [number, number] {
  const g = st.goal;
  if (g.kind === "turtles") return [st.freed, g.need];
  if (g.kind === "coins") return [st.coins, g.need];
  if (g.kind === "boss") {
    const b = st.bricks.find((x) => x.kind === "boss");
    return b ? [b.max - Math.max(0, b.hp), b.max] : [1, 1];
  }
  if (g.kind === "score") return [Math.min(st.score, g.need), g.need];
  return [st.broken, st.need];
}

function catchPower(st: State, kind: Power) {
  if (kind === "multi") {
    const free = st.balls.filter((b) => b.stuck === null);
    if (!free.length) launch(st);
    const src = st.balls.filter((b) => b.stuck === null);
    const add: Ball[] = [];
    for (const b of src) {
      for (const a of [-0.42, 0.42]) {
        if (st.balls.length + add.length >= MAX_BALLS) break;
        const nb = { ...b };
        rotate(nb, a);
        add.push(nb);
      }
    }
    st.balls.push(...add);
  } else {
    st.fx[kind] = POWER_S[kind];
    // opposites cancel: Wide and Shrink, Slow and Fast
    if (kind === "wide") st.fx.shrink = 0;
    if (kind === "shrink") st.fx.wide = 0;
    if (kind === "slow") st.fx.fast = 0;
    if (kind === "fast") st.fx.slow = 0;
    resize(st);
  }
}

function moveBall(st: State, b: Ball, dist: number) {
  const n = Math.max(1, Math.ceil(dist / STEP));
  const d = dist / n;
  const p = st.paddle;
  for (let k = 0; k < n; k++) {
    const px = b.x;
    const py = b.y;
    b.x += b.dx * d;
    b.y += b.dy * d;
    // walls
    if (b.x < BALL_R) {
      b.x = BALL_R;
      b.dx = Math.abs(b.dx);
      st.events.push({ t: "wall", x: b.x, y: b.y });
    } else if (b.x > W - BALL_R) {
      b.x = W - BALL_R;
      b.dx = -Math.abs(b.dx);
      st.events.push({ t: "wall", x: b.x, y: b.y });
    }
    if (b.y < BALL_R) {
      b.y = BALL_R;
      b.dy = Math.abs(b.dy);
      st.events.push({ t: "wall", x: b.x, y: b.y });
    }
    // paddle: only on the way down, from above its middle
    if (
      b.dy > 0 &&
      b.y + BALL_R >= PADDLE_Y &&
      py <= PADDLE_Y + PADDLE_H / 2 &&
      Math.abs(b.x - p.x) <= p.w / 2 + BALL_R
    ) {
      const u = Math.max(
        -1,
        Math.min(1, (b.x - p.x) / (p.w / 2 + BALL_R * 0.5)),
      );
      let a = u * MAX_ANGLE;
      if (st.dry > DRY_S) {
        // the same bounce keeps missing every brick: lean it out of the rut, more the longer it lasts
        const dir = Math.abs(u) > 0.05 ? Math.sign(u) : st.serveDir;
        a = Math.max(
          -MAX_ANGLE,
          Math.min(
            MAX_ANGLE,
            a + dir * Math.min(0.55, 0.18 + (st.dry - DRY_S) * 0.04),
          ),
        );
        st.events.push({ t: "nudge" });
      }
      b.dx = Math.sin(a);
      b.dy = -Math.cos(a);
      b.y = PADDLE_Y - BALL_R;
      st.combo = 0;
      st.idle = 0;
      st.events.push({ t: "paddle", x: b.x, y: PADDLE_Y, u });
      if (st.fx.sticky > 0) {
        b.stuck = b.x - p.x;
        b.held = 0;
        return;
      }
      continue;
    }
    // the shield line saves one ball, then it's gone
    if (st.fx.shield > 0 && b.dy > 0 && b.y + BALL_R >= SHIELD_Y && py + BALL_R < SHIELD_Y + 2) {
      b.y = SHIELD_Y - BALL_R;
      b.dy = -Math.abs(b.dy);
      fixDir(b);
      st.fx.shield = 0;
      st.combo = 0;
      st.events.push({ t: "shield", x: b.x });
      continue;
    }
    // bricks: everything the ball overlaps now is hit; it bounces once
    if (b.y - BALL_R < TOP + 14 * BH) {
      let flipX = false;
      let flipY = false;
      let hits = 0;
      const fire = st.fx.fire > 0;
      for (const br of st.bricks) {
        if (!br.alive || !circleRect(b.x, b.y, BALL_R, br.x, br.y, br.w, br.h))
          continue;
        // a fireball burns straight through anything that can break (walls and the boss still bounce it)
        if (fire && br.kind !== "rock" && br.kind !== "boss") {
          st.events.push({ t: "burn", x: br.x + br.w / 2, y: br.y + br.h / 2 });
          hitBrick(st, br, br.hp);
          continue;
        }
        hits++;
        const inX = px >= br.x && px <= br.x + br.w;
        const inY = py >= br.y && py <= br.y + br.h;
        if (inX && !inY) flipY = true;
        else if (inY && !inX) flipX = true;
        else {
          // a corner: bounce away from it
          const cx = px < br.x ? br.x : br.x + br.w;
          const cy = py < br.y ? br.y : br.y + br.h;
          const vx = b.x - cx;
          const vy = b.y - cy;
          if (Math.abs(vx) > Math.abs(vy)) flipX = true;
          else flipY = true;
        }
        hitBrick(st, br, fire && br.kind === "boss" ? 2 : 1);
        if (hits >= 2) break;
      }
      if (hits) {
        // step back out of the brick, then turn
        b.x = px;
        b.y = py;
        if (flipX) b.dx = -b.dx;
        if (flipY) b.dy = -b.dy;
        fixDir(b);
      }
    }
  }
}

/** One fixed physics step. */
export function tick(st: State, dt = TICK) {
  if (st.over || st.cleared) return;
  st.t += dt;
  st.idle += dt;
  st.dry += dt;
  for (const k of POWERS) {
    if (st.fx[k] <= 0) continue;
    st.fx[k] = Math.max(0, st.fx[k] - dt);
    if (st.fx[k] === 0) {
      if (k === "wide" || k === "shrink") resize(st);
      if (k === "sticky") launch(st);
    }
  }
  for (const br of st.bricks) {
    br.hit += dt;
    // moving bricks and the boss slide back and forth (the boss speeds up as it weakens)
    if (br.alive && br.move) {
      const m = br.move;
      const k = br.kind === "boss" ? 1 + (1 - br.hp / br.max) * 0.9 : 1;
      br.x += m.v * k * dt * st.pace;
      if (br.x <= m.lo) {
        br.x = m.lo;
        m.v = Math.abs(m.v);
      } else if (br.x >= m.hi) {
        br.x = m.hi;
        m.v = -Math.abs(m.v);
      }
    }
  }
  // the boss drops a nasty capsule now and then
  const boss = st.bricks.find((b) => b.kind === "boss" && b.alive);
  if (boss && st.balls.some((b) => b.stuck === null)) {
    st.bossCd -= dt * st.pace;
    if (st.bossCd <= 0) {
      st.bossCd = st.diff === "hard" ? 4.2 : st.diff === "medium" ? 5.2 : 6.5;
      const kind: Power = mix(st.seed, ++st.bossDrops, 3) < 0.5 ? "shrink" : "fast";
      const x = boss.x + boss.w / 2;
      const y = boss.y + boss.h;
      st.drops.push({ id: st.nextId++, kind, x, y });
      st.events.push({ t: "attack", kind, x, y });
    }
  }

  const slow = (st.fx.slow > 0 ? 0.62 : st.fx.fast > 0 ? 1.3 : 1) * st.pace;
  const dist = st.speed * slow * dt;
  for (const b of st.balls) {
    if (b.stuck !== null) {
      b.x = Math.max(BALL_R, Math.min(W - BALL_R, st.paddle.x + b.stuck));
      b.y = PADDLE_Y - BALL_R;
      b.held += dt;
      continue;
    }
    moveBall(st, b, dist);
  }
  // a resting ball goes by itself after a while, so nobody waits forever
  if (
    st.balls.some(
      (b) => b.stuck !== null && b.held > (st.fx.sticky > 0 ? 2.5 : 4),
    )
  )
    launch(st);

  // anti-loop: nothing has happened for a while; tilt the ball a little
  if (st.idle > STUCK_S) {
    for (const b of st.balls) if (b.stuck === null) rotate(b, 0.2);
    st.idle = STUCK_S - 2;
    st.events.push({ t: "nudge" });
  }

  // balls lost in the lake
  const before = st.balls.length;
  st.balls = st.balls.filter((b) => {
    if (b.y - BALL_R > WATER_Y) {
      st.events.push({ t: "splash", x: b.x });
      return false;
    }
    return true;
  });
  if (before && !st.balls.length) {
    st.lives--;
    st.combo = 0;
    for (const k of POWERS) st.fx[k] = 0;
    resize(st);
    st.drops = [];
    st.shots = [];
    st.events.push({ t: "life", lives: st.lives });
    if (st.lives <= 0) {
      st.over = true;
      return;
    }
    serve(st);
  }

  // power-up bubbles fall; catch them with the paddle, or they plop into the lake
  const p = st.paddle;
  st.drops = st.drops.filter((d) => {
    d.y += st.tune.fall * dt;
    // the magnet pulls good capsules over to the paddle (it leaves the bad ones alone)
    if (st.fx.magnet > 0 && !BAD.includes(d.kind) && d.y > TOP + 40) {
      const dx = p.x - d.x;
      d.x += Math.sign(dx) * Math.min(Math.abs(dx), 90 * dt);
    }
    if (
      d.y + 6 >= PADDLE_Y &&
      d.y - 6 <= PADDLE_Y + PADDLE_H &&
      Math.abs(d.x - p.x) <= p.w / 2 + 6
    ) {
      catchPower(st, d.kind);
      st.events.push({ t: "catch", kind: d.kind, x: d.x, y: d.y });
      return false;
    }
    if (d.y > WATER_Y + 4) {
      st.events.push({ t: "miss", kind: d.kind, x: d.x, y: WATER_Y });
      return false;
    }
    return true;
  });

  // laser turtle: two zaps from the log every 0.4 s
  if (st.fx.laser > 0) {
    st.laserCd -= dt;
    if (st.laserCd <= 0) {
      st.laserCd = 0.4;
      st.shots.push(
        { x: p.x - p.w * 0.32, y: PADDLE_Y - 2 },
        { x: p.x + p.w * 0.32, y: PADDLE_Y - 2 },
      );
    }
  }
  st.shots = st.shots.filter((s) => {
    s.y -= 300 * dt;
    if (s.y < 0) return false;
    for (const br of st.bricks) {
      if (
        br.alive &&
        s.x >= br.x &&
        s.x <= br.x + br.w &&
        s.y >= br.y &&
        s.y <= br.y + br.h
      ) {
        hitBrick(st, br);
        return false;
      }
    }
    return true;
  });

  if (goalMet(st)) {
    st.cleared = true;
    st.score += CLEAR_BONUS;
    if (st.lives < st.tune.bonusLife) st.lives++;
    st.events.push({ t: "clear" });
  }
}

/** Breakable bricks still standing. */
export const left = (st: State) => st.need - st.broken;

/** Trace a shot with the engine: launched from the log at `u` (−1 left end … 1 right end). */
/** (Used by the guide diagrams.) */
export function traceShot(rows: string[], paddle: number, u: number, maxS = 6) {
  const st = newState("medium", { rows }, 1, 3);
  st.paddle.x = paddle;
  // a launch from the log's middle leans by the serve rule; place the pearl where the lean is wanted
  st.balls[0].stuck = u * (st.paddle.w / 2);
  st.balls[0].x = paddle + st.balls[0].stuck;
  launch(st);
  const pts: [number, number][] = [[st.balls[0].x, st.balls[0].y]];
  const broken = new Set<number>();
  let lastDx = st.balls[0].dx;
  let lastDy = st.balls[0].dy;
  for (let t = 0; t < maxS * 120 && st.balls.length; t++) {
    tick(st);
    for (const e of st.events) if (e.t === "brick" && e.broke) broken.add(e.i);
    st.events.length = 0;
    const b = st.balls[0];
    if (!b) break;
    if (b.dx !== lastDx || b.dy !== lastDy) pts.push([b.x, b.y]);
    lastDx = b.dx;
    lastDy = b.dy;
    // stop once it is back down at the log
    if (b.dy > 0 && b.y >= PADDLE_Y - BALL_R - 1) {
      pts.push([b.x, b.y]);
      break;
    }
  }
  return { pts, broken };
}

/* ---------------- "Teach me": where to catch the pearl to hit a chosen brick ---------------- */

export type Aim = {
  /** Where the pearl will come down to the log. */
  land: { x: number; y: number };
  /** The path down to the log, then up from it to the target brick. */
  down: [number, number][];
  up: [number, number][];
  /** Where the log's centre should be, and which part of the log (−1 left end … 1 right end) catches it. */
  paddleX: number;
  u: number;
  /** The brick it will hit. */
  brick: number;
};

/** Follow a straight path with wall bounces until it touches a live brick or reaches `stopY`. */
function ray(
  st: State,
  x: number,
  y: number,
  dx: number,
  dy: number,
  stopY: number,
  maxLen = 900,
) {
  const pts: [number, number][] = [[x, y]];
  let hit = -1;
  for (let d = 0; d < maxLen; d += 1.2) {
    x += dx * 1.2;
    y += dy * 1.2;
    if (x < BALL_R) {
      x = BALL_R;
      dx = Math.abs(dx);
      pts.push([x, y]);
    } else if (x > W - BALL_R) {
      x = W - BALL_R;
      dx = -Math.abs(dx);
      pts.push([x, y]);
    }
    if (y < BALL_R) {
      y = BALL_R;
      dy = Math.abs(dy);
      pts.push([x, y]);
    }
    if (dy > 0 && y >= stopY) break;
    if (y - BALL_R < TOP + 14 * BH) {
      const br = st.bricks.find(
        (b) => b.alive && circleRect(x, y, BALL_R, b.x, b.y, b.w, b.h),
      );
      if (br) {
        hit = br.i;
        break;
      }
    }
  }
  pts.push([x, y]);
  return { pts, hit, x, y };
}

/** What a brick is worth aiming at: golden shells first, then bricks that break in one hit, then the rest. */
function worth(b: Brick) {
  if (b.kind === "rock") return -1;
  const base =
    b.kind === "gold" || b.kind === "tnt"
      ? 6
      : b.kind === "boss" || b.kind === "cage"
        ? 5
        : b.hp === 1
          ? 4
          : 4 - b.hp * 0.8;
  // lower bricks are easier to reach again; the top ones open the way above the wall
  return base + (b.row / 14) * 0.5;
}

/**
 * Hops' suggestion for the falling pearl: where it will land, which spot on the log to catch it with
 * and the brick that sends it to (traced with the same bounce rules as the game). Null when no pearl is
 * falling towards the log.
 */
export function aimFor(st: State): Aim | null {
  const b = st.balls
    .filter((x) => x.stuck === null && x.dy > 0)
    .sort((a, c) => c.y - a.y)[0];
  if (!b) return null;
  const down = ray(st, b.x, b.y, b.dx, b.dy, PADDLE_Y - BALL_R, 1200);
  if (down.hit >= 0) return null;
  const lx = down.x;
  let best: {
    score: number;
    u: number;
    up: [number, number][];
    brick: number;
  } | null = null;
  const reach = st.paddle.w / 2 + BALL_R * 0.5;
  // trace every catch spot first, then pick one whose neighbours hit the same brick: a catch that is
  // a little early or late still works, and the line can't hinge on a brick corner
  const tries: ({ u: number; up: [number, number][]; brick: number } | null)[] =
    [];
  for (let k = -36; k <= 36; k++) {
    const u = k / 40;
    const px = lx - u * reach;
    // the log has to be able to get there
    if (px < st.paddle.w / 2 || px > W - st.paddle.w / 2) {
      tries.push(null);
      continue;
    }
    const a = u * MAX_ANGLE;
    const r = ray(
      st,
      lx,
      PADDLE_Y - BALL_R,
      Math.sin(a),
      -Math.cos(a),
      PADDLE_Y,
    );
    tries.push(r.hit < 0 ? null : { u, up: r.pts, brick: r.hit });
  }
  for (let k = 0; k < tries.length; k++) {
    const t = tries[k];
    if (!t) continue;
    const steady = [-2, -1, 1, 2].filter(
      (d) => tries[k + d]?.brick === t.brick,
    ).length;
    if (steady < 3) continue;
    // prefer a good brick, and a calm catch near the middle of the log
    const score = worth(st.bricks[t.brick]) - Math.abs(t.u) * 0.6;
    if (!best || score > best.score) best = { score, ...t };
  }
  if (!best) return null;
  return {
    land: { x: lx, y: PADDLE_Y - BALL_R },
    down: down.pts,
    up: best.up,
    paddleX: lx - best.u * reach,
    u: best.u,
    brick: best.brick,
  };
}
