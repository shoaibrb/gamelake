/**
 * Nine Men's Morris. 24 points on three nested squares joined at the middle of each side.
 * Point numbers: 0–7 the outer square, 8–15 the middle one, 16–23 the inner one; on each square, clockwise from
 * the top-left corner (corner, middle of the top, corner, middle of the right side, …). b[i]: 1 White (moves
 * first), -1 Black, 0 empty.
 *
 * Rules: each side has 9 stones. First both take turns placing a stone on any empty point; once all are placed,
 * a turn moves a stone along a line to a neighbouring empty point. A side down to 3 stones may fly to any empty
 * point (unless the "no flying" rule is on). Three stones of one colour in a row along a line form a mill: the
 * player who just closed it removes one stone of the other colour, but not one standing in a mill unless every
 * one of them does. Closing two mills at once still removes one stone. A side with fewer than 3 stones (on the
 * board and in hand) or with no legal move on its turn loses. The same position three times, or 50 moves in a row
 * (counting both players) after placing without a mill, is a draw.
 */
export type Side = 1 | -1;
export type Level = "easy" | "medium" | "hard";

export type State = {
  b: number[];
  turn: Side;
  /** Stones still to place: [White, Black]. */
  hand: [number, number];
  /** The side to move has just closed a mill and must now remove a stone. */
  take: boolean;
  /** Moves in a row after placing without a mill (both players' moves count). */
  quiet: number;
  /** A side down to 3 stones may fly (the usual rule; off for "no flying"). */
  fly: boolean;
};

/** One action on the board: place a stone, move one, or remove one of the other side's after a mill. */
export type Step = { kind: "place"; to: number } | { kind: "move"; from: number; to: number } | { kind: "take"; at: number };
/** A whole turn as Hops' search sees it: `from` -1 to place, `take` -1 when no mill is closed. */
export type Move = { from: number; to: number; take: number };

export const STONES = 9;
/** Moves in a row without a mill before the game is drawn. */
export const QUIET_LIMIT = 50;

/* ---------------- the board ---------------- */

const RING: [number, number][] = [
  [0, 0],
  [3, 0],
  [6, 0],
  [6, 3],
  [6, 6],
  [3, 6],
  [0, 6],
  [0, 3],
];
/** Each point's place on the 7×7 grid the board is drawn on: [x, y], 0–6, y down. */
export const XY: [number, number][] = Array.from({ length: 24 }, (_, i) => {
  const r = Math.floor(i / 8);
  const [x, y] = RING[i % 8];
  // ring 0 spans 0–6, ring 1 1–5, ring 2 2–4
  return [r + (x / 6) * (6 - 2 * r), r + (y / 6) * (6 - 2 * r)];
});
/** Standard names: files a–g left to right, ranks 1–7 bottom to top ("a7" is the top-left corner). */
export const pointName = (i: number) => `${String.fromCharCode(97 + XY[i][0])}${7 - XY[i][1]}`;

export const NEIGHBOURS: number[][] = Array.from({ length: 24 }, (_, i) => {
  const r = Math.floor(i / 8);
  const k = i % 8;
  const out = [r * 8 + ((k + 1) % 8), r * 8 + ((k + 7) % 8)];
  if (k % 2 === 1) {
    if (r > 0) out.push(i - 8);
    if (r < 2) out.push(i + 8);
  }
  return out;
});

/** Every line of three: four sides on each square, and the four crossing lines. */
export const MILLS: [number, number, number][] = [];
for (let r = 0; r < 3; r++) for (let k = 0; k < 8; k += 2) MILLS.push([r * 8 + k, r * 8 + k + 1, r * 8 + ((k + 2) % 8)]);
for (let k = 1; k < 8; k += 2) MILLS.push([k, k + 8, k + 16]);
/** The two lines through each point. */
export const MILLS_AT: number[][] = Array.from({ length: 24 }, (_, i) => MILLS.flatMap((m, j) => (m.includes(i) ? [j] : [])));

const bit = (i: number) => 1 << i;
const ADJ = NEIGHBOURS.map((ns) => ns.reduce((a, n) => a | bit(n), 0));
const MILL_MASK = MILLS.map((m) => bit(m[0]) | bit(m[1]) | bit(m[2]));
const MILLS_AT_MASK = MILLS_AT.map((js) => js.map((j) => MILL_MASK[j]));
const FULL = (1 << 24) - 1;

function pc(x: number) {
  x = x - ((x >>> 1) & 0x55555555);
  x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
  return (((x + (x >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24;
}
/** Lowest set bit's index. */
const low = (x: number) => 31 - Math.clz32(x & -x);
const closes = (mine: number, at: number) => {
  for (const m of MILLS_AT_MASK[at]) if ((mine & m) === m) return true;
  return false;
};
/** Points of `side` standing in a closed mill. */
function inMills(mine: number) {
  let out = 0;
  for (const m of MILL_MASK) if ((mine & m) === m) out |= m;
  return out;
}
/** Stones the other side may remove: those outside mills, or any if every stone is in one. */
function removableMask(theirs: number) {
  const free = theirs & ~inMills(theirs);
  return free || theirs;
}

const maskOf = (b: number[], side: number) => b.reduce((a, v, i) => (v === side ? a | bit(i) : a), 0);
const handOf = (s: State, side: Side) => s.hand[side === 1 ? 0 : 1];

/* ---------------- the game, one step at a time ---------------- */

export function initial(fly = true): State {
  return { b: new Array(24).fill(0), turn: 1, hand: [STONES, STONES], take: false, quiet: 0, fly };
}

export const placing = (s: State, side: Side = s.turn) => handOf(s, side) > 0;
export const stonesOf = (s: State, side: Side) => s.b.filter((v) => v === side).length;
/** Stones still in the game (on the board and in hand). */
export const strength = (s: State, side: Side) => stonesOf(s, side) + handOf(s, side);
/** Can `side` fly right now (down to 3 stones, all placed, flying allowed)? */
export const flying = (s: State, side: Side = s.turn) => s.fly && !placing(s, side) && stonesOf(s, side) === 3;

/** Does a stone of `side` on `at` complete a line on board `b`? */
export const millAt = (b: number[], at: number, side: number) => MILLS_AT[at].some((j) => MILLS[j].every((p) => b[p] === side));
/** Every closed mill on the board: [line index, side]. */
export const closedMills = (b: number[]) =>
  MILLS.flatMap((m, j) => (b[m[0]] !== 0 && b[m[0]] === b[m[1]] && b[m[0]] === b[m[2]] ? [[j, b[m[0]]] as [number, number]] : []));
/** The stones of `side` that may be removed now. */
export function removable(b: number[], side: Side): number[] {
  const m = removableMask(maskOf(b, side));
  return Array.from({ length: 24 }, (_, i) => i).filter((i) => m & bit(i));
}

/** Where the stone on `from` may go (empty if none). */
export function targets(s: State, from: number): number[] {
  if (s.take || placing(s) || s.b[from] !== s.turn) return [];
  if (flying(s)) return s.b.flatMap((v, i) => (v === 0 ? [i] : []));
  return NEIGHBOURS[from].filter((n) => s.b[n] === 0);
}

/** Every legal step for the side to move. */
export function steps(s: State): Step[] {
  if (s.take) return removable(s.b, s.turn === 1 ? -1 : 1).map((at) => ({ kind: "take", at }));
  if (placing(s)) return s.b.flatMap((v, to) => (v === 0 ? [{ kind: "place", to } as Step] : []));
  const out: Step[] = [];
  s.b.forEach((v, from) => {
    if (v === s.turn) for (const to of targets(s, from)) out.push({ kind: "move", from, to });
  });
  return out;
}

export const sameStep = (a: Step, b: Step) =>
  a.kind === b.kind &&
  (a.kind === "take" ? a.at === (b as { at: number }).at : a.to === (b as { to: number }).to && (a.kind === "place" || a.from === (b as { from: number }).from));

/** Is `st` legal now? (The table server checks every step with this.) */
export const isLegal = (s: State, st: Step) => steps(s).some((x) => sameStep(x, st));

/**
 * Apply a legal step. Placing or moving onto a point that closes a mill leaves the same side to move with
 * `take` set (unless the other side has no stone on the board to remove); otherwise the turn passes.
 */
export function apply(s: State, st: Step): State {
  const b = s.b.slice();
  const them: Side = s.turn === 1 ? -1 : 1;
  if (st.kind === "take") {
    b[st.at] = 0;
    return { ...s, b, turn: them, take: false, quiet: 0 };
  }
  const hand: [number, number] = [s.hand[0], s.hand[1]];
  let quiet = s.quiet;
  if (st.kind === "place") {
    hand[s.turn === 1 ? 0 : 1]--;
  } else {
    b[st.from] = 0;
    quiet++;
  }
  b[st.to] = s.turn;
  if (millAt(b, st.to, s.turn) && b.some((v) => v === them)) return { ...s, b, hand, take: true, quiet: 0 };
  return { ...s, b, hand, turn: them, take: false, quiet: millAt(b, st.to, s.turn) ? 0 : quiet };
}

/** A whole turn as steps. */
export const stepsOf = (m: Move): Step[] => [
  m.from < 0 ? { kind: "place", to: m.to } : { kind: "move", from: m.from, to: m.to },
  ...(m.take >= 0 ? [{ kind: "take", at: m.take } as Step] : []),
];
export const play = (s: State, m: Move) => stepsOf(m).reduce(apply, s);

/** The position for the repetition rule (only ever compared between positions with the side to move). */
export const key = (s: State) => `${s.turn}${s.hand[0]}${s.hand[1]}:${s.b.map((v) => (v === 1 ? "w" : v === -1 ? "b" : ".")).join("")}`;

export type Reason = "stones" | "blocked" | "repeat" | "quiet";
export type Outcome = { over: false } | { over: true; winner: Side | 0; reason: Reason };

/**
 * Is the game over at the start of this turn? `hist` holds the keys of the positions at the start of every turn
 * since the last stone was placed or removed (positions before that can never come back), this one included.
 */
export function outcome(s: State, hist: string[]): Outcome {
  if (s.take) return { over: false };
  const me = s.turn;
  const them: Side = me === 1 ? -1 : 1;
  if (strength(s, me) < 3) return { over: true, winner: them, reason: "stones" };
  if (strength(s, them) < 3) return { over: true, winner: me, reason: "stones" };
  if (!steps(s).length) return { over: true, winner: them, reason: "blocked" };
  const k = key(s);
  if (hist.filter((h) => h === k).length >= 3) return { over: true, winner: 0, reason: "repeat" };
  if (s.quiet >= QUIET_LIMIT) return { over: true, winner: 0, reason: "quiet" };
  return { over: false };
}

/** After a step: the history for the repetition rule (reset whenever a stone is placed or removed). */
export function nextHist(prev: string[], st: Step, n: State): string[] {
  if (n.take) return prev;
  return st.kind === "move" ? [...prev, key(n)] : [key(n)];
}

/* ---------------- Hops: alpha-beta over bitboards ---------------- */

/** A position from the side to move's point of view. */
type P = { m: number; o: number; hm: number; ho: number; quiet: number };

const WIN = 1_000_000;

function genMoves(p: P, fly: boolean, out: number[]): void {
  // a move packed in one number: (from + 1) * 625 + to * 25 + (take + 1)
  const empty = FULL & ~(p.m | p.o);
  const push = (from: number, to: number, mine: number) => {
    if (closes(mine, to) && p.o) {
      let r = removableMask(p.o);
      while (r) {
        const t = low(r);
        r &= r - 1;
        out.push((from + 1) * 625 + to * 25 + t + 1);
      }
    } else out.push((from + 1) * 625 + to * 25);
  };
  if (p.hm > 0) {
    let e = empty;
    while (e) {
      const to = low(e);
      e &= e - 1;
      push(-1, to, p.m | bit(to));
    }
    return;
  }
  const canFly = fly && pc(p.m) === 3;
  let src = p.m;
  while (src) {
    const from = low(src);
    src &= src - 1;
    let e = canFly ? empty : ADJ[from] & empty;
    while (e) {
      const to = low(e);
      e &= e - 1;
      push(from, to, (p.m & ~bit(from)) | bit(to));
    }
  }
}

const unpack = (x: number): Move => ({ from: Math.floor(x / 625) - 1, to: Math.floor((x % 625) / 25), take: (x % 25) - 1 });

/** The position after a packed move, seen from the other side. */
function after(p: P, x: number): P {
  const from = Math.floor(x / 625) - 1;
  const to = Math.floor((x % 625) / 25);
  const take = (x % 25) - 1;
  let m = p.m | bit(to);
  let quiet = p.quiet;
  if (from >= 0) {
    m &= ~bit(from);
    quiet++;
  }
  const o = take >= 0 ? p.o & ~bit(take) : p.o;
  if (take >= 0 || closes(m, to)) quiet = 0;
  return { m: o, o: m, hm: p.ho, ho: from < 0 ? p.hm - 1 : p.hm, quiet };
}

const tkey = (p: P) => (p.m * 16777216 + p.o) * 20 + p.hm * 2 + (p.hm - p.ho === 1 ? 1 : 0);

/** Empty points where `mine` would close a mill (two in a line and the third free). */
function threatPoints(mine: number, empty: number) {
  let out = 0;
  for (const mm of MILL_MASK) {
    const have = mine & mm;
    if (pc(have) === 2 && (empty & mm & ~have) !== 0) out |= mm & ~have;
  }
  return out;
}

/** Empty points a stone of `mine` can reach in one move (or any empty point when flying). */
function reach(mine: number, empty: number, fly: boolean) {
  if (fly) return empty;
  let r = 0;
  let src = mine;
  while (src) {
    const i = low(src);
    src &= src - 1;
    r |= ADJ[i];
  }
  return r & empty;
}

function mobility(mine: number, empty: number, fly: boolean) {
  if (fly) return pc(mine) * pc(empty);
  let n = 0;
  let src = mine;
  while (src) {
    const i = low(src);
    src &= src - 1;
    n += pc(ADJ[i] & empty);
  }
  return n;
}

/** Stones of `mine` with no empty neighbour. */
function blocked(mine: number, empty: number) {
  let n = 0;
  let src = mine;
  while (src) {
    const i = low(src);
    src &= src - 1;
    if (!(ADJ[i] & empty)) n++;
  }
  return n;
}

/**
 * Mills that can be opened and closed again: a stone in a closed mill with a free neighbour to step out to. A
 * "double mill" is a stone that steps between two lines, closing one each time it moves.
 */
function millPlay(mine: number, theirs: number, empty: number) {
  let open = 0;
  let double = 0;
  const closed = inMills(mine);
  let src = closed;
  while (src) {
    const i = low(src);
    src &= src - 1;
    let e = ADJ[i] & empty;
    while (e) {
      const to = low(e);
      e &= e - 1;
      const moved = (mine & ~bit(i)) | bit(to);
      if (closes(moved, to)) double++;
      // stepping out is only worth it if the other side can't step into the gap
      else if (!(ADJ[i] & theirs)) open++;
    }
  }
  return { open, double };
}

/** Moves that would close a mill right now (a stone next to the gap of one of its lines, not from that line). */
function closers(mine: number, empty: number, fly: boolean) {
  let n = 0;
  for (const mm of MILL_MASK) {
    const have = mine & mm;
    if (pc(have) !== 2) continue;
    const gap = mm & ~have;
    if (!(gap & empty)) continue;
    const g = low(gap);
    if (fly || ADJ[g] & mine & ~mm) n++;
  }
  return n;
}

/** How good the position is for the side to move, in hundredths of a stone, more or less. */
function evaluate(p: P, fly: boolean): number {
  const empty = FULL & ~(p.m | p.o);
  const mm = pc(p.m);
  const mo = pc(p.o);
  const matM = mm + p.hm;
  const matO = mo + p.ho;
  let s = (matM - matO) * 1000;
  if (p.hm > 0 || p.ho > 0) {
    // placing: lines of two with the third point free, the crossing points, and room to move later
    const tm = threatPoints(p.m, empty);
    const to = threatPoints(p.o, empty);
    // the side to move closes one of its own next; the other side's threats can only be blocked one at a time
    s += (tm ? 400 : 0) + pc(tm) * 40 - (pc(to) >= 2 ? 300 : 0) - pc(to) * 45;
    s += (pc(inMills(p.m)) - pc(inMills(p.o))) * 12;
    s += (pc(reach(p.m, empty, false)) - pc(reach(p.o, empty, false))) * 9;
    s += (blocked(p.o, empty) - blocked(p.m, empty)) * 25;
    const CROSS = bit(9) | bit(11) | bit(13) | bit(15);
    s += (pc(p.m & CROSS) - pc(p.o & CROSS)) * 18;
    return s;
  }
  const flyM = fly && mm === 3;
  const flyO = fly && mo === 3;
  if (flyM || flyO) {
    // with three stones every free line of two is a threat
    const tm = threatPoints(p.m, empty);
    const to = threatPoints(p.o, empty);
    const cm = flyM ? (tm ? 1 : 0) : closers(p.m, empty, false);
    const co = flyO ? pc(to) : closers(p.o, empty, false);
    s += cm ? 500 : 0;
    s -= co >= 2 ? 600 : co * 120;
    s += (pc(tm) - pc(to)) * 30;
    if (!flyM) s += mobility(p.m, empty, false) * 4 - blocked(p.m, empty) * 10;
    if (!flyO) s -= mobility(p.o, empty, false) * 4 - blocked(p.o, empty) * 10;
    return s;
  }
  const mobM = mobility(p.m, empty, false);
  const mobO = mobility(p.o, empty, false);
  // a side about to run out of moves: very bad for it
  if (mobO <= 2) s += (3 - mobO) * 120;
  if (mobM <= 2) s -= (3 - mobM) * 120;
  s += (mobM - mobO) * 12;
  s += (blocked(p.o, empty) - blocked(p.m, empty)) * 22;
  const a = millPlay(p.m, p.o, empty);
  const b = millPlay(p.o, p.m, empty);
  s += (a.double ? 350 + a.double * 40 : 0) - (b.double ? 300 + b.double * 40 : 0);
  s += a.open * 60 - b.open * 50;
  s += (closers(p.m, empty, false) ? 220 : 0) - closers(p.o, empty, false) * 90;
  s += (pc(inMills(p.m)) - pc(inMills(p.o))) * 10;
  return s;
}

class Timeout extends Error {}

type Ctx = {
  fly: boolean;
  deadline: number;
  nodes: number;
  tt: Map<number, { d: number; v: number; f: 0 | 1 | 2; mv: number }>;
  /** Positions on the way here and in the game so far (keys), for the repetition draw. */
  path: number[];
  killers: number[][];
};

function order(p: P, moves: number[], best: number, ctx: Ctx, ply: number) {
  const empty = FULL & ~(p.m | p.o);
  const theirThreats = threatPoints(p.o, empty);
  const k = ctx.killers[ply] ?? [];
  const score = (x: number) => {
    if (x === best) return 1e6;
    let v = 0;
    const to = Math.floor((x % 625) / 25);
    if (x % 25) v += 5000;
    if (theirThreats & bit(to)) v += 3000;
    if (k.includes(x)) v += 1000;
    return v + pc(ADJ[to] & empty);
  };
  const sc = moves.map(score);
  const idx = moves.map((_, i) => i).sort((a, b) => sc[b] - sc[a]);
  return idx.map((i) => moves[i]);
}

function negamax(p: P, depth: number, alpha: number, beta: number, ply: number, ctx: Ctx): number {
  if ((++ctx.nodes & 1023) === 0 && Date.now() > ctx.deadline) throw new Timeout();
  if (pc(p.m) + p.hm < 3) return -WIN + ply;
  if (p.quiet >= QUIET_LIMIT) return 0;
  const k = tkey(p);
  if (ply > 0 && p.hm === 0 && p.ho === 0 && ctx.path.includes(k)) return 0;
  const moves: number[] = [];
  genMoves(p, ctx.fly, moves);
  if (!moves.length) return -WIN + ply;
  if (depth <= 0) return evaluate(p, ctx.fly);
  const a0 = alpha;
  const hit = ctx.tt.get(k);
  if (hit && hit.d >= depth) {
    if (hit.f === 0) return hit.v;
    if (hit.f === 1 && hit.v >= beta) return hit.v;
    if (hit.f === 2 && hit.v <= alpha) return hit.v;
  }
  let best = -Infinity;
  let bestMove = moves[0];
  ctx.path.push(k);
  try {
    for (const x of order(p, moves, hit?.mv ?? -1, ctx, ply)) {
      const v = -negamax(after(p, x), depth - 1, -beta, -alpha, ply + 1, ctx);
      if (v > best) {
        best = v;
        bestMove = x;
      }
      if (v > alpha) alpha = v;
      if (alpha >= beta) {
        if (!(x % 25)) {
          const ks = (ctx.killers[ply] ??= []);
          if (!ks.includes(x)) {
            ks.unshift(x);
            ks.length = Math.min(ks.length, 2);
          }
        }
        break;
      }
    }
  } finally {
    ctx.path.pop();
  }
  ctx.tt.set(k, { d: depth, v: best, f: best <= a0 ? 2 : best >= beta ? 1 : 0, mv: bestMove });
  return best;
}

const toP = (s: State): P => ({
  m: maskOf(s.b, s.turn),
  o: maskOf(s.b, -s.turn),
  hm: handOf(s, s.turn),
  ho: handOf(s, s.turn === 1 ? -1 : 1),
  quiet: s.quiet,
});

/** Game positions so far (moving phase) as search keys, so Hops sees repetitions coming. */
function pathFrom(s: State, hist: string[]): number[] {
  const out: number[] = [];
  for (const h of hist) {
    const [head, board] = h.split(":");
    const turn: Side = head[0] === "-" ? -1 : 1;
    const hands = head.slice(turn === -1 ? 2 : 1);
    const b = board.split("").map((c) => (c === "w" ? 1 : c === "b" ? -1 : 0));
    const st: State = { ...s, b, turn, hand: [Number(hands[0]), Number(hands[1])], take: false };
    out.push(tkey(toP(st)));
  }
  return out;
}

export type Scored = { move: Move; score: number };

/**
 * Every turn for the side to move with its score from an iterative-deepening search (best first). When the side
 * to move has a stone to remove, the "turns" are the removals (`from` and `to` -1).
 */
export function analyse(s: State, depth: number, ms = 1000, opts: { noise?: number; rng?: () => number; hist?: string[] } = {}): Scored[] {
  const rng = opts.rng ?? Math.random;
  const ctx: Ctx = {
    fly: s.fly,
    deadline: Date.now() + ms,
    nodes: 0,
    tt: new Map(),
    path: opts.hist ? pathFrom(s, opts.hist) : [],
    killers: [],
  };
  let roots: { x: number; child: P; move: Move }[];
  if (s.take) {
    const them: Side = s.turn === 1 ? -1 : 1;
    roots = removable(s.b, them).map((at) => {
      const n = apply(s, { kind: "take", at });
      return { x: at, child: toP(n), move: { from: -1, to: -1, take: at } };
    });
  } else {
    const p = toP(s);
    const xs: number[] = [];
    genMoves(p, s.fly, xs);
    roots = xs.map((x) => ({ x, child: after(p, x), move: unpack(x) }));
  }
  const noise = opts.noise ?? 0;
  const jitter = roots.map(() => (noise ? (rng() - 0.5) * 2 * noise : 0));
  let scored: Scored[] = roots.map((r) => ({ move: r.move, score: 0 }));
  if (roots.length <= 1) return scored;
  let order2 = roots.map((_, i) => i);
  for (let d = 1; d <= depth; d++) {
    try {
      const vals: number[] = new Array(roots.length).fill(-Infinity);
      let alpha = -Infinity;
      for (const i of order2) {
        // a small window around the best so far keeps the order of the rest roughly right for the next depth
        const v = -negamax(roots[i].child, d - 1, -Infinity, -(alpha - 400), 1, ctx);
        vals[i] = v + jitter[i];
        if (v > alpha) alpha = v;
      }
      order2 = order2.slice().sort((a, b) => vals[b] - vals[a]);
      scored = order2.map((i) => ({ move: roots[i].move, score: vals[i] }));
      if (Math.abs(scored[0].score) > WIN - 1000) break;
    } catch (e) {
      if (e instanceof Timeout) break;
      throw e;
    }
  }
  return scored;
}

/** How Hops plays at each level: search depth, thinking time, how often he slips, how fuzzy his judgement is. */
export const LEVELS: Record<Level, { depth: number; ms: number; slip: number; noise: number }> = {
  easy: { depth: 2, ms: 150, slip: 0.3, noise: 260 },
  medium: { depth: 4, ms: 400, slip: 0.06, noise: 60 },
  hard: { depth: 24, ms: 1300, slip: 0, noise: 0 },
};

/** Hops' turn (or, with a stone to remove, which one). `hist` as for `outcome`. */
export function botMove(s: State, level: Level, hist: string[] = [], rng: () => number = Math.random): Move {
  const cfg = LEVELS[level];
  const all = analyse(s, 1, 50, { hist });
  if (all.length === 1) return all[0].move;
  // a slip: any turn that doesn't simply give a stone away
  if (rng() < cfg.slip) {
    const sane = all.filter((x) => x.score > all[0].score - 900);
    const pool = sane.length ? sane : all;
    return pool[Math.floor(rng() * pool.length)].move;
  }
  const scored = analyse(s, cfg.depth, cfg.ms, { noise: cfg.noise, rng, hist });
  const top = scored.filter((x) => x.score >= scored[0].score - (level === "hard" ? 1 : 10));
  return top[Math.floor(rng() * top.length)].move;
}

/** A quick, cheap turn for the table server (timeouts and players who left). */
export function serverMove(s: State, hist: string[] = []): Move {
  return analyse(s, 3, 60, { hist })[0].move;
}

/* ---------------- Teach me ---------------- */

export type LessonKind =
  | "placeMill"
  | "placeBlock"
  | "placeFork"
  | "placeTwo"
  | "placeCross"
  | "place"
  | "moveMill"
  | "moveDouble"
  | "moveBlock"
  | "moveOpen"
  | "moveTrap"
  | "move"
  | "flyMill"
  | "flyBlock"
  | "fly"
  | "takeThreat"
  | "takeBlock"
  | "takeMill"
  | "take";
/** What Hops suggests: the step to make now (a place, a move or a removal) and the plain-words reason. */
export type Lesson = { kind: LessonKind; step: Step };

/** Hops suggests a step for the side to move and works out why. */
export function teach(s: State, hist: string[] = []): Lesson | null {
  const all = steps(s);
  if (!all.length) return null;
  const best = analyse(s, 8, 450, { hist })[0].move;
  const me = s.turn;
  const them: Side = me === 1 ? -1 : 1;
  const mine = maskOf(s.b, me);
  const theirs = maskOf(s.b, them);
  const empty = FULL & ~(mine | theirs);

  if (s.take) {
    const at = best.take;
    const step: Step = { kind: "take", at };
    const theirFree = theirs & ~inMills(theirs);
    if (!theirFree) return { kind: "takeMill", step };
    // it would help close a mill next turn: one of two in a line with the third point free and reachable, or the
    // stone next to such a gap that would step into it
    const tp = threatPoints(theirs, empty);
    const anywhere = placing(s, them) || flying(s, them);
    let threat = false;
    for (const mm of MILL_MASK) {
      if (pc(theirs & mm) !== 2 || !(mm & tp)) continue;
      const gap = low(mm & tp);
      const steppers = ADJ[gap] & theirs & ~mm;
      if (mm & bit(at)) {
        if (anywhere || steppers) threat = true;
      } else if (!anywhere && steppers & bit(at)) threat = true;
    }
    if (threat) return { kind: "takeThreat", step };
    // it sits on the free point of one of your lines of two
    if (MILLS_AT_MASK[at].some((mm) => pc(mine & mm) === 2)) return { kind: "takeBlock", step };
    return { kind: "take", step };
  }

  const step = stepsOf(best)[0];
  const to = best.to;
  const theirThreat = threatPoints(theirs, empty) & bit(to);
  if (best.from < 0) {
    if (best.take >= 0) return { kind: "placeMill", step };
    if (theirThreat) return { kind: "placeBlock", step };
    const before = pc(threatPoints(mine, empty));
    const after2 = pc(threatPoints(mine | bit(to), empty & ~bit(to)));
    if (after2 >= 2 && after2 > before) return { kind: "placeFork", step };
    if (after2 > before) return { kind: "placeTwo", step };
    if (to === 9 || to === 11 || to === 13 || to === 15) return { kind: "placeCross", step };
    return { kind: "place", step };
  }
  const fl = flying(s);
  const moved = (mine & ~bit(best.from)) | bit(to);
  if (best.take >= 0) {
    if (fl) return { kind: "flyMill", step };
    // it stepped out of one mill into another: next turn it can step back and close the first one again
    if (closes(mine, best.from) && NEIGHBOURS[best.from].includes(to)) return { kind: "moveDouble", step };
    return { kind: "moveMill", step };
  }
  // the other side's gap, counted before this stone moves
  const canReach = (gap: number) => placing(s, them) || flying(s, them) || (ADJ[gap] & theirs) !== 0;
  if (theirThreat && canReach(to)) return { kind: fl ? "flyBlock" : "moveBlock", step };
  if (fl) return { kind: "fly", step };
  const emptyAfter = FULL & ~(moved | theirs);
  if (closes(mine, best.from) && closes(moved | bit(best.from), best.from) && !(ADJ[best.from] & theirs)) return { kind: "moveOpen", step };
  const mobBefore = mobility(theirs, empty, false);
  const mobAfter = mobility(theirs, emptyAfter, false);
  if (mobAfter < mobBefore && mobAfter <= 3) return { kind: "moveTrap", step };
  return { kind: "move", step };
}
