/* Draw / Block dominoes with a double-six set: two players, you (0) and Hops (1). */

export type Level = "easy" | "medium" | "hard";
export type Side = "L" | "R" | "C";
export type Move = { t: number; side: Side };
export type Placed = { t: number; inner: number; outer: number };
export type Result = {
  winner: 0 | 1 | -1;
  pts: number;
  reason: "domino" | "blocked";
  pips: [number, number];
};

export type State = {
  hands: [number[], number[]];
  bone: number[];
  /** First tile on the table and its left / right values. */
  center: number | null;
  cl: number;
  cr: number;
  L: Placed[];
  R: Placed[];
  turn: 0 | 1;
  /** Passes in a row (two means the game is blocked). */
  passes: number;
  block: boolean;
  /** The tile that has to open the round. */
  opening: number;
  /** What each player is publicly known to lack: bitmask of numbers, and the ends when they had to draw / pass. */
  lack: [number, number];
  lackEnds: [[number, number] | null, [number, number] | null];
  /** Tiles drawn this turn (for Hops' quips). */
  drew: number;
  over: Result | null;
};

/** The 28 tiles of a double-six set, [high, low]. */
export const TILES: [number, number][] = [];
for (let a = 0; a <= 6; a++) for (let b = 0; b <= a; b++) TILES.push([a, b]);

export const pips = (t: number) => TILES[t][0] + TILES[t][1];
export const isDouble = (t: number) => TILES[t][0] === TILES[t][1];
export const has = (t: number, n: number) =>
  TILES[t][0] === n || TILES[t][1] === n;
export const handPips = (h: number[]) => h.reduce((s, t) => s + pips(t), 0);
export const other = (t: number, n: number) =>
  TILES[t][0] === n ? TILES[t][1] : TILES[t][0];

function shuffle<T>(a: T[], rnd: () => number) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Who holds the opening tile: the highest double, or else the heaviest tile. */
function opener(hands: [number[], number[]], only?: 0 | 1) {
  let best = -1;
  let who: 0 | 1 = 0;
  let score = -1;
  hands.forEach((h, p) =>
    h.forEach((t) => {
      if (only !== undefined && p !== only) return;
      const s = isDouble(t) ? 100 + TILES[t][0] : pips(t) * 10 + TILES[t][0];
      if (s > score) {
        score = s;
        best = t;
        who = p as 0 | 1;
      }
    }),
  );
  return { t: best, who };
}

/** A new round. With `leader`, that player opens (with the best tile in their own hand) instead of whoever holds the highest double. */
export function deal(block: boolean, rnd: () => number = Math.random, leader?: 0 | 1): State {
  const all = shuffle(
    TILES.map((_, i) => i),
    rnd,
  );
  const hands: [number[], number[]] = [all.slice(0, 7), all.slice(7, 14)];
  const o = opener(hands, leader);
  return {
    hands,
    bone: block ? [] : all.slice(14),
    center: null,
    cl: 0,
    cr: 0,
    L: [],
    R: [],
    turn: o.who,
    passes: 0,
    block,
    opening: o.t,
    lack: [0, 0],
    lackEnds: [null, null],
    drew: 0,
    over: null,
  };
}

export function ends(s: State): [number, number] | null {
  if (s.center === null) return null;
  return [
    s.L.length ? s.L[s.L.length - 1].outer : s.cl,
    s.R.length ? s.R[s.R.length - 1].outer : s.cr,
  ];
}

/** Legal moves for player p. A tile that fits both ends equally (same number) is offered once, on the shorter arm. */
export function legal(s: State, p: 0 | 1 = s.turn): Move[] {
  const e = ends(s);
  if (!e)
    return s.hands[p].includes(s.opening) ? [{ t: s.opening, side: "C" }] : [];
  const out: Move[] = [];
  for (const t of s.hands[p]) {
    const l = has(t, e[0]);
    const r = has(t, e[1]);
    if (l && r && e[0] === e[1])
      out.push({ t, side: s.L.length <= s.R.length ? "L" : "R" });
    else {
      if (l) out.push({ t, side: "L" });
      if (r) out.push({ t, side: "R" });
    }
  }
  return out;
}

const bit = (n: number) => 1 << n;

function settle(
  s: State,
  winner: 0 | 1 | -1,
  reason: Result["reason"],
): Result {
  const pp: [number, number] = [handPips(s.hands[0]), handPips(s.hands[1])];
  const pts = winner === -1 ? 0 : pp[1 - winner];
  return { winner, pts, reason, pips: pp };
}

export function play(s: State, m: Move): State {
  const p = s.turn;
  const hands: [number[], number[]] = [s.hands[0].slice(), s.hands[1].slice()];
  hands[p] = hands[p].filter((t) => t !== m.t);
  const n: State = {
    ...s,
    hands,
    L: s.L,
    R: s.R,
    passes: 0,
    drew: 0,
    turn: (1 - p) as 0 | 1,
  };
  const [a, b] = TILES[m.t];
  if (m.side === "C") {
    n.center = m.t;
    n.cl = a;
    n.cr = b;
  } else {
    const e = ends(s)!;
    const v = m.side === "L" ? e[0] : e[1];
    const pl = { t: m.t, inner: v, outer: other(m.t, v) };
    if (m.side === "L") n.L = [...s.L, pl];
    else n.R = [...s.R, pl];
  }
  if (!hands[p].length) n.over = settle(n, p, "domino");
  return n;
}

/** Take one tile from the boneyard (only when you can't play). */
export function draw(s: State): State {
  const p = s.turn;
  const e = ends(s);
  const hands: [number[], number[]] = [s.hands[0].slice(), s.hands[1].slice()];
  hands[p].push(s.bone[0]);
  const lack = s.lack.slice() as [number, number];
  const lackEnds = s.lackEnds.slice() as State["lackEnds"];
  if (e && s.drew === 0) {
    // the new tiles may hold anything except these ends
    lack[p] = bit(e[0]) | bit(e[1]);
    lackEnds[p] = e;
  }
  return {
    ...s,
    hands,
    bone: s.bone.slice(1),
    lack,
    lackEnds,
    drew: s.drew + 1,
  };
}

export function pass(s: State): State {
  const p = s.turn;
  const e = ends(s);
  const lack = s.lack.slice() as [number, number];
  const lackEnds = s.lackEnds.slice() as State["lackEnds"];
  if (e) {
    lack[p] |= bit(e[0]) | bit(e[1]);
    lackEnds[p] = e;
  }
  const n: State = {
    ...s,
    lack,
    lackEnds,
    passes: s.passes + 1,
    drew: 0,
    turn: (1 - p) as 0 | 1,
  };
  if (n.passes >= 2) {
    const a = handPips(s.hands[0]);
    const b = handPips(s.hands[1]);
    n.over = settle(n, a === b ? -1 : a < b ? 0 : 1, "blocked");
  }
  return n;
}

/** What the player to move must do when no tile fits. */
export const mustDraw = (s: State) => !s.block && s.bone.length > 0;

/* ------------------------------ thinking ------------------------------ */

/** Tiles on the table. */
export function tableTiles(s: State) {
  const out: number[] = [];
  if (s.center !== null) out.push(s.center);
  for (const x of s.L) out.push(x.t);
  for (const x of s.R) out.push(x.t);
  return out;
}

/** Numbers player p knows the other side can't hold: seen them draw / pass on it, or all seven are visible. */
export function oppLacks(s: State, p: 0 | 1) {
  let mask = s.lack[1 - p];
  const seen = [...tableTiles(s), ...s.hands[p]];
  for (let n = 0; n <= 6; n++)
    if (seen.filter((t) => has(t, n)).length === 7) mask |= bit(n);
  return mask;
}

export type Why = {
  kind: "only" | "out" | "block" | "double" | "heavy" | "keep" | "safe";
  n?: number;
  count?: number;
  ends?: [number, number];
};

type Scored = { m: Move; score: number; why: Why };

/** Weigh each legal move for player p, using only what p can see. */
export function rate(s: State, p: 0 | 1 = s.turn): Scored[] {
  const moves = legal(s, p);
  const lacks = oppLacks(s, p);
  const oppCount = s.hands[1 - p].length;
  return moves.map((m) => {
    const rest = s.hands[p].filter((t) => t !== m.t);
    const n = play({ ...s, turn: p }, m);
    if (!rest.length) return { m, score: 1e6, why: { kind: "out" } };
    const e = ends(n)!;
    let score = pips(m.t) * 1.1;
    if (isDouble(m.t)) score += 4;
    // can I answer next turn?
    const answers = rest.filter((t) => has(t, e[0]) || has(t, e[1])).length;
    score += Math.min(answers, 3) * 2.2;
    if (answers === 0) score -= 4;
    // keep a variety of numbers in hand
    let suits = 0;
    for (let k = 0; k <= 6; k++) if (rest.some((t) => has(t, k))) suits++;
    score += suits * 1.2;
    // make the ends numbers the other side lacks
    const lackL = (lacks & bit(e[0])) !== 0;
    const lackR = (lacks & bit(e[1])) !== 0;
    const press = oppCount <= 2 ? 3 : 1;
    if (lackL) score += 3 * press;
    if (lackR) score += 3 * press;
    if (lackL && lackR) score += 4 * press;
    // count the number on each end I hold a lot of
    const counts = [0, 0, 0, 0, 0, 0, 0];
    for (const t of rest) {
      counts[TILES[t][0]]++;
      if (!isDouble(t)) counts[TILES[t][1]]++;
    }
    const strong = Math.max(counts[e[0]], counts[e[1]]);
    score += strong >= 3 ? 2 : 0;
    // explanation
    let why: Why;
    if (moves.length === 1 || new Set(moves.map((x) => x.t)).size === 1)
      why = { kind: "only" };
    else if ((lackL || lackR) && s.lackEnds[1 - p]) {
      const ln = lackL ? e[0] : e[1];
      why = { kind: "block", n: ln, ends: s.lackEnds[1 - p]! };
      if (!(s.lack[1 - p] & bit(ln))) why = { kind: "block", n: ln };
    } else if (lackL || lackR) why = { kind: "block", n: lackL ? e[0] : e[1] };
    else if (isDouble(m.t)) why = { kind: "double", n: TILES[m.t][0] };
    else if (strong >= 3) {
      const k = counts[e[0]] >= counts[e[1]] ? e[0] : e[1];
      why = { kind: "keep", n: k, count: counts[k] };
    } else if (pips(m.t) >= 8) why = { kind: "heavy" };
    else why = { kind: "safe" };
    return { m, score, why };
  });
}

const HARD_NOISE = 14;

export function botMove(
  s: State,
  level: Level,
  rnd: () => number = Math.random,
): Move | null {
  const moves = legal(s);
  if (!moves.length) return null;
  // Easy just puts down the first tile in his hand that fits, lightest first: he gets caught holding the big ones
  if (level === "easy")
    return moves.reduce((a, b) => (pips(b.t) < pips(a.t) ? b : a));
  if (level === "medium") {
    // heaviest tile first, but not always
    let best = moves[0];
    let bs = -1;
    for (const m of moves) {
      const sc = pips(m.t) + (isDouble(m.t) ? 1.5 : 0) + rnd() * 6;
      if (sc > bs) {
        bs = sc;
        best = m;
      }
    }
    return best;
  }
  // Hard thinks it all through, but isn't perfect: a little noise keeps him beatable
  const r = rate(s).map((x) => ({ ...x, score: x.score + rnd() * HARD_NOISE }));
  r.sort((a, b) => b.score - a.score);
  return r[0].m;
}

export type Lesson =
  | { kind: "draw" | "pass"; ends: [number, number] }
  | ({ move: Move; heavy: number } & Why);

/** "Teach me": the best move for the player to move, and why. */
export function teach(s: State): Lesson | null {
  const r = rate(s);
  if (!r.length) {
    const e = ends(s);
    if (!e) return null;
    return { kind: mustDraw(s) ? "draw" : "pass", ends: e };
  }
  r.sort((a, b) => b.score - a.score);
  const best = r[0];
  return { move: best.m, heavy: pips(best.m.t), ...best.why };
}
