/**
 * Ludo rules, board geometry and Hop's bots. Pure functions, no React.
 *
 * Every token has a progress number counted from its own start square:
 *   -1        waiting in its pond (base)
 *   0 … 50    on the shared lily-pad loop (0 = its start square)
 *   51 … 55   in its own home lane
 *   56        home (finished)
 *
 * Rules (as stated in the help): roll a 6 to leave the pond; a 6 gives another roll, but three 6s in a
 * row lose the turn; landing on an opponent sends it back to its pond, except on star and start squares
 * (safe); you need the exact roll to reach home; the first player with all four tokens home wins.
 */

export const LOOP = 52;
export const LAST_MAIN = 50;
export const HOME = 56;
export const TOKENS = 4;

export type Level = "easy" | "medium" | "hard";
export type Kind = "human" | "bot";
export type Player = { seat: number; kind: Kind; char: number };
export type State = {
  players: Player[];
  /** tokens[playerIndex][token] = progress */
  tokens: number[][];
  cur: number;
  /** sixes rolled in a row this turn */
  sixes: number;
};
export type Move = { token: number; from: number; to: number };

/** Board seats used for a game of 2, 3 or 4 players (2 players sit opposite each other). */
export const SEATS: Record<number, number[]> = {
  2: [0, 2],
  3: [0, 1, 2],
  4: [0, 1, 2, 3],
};

/* ---------------- Geometry (15 × 15 grid, seats clockwise from bottom-left) ---------------- */

type Cell = [number, number]; // [col, row]

/** The 52-square loop, starting at the top-left pond's start square and going clockwise. */
const LOOP_CELLS: Cell[] = (() => {
  const c: Cell[] = [];
  for (let x = 1; x <= 5; x++) c.push([x, 6]);
  for (let y = 5; y >= 0; y--) c.push([6, y]);
  c.push([7, 0]);
  for (let y = 0; y <= 5; y++) c.push([8, y]);
  for (let x = 9; x <= 14; x++) c.push([x, 6]);
  c.push([14, 7]);
  for (let x = 14; x >= 9; x--) c.push([x, 8]);
  for (let y = 9; y <= 14; y++) c.push([8, y]);
  c.push([7, 14]);
  for (let y = 14; y >= 9; y--) c.push([6, y]);
  for (let x = 5; x >= 0; x--) c.push([x, 8]);
  c.push([0, 7]);
  c.push([0, 6]);
  return c;
})();

/** Loop index of each seat's start square. Seat 0 bottom-left, 1 top-left, 2 top-right, 3 bottom-right. */
export const START = [39, 0, 13, 26];
/** Seat → base corner [col, row] of its 6×6 pond. */
export const BASE_CORNER: Cell[] = [
  [0, 9],
  [0, 0],
  [9, 0],
  [9, 9],
];
const HOME_LANE: Cell[][] = [
  [7, 13, 7, 12, 7, 11, 7, 10, 7, 9],
  [1, 7, 2, 7, 3, 7, 4, 7, 5, 7],
  [7, 1, 7, 2, 7, 3, 7, 4, 7, 5],
  [13, 7, 12, 7, 11, 7, 10, 7, 9, 7],
].map((a) => [0, 1, 2, 3, 4].map((k) => [a[k * 2], a[k * 2 + 1]] as Cell));
/** Where finished tokens rest, inside each seat's triangle of the centre. */
const HOME_SPOT: Cell[] = [
  [7.5, 8.55],
  [6.45, 7.5],
  [7.5, 6.45],
  [8.55, 7.5],
];
/** Star squares (safe), 8 steps after each start. */
export const STARS = START.map((s) => (s + 8) % LOOP);
export const SAFE = new Set<number>([...START, ...STARS]);

export function loopCell(i: number): Cell {
  return LOOP_CELLS[((i % LOOP) + LOOP) % LOOP];
}
export function laneCells(seat: number): Cell[] {
  return HOME_LANE[seat];
}

/** Absolute loop square for a token on the shared track, or -1 when it's in a pond, lane or home. */
export function absOf(seat: number, p: number) {
  return p >= 0 && p <= LAST_MAIN ? (START[seat] + p) % LOOP : -1;
}

/** Centre of a token, in grid units (cell centre = col + 0.5). */
export function tokenXY(
  seat: number,
  token: number,
  p: number,
): [number, number] {
  if (p < 0) {
    const [bc, br] = BASE_CORNER[seat];
    return [bc + (token % 2 ? 4.1 : 1.9), br + (token < 2 ? 1.9 : 4.1)];
  }
  if (p >= HOME) {
    const [hx, hy] = HOME_SPOT[seat];
    const off = (token - 1.5) * 0.34;
    return seat % 2 ? [hx, hy + off] : [hx + off, hy];
  }
  const [c, r] =
    p > LAST_MAIN
      ? HOME_LANE[seat][p - LAST_MAIN - 1]
      : loopCell(absOf(seat, p));
  return [c + 0.5, r + 0.5];
}

/* ---------------- Rules ---------------- */

export function newGame(players: Player[]): State {
  return {
    players,
    tokens: players.map(() => [-1, -1, -1, -1]),
    cur: 0,
    sixes: 0,
  };
}

export function legalMoves(s: State, die: number): Move[] {
  const out: Move[] = [];
  const mine = s.tokens[s.cur];
  const seen = new Set<number>();
  mine.forEach((p, t) => {
    if (p >= HOME) return;
    let to: number;
    if (p < 0) {
      if (die !== 6) return;
      to = 0;
    } else {
      to = p + die;
      if (to > HOME) return;
    }
    // tokens stacked on the same square make the same move; offer it once
    if (p >= 0 && seen.has(p)) return;
    if (p < 0 && seen.has(-1)) return;
    seen.add(p);
    out.push({ token: t, from: p, to });
  });
  return out;
}

/** Opponent tokens a move would send home: [playerIndex, token][]. */
export function capturesOf(s: State, m: Move): [number, number][] {
  const seat = s.players[s.cur].seat;
  const a = absOf(seat, m.to);
  if (a < 0 || SAFE.has(a)) return [];
  const hit: [number, number][] = [];
  s.tokens.forEach((ts, pi) => {
    if (pi === s.cur) return;
    ts.forEach((p, t) => {
      if (absOf(s.players[pi].seat, p) === a) hit.push([pi, t]);
    });
  });
  return hit;
}

export type Applied = {
  state: State;
  captured: [number, number][];
  home: boolean;
  won: boolean;
};

/** Apply a move (does not change whose turn it is). */
export function applyMove(s: State, m: Move): Applied {
  const captured = capturesOf(s, m);
  const tokens = s.tokens.map((ts) => ts.slice());
  tokens[s.cur][m.token] = m.to;
  for (const [pi, t] of captured) tokens[pi][t] = -1;
  const won = tokens[s.cur].every((p) => p >= HOME);
  return { state: { ...s, tokens }, captured, home: m.to >= HOME, won };
}

export function nextTurn(s: State): State {
  return { ...s, cur: (s.cur + 1) % s.players.length, sixes: 0 };
}

/* ---------------- Danger & the bots ---------------- */

/** How many opponent tokens could land on loop square `a` with one roll (1–6 squares behind it). */
export function threatsAt(s: State, pi: number, a: number): number {
  if (a < 0 || SAFE.has(a)) return 0;
  let n = 0;
  s.tokens.forEach((ts, oi) => {
    if (oi === pi) return;
    const seat = s.players[oi].seat;
    ts.forEach((p) => {
      if (p < 0) {
        // a token in its pond threatens its own start square only via a 6, and start squares are safe
        return;
      }
      const oa = absOf(seat, p);
      if (oa < 0) return;
      const d = (a - oa + LOOP) % LOOP;
      // the opponent must still be on the loop when it gets there (not turning into its lane)
      if (d >= 1 && d <= 6 && p + d <= LAST_MAIN) n++;
    });
  });
  return n;
}

export type Reason =
  "home" | "capture" | "escape" | "out" | "safe" | "lane" | "ahead" | "only";

export type Scored = {
  move: Move;
  score: number;
  reason: Reason;
  victim?: number;
};

/** Hard-bot style evaluation of every legal move, best first, each with the main reason it's good. */
export function rankMoves(s: State, die: number): Scored[] {
  const pi = s.cur;
  const seat = s.players[pi].seat;
  const moves = legalMoves(s, die);
  const res = moves.map((m) => {
    let score = 0;
    let reason: Reason = "ahead";
    let victim: number | undefined;
    const caps = capturesOf(s, m);
    const fromA = absOf(seat, m.from);
    const toA = absOf(seat, m.to);
    const dangerBefore = m.from >= 0 ? threatsAt(s, pi, fromA) : 0;
    const dangerAfter = toA >= 0 ? threatsAt(s, pi, toA) : 0;
    if (m.to >= HOME) {
      score += 60;
      reason = "home";
    }
    if (caps.length) {
      const [vp, vt] = caps[0];
      score += 70 + s.tokens[vp][vt] * 0.8;
      reason = "capture";
      victim = vp;
    }
    if (m.from < 0) {
      score += 45;
      if (!caps.length) reason = "out";
    }
    // escaping: a token in reach of an opponent gets to safety
    if (dangerBefore > 0) {
      score += 18 * dangerBefore + m.from * 0.25;
      if (dangerAfter === 0 && reason === "ahead") reason = "escape";
    }
    if (dangerAfter > 0) score -= 22 * dangerAfter + m.to * 0.2;
    if (toA >= 0 && SAFE.has(toA) && m.from >= 0) {
      score += 14;
      if (reason === "ahead") reason = "safe";
    }
    if (m.from <= LAST_MAIN && m.to > LAST_MAIN && m.to < HOME) {
      score += 26;
      if (reason === "ahead") reason = "lane";
    }
    // a little for progress; prefer pushing tokens already far along
    score += die * 0.6 + m.from * 0.06;
    return { move: m, score, reason, victim } as Scored;
  });
  res.sort((a, b) => b.score - a.score);
  if (res.length === 1 && res[0].reason === "ahead") res[0].reason = "only";
  return res;
}

export function botMove(
  s: State,
  die: number,
  level: Level,
  rnd: () => number = Math.random,
): Move | null {
  const moves = legalMoves(s, die);
  if (!moves.length) return null;
  if (level === "easy") {
    // mostly random; now and then it does the obvious thing
    if (rnd() < 0.25) return rankMoves(s, die)[0].move;
    return moves[Math.floor(rnd() * moves.length)];
  }
  const ranked = rankMoves(s, die);
  if (level === "medium") {
    // a decent player who sometimes misses the best move
    if (ranked.length > 1 && rnd() < 0.3)
      return ranked[1 + Math.floor(rnd() * (ranked.length - 1))].move;
    return ranked[0].move;
  }
  return ranked[0].move;
}

/** Number of squares a player still has to travel (for "who's ahead"). */
export function remaining(ts: number[]) {
  return ts.reduce((a, p) => a + (p < 0 ? HOME + 6 : HOME - p), 0);
}
