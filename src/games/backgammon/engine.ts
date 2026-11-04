/**
 * Backgammon (Tavla, Gamão): the rules, Hops' bot, his cube decisions and Teach me.
 * Shared with the table server (tables/src/plugins/backgammon.ts), so it stays free of React and browser APIs.
 *
 * Each side's checkers are counted from that side's own point of view: `half[p]` for p = 1…24 is the
 * number of its checkers on its p-point (1 = deepest in its home board, 24 = where its back checkers
 * start), `half[25]` is its bar and `half[0]` the checkers it has borne off. A side's p-point is the
 * other side's (25 − p)-point.
 */

export type Side = 0 | 1;
export type Half = number[];
/** [side 0, side 1]. */
export type Board = [Half, Half];
/** One checker moved by one die. `to` 0 is off the board; `from` 25 is the bar. */
export type Step = { from: number; to: number; die: number; hit: boolean };
export type Level = "easy" | "medium" | "hard";
export type Rand = () => number;

export const BAR = 25;
export const OFF = 0;
export const CHECKERS = 15;

/** The opening position, the same for both sides from their own point of view. */
export function startHalf(): Half {
  const h = new Array(26).fill(0);
  h[24] = 2;
  h[13] = 5;
  h[8] = 3;
  h[6] = 5;
  return h;
}
export const startBoard = (): Board => [startHalf(), startHalf()];
export const other = (s: Side): Side => (s === 0 ? 1 : 0);

export function pips(h: Half): number {
  let n = 0;
  for (let p = 1; p <= 25; p++) n += p * h[p];
  return n;
}

/** Every checker home (points 1–6, nothing on the bar or further out): bearing off is allowed. */
function allHome(h: Half): boolean {
  for (let p = 7; p <= 25; p++) if (h[p]) return false;
  return true;
}
function highest(h: Half): number {
  for (let p = 25; p >= 1; p--) if (h[p]) return p;
  return 0;
}

/** The single moves one die allows for `me` (the side to move), ignoring the "use both dice" rules. */
export function singleSteps(me: Half, op: Half, die: number): { from: number; to: number }[] {
  const res: { from: number; to: number }[] = [];
  if (me[BAR] > 0) {
    const to = 25 - die;
    if (op[25 - to] < 2) res.push({ from: BAR, to });
    return res;
  }
  const home = allHome(me);
  const top = home ? highest(me) : 0;
  for (let p = 24; p >= 1; p--) {
    if (!me[p]) continue;
    const to = p - die;
    if (to >= 1) {
      if (op[25 - to] < 2) res.push({ from: p, to });
    } else if (home && (to === 0 || p === top)) res.push({ from: p, to: OFF });
  }
  return res;
}

/** Play one step; returns new halves (the inputs are left alone) and whether it hit a blot. */
export function applyStep(me: Half, op: Half, from: number, to: number): { me: Half; op: Half; hit: boolean } {
  const m = me.slice();
  let o = op;
  m[from]--;
  let hit = false;
  if (to === OFF) m[OFF]++;
  else {
    m[to]++;
    if (op[25 - to] === 1) {
      o = op.slice();
      o[25 - to] = 0;
      o[BAR]++;
      hit = true;
    }
  }
  return { me: m, op: o, hit };
}

/** The dice to play for a roll: doubles are played four times. */
export const diceOf = (d1: number, d2: number): number[] => (d1 === d2 ? [d1, d1, d1, d1] : [d1, d2]);

const keyOf = (me: Half, op: Half) => String.fromCharCode(...me, ...op);

/** The most dice that can be played from here. */
export function maxUse(me: Half, op: Half, dice: number[]): number {
  if (!dice.length) return 0;
  let best = 0;
  const seen = new Set<number>();
  for (let i = 0; i < dice.length; i++) {
    const d = dice[i];
    if (seen.has(d)) continue;
    seen.add(d);
    const rest = dice.slice(0, i).concat(dice.slice(i + 1));
    for (const s of singleSteps(me, op, d)) {
      const a = applyStep(me, op, s.from, s.to);
      const n = 1 + maxUse(a.me, a.op, rest);
      if (n > best) best = n;
      if (best === dice.length) return best;
    }
  }
  return best;
}

/**
 * The steps that may be played next with the dice still unused: each must keep a full play possible
 * (both dice, or all four with doubles, whenever that can be done), and when only one die of a
 * non-double can be played at all, it must be the larger one if that one can move.
 */
export function legalSteps(me: Half, op: Half, dice: number[]): Step[] {
  if (!dice.length) return [];
  const max = maxUse(me, op, dice);
  if (max === 0) return [];
  const out: Step[] = [];
  const seen = new Set<number>();
  for (let i = 0; i < dice.length; i++) {
    const d = dice[i];
    if (seen.has(d)) continue;
    seen.add(d);
    const rest = dice.slice(0, i).concat(dice.slice(i + 1));
    for (const s of singleSteps(me, op, d)) {
      const a = applyStep(me, op, s.from, s.to);
      if (1 + maxUse(a.me, a.op, rest) === max) out.push({ from: s.from, to: s.to, die: d, hit: a.hit });
    }
  }
  if (max === 1 && dice.length === 2 && dice[0] !== dice[1]) {
    const big = Math.max(dice[0], dice[1]);
    if (out.some((s) => s.die === big)) return out.filter((s) => s.die === big);
  }
  return out;
}

export const removeDie = (dice: number[], d: number): number[] => {
  const i = dice.indexOf(d);
  return i < 0 ? dice : dice.slice(0, i).concat(dice.slice(i + 1));
};

/**
 * Check a whole turn sent by a player (the table server): every step must be legal in order and the
 * play must use as many dice as the rules demand. Returns the position after it, or null.
 */
export function checkPlay(me: Half, op: Half, dice: number[], steps: { from: number; to: number; die: number }[]): { me: Half; op: Half; steps: Step[] } | null {
  let m = me;
  let o = op;
  let left = dice;
  const done: Step[] = [];
  for (const st of steps) {
    const ok = legalSteps(m, o, left).find((x) => x.from === st.from && x.to === st.to && x.die === st.die);
    if (!ok) return null;
    const a = applyStep(m, o, ok.from, ok.to);
    m = a.me;
    o = a.op;
    left = removeDie(left, ok.die);
    done.push(ok);
  }
  // nothing more may be playable
  if (legalSteps(m, o, left).length) return null;
  return { me: m, op: o, steps: done };
}

export type Play = { steps: Step[]; me: Half; op: Half };

/** Every distinct position a roll can lead to (one way of reaching each), using the dice the rules demand. */
export function allPlays(me: Half, op: Half, dice: number[]): Play[] {
  // walk every order of the dice; a path ends when no die can move any more
  const leaves: Play[] = [];
  let max = 0;
  const visited = new Set<string>();
  const rec = (m: Half, o: Half, left: number[], steps: Step[]) => {
    let moved = false;
    if (left.length) {
      const vk = keyOf(m, o) + left.join("");
      if (visited.has(vk)) return;
      visited.add(vk);
      const tried = new Set<number>();
      for (let i = 0; i < left.length; i++) {
        const d = left[i];
        if (tried.has(d)) continue;
        tried.add(d);
        const rest = left.slice(0, i).concat(left.slice(i + 1));
        for (const s of singleSteps(m, o, d)) {
          moved = true;
          const a = applyStep(m, o, s.from, s.to);
          rec(a.me, a.op, rest, [...steps, { from: s.from, to: s.to, die: d, hit: a.hit }]);
        }
      }
    }
    if (!moved) {
      if (steps.length > max) max = steps.length;
      leaves.push({ steps, me: m, op: o });
    }
  };
  rec(me, op, dice, []);
  let plays = leaves.filter((l) => l.steps.length === max);
  if (max === 1 && dice.length === 2 && dice[0] !== dice[1]) {
    const big = Math.max(dice[0], dice[1]);
    if (plays.some((l) => l.steps[0].die === big)) plays = plays.filter((l) => l.steps[0].die === big);
  }
  const seen = new Set<string>();
  return plays.filter((l) => {
    const k = keyOf(l.me, l.op);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

/* ---------------- results ---------------- */

/** 1 single game, 2 gammon (mars), 3 backgammon (katmerli mars): how `loser` lost once the other side is off. */
export function winKind(loser: Half): 1 | 2 | 3 {
  if (loser[OFF] > 0) return 1;
  if (loser[BAR] > 0) return 3;
  // still in the winner's home board: the loser's 19–24 points
  for (let p = 19; p <= 24; p++) if (loser[p]) return 3;
  return 2;
}
export const isWon = (h: Half) => h[OFF] === CHECKERS;

/** Can the two sides still hit each other? */
export function contact(me: Half, op: Half): boolean {
  const myBack = highest(me);
  const opBack = highest(op);
  return myBack + opBack > 25;
}

/* ---------------- evaluation ---------------- */

/** Value of owning each point (pip-like units), for points that still block the other side. */
const POINT_VAL = [0, 1.2, 2.4, 3.6, 5.4, 7.2, 6.6, 6.0, 4.2, 2.8, 2, 1.4, 1, 0.8, 0.6, 0.6, 0.6, 0.8, 2.2, 2.8, 4.6, 4.0, 2.4, 1.4, 0.8];
const PRIME = [0, 0, 0, 1.5, 4.5, 9, 16];

function phi(z: number): number {
  // standard normal cumulative distribution (Abramowitz–Stegun)
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp((-z * z) / 2);
  const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - p : p;
}

/** A race count: pips plus the waste of stacks on the low points and gaps in the home board. */
function raceCount(h: Half): number {
  let n = pips(h);
  n += 2 * Math.max(0, h[1] - 1) + Math.max(0, h[2] - 1) + 0.5 * Math.max(0, h[3] - 2);
  const top = highest(h);
  for (let p = 4; p <= 6; p++) if (!h[p] && top > p) n += 1;
  return n;
}
/** Pips still needed before a side can bear its first checker off (to save the gammon). */
function homeNeed(h: Half): number {
  let n = 0;
  for (let p = 7; p <= 25; p++) n += h[p] * (p - 6);
  // and one checker has to come off
  let low = 0;
  for (let p = 1; p <= 6; p++) if (h[p]) {
    low = p;
    break;
  }
  return n + (low || 3);
}

export type Eval = { eq: number; p: number };

/** A race with no more contact, `me` just moved and `op` is on roll. */
function raceEval(me: Half, op: Half): Eval {
  if (isWon(me)) return { eq: winKind(op), p: 1 };
  const a = raceCount(me);
  const b = raceCount(op);
  const sd = Math.sqrt(a + b) + 1;
  const p = phi((b - a - 4) / sd);
  // gammons: the side behind hasn't borne off yet and is far from it
  let gw = 0;
  let gl = 0;
  if (op[OFF] === 0) gw = phi((homeNeed(op) - a - 4) / (Math.sqrt(a + homeNeed(op)) + 1));
  if (me[OFF] === 0) gl = phi((homeNeed(me) + 4 - b) / (Math.sqrt(b + homeNeed(me)) + 1));
  return { eq: 2 * p - 1 + Math.min(gw, p) - Math.min(gl, 1 - p), p };
}

/**
 * Chance-weighted cost of the blots `me` leaves for `op` (on roll): for each of the 36 rolls, the worst
 * hit `op` can make, counting direct and indirect shots, blocked paths and checkers on the bar.
 */
function blotRisk(me: Half, op: Half, opHome: number): number {
  const blots: number[] = [];
  for (let p = 1; p <= 24; p++) if (me[p] === 1) blots.push(p);
  if (!blots.length) return 0;
  // op's checkers in my numbering: an op checker on its q-point stands on my (25 − q)-point and moves up
  const src: number[] = [];
  for (let q = 1; q <= 24; q++) if (op[q]) src.push(25 - q);
  const onBar = op[BAR];
  const cost = (p: number) => 25 - p + 3 + opHome * 2.2;
  const open = (p: number) => p >= 1 && p <= 24 && me[p] < 2;
  const isBlot = (p: number) => p >= 1 && p <= 24 && me[p] === 1;
  let total = 0;
  for (let d1 = 1; d1 <= 6; d1++)
    for (let d2 = d1; d2 <= 6; d2++) {
      const w = d1 === d2 ? 1 : 2;
      let worst = 0;
      const hit = (p: number) => {
        if (isBlot(p)) worst = Math.max(worst, cost(p));
      };
      if (d1 === d2) {
        const d = d1;
        let steps = 4;
        let from = src;
        if (onBar) {
          // every checker on the bar comes in on my d-point first; then the rest can move
          if (!open(d)) continue;
          hit(d);
          steps -= Math.min(onBar, 4);
          from = [d, ...src];
        }
        for (const m of from)
          for (let j = 1; j <= steps; j++) {
            const p = m + j * d;
            if (!open(p)) break;
            hit(p);
          }
      } else if (onBar >= 2) {
        if (open(d1)) hit(d1);
        if (open(d2)) hit(d2);
      } else if (onBar === 1) {
        // come in with one die, then the other die may hit from anywhere (or with the checker that came in)
        for (const [a, b] of [
          [d1, d2],
          [d2, d1],
        ]) {
          if (!open(a)) continue;
          hit(a);
          hit(a + b);
          for (const m of src) hit(m + b);
        }
      } else {
        for (const m of src) {
          hit(m + d1);
          hit(m + d2);
          if (open(m + d1) || open(m + d2)) hit(m + d1 + d2);
        }
      }
      total += w * worst;
    }
  return total / 36;
}

/** Positional features of one side: points that block, primes, the board against checkers on the bar. */
function features(me: Half, op: Half): number {
  // behind[p]: op's checkers still behind my p-point (op's q-point is my 25 − q, op's bar my 0)
  const behind = new Array(26).fill(0);
  for (let m = 0; m <= 24; m++) behind[m + 1] = behind[m] + op[25 - m];
  const weight = (b: number) => (b >= 3 ? 1 : b === 2 ? 0.85 : b === 1 ? 0.6 : 0.15);
  let v = 0;
  let homeMade = 0;
  let run = 0;
  let bestRun = 0;
  let runStart = 0;
  let bestStart = 0;
  for (let p = 1; p <= 24; p++) {
    const made = me[p] >= 2;
    if (made) {
      v += POINT_VAL[p] * weight(behind[p]);
      if (p <= 6) homeMade++;
      if (run === 0) runStart = p;
      run++;
      if (run > bestRun) {
        bestRun = run;
        bestStart = runStart;
      }
    } else run = 0;
    // heavy stacks waste checkers
    if (me[p] > 3) v -= (me[p] - 3) * (p <= 3 ? 0.9 : 0.5);
  }
  if (bestRun >= 3) {
    // a prime only matters while op still has checkers behind it
    v += PRIME[Math.min(6, bestRun)] * weight(behind[bestStart]);
  }
  // op's checkers on the bar facing my home board
  if (op[BAR]) v += op[BAR] * (homeMade === 6 ? 14 : 2 + homeMade * 1.6);
  // builders: spare checkers bearing on the points I'd like to make next
  let spare = 0;
  for (let p = 4; p <= 11; p++) if (me[p] > 2 || me[p] === 1) spare += 1;
  v += Math.min(spare, 4) * 0.35;
  return v;
}

const homeMadeOf = (h: Half) => {
  let n = 0;
  for (let p = 1; p <= 6; p++) if (h[p] >= 2) n++;
  return n;
};

/**
 * The position after `me` has moved, with `op` on roll, from `me`'s side: an equity (−3…3, a win is 1,
 * a gammon 2) and the plain chance of winning.
 */
export function evaluate(me: Half, op: Half, smart = true): Eval {
  if (isWon(me)) return { eq: winKind(op), p: 1 };
  if (!contact(me, op)) return raceEval(me, op);
  const pm = pips(me);
  const po = pips(op);
  let s = po - pm - 5;
  s += features(me, op) - features(op, me);
  s -= blotRisk(me, op, homeMadeOf(op));
  if (smart) {
    // op's blots are only half a worry for op: it moves first and may tidy them up
    s += 0.25 * blotRisk(op, me, homeMadeOf(me));
    // back checkers stuck in op's home late in the game are a gammon risk
    let back = 0;
    for (let p = 19; p <= 25; p++) back += me[p];
    if (back && op[OFF] > 0) s -= back * 1.5;
  }
  const k = 7 + (pm + po) / 22;
  const p = 1 / (1 + Math.exp(-s / k));
  // rough gammon chances: lots of the loser's checkers back, no checkers off, a strong board against them
  const gam = (a: Half, b: Half) => {
    if (a[OFF] > 0) return 0;
    let back = a[BAR] * 2;
    for (let q = 19; q <= 24; q++) back += a[q];
    return Math.min(0.5, (back * 0.04 + (pips(a) - pips(b)) / 400) * (0.4 + homeMadeOf(b) / 6));
  };
  const gw = Math.max(0, gam(op, me)) * p;
  const gl = Math.max(0, gam(me, op)) * (1 - p);
  return { eq: 2 * p - 1 + gw - gl, p };
}

/* ---------------- Hops ---------------- */

export const ROLLS: [number, number, number][] = [];
for (let a = 1; a <= 6; a++) for (let b = a; b <= 6; b++) ROLLS.push([a, b, a === b ? 1 : 2]);

function bestReply(me: Half, op: Half, dice: number[]): number {
  let best = -Infinity;
  for (const pl of allPlays(me, op, dice)) {
    const e = evaluate(pl.me, pl.op, false).eq;
    if (e > best) best = e;
  }
  return best;
}

type Scored = Play & { eq: number; p: number };

function rank(me: Half, op: Half, dice: number[], smart: boolean): Scored[] {
  return allPlays(me, op, dice)
    .map((pl) => {
      const e = evaluate(pl.me, pl.op, smart);
      return { ...pl, eq: e.eq, p: e.p };
    })
    .sort((a, b) => b.eq - a.eq);
}

/** Hops' play for a roll (the steps in order), from `me`'s side. */
export function botPlay(me: Half, op: Half, dice: number[], level: Level, rand: Rand = Math.random): Step[] {
  const plays = rank(me, op, dice, level === "hard");
  if (plays.length <= 1) return plays[0]?.steps ?? [];
  if (level === "easy") {
    // loose: a wobbly judgement, and now and then just a playable move
    if (rand() < 0.25) return plays[Math.floor(rand() * Math.min(plays.length, 6))].steps;
    let best = plays[0];
    let bv = -Infinity;
    for (const pl of plays.slice(0, 10)) {
      const v = pl.eq + (rand() - 0.5) * 0.5;
      if (v > bv) {
        bv = v;
        best = pl;
      }
    }
    return best.steps;
  }
  if (level === "medium") return plays[0].steps;
  // hard: look one roll ahead for the best few candidates (how well op can answer each)
  const top = plays.slice(0, plays[0].steps.length >= 4 ? 4 : 6);
  if (!contact(top[0].me, top[0].op)) return plays[0].steps;
  let best = top[0];
  let bv = -Infinity;
  for (const pl of top) {
    if (isWon(pl.me)) return pl.steps;
    let sum = 0;
    for (const [a, b, w] of ROLLS) sum -= w * bestReply(pl.op, pl.me, diceOf(a, b));
    const v = sum / 36;
    if (v > bv) {
      bv = v;
      best = pl;
    }
  }
  return best.steps;
}

/** `me`'s chance of winning the game when about to roll (one roll ahead, Medium's judgement). */
export function winChance(me: Half, op: Half): { p: number; eq: number } {
  let p = 0;
  let eq = 0;
  for (const [a, b, w] of ROLLS) {
    const best = rank(me, op, diceOf(a, b), true)[0];
    p += w * best.p;
    eq += w * best.eq;
  }
  return { p: p / 36, eq: eq / 36 };
}

/* ---------------- the match and the cube ---------------- */

export type Cube = { v: number; owner: Side | null };
export type MatchInfo = {
  /** Points to win the match. */
  to: number;
  score: [number, number];
  /** The cube is in play this match (off for 1-point matches, and by choice). */
  cubeOn: boolean;
  /** This game is the Crawford game: no doubling. */
  crawford: boolean;
};

/** May `side`, about to roll, turn the cube? (Pointless doubles are left out: a side that already wins the match with the cube as it is.) */
export function mayDouble(m: MatchInfo, cube: Cube, side: Side): boolean {
  if (!m.cubeOn || m.to <= 1 || m.crawford || cube.v >= 64) return false;
  if (cube.owner !== null && cube.owner !== side) return false;
  return m.score[side] + cube.v < m.to;
}

/** After a game: the new score, whether the match is over, and whether the next game is the Crawford game. */
export function scoreGame(m: MatchInfo, winner: Side, pts: number, crawfordDone: boolean) {
  const score: [number, number] = [m.score[0], m.score[1]];
  score[winner] += pts;
  const over = score[winner] >= m.to;
  const crawford = !over && !crawfordDone && m.to > 1 && score[winner] === m.to - 1;
  return { score, over, crawford, crawfordDone: crawfordDone || m.crawford || crawford };
}

/** Hops, about to roll: double? */
export function botDoubles(me: Half, op: Half, m: MatchInfo, cube: Cube, side: Side, level: Level): boolean {
  if (!mayDouble(m, cube, side)) return false;
  const opAway = m.to - m.score[other(side)];
  const { p } = winChance(me, op);
  // the other side wins the match with any game at this cube anyway: doubling costs nothing
  if (opAway <= cube.v) return p > 0.4;
  if (level === "easy") return p > 0.82;
  const race = !contact(me, op);
  if (race) return p >= 0.69;
  return p >= 0.68 && p <= 0.9;
}

/** Hops, doubled: take? */
export function botTakes(me: Half, op: Half, m: MatchInfo, cube: Cube, side: Side, level: Level): boolean {
  const myAway = m.to - m.score[side];
  const opAway = m.to - m.score[other(side)];
  // passing would lose the match: always take
  if (opAway <= cube.v) return true;
  // me is on roll after the other side's turn: judge from the other side, who rolls next
  const { p } = winChance(op, me);
  const mine = 1 - p;
  if (level === "easy") return mine > 0.18;
  // when the doubled cube would win me the match, a little more is worth taking
  return mine >= (myAway <= cube.v * 2 ? 0.2 : 0.25);
}

/* ---------------- Teach me ---------------- */

export type LessonKind =
  | "enter"
  | "closeout"
  | "hit2"
  | "hit"
  | "point5"
  | "bar"
  | "prime"
  | "anchor"
  | "home"
  | "point"
  | "bearoff"
  | "escape"
  | "race"
  | "safe"
  | "build";

export type Lesson = { kind: LessonKind; steps: Step[]; n: number };

/** The best play for the dice still to use, and why, in one idea. `n` is a point number or a count for the text. */
export function teach(me: Half, op: Half, dice: number[]): Lesson | null {
  if (!dice.length || !legalSteps(me, op, dice).length) return null;
  const steps = botPlay(me, op, dice, "hard");
  if (!steps.length) return null;
  let m = me;
  let o = op;
  for (const s of steps) {
    const a = applyStep(m, o, s.from, s.to);
    m = a.me;
    o = a.op;
  }
  const L = (kind: LessonKind, n = 0): Lesson => ({ kind, steps, n });
  const hits = steps.filter((s) => s.hit);
  const made = (h: Half, p: number) => h[p] >= 2;
  const newPoints: number[] = [];
  for (let p = 1; p <= 24; p++) if (made(m, p) && !made(me, p)) newPoints.push(p);
  if (o[BAR] && homeMadeOf(m) === 6) return L("closeout");
  if (hits.length >= 2) return L("hit2", hits.length);
  if (hits.length === 1) return L("hit", hits[0].to);
  if (newPoints.includes(5)) return L("point5", 5);
  if (newPoints.includes(7) && contact(m, o)) return L("bar", 7);
  if (newPoints.length && contact(m, o)) {
    // a new point that makes a run of four or more
    for (const p of newPoints) {
      let lo = p;
      let hi = p;
      while (lo > 1 && made(m, lo - 1)) lo--;
      while (hi < 24 && made(m, hi + 1)) hi++;
      if (hi - lo + 1 >= 4 && p <= 12) return L("prime", hi - lo + 1);
    }
    const anchor = newPoints.find((p) => p >= 18);
    if (anchor) return L("anchor", 25 - anchor);
    const home = newPoints.find((p) => p <= 6);
    if (home) return L("home", home);
    return L("point", newPoints[0]);
  }
  if (me[BAR] && steps.some((s) => s.from === BAR)) return L("enter");
  const off = steps.filter((s) => s.to === OFF).length;
  if (off) return L("bearoff", off);
  if (!contact(m, o)) return L(contact(me, op) ? "escape" : "race");
  const backBefore = me[24] + me[23] + me[22] + me[21] + me[20] + me[19];
  const backAfter = m[24] + m[23] + m[22] + m[21] + m[20] + m[19];
  if (backAfter < backBefore && steps.some((s) => s.from >= 19 && s.to <= 15)) return L("escape");
  let blots = 0;
  for (let p = 1; p <= 24; p++) if (m[p] === 1) blots++;
  if (blots === 0 || blotRisk(m, o, homeMadeOf(o)) < 0.5) return L("safe");
  return L("build");
}

/** Cube advice before rolling: "double" or "roll". */
export function teachCube(me: Half, op: Half, m: MatchInfo, cube: Cube, side: Side): "double" | "roll" {
  return botDoubles(me, op, m, cube, side, "hard") ? "double" : "roll";
}
