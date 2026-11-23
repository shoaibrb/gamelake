/**
 * 101 Okey (101'li okey), the Turkish tile game where you lay your sets on the table, for four players:
 * you (0) and, going round to the right as Okey does, Hops (1), Pip (2) and Shelly (3). In the partners game
 * (eşli) you and Pip (0 + 2) play against Hops and Shelly (1 + 3).
 *
 * The tiles are Okey's own (src/games/okey/engine.ts): 0–103 numbered, two of each, 104 and 105 the false
 * jokers. The indicator's next tile up is the okey and both copies are wild; a false joker is that tile.
 *
 * The starter gets 22 tiles and plays first without drawing; everyone else gets 21. On a turn you draw the
 * top of the middle stack, or the tile the player before you just threw (only to use it on the table this
 * turn), then you may lay melds, then you throw one tile. Melds: runs (3+ in a row, one colour, 1 is low only:
 * 12-13-1 doesn't count) and sets (3–4 of a number in different colours), or pairs (two of the same tile).
 * Before you have opened you can't touch the table. You open by laying, in one turn, runs and sets worth
 * 101 or more (the numbers added up, a wild tile counts as the tile it stands for), or five pairs. Laying all
 * your tiles but one at once ("elden") opens whatever they're worth. Once open you may lay more melds of your
 * kind and add tiles to any run or set on the table (nobody adds to pairs). A wild tile on the table stays
 * there. The hand is over when someone lays their last tile but one and throws it, or when the stack runs out.
 *
 * Scoring (lowest total wins after the agreed number of hands):
 * - The winner scores −101 (−202 if the last tile thrown was wild, or they opened with pairs; −404 both).
 * - Everyone else scores the tiles left in their hand (a wild tile 101), doubled for the same reasons, doubled
 *   again if they opened with pairs; a player who never opened scores 202 (404 when it's doubled).
 * - Elden: the winner −202 (−404 with a wild last), everyone else 404 (808).
 * - Throwing a wild tile, or a tile that could be added to a run or set on the table, costs 101 (not the last
 *   tile, which ends the hand). When the stack runs out nobody wins the hand: everyone scores what they still
 *   hold (doubled after a pairs opening), and 202 if they never opened.
 * - Partners: the winner's partner scores 0 that hand; a team's total is its two players' totals.
 */
import { colorOf, faceOf, isFalse, isWild, next, numOf, okeyOf, prev, shuffle, sortKey, type Level, type Tile } from "../okey/engine";

export type { Level, Tile };
export { colorOf, faceOf, isFalse, isWild, numOf, sortKey };

export const TILE_COUNT = 106;
export const OPEN_AT = 101;
export const PAIRS_AT = 5;
export const PENALTY = 101;
export const LENGTHS = [3, 5, 11] as const;
export const DEFAULT_LENGTH = 5;

export type Kind = "run" | "set" | "pair";
/** A meld on the table: its tiles in order, the face each one stands for, who laid it. */
export type Meld = { ts: Tile[]; as: number[]; kind: Kind; by: number };
export type Opened = "sets" | "pairs" | null;
export type End = "normal" | "okey" | "pairs" | "pairsOkey" | "hand" | "handOkey";

export type HandOver = {
  /** -1 when the stack ran out. */
  winner: number;
  kind: End | "stack";
  /** The last tile thrown. */
  tile: Tile | null;
  /** What each player scores this hand (penalties included). */
  delta: number[];
  /** The tiles each player still held. */
  left: Tile[][];
};

export type Hand = {
  racks: Tile[][];
  /** The middle stack, drawn from the end. */
  stack: Tile[];
  /** piles[p]: what p has thrown, the top is last. */
  piles: Tile[][];
  indicator: Tile;
  okey: number;
  turn: number;
  phase: "draw" | "play" | "over";
  starter: number;
  opened: Opened[];
  /** Penalty points each player has picked up this hand. */
  pen: number[];
  table: Meld[];
  /** A tile taken from the pile this turn that still has to go on the table. */
  must: Tile | null;
  /** Tiles laid on the table this turn. */
  laid: number;
  /** The player to move opened this turn (so "elden" if they go out now). */
  fresh: boolean;
  /** A pile tile put back this turn (it can't be taken again until the next turn). */
  back: Tile | null;
  over: HandOver | null;
};

export type Match = {
  hand: Hand;
  scores: number[];
  /** Hands in the match. */
  length: number;
  handNo: number;
  teams: boolean;
  over: boolean;
};

export const partner = (p: number) => (p + 2) % 4;
export { next, prev };

/* ------------------------------ tiles and melds ------------------------------ */

/** What a tile left in a hand costs. */
export const handValue = (t: Tile, okey: number) => (isWild(t, okey) ? 101 : numOf(faceOf(t, okey)));
export const handSum = (ts: Tile[], okey: number) => ts.reduce((a, t) => a + handValue(t, okey), 0);
export const meldPoints = (m: { as: number[] }) => m.as.reduce((a, f) => a + numOf(f), 0);

/** A run or set of these tiles, or null. */
function asRun(ts: Tile[], okey: number): number[] | null {
  const n = ts.length;
  if (n < 3 || n > 13) return null;
  const real = ts.filter((t) => !isWild(t, okey)).map((t) => faceOf(t, okey));
  if (!real.length) return null;
  const c = colorOf(real[0]);
  if (real.some((f) => colorOf(f) !== c)) return null;
  const nums = real.map((f) => f % 13).sort((a, b) => a - b);
  for (let i = 1; i < nums.length; i++) if (nums[i] === nums[i - 1]) return null;
  let lo = nums[0];
  let hi = nums[nums.length - 1];
  if (hi - lo + 1 > n) return null;
  let extra = n - (hi - lo + 1);
  while (extra > 0 && hi < 12) {
    hi++;
    extra--;
  }
  while (extra > 0 && lo > 0) {
    lo--;
    extra--;
  }
  if (extra > 0) return null;
  const out: number[] = [];
  for (let k = lo; k <= hi; k++) out.push(c * 13 + k);
  return out;
}

function asSet(ts: Tile[], okey: number): number[] | null {
  const n = ts.length;
  if (n < 3 || n > 4) return null;
  const real = ts.filter((t) => !isWild(t, okey)).map((t) => faceOf(t, okey));
  if (!real.length) return null;
  const num = real[0] % 13;
  if (real.some((f) => f % 13 !== num)) return null;
  const cols = real.map(colorOf);
  if (new Set(cols).size !== cols.length) return null;
  const out = cols.slice();
  for (let c = 0; c < 4 && out.length < n; c++) if (!out.includes(c)) out.push(c);
  return out.sort((a, b) => a - b).map((c) => c * 13 + num);
}

/** Put wild tiles where they stand: tiles in the order of `as`. */
function placeTiles(ts: Tile[], as: number[], okey: number): Tile[] {
  const pool = ts.slice();
  const out: Tile[] = [];
  for (const f of as) {
    const k = pool.findIndex((t) => !isWild(t, okey) && faceOf(t, okey) === f);
    out.push(k >= 0 ? pool.splice(k, 1)[0] : -1);
  }
  return out.map((t) => (t >= 0 ? t : pool.splice(pool.findIndex((x) => isWild(x, okey)), 1)[0]));
}

/** These tiles as one meld (`kinds` says which kinds count), or null. */
export function makeMeld(ts: Tile[], okey: number, kinds: Kind[] = ["run", "set", "pair"]): { ts: Tile[]; as: number[]; kind: Kind } | null {
  if (kinds.includes("pair") && ts.length === 2) {
    const [a, b] = ts;
    const wa = isWild(a, okey);
    const wb = isWild(b, okey);
    if (wa && wb) return { ts, as: [okey, okey], kind: "pair" };
    if (wa || wb || faceOf(a, okey) === faceOf(b, okey)) {
      const f = faceOf(wa ? b : a, okey);
      return { ts: wa ? [b, a] : [a, b], as: [f, f], kind: "pair" };
    }
    return null;
  }
  const run = kinds.includes("run") ? asRun(ts, okey) : null;
  const set = kinds.includes("set") ? asSet(ts, okey) : null;
  const pr = run ? meldPoints({ as: run }) : -1;
  const ps = set ? meldPoints({ as: set }) : -1;
  if (run && pr > ps) return { ts: placeTiles(ts, run, okey), as: run, kind: "run" };
  if (set) return { ts: placeTiles(ts, set, okey), as: set, kind: "set" };
  return null;
}

/** The meld with t added at an end (a wild tile keeps its place: nothing on the table moves), or null. */
export function addTo(m: Meld, t: Tile, okey: number): Meld | null {
  if (m.kind === "pair") return null;
  const w = isWild(t, okey);
  if (m.kind === "set") {
    if (m.as.length >= 4) return null;
    const num = m.as[0] % 13;
    const cols = m.as.map(colorOf);
    let f: number;
    if (w) {
      let c = 0;
      while (cols.includes(c)) c++;
      f = c * 13 + num;
    } else {
      f = faceOf(t, okey);
      if (f % 13 !== num || cols.includes(colorOf(f))) return null;
    }
    const all = m.as.map((a, i) => ({ a, t: m.ts[i] }));
    all.push({ a: f, t });
    all.sort((x, y) => colorOf(x.a) - colorOf(y.a));
    return { ...m, ts: all.map((x) => x.t), as: all.map((x) => x.a) };
  }
  const lo = m.as[0];
  const hi = m.as[m.as.length - 1];
  if (w) {
    if (hi % 13 < 12) return { ...m, ts: [...m.ts, t], as: [...m.as, hi + 1] };
    if (lo % 13 > 0) return { ...m, ts: [t, ...m.ts], as: [lo - 1, ...m.as] };
    return null;
  }
  const f = faceOf(t, okey);
  if (colorOf(f) !== colorOf(lo)) return null;
  if (hi % 13 < 12 && f === hi + 1) return { ...m, ts: [...m.ts, t], as: [...m.as, f] };
  if (lo % 13 > 0 && f === lo - 1) return { ...m, ts: [t, ...m.ts], as: [f, ...m.as] };
  return null;
}

/** Index of a table meld t could be added to, or -1. */
export function fitsTable(table: Meld[], t: Tile, okey: number): number {
  return table.findIndex((m) => addTo(m, t, okey) !== null);
}

/* ------------------------------ the best melds in a hand ------------------------------ */

/** Search order: by number, then colour, so the lowest tile left starts any run it's in. */
const ORDER: number[] = [];
for (let n = 0; n < 13; n++) for (let c = 0; c < 4; c++) ORDER.push(c * 13 + n);

function keyOf(cnt: Uint8Array, J: number): string {
  let a = 0;
  let b = 0;
  for (let i = 0; i < 26; i++) a = a * 3 + cnt[i];
  for (let i = 26; i < 52; i++) b = b * 3 + cnt[i];
  return `${a * 3 + J}:${b}`;
}

type FMeld = number[]; // faces, -1 = a wild tile, in place order; as = the faces they stand for
type Found = { faces: FMeld; as: number[] };

/**
 * The runs and sets in these tiles worth the most. `save` scores what laying them saves at the end of a hand
 * (a wild tile 101) instead of the points they open with.
 */
export function bestSets(tiles: Tile[], okey: number, save = false): { points: number; melds: Tile[][] } {
  const cnt = new Uint8Array(52);
  let J = 0;
  for (const t of tiles) {
    if (isWild(t, okey)) J++;
    else cnt[faceOf(t, okey)]++;
  }
  const memo = new Map<string, { v: number; m: Found | null }>();
  const worth = (fd: Found) => {
    let v = 0;
    fd.faces.forEach((f, i) => (v += f < 0 ? (save ? 101 : numOf(fd.as[i])) : numOf(f)));
    return v;
  };
  const go = (from: number, J: number): number => {
    let i = from;
    while (i < 52 && !cnt[ORDER[i]]) i++;
    if (i === 52) return 0;
    const key = keyOf(cnt, J);
    const hit = memo.get(key);
    if (hit) return hit.v;
    const f = ORDER[i];
    const c = colorOf(f);
    const n = f % 13;
    cnt[f]--;
    let best = go(i, J);
    let ch: Found | null = null;
    const tryIt = (fd: Found, j: number) => {
      const v = worth(fd) + go(i, J - j);
      if (v > best) {
        best = v;
        ch = fd;
      }
    };
    // sets of this number
    const others = [0, 1, 2, 3].filter((x) => x !== c);
    for (let mask = 0; mask < 8; mask++) {
      const cols = others.filter((_, k) => mask & (1 << k));
      if (cols.some((x) => !cnt[x * 13 + n])) continue;
      for (let size = 3; size <= 4; size++) {
        const j = size - 1 - cols.length;
        if (j < 0 || j > J) continue;
        cols.forEach((x) => cnt[x * 13 + n]--);
        const have = [c, ...cols];
        const as = have.slice();
        for (let x = 0; x < 4 && as.length < size; x++) if (!as.includes(x)) as.push(x);
        const faces = [...have.map((x) => x * 13 + n), ...new Array(j).fill(-1)];
        tryIt({ faces, as: as.map((x) => x * 13 + n) }, j);
        cols.forEach((x) => cnt[x * 13 + n]++);
      }
    }
    // runs through this tile (wild tiles may stand below it)
    for (let lead = 0; lead <= Math.min(J, n); lead++) {
      let j = lead;
      const faces: number[] = new Array(lead).fill(-1);
      faces.push(f);
      const taken: number[] = [];
      for (let k = n + 1; k <= 12; k++) {
        const g = c * 13 + k;
        if (cnt[g]) {
          cnt[g]--;
          taken.push(g);
          faces.push(g);
        } else if (j < J) {
          j++;
          faces.push(-1);
        } else break;
        if (faces.length >= 3) {
          const as: number[] = [];
          for (let x = 0; x < faces.length; x++) as.push(c * 13 + n - lead + x);
          tryIt({ faces: faces.slice(), as }, j);
        }
      }
      taken.forEach((g) => cnt[g]++);
      if (lead + 1 >= 3 && lead > 0) {
        // only wild tiles before it (a run ending on this tile)
        const as: number[] = [];
        for (let x = 0; x <= lead; x++) as.push(c * 13 + n - lead + x);
        tryIt({ faces: [...new Array(lead).fill(-1), f], as }, lead);
      }
    }
    cnt[f]++;
    memo.set(key, { v: best, m: ch });
    return best;
  };
  const points = go(0, J);
  // follow the choices back to tiles
  const pool = tiles.slice();
  const take = (face: number): Tile => {
    const k = pool.findIndex((t) => (face < 0 ? isWild(t, okey) : !isWild(t, okey) && faceOf(t, okey) === face));
    return pool.splice(k, 1)[0];
  };
  const out: Tile[][] = [];
  let JL = J;
  for (;;) {
    let i = 0;
    while (i < 52 && !cnt[ORDER[i]]) i++;
    if (i === 52) break;
    const hit = memo.get(keyOf(cnt, JL));
    const f = ORDER[i];
    cnt[f]--;
    const ch = hit?.m;
    if (ch) {
      let first = true;
      for (const g of ch.faces) {
        if (g === f && first) {
          first = false;
          continue;
        }
        if (g >= 0) cnt[g]--;
      }
      JL -= ch.faces.filter((g) => g < 0).length;
      const ts = ch.faces.map(take);
      out.push(ts);
    }
  }
  return { points, melds: out };
}

/** The pairs in these tiles: same tiles first, then wild tiles with the highest singles. */
export function bestPairs(tiles: Tile[], okey: number): Tile[][] {
  const wild = tiles.filter((t) => isWild(t, okey));
  const by = new Map<number, Tile[]>();
  for (const t of tiles) if (!isWild(t, okey)) by.set(faceOf(t, okey), [...(by.get(faceOf(t, okey)) ?? []), t]);
  const pairs: Tile[][] = [];
  const singles: Tile[] = [];
  for (const ts of by.values()) {
    for (let k = 0; k + 1 < ts.length; k += 2) pairs.push([ts[k], ts[k + 1]]);
    if (ts.length % 2) singles.push(ts[ts.length - 1]);
  }
  singles.sort((a, b) => handValue(b, okey) - handValue(a, okey));
  while (wild.length && singles.length) pairs.push([singles.shift()!, wild.shift()!]);
  if (wild.length >= 2) pairs.push([wild[0], wild[1]]);
  return pairs;
}

/** Laying this batch as an opening: is it allowed (and how). */
export function openingOf(rack: Tile[], batch: Tile[][], okey: number): { ok: boolean; kind: "sets" | "pairs" | null; points: number; pairs: number; all: boolean } {
  const used = batch.flat();
  const all = rack.length - used.length === 1;
  const ms = batch.map((b) => makeMeld(b, okey));
  const bad = { ok: false, kind: null, points: 0, pairs: 0, all };
  if (!batch.length || ms.some((m) => !m) || !distinct(used) || !used.every((t) => rack.includes(t))) return bad;
  const pairs = ms.filter((m) => m!.kind === "pair").length;
  if (pairs && pairs !== ms.length) return bad;
  if (pairs) return { ok: pairs >= PAIRS_AT || all, kind: "pairs", points: 0, pairs, all };
  const points = ms.reduce((a, m) => a + meldPoints(m!), 0);
  return { ok: points >= OPEN_AT || all, kind: "sets", points, pairs: 0, all };
}

const distinct = (ts: Tile[]) => new Set(ts).size === ts.length;

/* ------------------------------ a hand ------------------------------ */

export function deal(rnd: () => number = Math.random, starter = 0): Hand {
  const all = shuffle(
    Array.from({ length: TILE_COUNT }, (_, i) => i),
    rnd,
  );
  const ii = all.findIndex((t) => !isFalse(t));
  const indicator = all.splice(ii, 1)[0];
  const racks: Tile[][] = [[], [], [], []];
  for (let p = 0; p < 4; p++) racks[p] = all.splice(0, p === starter ? 22 : 21);
  return {
    racks,
    stack: all,
    piles: [[], [], [], []],
    indicator,
    okey: okeyOf(indicator),
    turn: starter,
    phase: "play",
    starter,
    opened: [null, null, null, null],
    pen: [0, 0, 0, 0],
    table: [],
    must: null,
    laid: 0,
    fresh: false,
    back: null,
    over: null,
  };
}

/** Can p use this tile on the table this turn (so may take it from the pile)? */
export function canUse(h: Hand, p: number, t: Tile): boolean {
  const rack = h.racks[p];
  const op = h.opened[p];
  if (op) {
    if (fitsTable(h.table, t, h.okey) >= 0) return true;
    if (op === "pairs") return rack.some((r) => makeMeld([r, t], h.okey, ["pair"]));
    return meldWith(rack, t, h.okey) !== null;
  }
  // not open yet: only to open with it
  if (openingWith([...rack, t], t, h.okey)) return true;
  const prs = bestPairs([...rack, t], h.okey);
  return prs.length >= PAIRS_AT && prs.some((m) => m.includes(t));
}

/** Every run or set of t (not wild) and tiles from the rest. */
function meldsWith(rest: Tile[], t: Tile, okey: number): Tile[][] {
  const out: Tile[][] = [];
  const wild = rest.filter((x) => isWild(x, okey));
  if (isWild(t, okey)) {
    // a wild tile goes anywhere: pairs of rack tiles it completes
    for (let i = 0; i < rest.length; i++)
      for (let j = i + 1; j < rest.length; j++) if (makeMeld([rest[i], rest[j], t], okey, ["run", "set"])) out.push([rest[i], rest[j], t]);
    return out;
  }
  const f = faceOf(t, okey);
  const c = colorOf(f);
  const n = f % 13;
  const one = (g: number) => rest.find((x) => !isWild(x, okey) && faceOf(x, okey) === g);
  // sets
  const others = [0, 1, 2, 3].filter((x) => x !== c && one(x * 13 + n) !== undefined).map((x) => one(x * 13 + n)!);
  for (let mask = 0; mask < 1 << others.length; mask++) {
    const pick = others.filter((_, k) => mask & (1 << k));
    for (let j = 0; j <= Math.min(2, wild.length); j++) {
      const ts = [t, ...pick, ...wild.slice(0, j)];
      if (ts.length >= 3 && ts.length <= 4) out.push(ts);
    }
  }
  // runs through it
  for (let lo = Math.max(0, n - 12); lo <= n; lo++)
    for (let hi = Math.max(n, lo + 2); hi <= 12; hi++) {
      const ts: Tile[] = [];
      let w = 0;
      let ok = true;
      for (let k = lo; k <= hi && ok; k++) {
        if (k === n) ts.push(t);
        else {
          const x = one(c * 13 + k);
          if (x !== undefined) ts.push(x);
          else if (w < wild.length) ts.push(wild[w++]);
          else ok = false;
        }
      }
      if (ok) out.push(ts);
      else if (hi > n) break;
    }
  return out;
}

/** A run or set made of t and tiles from the rack, or null. */
export function meldWith(rack: Tile[], t: Tile, okey: number): Tile[] | null {
  const rest = rack.filter((x) => x !== t);
  return meldsWith(rest, t, okey).find((m) => makeMeld(m, okey, ["run", "set"])) ?? null;
}

/** The best opening worth 101+ that uses t (t among these tiles), or null. */
export function openingWith(tiles: Tile[], t: Tile, okey: number): Tile[][] | null {
  const rest = tiles.filter((x) => x !== t);
  let best: Tile[][] | null = null;
  let bestPts = -1;
  for (const m of meldsWith(rest, t, okey)) {
    const mm = makeMeld(m, okey, ["run", "set"]);
    if (!mm) continue;
    const r = bestSets(
      rest.filter((x) => !m.includes(x)),
      okey,
    );
    const pts = meldPoints(mm) + r.points;
    if (pts > bestPts) {
      bestPts = pts;
      best = [m, ...r.melds];
    }
  }
  if (!best) return null;
  const used = (best as Tile[][]).flat().length;
  return bestPts >= OPEN_AT || used === tiles.length - 1 ? best : null;
}

export function draw(h: Hand, from: "stack" | "pile"): Hand | null {
  if (h.phase !== "draw") return null;
  const p = h.turn;
  if (from === "stack") {
    if (!h.stack.length) return null;
    const stack = h.stack.slice();
    const t = stack.pop()!;
    const racks = h.racks.slice();
    racks[p] = [...racks[p], t];
    return { ...h, stack, racks, phase: "play" };
  }
  const q = prev(p);
  const t = h.piles[q][h.piles[q].length - 1];
  if (t === undefined || t === h.back || !canUse(h, p, t)) return null;
  const piles = h.piles.slice();
  piles[q] = piles[q].slice(0, -1);
  const racks = h.racks.slice();
  racks[p] = [...racks[p], t];
  return { ...h, piles, racks, phase: "play", must: t };
}

/** Put the tile taken from the pile back, and draw again. */
export function untake(h: Hand): Hand | null {
  if (h.phase !== "play" || h.must === null) return null;
  const p = h.turn;
  const q = prev(p);
  const piles = h.piles.slice();
  piles[q] = [...piles[q], h.must];
  const racks = h.racks.slice();
  racks[p] = racks[p].filter((t) => t !== h.must);
  return { ...h, piles, racks, must: null, back: h.must, phase: "draw" };
}

/** Lay melds: the opening (all at once) or, once open, more melds of your kind. */
export function lay(h: Hand, batch: Tile[][]): Hand | null {
  if (h.phase !== "play" || !batch.length) return null;
  const p = h.turn;
  const rack = h.racks[p];
  const used = batch.flat();
  if (!distinct(used) || !used.every((t) => rack.includes(t)) || used.length >= rack.length) return null;
  const op = h.opened[p];
  let opened = h.opened;
  let fresh = h.fresh;
  let melds: { ts: Tile[]; as: number[]; kind: Kind }[];
  if (!op) {
    const o = openingOf(rack, batch, h.okey);
    if (!o.ok) return null;
    melds = batch.map((b) => makeMeld(b, h.okey)!);
    opened = h.opened.slice();
    opened[p] = o.kind;
    fresh = true;
  } else {
    const kinds: Kind[] = op === "pairs" ? ["pair"] : ["run", "set"];
    const ms = batch.map((b) => makeMeld(b, h.okey, kinds));
    if (ms.some((m) => !m)) return null;
    melds = ms as typeof melds;
  }
  const racks = h.racks.slice();
  racks[p] = rack.filter((t) => !used.includes(t));
  const out: Hand = {
    ...h,
    racks,
    opened,
    fresh,
    table: [...h.table, ...melds.map((m) => ({ ...m, by: p }))],
    must: h.must !== null && used.includes(h.must) ? null : h.must,
    laid: h.laid + used.length,
  };
  // everyone opened with pairs: nobody can finish, the hand is replayed
  if (opened.every((o) => o === "pairs")) return stackOut(out);
  return out;
}

/** Add tiles from your rack to a run or set on the table (once open). */
export function add(h: Hand, mi: number, ts: Tile[]): Hand | null {
  if (h.phase !== "play" || !h.opened[h.turn] || !ts.length) return null;
  const p = h.turn;
  const rack = h.racks[p];
  if (!distinct(ts) || !ts.every((t) => rack.includes(t)) || ts.length >= rack.length) return null;
  let m: Meld | null = h.table[mi] ?? null;
  // add in whichever order fits (a run can grow at both ends)
  let left = ts.slice();
  for (let guard = 0; m && left.length && guard < 30; guard++) {
    const k = left.findIndex((t) => addTo(m!, t, h.okey) !== null);
    if (k < 0) return null;
    m = addTo(m, left[k], h.okey);
    left = left.filter((_, i) => i !== k);
  }
  if (!m || left.length) return null;
  const table = h.table.slice();
  table[mi] = m;
  const racks = h.racks.slice();
  racks[p] = rack.filter((t) => !ts.includes(t));
  return { ...h, table, racks, must: h.must !== null && ts.includes(h.must) ? null : h.must, laid: h.laid + ts.length };
}

/** What throwing t would cost (0 if nothing). */
export function throwCost(h: Hand, t: Tile): number {
  const p = h.turn;
  if (h.racks[p].length === 1) return 0;
  return isWild(t, h.okey) || fitsTable(h.table, t, h.okey) >= 0 ? PENALTY : 0;
}

export function discard(h: Hand, t: Tile): Hand | null {
  if (h.phase !== "play" || h.must !== null) return null;
  const p = h.turn;
  const rack = h.racks[p];
  if (!rack.includes(t)) return null;
  const cost = throwCost(h, t);
  const racks = h.racks.slice();
  racks[p] = rack.filter((x) => x !== t);
  const piles = h.piles.slice();
  piles[p] = [...piles[p], t];
  const pen = h.pen.slice();
  pen[p] += cost;
  const base: Hand = { ...h, racks, piles, pen };
  if (!racks[p].length) return goOut(base, p, t);
  if (!h.stack.length) return stackOut(base);
  return { ...base, turn: next(p), phase: "draw", must: null, laid: 0, fresh: false, back: null };
}

function stackOut(h: Hand): Hand {
  // nobody finished: everyone counts what they still hold (the okey salonu rule), never opened = 202
  const delta = h.pen.map((x, i) => x + (h.opened[i] ? handSum(h.racks[i], h.okey) * (h.opened[i] === "pairs" ? 2 : 1) : 202));
  return { ...h, phase: "over", over: { winner: -1, kind: "stack", tile: null, delta, left: h.racks.map((r) => r.slice()) } };
}

function goOut(h: Hand, w: number, t: Tile): Hand {
  const wild = isWild(t, h.okey);
  const pairs = h.opened[w] === "pairs";
  let kind: End;
  if (h.fresh) kind = wild ? "handOkey" : "hand";
  else if (pairs) kind = wild ? "pairsOkey" : "pairs";
  else kind = wild ? "okey" : "normal";
  const mult = kind === "pairsOkey" ? 4 : kind === "okey" || kind === "pairs" ? 2 : 1;
  const delta = [0, 1, 2, 3].map((i) => h.pen[i] + base(i));
  function base(i: number): number {
    if (i === w) return kind === "hand" ? -202 : kind === "handOkey" ? -404 : -101 * mult;
    if (kind === "hand" || kind === "handOkey") return kind === "hand" ? 404 : 808;
    const op = h.opened[i];
    if (!op) return mult === 1 ? 202 : 404;
    return handSum(h.racks[i], h.okey) * mult * (op === "pairs" ? 2 : 1);
  }
  return { ...h, phase: "over", over: { winner: w, kind, tile: t, delta, left: h.racks.map((r) => r.slice()) } };
}

/* ------------------------------ the match ------------------------------ */

export function newMatch(length = DEFAULT_LENGTH, teams = false, rnd: () => number = Math.random, starter = Math.floor(rnd() * 4)): Match {
  return { hand: deal(rnd, starter), scores: [0, 0, 0, 0], length, handNo: 1, teams, over: false };
}

/** The match after a hand step (the hand's score added when it ends). */
export function step(m: Match, h: Hand | null): Match | null {
  if (!h || m.over) return null;
  let scores = m.scores;
  if (h.over && !m.hand.over) {
    const d = h.over.delta.slice();
    if (m.teams && h.over.winner >= 0) d[partner(h.over.winner)] = h.pen[partner(h.over.winner)];
    h = { ...h, over: { ...h.over, delta: d } };
    scores = scores.map((s, i) => s + d[i]);
  }
  const over = !!h.over && m.handNo >= m.length;
  return { ...m, hand: h, scores, over };
}

export function nextHand(m: Match, rnd: () => number = Math.random): Match {
  return { ...m, hand: deal(rnd, next(m.hand.starter)), handNo: m.handNo + 1 };
}

/** Team totals (you + Pip, Hops + Shelly), or each player's own. */
export function totals(m: Pick<Match, "scores" | "teams">): number[] {
  return m.teams ? [m.scores[0] + m.scores[2], m.scores[1] + m.scores[3]] : m.scores.slice();
}

/** Who wins: the players (or teams, 0 = you and Pip) with the lowest total. */
export function leaders(m: Pick<Match, "scores" | "teams">, among?: number[]): number[] {
  const t = totals(m);
  const ids = among ?? t.map((_, i) => i);
  const lo = Math.min(...ids.map((i) => t[i]));
  return ids.filter((i) => t[i] === lo);
}

/* ------------------------------ Hops and his friends ------------------------------ */

export type Move = { draw: "stack" | "pile" } | { untake: true } | { lay: Tile[][] } | { add: number; ts: Tile[] } | { discard: Tile };

export function apply(h: Hand, mv: Move): Hand | null {
  if ("draw" in mv && mv.draw) return draw(h, mv.draw);
  if ("untake" in mv) return untake(h);
  if ("lay" in mv) return Array.isArray(mv.lay) && mv.lay.every(Array.isArray) ? lay(h, mv.lay.map((m) => m.map(Number))) : null;
  if ("add" in mv) return Array.isArray(mv.ts) ? add(h, Number(mv.add), mv.ts.map(Number)) : null;
  if ("discard" in mv) return discard(h, Number(mv.discard));
  return null;
}

/** What a bot would open with now, or null. */
function botOpening(h: Hand, p: number, level: Level, rnd: () => number): Tile[][] | null {
  const rack = h.racks[p];
  const sets = bestSets(rack, h.okey);
  const usedS = sets.melds.flat().length;
  if (usedS === rack.length) {
    // every tile fits: keep the lowest one back to throw
    const lowest = sets.melds.flat().reduce((a, t) => (handValue(t, h.okey) < handValue(a, h.okey) && !isWild(t, h.okey) ? t : a));
    const again = bestSets(
      rack.filter((t) => t !== lowest),
      h.okey,
    );
    if (again.points >= OPEN_AT || again.melds.flat().length === rack.length - 1) return again.melds;
  } else if (sets.points >= OPEN_AT || usedS === rack.length - 1) {
    if (h.must !== null && !sets.melds.flat().includes(h.must)) {
      const w = openingWith(rack, h.must, h.okey);
      return w;
    }
    return sets.melds;
  }
  const prs = bestPairs(rack, h.okey);
  const cut = level === "easy" ? 7 : h.stack.length <= 8 ? PAIRS_AT : 6;
  if (prs.length >= cut || (h.must !== null && prs.length >= PAIRS_AT)) {
    const take = prs.slice(0, Math.min(prs.length, rack.length - 1 >> 1));
    if (take.flat().length >= rack.length) take.pop();
    if (take.length >= PAIRS_AT && (h.must === null || take.flat().includes(h.must))) return take;
  }
  void rnd;
  return null;
}

/** The tile a bot throws. */
function botThrow(h: Hand, p: number, level: Level, rnd: () => number): Tile {
  const rack = h.racks[p];
  if (rack.length === 1) return rack[0];
  const ok = rack.filter((t) => throwCost(h, t) === 0);
  const pool = ok.length ? ok : rack.filter((t) => !isWild(t, h.okey)).length ? rack.filter((t) => !isWild(t, h.okey)) : rack;
  if (level === "easy" && rnd() < 0.35) return pool[Math.floor(rnd() * pool.length)];
  const op = h.opened[p];
  const keep = (rest: Tile[]) =>
    op === "pairs" || (!op && bestPairs(rack, h.okey).length >= 5)
      ? bestPairs(rest, h.okey).length * 30
      : bestSets(rest, h.okey, !!op).points + near(rest, h.okey) * (level === "hard" ? 4 : 2);
  const seen = new Set<string>();
  let best = pool[0];
  let bestV = -Infinity;
  for (const t of pool) {
    const k = isWild(t, h.okey) ? "w" : String(faceOf(t, h.okey));
    if (seen.has(k)) continue;
    seen.add(k);
    const rest = rack.filter((x) => x !== t);
    // keep what makes melds; throw high tiles (they cost the most if the hand ends)
    let v = keep(rest) + handValue(t, h.okey) * (op ? 1 : 0.6);
    // Hard won't feed the next player a tile they've been taking
    if (level === "hard" && h.opened[next(p)] && canUseQuick(h, next(p), t)) v -= 40;
    if (v > bestV) {
      bestV = v;
      best = t;
    }
  }
  return best;
}

/** Tiles close to a meld: pairs of the same number or neighbours in a colour. */
function near(ts: Tile[], okey: number): number {
  let n = 0;
  const real = ts.filter((t) => !isWild(t, okey)).map((t) => faceOf(t, okey));
  for (let i = 0; i < real.length; i++)
    for (let j = i + 1; j < real.length; j++) {
      const a = real[i];
      const b = real[j];
      if (a === b) continue;
      if (a % 13 === b % 13 || (colorOf(a) === colorOf(b) && Math.abs((a % 13) - (b % 13)) <= 2)) n++;
    }
  return n;
}

function canUseQuick(h: Hand, p: number, t: Tile) {
  return h.table.some((m) => addTo(m, t, h.okey) !== null);
}

/** The next single move for a bot at p. */
export function botStep(h: Hand, p: number, level: Level, rnd: () => number = Math.random): Move | null {
  if (h.phase === "over" || h.turn !== p) return null;
  if (h.phase === "draw") {
    const q = prev(p);
    const t = h.piles[q][h.piles[q].length - 1];
    const notice = level === "easy" ? rnd() < 0.5 : true;
    if (t !== undefined && t !== h.back && notice && canUse(h, p, t)) {
      // once open, a tile only worth taking if it doesn't break up the hand for a run
      return { draw: "pile" };
    }
    if (!h.stack.length) return null;
    return { draw: "stack" };
  }
  const rack = h.racks[p];
  const op = h.opened[p];
  if (!op) {
    const o = botOpening(h, p, level, rnd);
    if (o && lay(h, o)) return { lay: o };
    if (h.must !== null) return { untake: true };
    return { discard: botThrow(h, p, level, rnd) };
  }
  // a tile taken from the pile goes on the table first
  if (h.must !== null) {
    const mi = fitsTable(h.table, h.must, h.okey);
    if (mi >= 0) return { add: mi, ts: [h.must] };
    const m = op === "pairs" ? rack.filter((r) => r !== h.must).find((r) => makeMeld([r, h.must!], h.okey, ["pair"])) : undefined;
    if (m !== undefined) return { lay: [[m, h.must]] };
    const mw = op === "sets" ? meldWith(rack, h.must, h.okey) : null;
    if (mw && mw.length < rack.length) return { lay: [mw] };
    return { untake: true };
  }
  // open: lay new melds, then add to the table, keeping one tile to throw
  if (op === "sets") {
    const b = bestSets(rack, h.okey, true);
    let ms = b.melds.filter((m) => m.length);
    if (ms.flat().length >= rack.length) {
      const all = ms.flat();
      const lowest = all.filter((t) => !isWild(t, h.okey)).sort((a, c) => handValue(a, h.okey) - handValue(c, h.okey))[0] ?? all[0];
      ms = bestSets(
        rack.filter((t) => t !== lowest),
        h.okey,
        true,
      ).melds;
    }
    if (ms.length && !(level === "easy" && rnd() < 0.2)) {
      const nx = lay(h, ms);
      if (nx) return { lay: ms };
    }
  } else {
    const prs = bestPairs(rack, h.okey);
    while (prs.length && prs.flat().length >= rack.length) prs.pop();
    if (prs.length && lay(h, prs)) return { lay: prs };
  }
  if (rack.length > 1)
    for (const t of rack) {
      const mi = fitsTable(h.table, t, h.okey);
      if (mi >= 0 && !(level === "easy" && rnd() < 0.25)) return { add: mi, ts: [t] };
    }
  if (h.must !== null) return { untake: true };
  return { discard: botThrow(h, p, level, rnd) };
}

/** A bot's whole turn from here (for the table and the tests). */
export function botTurn(h0: Hand, p: number, level: Level, rnd: () => number = Math.random): { moves: Move[]; hand: Hand } {
  let h = h0;
  const moves: Move[] = [];
  for (let k = 0; k < 40 && h.phase !== "over" && h.turn === p; k++) {
    const mv = botStep(h, p, level, rnd);
    const nh = mv ? apply(h, mv) : null;
    if (!mv || !nh) break;
    moves.push(mv);
    h = nh;
  }
  return { moves, hand: h };
}

/* ------------------------------ laying the rack out ------------------------------ */

/** The rack in melds (runs and sets, or pairs) and then the rest by colour and number. */
export function arrange(rack: Tile[], okey: number, by: "sets" | "pairs" = "sets"): Tile[][] {
  const ms = by === "pairs" ? bestPairs(rack, okey) : bestSets(rack, okey, true).melds;
  const used = new Set(ms.flat());
  const rest = rack.filter((t) => !used.has(t)).sort((a, b) => sortKey(a, okey) - sortKey(b, okey));
  return [...ms, ...(rest.length ? [rest] : [])];
}

/** A hint for p's turn now. */
export type Advice =
  | { k: "pile"; t: Tile }
  | { k: "stack" }
  | { k: "open"; melds: Tile[][]; points: number; pairs: boolean }
  | { k: "lay"; melds: Tile[][] }
  | { k: "add"; t: Tile; mi: number }
  | { k: "throw"; t: Tile; why: "loose" | "high" | "keep" }
  | { k: "untake" };

export function advise(h: Hand, p: number): Advice | null {
  if (h.phase === "over" || h.turn !== p) return null;
  const mv = botStep(h, p, "hard", () => 0.99);
  if (!mv) return null;
  if ("draw" in mv) {
    if (mv.draw === "pile") {
      const q = prev(p);
      return { k: "pile", t: h.piles[q][h.piles[q].length - 1] };
    }
    return { k: "stack" };
  }
  if ("untake" in mv) return { k: "untake" };
  if ("lay" in mv) {
    if (!h.opened[p]) {
      const pairs = makeMeld(mv.lay[0], h.okey)?.kind === "pair";
      return { k: "open", melds: mv.lay, points: pairs ? 0 : mv.lay.reduce((a, m) => a + meldPoints(makeMeld(m, h.okey)!), 0), pairs };
    }
    return { k: "lay", melds: mv.lay };
  }
  if ("add" in mv) return { k: "add", t: mv.ts[0], mi: mv.add };
  if (!("discard" in mv)) return null;
  const t = mv.discard;
  const rest = h.racks[p].filter((x) => x !== t);
  const inMeld = bestSets(h.racks[p], h.okey).melds.flat().includes(t);
  return { k: "throw", t, why: inMeld ? "keep" : bestSets(rest, h.okey).points === bestSets(h.racks[p], h.okey).points && handValue(t, h.okey) >= 9 ? "high" : "loose" };
}
