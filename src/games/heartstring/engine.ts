/**
 * Heartstring: a co-op platformer for two. Rosa (pink) and Blu (blue) are tied by one string. Deterministic
 * fixed-step physics on a tile map, so a level plays the same everywhere.
 *
 * Map legend (one char per tile, rows top to bottom):
 *   .  empty           #  stone (solid for both)
 *   p  pink block      solid only for Rosa (Blu passes through)
 *   b  blue block      solid only for Blu
 *   ^  spikes          touching them sends both back to the start
 *   R  Rosa's start    B  Blu's start
 *   D  the door        its bottom tile; both must stand in it to finish
 *   *  a star          collected by either
 *   1 2 3  plates      pressed while someone stands on them
 *   ! @ %  gates       solid while their plate (1 / 2 / 3) is up
 *   x y z  glow bridges solid only while their plate (1 / 2 / 3) is held down
 * World 2, Clockwork Tower (17 Nov 2026):
 *   < >    conveyor belts  solid; carry whoever stands on them left / right
 *   s      spring          solid; landing on it throws you high (about 5.5 tiles)
 *   { }    clock blocks    solid on the tick / on the tock: they swap every CLOCK seconds (the level's own clock)
 * World 3, Snowy Pass:
 *   i      ice             solid and slippery: slow to start, slow to stop
 *   ~      thin ice        slippery, and cracks away after THIN seconds under someone (back on a restart)
 */

export const STEP = 1 / 60;
export const GRAVITY = 38;
export const RUN = 6.4;
export const ACCEL = 60;
export const JUMP = 14.4;
export const ROPE = 5.2;
export const REEL_SPEED = 9;
export const W = 0.72;
export const H = 0.86;
const MAX_FALL = 22;
export const CLOCK = 1.5;
export const SPRING = 21;
export const BELT = 3.2;
export const THIN = 0.7;
const COYOTE = 0.09;
const JUMP_BUFFER = 0.1;

export type Input = { left: boolean; right: boolean; jump: boolean; pull: boolean };
export const NO_INPUT: Input = { left: false, right: false, jump: false, pull: false };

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
  /** Thrown by a spring: letting go of jump doesn't cut this flight short. */
  sprung?: boolean;
};

export type Level = {
  id: string;
  rows: string[];
  w: number;
  h: number;
  start: [[number, number], [number, number]];
  door: [number, number];
  stars: [number, number][];
  /** 0 Lantern Rooftops, 1 Clockwork Tower, 2 Snowy Pass (the picture's theme). */
  world: number;
};

export type Game = {
  lv: Level;
  p: [Body, Body];
  stars: boolean[];
  pressed: [boolean, boolean, boolean];
  t: number;
  deaths: number;
  done: boolean;
  /** Seconds left of the respawn flash, and why (for the picture). */
  flash: number;
  /** Who is reeling the other in this step (-1 nobody). */
  reel: number;
  /** Online: the lantern this device steers. It alone is judged here (spikes, stars); the door is the table's call. */
  only?: number;
  events: string[];
  /** Thin ice: seconds stood on per tile (y * w + x); THIN or more = gone until a restart. */
  crack: Record<number, number>;
};

export function parse(id: string, rows: string[], world = 0): Level {
  const w = Math.max(...rows.map((r) => r.length));
  const grid = rows.map((r) => r.padEnd(w, "."));
  let start: [[number, number], [number, number]] = [
    [1, 1],
    [2, 1],
  ];
  let door: [number, number] = [w - 2, 1];
  const stars: [number, number][] = [];
  grid.forEach((r, y) =>
    [...r].forEach((c, x) => {
      if (c === "R") start = [[x, y], start[1]];
      if (c === "B") start = [start[0], [x, y]];
      if (c === "D") door = [x, y];
      if (c === "*") stars.push([x, y]);
    }),
  );
  return { id, rows: grid, w, h: grid.length, start, door, stars, world };
}

function spawn(cx: number, cy: number): Body {
  return { x: cx + (1 - W) / 2, y: cy + 1 - H, vx: 0, vy: 0, ground: false, coyote: 0, buffer: 0, face: 1, wasJump: false };
}

export function newGame(lv: Level): Game {
  return {
    lv,
    p: [spawn(...lv.start[0]), spawn(...lv.start[1])],
    stars: lv.stars.map(() => false),
    pressed: [false, false, false],
    t: 0,
    deaths: 0,
    done: false,
    flash: 0,
    reel: -1,
    events: [],
    crack: {},
  };
}

export const tileAt = (lv: Level, x: number, y: number) => (y < 0 ? "." : x < 0 || x >= lv.w ? "#" : y >= lv.h ? "." : lv.rows[y][x]);
/** The tile as it is now in this game (thin ice that has cracked away is empty). */
export function tileOf(g: Game, x: number, y: number): string {
  const c = tileAt(g.lv, x, y);
  return c === "~" && (g.crack[y * g.lv.w + x] ?? 0) >= THIN ? "." : c;
}
/** Tick (0) or tock (1): which clock blocks are solid now. */
export const clockPhase = (g: Game) => Math.floor(g.t / CLOCK + 1e-9) % 2;
const GATES = "!@%";
const GLOWS = "xyz";
const PLATES = "123";

/** Is tile c solid for player k (0 Rosa, 1 Blu)? */
export function solidFor(g: Game, c: string, k: number): boolean {
  if (c === "#" || c === "<" || c === ">" || c === "s" || c === "i" || c === "~") return true;
  if (c === "{") return clockPhase(g) === 0;
  if (c === "}") return clockPhase(g) === 1;
  if (c === "p") return k === 0;
  if (c === "b") return k === 1;
  const gi = GATES.indexOf(c);
  if (gi >= 0) return !g.pressed[gi];
  const bi = GLOWS.indexOf(c);
  if (bi >= 0) return g.pressed[bi];
  return false;
}

function hits(g: Game, b: Body, k: number): boolean {
  const x0 = Math.floor(b.x);
  const x1 = Math.floor(b.x + W - 1e-6);
  const y0 = Math.floor(b.y);
  const y1 = Math.floor(b.y + H - 1e-6);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (solidFor(g, tileOf(g, x, y), k)) return true;
  return false;
}

/** The tiles under this body's feet that hold it (the ones it stands on). */
function feet(g: Game, b: Body, k: number): [number, number, string][] {
  const y = Math.floor(b.y + H + 0.05);
  const out: [number, number, string][] = [];
  for (const x of new Set([Math.floor(b.x + 0.08), Math.floor(b.x + W - 0.08)])) {
    const c = tileOf(g, x, y);
    if (solidFor(g, c, k)) out.push([x, y, c]);
  }
  return out;
}

function touches(g: Game, b: Body, what: string): boolean {
  const x0 = Math.floor(b.x + 0.12);
  const x1 = Math.floor(b.x + W - 0.12);
  const y0 = Math.floor(b.y + 0.15);
  const y1 = Math.floor(b.y + H - 0.02);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (what.includes(tileAt(g.lv, x, y))) return true;
  return false;
}

/** Move along one axis, stopping at walls (stepped so fast moves never tunnel). */
function moveAxis(g: Game, b: Body, k: number, dx: number, dy: number): boolean {
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / 0.25));
  for (let i = 0; i < n; i++) {
    const ox = b.x;
    const oy = b.y;
    b.x += dx / n;
    b.y += dy / n;
    if (hits(g, b, k)) {
      // snap against the wall
      if (dx > 0) b.x = Math.floor(b.x + W) - W - 1e-4;
      else if (dx < 0) b.x = Math.floor(b.x) + 1 + 1e-4;
      if (dy > 0) b.y = Math.floor(b.y + H) - H - 1e-4;
      else if (dy < 0) b.y = Math.floor(b.y) + 1 + 1e-4;
      if (hits(g, b, k)) {
        b.x = ox;
        b.y = oy;
      }
      return true;
    }
  }
  return false;
}

const cx = (b: Body) => b.x + W / 2;
const cy = (b: Body) => b.y + H / 2;

/** Plates are pressed by whoever stands on them (a plate tile with a body's feet in it). */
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

function respawn(g: Game) {
  g.p = [spawn(...g.lv.start[0]), spawn(...g.lv.start[1])];
  g.crack = {};
  g.deaths++;
  g.flash = 0.5;
  g.events.push("ouch");
}

export function step(g: Game, inp: [Input, Input]) {
  if (g.done) return;
  g.events = [];
  const tick = clockPhase(g);
  g.t += STEP;
  if (clockPhase(g) !== tick) {
    g.events.push("tick");
    // a clock block that comes in where someone is lifts them out on top of it
    g.p.forEach((b, k) => {
      for (let i = 0; i < 24 && hits(g, b, k); i++) b.y -= 0.05;
      if (hits(g, b, k)) b.y += 1.2;
    });
  }
  g.flash = Math.max(0, g.flash - STEP);
  updatePlates(g);
  g.reel = -1;

  g.p.forEach((b, k) => {
    const i = inp[k];
    const dir = (i.right ? 1 : 0) - (i.left ? 1 : 0);
    if (dir) b.face = dir as 1 | -1;
    const target = dir * RUN;
    const slick = b.ground && feet(g, b, k).some((f) => f[2] === "i" || f[2] === "~");
    const a = slick ? (dir ? ACCEL * 0.22 : ACCEL * 0.1) : ACCEL * (b.ground ? 1 : 0.65);
    if (b.vx < target) b.vx = Math.min(target, b.vx + a * STEP);
    else if (b.vx > target) b.vx = Math.max(target, b.vx - a * STEP);
    // jump: buffered press, coyote time, variable height
    if (i.jump && !b.wasJump) b.buffer = JUMP_BUFFER;
    b.wasJump = i.jump;
    b.buffer = Math.max(0, b.buffer - STEP);
    b.coyote = b.ground ? COYOTE : Math.max(0, b.coyote - STEP);
    if (b.buffer > 0 && b.coyote > 0) {
      b.vy = -JUMP;
      b.buffer = 0;
      b.coyote = 0;
      g.events.push(k ? "jumpB" : "jumpA");
    }
    if (b.vy >= 0) b.sprung = false;
    if (!i.jump && b.vy < -4 && !b.sprung) b.vy += GRAVITY * 1.6 * STEP;
    b.vy = Math.min(MAX_FALL, b.vy + GRAVITY * STEP);
  });

  // reeling: a grounded player holding pull draws the other one in
  for (const k of [0, 1]) {
    const me = g.p[k];
    const you = g.p[1 - k];
    if (!inp[k].pull || !me.ground) continue;
    const dx = cx(me) - cx(you);
    const dy = cy(me) - cy(you);
    const d = Math.hypot(dx, dy);
    if (d > 0.9) {
      you.vx = (dx / d) * REEL_SPEED;
      you.vy = Math.min(you.vy, (dy / d) * REEL_SPEED - 1.5);
      g.reel = k;
    } else if (!you.ground && cy(you) > cy(me) - 0.25 && Math.abs(dx) > 0.45) {
      // pulled in close but still hanging below the edge: lift them the last bit, up onto it
      you.vy = Math.min(you.vy, -REEL_SPEED * 0.7);
      you.vx = (dx >= 0 ? 1 : -1) * Math.min(REEL_SPEED * 0.4, Math.abs(you.vx) + 1);
      g.reel = k;
    }
  }

  // move
  g.p.forEach((b, k) => {
    const wasGround = b.ground;
    const under = b.ground ? feet(g, b, k) : [];
    const belt = under.some((f) => f[2] === ">") ? BELT : under.some((f) => f[2] === "<") ? -BELT : 0;
    if (moveAxis(g, b, k, (b.vx + belt) * STEP, 0)) b.vx = 0;
    const hitY = moveAxis(g, b, k, 0, b.vy * STEP);
    b.ground = hitY && b.vy > 0;
    if (hitY) {
      if (b.vy > 6 && !wasGround) g.events.push(k ? "landB" : "landA");
      b.vy = 0;
    }
    if (!b.ground) {
      // standing still on a floor still counts as ground
      b.y += 0.02;
      b.ground = hits(g, b, k);
      b.y -= 0.02;
    }
    if (b.ground) {
      const fs = feet(g, b, k);
      if (fs.some((f) => f[2] === "s") && b.vy >= 0) {
        b.vy = -SPRING;
        b.sprung = true;
        b.ground = false;
        b.coyote = 0;
        g.events.push("spring");
      }
      for (const [fx, fy, c] of fs)
        if (c === "~") {
          const key = fy * g.lv.w + fx;
          const was = g.crack[key] ?? 0;
          g.crack[key] = was + STEP;
          if (was < THIN && was + STEP >= THIN) g.events.push("crack");
        }
    }
  });

  // the string: never longer than ROPE. The one standing on something holds, the one in the air swings.
  const [a, b] = g.p;
  const dx = cx(b) - cx(a);
  const dy = cy(b) - cy(a);
  const d = Math.hypot(dx, dy);
  if (d > ROPE) {
    const over = d - ROPE;
    const nx = dx / d;
    const ny = dy / d;
    const wa = a.ground && !b.ground ? 0 : b.ground && !a.ground ? 1 : 0.5;
    const wb = 1 - wa;
    moveAxis(g, a, 0, nx * over * wa, 0);
    moveAxis(g, a, 0, 0, ny * over * wa);
    moveAxis(g, b, 1, -nx * over * wb, 0);
    moveAxis(g, b, 1, 0, -ny * over * wb);
    // take away the speed that pulls them apart
    const rel = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
    if (rel > 0) {
      a.vx += nx * rel * wa;
      a.vy += ny * rel * wa;
      b.vx -= nx * rel * wb;
      b.vy -= ny * rel * wb;
    }
  }

  // hazards, stars, the door
  const judged = g.only === undefined ? g.p : [g.p[g.only]];
  for (const p of judged) {
    if (touches(g, p, "^") || p.y > g.lv.h + 2) {
      respawn(g);
      return;
    }
  }
  g.lv.stars.forEach(([sx, sy], i) => {
    if (g.stars[i]) return;
    for (const p of judged) {
      if (Math.abs(cx(p) - (sx + 0.5)) < 0.75 && Math.abs(cy(p) - (sy + 0.5)) < 0.8) {
        g.stars[i] = true;
        g.events.push("star");
        return;
      }
    }
  });
  if (g.only !== undefined) return;
  if (inDoor(g, a) && inDoor(g, b)) {
    g.done = true;
    g.events.push("win");
  }
}

/** Is this lantern standing in the door? */
export function inDoor(g: Game, p: Body): boolean {
  const [ddx, ddy] = g.lv.door;
  return Math.abs(cx(p) - (ddx + 0.5)) < 0.7 && cy(p) > ddy - 1 && cy(p) < ddy + 1.05 && p.ground;
}

/** Both back to the start (online: when the partner hit the spikes). */
export function restart(g: Game) {
  respawn(g);
}

/** Stars as a bit mask (online reports), and joining the partner's. */
export const starMask = (g: Game) => g.stars.reduce((m, on, i) => (on ? m | (1 << i) : m), 0);
export function joinStars(g: Game, mask: number) {
  g.stars.forEach((on, i) => {
    if (!on && mask & (1 << i)) {
      g.stars[i] = true;
      g.events.push("star");
    }
  });
}

/** Stars earned for a finished level: one per star picked up. */
export function starsOf(g: Game): number {
  return g.stars.filter(Boolean).length;
}

/** How far apart the two are, as a share of the string (for the picture: 1 = taut). */
export function tension(g: Game): number {
  const [a, b] = g.p;
  return Math.min(1, Math.hypot(cx(b) - cx(a), cy(b) - cy(a)) / ROPE);
}
