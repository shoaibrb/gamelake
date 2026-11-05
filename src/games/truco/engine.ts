/**
 * Truco (Argentine rules, 2 players, no Flor). Pure rules + Hops, shared by the browser and the online table
 * plug-in (tables/src/plugins/truco.ts), so both play by exactly the same rules.
 *
 * The deck: the 40-card Spanish deck, suits espadas (swords), bastos (clubs), oros (coins), copas (cups),
 * numbers 1–7 and 10, 11, 12. Three cards each; a hand is won by taking two of the three tricks.
 *
 * Card strength, highest first: 1 of swords, 1 of clubs, 7 of swords, 7 of coins, the 3s, the 2s, 1 of coins and
 * 1 of cups, the 12s, 11s, 10s, 7 of clubs and 7 of cups, 6s, 5s, 4s. Cards of the same strength tie ("parda").
 *
 * Ties: if the first trick ties, the second decides; if the first is won and the second ties, the winner of the
 * first takes the hand; if the first two tie, the third decides; if all three tie, the "mano" (the player who
 * leads the hand, the one who didn't deal) wins.
 *
 * Calls, made on your turn:
 *  - Truco (the hand is worth 2), then Retruco (3) by the other player, then Vale cuatro (4) by the first.
 *    Only the side that didn't make the last raise can raise again. The answer: Quiero (accept), No quiero
 *    (the caller's side scores what the hand was worth before the call) or a raise.
 *  - Envido, only during the first trick, before you've played your card: Envido (2), a second Envido (2 more),
 *    Real envido (3 more), Falta envido (whatever the leader still needs to win). Accepted: both show their
 *    envido and the higher scores the whole chain (a tie goes to the mano). Declined: the caller scores what the
 *    chain was worth before the last call (1 for a single call). "Envido goes first": a player answering Truco
 *    in the first trick may call Envido instead; the Truco is answered after it.
 *  - Envido count: two cards of a suit are 20 plus their numbers (10, 11 and 12 count 0); otherwise your highest
 *    single card (figures count 0). The best is 33 (7 and 6 of a suit).
 *  - Going to the deck (fold): the other side scores what the hand is worth (1 without Truco); folding during the
 *    first trick before any Envido gives them 1 more, for the Envido that could have been called.
 *  - The game is to 15 or 30 points.
 */
import { mulberry32 } from "../cards/cards";

export { mulberry32 };

/** Suits: 0 espadas (swords), 1 bastos (clubs), 2 oros (coins), 3 copas (cups). */
export const SUITS = [0, 1, 2, 3] as const;
export const NUMBERS = [1, 2, 3, 4, 5, 6, 7, 10, 11, 12] as const;
/** A card: suit * 100 + number (e.g. 1 of swords = 1, 7 of coins = 207, 12 of cups = 312). */
export type Card = number;
export const suitOf = (c: Card) => Math.floor(c / 100);
export const numOf = (c: Card) => c % 100;
export const cardOf = (suit: number, n: number): Card => suit * 100 + n;
export const DECK: Card[] = SUITS.flatMap((s) => NUMBERS.map((n) => cardOf(s, n)));

/** Strength in a trick, 1 (a 4) to 14 (the 1 of swords). */
export function power(c: Card): number {
  const s = suitOf(c);
  const n = numOf(c);
  if (n === 1 && s === 0) return 14;
  if (n === 1 && s === 1) return 13;
  if (n === 7 && s === 0) return 12;
  if (n === 7 && s === 2) return 11;
  if (n === 3) return 10;
  if (n === 2) return 9;
  if (n === 1) return 8;
  if (n === 12) return 7;
  if (n === 11) return 6;
  if (n === 10) return 5;
  if (n === 7) return 4;
  if (n === 6) return 3;
  if (n === 5) return 2;
  return 1;
}

const envVal = (c: Card) => (numOf(c) >= 10 ? 0 : numOf(c));
/** A hand's envido: 20 + the best two of a suit, or the best single card. */
export function envidoOf(cards: Card[]): number {
  let best = 0;
  for (const c of cards) best = Math.max(best, envVal(c));
  for (const s of SUITS) {
    const v = cards.filter((c) => suitOf(c) === s).map(envVal).sort((a, b) => b - a);
    if (v.length >= 2) best = Math.max(best, 20 + v[0] + v[1]);
  }
  return best;
}

export type Level = "easy" | "medium" | "hard";
export type EnvidoCall = "envido" | "real" | "falta";
export type TrucoCall = "truco" | "retruco" | "vale4";
export type Call = EnvidoCall | TrucoCall;
export const TRUCO_ORDER: TrucoCall[] = ["truco", "retruco", "vale4"];

export type Move =
  | { k: "play"; c: Card }
  | { k: "call"; call: Call }
  | { k: "quiero" }
  | { k: "noquiero" }
  | { k: "fold" }
  | { k: "next" };

/** Something that happened, for the log, Hops' lines and the sounds. */
export type Ev =
  | { k: "play"; s: number; c: Card }
  | { k: "trick"; w: number | null }
  | { k: "call"; s: number; call: Call }
  | { k: "quiero"; s: number; what: "envido" | "truco" }
  | { k: "noquiero"; s: number; what: "envido" | "truco"; pts: number }
  | { k: "envido"; pts: [number, number]; w: number; won: number }
  | { k: "fold"; s: number; pts: number }
  | { k: "hand"; w: number; pts: number };

export type HandEnd = {
  /** Points each player scored this hand (envido + truco + folds). */
  pts: [number, number];
  /** Who won the tricks (or the fold). */
  w: number;
  /** Envido shown, when one was accepted. */
  env: [number, number] | null;
  reason: "tricks" | "fold" | "noquiero" | "goal";
};

export type Match = {
  target: 15 | 30;
  score: [number, number];
  /** Who dealt this hand; the other one is "mano" and leads. */
  dealer: number;
  hands: [Card[], Card[]];
  /** Cards each player has played this hand, in order (index = trick). */
  played: [Card[], Card[]];
  /** Winner of each finished trick, null for a tie. */
  tricks: (number | null)[];
  /** Whose move it is (to play, call or answer). */
  turn: number;
  /** Who leads the current trick. */
  leader: number;
  /** What the hand is worth now (1, 2 with Truco, 3, 4). */
  truco: number;
  /** The last Truco call made, and by whom (the other side may raise next). */
  trucoBy: number | null;
  trucoLast: TrucoCall | null;
  /** A call waiting for an answer. */
  pending: { call: Call; by: number; /** a Truco waiting behind an Envido ("envido goes first") */ held?: { call: TrucoCall; by: number } | null } | null;
  /** The Envido calls made so far this hand. */
  envChain: EnvidoCall[];
  /** Envido settled (played or refused) this hand: no more Envido. */
  envDone: boolean;
  /** Points scored in this hand so far, before the hand ends. */
  handPts: [number, number];
  /** Envido shown this hand. */
  envShown: [number, number] | null;
  phase: "play" | "between" | "over";
  end: HandEnd | null;
  /** The winner of the match. */
  winner: number | null;
  log: Ev[];
  handNo: number;
};

const other = (s: number) => 1 - s;
export const manoOf = (m: Pick<Match, "dealer">) => other(m.dealer);

export function deal(rand: () => number): [Card[], Card[]] {
  const d = DECK.slice();
  for (let i = d.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [d[i], d[j]] = [d[j], d[i]];
  }
  return [d.slice(0, 3), d.slice(3, 6)];
}

function freshHand(m: Pick<Match, "target" | "score" | "handNo" | "log" | "winner">, dealer: number, hands: [Card[], Card[]]): Match {
  const mano = other(dealer);
  return {
    target: m.target,
    score: [...m.score] as [number, number],
    dealer,
    hands,
    played: [[], []],
    tricks: [],
    turn: mano,
    leader: mano,
    truco: 1,
    trucoBy: null,
    trucoLast: null,
    pending: null,
    envChain: [],
    envDone: false,
    handPts: [0, 0],
    envShown: null,
    phase: "play",
    end: null,
    winner: m.winner,
    log: [],
    handNo: m.handNo,
  };
}

export function newMatch(target: 15 | 30, rand: () => number, dealer = 1, hands?: [Card[], Card[]]): Match {
  return freshHand({ target, score: [0, 0], handNo: 1, log: [], winner: null }, dealer, hands ?? deal(rand));
}

export function nextHand(m: Match, rand: () => number, hands?: [Card[], Card[]]): Match {
  if (m.phase !== "between") return m;
  return freshHand({ ...m, handNo: m.handNo + 1 }, other(m.dealer), hands ?? deal(rand));
}

/** The trick being played now (0, 1 or 2). */
export const trickNo = (m: Match) => m.tricks.length;
/** Cards still in a player's hand. */
export const inHand = (m: Match, s: number) => m.hands[s].filter((c) => !m.played[s].includes(c));
/** The card each player has put on the current trick (null if not yet). */
export const onTrick = (m: Match, s: number): Card | null => m.played[s][trickNo(m)] ?? null;

/** What the Envido chain is worth if accepted (falta: what the leader still needs). */
export function envAccepted(m: Pick<Match, "envChain" | "target" | "score">): number {
  let pts = 0;
  for (const c of m.envChain) {
    if (c === "envido") pts += 2;
    else if (c === "real") pts += 3;
    else return m.target - Math.max(...m.score);
  }
  return pts;
}
/** What the caller scores if the chain is refused: the chain before the last call (1 for a single call). */
export function envRefused(m: Pick<Match, "envChain" | "target" | "score">): number {
  if (m.envChain.length <= 1) return 1;
  return envAccepted({ ...m, envChain: m.envChain.slice(0, -1) });
}

/** Envido can be called (or raised) by `s` now. */
export function canEnvido(m: Match, s: number, call: EnvidoCall): boolean {
  if (m.phase !== "play" || m.envDone || trickNo(m) !== 0 || m.played[s].length > 0) return false;
  const p = m.pending;
  if (p && p.by === s) return false;
  if (p && !isEnvido(p.call)) {
    // envido goes first: only as the answer to the first Truco
    if (p.call !== "truco" || m.envChain.length) return false;
  } else if (!p && m.turn !== s) return false;
  const chain = m.envChain;
  if (chain.includes("falta")) return false;
  if (call === "envido") return chain.length === 0 || (chain.length === 1 && chain[0] === "envido");
  if (call === "real") return !chain.includes("real");
  return true;
}
export const isEnvido = (c: Call): c is EnvidoCall => c === "envido" || c === "real" || c === "falta";

/** The next Truco call `s` could make now, if any. */
export function nextTruco(m: Match, s: number): TrucoCall | null {
  if (m.phase !== "play") return null;
  const p = m.pending;
  if (p && isEnvido(p.call)) return null;
  if (p && p.by === s) return null;
  if (!p && m.turn !== s) return null;
  if (!p && m.trucoBy === s) return null; // you made the last raise: the other side raises next
  const i = m.trucoLast ? TRUCO_ORDER.indexOf(m.trucoLast) + 1 : 0;
  return TRUCO_ORDER[i] ?? null;
}

const trucoPts = (c: TrucoCall) => TRUCO_ORDER.indexOf(c) + 2;

/** Every move `s` may make now. */
export function legalMoves(m: Match, s: number): Move[] {
  if (m.phase === "between") return [{ k: "next" }];
  if (m.phase !== "play") return [];
  const out: Move[] = [];
  const p = m.pending;
  if (p) {
    if (p.by === s) return [];
    out.push({ k: "quiero" }, { k: "noquiero" });
    for (const c of ["envido", "real", "falta"] as EnvidoCall[]) if (canEnvido(m, s, c)) out.push({ k: "call", call: c });
    const t = nextTruco(m, s);
    if (t) out.push({ k: "call", call: t });
    return out;
  }
  if (m.turn !== s) return [];
  for (const c of inHand(m, s)) out.push({ k: "play", c });
  for (const c of ["envido", "real", "falta"] as EnvidoCall[]) if (canEnvido(m, s, c)) out.push({ k: "call", call: c });
  const t = nextTruco(m, s);
  if (t) out.push({ k: "call", call: t });
  out.push({ k: "fold" });
  return out;
}

const same = (a: Move, b: Move) =>
  a.k === b.k && (a.k !== "play" || a.c === (b as { c: Card }).c) && (a.k !== "call" || a.call === (b as { call: Call }).call);

/** Who won the hand on tricks so far, or null if it isn't decided yet. */
export function handWinner(m: Pick<Match, "tricks" | "dealer">): number | null {
  const t = m.tricks;
  const mano = other(m.dealer);
  const wins = [0, 1].map((s) => t.filter((w) => w === s).length);
  if (wins[0] >= 2) return 0;
  if (wins[1] >= 2) return 1;
  if (t.length >= 2) {
    // a tie after a win: the first winner takes it; a win after a tie: that winner takes it
    if (t[0] === null && t[1] !== null) return t[1];
    if (t[0] !== null && t[1] === null) return t[0];
  }
  if (t.length === 3) {
    if (t[2] !== null) return t[2];
    // 1-1 and a tie: the first trick's winner; all ties: the mano
    return t[0] ?? mano;
  }
  return null;
}

function addPts(m: Match, s: number, pts: number) {
  m.handPts[s] += pts;
}

function settleIfGoal(m: Match): boolean {
  // points count the moment they're won: reaching the goal ends the match at once
  for (const s of [0, 1]) {
    if (m.score[s] + m.handPts[s] >= m.target) {
      finishHand(m, s, "goal");
      return true;
    }
  }
  return false;
}

function finishHand(m: Match, w: number, reason: HandEnd["reason"]) {
  m.score = [Math.min(m.target, m.score[0] + m.handPts[0]), Math.min(m.target, m.score[1] + m.handPts[1])];
  m.end = { pts: [...m.handPts] as [number, number], w, env: m.envShown, reason };
  m.pending = null;
  const top = m.score[0] >= m.target ? 0 : m.score[1] >= m.target ? 1 : null;
  if (top !== null) {
    m.winner = top;
    m.phase = "over";
  } else m.phase = "between";
  m.log.push({ k: "hand", w, pts: m.handPts[w] });
}

function playEnvido(m: Match) {
  const a = envidoOf(m.hands[0]);
  const b = envidoOf(m.hands[1]);
  const mano = manoOf(m);
  const w = a > b ? 0 : b > a ? 1 : mano;
  const pts = envAccepted(m);
  m.envShown = [a, b];
  addPts(m, w, pts);
  m.envDone = true;
  m.log.push({ k: "envido", pts: [a, b], w, won: pts });
}

/** Apply a move; null if it isn't allowed. */
export function apply(m0: Match, s: number, mv: Move, rand: () => number = Math.random): Match | null {
  if (!legalMoves(m0, s).some((x) => same(x, mv))) return null;
  if (mv.k === "next") return nextHand(m0, rand);
  const m: Match = structuredClone(m0);
  const p = m.pending;
  if (mv.k === "call") {
    m.log.push({ k: "call", s, call: mv.call });
    if (isEnvido(mv.call)) {
      // envido goes first: a Truco waiting for its answer is held until the Envido is settled
      let held = p?.held ?? null;
      if (p && !isEnvido(p.call)) {
        held = { call: p.call as TrucoCall, by: p.by };
        const i = TRUCO_ORDER.indexOf(p.call as TrucoCall);
        m.trucoLast = i > 0 ? TRUCO_ORDER[i - 1] : null;
        m.trucoBy = m.trucoLast ? other(p.by) : null;
      }
      m.envChain.push(mv.call);
      m.pending = { call: mv.call, by: s, held };
    } else {
      m.trucoLast = mv.call;
      m.trucoBy = s;
      m.pending = { call: mv.call, by: s };
    }
    return m;
  }
  if (mv.k === "quiero" || mv.k === "noquiero") {
    if (!p) return null;
    const caller = p.by;
    if (isEnvido(p.call)) {
      if (mv.k === "quiero") {
        m.log.push({ k: "quiero", s, what: "envido" });
        playEnvido(m);
      } else {
        const pts = envRefused(m);
        addPts(m, caller, pts);
        m.envDone = true;
        m.log.push({ k: "noquiero", s, what: "envido", pts });
      }
      m.envDone = true;
      // a Truco held behind the Envido now needs its answer
      const held = p.held;
      if (held) {
        m.trucoLast = held.call;
        m.trucoBy = held.by;
        m.pending = { call: held.call, by: held.by };
      } else m.pending = null;
      if (settleIfGoal(m)) return m;
      return m;
    }
    // Truco answer
    const call = p.call as TrucoCall;
    if (mv.k === "quiero") {
      m.truco = trucoPts(call);
      m.pending = null;
      m.log.push({ k: "quiero", s, what: "truco" });
      return m;
    }
    const pts = trucoPts(call) - 1;
    addPts(m, caller, pts);
    m.log.push({ k: "noquiero", s, what: "truco", pts });
    m.pending = null;
    if (!settleIfGoal(m)) finishHand(m, caller, "noquiero");
    return m;
  }
  if (mv.k === "fold") {
    const o = other(s);
    let pts = m.truco;
    // folding in the first trick before any Envido: the other side also gets the Envido that wasn't played
    if (trickNo(m) === 0 && !m.envDone && m.envChain.length === 0 && m.played[s].length === 0) pts += 1;
    addPts(m, o, pts);
    m.log.push({ k: "fold", s, pts });
    if (!settleIfGoal(m)) finishHand(m, o, "fold");
    return m;
  }
  // play a card
  const t = trickNo(m);
  m.played[s].push(mv.c);
  m.log.push({ k: "play", s, c: mv.c });
  const a = m.played[0][t];
  const b = m.played[1][t];
  if (a === undefined || b === undefined) {
    m.turn = other(s);
    return m;
  }
  // the trick is complete; once a card has been played on a later trick, the Envido is gone
  if (t === 0) m.envDone = true;
  const w = power(a) > power(b) ? 0 : power(b) > power(a) ? 1 : null;
  m.tricks.push(w);
  m.log.push({ k: "trick", w });
  const hw = handWinner(m);
  if (hw !== null) {
    addPts(m, hw, m.truco);
    if (!settleIfGoal(m)) finishHand(m, hw, "tricks");
    return m;
  }
  // the winner leads the next trick; after a tie, the mano does
  const lead = w ?? manoOf(m);
  m.leader = lead;
  m.turn = lead;
  return m;
}

/** Whose answer or move the game is waiting for (null between hands and at the end). */
export function actor(m: Match): number | null {
  if (m.phase !== "play") return null;
  if (m.pending) return other(m.pending.by);
  return m.turn;
}

/* ---------------- Hops ---------------- */

/** Rough chance of winning the tricks with these cards, 0..1 (by the cards left and what's on the table). */
export function trickStrength(m: Match, s: number): number {
  const mine = inHand(m, s).map(power).sort((x, y) => y - x);
  const wins = m.tricks.filter((w) => w === s).length;
  const losses = m.tricks.filter((w) => w === other(s)).length;
  const avg = mine.length ? mine.reduce((a, x) => a + x, 0) / mine.length : 0;
  const top = mine[0] ?? 0;
  let p = (top / 14) * 0.55 + (avg / 14) * 0.45;
  p += wins * 0.25 - losses * 0.3;
  // the card waiting on the table
  const theirs = onTrick(m, other(s));
  if (theirs !== null && onTrick(m, s) === null) p += top > power(theirs) ? 0.15 : -0.2;
  return Math.max(0, Math.min(1, p));
}

const pick = <T,>(a: T[], rand: () => number) => a[Math.floor(rand() * a.length)];

/** Hops' move. Easy plays plainly; Medium and Hard call and answer by strength, Hard also bluffs a little. */
export function botMove(m: Match, s: number, level: Level = "medium", rand: () => number = Math.random): Move {
  const legal = legalMoves(m, s);
  if (!legal.length) return { k: "next" };
  if (legal.some((x) => x.k === "next")) return { k: "next" };
  const has = (k: Move["k"], call?: Call) => legal.find((x) => x.k === k && (call === undefined || (x.k === "call" && x.call === call)));
  const env = envidoOf(m.hands[s]);
  const tr = trickStrength(m, s);
  const bluff = level === "hard" ? 0.12 : level === "medium" ? 0.06 : 0;
  const p = m.pending;
  if (p) {
    if (isEnvido(p.call)) {
      const need = p.call === "falta" ? 30 : m.envChain.length > 1 ? 28 : 26;
      if (level !== "easy" && env >= 31 && has("call", "real") && rand() < 0.5) return has("call", "real")!;
      return env >= need - (level === "easy" ? 3 : 0) || rand() < bluff ? { k: "quiero" } : { k: "noquiero" };
    }
    // a Truco: envido goes first with a good envido
    if (level !== "easy" && env >= 28 && has("call", "envido")) return has("call", "envido")!;
    const raise = nextTruco(m, s);
    if (raise && level !== "easy" && (tr > 0.8 || rand() < bluff)) return { k: "call", call: raise };
    return tr > (level === "easy" ? 0.35 : 0.45) || rand() < bluff ? { k: "quiero" } : { k: "noquiero" };
  }
  // my turn
  if (level !== "easy" && has("call", "envido") && (env >= 27 || rand() < bluff)) return has("call", env >= 31 ? "real" : "envido")!;
  const t = nextTruco(m, s);
  if (t && level !== "easy" && (tr > 0.72 || rand() < bluff)) return { k: "call", call: t };
  if (t && level === "easy" && tr > 0.85 && rand() < 0.5) return { k: "call", call: t };
  const cards = inHand(m, s);
  if (!cards.length) return { k: "fold" };
  return { k: "play", c: chooseCard(m, s, level, rand) };
}

/** Which card to play: win the trick as cheaply as possible, or throw the weakest. */
export function chooseCard(m: Match, s: number, level: Level, rand: () => number): Card {
  const cards = inHand(m, s).slice().sort((a, b) => power(a) - power(b));
  const theirs = onTrick(m, other(s));
  if (level === "easy") return pick(cards, rand);
  if (theirs !== null) {
    const beat = cards.find((c) => power(c) > power(theirs));
    if (beat !== undefined) return beat;
    const tie = cards.find((c) => power(c) === power(theirs));
    // a tie on the first trick is fine when the rest is strong
    if (tie !== undefined && trickNo(m) === 0 && power(cards[cards.length - 1]) >= 10) return tie;
    return cards[0];
  }
  // leading: the first trick with a middle card, later tricks the strongest when it's decisive
  if (trickNo(m) === 0) return cards.length >= 2 ? cards[1] : cards[0];
  const won = m.tricks.filter((w) => w === s).length;
  return won ? cards[0] : cards[cards.length - 1];
}

/* ---------------- Teach me ---------------- */

export type LessonKind = "envidoCall" | "envidoAccept" | "envidoRefuse" | "trucoCall" | "trucoAccept" | "trucoRefuse" | "cheapWin" | "throwLow" | "leadMiddle" | "leadTop";
export type Lesson = { kind: LessonKind; move: Move; env: number; card: Card | null };

/** Hops' advice for the player's move now, with the reason. */
export function teach(m: Match, s: number): Lesson | null {
  const legal = legalMoves(m, s);
  if (!legal.length || legal[0].k === "next") return null;
  const mv = botMove(m, s, "hard", () => 0.99);
  const env = envidoOf(m.hands[s]);
  const p = m.pending;
  let kind: LessonKind;
  if (mv.k === "call") kind = isEnvido(mv.call) ? "envidoCall" : "trucoCall";
  else if (mv.k === "quiero") kind = p && isEnvido(p.call) ? "envidoAccept" : "trucoAccept";
  else if (mv.k === "noquiero") kind = p && isEnvido(p.call) ? "envidoRefuse" : "trucoRefuse";
  else if (mv.k === "play") {
    const theirs = onTrick(m, other(s));
    if (theirs !== null) kind = power(mv.c) > power(theirs) ? "cheapWin" : "throwLow";
    else kind = trickNo(m) === 0 ? "leadMiddle" : "leadTop";
  } else return null;
  return { kind, move: mv, env, card: mv.k === "play" ? mv.c : null };
}

export const sortHand = (h: Card[]) => h.slice().sort((a, b) => power(b) - power(a));
