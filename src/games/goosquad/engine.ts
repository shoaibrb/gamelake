/**
 * Goo Squad: the mat, the blobs and every rule. Plain TypeScript with no DOM, shared by the browser (solo rooms full of
 * Hops' blobs) and the tables Worker (online rooms, live.ts), so both judge the same way.
 *
 * The mat is N × N cells. A blob leaves a trail while it is off its squad's land; when it gets back, the trail and every
 * cell it closes off from the mat's edge become the squad's land (`claim`). Touching another squad's trail splats them,
 * crossing your own splats you. A splatted blob leaves a ghost for `GHOST_S`: its partner touching it revives it (at most
 * once every `REVIVE_CD_S`), an enemy touching it pops it. Partners whose trails touch claim both loops at once (a stitch).
 * Everything runs on a fixed step (`STEP`) and its own seeded random, so a room plays the same from the same inputs.
 *
 * Rounds (2 Dec 2026, Shoaib: "when space runs out you can't spawn on someone else's colour, so we end with one winning duo"):
 * once `END_FILL` of the mat is owned the round is in its endgame (`g.end`, it stays on): a splatted blob only comes back if its
 * partner revives its ghost, otherwise it is out (`elim`); before that, a squad with no free room for a new base is out too.
 * A squad that is all out leaves its land free. After `END_S` of endgame the biggest squad still in wins. When one squad is left it wins
 * (`win` event), and `WIN_S` later the mat is cleared and every squad starts again on its base (`round` event).
 */
export const N = 170;
export const CS = 20;
export const WW = N * CS;
export const SEATS = 16;
export const SQUADS = SEATS / 2;
export const SPEED = 112;
export const TURN = 5.2;
export const STEP = 1 / 60;
export const GHOST_S = 5;
export const NO_REVIVE_S = 1.6;
export const REVIVE_CD_S = 45;
export const SHIELD_S = 3;
/** Share of the mat owned that starts a round's endgame (no new bases from then on). */
export const END_FILL = 0.65;
/** Seconds the winning squad's moment lasts before the next round. */
export const WIN_S = 8;
/** The endgame lasts at most this long: then the biggest squad still in wins. */
export const END_S = 180;
/** Crossing your own line splats you, except its newest `SELF_GRACE` squares (a turn can brush the square it just left). At
 *  the tightest turn a blob circles through about four squares, so a knot closes on a square older than this and splats
 *  (it was 6, and tight knots got away with it: Shoaib, 23 Nov 2026). */
export const SELF_GRACE = 3;
/** Squad bases at the start, in cells. */
const BASES: [number, number][] = [
  [30, 30],
  [85, 24],
  [140, 30],
  [146, 85],
  [140, 140],
  [85, 146],
  [30, 140],
  [24, 85],
];

export type Ev =
  | { k: "kill"; v: number; by: number }
  | { k: "self"; v: number }
  | { k: "cap"; p: number; gain: number }
  | { k: "stitch"; a: number; b: number; gain: number }
  | { k: "rev"; v: number; by: number }
  | { k: "pop"; v: number; by: number }
  | { k: "spawn"; v: number }
  /** A squad is out of the round (its blob `v` couldn't come back). */
  | { k: "elim"; v: number }
  /** The endgame began: no new bases from here on. */
  | { k: "end" }
  /** Squad `v` won the round. */
  | { k: "win"; v: number }
  /** A new round: everyone back on their base. */
  | { k: "round" };

export type Blob = {
  id: number;
  team: number;
  /** Hops steers it (empty seats, leavers, every seat but yours offline). */
  bot: boolean;
  alive: boolean;
  /** Not on the mat at all (a solo room's joining moment). */
  out: boolean;
  /** Out of this round: its squad had no room left (see the header). */
  elim?: boolean;
  /** Not in the room at all: a party room started with "Fill seats" off keeps the seats nobody holds empty. */
  away?: boolean;
  x: number;
  y: number;
  ang: number;
  tgt: number;
  tr: number[];
  cell: number;
  ghost: number;
  gx: number;
  gy: number;
  norev: boolean;
  rcd: number;
  shield: number;
  kills: number;
  by: number;
  wp: [number, number][];
  mode: 0 | 1 | 2 | 3;
  think: number;
  agg: number;
};

export type Game = {
  owner: Int8Array;
  trail: Int8Array;
  p: Blob[];
  r: number;
  t: number;
  ev: Ev[];
  /** Cells whose owner changed since the last `takeChanges`, with the claim's anchor (the blob that took them, or -1). */
  ch: number[];
  chBy: number[];
  /** The round's endgame has begun (no new bases), and when (game time). */
  end?: boolean;
  endT?: number;
  /** The squad that won the round, and when (game time); -1 while it runs. */
  win?: number;
  winT?: number;
  /** The mat's scale (a party room with "Fill seats" off plays on a smaller square in the middle; 1 = the whole mat). */
  z?: number;
};

/** The part of the mat in play: cells lo..hi−1 on both axes, the same in world units, and how many cells that is. */
export function bounds(g: Pick<Game, "z">) {
  const lo = Math.round((N * (1 - (g.z ?? 1))) / 2);
  const hi = N - lo;
  return { lo, hi, b0: lo * CS, b1: hi * CS, area: (hi - lo) * (hi - lo) };
}
/** A squad's base, pulled towards the middle on a smaller mat. */
function baseOf(g: Game, t: number): [number, number] {
  const z = g.z ?? 1;
  return [Math.round(N / 2 + (BASES[t][0] - N / 2) * z), Math.round(N / 2 + (BASES[t][1] - N / 2) * z)];
}

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export const cellOf = (x: number, y: number) => clamp(Math.floor(y / CS), 0, N - 1) * N + clamp(Math.floor(x / CS), 0, N - 1);
export const mateOf = (g: Game, p: Blob) => g.p[p.id ^ 1];

/** mulberry32 on the game's own state. */
function rnd(g: Game) {
  g.r = (g.r + 0x6d2b79f5) | 0;
  let t = g.r;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

function setOwner(g: Game, k: number, t: number, by: number) {
  if (g.owner[k] === t) return;
  g.owner[k] = t;
  g.ch.push(k);
  g.chBy.push(by);
}

function disk(g: Game, cx: number, cy: number, r: number, t: number, by: number) {
  const { lo, hi } = bounds(g);
  for (let j = Math.floor(cy - r); j <= cy + r; j++)
    for (let i = Math.floor(cx - r); i <= cx + r; i++) {
      if (i < lo + 1 || j < lo + 1 || i >= hi - 1 || j >= hi - 1) continue;
      if ((i - cx) ** 2 + (j - cy) ** 2 > r * r) continue;
      const k = j * N + i;
      setOwner(g, k, t, by);
      const tr = g.trail[k];
      if (tr >= 0 && g.p[tr].team !== t) kill(g, g.p[tr], -1);
    }
}

export function newGame(seed: number, bots: boolean[], o?: { z?: number; away?: boolean[] }): Game {
  const g: Game = { owner: new Int8Array(N * N).fill(-1), trail: new Int8Array(N * N).fill(-1), p: [], r: seed | 0, t: 0, ev: [], ch: [], chBy: [], win: -1 };
  if (o?.z && o.z < 1) g.z = o.z;
  for (let t = 0; t < SQUADS; t++) {
    const [bx, by] = baseOf(g, t);
    if (!(o?.away?.[t * 2] && o.away[t * 2 + 1])) disk(g, bx, by, 4.2, t, -1);
    for (let m = 0; m < 2; m++) {
      const id = t * 2 + m;
      const a = rnd(g) * Math.PI * 2;
      const x = (bx + (m ? 1.6 : -1.6) + 0.5) * CS;
      const y = (by + 0.5) * CS;
      g.p.push({ id, team: t, bot: bots[id] ?? true, alive: true, out: false, x, y, ang: a, tgt: a, tr: [], cell: cellOf(x, y), ghost: 0, gx: 0, gy: 0, norev: false, rcd: 0, shield: SHIELD_S, kills: 0, by: -1, wp: [], mode: 0, think: rnd(g) * 0.2, agg: 0.3 + rnd(g) * 0.6 });
    }
  }
  for (const p of g.p) if (o?.away?.[p.id]) setAway(g, p, true);
  return g;
}

export function shares(g: Game): number[] {
  const c = new Array(SQUADS).fill(0);
  for (let k = 0; k < N * N; k++) if (g.owner[k] >= 0) c[g.owner[k]]++;
  const area = bounds(g).area;
  return c.map((v) => (v / area) * 100);
}

/**
 * A seat nobody holds in a party room with "Fill seats" off (on), or someone sitting down in it (off): an away blob is off
 * the mat altogether, and a squad with both away has no land. Coming back goes through `respawn` (or `takeOver`).
 */
export function setAway(g: Game, p: Blob, on: boolean) {
  if (!on) {
    if (p.away) {
      p.away = false;
      respawn(g, p);
    }
    return;
  }
  if (p.away) return;
  p.away = true;
  p.alive = false;
  p.out = true;
  p.ghost = 0;
  for (const k of p.tr) if (g.trail[k] === p.id) g.trail[k] = -1;
  p.tr = [];
  if (mateOf(g, p).away) for (let k = 0; k < N * N; k++) if (g.owner[k] === p.team) setOwner(g, k, -1, -1);
}

function count(g: Game, t: number) {
  let c = 0;
  for (let k = 0; k < N * N; k++) if (g.owner[k] === t) c++;
  return c;
}

function kill(g: Game, q: Blob, by: number): boolean {
  if (!q.alive || q.out) return false;
  if (by >= 0 && q.shield > 0) return false;
  q.alive = false;
  q.by = by;
  for (const k of q.tr) if (g.trail[k] === q.id) g.trail[k] = -1;
  q.tr = [];
  q.norev = q.rcd > 0;
  q.ghost = q.norev ? NO_REVIVE_S : GHOST_S;
  q.gx = q.x;
  q.gy = q.y;
  if (by >= 0) g.p[by].kills++;
  g.ev.push(by >= 0 ? { k: "kill", v: q.id, by } : { k: "self", v: q.id });
  return true;
}

const vis = new Uint8Array(N * N);
const Q = new Int32Array(N * N);

/** The trails of `ps` (one squad) become land, and so does everything they close off from the mat's edge. Returns the % gained. */
function claim(g: Game, t: number, ps: Blob[]): number {
  const before = count(g, t);
  const by = ps[0].id;
  for (const p of ps) {
    for (const k of p.tr) {
      setOwner(g, k, t, by);
      if (g.trail[k] === p.id) g.trail[k] = -1;
    }
    p.tr = [];
  }
  vis.fill(0);
  let h = 0;
  let e = 0;
  const push = (k: number) => {
    if (!vis[k] && g.owner[k] !== t) {
      vis[k] = 1;
      Q[e++] = k;
    }
  };
  for (let i = 0; i < N; i++) {
    push(i);
    push((N - 1) * N + i);
    push(i * N);
    push(i * N + N - 1);
  }
  while (h < e) {
    const k = Q[h++];
    const x = k % N;
    if (x > 0) push(k - 1);
    if (x < N - 1) push(k + 1);
    if (k >= N) push(k - N);
    if (k < N * (N - 1)) push(k + N);
  }
  for (let k = 0; k < N * N; k++)
    if (!vis[k] && g.owner[k] !== t) {
      setOwner(g, k, t, by);
      const tr = g.trail[k];
      if (tr >= 0 && g.p[tr].team !== t) kill(g, g.p[tr], by);
    }
  return ((count(g, t) - before) / bounds(g).area) * 100;
}

function enter(g: Game, p: Blob, k: number) {
  const tr = g.trail[k];
  if (tr >= 0) {
    if (tr === p.id) {
      if (p.tr.lastIndexOf(k) < p.tr.length - SELF_GRACE) {
        kill(g, p, -1);
        return;
      }
    } else {
      const q = g.p[tr];
      if (q.team !== p.team) kill(g, q, p.id);
      else if (p.tr.length && q.tr.length && q.alive) {
        const gain = claim(g, p.team, [p, q]);
        g.ev.push({ k: "stitch", a: p.id, b: q.id, gain });
        return;
      }
    }
  }
  if (g.owner[k] === p.team) {
    if (p.tr.length) {
      const gain = claim(g, p.team, [p]);
      g.ev.push({ k: "cap", p: p.id, gain });
    }
  } else if (g.trail[k] !== p.id) {
    g.trail[k] = p.id;
    p.tr.push(k);
  }
}

function nearestOwn(g: Game, p: Blob, maxr = 70): [number, number] | null {
  const cx = Math.floor(p.x / CS);
  const cy = Math.floor(p.y / CS);
  for (let r = 1; r < maxr; r++) {
    let best: [number, number] | null = null;
    let bd = 1e9;
    for (let j = cy - r; j <= cy + r; j++) {
      const edge = j === cy - r || j === cy + r;
      for (let i = cx - r; i <= cx + r; i += edge ? 1 : 2 * r) {
        if (i < 0 || j < 0 || i >= N || j >= N) continue;
        if (g.owner[j * N + i] !== p.team) continue;
        const d = (i - cx) ** 2 + (j - cy) ** 2;
        if (d < bd) {
          bd = d;
          best = [(i + 0.5) * CS, (j + 0.5) * CS];
        }
      }
    }
    if (best) return best;
  }
  return null;
}

function edgeDist(g: Game, p: Blob, a: number) {
  let d = 0;
  while (d < CS * 30) {
    if (g.owner[cellOf(p.x + Math.cos(a) * d, p.y + Math.sin(a) * d)] !== p.team) break;
    d += CS / 2;
  }
  return d;
}

/** Hops' blobs: go out in a rectangle and back, hurry home when someone gets near the trail, hunt trails and ghosts. */
function think(g: Game, p: Blob) {
  const home = g.owner[p.cell] === p.team;
  if (p.tr.length) {
    let danger = 1e9;
    for (const q of g.p) {
      if (!q.alive || q.out || q.team === p.team) continue;
      for (let i = 0; i < p.tr.length; i += 2) {
        const c = p.tr[i];
        const d = Math.hypot(((c % N) + 0.5) * CS - q.x, (Math.floor(c / N) + 0.5) * CS - q.y);
        if (d < danger) danger = d;
      }
    }
    const h = nearestOwn(g, p);
    const hd = h ? Math.hypot(h[0] - p.x, h[1] - p.y) : 0;
    if (p.mode !== 2 && (danger < hd * 0.95 + 60 || p.tr.length > 40 + p.agg * 50)) {
      p.mode = 2;
      p.wp = [];
    }
    if (p.mode === 2 && h) p.wp = [h];
  }
  if (p.mode !== 2) {
    for (const q of g.p) {
      if (q.team === p.team || !q.alive || !q.tr.length || q.shield > 0) continue;
      for (let i = 0; i < q.tr.length; i += 3) {
        const c = q.tr[i];
        const x = ((c % N) + 0.5) * CS;
        const y = (Math.floor(c / N) + 0.5) * CS;
        if (Math.hypot(x - p.x, y - p.y) < CS * (5 + p.agg * 5) && rnd(g) < p.agg) {
          p.mode = 3;
          p.wp = [[x, y]];
          break;
        }
      }
    }
    for (const q of g.p) {
      if (q.team === p.team || q.alive || q.out || q.ghost <= 0 || q.norev) continue;
      if (Math.hypot(q.gx - p.x, q.gy - p.y) < CS * 8 && rnd(g) < p.agg) {
        p.mode = 3;
        p.wp = [[q.gx, q.gy]];
      }
    }
  }
  if (home && !p.tr.length && (p.mode !== 1 || !p.wp.length)) {
    const a = (Math.round(rnd(g) * 4) * Math.PI) / 2 + (rnd(g) - 0.5) * 0.6;
    const L = (4 + rnd(g) * (6 + p.agg * 10)) * CS;
    const W = (3 + rnd(g) * (4 + p.agg * 6)) * CS;
    const s = rnd(g) < 0.5 ? 1 : -1;
    const e = edgeDist(g, p, a);
    const x1 = p.x + Math.cos(a) * (e + L);
    const y1 = p.y + Math.sin(a) * (e + L);
    const x2 = x1 + Math.cos(a + (s * Math.PI) / 2) * W;
    const y2 = y1 + Math.sin(a + (s * Math.PI) / 2) * W;
    const x3 = x2 - Math.cos(a) * (e + L + CS);
    const y3 = y2 - Math.sin(a) * (e + L + CS);
    p.wp = (
      [
        [x1, y1],
        [x2, y2],
        [x3, y3],
      ] as [number, number][]
    ).map((w) => {
      const { b0, b1 } = bounds(g);
      return [clamp(w[0], b0 + CS * 2, b1 - CS * 2), clamp(w[1], b0 + CS * 2, b1 - CS * 2)];
    });
    p.mode = 1;
  }
  if (p.mode === 1 && !p.wp.length) {
    const h = nearestOwn(g, p);
    if (h) {
      p.wp = [h];
      p.mode = 2;
    }
  }
  if (p.mode === 2 && !p.tr.length && home) p.mode = 0;
  if (p.mode === 3 && !p.wp.length) p.mode = p.tr.length ? 2 : 0;
  const m = mateOf(g, p);
  if (!m.alive && !m.out && m.ghost > 0 && !m.norev && !p.tr.length && Math.hypot(m.gx - p.x, m.gy - p.y) < CS * 14) {
    p.wp = [[m.gx, m.gy]];
    p.mode = 3;
  }
}

function steerBot(g: Game, p: Blob) {
  if (p.wp.length) {
    const w = p.wp[0];
    if (Math.hypot(w[0] - p.x, w[1] - p.y) < CS * 0.8) p.wp.shift();
    else p.tgt = Math.atan2(w[1] - p.y, w[0] - p.x);
  }
  const bad = (a: number) => {
    for (const d of [1, 1.8, 2.6]) {
      const k = cellOf(p.x + Math.cos(a) * CS * d, p.y + Math.sin(a) * CS * d);
      if (g.trail[k] === p.id && p.tr.lastIndexOf(k) < p.tr.length - SELF_GRACE) return true;
    }
    return false;
  };
  if (p.tr.length && bad(p.tgt)) {
    for (const o of [0.5, -0.5, 1, -1, 1.5, -1.5, 2.2, -2.2])
      if (!bad(p.tgt + o)) {
        p.tgt += o;
        break;
      }
  }
  const ax = p.x + Math.cos(p.ang) * CS * 1.5;
  const ay = p.y + Math.sin(p.ang) * CS * 1.5;
  const { b0, b1 } = bounds(g);
  if (ax < b0 + CS * 1.5 || ay < b0 + CS * 1.5 || ax > b1 - CS * 1.5 || ay > b1 - CS * 1.5) p.tgt = Math.atan2(WW / 2 - p.y, WW / 2 - p.x);
}

function freeSpot(g: Game, r: number): [number, number] | null {
  const { lo, hi } = bounds(g);
  for (let n = 0; n < 400; n++) {
    const cx = lo + 8 + Math.floor(rnd(g) * (hi - lo - 16));
    const cy = lo + 8 + Math.floor(rnd(g) * (hi - lo - 16));
    let ok = true;
    for (let j = cy - r - 2; j <= cy + r + 2 && ok; j++)
      for (let i = cx - r - 2; i <= cx + r + 2; i++)
        if (g.owner[j * N + i] >= 0 || g.trail[j * N + i] >= 0) {
          ok = false;
          break;
        }
    if (ok && g.p.every((q) => !q.alive || Math.hypot(q.x / CS - cx, q.y / CS - cy) > r + 10)) return [cx, cy];
  }
  // never on another squad's colour: no free room = no base
  return null;
}

/** Out of the round: off the mat until the next one. */
function eliminate(g: Game, p: Blob) {
  p.alive = false;
  p.out = true;
  p.elim = true;
  p.ghost = 0;
  for (const k of p.tr) if (g.trail[k] === p.id) g.trail[k] = -1;
  p.tr = [];
  g.ev.push({ k: "elim", v: p.id });
  // the whole squad is out: its land is free for the others
  if (mateOf(g, p).elim) for (let k = 0; k < N * N; k++) if (g.owner[k] === p.team) setOwner(g, k, -1, -1);
}

/** A new round: the mat cleared, every squad on its base, everyone back. */
function newRound(g: Game) {
  for (let k = 0; k < N * N; k++) {
    if (g.owner[k] >= 0) setOwner(g, k, -1, -1);
    g.trail[k] = -1;
  }
  g.end = false;
  g.win = -1;
  for (let t = 0; t < SQUADS; t++) {
    const [bx, by] = baseOf(g, t);
    if (!(g.p[t * 2].away && g.p[t * 2 + 1].away)) disk(g, bx, by, 4.2, t, -1);
    for (let m = 0; m < 2; m++) {
      const p = g.p[t * 2 + m];
      if (p.away) continue;
      p.x = (bx + (m ? 1.6 : -1.6) + 0.5) * CS;
      p.y = (by + 0.5) * CS;
      p.alive = true;
      p.out = false;
      p.elim = false;
      p.ghost = 0;
      p.tr = [];
      p.wp = [];
      p.mode = 0;
      p.kills = 0;
      p.cell = cellOf(p.x, p.y);
      p.shield = SHIELD_S;
    }
  }
  g.ev.push({ k: "round" });
}

/** Back on the mat: next to the partner on squad land, or on a new base when the squad has lost everyone. */
export function respawn(g: Game, p: Blob) {
  const m = mateOf(g, p);
  p.away = false;
  if (p.elim || (g.win ?? -1) >= 0) {
    // out of this round (or the round is won): wait for the next one
    p.alive = false;
    p.out = true;
    return;
  }
  if (g.end) {
    // the endgame: a splat is for good unless your partner revives your ghost in time
    eliminate(g, p);
    return;
  }
  if (count(g, p.team) > 0 && m.alive && !m.out) {
    const h = nearestOwn(g, m) ?? [m.x, m.y];
    p.x = h[0];
    p.y = h[1];
  } else {
    for (let k = 0; k < N * N; k++) if (g.owner[k] === p.team) setOwner(g, k, -1, -1);
    const spot = g.end ? null : (freeSpot(g, 4) ?? freeSpot(g, 2));
    if (!spot) {
      eliminate(g, p);
      if (!m.alive) eliminate(g, m);
      return;
    }
    const [cx, cy] = spot;
    disk(g, cx, cy, 3.6, p.team, p.id);
    p.x = (cx + 0.5) * CS;
    p.y = (cy + 0.5) * CS;
  }
  p.alive = true;
  p.out = false;
  p.ghost = 0;
  p.tr = [];
  p.mode = 0;
  p.wp = [];
  p.cell = cellOf(p.x, p.y);
  p.shield = SHIELD_S;
  g.ev.push({ k: "spawn", v: p.id });
}

/**
 * A person takes over a blob Hops was steering (they dropped into a running room, or came back): it keeps its squad and
 * land, loses any line it was drawing (a newcomer shouldn't start mid-loop) and gets the spawn shield. A blob that is down
 * comes back on its squad's land, or on a new base.
 */
export function takeOver(g: Game, p: Blob) {
  p.bot = false;
  p.kills = 0;
  p.mode = 0;
  p.wp = [];
  if (!p.alive || p.out) {
    respawn(g, p);
    return;
  }
  for (const k of p.tr) if (g.trail[k] === p.id) g.trail[k] = -1;
  p.tr = [];
  if (g.owner[p.cell] !== p.team) {
    const h = nearestOwn(g, p);
    if (!h) {
      respawn(g, p);
      return;
    }
    p.x = h[0];
    p.y = h[1];
    p.cell = cellOf(p.x, p.y);
  }
  p.shield = SHIELD_S;
  g.ev.push({ k: "spawn", v: p.id });
}

/**
 * One step. `aim[i]` is where a person wants blob i to head (radians), or null to keep going. `hold(i)` keeps a splatted
 * person's blob off the mat once its ghost is gone (the browser shows the splat card and respawns it on Play again);
 * everyone else (Hops) comes straight back.
 */
export function step(g: Game, aim: (number | null)[], hold?: (i: number) => boolean) {
  const dt = STEP;
  g.t += dt;
  if ((g.win ?? -1) >= 0 && g.t - (g.winT ?? 0) >= WIN_S) newRound(g);
  // once a second: has the endgame begun, and is only one squad left?
  if ((g.win ?? -1) < 0 && Math.floor(g.t) !== Math.floor(g.t - dt)) roundCheck(g);
  for (const p of g.p) {
    if (p.out) continue;
    if (!p.alive) {
      p.ghost -= dt;
      const m = mateOf(g, p);
      if (p.ghost > 0 && !p.norev) {
        if (m.alive && Math.hypot(m.x - p.gx, m.y - p.gy) < CS * 1.6) {
          p.alive = true;
          p.x = p.gx;
          p.y = p.gy;
          p.ghost = 0;
          p.tr = [];
          p.mode = 0;
          p.wp = [];
          disk(g, p.x / CS - 0.5, p.y / CS - 0.5, 1.6, p.team, p.id);
          p.cell = cellOf(p.x, p.y);
          p.shield = SHIELD_S;
          p.rcd = REVIVE_CD_S;
          g.ev.push({ k: "rev", v: p.id, by: m.id });
          continue;
        }
        for (const q of g.p) {
          if (!q.alive || q.out || q.team === p.team) continue;
          if (Math.hypot(q.x - p.gx, q.y - p.gy) < CS * 1.6) {
            p.ghost = 0;
            g.ev.push({ k: "pop", v: p.id, by: q.id });
            break;
          }
        }
      }
      if (p.ghost <= 0) {
        if (hold?.(p.id)) p.out = true;
        else respawn(g, p);
      }
      continue;
    }
    p.shield = Math.max(0, p.shield - dt);
    p.rcd = Math.max(0, p.rcd - dt);
    if (p.bot) {
      p.think -= dt;
      if (p.think <= 0) {
        think(g, p);
        p.think = 0.12 + rnd(g) * 0.1;
      }
      steerBot(g, p);
    } else {
      const a = aim[p.id];
      if (a !== null && a !== undefined && Number.isFinite(a)) p.tgt = a;
    }
    // shortest turn for any angles (the old `(d + 3π) % 2π` turned the wrong way once a heading had wound past a turn), kept −π..π
    const d0 = p.tgt - p.ang + Math.PI;
    const da = (((d0 % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) - Math.PI;
    p.ang += clamp(da, -TURN * dt, TURN * dt);
    if (p.ang > Math.PI) p.ang -= Math.PI * 2;
    else if (p.ang < -Math.PI) p.ang += Math.PI * 2;
    const sub = Math.ceil((SPEED * dt) / (CS * 0.4));
    const { b0, b1 } = bounds(g);
    for (let s = 0; s < sub && p.alive; s++) {
      p.x = clamp(p.x + (Math.cos(p.ang) * SPEED * dt) / sub, b0 + CS * 1.5, b1 - CS * 1.5);
      p.y = clamp(p.y + (Math.sin(p.ang) * SPEED * dt) / sub, b0 + CS * 1.5, b1 - CS * 1.5);
      const k = cellOf(p.x, p.y);
      if (k !== p.cell) {
        p.cell = k;
        enter(g, p, k);
      }
    }
  }
}

function roundCheck(g: Game) {
  const land = new Array(SQUADS).fill(0);
  let owned = 0;
  for (let k = 0; k < N * N; k++)
    if (g.owner[k] >= 0) {
      owned++;
      land[g.owner[k]]++;
    }
  if (!g.end && owned >= bounds(g).area * END_FILL) {
    g.end = true;
    g.endT = g.t;
    g.ev.push({ k: "end" });
  }
  if (!g.end) return;
  // a squad with nobody on the mat and no ghost left to revive is out (people waiting on the splat card included: coming
  // back would need a new base), and so is one whose land is all gone while both are down
  for (let t = 0; t < SQUADS; t++) {
    const a = g.p[t * 2], b = g.p[t * 2 + 1];
    if (a.away && b.away) continue;
    if (!a.alive && !b.alive && (land[t] === 0 || (a.ghost <= 0 && b.ghost <= 0)))
      for (const q of [a, b]) if (!q.elim && !q.away) eliminate(g, q);
  }
  const left = new Set<number>();
  for (const p of g.p) if (!p.elim && !p.away) left.add(p.team);
  if (left.size > 1 && g.t - (g.endT ?? g.t) >= END_S) {
    // time: the biggest squad still in wins
    let best = -1;
    for (const t of left) if (best < 0 || land[t] > land[best]) best = t;
    left.clear();
    left.add(best);
  }
  if (left.size <= 1) {
    g.win = left.size ? [...left][0] : -1;
    if (g.win < 0) return newRound(g);
    g.winT = g.t;
    g.ev.push({ k: "win", v: g.win });
  }
}

/** Owner changes since last time, as [cell, owner, by] triples. */
export function takeChanges(g: Game): number[] {
  const out: number[] = [];
  for (let i = 0; i < g.ch.length; i++) out.push(g.ch[i], g.owner[g.ch[i]], g.chBy[i]);
  g.ch = [];
  g.chBy = [];
  return out;
}

export function takeEvents(g: Game): Ev[] {
  const e = g.ev;
  g.ev = [];
  return e;
}
