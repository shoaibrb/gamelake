/**
 * Dino Run: the rules, as a pure fixed-step simulation (60 ticks a second).
 *
 * Deterministic: the same seed and the same inputs, tick by tick, always give the same run, in any
 * browser and on the table server (which replays a race player's inputs to check their distance).
 * Only + − × ÷ and the engine's own random numbers (kept in the state) are used here.
 *
 * The course depends only on the seed and the clock, never on what the player does: obstacles are
 * spawned by distance, and the speed is a function of time. So everyone on the same seed meets the
 * same reeds, rocks, logs and dragonflies in the same places (the Daily and online races rely on it).
 *
 * World units: the visible strip is VIEW_W × VIEW_H. x grows to the right; heights are measured up
 * from the ground line (h = 0 is standing on the shore).
 */

export const TPS = 60;
export const VIEW_W = 560;
export const VIEW_H = 350;
/** Screen y of the ground line (heights are measured up from here). */
export const GROUND_Y = 292;
/** The dino's left edge. */
export const DINO_X = 62;
/** World units per metre on the score. */
export const UNITS_PER_M = 40;

export type Level = "easy" | "medium" | "hard";
/** Races run the Medium rules without berries: the best distance wins. */
export type Rules = Level | "race";

/** Input bits for one tick. */
export const IN_JUMP = 1;
export const IN_DUCK = 2;

/* ---------------- deterministic random numbers ---------------- */

/** FNV-1a, for turning text into a seed. */
export function hashText(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
/** mulberry32, with its state in the game state so a replayed run continues exactly. */
function rnd(st: State): number {
  st.rs = (st.rs + 0x6d2b79f5) | 0;
  let t = st.rs;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const pickN = (st: State, n: number) => Math.floor(rnd(st) * n);

/* ---------------- rules per level ---------------- */

export type Config = {
  /** Crashes you can take (Easy forgives a couple). */
  lives: number;
  /** Speed at the start, the most it reaches, and how much it grows each tick (units per tick). */
  v0: number;
  vMax: number;
  accel: number;
  /** Ticks of breathing room after landing before the next obstacle can arrive. */
  react: number;
  /** Up to this many extra ticks of random gap (shrinks as the run goes on). */
  extra: number;
  /** Dragonflies start after this many metres, with this chance per obstacle. */
  flyFrom: number;
  flyP: number;
  /** Longest log (units). */
  logMax: number;
  /** Two obstacles close together (a pair you clear with one jump) after this many metres; 0 = never. */
  pairsFrom: number;
  /** Extra forgiveness on every hitbox edge (units). */
  slack: number;
  berries: boolean;
};

export const CONFIG: Record<Rules, Config> = {
  easy: {
    lives: 3,
    v0: 4.6,
    vMax: 9,
    accel: 0.0011,
    react: 26,
    extra: 62,
    flyFrom: 260,
    flyP: 0.2,
    logMax: 78,
    pairsFrom: 0,
    slack: 6,
    berries: true,
  },
  medium: {
    lives: 1,
    v0: 5.6,
    vMax: 11.5,
    accel: 0.0011,
    react: 17,
    extra: 48,
    flyFrom: 120,
    flyP: 0.27,
    logMax: 92,
    pairsFrom: 450,
    slack: 4,
    berries: true,
  },
  hard: {
    lives: 1,
    v0: 7,
    vMax: 13.5,
    accel: 0.0015,
    react: 9,
    extra: 32,
    flyFrom: 50,
    flyP: 0.38,
    logMax: 100,
    pairsFrom: 150,
    slack: 3,
    berries: true,
  },
  race: {
    lives: 1,
    v0: 5.6,
    vMax: 11.5,
    accel: 0.0011,
    react: 17,
    extra: 48,
    flyFrom: 120,
    flyP: 0.27,
    logMax: 92,
    pairsFrom: 450,
    slack: 4,
    berries: false,
  },
};

/* ---------------- physics ---------------- */

export const JUMP_V = 10.5;
export const GRAVITY = 0.6;
/** Gravity while the jump is held on the way up (for up to HOLD_TICKS): the longer you hold, the higher. */
export const GRAVITY_HOLD = 0.34;
export const HOLD_TICKS = 14;
/** Ducking in the air drops you fast. */
export const GRAVITY_DROP = 1.9;
/** A jump pressed this many ticks before landing still happens on landing. */
const BUFFER_TICKS = 7;
/** A berry is worth this many points on top of the metres. */
export const BERRY_PTS = 10;

export const DINO = { w: 46, h: 52, duckW: 60, duckH: 30 } as const;

export type ObKind = "reed" | "rock" | "log" | "fly";
export type Obstacle = {
  id: number;
  kind: ObKind;
  /** Left edge, screen units. */
  x: number;
  w: number;
  /** Bottom of it, above the ground (0 for things standing on the shore). */
  y: number;
  h: number;
  /** Look variant (how many reeds, which rock…). */
  v: number;
  /** Knocked over in a forgiven crash (Easy): it can't hit you again. */
  hit?: boolean;
  /** You've got past it. */
  passed?: boolean;
};
export type Berry = { id: number; x: number; y: number; got?: boolean };

export type Ev =
  | { k: "jump"; high?: boolean }
  | { k: "land"; drop: number }
  | { k: "duck" }
  | { k: "berry"; x: number; y: number; n: number }
  | { k: "hit"; x: number; y: number; lives: number; kind: ObKind }
  | { k: "close" }
  | { k: "milestone"; m: number }
  | { k: "over" };

export type State = {
  rules: Rules;
  seed: number;
  rs: number;
  tick: number;
  /** Units per tick right now. */
  v: number;
  /** Units run so far. */
  run: number;
  /** When the course spawns its next obstacle (in `run` units). */
  nextAt: number;
  /** Height of the dino's feet above the ground, and its vertical speed (up is +). */
  h: number;
  vy: number;
  ground: boolean;
  ducking: boolean;
  /** Ticks the jump has been held on the way up. */
  held: number;
  jumpHeld: boolean;
  /** Ticks left on a buffered jump. */
  buf: number;
  prevIn: number;
  lives: number;
  /** Ticks left of blinking after a forgiven crash. */
  safe: number;
  berries: number;
  /** Berries picked in a row without missing one (for the chime pitch). */
  streak: number;
  obs: Obstacle[];
  food: Berry[];
  nextId: number;
  /** Last 100 m milestone announced. */
  mile: number;
  over: boolean;
  ev: Ev[];
};

export function newGame(rules: Rules, seed: number): State {
  const st: State = {
    rules,
    seed: seed >>> 0,
    rs: (seed >>> 0) ^ 0x5bd1e995,
    tick: 0,
    v: CONFIG[rules].v0,
    run: 0,
    nextAt: 420,
    h: 0,
    vy: 0,
    ground: true,
    ducking: false,
    held: 0,
    jumpHeld: false,
    buf: 0,
    prevIn: 0,
    lives: CONFIG[rules].lives,
    safe: 0,
    berries: 0,
    streak: 0,
    obs: [],
    food: [],
    nextId: 1,
    mile: 0,
    over: false,
    ev: [],
  };
  // warm the generator so nearby seeds don't start alike
  for (let i = 0; i < 4; i++) rnd(st);
  return st;
}

export const metres = (st: State) => Math.floor(st.run / UNITS_PER_M);
export const score = (st: State) =>
  metres(st) + (st.rules === "race" ? 0 : st.berries * BERRY_PTS);

/** The dino's hit boxes right now: [left, bottom, right, top] in screen x and height. */
export function dinoBoxes(st: State): [number, number, number, number][] {
  const x = DINO_X;
  const h = st.h;
  if (st.ducking)
    return [[x + 4, h + 2, x + DINO.duckW - 4, h + DINO.duckH - 3]];
  return [
    // body and legs
    [x + 6, h + 2, x + 32, h + 32],
    // head and neck
    [x + 20, h + 26, x + DINO.w - 2, h + DINO.h - 3],
  ];
}

function overlaps(st: State, o: Obstacle): boolean {
  const s = CONFIG[st.rules].slack;
  const l = o.x + s;
  const r = o.x + o.w - s;
  const b = o.y + (o.y > 0 ? s * 0.5 : 0);
  const t = o.y + o.h - s;
  for (const [bl, bb, br, bt] of dinoBoxes(st))
    if (br > l && bl < r && bt > b && bb < t) return true;
  return false;
}

/* ---------------- the course ---------------- */

/** Ticks a plain tap jump stays in the air. */
const AIR_TICKS = (2 * JUMP_V) / GRAVITY;

function spawn(st: State) {
  const c = CONFIG[st.rules];
  const m = st.run / UNITS_PER_M;
  const x = VIEW_W + 30;
  let w = 0;
  const roll = rnd(st);
  const id = st.nextId++;
  if (m >= c.flyFrom && roll < c.flyP) {
    // dragonflies: low ones you jump, middle ones you duck, high ones fly over you
    const a = rnd(st);
    const alt = a < 0.3 ? 6 : a < 0.75 ? 34 : 66;
    st.obs.push({ id, kind: "fly", x, w: 42, y: alt, h: 22, v: pickN(st, 3) });
    w = 42;
  } else {
    const k = rnd(st);
    if (k < 0.4) {
      const n = 1 + pickN(st, m < 80 ? 2 : 3);
      w = n === 1 ? 16 : n === 2 ? 32 : 46;
      st.obs.push({
        id,
        kind: "reed",
        x,
        w,
        y: 0,
        h: n === 2 ? 40 : 34 + pickN(st, 5),
        v: n,
      });
    } else if (k < 0.72) {
      const big = rnd(st) < 0.5;
      w = big ? 42 : 30;
      st.obs.push({
        id,
        kind: "rock",
        x,
        w,
        y: 0,
        h: big ? 30 : 22,
        v: big ? 1 : 0,
      });
    } else {
      w = 60 + Math.floor(rnd(st) * (c.logMax - 60));
      st.obs.push({ id, kind: "log", x, w, y: 0, h: 22, v: pickN(st, 2) });
    }
    // later on: a second, small obstacle right behind the first, cleared with the same (held) jump
    if (c.pairsFrom && m >= c.pairsFrom && w <= 34 && rnd(st) < 0.22) {
      const gap = 14 + pickN(st, 10);
      st.obs.push({
        id: st.nextId++,
        kind: "rock",
        x: x + w + gap,
        w: 30,
        y: 0,
        h: 22,
        v: 0,
      });
      w += gap + 30;
    }
  }
  // the gap after it grows with the speed, so it's always a fair jump
  const fade = Math.max(0.45, 1 - m / 2500);
  const gapTicks = AIR_TICKS + c.react + rnd(st) * c.extra * fade;
  st.nextAt = st.run + w + st.v * gapTicks;
  // a few berries in the gap: some on the path, some up where only a jump reaches
  if (c.berries && rnd(st) < 0.55) {
    const n = 1 + pickN(st, 3);
    const up = rnd(st) < 0.45;
    const gapLen = st.nextAt - st.run - w;
    const start = x + w + gapLen * 0.35;
    for (let i = 0; i < n; i++) {
      const bx = start + i * 26;
      const by = up ? 70 + (i === 1 ? 14 : 0) : 14;
      st.food.push({ id: st.nextId++, x: bx, y: by });
    }
  }
}

/* ---------------- one tick ---------------- */

export function step(st: State, input: number) {
  st.ev = [];
  if (st.over) return;
  const c = CONFIG[st.rules];
  const jump = (input & IN_JUMP) !== 0;
  const duck = (input & IN_DUCK) !== 0 && !jump;
  const pressed = jump && !(st.prevIn & IN_JUMP);
  st.prevIn = input;
  st.tick++;

  // speed: a function of time only, so the course is the same for everyone
  st.v = Math.min(c.vMax, c.v0 + c.accel * st.tick);

  // the dino
  const doJump = () => {
    st.ground = false;
    st.ducking = false;
    st.vy = JUMP_V;
    st.held = 0;
    st.jumpHeld = true;
    st.buf = 0;
    st.ev.push({ k: "jump" });
  };
  if (st.ground) {
    if (pressed || (st.buf > 0 && jump)) doJump();
    else {
      const was = st.ducking;
      st.ducking = duck;
      if (duck && !was) st.ev.push({ k: "duck" });
    }
  } else if (pressed) st.buf = BUFFER_TICKS;
  if (st.buf > 0) st.buf--;
  if (!st.ground) {
    if (!jump) st.jumpHeld = false;
    let g = GRAVITY;
    if (duck) g = GRAVITY_DROP;
    else if (st.jumpHeld && st.vy > 0 && st.held < HOLD_TICKS) {
      g = GRAVITY_HOLD;
      st.held++;
      if (st.held === HOLD_TICKS) st.ev.push({ k: "jump", high: true });
    }
    st.vy -= g;
    st.h += st.vy;
    if (st.h <= 0) {
      const drop = -st.vy;
      st.h = 0;
      st.vy = 0;
      st.ground = true;
      st.ducking = duck;
      st.ev.push({ k: "land", drop });
      // a jump pressed just before landing
      if (st.buf > 0 && jump) doJump();
    }
  }

  // the course moves past
  st.run += st.v;
  for (const o of st.obs) o.x -= o.kind === "fly" ? st.v * 1.08 : st.v;
  for (const b of st.food) b.x -= st.v;
  st.obs = st.obs.filter((o) => o.x + o.w > -60);
  st.food = st.food.filter((b) => b.x > -40 && !b.got);
  while (st.run >= st.nextAt) spawn(st);

  // berries
  const boxes = dinoBoxes(st);
  for (const b of st.food) {
    if (b.got) continue;
    const hit = boxes.some(
      ([l, bo, r, t]) =>
        b.x + 9 > l - 4 &&
        b.x - 9 < r + 4 &&
        b.y + 9 > bo - 4 &&
        b.y - 9 < t + 4,
    );
    if (hit) {
      b.got = true;
      st.berries++;
      st.streak++;
      st.ev.push({ k: "berry", x: b.x, y: b.y, n: st.streak });
    } else if (b.x < DINO_X - 30) {
      b.got = true;
      st.streak = 0;
    }
  }

  // obstacles
  if (st.safe > 0) st.safe--;
  for (const o of st.obs) {
    if (o.hit) continue;
    if (!o.passed && o.x + o.w < DINO_X + 4) {
      o.passed = true;
      // a close call: the feet (or head) only just cleared it
      const gapUp = st.h - (o.y + o.h);
      if (o.y === 0 && gapUp >= 0 && gapUp < 7) st.ev.push({ k: "close" });
    }
    if (st.safe > 0 || !overlaps(st, o)) continue;
    o.hit = true;
    st.lives--;
    st.streak = 0;
    st.ev.push({
      k: "hit",
      x: o.x + o.w / 2,
      y: o.y + o.h / 2,
      lives: st.lives,
      kind: o.kind,
    });
    if (st.lives <= 0) {
      st.over = true;
      st.ev.push({ k: "over" });
      return;
    }
    st.safe = 90;
  }

  const m = Math.floor(metres(st) / 100) * 100;
  if (m > st.mile) {
    st.mile = m;
    st.ev.push({ k: "milestone", m });
  }
}

/** A copy to try moves on (Teach me looks ahead with it). */
export function clone(st: State): State {
  return {
    ...st,
    obs: st.obs.map((o) => ({ ...o })),
    food: st.food.map((b) => ({ ...b })),
    ev: [],
  };
}

/* ---------------- day and night ---------------- */

/** How dark it is, 0 (day) to 1 (night): every 700 m night falls for a while. */
export function nightOf(st: State): number {
  const m = st.run / UNITS_PER_M;
  const p = m % 700;
  if (p < 480) return 0;
  if (p < 520) return (p - 480) / 40;
  if (p < 660) return 1;
  return 1 - (p - 660) / 40;
}

/** Stars earned for a run's distance, per level. */
export const STAR_M: Record<Rules, [number, number, number]> = {
  easy: [150, 400, 800],
  medium: [200, 500, 1000],
  hard: [250, 600, 1200],
  race: [200, 500, 1000],
};
export function stars(st: State): number {
  const m = metres(st);
  const s = STAR_M[st.rules];
  return m >= s[2] ? 3 : m >= s[1] ? 2 : m >= s[0] ? 1 : 0;
}

/* ---------------- input log (races) ---------------- */

const LETTERS = "abcd";

/** Run-length code for a list of per-tick inputs: a letter per input value, then a count when above 1. */
export function encodeInputs(inputs: number[]): string {
  let out = "";
  let i = 0;
  while (i < inputs.length) {
    let j = i + 1;
    while (j < inputs.length && inputs[j] === inputs[i]) j++;
    out += LETTERS[inputs[i] & 3] + (j - i > 1 ? String(j - i) : "");
    i = j;
  }
  return out;
}

/** The inputs back from their code, or null when the code is malformed or longer than `max` ticks. */
export function decodeInputs(code: string, max = Infinity): number[] | null {
  if (!/^([a-d]\d{0,6})*$/.test(code)) return null;
  const out: number[] = [];
  const re = /([a-d])(\d*)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(code))) {
    const n = m[2] ? Number(m[2]) : 1;
    if (!(n >= 1) || out.length + n > max) return null;
    const v = LETTERS.indexOf(m[1]);
    for (let k = 0; k < n; k++) out.push(v);
  }
  return out;
}

/** Play `inputs` on from `st` (in place). */
export function run(st: State, inputs: number[]) {
  for (const b of inputs) {
    if (st.over) break;
    step(st, b);
  }
  st.ev = [];
  return st;
}
