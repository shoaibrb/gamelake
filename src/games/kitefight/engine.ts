/**
 * Kite Fight: the sky, the kites, their strings and every rule. Plain TypeScript with no DOM, shared by the browser (Hops'
 * room when there's no table server) and the tables Worker (online rooms, live.ts), so both judge the same way.
 *
 * A kite flies forward all the time and its string is the line it leaves behind, as long as its `len` (1 m = `M` units).
 * Spools on the clouds lengthen it. Crossing a string with your kite cuts it there: within the last `NECK` of a string (the
 * part nearest its kite) the kite flies off; further back only the old part beyond the cut falls away, as spools anyone can
 * reel in. Squads of two (seats 0+1, 2+3, …) never cut each other. Pull trades string for speed. Everything runs on a fixed
 * step (`STEP`) and its own seeded random, so a room plays the same from the same inputs.
 */
export const SEATS = 16;
export const SQUADS = SEATS / 2;
/** The sky is a disc of this radius; past `R - EDGE` the wind turns you back. */
export const R = 2450;
export const EDGE = 220;
export const STEP = 1 / 60;
export const SPEED = 185;
export const BOOST = 300;
export const TURN = 4.4;
/** Units per metre (strings are shown in metres). */
export const M = 10;
export const START_LEN = 30 * M;
export const MIN_LEN = 15 * M;
export const MAX_LEN = 600 * M;
/** A string keeps one point every SEG units. */
export const SEG = 10;
/** The neck: the part of a string nearest its kite. Cut there and the kite flies off. */
export const NECK = 15 * M;
/** How wide a kite cuts (its body around its centre). */
export const HEAD_R = 18;
/** Pull: string spent a second. */
export const BOOST_COST = 4 * M;
export const SHIELD_S = 4;
/** Hops never goes after a kite that went up less than this long ago (a new player's first moments). */
export const GRACE_S = 15;
/** A cut kite tumbles away this long before it's gone. */
export const TUMBLE_S = 2.2;
/** Spools: always this many lying about, plus up to SP_DROP from cut strings (they fade after DROP_S). */
export const SP_BASE = 480;
export const SP_DROP = 600;
export const SP_MAX = SP_BASE + SP_DROP;
export const DROP_S = 30;
/** A spool from a fallen string is worth this many units (a plain one is 1 m). */
export const DROP_WORTH = 2 * M;
export const EAT_R = 40;
/** What a neck cut hands the cutter at once (the rest of the string falls as spools). */
const KILL_SHARE = 0.25;
const DROP_SHARE = 0.5;

export type Ev =
  | { k: "cut"; v: number; by: number; gain: number; x: number; y: number }
  | { k: "chop"; v: number; by: number; m: number; x: number; y: number }
  | { k: "spawn"; v: number };

export type Kite = {
  id: number;
  team: number;
  /** Hops flies it (empty seats, leavers, every seat but yours offline). */
  bot: boolean;
  alive: boolean;
  /** Not in the sky at all (gone after a cut, waiting to come back). */
  out: boolean;
  x: number;
  y: number;
  ang: number;
  boost: boolean;
  /** String length (units). */
  len: number;
  /** String points, flat [x, y, …] oldest first, from index `i0` (points before it are dropped). */
  s: number[];
  i0: number;
  shield: number;
  /** Seconds since the cut (tumbling), or since it went out. */
  down: number;
  /** Seconds since it went up. */
  age: number;
  cuts: number;
  peak: number;
  shape: number;
  paint: number;
  // Hops' flying
  think: number;
  aim: number;
  want: boolean;
  agg: number;
  skill: number;
  wx: number;
  wy: number;
  /** Where its last check for cuts left it (the swept path between checks is what cuts). */
  px: number;
  py: number;
  /** Not in the room: a seat nobody holds in a party room with "Fill seats" off. */
  away?: boolean;
};

export type Game = {
  /** The sky's scale (a party room without bots flies in a smaller one; 1 = the whole sky). */
  z?: number;
  p: Kite[];
  /** Spools: x, y (x = NaN for an empty slot), life left (Infinity for the base ones). */
  sx: Float64Array;
  sy: Float64Array;
  sl: Float64Array;
  r: number;
  t: number;
  ev: Ev[];
  /** Spool slots changed since the last `takeSpools`. */
  spCh: Set<number>;
  checkAt: number;
};

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const wrap = (a: number) => ((((a + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) - Math.PI;

/** mulberry32 on the game's own state. */
export function rnd(g: Game) {
  g.r = (g.r + 0x6d2b79f5) | 0;
  let t = g.r;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/** The radius of the sky in play. */
export const skyR = (g: Pick<Game, "z">) => R * (g.z ?? 1);
/** How many plain spools lie about (fewer in a smaller sky, so it's as full as the big one). */
const spoolN = (g: Game) => Math.round(SP_BASE * (g.z ?? 1) ** 2);

function randomSpot(g: Game, inner: number) {
  const a = rnd(g) * Math.PI * 2;
  const d = Math.sqrt(rnd(g)) * inner;
  return [Math.cos(a) * d, Math.sin(a) * d];
}

function placeSpool(g: Game, k: number) {
  if (k >= spoolN(g)) return;
  const [x, y] = randomSpot(g, skyR(g) - EDGE - 40);
  g.sx[k] = x;
  g.sy[k] = y;
  g.sl[k] = Infinity;
  g.spCh.add(k);
}

function dropSpool(g: Game, x: number, y: number) {
  for (let k = SP_BASE; k < SP_MAX; k++)
    if (Number.isNaN(g.sx[k])) {
      g.sx[k] = x;
      g.sy[k] = y;
      g.sl[k] = DROP_S;
      g.spCh.add(k);
      return;
    }
}

export function newGame(seed: number, bots: boolean[], o?: { z?: number; away?: boolean[] }): Game {
  const g: Game = {
    p: [],
    sx: new Float64Array(SP_MAX).fill(NaN),
    sy: new Float64Array(SP_MAX).fill(NaN),
    sl: new Float64Array(SP_MAX).fill(0),
    r: seed | 0,
    t: 0,
    ev: [],
    spCh: new Set(),
    checkAt: 0,
  };
  if (o?.z && o.z < 1) g.z = o.z;
  for (let k = 0; k < SP_BASE; k++) placeSpool(g, k);
  for (let id = 0; id < SEATS; id++) {
    const k: Kite = {
      id, team: id >> 1, bot: bots[id] ?? true, alive: false, out: true, x: 0, y: 0, ang: 0, boost: false, len: START_LEN, s: [], i0: 0,
      shield: 0, down: 0, age: 99, cuts: 0, peak: 0, shape: Math.floor(rnd(g) * 3), paint: Math.floor(rnd(g) * 8), think: rnd(g) * 0.2, aim: 0,
      want: false, agg: 0.12 + rnd(g) * 0.3, skill: 0.35 + rnd(g) * 0.5, wx: 0, wy: 0, px: 0, py: 0,
    };
    g.p.push(k);
    if (o?.away?.[id]) {
      k.away = true;
      continue;
    }
    launch(g, k);
    // a room starts with strings of different lengths, so it looks lived-in from the first second
    k.len = START_LEN + Math.floor(rnd(g) * 90) * M;
    k.shield = 0;
  }
  return g;
}

/** Put a kite in the sky: somewhere clear, a fresh short string, a moment of shield. */
export function launch(g: Game, k: Kite) {
  // somewhere clear of rivals; beside your partner when that spot is clear too
  const clearOf = (x: number, y: number) => {
    let d = 1e9;
    for (const o of g.p) if (o !== k && o.alive && o.team !== k.team) d = Math.min(d, Math.hypot(o.x - x, o.y - y));
    return d;
  };
  let best: number[] = [0, 0];
  let bd = -1;
  const mate = g.p[k.id ^ 1];
  for (let tries = 0; tries < 12; tries++) {
    const sr = skyR(g);
    let c = randomSpot(g, sr * 0.78);
    if (mate?.alive && mate !== k && tries < 6) {
      const a = rnd(g) * Math.PI * 2;
      c = [clamp(mate.x + Math.cos(a) * 260, -sr * 0.8, sr * 0.8), clamp(mate.y + Math.sin(a) * 260, -sr * 0.8, sr * 0.8)];
    }
    const d = Math.min(clearOf(c[0], c[1]), 900);
    if (d > bd) {
      bd = d;
      best = c;
    }
    if (d >= 700) break;
  }
  k.x = best[0];
  k.y = best[1];
  k.px = k.x;
  k.py = k.y;
  k.ang = Math.atan2(-k.y, -k.x) + (rnd(g) - 0.5) * 1.6;
  k.aim = k.ang;
  k.alive = true;
  k.out = false;
  k.away = false;
  k.boost = false;
  k.len = START_LEN;
  k.peak = START_LEN;
  k.cuts = 0;
  k.down = 0;
  k.age = 0;
  k.shield = SHIELD_S;
  // the string starts as a short straight line behind the kite
  k.s = [];
  k.i0 = 0;
  const n = Math.floor(START_LEN / SEG);
  for (let i = n; i >= 1; i--) k.s.push(k.x - Math.cos(k.ang) * i * SEG, k.y - Math.sin(k.ang) * i * SEG);
  k.wx = k.x;
  k.wy = k.y;
  k.think = 0;
  g.ev.push({ k: "spawn", v: k.id });
}

/** A seat nobody holds in a party room without bots (on), or someone sitting down in it (off): an away kite is out of the
 *  sky, string and all; coming back launches it. */
export function setAway(g: Game, k: Kite, on: boolean) {
  if (!on) {
    if (k.away) launch(g, k);
    return;
  }
  if (k.away) return;
  k.away = true;
  k.alive = false;
  k.out = true;
  k.down = 0;
  k.s = [];
  k.i0 = 0;
}

/** A person takes over Hops' kite (or their own comes back): the kite and its string stay, a moment of shield. */
export function takeOver(k: Kite) {
  k.bot = false;
  k.boost = false;
  if (k.alive) k.shield = Math.max(k.shield, SHIELD_S);
}

export const points = (k: Kite) => (k.s.length >> 1) - k.i0;

/** The string as a polyline from its far end to the kite (the kite's own spot last). */
export function stringOf(k: Kite): number[] {
  const out = k.s.slice(k.i0 * 2);
  out.push(k.x, k.y);
  return out;
}

/** Move the string's newest point along and cut its far end to `len`. */
function grow(k: Kite) {
  const s = k.s;
  const n = s.length;
  if (!n || Math.hypot(k.x - s[n - 2], k.y - s[n - 1]) >= SEG) s.push(k.x, k.y);
  // total length from the far end to the kite
  let total = 0;
  const last = s.length - 2;
  for (let i = k.i0 * 2; i < last; i += 2) total += Math.hypot(s[i + 2] - s[i], s[i + 3] - s[i + 1]);
  total += Math.hypot(k.x - s[last], k.y - s[last + 1]);
  while ((s.length >> 1) - k.i0 > 2) {
    const i = k.i0 * 2;
    const seg = Math.hypot(s[i + 2] - s[i], s[i + 3] - s[i + 1]);
    if (total - seg < k.len) break;
    total -= seg;
    k.i0++;
  }
  if (k.i0 > 256) {
    k.s = s.slice(k.i0 * 2);
    k.i0 = 0;
  }
}

/** Closest distance² between segments ab and cd. */
function segDist2(ax: number, ay: number, bx: number, by: number, cx: number, cy: number, dx: number, dy: number) {
  // crossing → 0
  const d1 = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
  const d2 = (bx - ax) * (dy - ay) - (by - ay) * (dx - ax);
  const d3 = (dx - cx) * (ay - cy) - (dy - cy) * (ax - cx);
  const d4 = (dx - cx) * (by - cy) - (dy - cy) * (bx - cx);
  if (d1 * d2 < 0 && d3 * d4 < 0) return 0;
  return Math.min(ptSeg2(ax, ay, cx, cy, dx, dy), ptSeg2(bx, by, cx, cy, dx, dy), ptSeg2(cx, cy, ax, ay, bx, by), ptSeg2(dx, dy, ax, ay, bx, by));
}
function ptSeg2(px: number, py: number, ax: number, ay: number, bx: number, by: number) {
  const vx = bx - ax;
  const vy = by - ay;
  const l = vx * vx + vy * vy;
  const t = l ? clamp(((px - ax) * vx + (py - ay) * vy) / l, 0, 1) : 0;
  const qx = ax + vx * t - px;
  const qy = ay + vy * t - py;
  return qx * qx + qy * qy;
}

/** Where the neck starts: the index (in points) of the first string point within NECK of the kite. */
function neckFrom(k: Kite) {
  const s = k.s;
  let i = (s.length >> 1) - 1;
  let run = Math.hypot(k.x - s[i * 2], k.y - s[i * 2 + 1]);
  while (i > k.i0 && run < NECK) {
    run += Math.hypot(s[i * 2] - s[i * 2 - 2], s[i * 2 + 1] - s[i * 2 - 1]);
    i--;
  }
  return i;
}

const CELL = 128;
const key = (cx: number, cy: number) => (cx + 64) * 256 + (cy + 64);

/** Every kite's path since the last check against every other squad's string. */
function checkCuts(g: Game) {
  // the strings, bucketed
  const grid = new Map<number, number[]>();
  for (const b of g.p) {
    if (!b.alive) continue;
    const s = b.s;
    const n = s.length >> 1;
    for (let i = b.i0; i < n; i++) {
      const ax = s[i * 2];
      const ay = s[i * 2 + 1];
      const bx = i + 1 < n ? s[i * 2 + 2] : b.x;
      const by = i + 1 < n ? s[i * 2 + 3] : b.y;
      const c0 = Math.floor(Math.min(ax, bx) / CELL);
      const c1 = Math.floor(Math.max(ax, bx) / CELL);
      const r0 = Math.floor(Math.min(ay, by) / CELL);
      const r1 = Math.floor(Math.max(ay, by) / CELL);
      for (let cx = c0; cx <= c1; cx++)
        for (let cy = r0; cy <= r1; cy++) {
          const kk = key(cx, cy);
          let l = grid.get(kk);
          if (!l) grid.set(kk, (l = []));
          l.push(b.id, i);
        }
    }
  }
  const necks = g.p.map((b) => (b.alive ? neckFrom(b) : 0));
  const hits: { a: number; b: number; i: number }[] = [];
  for (const a of g.p) {
    if (!a.alive || a.shield > 0) {
      a.px = a.x;
      a.py = a.y;
      continue;
    }
    const c0 = Math.floor((Math.min(a.px, a.x) - HEAD_R) / CELL);
    const c1 = Math.floor((Math.max(a.px, a.x) + HEAD_R) / CELL);
    const r0 = Math.floor((Math.min(a.py, a.y) - HEAD_R) / CELL);
    const r1 = Math.floor((Math.max(a.py, a.y) + HEAD_R) / CELL);
    // the first (farthest-in) point hit on each string
    const best = new Map<number, number>();
    for (let cx = c0; cx <= c1; cx++)
      for (let cy = r0; cy <= r1; cy++) {
        const l = grid.get(key(cx, cy));
        if (!l) continue;
        for (let q = 0; q < l.length; q += 2) {
          const bi = l[q];
          const b = g.p[bi];
          if (b.team === a.team || b.shield > 0) continue;
          const i = l[q + 1];
          const s = b.s;
          const n = s.length >> 1;
          const bx = i + 1 < n ? s[i * 2 + 2] : b.x;
          const by = i + 1 < n ? s[i * 2 + 3] : b.y;
          if (segDist2(a.px, a.py, a.x, a.y, s[i * 2], s[i * 2 + 1], bx, by) < HEAD_R * HEAD_R) {
            const was = best.get(bi);
            if (was === undefined || i > was) best.set(bi, i);
          }
        }
      }
    best.forEach((i, bi) => hits.push({ a: a.id, b: bi, i }));
    a.px = a.x;
    a.py = a.y;
  }
  for (const h of hits) {
    const a = g.p[h.a];
    const b = g.p[h.b];
    if (!b.alive) continue;
    const s = b.s;
    const hx = s[h.i * 2];
    const hy = s[h.i * 2 + 1];
    if (h.i >= necks[h.b]) {
      // the neck: the kite flies off
      const len = b.len;
      const gain = Math.round(len * KILL_SHARE);
      b.alive = false;
      b.down = 0;
      b.boost = false;
      a.cuts++;
      if (a.alive) a.len = Math.min(MAX_LEN, a.len + gain);
      a.peak = Math.max(a.peak, a.len);
      spill(g, stringOf(b), len * DROP_SHARE);
      g.ev.push({ k: "cut", v: b.id, by: a.id, gain: Math.round(gain / M), x: Math.round(b.x), y: Math.round(b.y) });
    } else {
      // further back: the old part beyond the cut falls away as spools
      const lost = stringOf(b).slice(0, (h.i - b.i0 + 1) * 2);
      let m = 0;
      for (let i = 2; i < lost.length; i += 2) m += Math.hypot(lost[i] - lost[i - 2], lost[i + 1] - lost[i - 1]);
      if (m < SEG * 2) continue;
      b.len = Math.max(MIN_LEN, b.len - m);
      b.i0 = h.i;
      spill(g, lost, m * DROP_SHARE);
      g.ev.push({ k: "chop", v: b.id, by: a.id, m: Math.round(m / M), x: Math.round(hx), y: Math.round(hy) });
    }
  }
}

/** Lay spools along a fallen string, worth `worth` units in all (DROP_WORTH each). */
function spill(g: Game, line: number[], worth: number) {
  const n = Math.min(120, Math.floor(worth / DROP_WORTH));
  if (n <= 0 || line.length < 4) return;
  let total = 0;
  for (let i = 2; i < line.length; i += 2) total += Math.hypot(line[i] - line[i - 2], line[i + 1] - line[i - 1]);
  const every = total / n;
  let next = every / 2;
  let run = 0;
  for (let i = 2; i < line.length; i += 2) {
    const sl = Math.hypot(line[i] - line[i - 2], line[i + 1] - line[i - 1]);
    while (next <= run + sl && sl > 0) {
      const t = (next - run) / sl;
      dropSpool(g, line[i - 2] + (line[i] - line[i - 2]) * t + (rnd(g) - 0.5) * 14, line[i - 1] + (line[i + 1] - line[i - 1]) * t + (rnd(g) - 0.5) * 14);
      next += every;
    }
    run += sl;
  }
}

/** One step. `aims[i]`: where seat i wants to head (null = straight on), `pull[i]`: Pull held. */
export function step(g: Game, aims: (number | null)[], pull: boolean[], steered: (i: number) => boolean) {
  g.t += STEP;
  for (const k of g.p) {
    if (!k.alive) {
      if (!k.out) {
        k.down += STEP;
        // the cut kite drifts off downwind, spinning
        k.x += Math.cos(k.ang) * SPEED * 0.35 * STEP;
        k.y += Math.sin(k.ang) * SPEED * 0.35 * STEP;
        k.ang += 4.5 * STEP;
        if (k.down >= TUMBLE_S) {
          k.out = true;
          k.down = 0;
          k.s = [];
          k.i0 = 0;
        }
      } else if (k.bot && !k.away) {
        k.down += STEP;
        if (k.down > 3) launch(g, k);
      }
      continue;
    }
    if (k.shield > 0) k.shield = Math.max(0, k.shield - STEP);
    k.age += STEP;
    let want: number | null;
    let boost: boolean;
    if (steered(k.id)) {
      want = aims[k.id];
      boost = !!pull[k.id];
    } else {
      fly(g, k);
      want = k.aim;
      boost = k.want;
    }
    // the wind at the edge of the sky turns you back
    const d = Math.hypot(k.x, k.y);
    const sr = skyR(g);
    if (d > sr - EDGE) {
      const home = Math.atan2(-k.y, -k.x);
      const f = clamp((d - (sr - EDGE)) / EDGE, 0, 1);
      want = want === null ? home : want + wrap(home - want) * f;
    }
    if (want !== null) k.ang += clamp(wrap(want - k.ang), -TURN * STEP, TURN * STEP);
    k.boost = boost && k.len > MIN_LEN + M;
    if (k.boost) k.len = Math.max(MIN_LEN, k.len - BOOST_COST * STEP);
    const sp = k.boost ? BOOST : SPEED;
    k.x += Math.cos(k.ang) * sp * STEP;
    k.y += Math.sin(k.ang) * sp * STEP;
    if (d > sr) {
      k.x *= sr / d;
      k.y *= sr / d;
    }
    grow(k);
    // reel in spools
    for (let s = 0; s < SP_MAX; s++) {
      const sx = g.sx[s];
      if (Number.isNaN(sx)) continue;
      const dx = sx - k.x;
      if (dx > EAT_R || dx < -EAT_R) continue;
      const dy = g.sy[s] - k.y;
      if (dx * dx + dy * dy > EAT_R * EAT_R) continue;
      k.len = Math.min(MAX_LEN, k.len + (s < SP_BASE ? M : DROP_WORTH));
      if (s < SP_BASE) placeSpool(g, s);
      else {
        g.sx[s] = NaN;
        g.spCh.add(s);
      }
    }
    k.peak = Math.max(k.peak, k.len);
  }
  // dropped spools fade
  for (let s = SP_BASE; s < SP_MAX; s++) {
    if (Number.isNaN(g.sx[s])) continue;
    g.sl[s] -= STEP;
    if (g.sl[s] <= 0) {
      g.sx[s] = NaN;
      g.spCh.add(s);
    }
  }
  // cuts every other step, along the whole path flown since
  if (g.t - g.checkAt >= STEP * 1.5) {
    g.checkAt = g.t;
    checkCuts(g);
  }
}

/** A cut person waits for Play again; then their kite goes up somewhere clear. */
export function respawn(g: Game, k: Kite) {
  if (k.alive) return;
  launch(g, k);
}

export function takeEvents(g: Game): Ev[] {
  const e = g.ev;
  g.ev = [];
  return e;
}

/** Spool slots changed since the last call, as [slot, x, y] (x = 1e9 for an empty slot). */
export function takeSpools(g: Game): number[] {
  const out: number[] = [];
  g.spCh.forEach((k) => out.push(k, Number.isNaN(g.sx[k]) ? 1e9 : Math.round(g.sx[k]), Math.round(g.sy[k])));
  g.spCh.clear();
  return out;
}

/** Every spool as it lies now, [slot, x, y] for the full ones. */
export function allSpools(g: Game): number[] {
  const out: number[] = [];
  for (let k = 0; k < SP_MAX; k++) if (!Number.isNaN(g.sx[k])) out.push(k, Math.round(g.sx[k]), Math.round(g.sy[k]));
  return out;
}

/* ---------------- Hops' flying ---------------- */

function nearestSpool(g: Game, k: Kite, within: number) {
  let best = -1;
  let bd = within * within;
  for (let s = 0; s < SP_MAX; s++) {
    const sx = g.sx[s];
    if (Number.isNaN(sx)) continue;
    const dx = sx - k.x;
    const dy = g.sy[s] - k.y;
    // ahead counts more than behind (turning round costs)
    const ahead = Math.cos(Math.atan2(dy, dx) - k.ang);
    const d = (dx * dx + dy * dy) * (1.6 - ahead * 0.6) * (s >= SP_BASE ? 0.6 : 1);
    if (d < bd) {
      bd = d;
      best = s;
    }
  }
  return best;
}

/** Decide where Hops' kite heads: away from a kite closing on its neck, at a rival's neck, through a rival's string, or to spools. */
function fly(g: Game, k: Kite) {
  k.think -= STEP;
  if (k.think > 0) return;
  k.think = 0.14 + rnd(g) * 0.16;
  k.want = false;
  const noise = (rnd(g) - 0.5) * 0.5 * (1 - k.skill);
  // 1. danger: an enemy heading for my neck
  const nf = neckFrom(k);
  const neck: [number, number][] = [];
  for (let i = Math.max(k.i0, nf); i < k.s.length >> 1; i += 3) neck.push([k.s[i * 2], k.s[i * 2 + 1]]);
  neck.push([k.x, k.y]);
  for (const e of g.p) {
    if (!e.alive || e.team === k.team || e.shield > 0) continue;
    const dd = Math.hypot(e.x - k.x, e.y - k.y);
    if (dd > 420) continue;
    const fx = e.x + Math.cos(e.ang) * 230;
    const fy = e.y + Math.sin(e.ang) * 230;
    if (neck.some(([x, y]) => ptSeg2(x, y, e.x, e.y, fx, fy) < 60 * 60) && rnd(g) < 0.55 + k.skill * 0.4) {
      // swerve the neck out of its way: turn the way that takes us across its path fastest
      const side = Math.sign((fx - e.x) * (k.y - e.y) - (fy - e.y) * (k.x - e.x)) || 1;
      k.aim = e.ang + side * 1.4 + noise;
      k.want = k.len > MIN_LEN + 6 * M;
      return;
    }
  }
  // 2. attack: a rival's neck within reach
  if (rnd(g) < k.agg) {
    let tgt: [number, number] | null = null;
    let td = 380;
    for (const b of g.p) {
      if (!b.alive || b.team === k.team || b.shield > 0 || b.age < GRACE_S) continue;
      // the longer the string, the bigger the prize (new kites with short strings are left alone more)
      const d = Math.hypot(b.x - k.x, b.y - k.y) - (b.len - START_LEN) * 0.6 + (b.len < 45 * M ? 200 : 0);
      if (d > td) continue;
      // aim a little behind its kite (where its neck will lie when we get there)
      const back = NECK * 0.5;
      tgt = [b.x - Math.cos(b.ang) * back, b.y - Math.sin(b.ang) * back];
      td = d;
    }
    if (tgt) {
      k.aim = Math.atan2(tgt[1] - k.y, tgt[0] - k.x) + noise * 1.6;
      k.want = td < 240 && k.len > MIN_LEN + 12 * M && rnd(g) < 0.5;
      return;
    }
  }
  // 3. now and then, a rival string just ahead: fly through it for its spools
  if (rnd(g) < k.agg) for (const b of g.p) {
    if (!b.alive || b.team === k.team || b.shield > 0) continue;
    const s = b.s;
    for (let i = b.i0; i < s.length >> 1; i += 4) {
      const dx = s[i * 2] - k.x;
      const dy = s[i * 2 + 1] - k.y;
      if (dx * dx + dy * dy > 150 * 150) continue;
      if (Math.cos(Math.atan2(dy, dx) - k.ang) > 0.5) {
        k.aim = Math.atan2(dy, dx) + noise;
        return;
      }
    }
  }
  // 4. spools, else wander
  const sp = nearestSpool(g, k, 700);
  if (sp >= 0) k.aim = Math.atan2(g.sy[sp] - k.y, g.sx[sp] - k.x) + noise;
  else {
    if (Math.hypot(k.wx - k.x, k.wy - k.y) < 120) [k.wx, k.wy] = randomSpot(g, skyR(g) * 0.7);
    k.aim = Math.atan2(k.wy - k.y, k.wx - k.x) + noise;
  }
}
