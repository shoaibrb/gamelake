/**
 * Space Rocks: the rules, as a pure fixed-step simulation (60 ticks a second).
 *
 * Everything here is deterministic: the same seed and the same inputs, tick by tick, always give the
 * same game, in any browser and on the table server (which replays a race player's inputs to check
 * their score). So the engine only uses + − × ÷ and √ (exact in IEEE 754 everywhere), its own sine
 * table, and its own random numbers kept in the state. No Math.sin/cos/atan2/random in here.
 *
 * The world is a 1000 × 1000 square that wraps at every edge.
 */

export const WORLD = 1000;
export const TPS = 60;
/** Angle units in a full turn. 0 points right, 256 down, 512 left, 768 up. */
export const TURN = 1024;

export type Level = "easy" | "medium" | "hard";

/** Input bits for one tick. */
export const IN_LEFT = 1;
export const IN_RIGHT = 2;
export const IN_THRUST = 4;
export const IN_FIRE = 8;

/* ---------------- deterministic trigonometry ---------------- */

const PI = 3.141592653589793;
/** sin(x) for 0 ≤ x ≤ π/2 by its Taylor series (plain arithmetic, so every engine agrees). */
function sinSeries(x: number): number {
  const x2 = x * x;
  let term = x;
  let sum = x;
  for (let n = 1; n <= 9; n++) {
    term = (-term * x2) / (2 * n * (2 * n + 1));
    sum += term;
  }
  return sum;
}
const SIN: number[] = (() => {
  const q = TURN / 4;
  const quarter: number[] = [];
  for (let k = 0; k <= q; k++)
    quarter.push(k === q ? 1 : sinSeries((k * PI) / (2 * q)));
  const t: number[] = new Array(TURN);
  for (let k = 0; k < TURN; k++) {
    const m = k % (2 * q);
    const v = m <= q ? quarter[m] : quarter[2 * q - m];
    t[k] = k < 2 * q ? v : -v;
  }
  return t;
})();
const wrapA = (a: number) => ((a % TURN) + TURN) % TURN;
export const sinA = (a: number) => SIN[wrapA(Math.round(a))];
export const cosA = (a: number) => SIN[wrapA(Math.round(a) + TURN / 4)];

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
/** Mix two numbers into a new seed. */
function mix(a: number, b: number): number {
  let h =
    Math.imul(a ^ 0x9e3779b9, 0x85ebca6b) ^
    Math.imul(b + 0x632be5ab, 0xc2b2ae35);
  h ^= h >>> 15;
  h = Math.imul(h, 0x2c1b3c6d);
  h ^= h >>> 12;
  return h >>> 0;
}
/** mulberry32, with its state in the game state so a saved or replayed game continues exactly. */
function rnd(st: State): number {
  st.rs = (st.rs + 0x6d2b79f5) | 0;
  let t = st.rs;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/* ---------------- rules per level ---------------- */

export type Config = {
  lives: number;
  /** Rock speed multiplier. */
  speed: number;
  /** Big rocks in wave 1; each wave adds two, up to `maxRocks`. */
  startRocks: number;
  maxRocks: number;
  /** Ticks between saucers. */
  saucerEvery: number;
  /** First wave with small, sharp-shooting saucers. */
  smallFrom: number;
  /** Ticks between saucer shots. */
  saucerFire: number;
  saucerShot: number;
  /** How far off a small saucer's aim may be, in angle units. */
  aimError: number;
  /** An extra ship every this many points. */
  extraEvery: number;
  /** The ship's hit circle, as a share of its drawn size (smaller = more forgiving). */
  hitScale: number;
  /** Ticks a new ship can't be hit. */
  invuln: number;
  /** Most of your shots on screen at once. */
  maxShots: number;
  /** Velocity kept each tick (lower = the ship slows down sooner). */
  drag: number;
};

export const CONFIG: Record<Level, Config> = {
  easy: {
    lives: 5,
    speed: 0.75,
    startRocks: 3,
    maxRocks: 7,
    saucerEvery: 1500,
    smallFrom: 99,
    saucerFire: 120,
    saucerShot: 4.2,
    aimError: 120,
    extraEvery: 5000,
    hitScale: 0.7,
    invuln: 200,
    maxShots: 5,
    drag: 0.985,
  },
  medium: {
    lives: 3,
    speed: 1,
    startRocks: 4,
    maxRocks: 9,
    saucerEvery: 1100,
    smallFrom: 3,
    saucerFire: 80,
    saucerShot: 5.5,
    aimError: 70,
    extraEvery: 10000,
    hitScale: 0.85,
    invuln: 150,
    maxShots: 4,
    drag: 0.991,
  },
  hard: {
    lives: 3,
    speed: 1.3,
    startRocks: 5,
    maxRocks: 10,
    saucerEvery: 800,
    smallFrom: 2,
    saucerFire: 60,
    saucerShot: 6.8,
    aimError: 40,
    extraEvery: 10000,
    hitScale: 0.95,
    invuln: 120,
    maxShots: 4,
    drag: 0.993,
  },
};

export const SHIP_R = 24;
/** Rock radius by size: 3 big, 2 medium, 1 small. */
export const ROCK_R = [0, 26, 48, 86] as const;
/** Points by rock size, and for the two saucers. */
export const ROCK_PTS = [0, 100, 50, 20] as const;
export const SAUCER_PTS = { big: 200, small: 1000 } as const;
export const SAUCER_R = { big: 34, small: 21 } as const;

const ROT = 11; // angle units per tick: a full turn in about 1.5 s
const THRUST = 0.16;
const MAX_V = 7.5;
const SHOT_V = 11;
const SHOT_LIFE = 48;
const FIRE_COOL = 9;
const RESPAWN_T = 110;
const WAVE_T = 140;
const SAFE_R = 200;
const ROCK_V: Record<number, [number, number]> = {
  3: [0.7, 1.5],
  2: [1.1, 2.3],
  1: [1.6, 3.1],
};

/* ---------------- state ---------------- */

export type Ship = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Facing, in angle units. */
  a: number;
  dead: boolean;
  /** Ticks until the next ship may appear. */
  respawn: number;
  /** Ticks left of not being hittable. */
  inv: number;
  thrust: boolean;
  cool: number;
};
export type Rock = {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: 1 | 2 | 3;
  shape: number;
};
export type Shot = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  foe: boolean;
};
export type Saucer = {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  small: boolean;
  fire: number;
  turn: number;
  left: number;
};

export type Ev =
  | { k: "rock"; x: number; y: number; size: number; pts: number }
  | { k: "saucer"; x: number; y: number; small: boolean; pts: number }
  | { k: "die"; x: number; y: number }
  | { k: "fire" }
  | { k: "sfire" }
  | { k: "life" }
  | { k: "wave"; n: number }
  | { k: "saucerIn"; small: boolean }
  | { k: "respawn" }
  | { k: "over" };

export type State = {
  seed: number;
  level: Level;
  tick: number;
  wave: number;
  /** Ticks until the next wave arrives (0 while a wave is on). */
  waveT: number;
  score: number;
  lives: number;
  nextLife: number;
  ship: Ship;
  rocks: Rock[];
  shots: Shot[];
  saucer: Saucer | null;
  saucerT: number;
  rs: number;
  nextId: number;
  over: boolean;
  /** Ticks after the last ship is lost before the game ends (lets the burst play). */
  overT: number;
  /** Waves fully cleared. */
  cleared: number;
  fired: number;
  hits: number;
  /** What happened during the last step (sounds, sparkles); not part of the rules. */
  ev: Ev[];
};

const freshShip = (): Ship => ({
  x: WORLD / 2,
  y: WORLD / 2,
  vx: 0,
  vy: 0,
  a: 768,
  dead: false,
  respawn: 0,
  inv: 0,
  thrust: false,
  cool: 0,
});

export function newGame(level: Level, seed: number): State {
  const st: State = {
    seed: seed >>> 0,
    level,
    tick: 0,
    wave: 0,
    waveT: 0,
    score: 0,
    lives: CONFIG[level].lives,
    nextLife: CONFIG[level].extraEvery,
    ship: freshShip(),
    rocks: [],
    shots: [],
    saucer: null,
    saucerT: 0,
    rs: 0,
    nextId: 1,
    over: false,
    overT: 0,
    cleared: 0,
    fired: 0,
    hits: 0,
    ev: [],
  };
  st.ship.inv = CONFIG[level].invuln;
  startWave(st);
  return st;
}

/** Big rocks for the next wave, from the edges. Every wave's layout depends only on the seed. */
function startWave(st: State) {
  const cfg = CONFIG[st.level];
  st.wave++;
  st.rs = mix(st.seed, st.wave) | 0;
  st.saucerT = 0;
  const n = Math.min(cfg.startRocks + 2 * (st.wave - 1), cfg.maxRocks);
  for (let i = 0; i < n; i++) {
    let x: number;
    let y: number;
    if (rnd(st) < 0.5) {
      x = rnd(st) * WORLD;
      y = 0;
    } else {
      x = 0;
      y = rnd(st) * WORLD;
    }
    // never right on top of the ship
    if (dist2(x, y, st.ship.x, st.ship.y) < 320 * 320) {
      x = (x + WORLD / 2) % WORLD;
      y = (y + WORLD / 2) % WORLD;
    }
    st.rocks.push(makeRock(st, x, y, 3));
  }
  st.ev.push({ k: "wave", n: st.wave });
}

function waveSpeed(st: State) {
  return CONFIG[st.level].speed * Math.min(1.7, 1 + 0.07 * (st.wave - 1));
}

function makeRock(st: State, x: number, y: number, size: 1 | 2 | 3): Rock {
  const [lo, hi] = ROCK_V[size];
  const v = (lo + rnd(st) * (hi - lo)) * waveSpeed(st);
  const a = Math.floor(rnd(st) * TURN);
  return {
    id: st.nextId++,
    x,
    y,
    vx: cosA(a) * v,
    vy: sinA(a) * v,
    size,
    shape: Math.floor(rnd(st) * 8),
  };
}

/** Shortest way from a to b on the wrapping world. */
export function wrapD(a: number, b: number): number {
  let d = b - a;
  if (d > WORLD / 2) d -= WORLD;
  else if (d < -WORLD / 2) d += WORLD;
  return d;
}
function dist2(ax: number, ay: number, bx: number, by: number): number {
  const dx = wrapD(ax, bx);
  const dy = wrapD(ay, by);
  return dx * dx + dy * dy;
}
/** x² by plain multiplication (Math.pow may round differently between engines). */
const sq = (v: number) => v * v;
const wrap = (v: number) => (v < 0 ? v + WORLD : v >= WORLD ? v - WORLD : v);

function addScore(st: State, pts: number) {
  st.score += pts;
  const cfg = CONFIG[st.level];
  while (st.score >= st.nextLife) {
    st.nextLife += cfg.extraEvery;
    if (st.lives < 9) {
      st.lives++;
      st.ev.push({ k: "life" });
    }
  }
}

/** A rock is hit: it breaks into two smaller ones (small rocks just break up). */
function breakRock(st: State, i: number, byPlayer: boolean) {
  const r = st.rocks[i];
  st.rocks.splice(i, 1);
  const pts = byPlayer ? ROCK_PTS[r.size] : 0;
  if (pts) addScore(st, pts);
  st.ev.push({ k: "rock", x: r.x, y: r.y, size: r.size, pts });
  if (r.size > 1) {
    const s = (r.size - 1) as 1 | 2;
    st.rocks.push(makeRock(st, r.x, r.y, s), makeRock(st, r.x, r.y, s));
  }
}

function killShip(st: State) {
  const sh = st.ship;
  sh.dead = true;
  sh.thrust = false;
  sh.respawn = RESPAWN_T;
  st.lives--;
  st.ev.push({ k: "die", x: sh.x, y: sh.y });
  if (st.lives <= 0) st.overT = 100;
}

function killSaucer(st: State, byPlayer: boolean) {
  const s = st.saucer!;
  const pts = byPlayer ? SAUCER_PTS[s.small ? "small" : "big"] : 0;
  if (pts) addScore(st, pts);
  st.ev.push({ k: "saucer", x: s.x, y: s.y, small: s.small, pts });
  st.saucer = null;
  st.saucerT = 0;
}

function spawnSaucer(st: State) {
  const cfg = CONFIG[st.level];
  // later waves bring the small, sharp-shooting saucer more and more often
  const small =
    st.wave >= cfg.smallFrom &&
    rnd(st) < Math.min(0.85, 0.35 + 0.12 * (st.wave - cfg.smallFrom));
  const fromLeft = rnd(st) < 0.5;
  const v = (small ? 2.6 : 2) * Math.min(1.3, cfg.speed);
  st.saucer = {
    id: st.nextId++,
    x: fromLeft ? 0 : WORLD - 0.01,
    y: 120 + rnd(st) * (WORLD - 240),
    vx: fromLeft ? v : -v,
    vy: 0,
    small,
    fire: Math.floor(cfg.saucerFire * 0.7),
    turn: 60,
    left: Math.ceil(WORLD / v),
  };
  st.ev.push({ k: "saucerIn", small });
}

/** Advance the game by one tick with these input bits. */
export function step(st: State, input: number) {
  st.ev = [];
  if (st.over) return;
  const cfg = CONFIG[st.level];
  st.tick++;
  const sh = st.ship;

  // ---- the ship ----
  if (!sh.dead) {
    if (input & IN_LEFT) sh.a = wrapA(sh.a - ROT);
    if (input & IN_RIGHT) sh.a = wrapA(sh.a + ROT);
    sh.thrust = (input & IN_THRUST) !== 0;
    if (sh.thrust) {
      sh.vx += cosA(sh.a) * THRUST;
      sh.vy += sinA(sh.a) * THRUST;
      const v2 = sh.vx * sh.vx + sh.vy * sh.vy;
      if (v2 > MAX_V * MAX_V) {
        const k = MAX_V / Math.sqrt(v2);
        sh.vx *= k;
        sh.vy *= k;
      }
    }
    sh.vx *= cfg.drag;
    sh.vy *= cfg.drag;
    sh.x = wrap(sh.x + sh.vx);
    sh.y = wrap(sh.y + sh.vy);
    if (sh.inv > 0) sh.inv--;
    if (sh.cool > 0) sh.cool--;
    if (
      input & IN_FIRE &&
      sh.cool === 0 &&
      st.shots.filter((s) => !s.foe).length < cfg.maxShots
    ) {
      const c = cosA(sh.a);
      const s = sinA(sh.a);
      st.shots.push({
        x: wrap(sh.x + c * SHIP_R),
        y: wrap(sh.y + s * SHIP_R),
        vx: c * SHOT_V + sh.vx * 0.5,
        vy: s * SHOT_V + sh.vy * 0.5,
        life: SHOT_LIFE,
        foe: false,
      });
      sh.cool = FIRE_COOL;
      st.fired++;
      st.ev.push({ k: "fire" });
    }
  } else if (st.lives > 0) {
    if (sh.respawn > 0) sh.respawn--;
    // a new ship appears in the middle once nothing is about to hit it there
    else if (
      !st.rocks.some(
        (r) =>
          dist2(r.x, r.y, WORLD / 2, WORLD / 2) < sq(SAFE_R + ROCK_R[r.size]),
      ) &&
      !(
        st.saucer &&
        dist2(st.saucer.x, st.saucer.y, WORLD / 2, WORLD / 2) < SAFE_R * SAFE_R
      )
    ) {
      st.ship = { ...freshShip(), inv: cfg.invuln };
      st.ev.push({ k: "respawn" });
    }
  } else if (st.overT > 0 && --st.overT === 0) {
    st.over = true;
    st.ev.push({ k: "over" });
    return;
  }

  // ---- rocks, shots, saucer move ----
  for (const r of st.rocks) {
    r.x = wrap(r.x + r.vx);
    r.y = wrap(r.y + r.vy);
  }
  for (const s of st.shots) {
    s.x = wrap(s.x + s.vx);
    s.y = wrap(s.y + s.vy);
    s.life--;
  }
  st.shots = st.shots.filter((s) => s.life > 0);

  const sc = st.saucer;
  if (sc) {
    sc.x += sc.vx;
    sc.y = wrap(sc.y + sc.vy);
    if (--sc.left <= 0 || sc.x < 0 || sc.x >= WORLD) st.saucer = null;
    else {
      if (--sc.turn <= 0) {
        sc.turn = 50 + Math.floor(rnd(st) * 70);
        const d = Math.floor(rnd(st) * 3) - 1;
        sc.vy = d * Math.abs(sc.vx) * 0.8;
      }
      if (--sc.fire <= 0) {
        sc.fire = cfg.saucerFire;
        let a: number;
        if (sc.small && !st.ship.dead) {
          // aim at the ship, a little off
          const dx = wrapD(sc.x, st.ship.x);
          const dy = wrapD(sc.y, st.ship.y);
          a = angleOf(dx, dy) + Math.floor((rnd(st) * 2 - 1) * cfg.aimError);
        } else a = Math.floor(rnd(st) * TURN);
        st.shots.push({
          x: sc.x,
          y: sc.y,
          vx: cosA(a) * cfg.saucerShot,
          vy: sinA(a) * cfg.saucerShot,
          life: 70,
          foe: true,
        });
        st.ev.push({ k: "sfire" });
      }
    }
  } else if (st.waveT === 0 && st.rocks.length) {
    // saucers come sooner when only a few rocks are left
    st.saucerT += st.rocks.length <= 3 ? 2 : 1;
    if (st.saucerT >= cfg.saucerEvery) spawnSaucer(st);
  }

  // ---- hits ----
  for (let i = st.shots.length - 1; i >= 0; i--) {
    const s = st.shots[i];
    let hit = false;
    for (let j = st.rocks.length - 1; j >= 0; j--) {
      const r = st.rocks[j];
      if (dist2(s.x, s.y, r.x, r.y) < ROCK_R[r.size] * ROCK_R[r.size]) {
        if (!s.foe) st.hits++;
        breakRock(st, j, !s.foe);
        hit = true;
        break;
      }
    }
    if (!hit && !s.foe && st.saucer) {
      const R = SAUCER_R[st.saucer.small ? "small" : "big"];
      if (dist2(s.x, s.y, st.saucer.x, st.saucer.y) < R * R) {
        st.hits++;
        killSaucer(st, true);
        hit = true;
      }
    }
    if (!hit && s.foe && !st.ship.dead && st.ship.inv === 0) {
      const R = SHIP_R * cfg.hitScale;
      if (dist2(s.x, s.y, st.ship.x, st.ship.y) < R * R) {
        killShip(st);
        hit = true;
      }
    }
    if (hit) st.shots.splice(i, 1);
  }
  if (st.saucer) {
    const sc2 = st.saucer;
    const R = SAUCER_R[sc2.small ? "small" : "big"];
    const j = st.rocks.findIndex(
      (r) => dist2(sc2.x, sc2.y, r.x, r.y) < sq(R + ROCK_R[r.size] * 0.85),
    );
    if (j >= 0) {
      breakRock(st, j, false);
      killSaucer(st, false);
    }
  }
  const ship = st.ship;
  if (!ship.dead && ship.inv === 0) {
    const R = SHIP_R * cfg.hitScale;
    const j = st.rocks.findIndex(
      (r) => dist2(ship.x, ship.y, r.x, r.y) < sq(R + ROCK_R[r.size] * 0.88),
    );
    if (j >= 0) {
      breakRock(st, j, true);
      killShip(st);
    } else if (
      st.saucer &&
      dist2(ship.x, ship.y, st.saucer.x, st.saucer.y) <
        sq(R + SAUCER_R[st.saucer.small ? "small" : "big"])
    ) {
      killSaucer(st, true);
      killShip(st);
    }
  }

  // ---- next wave ----
  if (!st.rocks.length && st.lives > 0) {
    if (st.waveT === 0) {
      st.waveT = WAVE_T;
      st.cleared++;
    } else if (--st.waveT === 0) startWave(st);
  }
}

/** Angle units pointing along (dx, dy), from the sine table (no atan2). */
export function angleOf(dx: number, dy: number): number {
  const len = Math.sqrt(dx * dx + dy * dy);
  if (len === 0) return 0;
  const c = dx / len;
  const s = dy / len;
  // binary search the quarter turn on |sin|, then place it in its quadrant
  const as = Math.abs(s);
  let lo = 0;
  let hi = TURN / 4;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (SIN[mid] < as) lo = mid;
    else hi = mid;
  }
  const q = as - SIN[lo] < SIN[hi] - as ? lo : hi;
  if (c >= 0) return s >= 0 ? q : wrapA(TURN - q);
  return s >= 0 ? TURN / 2 - q : TURN / 2 + q;
}

/** Stars earned: waves cleared 1 / 3 / 5. */
export function stars(st: State): number {
  return st.cleared >= 5 ? 3 : st.cleared >= 3 ? 2 : st.cleared >= 1 ? 1 : 0;
}

/* ---------------- input log (races) ---------------- */

const LETTERS = "abcdefghijklmnop";

/** Run-length code for a list of per-tick inputs: a letter per input value, then a count when above 1. */
export function encodeInputs(inputs: number[]): string {
  let out = "";
  let i = 0;
  while (i < inputs.length) {
    let j = i + 1;
    while (j < inputs.length && inputs[j] === inputs[i]) j++;
    out += LETTERS[inputs[i] & 15] + (j - i > 1 ? String(j - i) : "");
    i = j;
  }
  return out;
}

/** The inputs back from their code, or null when the code is malformed or longer than `max` ticks. */
export function decodeInputs(code: string, max = Infinity): number[] | null {
  if (!/^([a-p]\d*)*$/.test(code)) return null;
  const out: number[] = [];
  const re = /([a-p])(\d*)/g;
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
