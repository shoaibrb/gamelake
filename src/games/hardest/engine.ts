/**
 * The Hardest Game: the engine (pure and deterministic, so the table can replay a run exactly like the page).
 *
 * A level is a grid of tiles (1 unit each): walls, floor, the start zone, checkpoints and the finish. Blue orbs
 * move on fixed patterns that depend only on the time (lines back and forth, loops along points, orbits round a
 * centre), never on where the player is (fair play: skill alone decides). The player is a square that moves at a
 * fixed speed in 8 directions; touching an orb is a fail and sends it back to the last safe zone it reached, and
 * the coins taken since then go back too. Reach the finish holding every coin to clear the level.
 *
 * Time runs in steps of 1/60 s. Only exact maths is used (no Math.sin/cos: they differ in the last digit between
 * JS engines), so the same inputs give the same run everywhere.
 */

export const HZ = 60;
/** Tiles a second the player moves (diagonals are as fast in total, not faster). */
export const SPEED = 3.0;
/** Half the player's side (it is drawn a little bigger than it hits). */
export const HALF = 0.27;
/** An orb's radius (it is drawn a little bigger than it hits). */
export const ORB_R = 0.2;
export const COIN_R = 0.22;
/** Steps a fail shows before the player is put back. */
export const FAIL_STEPS = 36;

const TAU = 6.283185307179586;
const PI = 3.141592653589793;
/** sin(x) from a Taylor series after range reduction: identical on every JS engine. */
function dsin(x: number): number {
  let r = x - TAU * Math.round(x / TAU);
  if (r > PI / 2) r = PI - r;
  else if (r < -PI / 2) r = -PI - r;
  const r2 = r * r;
  return r * (1 - (r2 / 6) * (1 - (r2 / 20) * (1 - (r2 / 42) * (1 - (r2 / 72) * (1 - (r2 / 110) * (1 - r2 / 156))))));
}
const dcos = (x: number) => dsin(x + PI / 2);

export type Pt = [number, number];
/**
 * How an orb moves. `t` (steps for one full cycle) is a whole number of steps, so every level repeats exactly.
 * - line: from a to b and back; p = where in the cycle it starts (0–1).
 * - loop: round the points in order and back to the first, at an even speed.
 * - orbit: round c at radius r, `dir` 1 clockwise on screen, −1 the other way.
 */
export type Mover =
  | { k: "line"; a: Pt; b: Pt; t: number; p?: number }
  | { k: "loop"; pts: Pt[]; t: number; p?: number }
  | { k: "orbit"; c: Pt; r: number; t: number; p?: number; dir?: 1 | -1 };

export type LevelDef = {
  id: string;
  /** The level's name in English (the page shows its number and this name in every language). */
  name: string;
  /** Rows of tiles: # wall, . floor, S start, C checkpoint, F finish. */
  rows: string[];
  orbs: Mover[];
  coins: Pt[];
};

export const WALL = 0;
export const FLOOR = 1;
export const START = 2;
export const CHECK = 3;
export const FINISH = 4;

export type Zone = { kind: number; cells: number[]; spawn: Pt };
export type Level = {
  def: LevelDef;
  w: number;
  h: number;
  grid: Uint8Array;
  /** Zone index of each tile (−1 when it isn't a zone). */
  zoneOf: Int16Array;
  zones: Zone[];
  start: number;
  /** Steps after which every orb is back where it started. */
  period: number;
};

function gcd(a: number, b: number): number {
  while (b) [a, b] = [b, a % b];
  return a;
}

export function buildLevel(def: LevelDef): Level {
  const h = def.rows.length;
  const w = def.rows[0].length;
  const grid = new Uint8Array(w * h);
  for (let y = 0; y < h; y++) {
    const row = def.rows[y];
    if (row.length !== w) throw new Error(`${def.id}: row ${y} is ${row.length} wide, not ${w}`);
    for (let x = 0; x < w; x++) {
      const ch = row[x];
      grid[y * w + x] = ch === "#" ? WALL : ch === "S" ? START : ch === "C" ? CHECK : ch === "F" ? FINISH : FLOOR;
    }
  }
  // zones: connected tiles of the same kind
  const zoneOf = new Int16Array(w * h).fill(-1);
  const zones: Zone[] = [];
  let start = -1;
  for (let i = 0; i < w * h; i++) {
    const k = grid[i];
    if (k < START || zoneOf[i] >= 0) continue;
    const id = zones.length;
    const cells: number[] = [];
    const q = [i];
    zoneOf[i] = id;
    while (q.length) {
      const c = q.pop()!;
      cells.push(c);
      const cx = c % w;
      const cy = (c - cx) / w;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cx + dx;
        const ny = cy + dy;
        if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
        const n = ny * w + nx;
        if (grid[n] === k && zoneOf[n] < 0) {
          zoneOf[n] = id;
          q.push(n);
        }
      }
    }
    // put the player back on the zone's tile nearest its middle
    let sx = 0;
    let sy = 0;
    for (const c of cells) {
      sx += c % w;
      sy += Math.floor(c / w);
    }
    sx /= cells.length;
    sy /= cells.length;
    let bestC = cells[0];
    let bestD = Infinity;
    for (const c of cells) {
      const d = (c % w - sx) ** 2 + (Math.floor(c / w) - sy) ** 2;
      if (d < bestD - 1e-9) {
        bestD = d;
        bestC = c;
      }
    }
    zones.push({ kind: k, cells, spawn: [(bestC % w) + 0.5, Math.floor(bestC / w) + 0.5] });
    if (k === START && start < 0) start = id;
  }
  if (start < 0) throw new Error(`${def.id}: no start`);
  let period = 1;
  for (const m of def.orbs) {
    if (!Number.isInteger(m.t) || m.t <= 0) throw new Error(`${def.id}: an orb's cycle must be a whole number of steps`);
    period = (period * m.t) / gcd(period, m.t);
  }
  return { def, w, h, grid, zoneOf, zones, start, period };
}

/** Where orb `m` is at step `n`. */
export function orbAt(m: Mover, n: number): Pt {
  const u = (((n % m.t) / m.t + (m.p ?? 0)) % 1 + 1) % 1;
  if (m.k === "line") {
    const f = u < 0.5 ? u * 2 : 2 - u * 2;
    return [m.a[0] + (m.b[0] - m.a[0]) * f, m.a[1] + (m.b[1] - m.a[1]) * f];
  }
  if (m.k === "orbit") {
    const a = u * TAU * (m.dir ?? 1);
    return [m.c[0] + dcos(a) * m.r, m.c[1] + dsin(a) * m.r];
  }
  // loop: an even speed along the closed path
  const pts = m.pts;
  let total = 0;
  const seg: number[] = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const l = Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]) === 0 ? 0 : Math.sqrt((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2);
    seg.push(l);
    total += l;
  }
  let d = u * total;
  for (let i = 0; i < pts.length; i++) {
    if (d <= seg[i] || i === pts.length - 1) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      const f = seg[i] ? Math.min(1, d / seg[i]) : 0;
      return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
    }
    d -= seg[i];
  }
  return pts[0];
}

/** Input bits: 1 up, 2 down, 4 left, 8 right. */
export const UP = 1;
export const DOWN = 2;
export const LEFT = 4;
export const RIGHT = 8;
const DIAG = 0.7071067811865476;

export type Ev = "fail" | "coin" | "check" | "win" | "needCoins" | "respawn";

export type State = {
  lv: Level;
  /** Steps since the level started. */
  n: number;
  x: number;
  y: number;
  /** Where a fail puts the player back (the last safe zone reached). */
  zone: number;
  /** Per coin: 0 still out, 1 carried since the last safe zone, 2 kept (taken back to a safe zone). */
  coins: Uint8Array;
  fails: number;
  /** Steps left of the fail flash (0 = playing). */
  dead: number;
  won: boolean;
  /** Where each fail happened (drawn as ghost cubes). */
  marks: Pt[];
  /** The way the player faces (radians), for drawing. */
  face: number;
  /** Steps with no input yet: the clock only runs from the first move. */
  moved: boolean;
};

export function newState(lv: Level): State {
  const s = lv.zones[lv.start].spawn;
  return { lv, n: 0, x: s[0], y: s[1], zone: lv.start, coins: new Uint8Array(lv.def.coins.length), fails: 0, dead: 0, won: false, marks: [], face: 0, moved: false };
}

const wallAt = (lv: Level, tx: number, ty: number) => tx < 0 || ty < 0 || tx >= lv.w || ty >= lv.h || lv.grid[ty * lv.w + tx] === WALL;

/** Is the square at (x, y) clear of walls? */
function clear(lv: Level, x: number, y: number): boolean {
  const e = 1e-9;
  const x0 = Math.floor(x - HALF + e);
  const x1 = Math.floor(x + HALF - e);
  const y0 = Math.floor(y - HALF + e);
  const y1 = Math.floor(y + HALF - e);
  for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) if (wallAt(lv, tx, ty)) return false;
  return true;
}

/** Slide along one axis as far as the walls allow (whole move, else up to the wall). */
function slide(lv: Level, x: number, y: number, dx: number, dy: number): Pt {
  if (clear(lv, x + dx, y + dy)) return [x + dx, y + dy];
  // up to the wall's face
  if (dx > 0) return [Math.floor(x + HALF + dx) - HALF - 1e-7, y];
  if (dx < 0) return [Math.floor(x - HALF + dx) + 1 + HALF + 1e-7, y];
  if (dy > 0) return [x, Math.floor(y + HALF + dy) - HALF - 1e-7];
  if (dy < 0) return [x, Math.floor(y - HALF + dy) + 1 + HALF + 1e-7];
  return [x, y];
}

/** Does the orb at o touch the player's square? */
export function hits(x: number, y: number, o: Pt, r = ORB_R): boolean {
  const cx = Math.max(x - HALF, Math.min(o[0], x + HALF));
  const cy = Math.max(y - HALF, Math.min(o[1], y + HALF));
  return (o[0] - cx) ** 2 + (o[1] - cy) ** 2 < r * r;
}

/** One step with these input bits. Returns what happened. `pad` widens the orbs (the solver keeps a human's berth). */
export function step(s: State, bits: number, pad = 0): Ev[] {
  const ev: Ev[] = [];
  if (s.won) return ev;
  s.n++;
  const lv = s.lv;
  if (s.dead > 0) {
    s.dead--;
    if (s.dead === 0) {
      const sp = lv.zones[s.zone].spawn;
      s.x = sp[0];
      s.y = sp[1];
      ev.push("respawn");
    }
    return ev;
  }
  let dx = (bits & RIGHT ? 1 : 0) - (bits & LEFT ? 1 : 0);
  let dy = (bits & DOWN ? 1 : 0) - (bits & UP ? 1 : 0);
  if (dx || dy) {
    s.moved = true;
    const v = SPEED / HZ;
    const k = dx && dy ? DIAG : 1;
    dx *= v * k;
    dy *= v * k;
    s.face = dx || dy ? Math.atan2(dy, dx) : s.face;
    let p = slide(lv, s.x, s.y, dx, 0);
    p = slide(lv, p[0], p[1], 0, dy);
    s.x = p[0];
    s.y = p[1];
  }
  // orbs
  for (const m of lv.def.orbs) {
    if (hits(s.x, s.y, orbAt(m, s.n), ORB_R + pad)) {
      s.fails++;
      s.dead = FAIL_STEPS;
      s.marks.push([s.x, s.y]);
      for (let i = 0; i < s.coins.length; i++) if (s.coins[i] === 1) s.coins[i] = 0;
      ev.push("fail");
      return ev;
    }
  }
  // coins
  const cs = lv.def.coins;
  for (let i = 0; i < cs.length; i++) {
    if (s.coins[i]) continue;
    const c = cs[i];
    const nx = Math.max(s.x - HALF, Math.min(c[0], s.x + HALF));
    const ny = Math.max(s.y - HALF, Math.min(c[1], s.y + HALF));
    if ((c[0] - nx) ** 2 + (c[1] - ny) ** 2 < COIN_R * COIN_R) {
      s.coins[i] = 1;
      ev.push("coin");
    }
  }
  // zones (by the tile under the square's middle)
  const tx = Math.floor(s.x);
  const ty = Math.floor(s.y);
  const z = lv.zoneOf[ty * lv.w + tx];
  if (z >= 0) {
    const kind = lv.zones[z].kind;
    if (kind === FINISH) {
      let all = true;
      for (let i = 0; i < s.coins.length; i++) if (!s.coins[i]) all = false;
      if (all) {
        s.won = true;
        ev.push("win");
        return ev;
      }
      if (z !== s.zone) ev.push("needCoins");
    }
    let kept = false;
    for (let i = 0; i < s.coins.length; i++)
      if (s.coins[i] === 1) {
        s.coins[i] = 2;
        kept = true;
      }
    if (z !== s.zone) {
      s.zone = z;
      if (kind === CHECK) ev.push("check");
    } else if (kept && kind === CHECK) ev.push("check");
  }
  return ev;
}

export const coinsTaken = (s: State) => s.coins.reduce((a, c) => a + (c ? 1 : 0), 0);

/** Replay a run's inputs (a list of [step, bits] changes) and return the state at its end (or at step `upTo`). */
export function replay(lv: Level, log: [number, number][], upTo = Infinity): State {
  const s = newState(lv);
  let bits = 0;
  let i = 0;
  const end = Math.min(upTo, log.length ? log[log.length - 1][0] + 1 : 0);
  while (s.n < end && !s.won) {
    while (i < log.length && log[i][0] <= s.n) bits = log[i++][1];
    step(s, bits);
  }
  return s;
}

/** Stars for a cleared level: 3 with no fails, 2 with up to 3, 1 otherwise. */
export const starsOf = (fails: number) => (fails === 0 ? 3 : fails <= 3 ? 2 : 1);
