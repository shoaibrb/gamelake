/**
 * Shadow Tag: the schoolyard, the sun, the shadows and every rule. Plain TypeScript with no DOM, shared by the browser (Hops'
 * yard when there's no table server) and the tables Worker (online rooms, live.ts), so both judge the same way.
 *
 * Sixteen players run round an asphalt yard, every one for themselves. The sun crosses the sky once a `DAY_S` (morning in the
 * east, noon, sunset in the west) and every player casts a shadow away from it (`sunAt`): long in the morning and at sunset,
 * short at noon, longer for a bigger player. Your shadow lying on a rival drains their glow into yours (`DRAIN` a second); a
 * rival whose WHOLE body sits in your shadow for `TAG_S` is tagged out and half their glow is yours (so only a bigger player
 * can tag a smaller one). Glow comes from sun motes lying about the yard; more glow makes you bigger (a longer shadow) but a
 * little slower. Tree shade (it moves with the sun too) is safe: nothing drains or tags you there. For `NIGHT_S` at the end of
 * every day the sun is down: no shadows, nobody can be tagged. Everything runs on a fixed step (`STEP`) and its own seeded
 * random, so a room plays the same from the same inputs.
 */
export const SEATS = 16;
/** The yard is a square from −A to A on both axes; past `A − EDGE` the fence turns you back. */
export const A = 1500;
export const EDGE = 140;
export const STEP = 1 / 60;
export const SPEED = 215;
/** Big players run a little slower (so a small one can get away). */
export const SLOW_MAX = 60;
export const TURN = 7;
/** Dash: this much faster for this long, then a wait. */
export const DASH_X = 1.85;
export const DASH_S = 0.32;
export const DASH_CD = 2.6;
/** One day: sunrise to sunset, then a short night. */
export const DAY_S = 114;
export const NIGHT_S = 6;
export const CYCLE_S = DAY_S + NIGHT_S;
/** Glow a second your shadow takes from a rival standing in it. */
export const DRAIN = 4;
/** A player whose middle stays in one bigger rival's shadow this long in all = tagged out. Stepping out doesn't start it
 *  again: the tag ring drains at HOLD_FADE of the speed it filled, so a chase that keeps catching them adds up. */
export const TAG_S = 1;
export const HOLD_FADE = 0.35;
/** A new player starts with this much glow, and can't be drained or tagged for a moment. */
export const START_G = 4;
export const SHIELD_S = 3;
/** Hops never goes after a player who arrived less than this long ago (a new player's first moments). */
export const GRACE_S = 75;
/** A tagged player fades this long before they're gone. */
export const FADE_S = 1.4;
/** Sun motes: always this many about, plus up to M_DROP from tagged players (they fade after DROP_S). A picked mote comes back
 *  somewhere sunny after M_BACK_S, while the yard holds less than BUDGET glow in all (players and motes): there is only so
 *  much sun to go round, so the biggest players grow by catching others. */
export const M_BASE = 1100;
export const M_DROP = 500;
export const M_MAX = M_BASE + M_DROP;
export const M_BACK_S = 4;
export const BUDGET = 4600;
export const DROP_S = 22;
/** How far past your edge you pick a mote up. */
export const PICK = 30;
/** Glow a mote is worth (dropped ones too). */
export const MOTE = 1;
/** Glow over LEAK_FROM slowly spills as motes behind you (LEAK of it a second): a huge player can't just sit on their glow,
 *  and leaves a trail for the small ones. */
export const LEAK_FROM = 60;
export const LEAK = 0.006;

/** The trees of the yard: x, y, canopy radius. Fixed, so every screen draws the same yard. */
export const TREES: readonly (readonly [number, number, number])[] = [
  [-980, -1010, 95], [-320, -1120, 80], [520, -980, 100], [1110, -620, 85], [-1150, -280, 90], [-480, -420, 75], [260, -330, 70],
  [930, 120, 95], [-860, 520, 100], [-150, 380, 80], [480, 720, 90], [1120, 1030, 85], [-420, 1130, 95], [-1180, 1150, 80],
];

export type Ev =
  /** Tagged out: who, by whom, where, how much glow went to the tagger, table time. */
  | { k: "tag"; v: number; by: number; x: number; y: number; n: number; t: number }
  | { k: "dash"; v: number }
  | { k: "spawn"; v: number };

export type Kid = {
  id: number;
  /** Not in the room: a seat nobody holds in a party room with "Fill seats" off. */
  away?: boolean;
  /** Hops plays it (empty seats, leavers, every seat but yours offline). */
  bot: boolean;
  alive: boolean;
  /** Not in the yard at all (tagged, waiting to come back). */
  out: boolean;
  x: number;
  y: number;
  ang: number;
  glow: number;
  shield: number;
  /** Seconds since tagged, or since gone. */
  down: number;
  age: number;
  peak: number;
  tags: number;
  /** Dash: seconds of it left, and seconds until the next one. */
  dash: number;
  cool: number;
  /** Whose shadow holds all of this player now (−1 none), and for how long. */
  under: number;
  held: number;
  /** Glow being drained a second right now (for the picture and the sound). */
  draining: number;
  look: number;
  // Hops' running
  think: number;
  aim: number;
  skill: number;
  agg: number;
  wx: number;
  wy: number;
  dashWant: boolean;
  /** Who Hops is hunting (−1 none). */
  prey: number;
  /** Spilled glow not yet dropped as a mote. */
  lk: number;
};

export type Game = {
  /** The arena's scale (a party room without bots plays on a smaller one; 1 = the whole arena). */
  z?: number;
  p: Kid[];
  /** Motes: x, y (x = NaN for an empty slot), life left (Infinity for the base ones). */
  mx: Float64Array;
  my: Float64Array;
  ml: Float64Array;
  r: number;
  t: number;
  ev: Ev[];
  /** Mote slots changed since the last `takeMotes`. */
  mCh: Set<number>;
};

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const wrap = (a: number) => ((((a + Math.PI) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) - Math.PI;
const round3 = (v: number) => Math.round(v * 1000) / 1000;

/** mulberry32 on the game's own state. */
export function rnd(g: Game) {
  g.r = (g.r + 0x6d2b79f5) | 0;
  let t = g.r;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

/* ---------------- the sun ---------------- */

export type Sun = {
  /** 0 = sunrise … 1 = sunset (clamped to 1 through the night). */
  p: number;
  night: boolean;
  /** Seconds of the night left (0 in the day), seconds to sunset (0 at night). */
  nightLeft: number;
  toSunset: number;
  /** Shadows point this way (radians): west in the morning, north at noon, east at sunset. */
  ang: number;
  dx: number;
  dy: number;
  /** Shadow length per unit of size (0 at night). */
  k: number;
};

export function sunAt(t: number): Sun {
  const c = ((t % CYCLE_S) + CYCLE_S) % CYCLE_S;
  const night = c >= DAY_S;
  const p = night ? 1 : c / DAY_S;
  const ang = Math.PI + p * Math.PI;
  const k = night ? 0 : 0.9 + 3.1 * Math.pow(1 - Math.sin(p * Math.PI), 1.5);
  return { p, night, nightLeft: night ? CYCLE_S - c : 0, toSunset: night ? 0 : DAY_S - c, ang, dx: Math.cos(ang), dy: Math.sin(ang), k };
}

/** A player's radius for their glow. */
export const radiusOf = (glow: number) => 16 + Math.min(34, Math.sqrt(Math.max(0, glow)) * 2.2);
/** A player's shadow: how long it reaches from their centre, and its half-width (a little wider than the body: a low sun
 *  spreads it). */
export const shadowLen = (r: number, k: number) => r * k * (1 + r / 60);
export const shadowW = (r: number) => r * 1.2;
export const speedOf = (glow: number) => SPEED - Math.min(SLOW_MAX, Math.sqrt(Math.max(0, glow)) * 3.2);

/** Distance from (px, py) to the segment from (ax, ay) along (dx, dy) for length L. */
export function segDist(px: number, py: number, ax: number, ay: number, dx: number, dy: number, L: number) {
  const ox = px - ax;
  const oy = py - ay;
  const u = clamp(ox * dx + oy * dy, 0, L);
  return Math.hypot(ox - dx * u, oy - dy * u);
}

/** Is a spot in a tree's shade right now (safe)? Shade sits under the canopy, pushed a little the way shadows fall. */
export function inShade(x: number, y: number, s: Sun) {
  if (s.night) return false;
  for (const [tx, ty, tr] of TREES) {
    const off = tr * Math.min(1.2, s.k * 0.3);
    if (Math.hypot(x - (tx + s.dx * off), y - (ty + s.dy * off)) < tr * 1.08) return true;
  }
  return false;
}

/* ---------------- the yard ---------------- */

/** Half the side of the arena in play. */
export const arenaA = (g: Pick<Game, "z">) => A * (g.z ?? 1);
/** How many of the base pick-ups lie about (fewer on a smaller arena, so it's as full as the big one), and how much the arena
 *  holds in all. */
const baseN = (g: Game) => Math.round(M_BASE * (g.z ?? 1) ** 2);
const budgetOf = (g: Game) => BUDGET * (g.z ?? 1) ** 2;

function randomSpot(g: Game, inner: number): [number, number] {
  return [(rnd(g) * 2 - 1) * inner, (rnd(g) * 2 - 1) * inner];
}

function placeMote(g: Game, k: number) {
  if (k >= baseN(g)) return;
  const s = sunAt(g.t);
  let x = 0;
  let y = 0;
  // motes lie in the sun
  for (let i = 0; i < 6; i++) {
    [x, y] = randomSpot(g, arenaA(g) - EDGE - 30);
    if (!inShade(x, y, s)) break;
  }
  g.mx[k] = x;
  g.my[k] = y;
  g.ml[k] = Infinity;
  g.mCh.add(k);
}

function dropMote(g: Game, x: number, y: number) {
  for (let k = M_BASE; k < M_MAX; k++)
    if (Number.isNaN(g.mx[k])) {
      g.mx[k] = clamp(x, -arenaA(g) + 20, arenaA(g) - 20);
      g.my[k] = clamp(y, -arenaA(g) + 20, arenaA(g) - 20);
      g.ml[k] = DROP_S;
      g.mCh.add(k);
      return;
    }
}

export function newGame(seed: number, bots: boolean[], o?: { z?: number; away?: boolean[] }): Game {
  const g: Game = {
    p: [],
    mx: new Float64Array(M_MAX).fill(NaN),
    my: new Float64Array(M_MAX).fill(NaN),
    ml: new Float64Array(M_MAX).fill(0),
    r: seed | 0,
    // a room starts in the morning, part way through
    t: 0,
    ev: [],
    mCh: new Set(),
  };
  g.t = 8 + rnd(g) * 30;
  if (o?.z && o.z < 1) g.z = o.z;
  for (let k = 0; k < M_BASE; k++) placeMote(g, k);
  for (let id = 0; id < SEATS; id++) {
    const k: Kid = {
      id, bot: bots[id] ?? true, alive: false, out: true, x: 0, y: 0, ang: 0, glow: START_G, shield: 0, down: 0, age: 99, peak: START_G,
      tags: 0, dash: 0, cool: 0, under: -1, held: 0, draining: 0, look: Math.floor(rnd(g) * 8), think: rnd(g) * 0.2, aim: 0,
      // three of Hops' players are sharp hunters; the rest are anything from careless to careful
      skill: id % 5 === 4 ? 0.85 + rnd(g) * 0.1 : 0.4 + rnd(g) * 0.45, agg: id % 5 === 4 ? 0.6 : 0.1 + rnd(g) * 0.3, wx: 0, wy: 0, dashWant: false, prey: -1, lk: 0,
    };
    g.p.push(k);
    if (o?.away?.[id]) {
      k.away = true;
      continue;
    }
    launch(g, k);
    // a room starts with players of different sizes, so it looks lived-in from the first second
    k.glow = START_G + Math.floor(rnd(g) * rnd(g) * 90);
    k.peak = k.glow;
    k.shield = 0;
  }
  return g;
}

/** Put a player in the yard: somewhere clear, a little glow, a moment of shield. */
export function launch(g: Game, k: Kid) {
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
  k.glow = START_G;
  k.peak = START_G;
  k.tags = 0;
  k.down = 0;
  k.age = 0;
  k.shield = SHIELD_S;
  k.dash = 0;
  k.cool = 0;
  k.under = -1;
  k.held = 0;
  k.draining = 0;
  k.wx = k.x;
  k.wy = k.y;
  k.think = 0;
  k.dashWant = false;
  k.prey = -1;
  g.ev.push({ k: "spawn", v: k.id });
}

/** A person takes over Hops' player (or their own comes back): the glow stays, a moment of shield. */
export function takeOver(k: Kid) {
  k.bot = false;
  k.dashWant = false;
  if (k.alive) k.shield = Math.max(k.shield, SHIELD_S);
}

/** Dash, if it's ready. */
export function dash(g: Game, k: Kid) {
  if (!k.alive || k.cool > 0) return;
  k.dash = DASH_S;
  k.cool = DASH_CD;
  g.ev.push({ k: "dash", v: k.id });
}

/** Who shades whom this step: drains and tag timers. */
function shadows(g: Game) {
  const s = sunAt(g.t);
  for (const k of g.p) k.draining = 0;
  if (s.night) {
    for (const k of g.p) {
      k.under = -1;
      k.held = 0;
    }
    return;
  }
  const n = g.p.length;
  const L = new Float64Array(n);
  const R = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const c = g.p[i];
    R[i] = radiusOf(c.glow);
    L[i] = shadowLen(R[i], s.k);
  }
  for (const v of g.p) {
    if (!v.alive) continue;
    const rv = R[v.id];
    const safe = v.shield > 0 || inShade(v.x, v.y, s);
    let whole = -1;
    let wholeBy = 1e9;
    if (!safe)
      for (const c of g.p) {
        if (c === v || !c.alive) continue;
        const reach = L[c.id] + R[c.id] + rv;
        if (Math.abs(c.x - v.x) > reach || Math.abs(c.y - v.y) > reach) continue;
        const d = segDist(v.x, v.y, c.x, c.y, s.dx, s.dy, L[c.id]);
        const sr = shadowW(R[c.id]);
        if (d > sr) continue;
        // the shadow lies on them: some of their glow flows to the one casting it
        const take = Math.min(v.glow, DRAIN * STEP);
        v.glow -= take;
        c.glow += take;
        c.peak = Math.max(c.peak, c.glow);
        v.draining += DRAIN;
        // their middle in it, and the shadow is wide enough to hold all of them (only a bigger player's can)
        if (sr >= rv && d < wholeBy) {
          wholeBy = d;
          whole = c.id;
        }
      }
    if (whole >= 0) {
      // the ring keeps what it had: half of it when someone else's shadow takes over
      if (whole !== v.under) v.held = v.under >= 0 ? v.held * 0.5 : 0;
      v.under = whole;
      v.held += STEP;
    } else if (v.under >= 0) {
      v.held -= STEP * HOLD_FADE;
      if (v.held <= 0) {
        v.held = 0;
        v.under = -1;
      }
    }
    if (v.held >= TAG_S) tagOut(g, v, g.p[v.under]);
  }
}

/** Tagged: half the glow to the tagger, the rest falls as motes where they stood. */
function tagOut(g: Game, v: Kid, by: Kid) {
  const half = Math.floor(v.glow / 2);
  by.glow += half;
  by.peak = Math.max(by.peak, by.glow);
  by.tags++;
  const left = Math.floor(v.glow - half);
  for (let i = 0; i < left; i++) {
    const a = rnd(g) * Math.PI * 2;
    const d = 20 + rnd(g) * 80;
    dropMote(g, v.x + Math.cos(a) * d, v.y + Math.sin(a) * d);
  }
  g.ev.push({ k: "tag", v: v.id, by: by.id, x: Math.round(v.x), y: Math.round(v.y), n: half, t: round3(g.t) });
  v.alive = false;
  v.glow = 0;
  v.down = 0;
  v.under = -1;
  v.held = 0;
  v.dash = 0;
}

/** The fence turns you back: near it, where you want to head bends toward the middle of the yard (the page does the same for
 *  your own runner, so its guess matches the table's). */
export function fenceAim(x: number, y: number, want: number | null, lim = A): number | null {
  const out = Math.max(Math.abs(x), Math.abs(y)) - (lim - EDGE);
  if (out <= 0) return want;
  const home = Math.atan2(-y, -x);
  const f = clamp(out / EDGE, 0, 1);
  return want === null ? home : want + wrap(home - want) * f;
}

/** One step. `aims[i]`: where seat i wants to head (null = straight on); `dashes[i]`: seat i pressed Dash since the last step. */
export function step(g: Game, aims: (number | null)[], dashes: boolean[], steered: (i: number) => boolean) {
  g.t += STEP;
  for (const k of g.p) {
    if (!k.alive) {
      if (!k.out) {
        k.down += STEP;
        if (k.down >= FADE_S) {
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
    if (k.dash > 0) k.dash = Math.max(0, k.dash - STEP);
    if (k.cool > 0) k.cool = Math.max(0, k.cool - STEP);
    k.age += STEP;
    let want: number | null;
    if (steered(k.id)) {
      want = aims[k.id];
      if (dashes[k.id]) dash(g, k);
    } else {
      run(g, k);
      want = k.aim;
      if (k.dashWant) {
        k.dashWant = false;
        dash(g, k);
      }
    }
    want = fenceAim(k.x, k.y, want, arenaA(g));
    if (want !== null) k.ang += clamp(wrap(want - k.ang), -TURN * STEP, TURN * STEP);
    k.ang = wrap(k.ang);
    const sp = speedOf(k.glow) * (k.dash > 0 ? DASH_X : 1);
    k.x = clamp(k.x + Math.cos(k.ang) * sp * STEP, -arenaA(g), arenaA(g));
    k.y = clamp(k.y + Math.sin(k.ang) * sp * STEP, -arenaA(g), arenaA(g));
    // a big glow spills behind you
    if (k.glow > LEAK_FROM) {
      const lose = (k.glow - LEAK_FROM * 0.5) * LEAK * STEP;
      k.glow -= lose;
      k.lk += lose;
      if (k.lk >= MOTE) {
        k.lk -= MOTE;
        const r = radiusOf(k.glow) + 18 + rnd(g) * 20;
        const a = k.ang + Math.PI + (rnd(g) - 0.5) * 1.4;
        dropMote(g, k.x + Math.cos(a) * r, k.y + Math.sin(a) * r);
      }
    }
    // motes underfoot (not your own spill straight away: it lands behind you, out of reach)
    const rr = radiusOf(k.glow) + PICK;
    for (let s = 0; s < M_MAX; s++) {
      const sx = g.mx[s];
      if (Number.isNaN(sx)) continue;
      const dx = sx - k.x;
      if (dx > rr || dx < -rr) continue;
      const dy = g.my[s] - k.y;
      if (dx * dx + dy * dy > rr * rr) continue;
      g.mx[s] = NaN;
      if (s < M_BASE) g.ml[s] = M_BACK_S * (0.7 + rnd(g) * 0.6);
      g.mCh.add(s);
      k.glow += MOTE;
      k.peak = Math.max(k.peak, k.glow);
    }
  }
  shadows(g);
  // picked base motes come back somewhere sunny, while the yard has room for them
  let total = -1;
  const bn = baseN(g);
  for (let s = 0; s < bn; s++) {
    if (!Number.isNaN(g.mx[s])) continue;
    g.ml[s] -= STEP;
    if (g.ml[s] > 0) continue;
    if (total < 0) total = glowIn(g);
    if (total >= budgetOf(g)) {
      g.ml[s] = 1 + rnd(g) * 2;
      continue;
    }
    placeMote(g, s);
    total += MOTE;
  }
  // dropped motes fade
  for (let s = M_BASE; s < M_MAX; s++) {
    if (Number.isNaN(g.mx[s])) continue;
    g.ml[s] -= STEP;
    if (g.ml[s] <= 0) {
      g.mx[s] = NaN;
      g.mCh.add(s);
    }
  }
}

/** All the glow in the yard: players and motes. */
export function glowIn(g: Game) {
  let n = 0;
  for (const k of g.p) if (k.alive) n += k.glow;
  for (let s = 0; s < M_MAX; s++) if (!Number.isNaN(g.mx[s])) n += MOTE;
  return n;
}

/** A seat nobody holds in a party room without bots (on), or someone sitting down in it (off): an away player is off the
 *  arena; coming back launches them. */
export function setAway(g: Game, k: Kid, on: boolean) {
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

/** A tagged person waits for Play again; then they come back somewhere clear. */
export function respawn(g: Game, k: Kid) {
  if (k.alive) return;
  launch(g, k);
}

export function takeEvents(g: Game): Ev[] {
  const e = g.ev;
  g.ev = [];
  return e;
}

/** Mote slots changed since the last call, as [slot, x, y] (x = 1e9 for an empty slot). */
export function takeMotes(g: Game): number[] {
  const out: number[] = [];
  g.mCh.forEach((k) => out.push(k, Number.isNaN(g.mx[k]) ? 1e9 : Math.round(g.mx[k]), Math.round(g.my[k])));
  g.mCh.clear();
  return out;
}

/** Every mote as it is now, [slot, x, y] for the full slots. */
export function allMotes(g: Game): number[] {
  const out: number[] = [];
  for (let k = 0; k < M_MAX; k++) if (!Number.isNaN(g.mx[k])) out.push(k, Math.round(g.mx[k]), Math.round(g.my[k]));
  return out;
}

/* ---------------- Hops ---------------- */

function nearestMote(g: Game, k: Kid, within: number) {
  let best = -1;
  let bd = within * within;
  for (let s = 0; s < M_MAX; s++) {
    const sx = g.mx[s];
    if (Number.isNaN(sx)) continue;
    const dx = sx - k.x;
    const dy = g.my[s] - k.y;
    const ahead = Math.cos(Math.atan2(dy, dx) - k.ang);
    const d = (dx * dx + dy * dy) * (1.6 - ahead * 0.6) * (s >= M_BASE ? 0.6 : 1);
    if (d < bd) {
      bd = d;
      best = s;
    }
  }
  return best;
}

/** The nearest spot of tree shade (its centre now), or null. */
function nearestShade(x: number, y: number, s: { dx: number; dy: number; k: number }, within: number): [number, number] | null {
  let best: [number, number] | null = null;
  let bd = within;
  for (const [tx, ty, tr] of TREES) {
    const off = tr * Math.min(1.2, s.k * 0.3);
    const cx = tx + s.dx * off;
    const cy = ty + s.dy * off;
    const d = Math.hypot(cx - x, cy - y);
    if (d < bd) {
      bd = d;
      best = [cx, cy];
    }
  }
  return best;
}

/** Decide where Hops runs: out of a bigger player's shadow (into tree shade if near), onto a smaller one with his own shadow,
 *  else to the motes. */
function run(g: Game, k: Kid) {
  k.think -= STEP;
  if (k.think > 0) return;
  k.think = 0.14 + rnd(g) * 0.14;
  const s = sunAt(g.t);
  const noise = (rnd(g) - 0.5) * 0.5 * (1 - k.skill);
  const rk = radiusOf(k.glow);
  // 1. danger: a bigger player whose shadow is on me or about to be
  if (!s.night && k.shield <= 0) {
    let threat: Kid | null = null;
    let td = 1e9;
    for (const o of g.p) {
      if (o === k || !o.alive) continue;
      const ro = radiusOf(o.glow);
      if (ro < rk * 1.02) continue;
      const L = shadowLen(ro, s.k);
      if (Math.abs(o.x - k.x) > L + ro + 260 || Math.abs(o.y - k.y) > L + ro + 260) continue;
      const d = segDist(k.x, k.y, o.x, o.y, s.dx, s.dy, L) - ro;
      if (d < 150 && d < td) {
        td = d;
        threat = o;
      }
    }
    // a player with almost nothing left takes more risks (or they'd huddle under a tree for ever)
    if (threat && rnd(g) < (0.45 + k.skill * 0.5) * (k.glow < 15 && k.age > 20 ? 0.35 : 1)) {
      if (inShade(k.x, k.y, s)) {
        // safe: stay put-ish, circling under the tree
        k.aim = k.ang + 1.4;
        return;
      }
      const shade = nearestShade(k.x, k.y, s, 330);
      if (shade) k.aim = Math.atan2(shade[1] - k.y, shade[0] - k.x);
      else {
        // step sideways out of the shadow's line, away from the one casting it
        const ox = k.x - threat.x;
        const oy = k.y - threat.y;
        const side = ox * -s.dy + oy * s.dx >= 0 ? 1 : -1;
        const ol = Math.hypot(ox, oy) || 1;
        k.aim = Math.atan2(s.dx * side * 0.7 + (oy / ol) * 0.3, -s.dy * side * 0.7 + (ox / ol) * 0.3) + noise;
      }
      if (td < 30 && rnd(g) < k.skill) k.dashWant = true;
      return;
    }
  }
  // 2. a smaller player to lay my shadow over (he keeps after one for a while once he picks it)
  if (!s.night) {
    const L = shadowLen(rk, s.k);
    const ok = (o: Kid) => o !== k && o.alive && o.shield <= 0 && o.age >= GRACE_S && radiusOf(o.glow) <= rk * 0.92 && !inShade(o.x, o.y, s);
    let tgt: Kid | null = k.prey >= 0 && ok(g.p[k.prey]) && Math.hypot(g.p[k.prey].x - k.x, g.p[k.prey].y - k.y) < 900 ? g.p[k.prey] : null;
    if (!tgt && rnd(g) < k.agg) {
      let best = 620;
      for (const o of g.p) {
        if (!ok(o)) continue;
        const d = Math.hypot(o.x - k.x, o.y - k.y) - o.glow * 0.5;
        if (d < best) {
          best = d;
          tgt = o;
        }
      }
    }
    k.prey = tgt ? tgt.id : -1;
    if (tgt) {
      // stand so the shadow's middle falls on them, a little ahead of where they're running
      const lead = 0.25 * k.skill;
      const tx = tgt.x + Math.cos(tgt.ang) * speedOf(tgt.glow) * lead;
      const ty = tgt.y + Math.sin(tgt.ang) * speedOf(tgt.glow) * lead;
      const gx = tx - s.dx * L * 0.5;
      const gy = ty - s.dy * L * 0.5;
      k.aim = Math.atan2(gy - k.y, gx - k.x) + noise * 1.4;
      const gd = Math.hypot(gx - k.x, gy - k.y);
      if (gd < 160 && gd > 40 && rnd(g) < k.skill * 0.6) k.dashWant = true;
      return;
    }
  }
  // 3. motes, else wander
  const m = nearestMote(g, k, 700);
  if (m >= 0) k.aim = Math.atan2(g.my[m] - k.y, g.mx[m] - k.x) + noise;
  else {
    if (Math.hypot(k.wx - k.x, k.wy - k.y) < 120) [k.wx, k.wy] = randomSpot(g, arenaA(g) * 0.7);
    k.aim = Math.atan2(k.wy - k.y, k.wx - k.x) + noise;
  }
}
