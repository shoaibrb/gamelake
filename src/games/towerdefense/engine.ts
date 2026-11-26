/**
 * Tower Defense: skeletons march along roads on a hex island toward the castle; towers on the hexes beside the road stop them.
 * Pure and deterministic (fixed step, seeded random), shared by the page, the bot sims and the online table.
 *
 * Hexes are pointy-top in "odd-r" offset coordinates (odd rows sit half a hex to the right). In engine units the distance
 * between two neighbouring hex centres is 1; the 3D scene multiplies by 2 (the KayKit tiles are 2 wide).
 */
import { MAPS, type MapDef } from "./maps";

export const STEP = 1 / 30;
export type Diff = "easy" | "medium" | "hard";
export type TowerKind = "archer" | "catapult" | "mage" | "knights";
export type EnemyKind = "minion" | "warrior" | "rogue" | "mage" | "boss";

// ---- hexes ---------------------------------------------------------------------------------------
export const SQ3 = Math.sqrt(3);
/** Direction d from a hex (pointy-top, odd-r): 0 E, 1 NE, 2 NW, 3 W, 4 SW, 5 SE. */
export function step(col: number, row: number, d: number): [number, number] {
  const odd = row & 1;
  switch (d) {
    case 0: return [col + 1, row];
    case 3: return [col - 1, row];
    case 1: return [col + odd, row - 1];
    case 2: return [col - 1 + odd, row - 1];
    case 4: return [col - 1 + odd, row + 1];
    default: return [col + odd, row + 1];
  }
}
/** Centre of a hex in engine units (neighbours 1 apart; +y is down the map). */
export const centre = (col: number, row: number): [number, number] => [col + (row & 1) / 2, (row * SQ3) / 2];
export const cellKey = (col: number, row: number) => row * 64 + col;

// ---- maps → roads --------------------------------------------------------------------------------
export type Lane = { cells: [number, number][]; pts: [number, number][]; len: number; acc: number[] };
export type Built = { def: MapDef; lanes: Lane[]; road: Set<number>; build: Set<number>; hill: Set<number> };

/** Terrain a tower may stand on. */
/** Worlds of four maps each, every one with its own small rule: Frost Pass's icy roads speed skeletons up, the Autumn Highlands'
 *  high ground lets towers on hills reach further. Fixed per map, the same for everyone (and on the table). */
export type Biome = "meadow" | "frost" | "high";
export const biomeOf = (map: number): Biome => (map < 4 ? "meadow" : map < 8 ? "frost" : "high");
export const ICE_SPEED = 1.08;
/** …and the pass's stores: more gold to start with. */
export const FROST_GOLD = 1.2;
export const hillReach = (map: number) => (biomeOf(map) === "high" ? 1.4 : 1.2);

const BUILDABLE = new Set([".", "h", ","]);

export function buildMap(def: MapDef): Built {
  const road = new Set<number>();
  const lanes: Lane[] = def.paths.map((p) => {
    let [c, r] = p.gate;
    const cells: [number, number][] = [[c, r]];
    for (const ch of p.moves) {
      [c, r] = step(c, r, Number(ch));
      cells.push([c, r]);
    }
    for (const [a, b] of cells) road.add(cellKey(a, b));
    // walk in from off the map edge, and end at the castle's door
    const pts: [number, number][] = cells.map(([a, b]) => centre(a, b));
    const [x0, y0] = pts[0];
    const [x1, y1] = pts[1];
    pts.unshift([x0 - (x1 - x0) * 1.2, y0 - (y1 - y0) * 1.2]);
    const [cx, cy] = centre(...def.castle);
    const [lx, ly] = pts[pts.length - 1];
    pts.push([lx + (cx - lx) * 0.55, ly + (cy - ly) * 0.55]);
    const acc = [0];
    for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    return { cells, pts, len: acc[acc.length - 1], acc };
  });
  const build = new Set<number>();
  const hill = new Set<number>();
  def.grid.forEach((line, r) =>
    [...line].forEach((ch, c) => {
      const k = cellKey(c, r);
      if (road.has(k)) return;
      if (c === def.castle[0] && r === def.castle[1]) return;
      if (BUILDABLE.has(ch)) build.add(k);
      if (ch === "h") hill.add(k);
    }),
  );
  return { def, lanes, road, build, hill };
}

/** A point `d` along a lane, and the direction it faces. */
export function along(l: Lane, d: number): [number, number, number] {
  const a = l.acc;
  let i = 1;
  if (d <= 0) i = 1;
  else if (d >= l.len) i = a.length - 1;
  else {
    let lo = 1, hi = a.length - 1;
    while (lo < hi) {
      const m = (lo + hi) >> 1;
      if (a[m] < d) lo = m + 1;
      else hi = m;
    }
    i = lo;
  }
  const [x0, y0] = l.pts[i - 1];
  const [x1, y1] = l.pts[i];
  const seg = a[i] - a[i - 1] || 1;
  const f = Math.min(1, Math.max(0, (d - a[i - 1]) / seg));
  return [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, Math.atan2(x1 - x0, y1 - y0)];
}

// ---- rules -----------------------------------------------------------------------------------------
type Lvl = { cost: number; dmg: number; rate: number; range: number; splash?: number; men?: number; manHp?: number };
export const TOWERS: Record<TowerKind, Lvl[]> = {
  archer: [
    { cost: 70, dmg: 15, rate: 1.3, range: 2.6 },
    { cost: 60, dmg: 24, rate: 1.5, range: 2.9 },
    { cost: 100, dmg: 38, rate: 1.8, range: 3.2 },
  ],
  catapult: [
    { cost: 110, dmg: 34, rate: 0.42, range: 3.0, splash: 0.85 },
    { cost: 90, dmg: 56, rate: 0.46, range: 3.3, splash: 0.95 },
    { cost: 140, dmg: 90, rate: 0.5, range: 3.6, splash: 1.1 },
  ],
  mage: [
    { cost: 100, dmg: 28, rate: 0.8, range: 2.5 },
    { cost: 80, dmg: 46, rate: 0.85, range: 2.75 },
    { cost: 130, dmg: 74, rate: 0.95, range: 3.0 },
  ],
  knights: [
    { cost: 90, dmg: 9, rate: 1, range: 1.7, men: 2, manHp: 90 },
    { cost: 70, dmg: 14, rate: 1, range: 1.8, men: 3, manHp: 130 },
    { cost: 110, dmg: 21, rate: 1, range: 1.9, men: 3, manHp: 200 },
  ],
};
export const TOWER_KINDS: TowerKind[] = ["archer", "catapult", "mage", "knights"];
/** What a tower has cost so far, and what selling it gives back (70%). */
export const spent = (k: TowerKind, lvl: number) => TOWERS[k].slice(0, lvl + 1).reduce((s, l) => s + l.cost, 0);
export const refund = (k: TowerKind, lvl: number) => Math.floor(spent(k, lvl) * 0.7);

type EStat = { hp: number; speed: number; gold: number; lives: number; armor: number; size: number };
/** armor = share of physical damage (arrows, stones, knights) it shrugs off. Magic ignores armor. */
export const ENEMIES: Record<EnemyKind, EStat> = {
  minion: { hp: 60, speed: 1.0, gold: 5, lives: 1, armor: 0, size: 1 },
  warrior: { hp: 170, speed: 0.72, gold: 11, lives: 1, armor: 0.45, size: 1.1 },
  rogue: { hp: 48, speed: 1.75, gold: 7, lives: 1, armor: 0, size: 0.95 },
  mage: { hp: 130, speed: 0.8, gold: 18, lives: 1, armor: 0.1, size: 1.05 },
  boss: { hp: 1800, speed: 0.48, gold: 120, lives: 5, armor: 0.35, size: 1.7 },
};
const DIFF = {
  easy: { hp: 0.8, gold: 1.25, lives: 20 },
  medium: { hp: 1, gold: 1, lives: 20 },
  hard: { hp: 1.12, gold: 0.95, lives: 10 },
} as const;
/** Seconds before the next wave walks in on its own; sending it early pays a gold bonus per second saved. */
export const WAVE_GAP = 22;
/** Necromancers raise one fallen skeleton within this reach every RAISE_S seconds. */
const RAISE_S = 6;
const RAISE_REACH = 1.8;

// ---- waves ----------------------------------------------------------------------------------------
export type Group = { kind: EnemyKind; n: number; gap: number; at: number; lane: number };
/** One wave's groups (w is 1-based). `last` = the map's final wave, where its boss walks in. */
function waveGroups(def: MapDef, w: number, last: boolean): Group[] {
  const g: Group[] = [];
  const lanes = def.paths.length;
  const flavour = def.flavour ?? {};
  const lane = (i: number) => (lanes > 1 ? (w + i) % lanes : 0);
  const n = Math.round(6 + w * 0.9);
  // the main column is split between the gates, so a map with more roads isn't simply more skeletons
  for (let i = 0; i < lanes; i++) g.push({ kind: "minion", n: Math.round(n / lanes + (i === 0 ? 0.4 : 0)), gap: 0.9 * Math.min(lanes, 2), at: i * 2, lane: lane(i) });
  if (w >= 3) g.push({ kind: "rogue", n: Math.round((1 + w * 0.35) * (flavour.rogue ?? 1)), gap: 0.7, at: 4, lane: lane(1) });
  if (w >= 4) g.push({ kind: "warrior", n: Math.round((w * 0.3) * (flavour.warrior ?? 1)), gap: 1.6, at: 6, lane: lane(2) });
  if (w >= 6 && w % 2 === 0) g.push({ kind: "mage", n: Math.max(1, Math.round((w / 6) * (flavour.mage ?? 1))), gap: 2.4, at: 9, lane: lane(1) });
  if (last && def.boss) g.push({ kind: "boss", n: 1, gap: 1, at: 12, lane: 0 });
  return g.filter((x) => x.n > 0);
}

/** The waves of a map, fixed by the map and its wave count: never shaped by how someone plays (fair-play rule). */
export function wavesFor(def: MapDef): Group[][] {
  const out: Group[][] = [];
  for (let w = 1; w <= def.waves; w++) out.push(waveGroups(def, w, w === def.waves));
  return out;
}

/** Endless: the same recipe carried on with no last wave, a Bone Lord every 10th wave (one more each ten) on every road.
 *  Fixed by the map and the wave number alone, like the map's own waves. */
export function endlessWave(def: MapDef, w: number): Group[] {
  const g = waveGroups(def, w, false);
  if (w % 10 === 0) for (let i = 0; i < w / 10; i++) g.push({ kind: "boss", n: 1, gap: 1, at: 12 + i * 5, lane: i % def.paths.length });
  return g;
}

/** Endless skeletons grow tougher past wave 12 on top of the usual per-wave growth. */
export const endlessHp = (wave: number) => 1 + Math.max(0, wave - 12) * 0.05;
/** Health growth for a wave. In Endless the Bone Lords grow about a third slower than the rest: more of them come every ten
 *  waves, and at the full rate even a fully upgraded castle let the wave-20 pair through (26 Nov 2026, Shoaib). */
export function hpGrowth(kind: EnemyKind, wave: number, endless: boolean): number {
  if (!endless) return 1 + 0.075 * (wave - 1);
  if (kind === "boss") return (1 + 0.05 * (wave - 1)) * (1 + Math.max(0, wave - 12) * 0.035);
  return (1 + 0.075 * (wave - 1)) * endlessHp(wave);
}
/** A Bone Lord can't be held: a knight fighting him only slows him to this share of his speed. */
export const BOSS_HELD_SPEED = 0.5;
/** …and a knight lets go once he has dragged past this far. */
const BOSS_DRAG = 0.5;

/** The groups of wave w (1-based) in this game. */
export function groupsOf(s: { map: number; endless?: boolean }, w: number): Group[] {
  const def = MAPS[s.map];
  return s.endless ? endlessWave(def, w) : (wavesFor(def)[w - 1] ?? []);
}
/** How many waves this game has (endless: no end). */
export const wavesIn = (s: { map: number; endless?: boolean; cap?: number }) => (s.endless ? (s.cap ?? Infinity) : MAPS[s.map].waves);
/** Waves fully held: the ones sent and cleared (the wave on the road when the castle fell doesn't count). */
export function held(s: State): number {
  if (s.over === "won") return s.wave;
  if (s.over === "lost") return Math.max(0, s.wave - 1);
  return s.queue.length || s.enemies.length ? Math.max(0, s.wave - 1) : s.wave;
}

// ---- state ----------------------------------------------------------------------------------------
export type Tower = { id: number; kind: TowerKind; lvl: number; col: number; row: number; x: number; y: number; cd: number; aim: number; owner: number; spent: number };
export type Man = { tower: number; hp: number; max: number; x: number; y: number; foe: number; back: number };
export type Enemy = { id: number; kind: EnemyKind; lane: number; d: number; hp: number; max: number; slow: number; held: number; raise: number; x: number; y: number; a: number };
export type Shot = { id: number; kind: TowerKind; from: number; target: number; x0: number; y0: number; x1: number; y1: number; t: number; dur: number; dmg: number; splash: number };
export type Fallen = { x: number; y: number; lane: number; d: number; t: number };
/** Things the page turns into sounds and effects; cleared every step. */
export type Ev =
  | { k: "shoot"; tower: number; kind: TowerKind }
  | { k: "hit"; x: number; y: number; kind: TowerKind }
  | { k: "die"; id: number; x: number; y: number; gold: number; kind: EnemyKind }
  | { k: "leak"; id: number; lives: number }
  | { k: "raise"; x: number; y: number }
  | { k: "wave"; n: number }
  | { k: "won" }
  | { k: "lost" };

export type State = {
  map: number;
  diff: Diff;
  tick: number;
  gold: number;
  lives: number;
  maxLives: number;
  /** Waves sent so far (1-based number of the last one sent). */
  wave: number;
  /** Ticks until the next wave walks in on its own (0 = no more waves). */
  next: number;
  towers: Tower[];
  men: Man[];
  enemies: Enemy[];
  shots: Shot[];
  fallen: Fallen[];
  /** Enemies still to come: tick they enter, kind, lane, wave. */
  queue: [number, EnemyKind, number, number][];
  seq: number;
  rng: number;
  over: "won" | "lost" | null;
  killed: number;
  /** Tower actions taken (for the online table's replay and the end card). */
  built: number;
  ev: Ev[];
  /** Endless: waves go on until the castle falls (set only then, so a map's own game is unchanged). */
  endless?: true;
  /** Endless with a last wave (an online race stops at its cap). */
  cap?: number;
};

export function newGame(map: number, diff: Diff, endless = false): State {
  const def = MAPS[map];
  const s: State = {
    map, diff, tick: 0,
    gold: Math.round(def.gold * DIFF[diff].gold * (biomeOf(map) === "frost" ? FROST_GOLD : 1)),
    lives: DIFF[diff].lives, maxLives: DIFF[diff].lives,
    // nothing moves until the player starts the first wave
    wave: 0, next: 0,
    towers: [], men: [], enemies: [], shots: [], fallen: [], queue: [],
    seq: 1, rng: (map * 7919 + 17) >>> 0, over: null, killed: 0, built: 0, ev: [],
  };
  if (endless) s.endless = true;
  return s;
}

const rand = (s: State) => {
  s.rng = (s.rng * 1664525 + 1013904223) >>> 0;
  return s.rng / 4294967296;
};

// ---- actions --------------------------------------------------------------------------------------
const cache = new Map<number, Built>();
export const built = (map: number) => {
  let b = cache.get(map);
  if (!b) cache.set(map, (b = buildMap(MAPS[map])));
  return b;
};

export function canBuild(s: State, col: number, row: number, kind: TowerKind): boolean {
  if (s.over) return false;
  const b = built(s.map);
  if (!b.build.has(cellKey(col, row))) return false;
  if (s.towers.some((t) => t.col === col && t.row === row)) return false;
  return s.gold >= TOWERS[kind][0].cost;
}

export function buildTower(s: State, col: number, row: number, kind: TowerKind, owner = 0): boolean {
  if (!canBuild(s, col, row, kind)) return false;
  const [x, y] = centre(col, row);
  const cost = TOWERS[kind][0].cost;
  s.gold -= cost;
  const t: Tower = { id: s.seq++, kind, lvl: 0, col, row, x, y, cd: 0, aim: 0, owner, spent: cost };
  s.towers.push(t);
  s.built++;
  if (kind === "knights") placeMen(s, t);
  return true;
}

export function upgrade(s: State, id: number): boolean {
  const t = s.towers.find((x) => x.id === id);
  if (!t || s.over || t.lvl >= 2) return false;
  const cost = TOWERS[t.kind][t.lvl + 1].cost;
  if (s.gold < cost) return false;
  s.gold -= cost;
  t.spent += cost;
  t.lvl++;
  if (t.kind === "knights") placeMen(s, t);
  return true;
}

export function sell(s: State, id: number): boolean {
  const i = s.towers.findIndex((x) => x.id === id);
  if (i < 0 || s.over) return false;
  const t = s.towers[i];
  s.gold += Math.floor(t.spent * 0.7);
  s.towers.splice(i, 1);
  s.men = s.men.filter((m) => m.tower !== id);
  for (const e of s.enemies) if (e.held === id) e.held = 0;
  return true;
}

/** Send the next wave now: the seconds saved come back as gold. */
export function sendWave(s: State): boolean {
  if (s.over || s.wave >= wavesIn(s)) return false;
  if (s.wave > 0) s.gold += Math.floor((s.next * STEP) / 2);
  startWave(s);
  return true;
}

function startWave(s: State) {
  const def = MAPS[s.map];
  const w = groupsOf(s, s.wave + 1);
  s.wave++;
  for (const g of w)
    for (let i = 0; i < g.n; i++) s.queue.push([s.tick + Math.round((g.at + i * g.gap) / STEP), g.kind, g.lane % def.paths.length, s.wave]);
  s.queue.sort((a, b) => a[0] - b[0]);
  s.next = s.wave < wavesIn(s) ? Math.round(WAVE_GAP / STEP) : 0;
  s.ev.push({ k: "wave", n: s.wave });
}

/** The road point a barracks sends its knights to: the closest point of any lane within reach. */
function rally(s: State, t: Tower): [number, number, number, number] | null {
  const b = built(s.map);
  let best: [number, number, number, number] | null = null;
  let bd = Infinity;
  b.lanes.forEach((l, li) => {
    for (let d = 0; d <= l.len; d += 0.1) {
      const [x, y] = along(l, d);
      const dist = Math.hypot(x - t.x, y - t.y);
      if (dist < bd) {
        bd = dist;
        best = [x, y, li, d];
      }
    }
  });
  return best && bd <= TOWERS.knights[t.lvl].range ? best : null;
}

function placeMen(s: State, t: Tower) {
  const lv = TOWERS.knights[t.lvl];
  const p = rally(s, t);
  if (!p) return;
  const old = s.men.filter((m) => m.tower === t.id);
  s.men = s.men.filter((m) => m.tower !== t.id);
  for (let i = 0; i < (lv.men ?? 2); i++) {
    const a = (i / (lv.men ?? 2)) * Math.PI * 2;
    const was = old[i];
    s.men.push({ tower: t.id, hp: was ? Math.min(lv.manHp!, was.hp + 40) : lv.manHp!, max: lv.manHp!, x: p[0] + Math.cos(a) * 0.22, y: p[1] + Math.sin(a) * 0.22, foe: 0, back: was?.back ?? 0 });
  }
}

// ---- the step ---------------------------------------------------------------------------------------
function hurt(s: State, e: Enemy, dmg: number, kind: TowerKind | "man") {
  const st = ENEMIES[e.kind];
  let d = dmg;
  if (kind === "mage") d *= e.kind === "mage" ? 2 : 1;
  else d *= 1 - st.armor;
  e.hp -= d;
}

function kill(s: State, e: Enemy) {
  const st = ENEMIES[e.kind];
  const gold = Math.round(st.gold * DIFF[s.diff].gold);
  s.gold += gold;
  s.killed++;
  s.ev.push({ k: "die", id: e.id, x: e.x, y: e.y, gold, kind: e.kind });
  if (e.kind === "minion" || e.kind === "rogue" || e.kind === "warrior") s.fallen.push({ x: e.x, y: e.y, lane: e.lane, d: e.d, t: s.tick });
  if (s.fallen.length > 24) s.fallen.shift();
  for (const m of s.men) if (m.foe === e.id) m.foe = 0;
}

function spawn(s: State, kind: EnemyKind, lane: number, wave: number, d = 0) {
  const st = ENEMIES[kind];
  const hp = Math.round(st.hp * DIFF[s.diff].hp * hpGrowth(kind, wave, !!s.endless) * (MAPS[s.map].hp ?? 1));
  const l = built(s.map).lanes[lane];
  const [x, y, a] = along(l, d);
  s.enemies.push({ id: s.seq++, kind, lane, d, hp, max: hp, slow: 0, held: 0, raise: Math.round((RAISE_S * 0.6) / STEP), x, y, a });
}

/** The enemy a tower aims at: the one furthest along its road within range (catapults skip the very close). */
function target(s: State, t: Tower, range: number): Enemy | null {
  let best: Enemy | null = null;
  let bd = -1;
  for (const e of s.enemies) {
    if (e.hp <= 0) continue;
    const dist = Math.hypot(e.x - t.x, e.y - t.y);
    if (dist > range) continue;
    if (t.kind === "catapult" && dist < 0.8) continue;
    const prog = e.d / built(s.map).lanes[e.lane].len;
    if (prog > bd) {
      bd = prog;
      best = e;
    }
  }
  return best;
}

export function tick(s: State) {
  s.ev = [];
  if (s.over) return;
  const b = built(s.map);
  const def = MAPS[s.map];
  s.tick++;
  // the next wave walks in on its own
  if (s.next > 0) {
    s.next--;
    if (s.next === 0 && s.wave < wavesIn(s)) startWave(s);
  }
  while (s.queue.length && s.queue[0][0] <= s.tick) {
    const [, kind, lane, wave] = s.queue.shift()!;
    spawn(s, kind, lane, wave);
  }
  // enemies walk; a knight in the way holds them
  const ice = biomeOf(s.map) === "frost" ? ICE_SPEED : 1;
  for (const e of s.enemies) {
    const st = ENEMIES[e.kind];
    const boss = e.kind === "boss";
    if (e.held) {
      const m = s.men.find((x) => x.foe === e.id && x.hp > 0);
      if (!m) e.held = 0;
      else if (boss && Math.hypot(m.x - e.x, m.y - e.y) > BOSS_DRAG) {
        m.foe = 0;
        e.held = 0;
      }
    }
    if (!e.held || boss) {
      const sp = st.speed * (e.slow > 0 ? 0.55 : 1) * ice * (e.held ? BOSS_HELD_SPEED : 1);
      e.d += sp * STEP;
      if (e.slow > 0) e.slow--;
    }
    if (!e.held) {
      // a free knight close by steps in (a Bone Lord is only slowed, never stopped)
      for (const m of s.men)
        if (m.hp > 0 && !m.foe && m.back === 0 && Math.hypot(m.x - e.x, m.y - e.y) < 0.38) {
          m.foe = e.id;
          e.held = m.tower;
          break;
        }
    }
    const l = b.lanes[e.lane];
    const [x, y, a] = along(l, e.d);
    e.x = x;
    e.y = y;
    e.a = a;
    if (e.d >= l.len) {
      e.hp = 0;
      s.lives = Math.max(0, s.lives - st.lives);
      s.ev.push({ k: "leak", id: e.id, lives: st.lives });
    }
    // necromancers raise a fallen skeleton near them
    if (e.kind === "mage" && e.hp > 0 && --e.raise <= 0) {
      e.raise = Math.round(RAISE_S / STEP);
      const i = s.fallen.findIndex((f) => Math.hypot(f.x - e.x, f.y - e.y) < RAISE_REACH);
      if (i >= 0) {
        const f = s.fallen.splice(i, 1)[0];
        spawn(s, "minion", f.lane, s.wave, f.d);
        s.ev.push({ k: "raise", x: f.x, y: f.y });
      }
    }
  }
  // knights and the enemies they hold trade blows
  for (const m of s.men) {
    if (m.back > 0) {
      if (--m.back === 0) m.hp = m.max;
      continue;
    }
    if (!m.foe) continue;
    const e = s.enemies.find((x) => x.id === m.foe);
    if (!e || e.hp <= 0) {
      m.foe = 0;
      continue;
    }
    const t = s.towers.find((x) => x.id === m.tower);
    if (!t) continue;
    hurt(s, e, TOWERS.knights[t.lvl].dmg * STEP * 3, "man");
    m.hp -= (e.kind === "boss" ? 18 : e.kind === "warrior" ? 14 : e.kind === "mage" ? 9 : 7) * STEP * 2.2;
    if (m.hp <= 0) {
      m.hp = 0;
      m.foe = 0;
      e.held = 0;
      m.back = Math.round(10 / STEP);
    }
  }
  // towers shoot
  const reach = hillReach(s.map);
  for (const t of s.towers) {
    if (t.kind === "knights") continue;
    const lv = TOWERS[t.kind][t.lvl];
    if (t.cd > 0) {
      t.cd--;
      continue;
    }
    const range = lv.range * (b.hill.has(cellKey(t.col, t.row)) ? reach : 1);
    const e = target(s, t, range);
    if (!e) continue;
    t.cd = Math.round(1 / lv.rate / STEP);
    t.aim = Math.atan2(e.x - t.x, e.y - t.y);
    if (t.kind === "catapult") {
      // aim where the target will be when the stone lands
      const dur = Math.round(0.95 / STEP);
      const lead = along(b.lanes[e.lane], e.d + (e.held ? 0 : ENEMIES[e.kind].speed * ice * dur * STEP));
      s.shots.push({ id: s.seq++, kind: t.kind, from: t.id, target: 0, x0: t.x, y0: t.y, x1: lead[0], y1: lead[1], t: 0, dur, dmg: lv.dmg, splash: lv.splash ?? 0.8 });
    } else {
      const dur = Math.round((t.kind === "archer" ? 0.28 : 0.35) / STEP);
      s.shots.push({ id: s.seq++, kind: t.kind, from: t.id, target: e.id, x0: t.x, y0: t.y, x1: e.x, y1: e.y, t: 0, dur, dmg: lv.dmg, splash: 0 });
    }
    s.ev.push({ k: "shoot", tower: t.id, kind: t.kind });
  }
  // shots fly and land
  const left: Shot[] = [];
  for (const sh of s.shots) {
    sh.t++;
    if (sh.target) {
      const e = s.enemies.find((x) => x.id === sh.target);
      if (e && e.hp > 0) {
        sh.x1 = e.x;
        sh.y1 = e.y;
      }
    }
    if (sh.t < sh.dur) {
      left.push(sh);
      continue;
    }
    s.ev.push({ k: "hit", x: sh.x1, y: sh.y1, kind: sh.kind });
    if (sh.splash) {
      for (const e of s.enemies) if (e.hp > 0 && Math.hypot(e.x - sh.x1, e.y - sh.y1) <= sh.splash) hurt(s, e, sh.dmg, sh.kind);
    } else {
      const e = s.enemies.find((x) => x.id === sh.target);
      if (e && e.hp > 0) {
        hurt(s, e, sh.dmg, sh.kind);
        if (sh.kind === "mage" && rand(s) < 0.35) e.slow = Math.round(1.2 / STEP);
      }
    }
  }
  s.shots = left;
  // the fallen and the leaked leave the field
  const alive: Enemy[] = [];
  for (const e of s.enemies) {
    if (e.hp > 0) alive.push(e);
    else if (e.d < b.lanes[e.lane].len) kill(s, e);
  }
  s.enemies = alive;
  s.fallen = s.fallen.filter((f) => s.tick - f.t < Math.round(30 / STEP));
  if (s.lives <= 0) {
    s.over = "lost";
    s.ev.push({ k: "lost" });
  } else if (!s.endless && s.wave >= def.waves && !s.queue.length && !s.enemies.length) {
    s.over = "won";
    s.ev.push({ k: "won" });
  }
}

/** Stars for a won map: lives kept. */
export function starsFor(s: State): number {
  if (s.over !== "won") return 0;
  const lost = s.maxLives - s.lives;
  return lost <= Math.ceil(s.maxLives * 0.1) ? 3 : lost <= Math.ceil(s.maxLives * 0.4) ? 2 : 1;
}

/** Seconds until the next wave walks in. */
export const nextIn = (s: State) => Math.ceil(s.next * STEP);
