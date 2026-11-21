/**
 * Cinder Cove: a co-op platformer for two on night-time lighthouse islands. Wick (fire) walks safely through lava,
 * Drip (water) through sea pools; purple tar is deadly to both. Wick picks up sparks, Drip pearls, and each has a door
 * of their own: the level is done when both stand in their doors. Steam vents are the pair's own trick: while Wick
 * stands on a vent, steam rises above it and carries Drip up. Deterministic fixed-step physics on a tile map, so a
 * level plays the same everywhere (the online partner is replayed from reports, see live.ts).
 *
 * Map legend (one char per tile, rows top to bottom, 30 × 16):
 *   .  empty           #  basalt (solid for both)
 *   A  Wick's start    B  Drip's start
 *   E  Wick's door     Q  Drip's door (their bottom tile; the door is two tiles tall)
 *   l  lava            solid floor; Wick walks on it, Drip is sent back
 *   w  sea pool        solid floor; Drip walks on it, Wick is sent back
 *   t  tar             solid floor; sends either back
 *   o  a spark         Wick picks it up
 *   e  a pearl         Drip picks it up
 *   v  steam vent      solid; while Wick stands on it, steam rises above it (STEAM tiles) and lifts Drip
 *   1 2 3  plates      pressed while someone stands on them
 *   ! @ %  gates       solid while their plate (1 / 2 / 3) is up
 *   x y z  glow bridges solid only while their plate (1 / 2 / 3) is held down
 * Touching a deadly floor (or falling out of the level) sends BOTH back to the start, like Heartstring's spikes.
 */

export const STEP = 1 / 60;
export const GRAVITY = 38;
export const RUN = 6.4;
export const ACCEL = 60;
export const JUMP = 14.4;
export const W = 0.72;
export const H = 0.86;
const MAX_FALL = 22;
const COYOTE = 0.09;
const JUMP_BUFFER = 0.1;
/** How many tiles of steam rise over a hot vent, and how fast it carries Drip. */
export const STEAM = 6;
export const STEAM_UP = 7;

export const WICK = 0;
export const DRIP = 1;

export type Input = { left: boolean; right: boolean; jump: boolean };
export const NO_INPUT: Input = { left: false, right: false, jump: false };

export type Body = {
  x: number; // left edge
  y: number; // top edge (y grows down)
  vx: number;
  vy: number;
  ground: boolean;
  coyote: number;
  buffer: number;
  face: 1 | -1;
  wasJump: boolean;
  /** Riding steam this step (for the picture and the hover jump). */
  steam?: boolean;
};

export type Gem = { x: number; y: number; k: number };

export type Level = {
  id: string;
  rows: string[];
  w: number;
  h: number;
  start: [[number, number], [number, number]];
  doors: [[number, number], [number, number]];
  /** Sparks (k 0, Wick's) and pearls (k 1, Drip's), in map order. */
  gems: Gem[];
  /** Seconds under which the level gives its time star. */
  par: number;
};

export type Game = {
  lv: Level;
  p: [Body, Body];
  got: boolean[];
  pressed: [boolean, boolean, boolean];
  /** Vents with steam rising this step (tile index y * w + x). */
  hot: number[];
  t: number;
  deaths: number;
  done: boolean;
  /** Seconds left of the respawn flash. */
  flash: number;
  /** Who fell (for the picture), -1 nobody. */
  fell: number;
  /** Online: the friend this device steers. It alone is judged here (floors, gems); the doors are the table's call. */
  only?: number;
  events: string[];
};

export function parse(id: string, rows: string[], par = 60): Level {
  const w = Math.max(...rows.map((r) => r.length));
  const grid = rows.map((r) => r.padEnd(w, "."));
  let start: [[number, number], [number, number]] = [
    [1, 1],
    [2, 1],
  ];
  let doors: [[number, number], [number, number]] = [
    [w - 3, 1],
    [w - 2, 1],
  ];
  const gems: Gem[] = [];
  grid.forEach((r, y) =>
    [...r].forEach((c, x) => {
      if (c === "A") start = [[x, y], start[1]];
      if (c === "B") start = [start[0], [x, y]];
      if (c === "E") doors = [[x, y], doors[1]];
      if (c === "Q") doors = [doors[0], [x, y]];
      if (c === "o") gems.push({ x, y, k: WICK });
      if (c === "e") gems.push({ x, y, k: DRIP });
    }),
  );
  return { id, rows: grid, w, h: grid.length, start, doors, gems, par };
}

function spawn(cx: number, cy: number): Body {
  return { x: cx + (1 - W) / 2, y: cy + 1 - H, vx: 0, vy: 0, ground: false, coyote: 0, buffer: 0, face: 1, wasJump: false };
}

export function newGame(lv: Level): Game {
  return {
    lv,
    p: [spawn(...lv.start[0]), spawn(...lv.start[1])],
    got: lv.gems.map(() => false),
    pressed: [false, false, false],
    hot: [],
    t: 0,
    deaths: 0,
    done: false,
    flash: 0,
    fell: -1,
    events: [],
  };
}

export const tileAt = (lv: Level, x: number, y: number) => (y < 0 ? "." : x < 0 || x >= lv.w ? "#" : y >= lv.h ? "." : lv.rows[y][x]);
const GATES = "!@%";
const GLOWS = "xyz";
const PLATES = "123";
/** Floors that send this friend back (0 Wick, 1 Drip). */
export const deadly = (k: number, c: string) => c === "t" || (k === WICK ? c === "w" : c === "l");

/** Is tile c solid (for anyone)? */
export function solid(g: Game, c: string): boolean {
  if (c === "#" || c === "l" || c === "w" || c === "t" || c === "v") return true;
  const gi = GATES.indexOf(c);
  if (gi >= 0) return !g.pressed[gi];
  const bi = GLOWS.indexOf(c);
  if (bi >= 0) return g.pressed[bi];
  return false;
}

function hits(g: Game, b: Body): boolean {
  const x0 = Math.floor(b.x);
  const x1 = Math.floor(b.x + W - 1e-6);
  const y0 = Math.floor(b.y);
  const y1 = Math.floor(b.y + H - 1e-6);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (solid(g, tileAt(g.lv, x, y))) return true;
  return false;
}

/** The tiles under this body's feet that hold it. */
export function feet(g: Game, b: Body): [number, number, string][] {
  const y = Math.floor(b.y + H + 0.05);
  const out: [number, number, string][] = [];
  for (const x of new Set([Math.floor(b.x + 0.08), Math.floor(b.x + W - 0.08)])) {
    const c = tileAt(g.lv, x, y);
    if (solid(g, c)) out.push([x, y, c]);
  }
  return out;
}

/** Move along one axis, stopping at walls (stepped so fast moves never tunnel). */
function moveAxis(g: Game, b: Body, dx: number, dy: number): boolean {
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / 0.25));
  for (let i = 0; i < n; i++) {
    const ox = b.x;
    const oy = b.y;
    b.x += dx / n;
    b.y += dy / n;
    if (hits(g, b)) {
      if (dx > 0) b.x = Math.floor(b.x + W) - W - 1e-4;
      else if (dx < 0) b.x = Math.floor(b.x) + 1 + 1e-4;
      if (dy > 0) b.y = Math.floor(b.y + H) - H - 1e-4;
      else if (dy < 0) b.y = Math.floor(b.y) + 1 + 1e-4;
      if (hits(g, b)) {
        b.x = ox;
        b.y = oy;
      }
      return true;
    }
  }
  return false;
}

export const cx = (b: Body) => b.x + W / 2;
export const cy = (b: Body) => b.y + H / 2;

/** Plates are pressed by whoever stands on them. */
function updatePlates(g: Game) {
  const p: [boolean, boolean, boolean] = [false, false, false];
  for (const b of g.p) {
    const y = Math.floor(b.y + H - 0.05);
    for (const x of [Math.floor(b.x + 0.1), Math.floor(b.x + W - 0.1)]) {
      const i = PLATES.indexOf(tileAt(g.lv, x, y));
      if (i >= 0) p[i] = true;
    }
  }
  for (let i = 0; i < 3; i++) if (p[i] !== g.pressed[i]) g.events.push(p[i] ? "plate" : "plateUp");
  g.pressed = p;
}

/** Vents Wick stands on, and the top of each steam column (the first solid tile above stops it). */
export function steamCols(g: Game): { x: number; y: number; top: number }[] {
  return g.hot.map((i) => {
    const x = i % g.lv.w;
    const y = Math.floor(i / g.lv.w);
    let top = y;
    for (let k = 1; k <= STEAM; k++) {
      if (solid(g, tileAt(g.lv, x, y - k))) break;
      top = y - k;
    }
    return { x, y, top };
  });
}

function respawn(g: Game, who: number) {
  g.p = [spawn(...g.lv.start[0]), spawn(...g.lv.start[1])];
  g.deaths++;
  g.flash = 0.6;
  g.fell = who;
  g.events.push(who === WICK ? "ouchA" : "ouchB");
}

export function step(g: Game, inp: [Input, Input]) {
  if (g.done) return;
  g.events = [];
  g.t += STEP;
  g.flash = Math.max(0, g.flash - STEP);
  updatePlates(g);

  // steam: every vent under Wick's feet is hot
  const wick = g.p[WICK];
  const was = g.hot.join();
  g.hot = wick.ground ? feet(g, wick).filter((f) => f[2] === "v").map(([x, y]) => y * g.lv.w + x) : [];
  if (g.hot.length && g.hot.join() !== was) g.events.push("steam");
  const cols = steamCols(g);

  g.p.forEach((b, k) => {
    const i = inp[k];
    const dir = (i.right ? 1 : 0) - (i.left ? 1 : 0);
    if (dir) b.face = dir as 1 | -1;
    const target = dir * RUN;
    const a = ACCEL * (b.ground ? 1 : 0.65);
    if (b.vx < target) b.vx = Math.min(target, b.vx + a * STEP);
    else if (b.vx > target) b.vx = Math.max(target, b.vx - a * STEP);
    // Drip in a steam column floats up to its top and hovers there (and may jump off it)
    const col = k === DRIP ? cols.find((c) => cx(b) > c.x - 0.1 && cx(b) < c.x + 1.1 && b.y + H > c.top - 0.2 && b.y < c.y) : undefined;
    b.steam = !!col;
    if (i.jump && !b.wasJump) b.buffer = JUMP_BUFFER;
    b.wasJump = i.jump;
    b.buffer = Math.max(0, b.buffer - STEP);
    b.coyote = b.ground || (col && b.y < col.top + 0.4) ? COYOTE : Math.max(0, b.coyote - STEP);
    if (b.buffer > 0 && b.coyote > 0) {
      b.vy = -JUMP;
      b.buffer = 0;
      b.coyote = 0;
      b.steam = false;
      g.events.push(k ? "jumpB" : "jumpA");
      return;
    }
    if (col) {
      // rise towards the column's top, then hover
      const want = b.y > col.top + 0.15 ? -STEAM_UP : 0;
      b.vy += (want - b.vy) * 0.18;
      return;
    }
    if (!i.jump && b.vy < -4) b.vy += GRAVITY * 1.6 * STEP;
    b.vy = Math.min(MAX_FALL, b.vy + GRAVITY * STEP);
  });

  // move
  g.p.forEach((b, k) => {
    const wasGround = b.ground;
    if (moveAxis(g, b, b.vx * STEP, 0)) b.vx = 0;
    const hitY = moveAxis(g, b, 0, b.vy * STEP);
    b.ground = hitY && b.vy > 0;
    if (hitY) {
      if (b.vy > 6 && !wasGround) g.events.push(k ? "landB" : "landA");
      b.vy = 0;
    }
    if (!b.ground) {
      b.y += 0.02;
      b.ground = hits(g, b);
      b.y -= 0.02;
    }
  });

  // floors, gems, doors
  const judged = g.only === undefined ? [WICK, DRIP] : [g.only];
  for (const k of judged) {
    const b = g.p[k];
    if (b.y > g.lv.h + 2 || (b.ground && feet(g, b).some((f) => deadly(k, f[2])))) {
      respawn(g, k);
      return;
    }
  }
  g.lv.gems.forEach((gem, i) => {
    if (g.got[i] || !judged.includes(gem.k)) return;
    const b = g.p[gem.k];
    if (Math.abs(cx(b) - (gem.x + 0.5)) < 0.75 && Math.abs(cy(b) - (gem.y + 0.5)) < 0.8) {
      g.got[i] = true;
      g.events.push(gem.k === WICK ? "spark" : "pearl");
    }
  });
  if (g.only !== undefined) return;
  if (inDoor(g, WICK) && inDoor(g, DRIP)) {
    g.done = true;
    g.events.push("win");
  }
}

/** Is this friend standing in their own door? */
export function inDoor(g: Game, k: number): boolean {
  const p = g.p[k];
  const [ddx, ddy] = g.lv.doors[k];
  return Math.abs(cx(p) - (ddx + 0.5)) < 0.6 && cy(p) > ddy - 1 && cy(p) < ddy + 1.05 && p.ground;
}

/** Both back to the start (online: when the partner fell). */
export function restart(g: Game, who: number) {
  respawn(g, who);
}

/** Gems as a bit mask (online reports), and joining the partner's. */
export const gemMask = (g: Game) => g.got.reduce((m, on, i) => (on ? m | (1 << i) : m), 0);
export function joinGems(g: Game, mask: number) {
  g.got.forEach((on, i) => {
    if (!on && mask & (1 << i)) {
      g.got[i] = true;
      g.events.push(g.lv.gems[i].k === WICK ? "spark" : "pearl");
    }
  });
}

/** Stars for a finished level: one for getting home, one for every gem, one for beating the level's time. */
export function starsOf(g: Game, secs = g.t): number {
  return 1 + (g.got.every(Boolean) ? 1 : 0) + (secs <= g.lv.par ? 1 : 0);
}
