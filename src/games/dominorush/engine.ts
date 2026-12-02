/**
 * Domino Rush: the floor, the lines of dominoes and every rule. Plain TypeScript with no DOM, shared by the browser (Hops' room
 * when there's no table server) and the tables Worker (online rooms, live.ts), so both judge the same way.
 *
 * Sixteen runners, every one for themselves. You carry a hand of dominoes and, as you run, stand one on the floor every
 * `SPACING` behind you: your line. Domino packs lying about fill your hand. Topple (`topple`) and a wave runs down your whole
 * line from the end nearest you: every domino that falls is a point banked for you, and your next domino starts a new line.
 * A falling domino knocks over any domino standing within `CHAIN_R` of it, a rival's too, and those count for whoever started
 * the wave: lay your line across a rival's and topple, and the wave runs on down theirs both ways. If a wave you didn't start
 * reaches the newest domino of your line while you stand by it, you're knocked over: the end of a run. Everything runs on a
 * fixed step (`STEP`) and its own seeded random, so a room plays the same from the same inputs.
 */
export const SEATS = 16;
/** The floor is a square from −A to A on both axes; past `A − EDGE` the edge turns you back. */
export const A = 1500;
export const EDGE = 140;
export const STEP = 1 / 60;
export const SPEED = 205;
export const TURN = 6.5;
/** A domino stands every this far along your path. */
export const SPACING = 16;
/** A falling domino takes this long to hit the floor and knock the next ones over (the wave's speed: SPACING / FALL_T). */
export const FALL_T = 0.045;
/** A falling domino knocks over any standing one this close (other lines included). */
export const CHAIN_R = 15;
/** Fallen dominoes lie on the floor this long, then they're cleared away. */
export const FADE_S = 2.6;
/** A wave you didn't start that fells your newest domino while you're this close knocks you over. */
export const HEAD_R = 60;
/** A new runner starts with this many in hand, can't be knocked over for a moment, and Hops leaves them alone a while. */
export const START_HAND = 24;
export const SHIELD_S = 6;
export const GRACE_S = 60;
/** Dominoes a pack gives, and the most you can hold. */
export const PACK = 5;
export const HAND_MAX = 240;
/** How far from your middle you pick a pack up. */
export const PICK = 30;
/** A knocked-over runner fades this long before they're gone. */
export const OUT_S = 1.4;
/** Packs: always this many about, back after P_BACK_S while the floor holds fewer than BUDGET dominoes in all (hands, lines and
 *  packs), so there are only so many to go round and the biggest scores come from toppling other people's lines. */
export const P_BASE = 260;
export const P_BACK_S = 8;
export const BUDGET = 3600;
/** Domino slots on the floor (standing and fallen). */
export const D_MAX = 4200;

export type Ev =
  /** Knocked over: who, by whom, where, table time. */
  | { k: "out"; v: number; by: number; x: number; y: number; t: number }
  /** A topple started: who, how many dominoes standing in their line then. */
  | { k: "topple"; v: number; n: number }
  /** A wave crossed from one line into another's: whose wave, whose line, where. */
  | { k: "cross"; by: number; v: number; x: number; y: number }
  | { k: "spawn"; v: number };

export type Runner = {
  id: number;
  /** Not in the room: a seat nobody holds in a party room with "Fill seats" off. */
  away?: boolean;
  /** Hops runs it (empty seats, leavers, every seat but yours offline). */
  bot: boolean;
  alive: boolean;
  /** Not on the floor at all (knocked over, waiting to come back). */
  out: boolean;
  x: number;
  y: number;
  ang: number;
  hand: number;
  /** Points banked: every domino a wave of yours knocked over. */
  pts: number;
  shield: number;
  down: number;
  age: number;
  /** Which life this is (each launch adds one): dominoes and waves from an earlier life never count for the new one. */
  gen: number;
  /** Path run since the last domino stood. */
  run: number;
  /** The newest domino of your line (−1 = none: your next one starts a new line). */
  last: number;
  /** Standing dominoes in your line now. */
  line: number;
  look: number;
  /** A wave you didn't start is running down your line (for the warning and for Hops). */
  danger: boolean;
  // Hops' running
  think: number;
  aim: number;
  skill: number;
  agg: number;
  want: number;
  wx: number;
  wy: number;
  prey: number;
  toppleWant: boolean;
};

export type Game = {
  /** The arena's scale (a party room without bots plays on a smaller one; 1 = the whole arena). */
  z?: number;
  p: Runner[];
  /** Domino slots: position, the angle it faces, owner (−1 = empty), state (0 standing, 1 falling, 2 fallen), timer, who knocked
   *  it over, the previous and next domino of its line (−1 none). */
  dx: Float64Array;
  dy: Float64Array;
  da: Float32Array;
  dOwn: Int16Array;
  dState: Uint8Array;
  dT: Float32Array;
  dBy: Int16Array;
  /** The owner's life when it stood (`dGen`) and the toppler's life when its wave started (`dByGen`). */
  dGen: Int32Array;
  dByGen: Int32Array;
  dPrev: Int32Array;
  dNext: Int32Array;
  /** Free domino slots (a stack). */
  free: number[];
  /** Falling dominoes. */
  falling: number[];
  /** Packs: x, y (x = NaN for an empty slot), seconds until it comes back. */
  px: Float64Array;
  py: Float64Array;
  pl: Float64Array;
  r: number;
  t: number;
  ev: Ev[];
  /** Changes for the table to send: [slot, code, x, y] (see live.ts). */
  dLog: number[];
  pCh: Set<number>;
  /** A grid of standing dominoes for the chain test, rebuilt when needed. */
  grid: Map<number, number[]>;
  gridAt: number;
};

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const wrap = (a: number) => ((((a + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) - Math.PI;
const round3 = (v: number) => Math.round(v * 1000) / 1000;
const CELL = 64;
const cellOf = (x: number, y: number) => (Math.floor((x + A + 200) / CELL) << 8) | Math.floor((y + A + 200) / CELL);

/** mulberry32 on the game's own state. */
export function rnd(g: Game) {
  g.r = (g.r + 0x6d2b79f5) | 0;
  let t = g.r;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/** Half the side of the arena in play. */
export const arenaA = (g: Pick<Game, "z">) => A * (g.z ?? 1);
/** How many of the base pick-ups lie about (fewer on a smaller arena, so it's as full as the big one), and how much the arena
 *  holds in all. */
const baseN = (g: Game) => Math.round(P_BASE * (g.z ?? 1) ** 2);
const budgetOf = (g: Game) => BUDGET * (g.z ?? 1) ** 2;

function randomSpot(g: Game, inner: number): [number, number] {
  return [(rnd(g) * 2 - 1) * inner, (rnd(g) * 2 - 1) * inner];
}

function placePack(g: Game, k: number) {
  if (k >= baseN(g)) return;
  const [x, y] = randomSpot(g, arenaA(g) - EDGE - 30);
  g.px[k] = x;
  g.py[k] = y;
  g.pl[k] = 0;
  g.pCh.add(k);
}

/** Log codes (live.ts reads them): 0 stood (owner in bits 2–6), 1 started falling (who knocked it, bits 2–6), 2 cleared. */
const logPlace = (g: Game, s: number) => g.dLog.push(s, (g.dOwn[s] << 2) | 0, Math.round(g.dx[s]), Math.round(g.dy[s]));
const logFall = (g: Game, s: number) => g.dLog.push(s, (g.dBy[s] << 2) | 1, 0, 0);
const logGone = (g: Game, s: number) => g.dLog.push(s, 2, 0, 0);

export function newGame(seed: number, bots: boolean[], o?: { z?: number; away?: boolean[] }): Game {
  const g: Game = {
    p: [],
    dx: new Float64Array(D_MAX),
    dy: new Float64Array(D_MAX),
    da: new Float32Array(D_MAX),
    dOwn: new Int16Array(D_MAX).fill(-1),
    dState: new Uint8Array(D_MAX),
    dT: new Float32Array(D_MAX),
    dBy: new Int16Array(D_MAX).fill(-1),
    dGen: new Int32Array(D_MAX),
    dByGen: new Int32Array(D_MAX),
    dPrev: new Int32Array(D_MAX).fill(-1),
    dNext: new Int32Array(D_MAX).fill(-1),
    free: [],
    falling: [],
    px: new Float64Array(P_BASE).fill(NaN),
    py: new Float64Array(P_BASE).fill(NaN),
    pl: new Float64Array(P_BASE).fill(0),
    r: seed | 0,
    t: 0,
    ev: [],
    dLog: [],
    pCh: new Set(),
    grid: new Map(),
    gridAt: -1,
  };
  for (let s = D_MAX - 1; s >= 0; s--) g.free.push(s);
  if (o?.z && o.z < 1) g.z = o.z;
  for (let k = 0; k < P_BASE; k++) placePack(g, k);
  for (let id = 0; id < SEATS; id++) {
    const k: Runner = {
      id, bot: bots[id] ?? true, alive: false, out: true, x: 0, y: 0, ang: 0, hand: START_HAND, pts: 0, shield: 0, down: 0, age: 99, gen: 0, run: 0, last: -1, line: 0,
      look: Math.floor(rnd(g) * 8), danger: false, think: rnd(g) * 0.2, aim: 0,
      // three of Hops' runners are sharp hunters; the rest anything from careless to careful
      skill: id % 5 === 4 ? 0.85 + rnd(g) * 0.1 : 0.4 + rnd(g) * 0.45, agg: id % 5 === 4 ? 0.6 : 0.1 + rnd(g) * 0.3, want: 0, wx: 0, wy: 0, prey: -1, toppleWant: false,
    };
    g.p.push(k);
    if (o?.away?.[id]) {
      k.away = true;
      continue;
    }
    launch(g, k);
    k.shield = 0;
    k.age = GRACE_S * rnd(g);
    k.pts = Math.floor(rnd(g) * rnd(g) * 160);
  }
  // a room starts with lines already standing, so it looks lived-in from the first second
  for (let i = 0; i < 60 * 6; i++) step(g, Array(SEATS).fill(null), Array(SEATS).fill(false), () => false);
  g.ev = [];
  g.dLog = [];
  return g;
}

/** Put a runner on the floor: somewhere clear, a hand of dominoes, a moment of shield. */
export function launch(g: Game, k: Runner) {
  const clearOf = (x: number, y: number) => {
    let d = 1e9;
    for (const o of g.p) if (o !== k && o.alive) d = Math.min(d, Math.hypot(o.x - x, o.y - y));
    return d;
  };
  let best: [number, number] = [0, 0];
  let bd = -1;
  for (let tries = 0; tries < 12; tries++) {
    const c = randomSpot(g, arenaA(g) * 0.82);
    const d = Math.min(clearOf(c[0], c[1]), 700);
    if (d > bd) {
      bd = d;
      best = c;
    }
    if (d >= 600) break;
  }
  k.x = best[0];
  k.y = best[1];
  k.ang = Math.atan2(-k.y, -k.x) + (rnd(g) - 0.5) * 1.6;
  k.aim = k.ang;
  k.alive = true;
  k.out = false;
  k.away = false;
  k.hand = START_HAND;
  k.pts = 0;
  k.down = 0;
  k.age = 0;
  k.shield = SHIELD_S;
  k.run = 0;
  k.last = -1;
  k.line = 0;
  k.danger = false;
  k.wx = k.x;
  k.wy = k.y;
  k.think = 0;
  k.prey = -1;
  k.toppleWant = false;
  k.gen++;
  k.want = 20 + Math.floor(rnd(g) * 50);
  g.ev.push({ k: "spawn", v: k.id });
}

/** A person takes over Hops' runner: a fresh start where it stands (no points, a new hand; Hops' old line stays on the floor but
 *  is no longer theirs, so it can't score or knock them over), and a moment of shield. Their own runner coming back keeps it all. */
export function takeOver(k: Runner) {
  if (k.bot) {
    k.gen++;
    k.pts = 0;
    k.hand = START_HAND;
    k.last = -1;
    k.line = 0;
    k.age = 0;
    k.danger = false;
  }
  k.bot = false;
  k.toppleWant = false;
  if (k.alive) k.shield = Math.max(k.shield, SHIELD_S);
}

/** Start a domino falling, knocked by `by` (`delay` = how long until it lands). */
function fell(g: Game, s: number, by: number, delay = FALL_T, gen = g.p[by]?.gen ?? 0) {
  if (g.dState[s] !== 0) return;
  g.dState[s] = 1;
  g.dT[s] = delay;
  g.dBy[s] = by;
  g.dByGen[s] = gen;
  g.falling.push(s);
  logFall(g, s);
  const o = g.p[g.dOwn[s]];
  if (o && g.dGen[s] === o.gen) {
    o.line = Math.max(0, o.line - 1);
    if (by !== o.id) o.danger = true;
    // the newest domino of a line fell: the next one starts a new line
    if (o.last === s) {
      o.last = -1;
      // knocked over by someone else's wave while standing by it: that runner is out
      if (by !== o.id && o.alive && o.shield <= 0 && Math.hypot(o.x - g.dx[s], o.y - g.dy[s]) < HEAD_R) knockOut(g, o, by);
    }
  }
}

function knockOut(g: Game, o: Runner, by: number) {
  o.alive = false;
  o.down = 0;
  o.danger = false;
  g.ev.push({ k: "out", v: o.id, by, x: Math.round(o.x), y: Math.round(o.y), t: round3(g.t) });
}

/** Topple your line: a wave from your newest domino down to the oldest. Your next domino starts a new line. */
export function topple(g: Game, k: Runner) {
  if (!k.alive || k.last < 0) return;
  const n = k.line;
  fell(g, k.last, k.id, 0.02);
  g.ev.push({ k: "topple", v: k.id, n });
}

function rebuildGrid(g: Game) {
  if (g.gridAt === g.t) return;
  g.gridAt = g.t;
  g.grid.clear();
  for (let s = 0; s < D_MAX; s++) {
    if (g.dOwn[s] < 0 || g.dState[s] !== 0) continue;
    const c = cellOf(g.dx[s], g.dy[s]);
    let l = g.grid.get(c);
    if (!l) g.grid.set(c, (l = []));
    l.push(s);
  }
}

/** Waves: each domino that lands knocks over the next ones of its line and any standing within CHAIN_R. */
function waves(g: Game) {
  if (!g.falling.length) return;
  let landed: number[] | null = null;
  const still: number[] = [];
  for (const s of g.falling) {
    g.dT[s] -= STEP;
    if (g.dT[s] > 0) still.push(s);
    else (landed ??= []).push(s);
  }
  g.falling = still;
  if (!landed) return;
  rebuildGrid(g);
  for (const s of landed) {
    g.dState[s] = 2;
    g.dT[s] = FADE_S;
    const by = g.dBy[s];
    const gen = g.dByGen[s];
    const owner = g.p[by];
    if (owner && owner.gen === gen) owner.pts++;
    const nb = [g.dPrev[s], g.dNext[s]];
    for (const q of nb) if (q >= 0 && g.dState[q] === 0) fell(g, q, by, FALL_T, gen);
    // any domino standing close by, whoever's it is
    const x = g.dx[s];
    const y = g.dy[s];
    const cx = Math.floor((x + A + 200) / CELL);
    const cy = Math.floor((y + A + 200) / CELL);
    for (let i = cx - 1; i <= cx + 1; i++)
      for (let j = cy - 1; j <= cy + 1; j++) {
        const l = g.grid.get((i << 8) | j);
        if (!l) continue;
        for (const q of l) {
          if (g.dState[q] !== 0 || q === s) continue;
          if (Math.abs(g.dx[q] - x) > CHAIN_R || Math.abs(g.dy[q] - y) > CHAIN_R) continue;
          if ((g.dx[q] - x) ** 2 + (g.dy[q] - y) ** 2 > CHAIN_R * CHAIN_R) continue;
          if (g.dOwn[q] !== g.dOwn[s] && owner?.gen === gen) g.ev.push({ k: "cross", by, v: g.dOwn[q], x: Math.round(x), y: Math.round(y) });
          fell(g, q, by, FALL_T, gen);
        }
      }
  }
}

/** Stand a domino where runner `k` is. */
function stand(g: Game, k: Runner) {
  const s = g.free.pop();
  if (s === undefined) return;
  g.dx[s] = k.x;
  g.dy[s] = k.y;
  g.da[s] = k.ang;
  g.dOwn[s] = k.id;
  g.dState[s] = 0;
  g.dT[s] = 0;
  g.dBy[s] = -1;
  g.dGen[s] = k.gen;
  g.dPrev[s] = k.last;
  g.dNext[s] = -1;
  if (k.last >= 0) g.dNext[k.last] = s;
  k.last = s;
  k.line++;
  k.hand--;
  g.gridAt = -1;
  logPlace(g, s);
}

export function edgeAim(x: number, y: number, want: number | null, lim = A): number | null {
  const out = Math.max(Math.abs(x), Math.abs(y)) - (lim - EDGE);
  if (out <= 0) return want;
  const home = Math.atan2(-y, -x);
  const f = clamp(out / EDGE, 0, 1);
  return want === null ? home : want + wrap(home - want) * f;
}

/** One step. `aims[i]`: where seat i wants to head (null = straight on); `topples[i]`: seat i pressed Topple since the last step. */
export function step(g: Game, aims: (number | null)[], topples: boolean[], steered: (i: number) => boolean) {
  g.t += STEP;
  for (const k of g.p) {
    if (!k.alive) {
      if (!k.out) {
        k.down += STEP;
        if (k.down >= OUT_S) {
          k.out = true;
          k.down = 0;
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
    if (steered(k.id)) {
      want = aims[k.id];
      if (topples[k.id]) topple(g, k);
    } else {
      run(g, k);
      want = k.aim;
      if (k.toppleWant) {
        k.toppleWant = false;
        topple(g, k);
      }
    }
    want = edgeAim(k.x, k.y, want, arenaA(g));
    if (want !== null) k.ang += clamp(wrap(want - k.ang), -TURN * STEP, TURN * STEP);
    k.ang = wrap(k.ang);
    const ox = k.x;
    const oy = k.y;
    k.x = clamp(k.x + Math.cos(k.ang) * SPEED * STEP, -arenaA(g), arenaA(g));
    k.y = clamp(k.y + Math.sin(k.ang) * SPEED * STEP, -arenaA(g), arenaA(g));
    k.run += Math.hypot(k.x - ox, k.y - oy);
    if (k.run >= SPACING) {
      k.run -= SPACING;
      if (k.hand > 0) stand(g, k);
      else k.run = 0;
    }
    // packs underfoot
    const rr = PICK * PICK;
    for (let s = 0; s < P_BASE; s++) {
      const sx = g.px[s];
      if (Number.isNaN(sx)) continue;
      const dx = sx - k.x;
      if (dx > PICK || dx < -PICK) continue;
      const dy = g.py[s] - k.y;
      if (dx * dx + dy * dy > rr) continue;
      g.px[s] = NaN;
      g.pl[s] = P_BACK_S * (0.7 + rnd(g) * 0.6);
      g.pCh.add(s);
      k.hand = Math.min(HAND_MAX, k.hand + PACK);
    }
  }
  for (const k of g.p) k.danger = false;
  waves(g);
  // a wave someone else started is in your line: warn (`danger` is set again by every hostile fall this step)
  for (const s of g.falling) {
    const o = g.p[g.dOwn[s]];
    if (o && g.dGen[s] === o.gen && g.dBy[s] !== o.id) o.danger = true;
  }
  // fallen dominoes are cleared away
  for (let s = 0; s < D_MAX; s++) {
    if (g.dOwn[s] < 0 || g.dState[s] !== 2) continue;
    g.dT[s] -= STEP;
    if (g.dT[s] > 0) continue;
    const pv = g.dPrev[s];
    const nx = g.dNext[s];
    if (pv >= 0) g.dNext[pv] = -1;
    if (nx >= 0) g.dPrev[nx] = -1;
    g.dOwn[s] = -1;
    g.dPrev[s] = g.dNext[s] = -1;
    g.free.push(s);
    logGone(g, s);
  }
  // picked packs come back, while the floor has room for them
  let total = -1;
  const bn = baseN(g);
  for (let s = 0; s < bn; s++) {
    if (!Number.isNaN(g.px[s])) continue;
    g.pl[s] -= STEP;
    if (g.pl[s] > 0) continue;
    if (total < 0) total = dominoesIn(g);
    if (total >= budgetOf(g)) {
      g.pl[s] = 1 + rnd(g) * 2;
      continue;
    }
    placePack(g, s);
    total += PACK;
  }
}

/** Every domino about: in hands, standing, and in packs. */
export function dominoesIn(g: Game) {
  let n = 0;
  for (const k of g.p) if (k.alive) n += k.hand + k.line;
  for (let s = 0; s < P_BASE; s++) if (!Number.isNaN(g.px[s])) n += PACK;
  return n;
}

/** A seat nobody holds in a party room without bots (on), or someone sitting down in it (off): an away player is off the
 *  arena; coming back launches them. */
export function setAway(g: Game, k: Runner, on: boolean) {
  if (!on) {
    if (k.away) launch(g, k);
    return;
  }
  if (k.away) return;
  k.away = true;
  k.alive = false;
  k.out = true;
  k.down = 0;
}

/** A knocked-over person waits for Play again; then they come back somewhere clear. */
export function respawn(g: Game, k: Runner) {
  if (k.alive) return;
  launch(g, k);
}

export function takeEvents(g: Game): Ev[] {
  const e = g.ev;
  g.ev = [];
  return e;
}

/** Pack slots changed since the last call, as [slot, x, y] (x = 1e9 for an empty slot). */
export function takePacks(g: Game): number[] {
  const out: number[] = [];
  g.pCh.forEach((k) => out.push(k, Number.isNaN(g.px[k]) ? 1e9 : Math.round(g.px[k]), Math.round(g.py[k])));
  g.pCh.clear();
  return out;
}

export function allPacks(g: Game): number[] {
  const out: number[] = [];
  for (let k = 0; k < P_BASE; k++) if (!Number.isNaN(g.px[k])) out.push(k, Math.round(g.px[k]), Math.round(g.py[k]));
  return out;
}

/** Domino changes since the last call (see the log codes above). */
export function takeDominoes(g: Game): number[] {
  const out = g.dLog;
  g.dLog = [];
  return out;
}

/** Every domino on the floor now, as the log would have built it: [slot, code, x, y] (standing or falling as placed + fallen). */
export function allDominoes(g: Game): number[] {
  const out: number[] = [];
  for (let s = 0; s < D_MAX; s++) {
    if (g.dOwn[s] < 0) continue;
    out.push(s, g.dOwn[s] << 2, Math.round(g.dx[s] * 10) / 10, Math.round(g.dy[s] * 10) / 10);
    if (g.dState[s] !== 0) out.push(s, (Math.max(0, g.dBy[s]) << 2) | 1, 0, 0);
  }
  return out;
}

/* ---------------- Hops ---------------- */

function nearestPack(g: Game, k: Runner, within: number) {
  let best = -1;
  let bd = within * within;
  for (let s = 0; s < P_BASE; s++) {
    const sx = g.px[s];
    if (Number.isNaN(sx)) continue;
    const dx = sx - k.x;
    const dy = g.py[s] - k.y;
    const ahead = Math.cos(Math.atan2(dy, dx) - k.ang);
    const d = (dx * dx + dy * dy) * (1.6 - ahead * 0.6);
    if (d < bd) {
      bd = d;
      best = s;
    }
  }
  return best;
}

/** Is any of `k`'s standing dominoes within reach of `o`'s line (so toppling now would cross into it)? */
function touches(g: Game, k: Runner, o: number) {
  rebuildGrid(g);
  let s = k.last;
  let n = 0;
  while (s >= 0 && n < 400) {
    n++;
    if (g.dState[s] === 0) {
      const cx = Math.floor((g.dx[s] + A + 200) / CELL);
      const cy = Math.floor((g.dy[s] + A + 200) / CELL);
      for (let i = cx - 1; i <= cx + 1; i++)
        for (let j = cy - 1; j <= cy + 1; j++) {
          const l = g.grid.get((i << 8) | j);
          if (!l) continue;
          for (const q of l) if (g.dOwn[q] === o && (g.dx[q] - g.dx[s]) ** 2 + (g.dy[q] - g.dy[s]) ** 2 <= CHAIN_R * CHAIN_R) return true;
        }
    }
    s = g.dPrev[s];
  }
  return false;
}

/** The standing domino of `o`'s line nearest a spot. */
function nearestOf(g: Game, o: Runner, x: number, y: number) {
  let s = o.last;
  let best = -1;
  let bd = 1e18;
  let n = 0;
  while (s >= 0 && n < 400) {
    n++;
    const d = (g.dx[s] - x) ** 2 + (g.dy[s] - y) ** 2;
    if (d < bd) {
      bd = d;
      best = s;
    }
    s = g.dPrev[s];
  }
  return best;
}

/** Decide where Hops runs and when he topples: save his line from a wave, cross a rival's long line and topple, topple a long
 *  line of his own, else fetch packs. */
function run(g: Game, k: Runner) {
  k.think -= STEP;
  if (k.think > 0) return;
  k.think = 0.14 + rnd(g) * 0.14;
  const noise = (rnd(g) - 0.5) * 0.5 * (1 - k.skill);
  // 1. a wave someone else started is running down my line: topple first (my own wave from my end is safe), and run on
  if (k.danger && rnd(g) < 0.35 + k.skill * 0.6) {
    k.toppleWant = true;
    return;
  }
  // 2. crossed into a rival's line that's worth it: topple now
  if (k.prey >= 0) {
    const o = g.p[k.prey];
    if (o.alive && o.line >= 8 && touches(g, k, o.id) && rnd(g) < 0.5 + k.skill * 0.5) {
      k.toppleWant = true;
      k.prey = -1;
      return;
    }
  }
  // 3. a long line of my own: bank it
  if (k.line >= k.want && rnd(g) < 0.5) {
    k.toppleWant = true;
    k.want = 20 + Math.floor(rnd(g) * 60);
    return;
  }
  // 4. a rival's long line near me: run across it (only once I have a line of my own to topple into it)
  if (k.line >= 6 && k.hand > 4) {
    const ok = (o: Runner) => o !== k && o.alive && o.shield <= 0 && o.age >= GRACE_S && o.line >= 12;
    let tgt: Runner | null = k.prey >= 0 && ok(g.p[k.prey]) ? g.p[k.prey] : null;
    if (!tgt && rnd(g) < k.agg) {
      let best = 520;
      for (const o of g.p) {
        if (!ok(o) || o.last < 0) continue;
        const d = Math.hypot(g.dx[o.last] - k.x, g.dy[o.last] - k.y) - o.line * 2;
        if (d < best) {
          best = d;
          tgt = o;
        }
      }
    }
    k.prey = tgt ? tgt.id : -1;
    if (tgt) {
      const s = nearestOf(g, tgt, k.x, k.y);
      if (s >= 0) {
        // aim through the line, a little past it
        const a = Math.atan2(g.dy[s] - k.y, g.dx[s] - k.x);
        k.aim = a + noise * 1.4;
        return;
      }
    }
  }
  // 5. packs, else wander
  const m = nearestPack(g, k, 700);
  if (m >= 0 && k.hand < HAND_MAX - 10) k.aim = Math.atan2(g.py[m] - k.y, g.px[m] - k.x) + noise;
  else {
    if (Math.hypot(k.wx - k.x, k.wy - k.y) < 120) [k.wx, k.wy] = randomSpot(g, arenaA(g) * 0.7);
    k.aim = Math.atan2(k.wy - k.y, k.wx - k.x) + noise;
  }
}
