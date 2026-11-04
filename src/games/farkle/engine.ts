/**
 * Farkle (also called Zilch, 10,000, Dix mille, Zehntausend, Diez mil): the push-your-luck dice game.
 *
 * Scoring (the common modern table): a 1 is 100, a 5 is 50, three of a kind is the face × 100 (three 1s
 * are 1000), four / five / six of a kind are 1000 / 2000 / 3000, a straight 1–6 is 1500, three pairs
 * 1500, four of a kind with a pair 1500 and two triplets 2500. Every roll you set aside at least one
 * scoring die, then roll the rest or bank the turn. A roll with nothing to score is a Farkle: the
 * turn's points are lost. Score with all six dice and you roll all six again ("hot dice"). First to
 * 10,000 wins, after everyone else has had one last turn to beat them.
 *
 * Shared by the page and the online table (tables/src/plugins/farkle.ts): no browser APIs here.
 */

export const DICE = 6;
export const TARGET = 10000;
/** With the "get on the board" rule, a player's first bank must be at least this much. */
export const ENTRY = 500;
/** Every score is a multiple of this. */
const STEP = 50;

export type Rand = () => number;
export type Level = "easy" | "medium" | "hard";
/** Dice by face: c[1]…c[6] (c[0] unused). */
export type Counts = number[];

export const countsOf = (faces: readonly number[]): Counts => {
  const c = [0, 0, 0, 0, 0, 0, 0];
  for (const f of faces) c[f]++;
  return c;
};
const total = (c: Counts) => c[1] + c[2] + c[3] + c[4] + c[5] + c[6];
const keyOf = (c: Counts) => `${c[1]}${c[2]}${c[3]}${c[4]}${c[5]}${c[6]}`;

/* ---------------- scoring ---------------- */

export type PartKind = "one" | "five" | "kind" | "straight" | "pairs" | "fourPair" | "triplets";
/** One scoring combination inside a selection. `face`/`n` for singles and n-of-a-kind. */
export type Part = { kind: PartKind; face: number; n: number; pts: number };
type Best = { pts: number; parts: Part[] };

export const kindPts = (face: number, n: number) =>
  n === 3 ? (face === 1 ? 1000 : face * 100) : n === 4 ? 1000 : n === 5 ? 2000 : 3000;

const memo = new Map<string, Best | null>();

/** The best score using every one of these dice, or null if some die doesn't score. */
function best(c: Counts): Best | null {
  const key = keyOf(c);
  const hit = memo.get(key);
  if (hit !== undefined) return hit;
  let res: Best | null = null;
  const consider = (pts: number, parts: Part[]) => {
    if (!res || pts > res.pts) res = { pts, parts };
  };
  const n = total(c);
  if (n === 0) res = { pts: 0, parts: [] };
  else {
    if (n === 6) {
      const shape = c
        .slice(1)
        .filter((x) => x > 0)
        .sort((a, b) => a - b)
        .join("");
      if (shape === "111111") consider(1500, [{ kind: "straight", face: 0, n: 6, pts: 1500 }]);
      if (shape === "222") consider(1500, [{ kind: "pairs", face: 0, n: 6, pts: 1500 }]);
      if (shape === "24") consider(1500, [{ kind: "fourPair", face: c.indexOf(4), n: 6, pts: 1500 }]);
      if (shape === "33") consider(2500, [{ kind: "triplets", face: 0, n: 6, pts: 2500 }]);
    }
    // the lowest face present has to be part of some combination
    let f = 1;
    while (c[f] === 0) f++;
    if (f === 1 || f === 5) {
      const d = c.slice();
      d[f]--;
      const rest = best(d);
      const pts = f === 1 ? 100 : 50;
      if (rest) consider(rest.pts + pts, [{ kind: f === 1 ? "one" : "five", face: f, n: 1, pts }, ...rest.parts]);
    }
    for (let k = 3; k <= c[f]; k++) {
      const d = c.slice();
      d[f] -= k;
      const rest = best(d);
      if (rest) consider(rest.pts + kindPts(f, k), [{ kind: "kind", face: f, n: k, pts: kindPts(f, k) }, ...rest.parts]);
    }
  }
  memo.set(key, res);
  return res;
}

/** Points for setting these dice aside together: 0 when the set is empty or holds a die that doesn't score. */
export function scoreOf(faces: readonly number[]): number {
  return best(countsOf(faces))?.pts ?? 0;
}
/** The combinations a valid selection is made of (for the help text and Hops' explanations). */
export function partsOf(faces: readonly number[]): Part[] {
  return best(countsOf(faces))?.parts ?? [];
}
/** Does this roll hold anything that scores? (If not, it's a Farkle.) */
export function hasScore(faces: readonly number[]): boolean {
  return options(countsOf(faces)).length > 0;
}

/** Every scoring set you could take from a roll: counts, size and points. */
type Opt = { keep: Counts; k: number; s: number };
const optMemo = new Map<string, Opt[]>();
function options(roll: Counts): Opt[] {
  const key = keyOf(roll);
  const hit = optMemo.get(key);
  if (hit) return hit;
  const out: Opt[] = [];
  const cur = [0, 0, 0, 0, 0, 0, 0];
  const walk = (f: number) => {
    if (f > 6) {
      const k = total(cur);
      if (!k) return;
      const b = best(cur);
      if (b) out.push({ keep: cur.slice(), k, s: b.pts });
      return;
    }
    for (let x = 0; x <= roll[f]; x++) {
      cur[f] = x;
      walk(f + 1);
    }
    cur[f] = 0;
  };
  walk(1);
  optMemo.set(key, out);
  return out;
}

/** Indices of `faces` that make up `keep` (first matching dice). */
function indicesFor(faces: readonly number[], keep: Counts): number[] {
  const need = keep.slice();
  const out: number[] = [];
  faces.forEach((f, i) => {
    if (need[f] > 0) {
      need[f]--;
      out.push(i);
    }
  });
  return out;
}

/** Which dice of a roll can be part of some scoring set (the rest are greyed out). */
export function usable(faces: readonly number[]): boolean[] {
  const opts = options(countsOf(faces));
  const ok = [false, false, false, false, false, false, false];
  for (const o of opts) for (let f = 1; f <= 6; f++) if (o.keep[f]) ok[f] = true;
  return faces.map((f) => ok[f]);
}

/**
 * Tapping die `i` (not yet picked): the smallest scoring set that holds the current pick and that die,
 * so tapping one die of a triple picks all three. Null if no scoring set contains them.
 */
export function expandPick(faces: readonly number[], picked: readonly number[], i: number): number[] | null {
  const want = countsOf([...picked, i].map((k) => faces[k]));
  let best: Opt | null = null;
  for (const o of options(countsOf(faces))) {
    let fits = true;
    for (let f = 1; f <= 6; f++) if (o.keep[f] < want[f]) fits = false;
    if (fits && (!best || o.k < best.k || (o.k === best.k && o.s > best.s))) best = o;
  }
  if (!best) return null;
  const need = best.keep.slice();
  const out = [...picked, i];
  for (const k of out) need[faces[k]]--;
  faces.forEach((f, k) => {
    if (need[f] > 0 && !out.includes(k)) {
      need[f]--;
      out.push(k);
    }
  });
  return out;
}

/**
 * Untapping die `i`: drop it, and if what's left no longer scores, drop the rest of its face too
 * (taking one die out of a triple puts the triple back).
 */
export function shrinkPick(faces: readonly number[], picked: readonly number[], i: number): number[] {
  const rest = picked.filter((k) => k !== i);
  if (!rest.length || scoreOf(rest.map((k) => faces[k]))) return rest;
  const fewer = rest.filter((k) => faces[k] !== faces[i]);
  return fewer.length && !scoreOf(fewer.map((k) => faces[k])) ? rest : fewer;
}

/* ---------------- every possible roll of n dice ---------------- */

type RollInfo = { c: Counts; p: number; opts: Opt[] /* the best set for each number of dice kept */ };
const ROLLS: RollInfo[][] = [];
function rollsOf(n: number): RollInfo[] {
  if (ROLLS[n]) return ROLLS[n];
  const fact = [1, 1, 2, 6, 24, 120, 720];
  const out: RollInfo[] = [];
  const c = [0, 0, 0, 0, 0, 0, 0];
  const walk = (f: number, left: number) => {
    if (f === 6) {
      c[6] = left;
      let ways = fact[n];
      for (let i = 1; i <= 6; i++) ways /= fact[c[i]];
      const byK: Opt[] = [];
      for (const o of options(c)) if (!byK[o.k] || o.s > byK[o.k].s) byK[o.k] = o;
      out.push({ c: c.slice(), p: ways / 6 ** n, opts: byK.filter(Boolean) });
      return;
    }
    for (let x = 0; x <= left; x++) {
      c[f] = x;
      walk(f + 1, left - x);
    }
    c[f] = 0;
  };
  walk(1, n);
  ROLLS[n] = out;
  return out;
}

const farkleOdds: number[] = [];
/** Chance that rolling n dice scores nothing (a Farkle). */
export function farkleChance(n: number): number {
  if (farkleOdds[n] === undefined) farkleOdds[n] = rollsOf(n).reduce((a, r) => a + (r.opts.length ? 0 : r.p), 0);
  return farkleOdds[n];
}

/* ---------------- the game ---------------- */

export type State = {
  scores: number[];
  cur: number;
  /** Points set aside so far this turn. */
  turnPts: number;
  /** The last roll, still on the table (empty: the player to move has to roll). */
  dice: number[];
  /** Dice set aside this turn, one group per pick. */
  sets: number[][];
  /** Dice the next roll uses. */
  left: number;
  /** Rolls made this turn. */
  rolls: number;
  /** Turns started so far (all players). */
  turnNo: number;
  /** The seat that reached the target first: everyone else gets one more turn. */
  final: number | null;
  over: boolean;
  winner: number | "draw" | null;
  /** "Get on the board": a first bank needs ENTRY points. */
  minEntry: boolean;
  /** Daily challenge: the game ends after this many turns (one player). */
  limit: number | null;
  /** Per player: Farkles, hot dice and best banked turn. */
  farkles: number[];
  hots: number[];
  bestTurn: number[];
};

export function newGame(players: number, opts: { minEntry?: boolean; first?: number; limit?: number | null } = {}): State {
  const z = () => Array.from({ length: players }, () => 0);
  return {
    scores: z(),
    cur: (opts.first ?? 0) % players,
    turnPts: 0,
    dice: [],
    sets: [],
    left: DICE,
    rolls: 0,
    turnNo: 0,
    final: null,
    over: false,
    winner: null,
    minEntry: !!opts.minEntry,
    limit: opts.limit ?? null,
    farkles: z(),
    hots: z(),
    bestTurn: z(),
  };
}

/** May the player to move bank `pts` this turn? (Only the "get on the board" rule can say no.) */
export function canBank(s: State, pts: number): boolean {
  return pts > 0 && !(s.minEntry && s.scores[s.cur] === 0 && pts < ENTRY);
}

export const randomDice = (n: number, rand: Rand) => Array.from({ length: n }, () => 1 + Math.floor(rand() * 6));

/** Next player's turn (or the end of the game). */
function endTurn(s: State, banked: number): State {
  const scores = s.scores.slice();
  scores[s.cur] += banked;
  const bestTurn = s.bestTurn.slice();
  bestTurn[s.cur] = Math.max(bestTurn[s.cur], banked);
  let final = s.final;
  if (s.limit === null && final === null && scores[s.cur] >= TARGET) final = s.cur;
  const n = scores.length;
  const next = (s.cur + 1) % n;
  const turnNo = s.turnNo + 1;
  const over = (s.limit !== null && turnNo >= s.limit) || (final !== null && next === final) || (final !== null && n === 1);
  let winner: State["winner"] = null;
  if (over) {
    const top = Math.max(...scores);
    const at = scores.map((x, i) => (x === top ? i : -1)).filter((i) => i >= 0);
    winner = at.length === 1 ? at[0] : "draw";
  }
  return {
    ...s,
    scores,
    bestTurn,
    final,
    cur: over ? s.cur : next,
    turnPts: 0,
    dice: [],
    sets: [],
    left: DICE,
    rolls: 0,
    turnNo,
    over,
    winner,
  };
}

/** Roll `faces` (the caller rolls: the server, a seeded Daily, or Math.random). */
export function roll(s: State, faces: number[]): { state: State; farkle: boolean } | null {
  if (s.over || s.dice.length || faces.length !== s.left || faces.some((f) => !(f >= 1 && f <= 6 && Number.isInteger(f)))) return null;
  if (!hasScore(faces)) {
    const farkles = s.farkles.slice();
    farkles[s.cur]++;
    return { state: endTurn({ ...s, farkles }, 0), farkle: true };
  }
  return { state: { ...s, dice: faces.slice(), rolls: s.rolls + 1 }, farkle: false };
}

/** Is this set of dice (indices into the roll) a legal pick? Returns its points, or 0. */
export function pickScore(s: State, idx: readonly number[]): number {
  if (!idx.length || new Set(idx).size !== idx.length || idx.some((i) => !Number.isInteger(i) || i < 0 || i >= s.dice.length)) return 0;
  return scoreOf(idx.map((i) => s.dice[i]));
}

/**
 * Set dice aside, then bank or get ready to roll the rest. `hot`: all six scored, the next roll uses
 * six fresh dice. With "roll" the state waits for `roll` with `left` dice.
 */
export function keep(s: State, idx: readonly number[], act: "roll" | "bank"): { state: State; pts: number; hot: boolean; banked: number | null } | null {
  if (s.over || !s.dice.length) return null;
  const pts = pickScore(s, idx);
  if (!pts) return null;
  const turnPts = s.turnPts + pts;
  if (act === "bank") {
    if (!canBank(s, turnPts)) return null;
    return { state: endTurn(s, turnPts), pts, hot: false, banked: turnPts };
  }
  const leftNow = s.left - idx.length;
  const hot = leftNow === 0;
  const hots = hot ? s.hots.map((h, i) => (i === s.cur ? h + 1 : h)) : s.hots;
  return {
    state: {
      ...s,
      turnPts,
      dice: [],
      sets: [...s.sets, idx.map((i) => s.dice[i])],
      left: hot ? DICE : leftNow,
      hots,
    },
    pts,
    hot,
    banked: null,
  };
}

/* ---------------- Hops: expected points and chances to win ---------------- */

/**
 * A plan for one turn: for every number of dice and every turn total (in steps of 50), what banking is
 * worth and what rolling on is worth. Banking is worth `bankVal(total)`; a Farkle is worth `farkle`.
 * Medium values points (expected score); Hard values its chance of winning the game.
 */
type Plan = { bankVal: (t: number) => number; bank: Float64Array; roll: Float64Array[] };

/** Every roll of n dice flattened for the solver: probability, then (dice left, steps gained) per option. */
type Flat = { p: Float64Array; start: Int32Array; nn: Int32Array; ds: Int32Array };
const FLAT: Flat[] = [];
function flat(n: number): Flat {
  if (FLAT[n]) return FLAT[n];
  const rs = rollsOf(n);
  const p = new Float64Array(rs.length);
  const start = new Int32Array(rs.length + 1);
  const nn: number[] = [];
  const ds: number[] = [];
  rs.forEach((r, k) => {
    p[k] = r.p;
    start[k] = nn.length;
    for (const o of r.opts) {
      nn.push(n - o.k || DICE);
      ds.push(o.s / STEP);
    }
  });
  start[rs.length] = nn.length;
  FLAT[n] = { p, start, nn: Int32Array.from(nn), ds: Int32Array.from(ds) };
  return FLAT[n];
}

function solve(bankVal: (t: number) => number, farkle: number, cap: number): Plan {
  const I = Math.floor(cap / STEP) + 1;
  const bank = new Float64Array(I);
  const rollV: Float64Array[] = [];
  // best[n][i] = max(bank, roll) with n dice and i steps; past the cap Hops simply banks
  const PAD = 61;
  const best: Float64Array[] = [];
  for (let n = 0; n <= DICE; n++) {
    rollV.push(new Float64Array(I));
    best.push(new Float64Array(I + PAD));
  }
  for (let i = I; i < I + PAD; i++) {
    const b = bankVal(i * STEP);
    for (let n = 1; n <= DICE; n++) best[n][i] = b === -Infinity ? farkle : b;
  }
  const flats = [0, 1, 2, 3, 4, 5, 6].map((n) => (n ? flat(n) : null));
  for (let i = I - 1; i >= 0; i--) {
    const b = bankVal(i * STEP);
    bank[i] = b;
    for (let n = 1; n <= DICE; n++) {
      const F = flats[n]!;
      let sum = 0;
      for (let r = 0; r < F.p.length; r++) {
        const a = F.start[r];
        const e = F.start[r + 1];
        if (a === e) {
          sum += F.p[r] * farkle;
          continue;
        }
        let bv = -Infinity;
        for (let q = a; q < e; q++) {
          const v = best[F.nn[q]][i + F.ds[q]];
          if (v > bv) bv = v;
        }
        sum += F.p[r] * bv;
      }
      rollV[n][i] = sum;
      best[n][i] = b > sum ? b : sum;
    }
  }
  return { bankVal, bank, roll: rollV };
}

function planValues(p: Plan, n: number, t: number): { bank: number; roll: number } {
  const i = t / STEP;
  // past the cap, banking is all that's modelled
  if (i >= p.bank.length) return { bank: p.bankVal(t), roll: -Infinity };
  return { bank: p.bank[i], roll: p.roll[n][i] };
}

/** Probability of scoring at least `need` in one turn that starts with six dice, playing only for that. */
let reachTab: Float64Array[] | null = null;
const REACH_MAX = 15000;
function reach(need: number): number {
  if (need <= 0) return 1;
  if (!reachTab) {
    const J = REACH_MAX / STEP + 1;
    const R: Float64Array[] = [];
    for (let n = 0; n <= DICE; n++) R.push(new Float64Array(J));
    const get = (n: number, j: number) => (j <= 0 ? 1 : R[n][j]);
    for (let j = 1; j < J; j++)
      for (let n = 1; n <= DICE; n++) {
        const F = flat(n);
        let sum = 0;
        for (let r = 0; r < F.p.length; r++) {
          let b = 0;
          for (let q = F.start[r]; q < F.start[r + 1]; q++) {
            const v = get(F.nn[q], j - F.ds[q]);
            if (v > b) b = v;
          }
          sum += F.p[r] * b;
        }
        R[n][j] = sum;
      }
    reachTab = R;
  }
  const j = Math.ceil(need / STEP);
  return j >= reachTab[DICE].length ? 0 : reachTab[DICE][j];
}

/** Points an expected-value player scores in an average turn, and the spread (measured once, offline). */
const MU = 650;
const SIGMA = 650;

function phi(z: number): number {
  // Abramowitz–Stegun 7.1.26 via erf
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return z >= 0 ? (1 + y) / 2 : (1 - y) / 2;
}

/**
 * Hops' estimate of the chance that `me` wins if their score becomes `mine` when this turn ends.
 * Normal play: how many average turns each player still needs. Past the target (or in the final round)
 * the others each get one turn and must beat the leader.
 */
function winChance(s: State, me: number, mine: number): number {
  const n = s.scores.length;
  const others = s.scores.map((_, i) => i).filter((i) => i !== me);
  if (!others.length) return mine;
  // seats still to play after this turn, in the final round
  const after = (i: number) => {
    if (s.final === null) return true;
    // the final round ends when play comes back to the seat that reached the target
    for (let k = (me + 1) % n; k !== s.final; k = (k + 1) % n) if (k === i) return true;
    return false;
  };
  if (s.final !== null && s.final !== me) {
    const top = Math.max(...others.map((i) => s.scores[i]));
    if (mine < top) return 0;
    let p = mine === top ? 0.5 : 1;
    for (const i of others) if (after(i)) p *= 1 - reach(mine - s.scores[i] + STEP);
    return p;
  }
  if (mine >= TARGET) {
    let p = 1;
    for (const i of others) {
      if (s.scores[i] > mine) return 0;
      p *= 1 - reach(mine - s.scores[i] + STEP);
    }
    return p;
  }
  let p = 1;
  const k2 = (SIGMA / MU) ** 2;
  for (const i of others) {
    const tMe = (TARGET - mine) / MU;
    const tThem = Math.max(0, TARGET - s.scores[i]) / MU;
    const z = (tThem - tMe - 0.5) / Math.sqrt(k2 * (tMe + tThem) + 1.5);
    p *= phi(z);
  }
  return p;
}

const plans = new Map<string, Plan>();
function cachedPlan(key: string, make: () => Plan): Plan {
  const hit = plans.get(key);
  if (hit) return hit;
  const p = make();
  if (plans.size > 24) plans.delete(plans.keys().next().value as string);
  plans.set(key, p);
  return p;
}

/** The plan for the player to move this turn, at Medium (points) or Hard (chance to win). */
function planFor(s: State, model: "points" | "win"): Plan {
  const me = s.cur;
  const mine = s.scores[me];
  const entry = s.minEntry && mine === 0;
  const finalRound = s.final !== null && s.final !== me;
  const bankable = (t: number) => !(entry && t < ENTRY) && t > 0;
  if (model === "points" && !finalRound) {
    // expected points, the same for every turn (only the entry rule changes it)
    return cachedPlan(`pts:${entry}`, () => solve((t) => (bankable(t) ? t : -Infinity), 0, 6000));
  }
  const top = Math.max(0, ...s.scores.filter((_, i) => i !== me));
  const cap = Math.min(7000, Math.max(3000, Math.max(TARGET, top) - mine + 2500));
  const key = `win:${s.scores.join(",")}:${me}:${s.final}:${entry}:${s.limit}`;
  return cachedPlan(key, () => solve((t) => (bankable(t) ? winChance(s, me, mine + t) : -Infinity), winChance(s, me, mine), Math.ceil(cap / STEP) * STEP));
}

export type Why = {
  /** bank: banking is worth more · roll: rolling on is worth more · hot: all six scored, roll six fresh ones ·
   *  win: banking reaches the target (or beats the leader in the final round) · chase: final round or the
   *  entry rule, banking can't help yet. */
  kind: "bank" | "roll" | "hot" | "win" | "chase";
  /** Dice the next roll would use, and its chance to Farkle (0–100). */
  next: number;
  risk: number;
  /** Turn total after this pick. */
  total: number;
  /** Final round: points still needed to beat the leader. Entry rule: points still needed to bank. */
  need: number;
  /** Fewer dice kept than could have scored (to roll more dice). */
  fewer: boolean;
};
export type Decision = { keep: number[]; act: "roll" | "bank"; why: Why };

function explain(s: State, keepFaces: number[], act: "roll" | "bank", k: number, pts: number, maxK: number): Why {
  const total = s.turnPts + pts;
  const next = s.left - k || DICE;
  const risk = Math.round(farkleChance(next) * 100);
  const mine = s.scores[s.cur];
  const top = Math.max(0, ...s.scores.filter((_, i) => i !== s.cur));
  const finalRound = s.final !== null && s.final !== s.cur;
  let kind: Why["kind"];
  let need = 0;
  if (act === "bank") kind = (finalRound && mine + total > top) || (s.limit === null && !finalRound && mine + total >= TARGET) ? "win" : "bank";
  else if (s.left - k === 0) kind = "hot";
  else if (finalRound && mine + total <= top) {
    kind = "chase";
    need = top - mine - total + STEP;
  } else if (s.minEntry && mine === 0 && total < ENTRY) {
    kind = "chase";
    need = ENTRY - total;
  } else kind = "roll";
  return { kind, next, risk, total, need, fewer: k < maxK && act === "roll" && kind !== "hot" && keepFaces.length > 0 };
}

/** Best pick and roll/bank for the player to move, by the model. */
function bestBy(s: State, model: "points" | "win", greedy = false): Decision {
  const plan = planFor(s, model);
  const c = countsOf(s.dice);
  const n = s.left;
  let pick: { o: Opt; act: "roll" | "bank"; v: number } | null = null;
  const all = options(c);
  const maxK = Math.max(...all.map((x) => x.k));
  for (const o of all) {
    if (greedy && o.k < maxK) continue;
    const t = s.turnPts + o.s;
    const nn = n - o.k || DICE;
    const vals = planValues(plan, nn, t);
    const bankOk = canBank(s, t);
    const vb = bankOk ? vals.bank : -Infinity;
    const vr = vals.roll;
    // ties: bank (no risk), unless neither wins anything (then a long shot beats a sure loss)
    const cand: [number, "roll" | "bank"] = vb >= vr - 1e-9 && vb > 1e-9 ? [vb, "bank"] : [vr, "roll"];
    if (!pick || cand[0] > pick.v + 1e-9 || (Math.abs(cand[0] - pick.v) <= 1e-9 && o.s > pick.o.s)) pick = { o, act: cand[1], v: cand[0] };
  }
  const o = pick!.o;
  const idx = indicesFor(s.dice, o.keep);
  const faces = idx.map((i) => s.dice[i]);
  return { keep: idx, act: pick!.act, why: explain(s, faces, pick!.act, o.k, o.s, maxK) };
}

/** Easy: keeps every scoring die and banks at a rough, slightly random threshold. */
function easyPick(s: State, rand: Rand): Decision {
  const all = options(countsOf(s.dice));
  const maxK = Math.max(...all.map((o) => o.k));
  let o = all.filter((x) => x.k === maxK).sort((a, b) => b.s - a.s)[0];
  // now and then a hasty pick: just the single best die
  if (rand() < 0.15) {
    const single = all.filter((x) => x.k === 1).sort((a, b) => b.s - a.s)[0];
    if (single) o = single;
  }
  const t = s.turnPts + o.s;
  const next = s.left - o.k || DICE;
  const mine = s.scores[s.cur];
  const top = Math.max(0, ...s.scores.filter((_, i) => i !== s.cur));
  const finalRound = s.final !== null && s.final !== s.cur;
  const limits = [0, 300, 300, 400, 650, 1200, Infinity];
  let lim = limits[next] * (rand() < 0.25 ? 1.6 : rand() < 0.2 ? 0.6 : 1);
  if (finalRound) lim = mine + t > top ? 0 : Infinity;
  else if (s.limit === null && mine + t >= TARGET) lim = 0;
  const act: "roll" | "bank" = canBank(s, t) && t >= lim ? "bank" : "roll";
  const idx = indicesFor(s.dice, o.keep);
  return { keep: idx, act, why: explain(s, idx.map((i) => s.dice[i]), act, o.k, o.s, maxK) };
}

/**
 * What a player should keep and whether to roll or bank. Easy plays by feel. Medium sets aside every
 * scoring die and banks when the expected points say so (and chases the leader in the final round).
 * Hard plays for the win: it may keep fewer dice to roll more, and its banking thresholds come from
 * the chance to win given the dice left and everyone's scores.
 */
export function decide(s: State, level: Level, rand: Rand = Math.random): Decision | null {
  if (s.over || !s.dice.length || !hasScore(s.dice)) return null;
  if (level === "easy") return easyPick(s, rand);
  return level === "hard" ? bestBy(s, "win") : bestBy(s, "points", true);
}

/* ---------------- Daily challenge ---------------- */

export const DAILY_TURNS = 5;

function mulberry32(a: number): Rand {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function daySeed(day: string): number {
  let h = 2166136261;
  for (const ch of `farkle:${day}`) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}
/** The Daily's dice: the same for everyone, by turn and by roll within the turn. */
export function dailyDice(day: string, turn: number, rollNo: number, n: number): number[] {
  const r = mulberry32(daySeed(day) ^ Math.imul(turn + 1, 0x9e3779b1) ^ Math.imul(rollNo + 1, 0x85ebca6b));
  r();
  return randomDice(DICE, r).slice(0, n);
}
/** Hops plays today's dice (Medium, for the most points): the score to beat. */
export function dailyPar(day: string): number {
  let s = newGame(1, { limit: DAILY_TURNS });
  while (!s.over) {
    const r = roll(s, dailyDice(day, s.turnNo, s.rolls, s.left))!;
    s = r.state;
    if (r.farkle) continue;
    const d = decide(s, "medium")!;
    const k = keep(s, d.keep, d.act)!;
    s = k.state;
  }
  return s.scores[0];
}
