/**
 * Mancala by the common Kalah rules: 6 pits a side, 4 stones in each, a store at each end.
 * Imported by the browser, the bot worker and the table server, so keep it free of React and DOM.
 *
 * The board is 14 numbers, counter-clockwise:
 *   0–5   side 0's pits (bottom row, left → right)
 *   6     side 0's store (right end)
 *   7–12  side 1's pits (top row, right → left)
 *   13    side 1's store (left end)
 * Pit i faces pit 12 − i.
 */
export type Side = 0 | 1;
export type Board = number[];
export type Level = "easy" | "medium" | "hard";

export const PITS = 6;
export const STONES = 4;
export const TOTAL = PITS * 2 * STONES;

export const other = (s: Side): Side => (s === 0 ? 1 : 0);
export const storeOf = (s: Side) => (s === 0 ? 6 : 13);
export const firstPit = (s: Side) => (s === 0 ? 0 : 7);
export const pitsOf = (s: Side) =>
  Array.from({ length: PITS }, (_, k) => firstPit(s) + k);
export const isStore = (i: number) => i === 6 || i === 13;
/** Whose pit or store this is. */
export const ownerOf = (i: number): Side => (i <= 6 ? 0 : 1);
export const opposite = (i: number) => 12 - i;
/** Pit i counted from the owner's left (0–5). */
export const pitNo = (i: number) => (i <= 6 ? i : i - 7);

export function start(): Board {
  const b = new Array(14).fill(STONES);
  b[6] = 0;
  b[13] = 0;
  return b;
}

export const sideCount = (b: Board, s: Side) => {
  let n = 0;
  for (let k = 0; k < PITS; k++) n += b[firstPit(s) + k];
  return n;
};

export const legalMoves = (b: Board, s: Side): number[] =>
  pitsOf(s).filter((i) => b[i] > 0);
export const isLegal = (b: Board, s: Side, i: number) =>
  Number.isInteger(i) &&
  ownerOf(i) === s &&
  !isStore(i) &&
  i >= 0 &&
  i <= 12 &&
  b[i] > 0;
/** The game ends as soon as either row is empty. */
export const isOver = (b: Board) =>
  sideCount(b, 0) === 0 || sideCount(b, 1) === 0;

export type Capture = { pit: number; opp: number; n: number };
export type Sweep = { side: Side; pits: number[]; n: number };
export type Step = {
  board: Board;
  /** Where each stone was dropped, in order. */
  path: number[];
  /** The last stone landed in the mover's store: they go again. */
  extra: boolean;
  capture: Capture | null;
  /** The game ended: what was left on each row went to its owner's store. */
  sweep: Sweep[];
  over: boolean;
  next: Side;
};

/** Sow the stones of pit `pit` for side `s`. `pit` must be legal. */
export function sow(b0: Board, s: Side, pit: number): Step {
  const b = b0.slice();
  let n = b[pit];
  b[pit] = 0;
  const skip = storeOf(other(s));
  const path: number[] = [];
  let i = pit;
  while (n > 0) {
    i = (i + 1) % 14;
    if (i === skip) continue;
    b[i]++;
    path.push(i);
    n--;
  }
  const extra = i === storeOf(s);
  let capture: Capture | null = null;
  if (
    !extra &&
    !isStore(i) &&
    ownerOf(i) === s &&
    b[i] === 1 &&
    b[opposite(i)] > 0
  ) {
    const opp = opposite(i);
    const got = b[opp] + 1;
    capture = { pit: i, opp, n: got };
    b[storeOf(s)] += got;
    b[i] = 0;
    b[opp] = 0;
  }
  const sweep: Sweep[] = [];
  const over = isOver(b);
  if (over) {
    for (const side of [0, 1] as Side[]) {
      const pits = pitsOf(side).filter((p) => b[p] > 0);
      const got = pits.reduce((t, p) => t + b[p], 0);
      if (got) {
        sweep.push({ side, pits, n: got });
        for (const p of pits) b[p] = 0;
        b[storeOf(side)] += got;
      }
    }
  }
  return {
    board: b,
    path,
    extra,
    capture,
    sweep,
    over,
    next: extra && !over ? s : other(s),
  };
}

/** After the game: the winning side, or "draw". */
export function winner(b: Board): Side | "draw" {
  return b[6] === b[13] ? "draw" : b[6] > b[13] ? 0 : 1;
}

/* ---------------- Search ---------------- */

/** How good the board is for `s`: stones banked, plus a little for stones still on your side. */
function evaluate(b: Board, s: Side): number {
  const mine = b[storeOf(s)] - b[storeOf(other(s))];
  if (isOver(b)) return mine * 100;
  return mine * 4 + (sideCount(b, s) - sideCount(b, other(s)));
}

/** Moves in a useful order: extra turns, then captures, then the rest (helps alpha-beta cut). */
function ordered(b: Board, s: Side): number[] {
  const ms = legalMoves(b, s);
  const st = storeOf(s);
  const key = (i: number) => {
    const n = b[i];
    const land = landing(i, n, s);
    if (land === st) return 0;
    if (
      ownerOf(land) === s &&
      !isStore(land) &&
      b[land] === 0 &&
      n < 13 &&
      b[opposite(land)] > 0
    )
      return 1;
    return 2;
  };
  return ms.sort((a, c) => key(a) - key(c) || c - a);
}

/** Where the last stone of `n` from pit `i` lands (skipping the other store). */
function landing(i: number, n: number, s: Side): number {
  const steps = n % 13 || 13;
  let j = i;
  for (let k = 0; k < steps; k++) {
    j = (j + 1) % 14;
    if (j === storeOf(other(s))) j = (j + 1) % 14;
  }
  return j;
}

type TT = Map<string, { v: number; f: 0 | 1 | 2 }>;

/** Negamax with alpha-beta; an extra turn keeps the same side to move (no sign flip). */
function search(
  b: Board,
  s: Side,
  depth: number,
  alpha: number,
  beta: number,
  tt?: TT,
): number {
  if (isOver(b) || depth <= 0) return evaluate(b, s);
  // solving to the end (depth ≥ 50): the depth left doesn't matter, so positions share entries
  const key = tt ? `${s}${depth >= 50 ? "" : depth}:${b.join(",")}` : "";
  if (tt) {
    const hit = tt.get(key);
    // f: 0 exact, 1 lower bound, 2 upper bound
    if (
      hit &&
      (hit.f === 0 ||
        (hit.f === 1 && hit.v >= beta) ||
        (hit.f === 2 && hit.v <= alpha))
    )
      return hit.v;
  }
  const a0 = alpha;
  let best = -Infinity;
  for (const m of ordered(b, s)) {
    const st = sow(b, s, m);
    const v =
      st.next === s
        ? search(st.board, s, depth - 1, alpha, beta, tt)
        : -search(st.board, st.next, depth - 1, -beta, -alpha, tt);
    if (v > best) best = v;
    if (best > alpha) alpha = best;
    if (alpha >= beta) break;
  }
  if (tt && tt.size < 500000)
    tt.set(key, { v: best, f: best >= beta ? 1 : best <= a0 ? 2 : 0 });
  return best;
}

/** Every legal move with its search score for `s` (higher is better). */
export function scoreMoves(
  b: Board,
  s: Side,
  depth: number,
): { pit: number; score: number }[] {
  return ordered(b, s).map((m) => {
    const st = sow(b, s, m);
    const v =
      st.next === s
        ? search(st.board, s, depth - 1, -Infinity, Infinity)
        : -search(st.board, st.next, depth - 1, -Infinity, Infinity);
    return { pit: m, score: v };
  });
}

/** Search depth per level. Hard looks far ahead; Medium a few moves; Easy barely at all. */
export const DEPTH: Record<Level, number> = { easy: 1, medium: 3, hard: 11 };

/**
 * Hops' move. Easy often just grabs any pit (a child can beat it), Medium looks a few moves ahead
 * and sometimes picks the second best, Hard searches deep.
 */
export function botMove(
  b: Board,
  s: Side,
  level: Level,
  rand: () => number = Math.random,
): number {
  const ms = legalMoves(b, s);
  if (ms.length === 0) return -1;
  if (ms.length === 1) return ms[0];
  if (level === "easy") {
    // mostly a random pit; otherwise a one-move-greedy pick
    if (rand() < 0.65) return ms[Math.floor(rand() * ms.length)];
    const sc = scoreMoves(b, s, 1).sort((a, c) => c.score - a.score);
    return sc[Math.floor(rand() * Math.min(2, sc.length))].pit;
  }
  const sc = scoreMoves(b, s, DEPTH[level]).sort((a, c) => c.score - a.score);
  if (
    level === "medium" &&
    sc.length > 1 &&
    rand() < 0.3 &&
    sc[0].score - sc[1].score <= 8
  )
    return sc[1].pit;
  return sc[0].pit;
}

/** Exact game value for `s` (final store difference) by searching to the end. Small positions only. */
export function solve(b: Board, s: Side, tt: TT = new Map()): number {
  return Math.round(search(b, s, 99, -Infinity, Infinity, tt) / 100);
}

/** Hops' flawless endgame move (Daily puzzle): the move with the best exact result. */
export function perfectMove(b: Board, s: Side): number {
  const tt: TT = new Map();
  let best = -Infinity;
  let pick = -1;
  for (const m of ordered(b, s)) {
    const st = sow(b, s, m);
    const v = st.over
      ? st.board[storeOf(s)] - st.board[storeOf(other(s))]
      : st.next === s
        ? solve(st.board, s, tt)
        : -solve(st.board, st.next, tt);
    if (v > best) {
      best = v;
      pick = m;
    }
  }
  return pick;
}

/* ---------------- Teach me ---------------- */

export type Lesson = {
  pit: number;
  kind:
    | "extra"
    | "chain"
    | "capture"
    | "protect"
    | "block"
    | "finish"
    | "setup"
    | "safe"
    | "keep";
  /** Stones won (capture / finish), or stones saved (protect / block). */
  n: number;
  /** A second pit to point at: the stones you capture, or the pit you save. */
  mark?: number;
};

/** The most stones the other side could capture next turn, and from which of `s`'s pits. */
export function threat(b: Board, s: Side): { n: number; pit: number | null } {
  const o = other(s);
  let best = { n: 0, pit: null as number | null };
  for (const m of legalMoves(b, o)) {
    const st = sow(b, o, m);
    if (st.capture && st.capture.n > best.n)
      best = { n: st.capture.n, pit: st.capture.opp };
  }
  return best;
}

/** Pits of `s` that would end exactly in the store right now (an extra turn waiting). */
const extraReady = (b: Board, s: Side) =>
  legalMoves(b, s).filter((i) => b[i] === storeOf(s) - i).length;

/** Hops' suggestion for `s`, and the plain reason it's good. */
export function teach(b: Board, s: Side): Lesson | null {
  const ms = legalMoves(b, s);
  if (!ms.length) return null;
  const onBoard = sideCount(b, 0) + sideCount(b, 1);
  const end = onBoard <= 14;
  const sc = scoreMoves(b, s, end ? 99 : 9).sort(
    (a, c) => c.score - a.score || a.pit - c.pit,
  );
  // among moves (almost) as good as the best, teach the simplest idea: extra turn, then capture
  const near = sc.filter((m) => m.score >= sc[0].score - (end ? 0 : 4));
  const rank = (i: number) => {
    const st = sow(b, s, i);
    return st.extra ? 0 : st.capture ? 1 : 2;
  };
  const pit = near.sort((a, c) => rank(a.pit) - rank(c.pit))[0].pit;
  const st = sow(b, s, pit);
  if (end && st.over)
    return { pit, kind: "finish", n: st.board[storeOf(s)] - b[storeOf(s)] };
  if (st.extra) {
    // does the extra turn set up another one?
    const again = legalMoves(st.board, s).some(
      (m) => sow(st.board, s, m).extra,
    );
    return { pit, kind: again ? "chain" : "extra", n: 0 };
  }
  if (st.capture)
    return { pit, kind: "capture", n: st.capture.n, mark: st.capture.opp };
  const before = threat(b, s);
  const after = threat(st.board, s);
  if (before.n >= 3 && after.n < before.n) {
    // moved the threatened stones away, or filled the pit they'd land in
    return before.pit === pit
      ? { pit, kind: "protect", n: b[pit] }
      : { pit, kind: "block", n: before.n, mark: before.pit ?? undefined };
  }
  if (extraReady(st.board, s) > extraReady(b, s))
    return { pit, kind: "setup", n: 0 };
  if (after.n === 0) return { pit, kind: "safe", n: 0 };
  return { pit, kind: "keep", n: 0 };
}

/* ---------------- Daily puzzle ---------------- */

function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Puzzle = { board: Board; best: number };

/**
 * Today's "win from here" puzzle: an endgame where you (side 0) are to move and can beat Hops' perfect
 * play, but only some of your moves keep the win. The same day key gives the same puzzle everywhere.
 */
export function dailyPuzzle(day: string): Puzzle {
  const rand = mulberry32(hashSeed(`gamelake-mancala-${day}`));
  /** The best puzzle seen so far, in case none passes every test. */
  let backup: (Puzzle & { lucky: number }) | null = null;
  /** A winnable position with more than one winning first move: only if nothing better turns up. */
  let easy: Puzzle | null = null;
  for (let tries = 0; tries < 700; tries++) {
    let b = start();
    let s: Side = 0;
    // play a plausible game (Medium-ish, with some noise) until the board thins out
    const stopAt = 13 + Math.floor(rand() * 5);
    let guard = 0;
    while (
      !isOver(b) &&
      sideCount(b, 0) + sideCount(b, 1) > stopAt &&
      guard++ < 200
    ) {
      const m =
        rand() < 0.3
          ? legalMoves(b, s)[Math.floor(rand() * legalMoves(b, s).length)]
          : botMove(b, s, "easy", rand);
      const st = sow(b, s, m);
      b = st.board;
      s = st.next;
    }
    if (isOver(b) || s !== 0) continue;
    const ms = legalMoves(b, 0);
    if (ms.length < 4 || sideCount(b, 1) < 4) continue;
    // keep it close: you're a little behind or level on stores
    const gap = b[6] - b[13];
    if (gap > 2 || gap < -8) continue;
    const tt: TT = new Map();
    const vals = ms.map((m) => {
      const st = sow(b, 0, m);
      if (st.over) return st.board[6] - st.board[13];
      return st.next === 0 ? solve(st.board, 0, tt) : -solve(st.board, 1, tt);
    });
    const best = Math.max(...vals);
    const winners = vals.filter((v) => v > 0).length;
    // a real puzzle: exactly one first move keeps the win…
    if (best > 0 && !easy) easy = { board: b, best };
    if (!(best > 0 && winners === 1)) continue;
    // …and guessing after it rarely works: random play from there against Hops' best seldom wins
    let lucky = 0;
    for (let k = 0; k < 6; k++) {
      let pb = b;
      let ps: Side = 0;
      while (!isOver(pb)) {
        const opts = legalMoves(pb, ps);
        let m: number;
        if (ps === 0) m = opts[Math.floor(rand() * opts.length)];
        else {
          let bv = -Infinity;
          m = opts[0];
          for (const o of opts) {
            const st = sow(pb, 1, o);
            const v = st.over
              ? st.board[13] - st.board[6]
              : st.next === 1
                ? solve(st.board, 1, tt)
                : -solve(st.board, 0, tt);
            if (v > bv) {
              bv = v;
              m = o;
            }
          }
        }
        const st = sow(pb, ps, m);
        pb = st.board;
        ps = st.next;
      }
      if (pb[6] > pb[13]) lucky++;
    }
    if (lucky <= 1) return { board: b, best };
    if (!backup || lucky < backup.lucky) backup = { board: b, best, lucky };
  }
  if (backup) return { board: backup.board, best: backup.best };
  if (easy) return easy;
  // last resort (not seen in testing): a fixed endgame that you win with your fourth pit
  return { board: [1, 1, 0, 1, 0, 6, 13, 1, 4, 0, 0, 0, 1, 20], best: 6 };
}
