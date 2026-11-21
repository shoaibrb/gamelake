/**
 * Bubble Shooter engine: a hex-packed field in "bubble units" (one bubble radius = 1). Pure functions,
 * shared by the game, "Teach me" and the tuning simulation.
 *
 * Row r holds COLS bubbles when even and COLS - 1 when odd (odd rows are shifted right by one radius).
 * The grid hangs from a ceiling that can move down a row every few shots.
 *
 * Tall levels (21 Nov 2026, Shoaib approved the "Arcade games: own frame" canvas): a level can run far above the
 * screen. `drops` is the field's offset in rows: negative while the top is out of sight, and the field follows its
 * lowest bubble (kept on row TARGET) so the wall slides down to the player as they clear it. Once the ceiling is on
 * screen the old rule takes over (`ceil` = rows the ceiling has come down). Shapes repeat in bands of BAND rows, each
 * starting with a full row, so a gap in a shape never lets a shot fly far up out of sight; shots stop at the screen's
 * top edge anyway (`trace`).
 *
 * Levels (Nov 2026): each difficulty is an endless journey. Level n of a difficulty is generated from a
 * seed made of the difficulty and n, so it is the same level for everyone. A level has a shape (heart,
 * diamond, arch…), a goal (clear the board, free the trapped lanterns, drop bubbles, reach a score),
 * a number of shots, and special bubbles that arrive a few at a time as the levels go on:
 *   bomb (blows up two rings around it), rainbow (joins any colour), star (pops every bubble of the
 *   colour that touches it), ice (frozen: thaws when a bubble next to it pops) and chained (holds on by
 *   itself until a bubble next to it pops). Trapped lanterns go free when their bubble falls or pops.
 * Boosters are shots the player earns: fireball (burns a line), bomb shot and rainbow shot.
 * Falling bubbles land in five score pockets along the bottom.
 */

export type Mode = "easy" | "medium" | "hard" | "daily";
export type Cell = { r: number; c: number };
/** Cell values: 0–5 colours, BOMB/RAINBOW/STAR/LANTERN specials, EMPTY = -1. */
export type Grid = number[][];
/** Per-cell modifiers on coloured bubbles: 0 none, ICE, CHAIN. */
export type Mods = number[][];
export type Pt = { x: number; y: number };

export const EMPTY = -1;
export const BOMB = 10;
export const RAINBOW = 11;
export const STAR = 12;
export const LANTERN = 13;
export const ICE = 1;
export const CHAIN = 2;
/** Booster shots (in place of a colour in the launcher). */
export const FIRE = 20;
export const BOMB_SHOT = 21;
export const RAINBOW_SHOT = 22;
export type Booster = "fire" | "bomb" | "rainbow" | "aim";
export const BOOSTERS: Booster[] = ["fire", "bomb", "rainbow", "aim"];

export const isColour = (v: number) => v >= 0 && v < 6;

export const COLS = 9;
export const W = COLS * 2; // field width in units
export const ROW_H = Math.sqrt(3);
/** Bubbles must stay above this many rows (counting the dropped ceiling). */
export const DEAD = 11;
/** The grid holds the tallest level (rows above the screen included). */
export const ROWS = 48;
/** While the top of a tall level is out of sight, its lowest bubble sits on this row of the screen. */
export const TARGET = DEAD - 4;
/** Shapes repeat in bands this tall, each opening with a full row. */
const BAND = 6;
export const H = 25.4; // field height in units (room for the score pockets)
export const LAUNCH: Pt = { x: W / 2, y: H - 2.5 };
/** The line bubbles must not cross: bottom edge of row DEAD - 1. */
export const DEAD_Y = 1 + (DEAD - 1) * ROW_H + 1;
/** The score pockets: a strip along the bottom of the play area. */
export const POCKET_Y = DEAD_Y + 0.75;
export const POCKET_H = 1.1;
export const POCKETS = [100, 250, 500, 250, 100];
/** Bubbles slip through gaps a little narrower than they are, which feels fair. */
const HIT = 1.62;
const MAX_ANGLE = (80 * Math.PI) / 180;

export type GoalKind = "clear" | "lanterns" | "drop" | "score";
export type Goal = { kind: GoalKind; need: number };

/** Everything that makes one level. */
export type Level = {
  mode: Mode;
  n: number;
  boss: boolean;
  colours: number;
  shape: string;
  goal: Goal;
  shots: number;
  /** Shots between ceiling drops (Infinity = the ceiling stays). */
  drop: number;
  /** Aim line length in units (Infinity = until it hits, with a ghost where it sticks). */
  aim: number;
  /** Score for the second and third star. */
  stars: [number, number];
};

export type State = {
  mode: Mode;
  level: Level;
  grid: Grid;
  mods: Mods;
  /** The field's offset in rows: negative while the top of a tall level is above the screen. */
  drops: number;
  /** Rows the ceiling has come down since it reached the screen. */
  ceil: number;
  /** Rows out of sight above the screen when the level began (for the "to the top" gauge). */
  hidden0: number;
  shots: number;
  shotsLeft: number;
  /** Shots left before the ceiling drops. */
  untilDrop: number;
  cur: number;
  next: number;
  /** The colour put aside while a booster shot is in the launcher. */
  saved: number | null;
  /** Shots that still get the long aim. */
  longAim: number;
  score: number;
  /** Shots in a row that popped something. */
  combo: number;
  freed: number;
  droppedTotal: number;
  start: number;
  over: "won" | "lost" | null;
  seed: number;
};

/* ---------------- random ---------------- */

function mulberry(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
/** Advance the state's seed and return a number in [0, 1). */
function roll(s: State): number {
  s.seed = (s.seed + 0x6d2b79f5) >>> 0;
  let t = s.seed;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
function hashStr(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/* ---------------- geometry ---------------- */

export const width = (r: number) => (r % 2 ? COLS - 1 : COLS);

export function centre(r: number, c: number, drops: number): Pt {
  return { x: 1 + 2 * c + (r % 2 ? 1 : 0), y: 1 + (r + drops) * ROW_H };
}

export function neighbours(r: number, c: number): Cell[] {
  const odd = r % 2 === 1;
  const d = odd
    ? [
        [0, -1],
        [0, 1],
        [-1, 0],
        [-1, 1],
        [1, 0],
        [1, 1],
      ]
    : [
        [0, -1],
        [0, 1],
        [-1, -1],
        [-1, 0],
        [1, -1],
        [1, 0],
      ];
  const out: Cell[] = [];
  for (const [dr, dc] of d) {
    const nr = r + dr;
    const nc = c + dc;
    if (nr >= 0 && nr < ROWS && nc >= 0 && nc < width(nr)) out.push({ r: nr, c: nc });
  }
  return out;
}

export function emptyGrid(): Grid {
  return Array.from({ length: ROWS }, () => Array(COLS).fill(EMPTY));
}
const emptyMods = (): Mods => Array.from({ length: ROWS }, () => Array(COLS).fill(0));

export function count(g: Grid): number {
  let n = 0;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < width(r); c++) if (g[r][c] >= 0) n++;
  return n;
}

/** Colours still on the board (the colours a shot may be). Frozen bubbles count: they'll thaw. */
export function coloursOnBoard(g: Grid): number[] {
  const set = new Set<number>();
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < width(r); c++) if (isColour(g[r][c])) set.add(g[r][c]);
  return [...set].sort((a, b) => a - b);
}

export function lanternsLeft(g: Grid): number {
  let n = 0;
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < width(r); c++) if (g[r][c] === LANTERN) n++;
  return n;
}

/** Where the field sits. While the ceiling is above the screen, the field follows the bottom of the wall, keeping it on
 *  row TARGET (it slides down as the wall is cleared, and back up when bubbles stick below). A few stragglers hanging
 *  below the wall don't hold it up: they may sit up to two rows above the line. The line can't be reached until the
 *  ceiling comes into view; from then on the field hangs from the ceiling as on a short level. */
export function follow(s: State) {
  const low = lowestRow(s.grid);
  // the wall's bottom: the lowest row with at least STRAY bubbles at or under it
  let ref = low;
  for (let r = low, n = 0; r >= 0; r--) {
    for (let c = 0; c < width(r); c++) if (s.grid[r][c] >= 0) n++;
    if (n >= STRAY) {
      ref = r;
      break;
    }
  }
  const lift = Math.min(0, TARGET - ref, DEAD - 2 - low);
  s.drops = lift < 0 ? lift : s.ceil;
}
const STRAY = 4;

/** Rows still out of sight above the screen. */
export const rowsAbove = (s: State) => Math.max(0, -s.drops);

/* ---------------- levels ---------------- */

/** The shapes levels are built from: true where a bubble goes (row r, column c, rows in the level). */
const SHAPES: Record<string, (r: number, c: number, rows: number) => boolean> = {
  full: () => true,
  heart: (r, c, rows) => {
    const x = (c + (r % 2 ? 0.5 : 0) - 4) / 4.5;
    const y = (r / Math.max(1, rows - 1)) * 1.9 - 0.75;
    const v = (x * x + y * y - 1) ** 3 - x * x * (-y) ** 3;
    return v <= 0.08;
  },
  diamond: (r, c, rows) => {
    const x = Math.abs(c + (r % 2 ? 0.5 : 0) - 4);
    const mid = (rows - 1) / 2;
    return x <= 4.6 - Math.abs(r - mid) * (4.2 / Math.max(1, mid));
  },
  arch: (r, c, rows) => {
    const x = c + (r % 2 ? 0.5 : 0);
    return r < 3 || x < 2.6 || x > 5.4 || r >= rows - 1;
  },
  columns: (r, c) => {
    const x = Math.round(c + (r % 2 ? 0.5 : 0));
    return x % 3 !== 1 || r < 2;
  },
  zigzag: (r, c) => {
    const x = c + (r % 2 ? 0.5 : 0);
    const band = Math.floor(r / 2) % 2;
    return r < 2 || (band ? x > 2.4 : x < 5.6);
  },
  funnel: (r, c, rows) => {
    const x = Math.abs(c + (r % 2 ? 0.5 : 0) - 4);
    return x <= 4.6 - (r / Math.max(1, rows - 1)) * 3.4;
  },
  rings: (r, c, rows) => {
    const x = c + (r % 2 ? 0.5 : 0) - 4;
    const y = (r - (rows - 1) / 2) * ROW_H * 0.5;
    const d = Math.hypot(x, y);
    return r < 1 || d > 3.6 || (d > 1.4 && d < 2.4);
  },
  wings: (r, c) => {
    const x = Math.abs(c + (r % 2 ? 0.5 : 0) - 4);
    return r < 2 || x > 1.2;
  },
};
const SHAPE_ORDER = ["full", "heart", "diamond", "arch", "columns", "zigzag", "funnel", "rings", "wings"];
/** Shapes for the bands of a tall level: no channels running up, so a cleared gap never reaches far out of sight. */
const TALL_SHAPES: Record<string, string> = { arch: "diamond", columns: "heart", zigzag: "funnel", rings: "diamond", wings: "heart" };

const MODE_TUNE: Record<"easy" | "medium" | "hard", {
  colours: (n: number) => number;
  maxColours: number;
  /** Extra shots on top of the expected need (bigger = kinder). */
  slack: number;
  rows: (n: number) => number;
  clump: (n: number) => number;
  /** Bubbles a shot is expected to clear (more = fewer shots given). */
  rate: (n: number) => number;
  drop: (n: number) => number;
  aim: number;
}> = {
  easy: {
    colours: (n) => Math.min(5, 3 + Math.floor(n / 12)),
    maxColours: 5,
    slack: 1.6,
    rows: (n) => (n <= 2 ? 6 + n : Math.min(26, 11 + Math.floor(n / 2))),
    clump: (n) => Math.max(0.3, 0.5 - n * 0.006),
    rate: (n) => Math.min(2.7, 1.9 + n * 0.02),
    drop: (n) => (n < 20 ? Infinity : Math.max(9, 14 - Math.floor((n - 20) / 10))),
    aim: Infinity,
  },
  medium: {
    colours: (n) => Math.min(6, 4 + Math.floor((n + 4) / 14)),
    maxColours: 6,
    slack: 1.15,
    rows: (n) => (n <= 2 ? 6 + n : Math.min(32, 13 + Math.floor(n / 2))),
    clump: (n) => Math.max(0.22, 0.38 - n * 0.005),
    rate: (n) => Math.min(3.0, 2.1 + n * 0.02),
    drop: (n) => (n < 8 ? Infinity : Math.max(7, 11 - Math.floor((n - 8) / 8))),
    aim: 26,
  },
  hard: {
    colours: (n) => Math.min(6, 5 + Math.floor((n + 3) / 10)),
    maxColours: 6,
    slack: 0.98,
    rows: (n) => Math.min(38, 14 + Math.floor(n / 2)),
    clump: (n) => Math.max(0.15, 0.28 - n * 0.004),
    rate: (n) => Math.min(3.3, 2.35 + n * 0.02),
    drop: (n) => Math.max(5, 9 - Math.floor(n / 6)),
    aim: 14,
  },
};

/** The level settings for level n of a difficulty (daily: today's seed picks a medium level). */
export function makeLevel(mode: Mode, n: number, seed: number): { level: Level; rng: () => number } {
  const rng = mulberry(seed);
  const tm = mode === "daily" ? "medium" : mode;
  // the daily is a mid-journey medium level
  const nn = mode === "daily" ? 10 + Math.floor(rng() * 20) : n;
  const T = MODE_TUNE[tm];
  const boss = mode !== "daily" && nn % 10 === 0;
  const colours = Math.min(T.maxColours, T.colours(nn) + (boss ? 1 : 0));
  // the first levels are plain rows; then the shapes come in
  const shape = nn <= 2 && mode !== "daily" ? "full" : SHAPE_ORDER[Math.floor(rng() * SHAPE_ORDER.length)];
  // (a tall level only uses the solid shapes: see TALL_SHAPES)
  // goals: the first few levels clear the board; after that they vary, and a boss frees lanterns
  let kind: GoalKind = "clear";
  if (boss) kind = "lanterns";
  else if (nn > 3 || mode === "daily") {
    const r = rng();
    kind = r < 0.36 ? "clear" : r < 0.62 ? "lanterns" : r < 0.82 ? "drop" : "score";
  }
  const level: Level = {
    mode,
    n: nn,
    boss,
    colours,
    shape,
    goal: { kind, need: 0 },
    shots: 0,
    drop: T.drop(nn) * (boss ? 0.85 : 1),
    aim: T.aim,
    stars: [0, 0],
  };
  return { level, rng };
}

/** A new level, ready to play. */
export function newGame(mode: Mode, n: number, seed?: number): State {
  const sd = seed ?? hashStr(`bubble-${mode}-${n}`);
  const { level, rng } = makeLevel(mode, n, sd);
  const tm = mode === "daily" ? "medium" : mode;
  const T = MODE_TUNE[tm];
  const nn = level.n;
  const rows = Math.min(ROWS - DEAD, T.rows(nn) + (level.boss ? 2 : 0));
  const g = emptyGrid();
  const mods = emptyMods();
  const s: State = {
    mode,
    level,
    grid: g,
    mods,
    drops: 0,
    ceil: 0,
    hidden0: 0,
    shots: 0,
    shotsLeft: 0,
    untilDrop: level.drop,
    cur: 0,
    next: 0,
    saved: null,
    longAim: 0,
    score: 0,
    combo: 0,
    freed: 0,
    droppedTotal: 0,
    start: 0,
    over: null,
    seed: (sd ^ 0x9e3779b9) >>> 0 || 1,
  };
  // a short level is one shape; a tall one repeats a solid shape in bands, each band opening with a full row
  const tall = rows > DEAD - 3;
  if (tall) level.shape = TALL_SHAPES[level.shape] ?? level.shape;
  const inShape = SHAPES[level.shape] ?? SHAPES.full;
  const fits = (r: number, c: number) => (!tall ? r === 0 || inShape(r, c, rows) : r % BAND === 0 || inShape(r % BAND, c, BAND + 1));
  const clump = T.clump(nn);
  const C = level.colours;
  // clumpy colours: each bubble often copies a neighbour above or to the left, so there are pairs and
  // triples to aim for from the first shot
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < width(r); c++) {
      if (!fits(r, c)) continue;
      const near = neighbours(r, c)
        .filter((q) => q.r < r || (q.r === r && q.c < c))
        .map((q) => g[q.r][q.c])
        .filter(isColour);
      if (r === 0) {
        // the top row is a mix (no pairs side by side), so it takes real work to cut it loose
        let v = Math.floor(rng() * C);
        if (c > 0 && v === g[0][c - 1]) v = (v + 1 + Math.floor(rng() * (C - 1))) % C;
        g[r][c] = v;
      } else g[r][c] = near.length && rng() < clump ? near[Math.floor(rng() * near.length)] : Math.floor(rng() * C);
    }
  }
  // a shape can leave bits with nothing to hang from: they go
  for (const p of floatingCells(g, mods)) g[p.r][p.c] = EMPTY;

  // specials arrive a few at a time along the journey (every difficulty meets them in the same order)
  const cells: Cell[] = [];
  for (let r = 1; r < rows; r++) for (let c = 0; c < width(r); c++) if (isColour(g[r][c])) cells.push({ r, c });
  const take = (filter: (q: Cell) => boolean = () => true): Cell | null => {
    const ok = cells.filter((q) => isColour(g[q.r][q.c]) && mods[q.r][q.c] === 0 && filter(q));
    if (!ok.length) return null;
    return ok[Math.floor(rng() * ok.length)];
  };
  const k = mode === "daily" ? 25 : nn;
  const extra = level.boss ? 1 : 0;
  // taller levels get more of each special
  const per = Math.max(1, Math.round(rows / 9));
  const nBomb = k >= 2 ? ((rng() < 0.6 ? 1 : 0) + (k >= 15 ? 1 : 0)) * per : 0;
  const nRainbow = k >= 4 ? ((rng() < 0.5 ? 1 : 0) + (k >= 25 && rng() < 0.4 ? 1 : 0)) * per : 0;
  const nStar = k >= 6 && rng() < 0.45 ? per : 0;
  const nIce = k >= 8 ? Math.min(8 * per, (Math.floor((k - 5) / 6) + extra * 2 + Math.floor(rng() * 2)) * per) : 0;
  const nChain = k >= 14 ? Math.min(6 * per, (Math.floor((k - 10) / 8) + extra + Math.floor(rng() * 2)) * per) : 0;
  for (let i = 0; i < nBomb; i++) { const q = take(); if (q) g[q.r][q.c] = BOMB; }
  for (let i = 0; i < nRainbow; i++) { const q = take(); if (q) g[q.r][q.c] = RAINBOW; }
  for (let i = 0; i < nStar; i++) { const q = take(); if (q) g[q.r][q.c] = STAR; }
  for (let i = 0; i < nIce; i++) { const q = take(); if (q) mods[q.r][q.c] = ICE; }
  // a chained bubble holds on by itself, so on a tall level chains only go near the top (one left hanging low would
  // keep the field from following the wall down)
  for (let i = 0; i < nChain; i++) { const q = take((p) => p.r >= 2 && (!tall || p.r < BAND * 2)); if (q) mods[q.r][q.c] = CHAIN; }
  // lanterns to free: high up, in the thick of it (on a tall level, spread up the wall)
  if (level.goal.kind === "lanterns") {
    const want = Math.min(4, 2 + Math.floor(nn / 15) + extra);
    let placed = 0;
    for (let i = 0; i < want; i++) {
      const lo = tall ? 1 + Math.floor((rows * 0.45 * i) / want) : 1;
      const hi = tall ? Math.floor((rows * 0.45 * (i + 1)) / want) : Math.max(2, Math.floor(rows / 2));
      const q = take((p) => p.r >= Math.max(1, lo) && p.r <= hi);
      if (q) {
        g[q.r][q.c] = LANTERN;
        placed++;
      }
    }
    level.goal.need = placed;
    if (!placed) level.goal = { kind: "clear", need: 0 };
  }
  // every colour appears at least three times so it can always be cleared
  for (let kk = 0; kk < C; kk++) {
    let have = 0;
    for (const row of g) for (const v of row) if (v === kk) have++;
    for (let tries = 0; have > 0 && have < 3 && tries < 2000; tries++) {
      const r = Math.floor(rng() * rows);
      const c = Math.floor(rng() * width(r));
      const v = g[r][c];
      if (!isColour(v) || v === kk) continue;
      let vc = 0;
      for (const row of g) for (const x of row) if (x === v) vc++;
      if (vc > 3) {
        g[r][c] = kk;
        have++;
      }
    }
  }

  s.start = count(g);
  follow(s);
  s.hidden0 = rowsAbove(s);
  // shots: enough to finish with a sensible game (the bot tunes these numbers), a little tighter for bosses
  const need = s.start / T.rate(nn);
  const iceCost = nIce * 0.4 + nChain * 0.3;
  let shots = Math.ceil((need + iceCost) * T.slack + 5);
  if (level.goal.kind === "drop") {
    level.goal.need = Math.max(8, Math.round(s.start * (0.35 + Math.min(0.25, nn * 0.004))));
    shots = Math.max(15, Math.ceil(shots * 0.9));
  }
  if (level.goal.kind === "score") {
    level.goal.need = Math.round((s.start * 140) / 50) * 50;
    shots = Math.max(15, Math.ceil(shots * 0.9));
  }
  level.shots = shots;
  s.shotsLeft = shots;
  // stars: a win is one; scores for two and three grow with the board
  level.stars = [Math.round((s.start * 120) / 50) * 50, Math.round((s.start * 215) / 50) * 50];
  s.cur = pickColour(s);
  s.next = pickColour(s);
  return s;
}

/** Shot colours only come from colours still on the board. */
export function pickColour(s: State): number {
  const cols = coloursOnBoard(s.grid);
  if (!cols.length) return 0;
  return cols[Math.floor(roll(s) * cols.length)];
}

/* ---------------- aiming ---------------- */

/** Clamp an aim angle (0 = straight up, negative = left). */
export const clampAngle = (a: number) => Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, a));

export function angleTo(p: Pt): number {
  return clampAngle(Math.atan2(p.x - LAUNCH.x, LAUNCH.y - p.y));
}

export type Trace = { path: Pt[]; cell: Cell | null; end: Pt };

/** Follow a shot from the launcher, bouncing off the side walls, until it touches a bubble, the ceiling or the
 *  screen's top edge (the top of a tall level is out of sight: nothing flies up there). */
export function trace(g: Grid, drops: number, angle: number, through = false): Trace {
  let x = LAUNCH.x;
  let y = LAUNCH.y;
  let dx = Math.sin(angle);
  const dy = -Math.cos(angle);
  const path: Pt[] = [{ x, y }];
  const top = Math.max(1, 1 + drops * ROW_H);
  const step = 0.2;
  for (let i = 0; i < 4000; i++) {
    x += dx * step;
    y += dy * step;
    if (x < 1) {
      x = 2 - x;
      dx = -dx;
      path.push({ x: 1, y });
    } else if (x > W - 1) {
      x = 2 * (W - 1) - x;
      dx = -dx;
      path.push({ x: W - 1, y });
    }
    let hit = y <= top;
    if (!hit && !through) {
      const rr = Math.round((y - 1) / ROW_H) - drops;
      for (let r = Math.max(0, rr - 1); r <= Math.min(ROWS - 1, rr + 1) && !hit; r++) {
        for (let c = 0; c < width(r); c++) {
          if (g[r][c] < 0) continue;
          const p = centre(r, c, drops);
          if ((p.x - x) ** 2 + (p.y - y) ** 2 < HIT * HIT) {
            hit = true;
            break;
          }
        }
      }
    }
    if (hit) {
      const end = { x, y: Math.max(y, top) };
      path.push(end);
      return { path, cell: through ? null : snap(g, drops, end), end };
    }
  }
  return { path, cell: null, end: { x, y } };
}

/** The free cell nearest to where a shot stopped (attached to the ceiling or another bubble). */
export function snap(g: Grid, drops: number, p: Pt, wide = false): Cell | null {
  const rr = Math.round((p.y - 1) / ROW_H) - drops;
  let best: Cell | null = null;
  let bd = Infinity;
  for (let r = wide ? 0 : Math.max(0, rr - 1); r <= (wide ? ROWS - 1 : Math.min(ROWS - 1, rr + 1)); r++) {
    for (let c = 0; c < width(r); c++) {
      if (g[r][c] >= 0) continue;
      if (r > 0 && !neighbours(r, c).some((n) => g[n.r][n.c] >= 0)) continue;
      const q = centre(r, c, drops);
      const d = (q.x - p.x) ** 2 + (q.y - p.y) ** 2;
      if (d < bd) {
        bd = d;
        best = { r, c };
      }
    }
  }
  return best ?? (wide ? null : snap(g, drops, p, true));
}

/** Points along the aim line, spaced for dots, cut after one wall bounce or at the given length. */
export function aimDots(t: Trace, maxLen: number, gap = 1.15, bounces = 1): Pt[] {
  const dots: Pt[] = [];
  let left = maxLen;
  let carry = gap * 0.6;
  const lastSeg = Math.min(t.path.length - 1, bounces + 1);
  for (let i = 0; i < lastSeg && left > 0; i++) {
    const a = t.path[i];
    const b = t.path[i + 1];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    let d = carry;
    while (d <= len && left > 0) {
      const k = d / len;
      dots.push({ x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k });
      d += gap;
      left -= gap;
    }
    carry = d - len;
  }
  return dots;
}

/* ---------------- resolving a shot ---------------- */

export type Hit = Cell & { v: number };
export type Result = {
  cell: Cell | null;
  /** What the shot was (a colour or a booster). */
  shot: number;
  popped: Hit[];
  dropped: (Hit & { pocket: number })[];
  /** Bombs that went off (centre cells), for the shockwave. */
  blasts: Cell[];
  /** Stars that fired, and the colour they cleared. */
  stars: (Cell & { colour: number })[];
  thawed: Cell[];
  unchained: Cell[];
  freed: Cell[];
  /** The field moved: rows it slid down to follow the lowest bubble (tall levels). */
  slid: number;
  /** Cells the fireball burned through (in order), for the flame. */
  burned: Hit[];
  gained: number;
  combo: number;
  ceiling: boolean;
  /** Points for shots left over when the level is won. */
  bonus: number;
};

/** Same-colour group from a cell; rainbows join any colour, frozen bubbles don't join. */
function group(g: Grid, m: Mods, from: Cell, colour: number): Cell[] {
  const seen = new Set<string>([`${from.r},${from.c}`]);
  const q = [from];
  const out: Cell[] = [];
  while (q.length) {
    const cur = q.pop()!;
    out.push(cur);
    for (const n of neighbours(cur.r, cur.c)) {
      const k = `${n.r},${n.c}`;
      if (seen.has(k)) continue;
      const v = g[n.r][n.c];
      if (m[n.r][n.c] === ICE) continue;
      if (v !== colour && v !== RAINBOW) continue;
      seen.add(k);
      q.push(n);
    }
  }
  return out;
}

function connectedAll(g: Grid, from: Cell, held: Set<string>) {
  const q = [from];
  held.add(`${from.r},${from.c}`);
  while (q.length) {
    const cur = q.pop()!;
    for (const n of neighbours(cur.r, cur.c)) {
      const k = `${n.r},${n.c}`;
      if (held.has(k) || g[n.r][n.c] < 0) continue;
      held.add(k);
      q.push(n);
    }
  }
}

/** Bubbles no longer hanging from the ceiling (or from a chained bubble, which holds on by itself). */
function floatingCells(g: Grid, m: Mods): Cell[] {
  const held = new Set<string>();
  for (let c = 0; c < width(0); c++) if (g[0][c] >= 0 && !held.has(`0,${c}`)) connectedAll(g, { r: 0, c }, held);
  for (let r = 1; r < ROWS; r++)
    for (let c = 0; c < width(r); c++)
      if (g[r][c] >= 0 && m[r][c] === CHAIN && !held.has(`${r},${c}`)) connectedAll(g, { r, c }, held);
  const out: Cell[] = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < width(r); c++) if (g[r][c] >= 0 && !held.has(`${r},${c}`)) out.push({ r, c });
  return out;
}
/** Bubbles no longer hanging from the ceiling. */
export function floating(g: Grid, m?: Mods): Cell[] {
  return floatingCells(g, m ?? emptyMods());
}

/** Two rings round a cell. */
function ring2(r: number, c: number): Cell[] {
  const seen = new Set<string>([`${r},${c}`]);
  const out: Cell[] = [{ r, c }];
  let edge: Cell[] = [{ r, c }];
  for (let d = 0; d < 2; d++) {
    const nxt: Cell[] = [];
    for (const e of edge)
      for (const n of neighbours(e.r, e.c)) {
        const k = `${n.r},${n.c}`;
        if (seen.has(k)) continue;
        seen.add(k);
        out.push(n);
        nxt.push(n);
      }
    edge = nxt;
  }
  return out;
}

const blank = (shot: number, cell: Cell | null): Result => ({
  cell,
  shot,
  popped: [],
  dropped: [],
  blasts: [],
  stars: [],
  thawed: [],
  unchained: [],
  freed: [],
  slid: 0,
  burned: [],
  gained: 0,
  combo: 0,
  ceiling: false,
  bonus: 0,
});

/** Pop a set of cells: bombs among them go off too, and lanterns are set free. */
function popCells(s: State, res: Result, cells: Cell[]) {
  const g = s.grid;
  const q = [...cells];
  const done = new Set<string>();
  while (q.length) {
    const p = q.shift()!;
    const k = `${p.r},${p.c}`;
    if (done.has(k)) continue;
    done.add(k);
    const v = g[p.r][p.c];
    if (v < 0) continue;
    if (v === LANTERN) {
      res.freed.push({ r: p.r, c: p.c });
      s.freed++;
    } else res.popped.push({ r: p.r, c: p.c, v });
    g[p.r][p.c] = EMPTY;
    s.mods[p.r][p.c] = 0;
    if (v === BOMB) {
      res.blasts.push({ r: p.r, c: p.c });
      for (const n of ring2(p.r, p.c)) if (g[n.r][n.c] >= 0) q.push(n);
    }
  }
}

/** After pops: neighbours thaw, chains snap; then loose bubbles fall (lanterns among them float free). */
function settle(s: State, res: Result) {
  const g = s.grid;
  const m = s.mods;
  const touched = [...res.popped, ...res.burned];
  for (const p of touched)
    for (const n of neighbours(p.r, p.c)) {
      if (g[n.r][n.c] < 0) continue;
      if (m[n.r][n.c] === ICE) {
        m[n.r][n.c] = 0;
        res.thawed.push(n);
      } else if (m[n.r][n.c] === CHAIN) {
        m[n.r][n.c] = 0;
        res.unchained.push(n);
      }
    }
  const loose = floatingCells(g, m);
  for (const p of loose) {
    const v = g[p.r][p.c];
    g[p.r][p.c] = EMPTY;
    m[p.r][p.c] = 0;
    if (v === LANTERN) {
      res.freed.push(p);
      s.freed++;
      continue;
    }
    // where it lands: under where it fell from, give or take a bounce
    const x = centre(p.r, p.c, s.drops).x + (roll(s) - 0.5) * 7;
    const pocket = Math.max(0, Math.min(POCKETS.length - 1, Math.floor((x / W) * POCKETS.length)));
    res.dropped.push({ ...p, v, pocket });
  }
  s.droppedTotal += res.dropped.length;
}

/** Score the shot, move the ceiling, check the goal, and load the next bubbles. */
function finishShot(s: State, res: Result) {
  const lv = s.level;
  const any = res.popped.length + res.dropped.length + res.freed.length + res.burned.length > 0;
  s.combo = any ? s.combo + 1 : 0;
  res.combo = s.combo;
  const base =
    res.popped.length * 50 +
    res.burned.length * 40 +
    res.dropped.length * 80 +
    res.dropped.reduce((a, d) => a + POCKETS[d.pocket], 0) +
    res.freed.length * 500 +
    res.thawed.length * 20 +
    res.unchained.length * 30;
  const comboMult = s.combo >= 2 ? 1 + Math.min(1, (s.combo - 1) * 0.25) : 1;
  res.gained = Math.round((base * comboMult) / 10) * 10;
  s.score += res.gained;
  s.shots++;
  s.shotsLeft--;
  if (s.longAim > 0) s.longAim--;
  // the field follows the wall down; the ceiling only presses once it's on screen
  const was = s.drops;
  follow(s);
  if (s.drops >= 0) {
    s.untilDrop--;
    if (s.untilDrop <= 0 && count(s.grid) > 0) {
      s.ceil++;
      s.untilDrop = lv.drop;
      res.ceiling = true;
      follow(s);
    }
  }
  res.slid = Math.max(0, s.drops - was - (res.ceiling ? 1 : 0));
  // won?
  const left = count(s.grid);
  const goal = lv.goal;
  const met =
    left === 0 ||
    (goal.kind === "lanterns" && lanternsLeft(s.grid) === 0) ||
    (goal.kind === "drop" && s.droppedTotal >= goal.need) ||
    (goal.kind === "score" && s.score >= goal.need);
  if (met) {
    s.over = "won";
    // shots left over pay out, and a cleared board pays a bit more
    res.bonus = s.shotsLeft * 150 + (left === 0 ? 1000 : 0);
    s.score += res.bonus;
  } else if (lowestRow(s.grid) + s.drops >= DEAD || s.shotsLeft <= 0) s.over = "lost";
  // load: a booster gives the launcher back the colour it put aside; otherwise next becomes current
  const cols = coloursOnBoard(s.grid);
  if (s.saved !== null) {
    s.cur = cols.includes(s.saved) || !cols.length ? s.saved : pickColour(s);
    s.saved = null;
    if (!cols.includes(s.next) && cols.length) s.next = pickColour(s);
  } else {
    s.cur = cols.includes(s.next) || !cols.length ? s.next : pickColour(s);
    s.next = pickColour(s);
  }
}

/** Place the current bubble (or booster) at a cell and play it out. Mutates s. */
export function shoot(s: State, cell: Cell): Result {
  const g = s.grid;
  const shot = s.cur;
  const res = blank(shot, cell);
  if (shot === BOMB_SHOT) {
    res.blasts.push(cell);
    popCells(s, res, ring2(cell.r, cell.c).filter((q) => g[q.r][q.c] >= 0));
  } else if (shot === RAINBOW_SHOT) {
    // the rainbow joins every colour it touches: each group of two or more next to it pops
    const colours = new Set<number>();
    for (const n of neighbours(cell.r, cell.c)) if (isColour(g[n.r][n.c]) && s.mods[n.r][n.c] !== ICE) colours.add(g[n.r][n.c]);
    g[cell.r][cell.c] = RAINBOW;
    const pops: Cell[] = [];
    for (const col of colours) {
      const grp = group(g, s.mods, cell, col);
      if (grp.length >= 3) pops.push(...grp);
    }
    popCells(s, res, pops.length ? pops : []);
  } else {
    g[cell.r][cell.c] = shot;
    const near = neighbours(cell.r, cell.c);
    // a star it touches clears its whole colour
    const star = near.find((n) => g[n.r][n.c] === STAR);
    const grp = group(g, s.mods, cell, shot);
    const pops: Cell[] = [];
    if (star) {
      res.stars.push({ ...star, colour: shot });
      pops.push(star, cell);
      for (let r = 0; r < ROWS; r++)
        for (let c = 0; c < width(r); c++) if (g[r][c] === shot && s.mods[r][c] !== ICE) pops.push({ r, c });
    }
    if (grp.length >= 3) pops.push(...grp);
    // a bomb it touches goes off (and so does one next to anything that pops)
    const bomb = near.find((n) => g[n.r][n.c] === BOMB);
    if (bomb) pops.push(bomb);
    if (pops.length) {
      const set = new Map(pops.map((p) => [`${p.r},${p.c}`, p]));
      for (const p of [...set.values()])
        for (const n of neighbours(p.r, p.c)) if (g[n.r][n.c] === BOMB) set.set(`${n.r},${n.c}`, n);
      popCells(s, res, [...set.values()]);
    }
  }
  settle(s, res);
  finishShot(s, res);
  return res;
}

/** The fireball: burns every bubble along its path (off the walls) up to the ceiling. Mutates s. */
export function fireball(s: State, angle: number): Result {
  const res = blank(FIRE, null);
  const t = trace(s.grid, s.drops, angle, true);
  const seen = new Set<string>();
  for (let i = 1; i < t.path.length; i++) {
    const a = t.path[i - 1];
    const b = t.path[i];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    for (let d = 0; d <= len; d += 0.3) {
      const x = a.x + ((b.x - a.x) * d) / len;
      const y = a.y + ((b.y - a.y) * d) / len;
      const rr = Math.round((y - 1) / ROW_H) - s.drops;
      for (let r = Math.max(0, rr - 1); r <= Math.min(ROWS - 1, rr + 1); r++)
        for (let c = 0; c < width(r); c++) {
          const v = s.grid[r][c];
          const k = `${r},${c}`;
          if (v < 0 || seen.has(k)) continue;
          const p = centre(r, c, s.drops);
          if ((p.x - x) ** 2 + (p.y - y) ** 2 < 1.5 * 1.5) {
            seen.add(k);
            if (v === LANTERN) {
              res.freed.push({ r, c });
              s.freed++;
            } else res.burned.push({ r, c, v });
            if (v === BOMB) res.blasts.push({ r, c });
            s.grid[r][c] = EMPTY;
            s.mods[r][c] = 0;
          }
        }
    }
  }
  // bombs it burned still go off
  if (res.blasts.length) popCells(s, res, res.blasts.flatMap((b) => ring2(b.r, b.c)).filter((q) => s.grid[q.r][q.c] >= 0));
  settle(s, res);
  finishShot(s, res);
  return res;
}

/** Put a booster in the launcher (the colour waits). Long aim just switches on for a few shots. */
export function loadBooster(s: State, b: Booster) {
  if (b === "aim") {
    s.longAim = 4;
    return;
  }
  if (s.saved === null) s.saved = s.cur;
  s.cur = b === "fire" ? FIRE : b === "bomb" ? BOMB_SHOT : RAINBOW_SHOT;
}

export function lowestRow(g: Grid): number {
  for (let r = ROWS - 1; r >= 0; r--) for (let c = 0; c < width(r); c++) if (g[r][c] >= 0) return r;
  return -1;
}

export function swap(s: State) {
  if (s.cur >= FIRE) return; // a booster stays put
  const t = s.cur;
  s.cur = s.next;
  s.next = t;
}

/** Stars for a level: a win is one, then the level's score marks. */
export function stars(s: State): number {
  if (s.over !== "won") return 0;
  return 1 + (s.score >= s.level.stars[0] ? 1 : 0) + (s.score >= s.level.stars[1] ? 1 : 0);
}

/** How far along the goal is, for the HUD (have / need). */
export function goalProgress(s: State): { have: number; need: number } {
  const g = s.level.goal;
  if (g.kind === "lanterns") return { have: s.freed, need: g.need };
  if (g.kind === "drop") return { have: Math.min(s.droppedTotal, g.need), need: g.need };
  if (g.kind === "score") return { have: Math.min(s.score, g.need), need: g.need };
  return { have: s.start - count(s.grid), need: s.start };
}
