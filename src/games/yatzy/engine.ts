/**
 * Yatzy (Yams in French): five dice, up to three rolls a turn, keep any dice between rolls, then score
 * the roll in one of the boxes of your sheet. Every box is used exactly once.
 *
 * Two score sheets:
 *  - classic (13 boxes): Ones–Sixes (+35 bonus at 63), Three and Four of a kind (sum of all dice),
 *    Full house 25, Small straight 30, Large straight 40, Yatzy 50, Chance. Every extra Yatzy after a
 *    scored 50 is +100, and it is a joker: it must go in its own upper box if that is open, otherwise
 *    in any lower box at full value (Full house 25, straights 30 and 40), otherwise 0 in an upper box.
 *  - nordic (15 boxes, the Scandinavian Yatzy): Ones–Sixes (+50 bonus at 63), One pair, Two pairs,
 *    Three and Four of a kind (only the matching dice count), Small straight 1–5 = 15, Large straight
 *    2–6 = 20, Full house (sum), Chance, Yatzy 50. No jokers, no extra Yatzy bonus.
 *
 * Shared by the page and the online table (tables/src/plugins/yatzy.ts): no browser APIs here.
 */

export const DICE = 5;
export const ROLLS = 3;
export const BONUS_AT = 63;

export type Rand = () => number;
export type Level = "easy" | "medium" | "hard";
export type Rules = "classic" | "nordic";
export type Box =
  | "ones"
  | "twos"
  | "threes"
  | "fours"
  | "fives"
  | "sixes"
  | "pair"
  | "twoPairs"
  | "three"
  | "four"
  | "full"
  | "small"
  | "large"
  | "chance"
  | "yatzy";

export const UPPER: readonly Box[] = ["ones", "twos", "threes", "fours", "fives", "sixes"];
export const LOWER: Record<Rules, readonly Box[]> = {
  classic: ["three", "four", "full", "small", "large", "yatzy", "chance"],
  nordic: ["pair", "twoPairs", "three", "four", "small", "large", "full", "chance", "yatzy"],
};
export const BOXES: Record<Rules, readonly Box[]> = {
  classic: [...UPPER, ...LOWER.classic],
  nordic: [...UPPER, ...LOWER.nordic],
};
export const BONUS: Record<Rules, number> = { classic: 35, nordic: 50 };
export const YATZY_BONUS = 100;
/** The face an upper box counts (0 for lower boxes). */
export const faceOf = (b: Box) => UPPER.indexOf(b) + 1;
export const isUpper = (b: Box) => faceOf(b) > 0;

/** Dice by face: c[1]…c[6] (c[0] unused). */
export const countsOf = (faces: readonly number[]): number[] => {
  const c = [0, 0, 0, 0, 0, 0, 0];
  for (const f of faces) c[f]++;
  return c;
};
const sum = (faces: readonly number[]) => faces.reduce((a, b) => a + b, 0);
export const isYatzy = (faces: readonly number[]) => faces.length === DICE && faces.every((f) => f === faces[0]);

function run(c: number[]): number {
  let best = 0;
  let cur = 0;
  for (let f = 1; f <= 6; f++) {
    cur = c[f] ? cur + 1 : 0;
    best = Math.max(best, cur);
  }
  return best;
}

/** Points for these five dice in a box, by the rules (no joker). */
export function rawScore(rules: Rules, box: Box, faces: readonly number[]): number {
  const c = countsOf(faces);
  const f = faceOf(box);
  if (f) return c[f] * f;
  const total = sum(faces);
  const most = Math.max(...c.slice(1));
  const shape = c
    .slice(1)
    .filter((x) => x > 0)
    .sort((a, b) => a - b)
    .join("");
  if (rules === "classic") {
    switch (box) {
      case "three":
        return most >= 3 ? total : 0;
      case "four":
        return most >= 4 ? total : 0;
      case "full":
        return shape === "23" ? 25 : 0;
      case "small":
        return run(c) >= 4 ? 30 : 0;
      case "large":
        return run(c) >= 5 ? 40 : 0;
      case "yatzy":
        return most === 5 ? 50 : 0;
      case "chance":
        return total;
      default:
        return 0;
    }
  }
  switch (box) {
    case "pair":
      for (let k = 6; k >= 1; k--) if (c[k] >= 2) return 2 * k;
      return 0;
    case "twoPairs": {
      const ps = [6, 5, 4, 3, 2, 1].filter((k) => c[k] >= 2);
      return ps.length >= 2 ? 2 * (ps[0] + ps[1]) : 0;
    }
    case "three":
      for (let k = 6; k >= 1; k--) if (c[k] >= 3) return 3 * k;
      return 0;
    case "four":
      for (let k = 6; k >= 1; k--) if (c[k] >= 4) return 4 * k;
      return 0;
    case "small":
      return c[1] && c[2] && c[3] && c[4] && c[5] ? 15 : 0;
    case "large":
      return c[2] && c[3] && c[4] && c[5] && c[6] ? 20 : 0;
    case "full":
      return shape === "23" ? total : 0;
    case "chance":
      return total;
    case "yatzy":
      return most === 5 ? 50 : 0;
    default:
      return 0;
  }
}

/** One player's sheet: a box is there once it has been used. */
export type Sheet = Partial<Record<Box, number>>;

/**
 * Where a roll may go and what it scores there, for one sheet. With the classic joker (a Yatzy when the
 * Yatzy box is already used) the choice is forced as the rules say.
 */
export function choices(rules: Rules, sheet: Sheet, faces: readonly number[]): { box: Box; pts: number }[] {
  const open = BOXES[rules].filter((b) => sheet[b] === undefined);
  if (rules === "classic" && isYatzy(faces) && sheet.yatzy !== undefined) {
    const own = UPPER[faces[0] - 1];
    if (sheet[own] === undefined) return [{ box: own, pts: rawScore(rules, own, faces) }];
    const low = open.filter((b) => !isUpper(b));
    if (low.length) return low.map((b) => ({ box: b, pts: b === "full" ? 25 : b === "small" ? 30 : b === "large" ? 40 : rawScore(rules, b, faces) }));
    return open.map((b) => ({ box: b, pts: 0 }));
  }
  return open.map((b) => ({ box: b, pts: rawScore(rules, b, faces) }));
}

/** Upper-section total, bonus, lower total, extra Yatzy bonuses and the grand total of a sheet. */
export function totals(rules: Rules, sheet: Sheet, extra = 0) {
  const upper = UPPER.reduce((a, b) => a + (sheet[b] ?? 0), 0);
  const bonus = upper >= BONUS_AT ? BONUS[rules] : 0;
  const lower = LOWER[rules].reduce((a, b) => a + (sheet[b] ?? 0), 0);
  const xb = extra * YATZY_BONUS;
  return { upper, bonus, lower, extra: xb, total: upper + bonus + lower + xb };
}

/* ---------------- the game ---------------- */

export type State = {
  rules: Rules;
  sheets: Sheet[];
  /** Extra Yatzys (+100 each, classic). */
  extra: number[];
  cur: number;
  /** The dice on the table (empty until the turn's first roll). */
  dice: number[];
  /** Dice kept for the next roll. */
  held: boolean[];
  /** Rolls made this turn (0–3). */
  rolls: number;
  /** Turns played so far (all players). */
  turnNo: number;
  over: boolean;
  winner: number | "draw" | null;
  /** Yatzys rolled, per player (for the end card). */
  yatzys: number[];
};

export function newGame(players: number, opts: { rules?: Rules; first?: number } = {}): State {
  const z = () => Array.from({ length: players }, () => 0);
  return {
    rules: opts.rules ?? "classic",
    sheets: Array.from({ length: players }, () => ({})),
    extra: z(),
    cur: (opts.first ?? 0) % players,
    dice: [],
    held: [false, false, false, false, false],
    rolls: 0,
    turnNo: 0,
    over: false,
    winner: null,
    yatzys: z(),
  };
}

export const turnsPerPlayer = (rules: Rules) => BOXES[rules].length;
export const totalOf = (s: State, i: number) => totals(s.rules, s.sheets[i] ?? {}, s.extra[i] ?? 0).total;
export const randomDice = (n: number, rand: Rand) => Array.from({ length: n }, () => 1 + Math.floor(rand() * 6));
const freeCount = (held: readonly boolean[]) => held.filter((h) => !h).length;

/** May the player to move roll with these dice kept? Returns how many dice the roll needs, or 0. */
export function canRoll(s: State, held: readonly boolean[]): number {
  if (s.over || s.rolls >= ROLLS) return 0;
  if (!Array.isArray(held) || held.length !== DICE) return 0;
  // nothing is kept before the first roll
  if (s.rolls === 0) return held.some(Boolean) ? 0 : DICE;
  const n = freeCount(held);
  return n > 0 ? n : 0;
}

/** Roll: the kept dice stay, `fresh` (from the server, a seeded Daily or Math.random) fills the others in order. */
export function roll(s: State, held: readonly boolean[], fresh: readonly number[]): State | null {
  const n = canRoll(s, held);
  if (!n || fresh.length !== n || fresh.some((f) => !(Number.isInteger(f) && f >= 1 && f <= 6))) return null;
  let k = 0;
  const dice = s.rolls === 0 ? fresh.slice() : s.dice.map((d, i) => (held[i] ? d : fresh[k++]));
  const keep = s.rolls === 0 ? [false, false, false, false, false] : held.map(Boolean);
  const yatzys = isYatzy(dice) ? s.yatzys.map((y, i) => (i === s.cur ? y + 1 : y)) : s.yatzys;
  return { ...s, dice, held: keep, rolls: s.rolls + 1, yatzys };
}

export type Scored = {
  state: State;
  box: Box;
  pts: number;
  /** +100 for an extra Yatzy. */
  extra: boolean;
  /** This box took the upper section to 63. */
  bonus: boolean;
};

/** Score the dice on the table in `box`. */
export function score(s: State, box: Box): Scored | null {
  if (s.over || s.rolls === 0 || s.dice.length !== DICE) return null;
  const sheet = s.sheets[s.cur];
  const ch = choices(s.rules, sheet, s.dice).find((c) => c.box === box);
  if (!ch) return null;
  const extra = s.rules === "classic" && isYatzy(s.dice) && sheet.yatzy === 50;
  const before = totals(s.rules, sheet).upper;
  const next: Sheet = { ...sheet, [box]: ch.pts };
  const after = totals(s.rules, next).upper;
  const sheets = s.sheets.map((sh, i) => (i === s.cur ? next : sh));
  const extras = extra ? s.extra.map((x, i) => (i === s.cur ? x + 1 : x)) : s.extra;
  const n = s.sheets.length;
  const turnNo = s.turnNo + 1;
  const over = turnNo >= n * turnsPerPlayer(s.rules);
  let winner: State["winner"] = null;
  const g: State = { ...s, sheets, extra: extras, turnNo, dice: [], held: [false, false, false, false, false], rolls: 0 };
  if (over) {
    const all = sheets.map((_, i) => totalOf(g, i));
    const top = Math.max(...all);
    const at = all.map((x, i) => (x === top ? i : -1)).filter((i) => i >= 0);
    winner = at.length === 1 ? at[0] : "draw";
  }
  return {
    state: { ...g, cur: over ? s.cur : (s.cur + 1) % n, over, winner },
    box,
    pts: ch.pts,
    extra,
    bonus: before < BONUS_AT && after >= BONUS_AT,
  };
}

/* ---------------- Hops: expected value over the rolls left ---------------- */

/*
 * Every multiset of up to five dice gets a code: counts in base 6 (face f is digit f−1). Codes add,
 * so "kept dice + rolled dice" is a sum. For each number of dice the rolls are listed once with their
 * probabilities.
 */
const POW = [1, 6, 36, 216, 1296, 7776];
const codeOf = (c: number[]) => c[1] + 6 * c[2] + 36 * c[3] + 216 * c[4] + 1296 * c[5] + 7776 * c[6];
const facesOfCode = (code: number): number[] => {
  const out: number[] = [];
  for (let f = 1; f <= 6; f++) {
    const k = Math.floor(code / POW[f - 1]) % 6;
    for (let j = 0; j < k; j++) out.push(f);
  }
  return out;
};
type Outs = { code: Int32Array; p: Float64Array };
const OUTS: Outs[] = [];
/** Every roll of n dice as a multiset, with its chance. */
function outs(n: number): Outs {
  if (OUTS[n]) return OUTS[n];
  const fact = [1, 1, 2, 6, 24, 120];
  const codes: number[] = [];
  const ps: number[] = [];
  const c = [0, 0, 0, 0, 0, 0, 0];
  const walk = (f: number, left: number) => {
    if (f === 6) {
      c[6] = left;
      let ways = fact[n];
      for (let i = 1; i <= 6; i++) ways /= fact[c[i]];
      codes.push(codeOf(c));
      ps.push(ways / 6 ** n);
      return;
    }
    for (let x = 0; x <= left; x++) {
      c[f] = x;
      walk(f + 1, left - x);
    }
    c[f] = 0;
  };
  walk(1, n);
  OUTS[n] = { code: Int32Array.from(codes), p: Float64Array.from(ps) };
  return OUTS[n];
}
/** Every multiset of 0–5 dice (the ones you might keep). */
let KEEPS: { code: number; n: number }[] | null = null;
function keeps() {
  if (!KEEPS) {
    KEEPS = [];
    for (let n = 0; n <= DICE; n++) for (const code of outs(n).code) KEEPS.push({ code, n });
  }
  return KEEPS;
}
/** The distinct sub-multisets of five dice: code and which dice (indices) make it up. */
function subsets(faces: readonly number[]): { code: number; held: boolean[] }[] {
  const seen = new Map<number, boolean[]>();
  for (let m = 0; m < 1 << DICE; m++) {
    let code = 0;
    const held = [false, false, false, false, false];
    for (let i = 0; i < DICE; i++)
      if (m & (1 << i)) {
        code += POW[faces[i] - 1];
        held[i] = true;
      }
    if (!seen.has(code)) seen.set(code, held);
  }
  return [...seen].map(([code, held]) => ({ code, held }));
}

/**
 * What an open box is worth later in the game on average (points Hops expects to put there if he
 * doesn't use it now), measured by letting Hard play many games. Giving up a box costs this much.
 */
const BASE: Record<Rules, Partial<Record<Box, number>>> = {
  classic: { ones: 2.1, twos: 5.3, threes: 8.5, fours: 12.1, fives: 15.6, sixes: 19.0, three: 21.6, four: 9.5, full: 18.5, small: 27.5, large: 32.0, chance: 22.0 },
  nordic: { ones: 2.1, twos: 5.2, threes: 8.4, fours: 12.0, fives: 15.4, sixes: 18.8, pair: 9.6, twoPairs: 16.6, three: 12.6, four: 9.0, small: 9.0, large: 11.5, full: 15.0, chance: 22.0 },
};
/** Chance of a Yatzy in a turn spent partly chasing it (the Yatzy box's value depends on turns left). */
const YATZY_TURN = { classic: 0.034, nordic: 0.03 };

function phi(z: number): number {
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
  return z >= 0 ? (1 + y) / 2 : (1 - y) / 2;
}
/** Hops' estimate of reaching 63 up top, still needing `need` from the open upper faces. */
function bonusChance(need: number, faces: number[]): number {
  if (need <= 0) return 1;
  if (!faces.length) return 0;
  let mean = 0;
  let v = 0;
  for (const f of faces) {
    mean += 2.75 * f;
    v += (1.05 * f) ** 2;
  }
  if (faces.reduce((a, f) => a + 5 * f, 0) < need) return 0;
  return phi((mean - need + 0.5) / Math.sqrt(v));
}

type Ctx = {
  rules: Rules;
  sheet: Sheet;
  open: Box[];
  /** Value of each option: points minus what the box is worth later, plus the bonus outlook. */
  value: (box: Box, pts: number) => number;
  /** Added to every option when the dice are a Yatzy (the +100). */
  yBonus: number;
};

function ctxFor(rules: Rules, sheet: Sheet, level: "medium" | "hard"): Ctx {
  const open = BOXES[rules].filter((b) => sheet[b] === undefined);
  const left = open.length;
  const upper = totals(rules, sheet).upper;
  const openFaces = open.filter(isUpper).map(faceOf);
  const B = BONUS[rules];
  const need = BONUS_AT - upper;
  const yq = YATZY_TURN[rules];
  const base = (b: Box) => {
    if (b === "yatzy") {
      const later = 50 * (1 - (1 - yq) ** Math.max(0, left - 1));
      // a 50 in the box also opens the +100s for later Yatzys
      return rules === "classic" ? later * (1 + Math.max(0, left - 2) * yq * 1.2) : later;
    }
    return BASE[rules][b] ?? 0;
  };
  const value =
    level === "hard"
      ? (b: Box, pts: number) => {
          const f = faceOf(b);
          const after = f ? bonusChance(need - pts, openFaces.filter((x) => x !== f)) : bonusChance(need, openFaces);
          let v = pts - base(b) + B * after;
          if (b === "yatzy" && pts === 50 && rules === "classic") v += Math.max(0, left - 1) * yq * 0.8 * YATZY_BONUS;
          return v;
        }
      : (b: Box, pts: number) => {
          // Medium: points first, a nudge towards three of each up top, and the bonus once it's sure
          const f = faceOf(b);
          let v = pts - 0.75 * base(b);
          if (f && need > 0) v += pts >= need ? B : 0.6 * (pts - 3 * f);
          return v;
        };
  return { rules, sheet, open, value, yBonus: rules === "classic" && sheet.yatzy === 50 ? YATZY_BONUS : 0 };
}

/** The best box for five dice (code), and its value. */
function bestBox(ctx: Ctx, faces: number[]): { box: Box; pts: number; v: number } {
  let best: { box: Box; pts: number; v: number } | null = null;
  for (const c of choices(ctx.rules, ctx.sheet, faces)) {
    const v = ctx.value(c.box, c.pts);
    if (!best || v > best.v) best = { box: c.box, pts: c.pts, v };
  }
  const y = isYatzy(faces) ? ctx.yBonus : 0;
  return { ...best!, v: best!.v + y };
}

type Tables = {
  /** Value of five dice with no rolls left (best box). */
  final: Map<number, number>;
  /** Expected value of keeping a multiset with r rolls left: ev[r].get(code). */
  ev: Map<number, number>[];
  /** Value of five dice with r rolls left (score now or keep the best and roll). */
  stand: Map<number, number>[];
};

function tables(ctx: Ctx, rollsLeft: number): Tables {
  const final = new Map<number, number>();
  for (const code of outs(DICE).code) final.set(code, bestBox(ctx, facesOfCode(code)).v);
  const stand: Map<number, number>[] = [final];
  const ev: Map<number, number>[] = [new Map()];
  for (let r = 1; r <= rollsLeft; r++) {
    const E = new Map<number, number>();
    const prev = stand[r - 1];
    for (const k of keeps()) {
      if (k.n === DICE) continue;
      const o = outs(DICE - k.n);
      let acc = 0;
      for (let j = 0; j < o.code.length; j++) acc += o.p[j] * prev.get(k.code + o.code[j])!;
      E.set(k.code, acc);
    }
    ev.push(E);
    if (r === rollsLeft) break;
    const S = new Map<number, number>();
    for (const code of outs(DICE).code) {
      let v = final.get(code)!;
      for (const sub of subsets(facesOfCode(code))) {
        const e = E.get(sub.code);
        if (e !== undefined && e > v) v = e;
      }
      S.set(code, v);
    }
    stand.push(S);
  }
  return { final, ev, stand };
}

export type Plan =
  | { kind: "roll"; held: boolean[]; aim: Box | null; v: number }
  | { kind: "score"; box: Box; pts: number; v: number; zero: boolean; full: boolean };

/** Is `pts` the most this box can ever give? (Straights, Full house 25, Yatzy, nordic fixed boxes.) */
function fullValue(rules: Rules, box: Box, pts: number): boolean {
  if (rules === "classic") return (box === "full" && pts === 25) || (box === "small" && pts === 30) || (box === "large" && pts === 40) || (box === "yatzy" && pts === 50);
  return (box === "small" && pts === 15) || (box === "large" && pts === 20) || (box === "yatzy" && pts === 50);
}

function scorePlan(ctx: Ctx, faces: number[]): Plan {
  const b = bestBox(ctx, faces);
  return { kind: "score", box: b.box, pts: b.pts, v: b.v, zero: b.pts === 0, full: fullValue(ctx.rules, b.box, b.pts) };
}

/** Which box a keep is going for: the one where the next roll most improves on what the dice score now. */
function aimOf(ctx: Ctx, faces: readonly number[], held: boolean[]): Box | null {
  let code = 0;
  let n = 0;
  held.forEach((h, i) => {
    if (h) {
      code += POW[faces[i] - 1];
      n++;
    }
  });
  const nowV = bestBox(ctx, [...faces]).v;
  const o = outs(DICE - n);
  const tally = new Map<Box, number>();
  for (let j = 0; j < o.code.length; j++) {
    const b = bestBox(ctx, facesOfCode(code + o.code[j]));
    if (b.v > nowV && b.pts > 0) tally.set(b.box, (tally.get(b.box) ?? 0) + o.p[j] * (b.v - nowV));
  }
  let best: Box | null = null;
  let bv = 0;
  for (const [b, v] of tally)
    if (v > bv) {
      bv = v;
      best = b;
    }
  return best;
}

/** The best play by expected value for the player to move: keep some dice and roll, or score a box. */
function evPlan(s: State, level: "medium" | "hard"): Plan {
  const ctx = ctxFor(s.rules, s.sheets[s.cur], level);
  const left = ROLLS - s.rolls;
  const now = scorePlan(ctx, s.dice);
  if (left <= 0) return now;
  // Medium only looks one roll ahead
  const depth = level === "hard" ? left : 1;
  const T = tables(ctx, depth);
  let bestHeld: boolean[] | null = null;
  let bv = -Infinity;
  for (const sub of subsets(s.dice)) {
    const e = T.ev[depth].get(sub.code);
    if (e === undefined) continue;
    // ties: keep more dice (the same value with less left to luck)
    const kept = sub.held.filter(Boolean).length;
    if (e > bv + 1e-9 || (Math.abs(e - bv) <= 1e-9 && bestHeld && kept > bestHeld.filter(Boolean).length)) {
      bv = e;
      bestHeld = sub.held;
    }
  }
  if (!bestHeld || bv <= now.v + 1e-9) return now;
  return { kind: "roll", held: bestHeld, aim: aimOf(ctx, s.dice, bestHeld), v: bv };
}

/** Easy: keep the face it has most of (or a straight it's building), score the box worth the most points. */
function easyPlan(s: State, rand: Rand): Plan {
  const sheet = s.sheets[s.cur];
  const ch = choices(s.rules, sheet, s.dice);
  // a bit sloppy: the box with the most points, or the first one that fits when it hurries
  let pick = ch.reduce((a, b) => (b.pts > a.pts ? b : a), ch[0]);
  if (pick.pts === 0) {
    const dumps: Box[] = ["ones", "yatzy", "twos", "four", "threes", "large", "full", "small", "fours", "three", "fives", "sixes", "chance", "pair", "twoPairs"];
    pick = ch.slice().sort((a, b) => dumps.indexOf(a.box) - dumps.indexOf(b.box))[0];
  }
  const full = fullValue(s.rules, pick.box, pick.pts);
  const left = ROLLS - s.rolls;
  const satisfied = full || pick.pts >= 24 + rand() * 10 || rand() < 0.12;
  if (left <= 0 || satisfied) return { kind: "score", box: pick.box, pts: pick.pts, v: 0, zero: pick.pts === 0, full };
  const c = countsOf(s.dice);
  const open = new Set(BOXES[s.rules].filter((b) => sheet[b] === undefined));
  // a straight in the making
  if ((open.has("small") || open.has("large")) && run(c) >= 3 && Math.max(...c.slice(1)) <= 2 && rand() < 0.7) {
    const used = new Set<number>();
    const held = s.dice.map((d) => {
      if (used.has(d)) return false;
      used.add(d);
      return true;
    });
    if (held.some((h) => !h)) return { kind: "roll", held, aim: open.has("large") ? "large" : "small", v: 0 };
  }
  let face = 6;
  for (let f = 6; f >= 1; f--) if (c[f] > c[face]) face = f;
  const held = s.dice.map((d) => d === face && c[face] >= 2);
  if (held.every(Boolean)) return { kind: "score", box: pick.box, pts: pick.pts, v: 0, zero: pick.pts === 0, full };
  return { kind: "roll", held, aim: null, v: 0 };
}

/**
 * Hops' play for the player to move (after at least one roll). Hard keeps the dice and picks the box
 * with the best expected value over the rolls left, counting what each box is worth later and the
 * chance of the upper bonus. Medium looks one roll ahead with a simpler idea of the future and now and
 * then keeps dice by feel; Easy plays by feel.
 */
export function decide(s: State, level: Level, rand: Rand = Math.random): Plan | null {
  if (s.over || s.rolls === 0 || s.dice.length !== DICE) return null;
  if (level === "easy") return easyPlan(s, rand);
  if (level === "medium" && s.rolls < ROLLS && rand() < 0.3) {
    // now and then Medium keeps dice by feel, like Easy
    const e = easyPlan(s, rand);
    if (e.kind === "roll") return e;
  }
  return evPlan(s, level);
}

/* ---------------- Daily ---------------- */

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
  for (const ch of `yatzy:${day}`) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}
/** Today's dice: the same for everyone, by turn and roll; a roll takes the first n of them. */
export function dailyDice(day: string, turn: number, rollNo: number, n: number): number[] {
  const r = mulberry32(daySeed(day) ^ Math.imul(turn + 1, 0x9e3779b1) ^ Math.imul(rollNo + 1, 0x85ebca6b));
  r();
  return randomDice(DICE, r).slice(0, n);
}
/** Hops plays today's dice at Hard: the score to beat. */
export function dailyPar(day: string): number {
  let s = newGame(1);
  while (!s.over) {
    let p: Plan | null = null;
    s = roll(s, s.held, dailyDice(day, s.turnNo, s.rolls, DICE))!;
    for (;;) {
      p = decide(s, "hard")!;
      if (p.kind === "score") break;
      s = roll(s, p.held, dailyDice(day, s.turnNo, s.rolls, canRoll(s, p.held)))!;
    }
    s = score(s, p.box)!.state;
  }
  return totalOf(s, 0);
}
