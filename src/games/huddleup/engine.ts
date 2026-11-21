/**
 * Huddle Up: a co-op party platformer for 2–8 round friends. Everyone has to get through the door, the door only opens
 * with the key, and the level is built so nobody can do it alone: heavy crates need several friends pushing at once, high
 * ledges need someone to stand on someone's head, plates keep gates open only while someone (or a crate) waits on them.
 * Deterministic fixed-step physics on a tile map; the same engine runs in the browser and on the online table (live.ts).
 *
 * Map legend (one char per tile, rows top to bottom):
 *   .  air               #  ground (solid)
 *   S  where the friends start: the first one here, the others in a row to its right
 *   K  the key            D  the door's bottom-left tile (the door is 2 wide, 2 tall)
 *   ^  spikes: a friend who touches them goes back to the start (alone)
 *   1 2  plates (solid floor): pressed while enough friends, or any crate, stand on them
 *   ! @  gates: solid while plate 1 / 2 is up       x y  bridges: solid only while plate 1 / 2 is pressed
 * Crates come from the level's `crates` list; `need` is how many friends must push one at once (never more than are playing).
 */

export const STEP = 1 / 60;
export const GRAVITY = 40;
export const RUN = 5.6;
export const ACCEL = 55;
export const JUMP = 14;
/** A friend is a 0.8-tile round blob. */
export const BW = 0.8;
export const BH = 0.8;
/** How fast a crate slides while enough friends push it. */
export const PUSH = 2.4;
const MAX_FALL = 22;
const COYOTE = 0.09;
const JUMP_BUFFER = 0.1;
const EPS = 1e-4;
export const MAX_PLAYERS = 8;

export type Input = { left: boolean; right: boolean; jump: boolean };
export const NO_INPUT: Input = { left: false, right: false, jump: false };

export type CrateDef = { x: number; y: number; w: number; h: number; need: number };
export type LevelDef = { id: string; rows: string[]; par: number; crates?: CrateDef[]; plates?: number[] };

export type Level = {
  id: string;
  rows: string[];
  w: number;
  h: number;
  spawn: [number, number];
  key: [number, number];
  door: [number, number];
  crates: CrateDef[];
  /** Friends needed on plate 1 / 2 (never more than are playing). */
  plates: number[];
  par: number;
};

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
  /** What this friend stands on: -1 the ground or nothing, 0–7 another friend, 100 + i crate i. */
  on: number;
  /** How far this friend moved sideways last step (friends standing on it ride along). */
  dx: number;
  /** Through the door. */
  in: boolean;
  /** Holding into a crate (or a friend who is), for the picture: -1 / 0 / 1. */
  push: number;
};

export type Crate = { x: number; y: number; w: number; h: number; need: number; vy: number; dx: number; pushers: number; moving: boolean };

export type Game = {
  lv: Level;
  /** Friends playing. */
  n: number;
  /** Friends the crates and plates count on: everyone (online: the people still at the table). */
  crew: number;
  p: Body[];
  crates: Crate[];
  pressed: [boolean, boolean];
  /** Who holds the key: -1 nobody (it waits at its spot), 0–7 a friend, -2 used (the door is open). */
  holder: number;
  open: boolean;
  t: number;
  falls: number;
  done: boolean;
  /** Online: the friend this device steers. Only it is judged here (spikes, the door); the key and door are the table's. */
  only?: number;
  /** The online table's own copy: friends are placed from reports, never moved. */
  table?: boolean;
  events: string[];
};

export function parse(d: LevelDef): Level {
  const w = Math.max(...d.rows.map((r) => r.length));
  const rows = d.rows.map((r) => r.padEnd(w, "."));
  let spawn: [number, number] = [1, 1];
  let key: [number, number] = [2, 1];
  let door: [number, number] = [w - 3, 1];
  rows.forEach((r, y) =>
    [...r].forEach((c, x) => {
      if (c === "S") spawn = [x, y];
      if (c === "K") key = [x, y];
      if (c === "D") door = [x, y];
    }),
  );
  return { id: d.id, rows, w, h: rows.length, spawn, key, door, crates: d.crates ?? [], plates: d.plates ?? [1, 1], par: d.par };
}

export function spawnBody(lv: Level, k: number): Body {
  const [sx, sy] = lv.spawn;
  return { x: sx + 0.1 + k * 0.95, y: sy + 1 - BH, vx: 0, vy: 0, ground: false, coyote: 0, buffer: 0, face: 1, wasJump: false, on: -1, dx: 0, in: false, push: 0 };
}

export function newGame(lv: Level, n: number): Game {
  n = Math.max(1, Math.min(MAX_PLAYERS, n));
  return {
    lv,
    n,
    crew: n,
    p: Array.from({ length: n }, (_, k) => spawnBody(lv, k)),
    crates: lv.crates.map((c) => ({ ...c, vy: 0, dx: 0, pushers: 0, moving: false })),
    pressed: [false, false],
    holder: -1,
    open: false,
    t: 0,
    falls: 0,
    done: false,
    events: [],
  };
}

/** Friends a crate or plate asks for in this game (a level never asks for more than are playing). */
export const needOf = (g: Game, need: number) => Math.max(1, Math.min(need, g.crew));

export const tileAt = (lv: Level, x: number, y: number) => (y < 0 ? "." : x < 0 || x >= lv.w ? "#" : y >= lv.h ? "." : lv.rows[y][x]);

/** Is tile c solid right now? */
export function solidTile(g: Game, c: string): boolean {
  if (c === "#" || c === "1" || c === "2") return true;
  if (c === "!") return !g.pressed[0];
  if (c === "@") return !g.pressed[1];
  if (c === "x") return g.pressed[0];
  if (c === "y") return g.pressed[1];
  return false;
}

type Box = { x: number; y: number; w: number; h: number };
const overlap = (a: Box, b: Box, m = 0) => a.x < b.x + b.w - m && a.x + a.w > b.x + m && a.y < b.y + b.h - m && a.y + a.h > b.y + m;
const boxOf = (b: Body): Box => ({ x: b.x, y: b.y, w: BW, h: BH });

function tilesHit(g: Game, x: number, y: number, w: number, h: number): boolean {
  const x0 = Math.floor(x);
  const x1 = Math.floor(x + w - 1e-6);
  const y0 = Math.floor(y);
  const y1 = Math.floor(y + h - 1e-6);
  for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) if (solidTile(g, tileAt(g.lv, tx, ty))) return true;
  return false;
}

/** Everything solid besides the map, for the thing with id `self` (0–7 friend, 100 + i crate). */
function others(g: Game, self: number): { id: number; b: Box }[] {
  const out: { id: number; b: Box }[] = [];
  g.p.forEach((p, k) => {
    if (k !== self && !p.in) out.push({ id: k, b: boxOf(p) });
  });
  g.crates.forEach((c, i) => {
    if (100 + i !== self) out.push({ id: 100 + i, b: c });
  });
  return out;
}

/**
 * Move a box along one axis in small steps, stopping flush against whatever it meets. Returns what it met: -1 nothing,
 * -2 the map, else the id of the friend or crate.
 */
function sweep(g: Game, box: Box, self: number, dx: number, dy: number, skip?: (id: number) => boolean): number {
  // anything already overlapping at the start is let through (online, a friend or crate eased in from a report can land on
  // someone: stopping against it would lift them on top of it)
  const start = { ...box };
  const solids = others(g, self).filter((o) => (!skip || !skip(o.id)) && !overlap(start, o.b));
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / 0.2));
  for (let i = 0; i < n; i++) {
    const ox = box.x;
    const oy = box.y;
    box.x += dx / n;
    box.y += dy / n;
    let hit = -1;
    if (tilesHit(g, box.x, box.y, box.w, box.h)) {
      hit = -2;
      if (dx > 0) box.x = Math.floor(box.x + box.w) - box.w - EPS;
      else if (dx < 0) box.x = Math.floor(box.x) + 1 + EPS;
      if (dy > 0) box.y = Math.floor(box.y + box.h) - box.h - EPS;
      else if (dy < 0) box.y = Math.floor(box.y) + 1 + EPS;
    }
    for (const o of solids) {
      if (!overlap(box, o.b)) continue;
      hit = o.id;
      if (dx > 0) box.x = Math.min(box.x, o.b.x - box.w - EPS);
      else if (dx < 0) box.x = Math.max(box.x, o.b.x + o.b.w + EPS);
      if (dy > 0) box.y = Math.min(box.y, o.b.y - box.h - EPS);
      else if (dy < 0) box.y = Math.max(box.y, o.b.y + o.b.h + EPS);
    }
    if (hit !== -1) {
      if (tilesHit(g, box.x, box.y, box.w, box.h) || solids.some((o) => overlap(box, o.b))) {
        box.x = ox;
        box.y = oy;
      }
      return hit;
    }
  }
  return -1;
}

/** What is right under this box (for standing and riding): -1 nothing, -2 the map, else an id. */
function under(g: Game, box: Box, self: number): number {
  const probe = { x: box.x + 0.04, y: box.y + box.h, w: box.w - 0.08, h: 0.04 };
  if (tilesHit(g, probe.x, probe.y, probe.w, probe.h)) return -2;
  for (const o of others(g, self)) if (overlap(probe, o.b)) return o.id;
  return -1;
}

export const cx = (b: Body) => b.x + BW / 2;
export const cy = (b: Body) => b.y + BH / 2;

/** The door's box (2 × 2 tiles, its bottom-left tile at lv.door). */
export const doorBox = (lv: Level): Box => ({ x: lv.door[0], y: lv.door[1] - 1, w: 2, h: 2 });
/** Where the key is drawn and picked up. */
export function keyAt(g: Game): [number, number] | null {
  if (g.holder === -2) return null;
  if (g.holder >= 0) {
    const b = g.p[g.holder];
    return [cx(b), b.y - 0.45];
  }
  return [g.lv.key[0] + 0.5, g.lv.key[1] + 0.5];
}

function respawn(g: Game, k: number) {
  const s = spawnBody(g.lv, k % 8);
  const b = g.p[k];
  // the start may be crowded: step right until the spot is clear
  for (let i = 0; i < 16; i++) {
    const box = { x: s.x + Math.ceil(i / 2) * 0.95 * (i % 2 ? 1 : -1), y: s.y, w: BW, h: BH };
    if (!tilesHit(g, box.x, box.y, BW, BH) && !others(g, k).some((o) => overlap(box, o.b))) {
      s.x = box.x;
      break;
    }
  }
  Object.assign(b, s);
  g.falls++;
  if (g.holder === k) g.holder = -1;
  g.events.push(`ouch${k}`);
}

/**
 * Online: bring crate i toward the table's copy at (x, y). A far gap jumps when the spot is clear; otherwise it slides by
 * `k` of the gap and stops flush against friends, so a correction never lands a crate on top of someone (who would then be
 * lifted onto it and walk over a crate that should have stopped them).
 */
export function settleCrate(g: Game, i: number, x: number, y: number, k: number) {
  const c = g.crates[i];
  const far = Math.hypot(x - c.x, y - c.y) > 1.5;
  if (far && !others(g, 100 + i).some((o) => o.id < 100 && overlap({ x, y, w: c.w, h: c.h }, o.b))) {
    c.x = x;
    c.y = y;
    return;
  }
  const f = far ? 1 : k;
  const box: Box = { x: c.x, y: c.y, w: c.w, h: c.h };
  sweep(g, box, 100 + i, (x - c.x) * f, 0);
  sweep(g, box, 100 + i, 0, (y - c.y) * f);
  c.x = box.x;
  c.y = box.y;
}

/** Friends pushing crate i towards dir: those holding that way against it, and anyone holding that way against them. */
function pushersOf(g: Game, c: Crate, dir: 1 | -1, inp: Input[], slack: number): number[] {
  const wants = (k: number) => (dir > 0 ? inp[k]?.right && !inp[k]?.left : inp[k]?.left && !inp[k]?.right);
  const vertical = (b: Body, y: number, h: number) => b.y < y + h - 0.2 && b.y + BH > y + 0.2;
  const set: number[] = [];
  g.p.forEach((b, k) => {
    if (b.in || !wants(k) || !vertical(b, c.y, c.h)) return;
    const gap = dir > 0 ? c.x - (b.x + BW) : b.x - (c.x + c.w);
    if (gap > -0.25 && gap < slack) set.push(k);
  });
  for (let i = 0; i < set.length; i++) {
    const a = g.p[set[i]];
    g.p.forEach((b, k) => {
      if (set.includes(k) || b.in || !wants(k) || !vertical(b, a.y, BH)) return;
      const gap = dir > 0 ? a.x - (b.x + BW) : b.x - (a.x + BW);
      if (gap > -0.25 && gap < slack) set.push(k);
    });
  }
  return set;
}

/** Plate i is pressed by any crate on it, or by enough friends standing on it. */
function updatePlates(g: Game) {
  const next: [boolean, boolean] = [false, false];
  for (let i = 0; i < 2; i++) {
    const ch = i ? "2" : "1";
    const onPlate = (b: Box) => {
      const y = Math.floor(b.y + b.h + 0.05);
      for (let x = Math.floor(b.x + 0.05); x <= Math.floor(b.x + b.w - 0.05); x++) if (tileAt(g.lv, x, y) === ch && Math.abs(b.y + b.h - y) < 0.12) return true;
      return false;
    };
    const crates = g.crates.some(onPlate);
    const people = g.p.filter((b) => !b.in && onPlate(boxOf(b))).length;
    next[i] = crates || people >= needOf(g, g.lv.plates[i] ?? 1);
  }
  // a gate never shuts on anyone standing in it (it waits until they've stepped out)
  for (let i = 0; i < 2; i++) {
    if (!g.pressed[i] || next[i]) continue;
    const gate = i ? "@" : "!";
    const stuck = [...g.p.filter((b) => !b.in).map(boxOf), ...g.crates].some((b) => {
      for (let y = Math.floor(b.y); y <= Math.floor(b.y + b.h - 1e-6); y++)
        for (let x = Math.floor(b.x); x <= Math.floor(b.x + b.w - 1e-6); x++) if (tileAt(g.lv, x, y) === gate) return true;
      return false;
    });
    if (stuck) next[i] = true;
  }
  for (let i = 0; i < 2; i++) if (next[i] !== g.pressed[i]) g.events.push(next[i] ? "plate" : "plateUp");
  g.pressed = next;
}

function onSpikes(g: Game, b: Body): boolean {
  const x0 = Math.floor(b.x + 0.1);
  const x1 = Math.floor(b.x + BW - 0.1);
  const y0 = Math.floor(b.y);
  const y1 = Math.floor(b.y + BH - 0.01);
  for (let y = y0; y <= y1; y++)
    for (let x = x0; x <= x1; x++) if (tileAt(g.lv, x, y) === "^" && b.y + BH > y + 0.45) return true;
  return false;
}

/** One fixed step. `inp` has one input per friend. */
export function step(g: Game, inp: Input[]) {
  if (g.done) return;
  g.events = [];
  g.t += STEP;
  updatePlates(g);
  const judged = (k: number) => g.only === undefined || g.only === k;

  if (!g.table) {
    // bottom friends first, so whoever stands on them rides along with this step's move
    const order = g.p.map((_, k) => k).filter((k) => !g.p[k].in).sort((a, b) => g.p[b].y - g.p[a].y);
    for (const k of order) {
      const b = g.p[k];
      const i = inp[k] ?? NO_INPUT;
      const dir = (i.right ? 1 : 0) - (i.left ? 1 : 0);
      if (dir) b.face = dir as 1 | -1;
      const target = dir * RUN;
      const a = ACCEL * (b.ground ? 1 : 0.7);
      if (b.vx < target) b.vx = Math.min(target, b.vx + a * STEP);
      else if (b.vx > target) b.vx = Math.max(target, b.vx - a * STEP);
      if (i.jump && !b.wasJump) b.buffer = JUMP_BUFFER;
      b.wasJump = i.jump;
      b.buffer = Math.max(0, b.buffer - STEP);
      b.coyote = b.ground ? COYOTE : Math.max(0, b.coyote - STEP);
      if (b.buffer > 0 && b.coyote > 0) {
        b.vy = -JUMP;
        b.buffer = 0;
        b.coyote = 0;
        g.events.push(`jump${k}`);
      } else {
        if (!i.jump && b.vy < -4) b.vy += GRAVITY * 1.6 * STEP;
        b.vy = Math.min(MAX_FALL, b.vy + GRAVITY * STEP);
      }
      // ride along with whatever this friend stands on
      const ride = b.ground && b.on >= 0 ? (b.on >= 100 ? g.crates[b.on - 100]?.dx ?? 0 : g.p[b.on]?.dx ?? 0) : 0;
      const box = boxOf(b);
      const x0 = box.x;
      if (ride) sweep(g, box, k, ride, 0);
      if (sweep(g, box, k, b.vx * STEP, 0) !== -1) b.vx = 0;
      const wasGround = b.ground;
      const hitY = sweep(g, box, k, 0, b.vy * STEP);
      b.x = box.x;
      b.y = box.y;
      b.dx = b.x - x0;
      if (hitY !== -1) {
        if (b.vy > 7 && !wasGround) g.events.push(`land${k}`);
        if (b.vy < 0 && hitY >= 0 && hitY < 100) g.events.push(`bonk${k}`);
        b.vy = 0;
      }
      const below = under(g, box, k);
      b.ground = below !== -1 && b.vy >= 0;
      b.on = b.ground ? (below === -2 ? -1 : below) : -1;
    }
  }

  // crates: slide while enough friends push, fall when nothing holds them
  const slack = g.table ? 0.3 : 0.08;
  for (const b of g.p) b.push = 0;
  g.crates.forEach((c, i) => {
    c.dx = 0;
    c.moving = false;
    const need = needOf(g, c.need);
    let best = 0;
    for (const dir of [1, -1] as const) {
      const who = pushersOf(g, c, dir, inp, slack);
      best = Math.max(best, who.length);
      if (who.length >= need) {
        const box: Box = { x: c.x, y: c.y, w: c.w, h: c.h };
        const riders = new Set(g.p.map((b, k) => (b.on === 100 + i ? k : -1)).filter((k) => k >= 0));
        // it stops at walls, other crates and friends in front of it
        sweep(g, box, 100 + i, dir * PUSH * STEP, 0, (id) => who.includes(id) || riders.has(id));
        c.dx = box.x - c.x;
        c.x = box.x;
        c.moving = Math.abs(c.dx) > 1e-4;
      }
      for (const k of who) g.p[k].push = dir;
    }
    c.pushers = best;
    c.vy = Math.min(MAX_FALL, c.vy + GRAVITY * STEP);
    const box: Box = { x: c.x, y: c.y, w: c.w, h: c.h };
    if (sweep(g, box, 100 + i, 0, c.vy * STEP) !== -1) {
      if (c.vy > 8) g.events.push("thud");
      c.vy = 0;
    }
    c.y = box.y;
    if (c.y > g.lv.h + 4) {
      // a crate lost off the map comes back where it started
      const d = g.lv.crates[i];
      c.x = d.x;
      c.y = d.y;
      c.vy = 0;
    }
  });

  // spikes, falling off the map
  if (!g.table)
    g.p.forEach((b, k) => {
      if (b.in || !judged(k)) return;
      if (b.y > g.lv.h + 2 || onSpikes(g, b)) respawn(g, k);
    });

  // the key and the door (online, these are the table's call)
  if (g.only === undefined) {
    const kp = keyAt(g);
    if (g.holder === -1 && kp) {
      const kbox = { x: kp[0] - 0.35, y: kp[1] - 0.35, w: 0.7, h: 0.7 };
      const k = g.p.findIndex((b) => !b.in && overlap(boxOf(b), kbox));
      if (k >= 0) {
        g.holder = k;
        g.events.push("key");
      }
    }
    if (g.holder >= 0 && overlap(boxOf(g.p[g.holder]), doorBox(g.lv), 0.2)) {
      g.holder = -2;
      g.open = true;
      g.events.push("open");
    }
  }
  if (g.open && !g.table)
    g.p.forEach((b, k) => {
      // walking or hopping through the open door counts (a friend in mid-air over it goes in too)
      if (b.in || !judged(k)) return;
      if (overlap(boxOf(b), doorBox(g.lv), 0.3)) {
        b.in = true;
        b.vx = 0;
        g.events.push(`in${k}`);
      }
    });
  if (g.only === undefined && !g.table && g.p.every((b) => b.in)) {
    g.done = true;
    g.events.push("win");
  }
}

/** Stars for a finished level: one for getting everyone home, one for no falls, one for beating the level's time. */
export function starsOf(g: Game, secs = g.t, falls = g.falls): number {
  return 1 + (falls === 0 ? 1 : 0) + (secs <= g.lv.par ? 1 : 0);
}
