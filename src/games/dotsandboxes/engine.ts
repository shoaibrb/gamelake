/**
 * Dots and Boxes: an n×n grid of boxes ((n + 1)² dots). Players take turns drawing one line between two
 * neighbouring dots; whoever draws the fourth side of a box claims it and must draw again. Most boxes wins.
 *
 * Lines are numbered horizontals first (row by row, r = 0…n, c = 0…n-1), then verticals (r = 0…n-1,
 * c = 0…n). Boxes are numbered row by row.
 *
 * Hops' brain works on a compact position (drawn lines + sides per box) and knows the classic theory:
 * safe lines (no third side), the long chain rule (fight for control while safe lines last), chains and
 * loops in the endgame, and double-dealing (take all but two, hand the last two back to keep control).
 */

export type Size = 3 | 5 | 7;
export const SIZES: Size[] = [3, 5, 7];
export type Kind = "human" | "bot";
export type Level = "easy" | "medium" | "hard";
/** `char`: who it is (0 you, 1 Hops, 2 Pip, 3 Shelly). */
export type Player = { kind: Kind; char: number };
export type State = {
  n: number;
  /** Per line: the player who drew it, or -1. */
  lines: number[];
  /** Per box: the player who claimed it, or -1. */
  boxes: number[];
  players: Player[];
  cur: number;
  moves: number;
};

/* ---------------- geometry ---------------- */

export type Geo = {
  n: number;
  /** Lines and boxes. */
  L: number;
  B: number;
  /** Horizontal lines (the first NH line numbers). */
  NH: number;
  /** The two boxes beside each line (-1 for the outside): lb[2l], lb[2l + 1]. */
  lb: Int16Array;
  /** Each box's four lines: top, bottom, left, right. */
  bl: Int16Array;
  /** Each line's two dots as x1, y1, x2, y2 (x = column, y = row). */
  ends: Int8Array;
};

const GEOS = new Map<number, Geo>();
export function geo(n: number): Geo {
  const hit = GEOS.get(n);
  if (hit) return hit;
  const NH = (n + 1) * n;
  const L = 2 * n * (n + 1);
  const B = n * n;
  const lb = new Int16Array(2 * L).fill(-1);
  const bl = new Int16Array(4 * B);
  const ends = new Int8Array(4 * L);
  for (let r = 0; r <= n; r++)
    for (let c = 0; c < n; c++) {
      const l = r * n + c;
      lb[2 * l] = r > 0 ? (r - 1) * n + c : -1;
      lb[2 * l + 1] = r < n ? r * n + c : -1;
      ends.set([c, r, c + 1, r], 4 * l);
    }
  for (let r = 0; r < n; r++)
    for (let c = 0; c <= n; c++) {
      const l = NH + r * (n + 1) + c;
      lb[2 * l] = c > 0 ? r * n + c - 1 : -1;
      lb[2 * l + 1] = c < n ? r * n + c : -1;
      ends.set([c, r, c, r + 1], 4 * l);
    }
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++) {
      const b = r * n + c;
      const left = NH + r * (n + 1) + c;
      bl.set([r * n + c, (r + 1) * n + c, left, left + 1], 4 * b);
    }
  const g: Geo = { n, L, B, NH, lb, bl, ends };
  GEOS.set(n, g);
  return g;
}

/** The line between dots (x1, y1) and (x2, y2), or -1 if they aren't neighbours. */
export function lineBetween(n: number, x1: number, y1: number, x2: number, y2: number): number {
  if (y1 === y2 && Math.abs(x1 - x2) === 1) {
    const c = Math.min(x1, x2);
    return y1 >= 0 && y1 <= n && c >= 0 && c < n ? y1 * n + c : -1;
  }
  if (x1 === x2 && Math.abs(y1 - y2) === 1) {
    const r = Math.min(y1, y2);
    return x1 >= 0 && x1 <= n && r >= 0 && r < n ? (n + 1) * n + r * (n + 1) + x1 : -1;
  }
  return -1;
}

/* ---------------- the game ---------------- */

export function newGame(n: number, players: Player[]): State {
  const g = geo(n);
  return { n, lines: new Array(g.L).fill(-1), boxes: new Array(g.B).fill(-1), players, cur: 0, moves: 0 };
}

/** Draw `line` for the player to move. Null if it's taken or out of range. The player moves again after a claim. */
export function play(s: State, line: number): { state: State; claimed: number[] } | null {
  const g = geo(s.n);
  if (!Number.isInteger(line) || line < 0 || line >= g.L || s.lines[line] !== -1) return null;
  const lines = s.lines.slice();
  lines[line] = s.cur;
  const boxes = s.boxes.slice();
  const claimed: number[] = [];
  for (let k = 0; k < 2; k++) {
    const b = g.lb[2 * line + k];
    if (b < 0) continue;
    let all = true;
    for (let j = 0; j < 4; j++) if (lines[g.bl[4 * b + j]] === -1) all = false;
    if (all) {
      boxes[b] = s.cur;
      claimed.push(b);
    }
  }
  const cur = claimed.length ? s.cur : (s.cur + 1) % s.players.length;
  return { state: { ...s, lines, boxes, cur, moves: s.moves + 1 }, claimed };
}

export function scores(s: State): number[] {
  const out = new Array(s.players.length).fill(0);
  for (const o of s.boxes) if (o >= 0) out[o]++;
  return out;
}

export const isOver = (s: State) => s.boxes.every((o) => o >= 0);

/** Once every box is claimed: the players with the most boxes (more than one is a tie). */
export function winners(s: State): number[] | null {
  if (!isOver(s)) return null;
  const sc = scores(s);
  const top = Math.max(...sc);
  return sc.map((v, i) => (v === top ? i : -1)).filter((i) => i >= 0);
}

/** Sides already drawn around a box. */
export function sidesOf(s: State, b: number): number {
  const g = geo(s.n);
  let k = 0;
  for (let j = 0; j < 4; j++) if (s.lines[g.bl[4 * b + j]] !== -1) k++;
  return k;
}

/** Boxes that would get their third side from `line` (the boxes it gives away). */
export function thirdSides(s: State, line: number): number[] {
  const g = geo(s.n);
  const out: number[] = [];
  for (let k = 0; k < 2; k++) {
    const b = g.lb[2 * line + k];
    if (b >= 0 && sidesOf(s, b) === 2) out.push(b);
  }
  return out;
}

/** Lines that give no box its third side (safe lines) left on the board. */
export function safeCount(s: State): number {
  return safeLines(toPos(s)).length;
}

/* ---------------- Hops' brain ---------------- */

/** A compact, mutable position: which lines are drawn and how many sides each box has. */
export type Pos = { g: Geo; drawn: Uint8Array; sides: Uint8Array };

export function toPos(s: State): Pos {
  const g = geo(s.n);
  const drawn = new Uint8Array(g.L);
  const sides = new Uint8Array(g.B);
  for (let l = 0; l < g.L; l++) if (s.lines[l] !== -1) draw({ g, drawn, sides }, l);
  return { g, drawn, sides };
}
const clone = (p: Pos): Pos => ({ g: p.g, drawn: p.drawn.slice(), sides: p.sides.slice() });

/** Draw a line; returns how many boxes it completes. */
function draw(p: Pos, l: number): number {
  p.drawn[l] = 1;
  let done = 0;
  for (let k = 0; k < 2; k++) {
    const b = p.g.lb[2 * l + k];
    if (b >= 0 && ++p.sides[b] === 4) done++;
  }
  return done;
}
function undraw(p: Pos, l: number) {
  p.drawn[l] = 0;
  for (let k = 0; k < 2; k++) {
    const b = p.g.lb[2 * l + k];
    if (b >= 0) p.sides[b]--;
  }
}
function key(p: Pos): string {
  let out = "";
  for (let i = 0; i < p.g.L; i += 15) {
    let v = 0;
    for (let j = 0; j < 15 && i + j < p.g.L; j++) if (p.drawn[i + j]) v |= 1 << j;
    out += String.fromCharCode(v + 1);
  }
  return out;
}
const other = (p: Pos, l: number, b: number) => (p.g.lb[2 * l] === b ? p.g.lb[2 * l + 1] : p.g.lb[2 * l]);
/** A box's undrawn lines. */
function openLines(p: Pos, b: number): number[] {
  const out: number[] = [];
  for (let j = 0; j < 4; j++) {
    const l = p.g.bl[4 * b + j];
    if (!p.drawn[l]) out.push(l);
  }
  return out;
}
/** Lines that give no box its third side. */
function safeLines(p: Pos): number[] {
  const out: number[] = [];
  for (let l = 0; l < p.g.L; l++) {
    if (p.drawn[l]) continue;
    const a = p.g.lb[2 * l];
    const b = p.g.lb[2 * l + 1];
    if ((a < 0 || p.sides[a] < 2) && (b < 0 || p.sides[b] < 2)) out.push(l);
  }
  return out;
}
/** Boxes with three sides: free for the taking. */
function capturable(p: Pos): number[] {
  const out: number[] = [];
  for (let b = 0; b < p.g.B; b++) if (p.sides[b] === 3) out.push(b);
  return out;
}
/** Take every box that can be taken, again and again. Returns how many. */
function takeAll(p: Pos): number {
  let total = 0;
  for (;;) {
    const c = capturable(p);
    if (!c.length) return total;
    for (const b of c) if (p.sides[b] === 3) total += draw(p, openLines(p, b)[0]);
  }
}
/** How many boxes the next player could take after `l` is drawn (taking everything). */
function gift(p: Pos, l: number): number {
  const q = clone(p);
  draw(q, l);
  return takeAll(q);
}
const unclaimed = (p: Pos) => p.sides.some((x) => x < 4);

/**
 * When no safe line is left, the open boxes form strings: chains of boxes with two sides each, ending on the
 * edge of the board or at a junction box (three or four open sides), and loops. Drawing any line opens one.
 */
type Seg = { boxes: number[]; loop: boolean; lines: number[]; open: number; sig: string | null };
function segments(p: Pos): Seg[] {
  const seen = new Uint8Array(p.g.B);
  const out: Seg[] = [];
  for (let b0 = 0; b0 < p.g.B; b0++) {
    if (seen[b0] || p.sides[b0] !== 2) continue;
    seen[b0] = 1;
    const [la, lz] = openLines(p, b0);
    const walk = (from: number, line: number): { boxes: number[]; end: number; loop: boolean } => {
      const boxes: number[] = [];
      let b = from;
      let l = line;
      for (;;) {
        const nb = other(p, l, b);
        if (nb === b0) return { boxes, end: b0, loop: true };
        if (nb < 0 || p.sides[nb] !== 2) return { boxes, end: nb, loop: false };
        seen[nb] = 1;
        boxes.push(nb);
        const ol = openLines(p, nb);
        l = ol[0] === l ? ol[1] : ol[0];
        b = nb;
      }
    };
    const a = walk(b0, la);
    let boxes: number[];
    let loop = false;
    let ends: number[];
    if (a.loop) {
      boxes = [b0, ...a.boxes];
      loop = true;
      ends = [];
    } else {
      const z = walk(b0, lz);
      boxes = [...a.boxes.slice().reverse(), b0, ...z.boxes];
      ends = [a.end, z.end];
    }
    const lines = new Set<number>();
    for (const b of boxes) for (const l of openLines(p, b)) lines.add(l);
    let open: number;
    if (boxes.length === 1) open = openLines(p, boxes[0])[0];
    else {
      // the line between the first two boxes: the middle of a 2-chain (a "hard-hearted handout"), any line of a loop
      const first = openLines(p, boxes[0]);
      const shared = first.find((l) => other(p, l, boxes[0]) === boxes[1]) ?? first[0];
      // a longer chain is opened at its end
      open = loop || boxes.length === 2 ? shared : (first.find((l) => l !== shared) ?? shared);
    }
    const free = loop || (ends[0] < 0 && ends[1] < 0);
    out.push({ boxes, loop, lines: [...lines], open, sig: free ? `${loop ? "L" : "C"}${boxes.length}` : null });
  }
  return out;
}

class OutOfTime extends Error {}
type Budget = { left: number };
const spend = (bd: Budget) => {
  if (--bd.left < 0) throw new OutOfTime();
};

/**
 * Value of a position with no safe line and nothing to take, for the player who has to open something:
 * boxes they'll get minus boxes the others get, with best play. For each string they could open, the other
 * player either takes it all and opens the next one, or takes all but two (four in a loop) and hands those
 * back, keeping control.
 */
function loonyValue(p: Pos, memo: Map<string, number>, bd: Budget): number {
  if (!unclaimed(p)) return 0;
  const k0 = key(p);
  const hit = memo.get(k0);
  if (hit !== undefined) return hit;
  spend(bd);
  const segs = segments(p);
  if (!segs.length) return approxValue(p);
  let best = -Infinity;
  const tried = new Set<string>();
  for (const s of segs) {
    if (s.sig) {
      if (tried.has(s.sig)) continue;
      tried.add(s.sig);
    }
    const r = openSeg(p, s);
    const v = loonyValue(r.q, memo, bd);
    best = Math.max(best, -handout(s, r.k, v));
  }
  memo.set(k0, best);
  return best;
}
/** Everything in the string taken, and anything that takes along with it. */
function openSeg(p: Pos, s: Seg): { q: Pos; k: number } {
  const q = clone(p);
  let k = 0;
  for (const l of s.lines) if (!q.drawn[l]) k += draw(q, l);
  k += takeAll(q);
  return { q, k };
}
/** What the player handed string `s` (worth `k` boxes, then `v` for whoever opens next) makes of it. */
function handout(s: Seg, k: number, v: number): number {
  const n = s.boxes.length;
  if (n <= 2) return k + v;
  return Math.max(k + v, k - (s.loop ? 8 : 4) - v);
}

/** A quick estimate of loonyValue: every connected group of boxes counted as one chain (or loop). */
function approxValue(p: Pos): number {
  const seen = new Uint8Array(p.g.B);
  const comps: string[] = [];
  for (let b0 = 0; b0 < p.g.B; b0++) {
    if (seen[b0] || p.sides[b0] === 4) continue;
    seen[b0] = 1;
    const stack = [b0];
    let size = 0;
    let loop = true;
    while (stack.length) {
      const b = stack.pop() as number;
      size++;
      if (p.sides[b] !== 2) loop = false;
      for (const l of openLines(p, b)) {
        const nb = other(p, l, b);
        if (nb < 0) loop = false;
        else if (!seen[nb]) {
          seen[nb] = 1;
          stack.push(nb);
        }
      }
    }
    comps.push(`${loop ? "L" : "C"}${size}`);
  }
  return multisetValue(comps.sort(), new Map());
}
function multisetValue(ms: string[], memo: Map<string, number>): number {
  if (!ms.length) return 0;
  const k = ms.join();
  const hit = memo.get(k);
  if (hit !== undefined) return hit;
  let best = -Infinity;
  for (let i = 0; i < ms.length; i++) {
    if (i > 0 && ms[i] === ms[i - 1]) continue;
    const loop = ms[i][0] === "L";
    const n = Number(ms[i].slice(1));
    const v = multisetValue([...ms.slice(0, i), ...ms.slice(i + 1)], memo);
    const opp = n <= 2 ? n + v : Math.max(n + v, n - (loop ? 8 : 4) - v);
    best = Math.max(best, -opp);
  }
  memo.set(k, best);
  return best;
}

/** Value for the player to move while safe lines remain: both sides play safe lines until none are left. */
function safeValue(p: Pos, memo: Map<string, number>, lmemo: Map<string, number>, bd: Budget, exact: boolean): number {
  const safe = safeLines(p);
  if (!safe.length) return exact ? loonyValue(p, lmemo, bd) : approxValue(p);
  const k0 = key(p);
  const hit = memo.get(k0);
  if (hit !== undefined) return hit;
  spend(bd);
  let best = -Infinity;
  for (const l of safe) {
    draw(p, l);
    try {
      best = Math.max(best, -safeValue(p, memo, lmemo, bd, exact));
    } finally {
      undraw(p, l);
    }
  }
  memo.set(k0, best);
  return best;
}

/** Why a line is good, for Teach me. */
export type Reason =
  | "take" // a free box
  | "takeAll" // take them all: keeping control isn't worth two boxes here
  | "double" // take all but two, hand the last two back
  | "doubleLoop" // the same in a loop: hand back four
  | "control" // a safe line that wins the fight for control
  | "safe" // gives nothing away
  | "giveOne" // nothing safe left: give the smallest string
  | "giveMiddle" // the middle of a 2-chain, so it can't be handed back
  | "giveLoop" // open a loop
  | "giveChain" // only long chains left: give the shortest
  | "sacrifice" // give a box away now to win control of the long chains later
  | "least" // every line gives something: this gives least
  | "only";
export type Advice = { line: number; reason: Reason; count: number };

const pickOf = <T>(l: T[], rand: () => number): T => l[Math.floor(rand() * l.length)];

/** A capturing line (the open side of a three-sided box). */
function takeLine(p: Pos, b: number): number {
  return openLines(p, b)[0];
}

/**
 * Double-dealing chances right now: a three-sided box whose neighbour has two sides and ends the chain
 * (a "domino" can be left), or the last four boxes of an opened loop.
 */
type Deal = { line: number; boxes: number[]; loop: boolean };
function deals(p: Pos): Deal[] {
  const out: Deal[] = [];
  for (const b of capturable(p)) {
    const l = takeLine(p, b);
    const b2 = other(p, l, b);
    if (b2 < 0 || p.sides[b2] !== 2) continue;
    const l2 = openLines(p, b2).find((x) => x !== l);
    if (l2 === undefined) continue;
    const b3 = other(p, l2, b2);
    if (b3 < 0 || p.sides[b3] <= 1) {
      // the chain ends here: draw the far line and leave the two boxes as a domino
      out.push({ line: l2, boxes: [b, b2], loop: false });
      continue;
    }
    if (p.sides[b3] === 2) {
      const l3 = openLines(p, b3).find((x) => x !== l2);
      if (l3 === undefined) continue;
      const b4 = other(p, l3, b3);
      // an opened loop with four boxes left: the middle line leaves two dominoes
      if (b4 >= 0 && b4 !== b && p.sides[b4] === 3 && takeLine(p, b4) === l3) out.push({ line: l2, boxes: [b, b2, b3, b4], loop: true });
    }
  }
  return out;
}

/** The best line, and why: the Hard bot, and Teach me. `twoPlayer` turns on the fight for control. */
export function advise(s: State, rand: () => number = Math.random, twoPlayer = s.players.length === 2, search = true): Advice {
  const p = toPos(s);
  const all: number[] = [];
  for (let l = 0; l < p.g.L; l++) if (!p.drawn[l]) all.push(l);
  const caps = capturable(p);
  if (all.length === 1) return { line: all[0], reason: caps.length ? "take" : "only", count: caps.length };
  // few lines left: search every line to the end of the game
  if (search && twoPlayer && all.length <= EXACT_FREE[p.g.n]) {
    const ex = exactLines(p, all);
    if (ex) {
      const top = Math.max(...ex.map((x) => x.v));
      const best = ex.filter((x) => x.v === top).map((x) => x.l);
      // among equally good lines, prefer taking a box, then the line the rules of thumb pick
      const thumb = advise(s, rand, true, false);
      const line = best.includes(thumb.line) ? thumb.line : (best.find((l) => gift(p, l) === 0 && completes(p, l)) ?? pickOf(best, rand));
      return line === thumb.line ? thumb : explain(p, line, ex);
    }
  }
  if (caps.length) {
    const after = clone(p);
    const total = takeAll(after);
    const dd = twoPlayer ? deals(p) : [];
    if (dd.length && !safeLines(after).length && unclaimed(after)) {
      const d = dd[0];
      let v: number;
      try {
        v = loonyValue(after, new Map(), { left: 40000 });
      } catch (e) {
        if (!(e instanceof OutOfTime)) throw e;
        v = approxValue(after);
      }
      const cost = d.loop ? 4 : 2;
      if (v < -cost) {
        // keep control: take everything else first, then hand back the last boxes
        const others = caps.filter((b) => !d.boxes.includes(b));
        if (others.length) return { line: takeLine(p, others[0]), reason: "take", count: total };
        return { line: d.line, reason: d.loop ? "doubleLoop" : "double", count: cost };
      }
      return { line: takeLine(p, caps[0]), reason: "takeAll", count: total };
    }
    return { line: takeLine(p, caps[0]), reason: "take", count: total };
  }
  const safe = safeLines(p);
  if (safe.length) {
    if (twoPlayer && safe.length <= SEARCH_SAFE[p.g.n]) {
      const scored = scoreSafe(p, safe);
      if (scored) {
        const top = Math.max(...scored.map((x) => x.v));
        const low = Math.min(...scored.map((x) => x.v));
        const best = scored.filter((x) => x.v === top).map((x) => x.l);
        return { line: pickOf(best, rand), reason: top > low ? "control" : "safe", count: 0 };
      }
    }
    return { line: calmSafe(p, safe, rand), reason: "safe", count: 0 };
  }
  // nothing safe left: open the string that costs least
  const segs = segments(p);
  if (!segs.length) return leastGift(p, all, rand);
  const memo = new Map<string, number>();
  const bd: Budget = { left: 60000 };
  let scored: { s: Seg; v: number }[];
  try {
    scored = segs.map((sg) => {
      const r = openSeg(p, sg);
      return { s: sg, v: -handout(sg, r.k, twoPlayer ? loonyValue(r.q, memo, bd) : 0) };
    });
  } catch (e) {
    if (!(e instanceof OutOfTime)) throw e;
    scored = segs.map((sg) => {
      const r = openSeg(p, sg);
      return { s: sg, v: -handout(sg, r.k, twoPlayer ? approxValue(r.q) : 0) };
    });
  }
  const top = Math.max(...scored.map((x) => x.v));
  const pickS = scored.filter((x) => x.v === top).sort((a, b) => a.s.boxes.length - b.s.boxes.length)[0].s;
  const n = pickS.boxes.length;
  const reason: Reason = pickS.loop ? "giveLoop" : n === 1 ? "giveOne" : n === 2 ? "giveMiddle" : "giveChain";
  return { line: pickS.open, reason, count: n };
}

/** Open lines left when Hard searches every line to the end of the game, by board size. */
const EXACT_FREE: Record<number, number> = { 3: 17, 5: 15, 7: 15 };

const completes = (p: Pos, l: number) => {
  for (let k = 0; k < 2; k++) {
    const b = p.g.lb[2 * l + k];
    if (b >= 0 && p.sides[b] === 3) return true;
  }
  return false;
};

/** Boxes ahead for the player to move, with perfect play. */
function exactValue(p: Pos, memo: Map<string, number>, bd: Budget): number {
  if (!unclaimed(p)) return 0;
  const k0 = key(p);
  const hit = memo.get(k0);
  if (hit !== undefined) return hit;
  spend(bd);
  let best = -Infinity;
  for (let l = 0; l < p.g.L; l++) {
    if (p.drawn[l]) continue;
    const done = draw(p, l);
    try {
      const v = exactValue(p, memo, bd);
      best = Math.max(best, done ? done + v : -v);
    } finally {
      undraw(p, l);
    }
  }
  memo.set(k0, best);
  return best;
}
function exactLines(p: Pos, all: number[]): { l: number; v: number }[] | null {
  const memo = new Map<string, number>();
  const bd: Budget = { left: 300000 };
  const q = clone(p);
  try {
    return all.map((l) => {
      const done = draw(q, l);
      try {
        const v = exactValue(q, memo, bd);
        return { l, v: done ? done + v : -v };
      } finally {
        undraw(q, l);
      }
    });
  } catch (e) {
    if (!(e instanceof OutOfTime)) throw e;
    return null;
  }
}
/** Why the searched line is good, in Teach me's words. */
function explain(p: Pos, l: number, vals: { l: number; v: number }[]): Advice {
  if (completes(p, l)) {
    const q = clone(p);
    return { line: l, reason: "take", count: takeAll(q) };
  }
  const dd = deals(p).find((d) => d.line === l);
  if (dd) return { line: l, reason: dd.loop ? "doubleLoop" : "double", count: dd.loop ? 4 : 2 };
  const safe = safeLines(p);
  if (safe.includes(l)) {
    const mine = vals.find((x) => x.l === l)?.v ?? 0;
    return { line: l, reason: vals.some((x) => safe.includes(x.l) && x.v < mine) ? "control" : "safe", count: 0 };
  }
  if (safe.length || capturable(p).length) return { line: l, reason: "sacrifice", count: gift(p, l) };
  const seg = segments(p).find((sg) => sg.lines.includes(l));
  if (!seg) return { line: l, reason: "least", count: gift(p, l) };
  const n = seg.boxes.length;
  return { line: l, reason: seg.loop ? "giveLoop" : n === 1 ? "giveOne" : n === 2 ? "giveMiddle" : "giveChain", count: n };
}

/** Safe lines Hard searches to the end of the safe phase, by board size. */
const SEARCH_SAFE: Record<number, number> = { 3: 24, 5: 13, 7: 11 };

/** Every safe line with its value (boxes ahead with best play), or null if it takes too long. */
function scoreSafe(p: Pos, safe: number[]): { l: number; v: number }[] | null {
  const tryWith = (exact: boolean, left: number) => {
    const memo = new Map<string, number>();
    const lmemo = new Map<string, number>();
    const bd: Budget = { left };
    const q = clone(p);
    return safe.map((l) => {
      draw(q, l);
      try {
        return { l, v: -safeValue(q, memo, lmemo, bd, exact) };
      } finally {
        undraw(q, l);
      }
    });
  };
  for (const [exact, left] of [
    [true, 30000],
    [false, 30000],
  ] as const) {
    try {
      return tryWith(exact, left);
    } catch (e) {
      if (!(e instanceof OutOfTime)) throw e;
    }
  }
  return null;
}

/** A safe line that keeps things open: prefer lines beside boxes with no sides yet. */
function calmSafe(p: Pos, safe: number[], rand: () => number): number {
  const weight = (l: number) => {
    let w = 0;
    for (let k = 0; k < 2; k++) {
      const b = p.g.lb[2 * l + k];
      if (b >= 0) w += p.sides[b];
    }
    return w;
  };
  const low = Math.min(...safe.map(weight));
  return pickOf(
    safe.filter((l) => weight(l) === low),
    rand,
  );
}

/** The line that hands over the fewest boxes (no theory). */
function leastGift(p: Pos, all: number[], rand: () => number): Advice {
  const g = all.map((l) => ({ l, k: gift(p, l) }));
  const low = Math.min(...g.map((x) => x.k));
  return { line: pickOf(g.filter((x) => x.k === low).map((x) => x.l), rand), reason: "least", count: low };
}

/** Hops' line at each level. */
export function botLine(s: State, level: Level, rand: () => number = Math.random): number {
  const p = toPos(s);
  const all: number[] = [];
  for (let l = 0; l < p.g.L; l++) if (!p.drawn[l]) all.push(l);
  if (all.length === 1) return all[0];
  if (level === "hard") return advise(s, rand).line;
  const caps = capturable(p);
  const safe = safeLines(p);
  if (level === "easy") {
    // casual: usually takes a free box, often sees a third side coming, sometimes just draws anywhere
    if (caps.length && rand() < 0.7) return takeLine(p, pickOf(caps, rand));
    if (safe.length && rand() < 0.7) return pickOf(safe, rand);
    return pickOf(all, rand);
  }
  // medium: takes every free box, never gives a third side while it can help it, then gives the smallest string
  if (caps.length) return takeLine(p, caps[0]);
  if (safe.length) return pickOf(safe, rand);
  const segs = segments(p);
  if (!segs.length) return leastGift(p, all, rand).line;
  const low = Math.min(...segs.map((x) => x.boxes.length));
  return pickOf(segs.filter((x) => x.boxes.length === low), rand).open;
}
