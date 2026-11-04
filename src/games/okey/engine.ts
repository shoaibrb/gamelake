/**
 * Okey, the Turkish tile game, for four players: you (0) and, going round to the right as Okey does,
 * Hops (1), Pip (2) and Shelly (3).
 *
 * Tiles 0–103 are the numbered tiles, two of each: face = t % 52, colour = floor(face / 13)
 * (0 red, 1 yellow, 2 blue, 3 black), number = face % 13 + 1. Tiles 104 and 105 are the two false jokers
 * (sahte okey). After the deal the indicator (gösterge) is turned up; the tile one higher in its colour
 * (13 → 1) is the okey, and both copies of it are wild. The false jokers stand for the okey's own face.
 *
 * The starting player gets 15 tiles and opens by discarding; everyone else gets 14. On a turn you take the
 * top of the middle stack or the tile the player before you just threw, then throw one. You finish when
 * 14 tiles make runs (3+ in a row, one colour; 1 can follow 13) and groups (3–4 of a number in different
 * colours), or seven pairs, by laying the 15th tile on the stack. The hand is a draw when the stack runs out.
 *
 * Scoring (the okey salonu "puan" game): everyone starts with 20 points (10 for a short game). When someone
 * finishes, every other player loses 2; 4 if they finished by throwing the okey or with seven pairs, 8 for
 * both. Showing the indicator's twin on your first turn costs every other player 1. The game ends when
 * someone reaches 0: the highest score wins.
 */

export type Tile = number;
export type Level = "easy" | "medium" | "hard";
export type Finish = "normal" | "okey" | "pairs" | "pairsOkey";
export type From = "stack" | "pile";

export const TILE_COUNT = 106;
/** Points every other player loses when someone finishes this way. */
export const LOSE: Record<Finish, number> = { normal: 2, okey: 4, pairs: 4, pairsOkey: 8 };
export const SHOW_COST = 1;
export const START_POINTS = 20;
export const SHORT_POINTS = 10;

export const isFalse = (t: Tile) => t >= 104;
export const colorOf = (f: number) => Math.floor(f / 13);
/** 1–13 */
export const numOf = (f: number) => (f % 13) + 1;
/** The okey's face for an indicator tile. */
export const okeyOf = (indicator: Tile) => {
  const f = indicator % 52;
  return colorOf(f) * 13 + (((f % 13) + 1) % 13);
};
/** One of the two wild tiles. */
export const isWild = (t: Tile, okey: number) => t < 104 && t % 52 === okey;
/** The face a tile shows in a set (a false joker shows the okey's face). */
export const faceOf = (t: Tile, okey: number) => (t >= 104 ? okey : t % 52);
export const next = (p: number) => (p + 1) % 4;
export const prev = (p: number) => (p + 3) % 4;

export type HandOver = {
  /** -1 when the stack ran out. */
  winner: number;
  kind: Finish | "stack";
  /** The tile laid on the stack to finish. */
  tile: Tile | null;
  lose: number;
  /** The finishing 14 tiles. */
  rack: Tile[];
};

export type Hand = {
  racks: Tile[][];
  /** The middle stack, drawn from the end. */
  stack: Tile[];
  /** piles[p]: what p has thrown, the top is last. The next player may take the top. */
  piles: Tile[][];
  indicator: Tile;
  okey: number;
  turn: number;
  phase: "draw" | "discard" | "over";
  starter: number;
  /** Turns each player has finished (0: still on the first, when the indicator may be shown). */
  turns: number[];
  /** Who showed the indicator's twin, or -1. */
  shown: number;
  /** Tiles each player took from a pile (everyone sees those). */
  took: Tile[][];
  over: HandOver | null;
};

export type Match = {
  hand: Hand;
  scores: number[];
  start: number;
  handNo: number;
  over: boolean;
};

export function shuffle<T>(a: T[], rnd: () => number) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function deal(rnd: () => number = Math.random, starter = 0): Hand {
  const all = shuffle(
    Array.from({ length: TILE_COUNT }, (_, i) => i),
    rnd,
  );
  // the indicator is never a false joker
  const ii = all.findIndex((t) => !isFalse(t));
  const indicator = all.splice(ii, 1)[0];
  const racks: Tile[][] = [[], [], [], []];
  for (let p = 0; p < 4; p++) {
    const n = p === starter ? 15 : 14;
    racks[p] = all.splice(0, n);
  }
  return {
    racks,
    stack: all,
    piles: [[], [], [], []],
    indicator,
    okey: okeyOf(indicator),
    turn: starter,
    phase: "discard",
    starter,
    turns: [0, 0, 0, 0],
    shown: -1,
    took: [[], [], [], []],
    over: null,
  };
}

/** The indicator's twin in p's rack, if p may still show it. */
export function showable(h: Hand, p: number): Tile | null {
  if (h.phase === "over" || h.turn !== p || h.turns[p] > 0 || h.shown >= 0) return null;
  const f = h.indicator % 52;
  return h.racks[p].find((t) => t < 104 && t % 52 === f) ?? null;
}

export function show(h: Hand, p: number): Hand | null {
  if (showable(h, p) === null) return null;
  return { ...h, shown: p };
}

export function canTakePile(h: Hand): boolean {
  return h.phase === "draw" && h.piles[prev(h.turn)].length > 0;
}

export function draw(h: Hand, from: From): Hand | null {
  if (h.phase !== "draw") return null;
  const p = h.turn;
  if (from === "stack") {
    if (!h.stack.length) return null;
    const stack = h.stack.slice();
    const t = stack.pop()!;
    const racks = h.racks.slice();
    racks[p] = [...racks[p], t];
    return { ...h, stack, racks, phase: "discard" };
  }
  const q = prev(p);
  if (!h.piles[q].length) return null;
  const piles = h.piles.slice();
  piles[q] = piles[q].slice();
  const t = piles[q].pop()!;
  const racks = h.racks.slice();
  racks[p] = [...racks[p], t];
  const took = h.took.slice();
  took[p] = [...took[p], t];
  return { ...h, piles, racks, took, phase: "discard" };
}

export function discard(h: Hand, t: Tile): Hand | null {
  if (h.phase !== "discard") return null;
  const p = h.turn;
  const i = h.racks[p].indexOf(t);
  if (i < 0 || h.racks[p].length !== 15) return null;
  const racks = h.racks.slice();
  racks[p] = racks[p].filter((x) => x !== t);
  const piles = h.piles.slice();
  piles[p] = [...piles[p], t];
  const turns = h.turns.slice();
  turns[p]++;
  if (!h.stack.length)
    return { ...h, racks, piles, turns, phase: "over", over: { winner: -1, kind: "stack", tile: null, lose: 0, rack: [] } };
  return { ...h, racks, piles, turns, turn: next(p), phase: "draw" };
}

/** How throwing `t` from this 15-tile rack finishes the hand, or null if the other 14 don't make sets. */
export function finishKind(rack: Tile[], t: Tile, okey: number, memo?: Map<string, boolean>): Finish | null {
  if (rack.length !== 15 || !rack.includes(t)) return null;
  const rest = rack.filter((x) => x !== t);
  const wild = isWild(t, okey);
  if (isPairs(rest, okey)) return wild ? "pairsOkey" : "pairs";
  if (isSets(rest, okey, memo)) return wild ? "okey" : "normal";
  return null;
}

/** Every tile p could finish with, best first. */
export function finishes(rack: Tile[], okey: number): { t: Tile; kind: Finish }[] {
  if (rack.length !== 15) return [];
  const out: { t: Tile; kind: Finish }[] = [];
  const seen = new Set<string>();
  const memo = new Map<string, boolean>();
  for (const t of rack) {
    const k = isWild(t, okey) ? "w" : String(faceOf(t, okey)) + (isFalse(t) ? "f" : "");
    if (seen.has(k)) continue;
    seen.add(k);
    const kind = finishKind(rack, t, okey, memo);
    if (kind) out.push({ t, kind });
  }
  return out.sort((a, b) => LOSE[b.kind] - LOSE[a.kind]);
}

export function finish(h: Hand, t: Tile): Hand | null {
  if (h.phase !== "discard") return null;
  const p = h.turn;
  const kind = finishKind(h.racks[p], t, h.okey);
  if (!kind) return null;
  const rest = h.racks[p].filter((x) => x !== t);
  const racks = h.racks.slice();
  racks[p] = rest;
  return {
    ...h,
    racks,
    turns: h.turns.map((n, i) => (i === p ? n + 1 : n)),
    phase: "over",
    over: { winner: p, kind, tile: t, lose: LOSE[kind], rack: rest },
  };
}

/* ------------------------------ the match ------------------------------ */

export function newMatch(start = START_POINTS, rnd: () => number = Math.random, starter = Math.floor(rnd() * 4)): Match {
  return { hand: deal(rnd, starter), scores: [start, start, start, start], start, handNo: 1, over: false };
}

/** Apply a step to the hand, and the points it costs (indicator shown, hand finished). */
export function step(m: Match, h: Hand | null): Match | null {
  if (!h || m.over) return null;
  let scores = m.scores;
  if (h.shown >= 0 && m.hand.shown < 0)
    scores = scores.map((s, i) => (i === h.shown ? s : s - SHOW_COST));
  if (h.over && !m.hand.over && h.over.winner >= 0) {
    const w = h.over.winner;
    const lose = h.over.lose;
    scores = scores.map((s, i) => (i === w ? s : s - lose));
  }
  const over = !!h.over && scores.some((s) => s <= 0);
  return { ...m, hand: h, scores, over };
}

export function nextHand(m: Match, rnd: () => number = Math.random): Match {
  return { ...m, hand: deal(rnd, next(m.hand.starter)), handNo: m.handNo + 1 };
}

/** Players with the most points (several on a tie). */
export function leaders(scores: number[], among = [0, 1, 2, 3]): number[] {
  const hi = Math.max(...among.map((i) => scores[i]));
  return among.filter((i) => scores[i] === hi);
}

/* ------------------------------ sets ------------------------------ */

/** Search order: by number, then colour, so the lowest tile left starts any run it's in. */
const ORDER: number[] = [];
for (let n = 0; n < 13; n++) for (let c = 0; c < 4; c++) ORDER.push(c * 13 + n);

type Counts = { cnt: Uint8Array; J: number };

export function countsOf(tiles: Tile[], okey: number): Counts {
  const cnt = new Uint8Array(52);
  let J = 0;
  for (const t of tiles) {
    if (isWild(t, okey)) J++;
    else cnt[faceOf(t, okey)]++;
  }
  return { cnt, J };
}

/** A memo key for a search state: the counts as two base-3 numbers, then J and `extra`. */
function keyOf(cnt: Uint8Array, J: number, extra = 0): string {
  let a = 0;
  let b = 0;
  for (let i = 0; i < 26; i++) a = a * 3 + cnt[i];
  for (let i = 26; i < 52; i++) b = b * 3 + cnt[i];
  return `${a * 9 + J * 3 + extra}:${b}`;
}

/** A meld: faces in order, -1 for a wild tile; `run` or group. */
type Meld = { faces: number[]; run: boolean };

/**
 * Every meld containing face f (already taken out of cnt) as its lowest tile in search order. Calls
 * back with cnt reduced by the meld's other tiles; `cap` is how many more wild tiles it could take (0–2).
 * Return true from the callback to stop.
 */
function melds(
  cnt: Uint8Array,
  J: number,
  f: number,
  cb: (real: number, j: number, cap: number, m: Meld) => boolean | void,
): boolean {
  const c = colorOf(f);
  const n = f % 13;
  const P = n + 1;
  const faces: number[] = [];
  const capRun = (s: number, e: number) => {
    const down = e === 14 ? s - 2 : s - 1;
    const up = e === 14 ? 0 : (s === 1 ? 13 : 14) - e;
    return Math.min(2, down + up);
  };
  // runs going up from f, with wild tiles below it
  const up = (s: number, e: number, j: number, real: number): boolean => {
    if (e - s + 1 >= 3 && cb(real, j, capRun(s, e), { faces: faces.slice(), run: true })) return true;
    const q = e + 1;
    if (q > 14 || (q === 14 && s === 1)) return false;
    const fq = c * 13 + ((q - 1) % 13);
    if (cnt[fq] > 0) {
      cnt[fq]--;
      faces.push(fq);
      const stop = up(s, q, j, real + 1);
      faces.pop();
      cnt[fq]++;
      if (stop) return true;
    }
    if (j < J) {
      faces.push(-1);
      const stop = up(s, q, j + 1, real);
      faces.pop();
      if (stop) return true;
    }
    return false;
  };
  for (let jb = 0; jb <= Math.min(J, P - 1); jb++) {
    faces.length = 0;
    for (let k = 0; k < jb; k++) faces.push(-1);
    faces.push(f);
    if (up(P - jb, P, jb, 1)) return true;
  }
  // a 1 after the 13: runs going down from it
  if (n === 0) {
    const down = (s: number, j: number, real: number): boolean => {
      if (14 - s + 1 >= 3 && cb(real, j, capRun(s, 14), { faces: faces.slice().reverse(), run: true })) return true;
      const q = s - 1;
      if (q < 2) return false;
      const fq = c * 13 + (q - 1);
      if (cnt[fq] > 0) {
        cnt[fq]--;
        faces.push(fq);
        const stop = down(q, j, real + 1);
        faces.pop();
        cnt[fq]++;
        if (stop) return true;
      }
      if (j < J) {
        faces.push(-1);
        const stop = down(q, j + 1, real);
        faces.pop();
        if (stop) return true;
      }
      return false;
    };
    faces.length = 0;
    faces.push(f);
    if (down(14, 0, 1)) return true;
  }
  // groups: the same number in other colours
  const others: number[] = [];
  for (let k = 0; k < 4; k++) if (k !== c && cnt[k * 13 + n] > 0) others.push(k * 13 + n);
  for (let mask = 0; mask < 1 << others.length; mask++) {
    const pick = others.filter((_, i) => mask & (1 << i));
    for (let j = 0; j <= J; j++) {
      const size = 1 + pick.length + j;
      if (size < 3) continue;
      if (size > 4) break;
      for (const g of pick) cnt[g]--;
      const stop = cb(1 + pick.length, j, 4 - size, { faces: [f, ...pick, ...Array(j).fill(-1)], run: false });
      for (const g of pick) cnt[g]++;
      if (stop) return true;
    }
  }
  return false;
}

/** Can every tile be laid in runs and groups (wild tiles anywhere)? Pass one `memo` to several checks of racks with the same okey. */
export function isSets(tiles: Tile[], okey: number, memo = new Map<string, boolean>()): boolean {
  const { cnt, J } = countsOf(tiles, okey);
  const go = (from: number, J: number, cap: number): boolean => {
    let i = from;
    while (i < 52 && !cnt[ORDER[i]]) i++;
    if (i === 52) return J <= cap;
    const key = keyOf(cnt, J, cap);
    const hit = memo.get(key);
    if (hit !== undefined) return hit;
    const f = ORDER[i];
    cnt[f]--;
    const ok = melds(cnt, J, f, (_r, j, c) => go(i, J - j, Math.min(2, cap + c)));
    cnt[f]++;
    memo.set(key, ok);
    return ok;
  };
  return go(0, J, 0);
}

/** Seven pairs of the same tile; a wild tile pairs with anything. */
export function isPairs(tiles: Tile[], okey: number): boolean {
  if (tiles.length !== 14) return false;
  const { cnt, J } = countsOf(tiles, okey);
  let singles = 0;
  for (let f = 0; f < 52; f++) if (cnt[f] === 1) singles++;
  return singles <= J && (J - singles) % 2 === 0;
}

/* ------------------------------ how good a rack is ------------------------------ */

const MELD_TILE = 10;
const WILD_LEFT = 9;
const LOOSE = 0.5;

/**
 * Scores racks for Hops and his friends. `live[f]`: copies of face f that could still turn up (not in this rack,
 * and for a careful player not already seen on the table). Runs and groups score 10 a tile, near-sets
 * (two of a run or group) by how many tiles could still complete them, and seven pairs on their own scale.
 */
export class Judge {
  memo = new Map<string, number>();
  constructor(
    public okey: number,
    public live: Int8Array,
  ) {}

  private pairVal(...need: number[]) {
    let outs = 0;
    for (const f of need) outs += Math.max(0, this.live[f]);
    return outs === 0 ? 1 : 4 + Math.min(outs, 4);
  }

  /** The two-tile near-sets f could start with a later tile (f taken out of cnt). */
  private partials(cnt: Uint8Array, f: number, cb: (u: number, v: number) => void) {
    const c = colorOf(f);
    const n = f % 13;
    const P = n + 1;
    const at = (q: number) => c * 13 + ((q - 1) % 13);
    const need = (...qs: number[]) => qs.filter((q) => q >= 1 && q <= 14).map(at);
    if (P + 1 <= 13 && cnt[at(P + 1)]) cb(at(P + 1), this.pairVal(...need(P - 1, P + 2)));
    if (P + 2 <= 13 && cnt[at(P + 2)]) cb(at(P + 2), this.pairVal(...need(P + 1)));
    if (n === 0) {
      if (cnt[at(13)]) cb(at(13), this.pairVal(at(12)));
      if (cnt[at(12)]) cb(at(12), this.pairVal(at(13)));
    }
    for (let k = c + 1; k < 4; k++) {
      const g = k * 13 + n;
      if (!cnt[g]) continue;
      const rest = [0, 1, 2, 3].filter((x) => x !== c && x !== k).map((x) => x * 13 + n);
      cb(g, this.pairVal(...rest));
    }
  }

  runs(cnt: Uint8Array, J: number, from = 0): number {
    let i = from;
    while (i < 52 && !cnt[ORDER[i]]) i++;
    if (i === 52) return J * WILD_LEFT;
    const key = keyOf(cnt, J);
    const hit = this.memo.get(key);
    if (hit !== undefined) return hit;
    const f = ORDER[i];
    cnt[f]--;
    let best = LOOSE + this.runs(cnt, J, i);
    this.partials(cnt, f, (u, v) => {
      cnt[u]--;
      best = Math.max(best, v + this.runs(cnt, J, i));
      cnt[u]++;
    });
    melds(cnt, J, f, (real, j) => {
      best = Math.max(best, real * MELD_TILE + this.runs(cnt, J - j, i));
    });
    cnt[f]++;
    this.memo.set(key, best);
    return best;
  }

  pairs(cnt: Uint8Array, J: number): number {
    let pairs = 0;
    const singles: number[] = [];
    for (let f = 0; f < 52; f++) {
      if (cnt[f] >= 2) pairs++;
      else if (cnt[f] === 1) singles.push(f);
    }
    const cover = Math.min(J, singles.length);
    const done = pairs + cover + Math.floor((J - cover) / 2);
    let v = done * 18;
    // the singles left: worth a little if their twin can still come
    const left = singles.length - cover;
    if (left > 0) v += singles.filter((f) => this.live[f] > 0).length * (left / singles.length) * 2;
    return v;
  }

  score(tiles: Tile[]): number {
    const { cnt, J } = countsOf(tiles, this.okey);
    return Math.max(this.runs(cnt, J), this.pairs(cnt, J));
  }
}

/** Copies of each face that could still come: two, less those in `rack` and in `seen`. */
export function liveOf(rack: Tile[], okey: number, seen: Tile[] = []): Int8Array {
  const live = new Int8Array(52).fill(2);
  for (const t of [...rack, ...seen]) if (!isWild(t, okey)) live[faceOf(t, okey)]--;
  // the okey's face is the two false jokers; the real tiles of that face are wild
  return live;
}

/** Everything p has seen on the table: every thrown tile, the indicator, the shown twin. */
export function seenBy(h: Hand): Tile[] {
  const s: Tile[] = [h.indicator];
  for (const pile of h.piles) s.push(...pile);
  return s;
}

/* ------------------------------ Hops and his friends ------------------------------ */

type Plan = { t: Tile; v: number; base: number; feed: number };

/** How much `t` would help the next player, judged by what they've taken from piles. */
function feedRisk(h: Hand, p: number, t: Tile): number {
  if (isFalse(t)) return 0;
  const q = next(p);
  const f = t % 52;
  let r = 0;
  for (const u of h.took[q]) {
    if (isWild(u, h.okey)) continue;
    const g = faceOf(u, h.okey);
    if (g === f) r += 3;
    else if (colorOf(g) === colorOf(f) && Math.abs((g % 13) - (f % 13)) <= 2) r += 5;
    else if (g % 13 === f % 13) r += 5;
  }
  // tiles the next player let go by before (they didn't take the same face) are safer
  for (const u of h.piles[p]) if (!isWild(u, h.okey) && faceOf(u, h.okey) === f) r -= 1;
  for (const u of h.piles[q]) if (!isWild(u, h.okey) && faceOf(u, h.okey) === f) r -= 2;
  return r;
}

function judgeFor(h: Hand, p: number, level: Level, extra: Tile[] = []) {
  const rack = [...h.racks[p], ...extra];
  return new Judge(h.okey, liveOf(rack, h.okey, level === "hard" ? seenBy(h) : []));
}

/** Discard options for a 15-tile rack, best first. */
export function plans(h: Hand, p: number, level: Level, rnd: () => number = Math.random): Plan[] {
  const rack = h.racks[p];
  const j = judgeFor(h, p, level);
  const done = new Map<string, Plan>();
  for (const t of rack) {
    const k = isWild(t, h.okey) ? "w" : isFalse(t) ? "f" : String(t % 52);
    if (done.has(k)) continue;
    const base = j.score(rack.filter((x) => x !== t));
    const feed = level === "easy" ? 0 : feedRisk(h, p, t) * (level === "hard" ? 1 : 0.5);
    const noise = level === "easy" ? rnd() * 26 : level === "medium" ? rnd() * 6 : 0;
    // never throw a wild tile away
    const wild = isWild(t, h.okey) ? 60 : 0;
    done.set(k, { t, base, feed, v: base - feed + noise - wild });
  }
  return [...done.values()].sort((a, b) => b.v - a.v);
}

export type BotTurn = { show?: boolean; draw?: From; finish?: Tile; discard?: Tile };

/** One step of a bot's turn: show the twin, draw, then finish or throw. */
export function botStep(h: Hand, p: number, level: Level, rnd: () => number = Math.random): BotTurn | null {
  if (h.phase === "over" || h.turn !== p) return null;
  if (showable(h, p) !== null && (level !== "easy" || rnd() < 0.7)) return { show: true };
  if (h.phase === "draw") return { draw: botDraw(h, p, level, rnd) };
  const fin = finishes(h.racks[p], h.okey);
  if (fin.length) return { finish: fin[0].t };
  return { discard: plans(h, p, level, rnd)[0].t };
}

export function botDraw(h: Hand, p: number, level: Level, rnd: () => number = Math.random): From {
  const pile = h.piles[prev(p)];
  if (!pile.length) return "stack";
  if (!h.stack.length) return "pile";
  const t = pile[pile.length - 1];
  const with15 = [...h.racks[p], t];
  if (finishes(with15, h.okey).length) return "pile";
  if (isWild(t, h.okey)) return "pile";
  if (!related(h.racks[p], t, h.okey)) return "stack";
  const j = judgeFor(h, p, level, [t]);
  const now = j.score(h.racks[p]);
  let best = -Infinity;
  for (const x of h.racks[p]) best = Math.max(best, j.score(with15.filter((y) => y !== x)));
  const gain = best - now;
  if (level === "easy") return gain >= 12 && rnd() < 0.5 ? "pile" : "stack";
  return gain >= (level === "hard" ? 4 : 8) ? "pile" : "stack";
}

/** Could t join anything in the rack (same colour within two, or the same number)? Wild tiles join anything. */
function related(rack: Tile[], t: Tile, okey: number): boolean {
  const f = faceOf(t, okey);
  return rack.some((x) => {
    if (isWild(x, okey)) return true;
    const g = faceOf(x, okey);
    if (g % 13 === f % 13) return true;
    if (colorOf(g) !== colorOf(f)) return false;
    const d = Math.abs((g % 13) - (f % 13));
    return d <= 2 || d >= 11;
  });
}

/* ------------------------------ laying a rack out ------------------------------ */

export type Layout = { melds: Tile[][]; near: Tile[][]; loose: Tile[] };

/**
 * The rack in sets: runs and groups first (`prefer` breaks ties), then near-sets, then the rest by colour
 * and number. Wild tiles sit in the place they fill.
 */
export function arrange(tiles: Tile[], okey: number, prefer: "runs" | "groups" = "runs"): Layout {
  const { cnt, J } = countsOf(tiles, okey);
  type Choice = { k: "loose" } | { k: "near"; u: number } | { k: "meld"; m: Meld; j: number };
  const memo = new Map<string, { v: number; ch: Choice | null }>();
  const go = (from: number, J: number): number => {
    let i = from;
    while (i < 52 && !cnt[ORDER[i]]) i++;
    if (i === 52) return 0;
    const key = keyOf(cnt, J);
    const hit = memo.get(key);
    if (hit) return hit.v;
    const f = ORDER[i];
    cnt[f]--;
    let best = go(i, J);
    let ch: Choice = { k: "loose" };
    partialsOf(cnt, f, (u) => {
      cnt[u]--;
      const v = 3 + go(i, J);
      cnt[u]++;
      if (v > best) {
        best = v;
        ch = { k: "near", u };
      }
    });
    melds(cnt, J, f, (real, j, _c, m) => {
      const bonus = (m.run ? prefer === "runs" : prefer === "groups") ? 0.05 * real : 0;
      const v = real * MELD_TILE + bonus + go(i, J - j);
      if (v > best) {
        best = v;
        ch = { k: "meld", m, j };
      }
    });
    cnt[f]++;
    memo.set(key, { v: best, ch });
    return best;
  };
  go(0, J);

  // follow the choices
  const melds_: Meld[] = [];
  const near: number[][] = [];
  const loose: number[] = [];
  let JL = J;
  let i = 0;
  for (;;) {
    while (i < 52 && !cnt[ORDER[i]]) i++;
    if (i === 52) break;
    const hit = memo.get(keyOf(cnt, JL));
    const f = ORDER[i];
    const ch = hit?.ch ?? { k: "loose" as const };
    cnt[f]--;
    if (ch.k === "loose") loose.push(f);
    else if (ch.k === "near") {
      cnt[ch.u]--;
      near.push([f, ch.u]);
    } else {
      for (const g of ch.m.faces) if (g >= 0 && g !== f) cnt[g]--;
      melds_.push(ch.m);
      JL -= ch.j;
    }
  }

  // faces back to tiles
  const pool = tiles.slice();
  const take = (face: number): Tile => {
    const k = pool.findIndex((t) => (face < 0 ? isWild(t, okey) : !isWild(t, okey) && faceOf(t, okey) === face));
    return pool.splice(k, 1)[0];
  };
  const out: Layout = {
    melds: melds_.map((m) => {
      const ts = m.faces.map(take);
      // groups read best by colour
      return m.run ? ts : sortGroup(ts, okey);
    }),
    near: near.map((pr) => pr.map(take)),
    loose: [],
  };
  const rest = loose.map(take);
  rest.push(...pool);
  out.loose = rest.sort((a, b) => sortKey(a, okey) - sortKey(b, okey));
  return out;
}

function sortGroup(ts: Tile[], okey: number) {
  return ts.slice().sort((a, b) => (isWild(a, okey) ? 1 : 0) - (isWild(b, okey) ? 1 : 0) || colorOf(faceOf(a, okey)) - colorOf(faceOf(b, okey)));
}

/** Colour, then number; wild tiles last. */
export function sortKey(t: Tile, okey: number) {
  if (isWild(t, okey)) return 1000;
  const f = faceOf(t, okey);
  return colorOf(f) * 20 + (f % 13) + (isFalse(t) ? 0.5 : 0);
}

function partialsOf(cnt: Uint8Array, f: number, cb: (u: number) => void) {
  const c = colorOf(f);
  const n = f % 13;
  const P = n + 1;
  const at = (q: number) => c * 13 + ((q - 1) % 13);
  if (P + 1 <= 13 && cnt[at(P + 1)]) cb(at(P + 1));
  if (P + 2 <= 13 && cnt[at(P + 2)]) cb(at(P + 2));
  if (n === 0) {
    if (cnt[at(13)]) cb(at(13));
    if (cnt[at(12)]) cb(at(12));
  }
  for (let k = c + 1; k < 4; k++) if (cnt[k * 13 + n]) cb(k * 13 + n);
}

/** Seven-pairs layout: pairs first, then single tiles, wild tiles last. */
export function arrangePairs(tiles: Tile[], okey: number): Layout {
  const by = new Map<number, Tile[]>();
  const wild: Tile[] = [];
  for (const t of tiles) {
    if (isWild(t, okey)) wild.push(t);
    else {
      const f = faceOf(t, okey);
      by.set(f, [...(by.get(f) ?? []), t]);
    }
  }
  const pairs: Tile[][] = [];
  const singles: Tile[] = [];
  for (const [, ts] of [...by.entries()].sort((a, b) => sortKey(a[1][0], okey) - sortKey(b[1][0], okey))) {
    if (ts.length >= 2) pairs.push(ts.slice(0, 2));
    else singles.push(ts[0]);
  }
  // wild tiles pair the singles
  const near: Tile[][] = [];
  while (wild.length && singles.length) near.push([singles.shift()!, wild.shift()!]);
  return { melds: [...pairs, ...near], near: [], loose: [...singles, ...wild] };
}

/* ------------------------------ Teach me ------------------------------ */

export type Advice =
  | { k: "show"; t: Tile }
  | { k: "draw"; from: From; why: "finish" | "meld" | "near" | "wild" | "nothing"; t?: Tile; with?: Tile[] }
  | { k: "finish"; t: Tile; kind: Finish }
  | { k: "discard"; t: Tile; why: "loose" | "spare" | "weak" | "pairs" | "feed"; with?: Tile[] };

/** What Hops would do in p's place, and why, in a form the strings can explain. */
export function advise(h: Hand, p: number): Advice | null {
  if (h.phase === "over" || h.turn !== p) return null;
  const tw = showable(h, p);
  if (tw !== null) return { k: "show", t: tw };
  const rack = h.racks[p];
  if (h.phase === "draw") {
    const from = botDraw(h, p, "hard");
    if (from === "stack") return { k: "draw", from, why: "nothing", t: h.piles[prev(p)].slice(-1)[0] };
    const t = h.piles[prev(p)].slice(-1)[0];
    const with15 = [...rack, t];
    if (finishes(with15, h.okey).length) return { k: "draw", from, why: "finish", t };
    if (isWild(t, h.okey)) return { k: "draw", from, why: "wild", t };
    const lay = arrange(with15, h.okey);
    const m = lay.melds.find((x) => x.includes(t));
    if (m) return { k: "draw", from, why: "meld", t, with: m.filter((x) => x !== t) };
    const n = lay.near.find((x) => x.includes(t));
    return { k: "draw", from, why: "near", t, with: n ? n.filter((x) => x !== t) : [] };
  }
  const fin = finishes(rack, h.okey);
  if (fin.length) return { k: "finish", t: fin[0].t, kind: fin[0].kind };
  const ps = plans(h, p, "hard");
  const best = ps[0];
  const t = best.t;
  // going for pairs?
  const { cnt, J } = countsOf(rack.filter((x) => x !== t), h.okey);
  const j = judgeFor(h, p, "hard");
  if (j.pairs(cnt, J) > j.runs(cnt, J)) return { k: "discard", t, why: "pairs" };
  // a better tile kept back so the next player doesn't get it
  const plain = ps.slice().sort((a, b) => b.base - a.base)[0];
  if (plain.t !== t && plain.feed > 0 && plain.base - best.base < 6) return { k: "discard", t, why: "feed", with: [plain.t] };
  const lay = arrange(rack, h.okey);
  const inMeld = lay.melds.find((m) => m.includes(t));
  if (inMeld) {
    // a spare: the set is long enough without it, or its twin is in the rack to take its place
    const rest = inMeld.filter((x) => x !== t);
    if (rest.length >= 3 && isSets(rest, h.okey)) return { k: "discard", t, why: "spare", with: rest };
    const twin = rack.find((x) => x !== t && !inMeld.includes(x) && !isWild(x, h.okey) && faceOf(x, h.okey) === faceOf(t, h.okey));
    if (twin !== undefined) return { k: "discard", t, why: "spare", with: inMeld.map((x) => (x === t ? twin : x)) };
    return { k: "discard", t, why: "weak", with: rest };
  }
  const near = lay.near.find((m) => m.includes(t));
  if (near) return { k: "discard", t, why: "weak", with: near.filter((x) => x !== t) };
  return { k: "discard", t, why: "loose" };
}
