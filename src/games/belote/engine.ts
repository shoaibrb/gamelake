/**
 * Belote (Belote classique): four players in two partnerships (seats across from each other), a 32-card
 * deck (7 to Ace), 8 tricks a deal. Pure rules + bots, shared by the browser and the online table
 * plug-in (tables/src/plugins/belote.ts), so both play by exactly the same rules.
 *
 * Seats: 0 South (you), 1 East, 2 North (your partner), 3 West. Play goes round the table to the
 * right, as in France: 0 → 1 → 2 → 3. Team 0 = seats 0 and 2, team 1 = seats 1 and 3.
 *
 * The rules (as played in French cafés, clubs and online rooms):
 *  - Deal 3 then 2 cards each and turn the next card up. The player right of the dealer speaks first.
 *    First round: "take" the turned card's suit as trump, or pass. Second round, if all passed: name
 *    any other suit, or pass. If all pass twice, the cards are thrown in and the next player deals.
 *  - The taker gets the turned card and 2 more, everyone else 3 more: 8 cards each.
 *  - Trumps rank J 9 A 10 K Q 8 7 (20, 14, 11, 10, 4, 3, 0, 0 points); other suits A 10 K Q J 9 8 7
 *    (11, 10, 4, 3, 2, 0, 0, 0). The last trick is worth 10 more ("dix de der"): 162 in all.
 *  - Follow suit. When trump is led you must play a higher trump than the best one on the table if
 *    you can. Out of the suit led, you must trump, unless your partner is winning the trick (then
 *    anything goes); if an opponent has trumped you must over-trump if you can, and otherwise still
 *    play a trump (under-trump). With no trumps, play anything.
 *  - Belote-rebelote: King and Queen of trump in one hand, +20, called as they are played.
 *  - The takers must score more than the defenders (belote and annonces included) or they are
 *    "dedans": the defenders score 162 and every annonce. A tie is a "litige": the defenders score
 *    theirs, and the takers' points go to whoever wins the next deal. All 8 tricks: capot, 252.
 *  - Annonces (optional, off by default): tierce 20, cinquante 50, cent 100, four Jacks 200, four
 *    Nines 150, four Aces, Tens, Kings or Queens 100. Called with your first card; after the first
 *    trick only the team with the best annonce scores (and shows) theirs.
 *  - First team to the target (1000, or 500 / 1500) at the end of a deal wins; a tie plays on.
 */
import { mulberry32, rankOf, shuffle, suitOf, type Card } from "../cards/cards";

export type { Card };
export type Level = "easy" | "medium" | "hard";
export type Rules = { target: number; annonces: boolean };
export type AnnKind = "tierce" | "cinquante" | "cent" | "carre";
export type Annonce = { k: AnnKind; pts: number; cards: Card[]; suit: number | null; /** height: sequence top or carré rank, by ORD_SEQ */ h: number };
export type Ev =
  | { t: "bid"; s: number; suit: number | null }
  | { t: "play"; s: number; c: Card; bel?: 1 | 2; ann?: AnnKind[] }
  | { t: "show"; s: number; anns: Annonce[] };
export type Play = { s: number; c: Card };

export const team = (seat: number) => seat % 2;
export const partnerOf = (seat: number) => (seat + 2) % 4;

/* ------------------------------------------------------------------ */
/* Cards                                                               */
/* ------------------------------------------------------------------ */

/** rankOf values in the deck: A=1, 7…K = 7…13. */
const RANKS32 = [1, 7, 8, 9, 10, 11, 12, 13];
export const DECK: Card[] = [0, 1, 2, 3].flatMap((s) => RANKS32.map((r) => s * 13 + r - 1));
// strength and points, indexed by rankOf
const STR_PLAIN: Record<number, number> = { 7: 0, 8: 1, 9: 2, 11: 3, 12: 4, 13: 5, 10: 6, 1: 7 };
const STR_TRUMP: Record<number, number> = { 7: 0, 8: 1, 12: 2, 13: 3, 10: 4, 1: 5, 9: 6, 11: 7 };
const PTS_PLAIN: Record<number, number> = { 1: 11, 10: 10, 13: 4, 12: 3, 11: 2, 9: 0, 8: 0, 7: 0 };
const PTS_TRUMP: Record<number, number> = { 11: 20, 9: 14, 1: 11, 10: 10, 13: 4, 12: 3, 8: 0, 7: 0 };
/** Order for sequences (annonces): 7 8 9 10 J Q K A. */
const ORD_SEQ: Record<number, number> = { 7: 0, 8: 1, 9: 2, 10: 3, 11: 4, 12: 5, 13: 6, 1: 7 };
const SEQ_RANK = [7, 8, 9, 10, 11, 12, 13, 1];

/** Strength of a card within its suit (0 low … 7 high). */
export const str = (c: Card, trump: number | null) => (suitOf(c) === trump ? STR_TRUMP : STR_PLAIN)[rankOf(c)];
/** Card points. */
export const points = (c: Card, trump: number | null) => (suitOf(c) === trump ? PTS_TRUMP : PTS_PLAIN)[rankOf(c)];
export const cardOf = (suit: number, rank: number) => suit * 13 + rank - 1;
/** Cards of a suit from strongest to weakest. */
export const suitCards = (suit: number, trump: number | null) =>
  RANKS32.map((r) => cardOf(suit, r)).sort((a, b) => str(b, trump) - str(a, trump));

/** Suit order in a hand: trumps first, then the others with colours alternating. */
const SUIT_ORDER = [0, 1, 3, 2];
export function sortHand(h: Card[], trump: number | null = null): Card[] {
  const order = trump === null ? SUIT_ORDER : [trump, ...SUIT_ORDER.filter((x) => x !== trump)];
  if (trump !== null) {
    // keep the colours alternating after the trump suit where we can
    const rest = order.slice(1);
    const red = (x: number) => x === 1 || x === 2;
    const a = rest.filter((x) => red(x) !== red(trump));
    const b = rest.filter((x) => red(x) === red(trump));
    const alt: number[] = [];
    while (a.length || b.length) {
      if (a.length) alt.push(a.shift()!);
      if (b.length) alt.push(b.shift()!);
    }
    order.splice(1, 3, ...alt);
  }
  return h.slice().sort((x, y) => order.indexOf(suitOf(x)) - order.indexOf(suitOf(y)) || str(y, trump) - str(x, trump));
}

/* ------------------------------------------------------------------ */
/* The match                                                           */
/* ------------------------------------------------------------------ */

export type HandResult = {
  taker: number;
  trump: number;
  /** Card points per team, dix de der included (252 / 0 for a capot). */
  card: [number, number];
  belote: [number, number];
  ann: [number, number];
  tricks: [number, number];
  /** Takers made it (more than the defenders). */
  made: boolean;
  dedans: boolean;
  /** Tie: the takers' points wait for the next deal. */
  litige: boolean;
  /** Team that took every trick, or null. */
  capot: 0 | 1 | null;
  /** Points carried in from an earlier litige and who got them. */
  litigeIn: { team: 0 | 1; pts: number } | null;
  /** Scored this deal, all in. */
  pts: [number, number];
  score: [number, number];
};

export type Match = {
  rules: Rules;
  score: [number, number];
  dealer: number;
  handNo: number;
  hands: Card[][];
  /** The first five cards each seat got (shown during the bidding). */
  five: Card[][];
  /** Cards still to be dealt after the bidding. */
  stock: Card[];
  turned: Card;
  log: Ev[];
  phase: "bid" | "play" | "between" | "over";
  /** Bidding round 1 (the turned suit) or 2 (another suit). */
  round: 1 | 2;
  passes: number;
  taker: number | null;
  trump: number | null;
  turn: number;
  trick: Play[];
  tricks: [number, number];
  /** Card points per team taken so far this deal. */
  cardPts: [number, number];
  /** Seat holding King + Queen of trump, and how much of it was called (1 belote, 2 rebelote). */
  beloteSeat: number | null;
  beloteSaid: number;
  /** Each seat's annonces (secret until shown; only with rules.annonces). */
  anns: Annonce[][];
  /** Team whose annonces count, once the first trick is over (null: none). */
  annTeam: 0 | 1 | null;
  /** Takers' points from a tied deal, waiting for the next deal's winners. */
  litige: number;
  /** The deal before this one was thrown in (everyone passed twice). */
  passedOut: boolean;
  last: HandResult | null;
  history: HandResult[];
  winner: 0 | 1 | null;
};

export function dealCards(rand: () => number, dealer: number) {
  const d = shuffle(DECK, rand);
  const five: Card[][] = [[], [], [], []];
  // 3 cards each, then 2 each, starting right of the dealer
  let i = 0;
  for (const n of [3, 2])
    for (let k = 1; k <= 4; k++) {
      const seat = (dealer + k) % 4;
      for (let j = 0; j < n; j++) five[seat].push(d[i++]);
    }
  return { five: five.map((h) => sortHand(h)), turned: d[20], stock: d.slice(21) };
}

type Base = Pick<Match, "rules" | "score" | "handNo" | "litige" | "passedOut" | "last" | "history" | "winner">;

function freshDeal(m: Base, dealer: number, rand: () => number): Match {
  const { five, turned, stock } = dealCards(rand, dealer);
  return {
    rules: m.rules,
    score: m.score,
    handNo: m.handNo,
    litige: m.litige,
    passedOut: m.passedOut,
    last: m.last,
    history: m.history,
    winner: m.winner,
    dealer,
    hands: five.map((h) => h.slice()),
    five,
    turned,
    stock,
    log: [],
    phase: "bid",
    round: 1,
    passes: 0,
    taker: null,
    trump: null,
    turn: (dealer + 1) % 4,
    trick: [],
    tricks: [0, 0],
    cardPts: [0, 0],
    beloteSeat: null,
    beloteSaid: 0,
    anns: [[], [], [], []],
    annTeam: null,
  };
}

export function newMatch(rules: Rules, rand: () => number, dealer = 3): Match {
  return freshDeal({ rules, score: [0, 0], handNo: 1, litige: 0, passedOut: false, last: null, history: [], winner: null }, dealer, rand);
}

/** The next deal: the deal passes to the right. */
export function nextHand(m: Match, rand: () => number): Match {
  if (m.phase !== "between") return m;
  return { ...freshDeal(m, (m.dealer + 1) % 4, rand), handNo: m.handNo + 1, passedOut: false };
}

/* ------------------------------------------------------------------ */
/* Annonces                                                            */
/* ------------------------------------------------------------------ */

const CARRE_PTS: Record<number, number> = { 11: 200, 9: 150, 1: 100, 10: 100, 13: 100, 12: 100 };

/** Every annonce in an 8-card hand: runs of 3+ in a suit, and four of a kind (J, 9, A, 10, K, Q). */
export function findAnnonces(hand: Card[]): Annonce[] {
  const out: Annonce[] = [];
  for (let s = 0; s < 4; s++) {
    let run: Card[] = [];
    const flush = () => {
      if (run.length >= 3) {
        const k: AnnKind = run.length === 3 ? "tierce" : run.length === 4 ? "cinquante" : "cent";
        out.push({ k, pts: k === "tierce" ? 20 : k === "cinquante" ? 50 : 100, cards: run.slice(), suit: s, h: ORD_SEQ[rankOf(run[run.length - 1])] });
      }
      run = [];
    };
    for (const r of SEQ_RANK) {
      const c = cardOf(s, r);
      if (hand.includes(c)) run.push(c);
      else flush();
    }
    flush();
  }
  for (const r of [11, 9, 1, 10, 13, 12]) {
    const cs = [0, 1, 2, 3].map((s) => cardOf(s, r));
    if (cs.every((c) => hand.includes(c))) out.push({ k: "carre", pts: CARRE_PTS[r], cards: cs, suit: null, h: ORD_SEQ[r] });
  }
  return out;
}

/** Compare two annonces: > 0 when a beats b. Value, then a carré over a run, then height, length, trump. */
export function cmpAnnonce(a: Annonce, b: Annonce, trump: number): number {
  if (a.pts !== b.pts) return a.pts - b.pts;
  const ca = a.k === "carre" ? 1 : 0;
  const cb = b.k === "carre" ? 1 : 0;
  if (ca !== cb) return ca - cb;
  if (a.k === "carre") return STR_PLAIN[SEQ_RANK[a.h]] - STR_PLAIN[SEQ_RANK[b.h]];
  if (a.cards.length !== b.cards.length) return a.cards.length - b.cards.length;
  if (a.h !== b.h) return a.h - b.h;
  return (a.suit === trump ? 1 : 0) - (b.suit === trump ? 1 : 0);
}

const bestOf = (l: Annonce[], trump: number) => l.reduce<Annonce | null>((a, x) => (!a || cmpAnnonce(x, a, trump) > 0 ? x : a), null);

/** Which team's annonces count: the best annonce wins; a dead tie (not trump either) counts for nobody. */
export function annWinner(anns: Annonce[][], trump: number): 0 | 1 | null {
  const b = [0, 1].map((t) => bestOf([...anns[t], ...anns[t + 2]], trump));
  if (!b[0] && !b[1]) return null;
  if (!b[1]) return 0;
  if (!b[0]) return 1;
  const d = cmpAnnonce(b[0], b[1], trump);
  return d > 0 ? 0 : d < 0 ? 1 : null;
}

/* ------------------------------------------------------------------ */
/* Bidding                                                             */
/* ------------------------------------------------------------------ */

/** May `seat` make this bid now? `suit` null = pass. */
export function canBid(m: Match, seat: number, suit: number | null) {
  if (m.phase !== "bid" || m.turn !== seat) return false;
  if (suit === null) return true;
  if (!Number.isInteger(suit) || suit < 0 || suit > 3) return false;
  return m.round === 1 ? suit === suitOf(m.turned) : suit !== suitOf(m.turned);
}

export function bid(m: Match, seat: number, suit: number | null, rand: () => number = Math.random): Match | null {
  if (!canBid(m, seat, suit)) return null;
  const log: Ev[] = [...m.log, { t: "bid", s: seat, suit }];
  if (suit === null) {
    const passes = m.passes + 1;
    if (passes < 4) return { ...m, log, passes, turn: (seat + 1) % 4 };
    if (m.round === 1) return { ...m, log, passes: 0, round: 2, turn: (m.dealer + 1) % 4 };
    // everyone passed twice: throw the cards in, the next player deals
    return { ...freshDeal(m, (m.dealer + 1) % 4, rand), handNo: m.handNo + 1, passedOut: true };
  }
  // the taker gets the turned card and 2 more, everyone else 3 more, starting right of the dealer
  const hands = m.hands.map((h) => h.slice());
  const stock = m.stock.slice();
  hands[seat].push(m.turned);
  for (let k = 1; k <= 4; k++) {
    const s = (m.dealer + k) % 4;
    for (let j = 0; j < (s === seat ? 2 : 3); j++) hands[s].push(stock.shift()!);
  }
  const sorted = hands.map((h) => sortHand(h, suit));
  const K = cardOf(suit, 13);
  const Q = cardOf(suit, 12);
  const beloteSeat = sorted.findIndex((h) => h.includes(K) && h.includes(Q));
  return {
    ...m,
    log,
    hands: sorted,
    stock,
    taker: seat,
    trump: suit,
    phase: "play",
    turn: (m.dealer + 1) % 4,
    passes: 0,
    beloteSeat: beloteSeat >= 0 ? beloteSeat : null,
    anns: m.rules.annonces ? sorted.map((h) => findAnnonces(h)) : [[], [], [], []],
    passedOut: false,
  };
}

/* ------------------------------------------------------------------ */
/* Playing                                                             */
/* ------------------------------------------------------------------ */

/** Does card a beat card b, with `led` the suit led? */
export function beats(a: Card, b: Card, led: number, trump: number) {
  const sa = suitOf(a);
  const sb = suitOf(b);
  if (sa === sb) return str(a, trump) > str(b, trump);
  if (sa === trump) return true;
  if (sb === trump) return false;
  return sa === led;
}

/** Index in the trick of the card winning it so far. */
export function winningIndex(trick: Play[], trump: number) {
  if (!trick.length) return -1;
  const led = suitOf(trick[0].c);
  let w = 0;
  for (let i = 1; i < trick.length; i++) if (beats(trick[i].c, trick[w].c, led, trump)) w = i;
  return w;
}

/** Cards `hand` (held by `seat`) may play on `trick`. */
export function legalCards(hand: Card[], trick: Play[], trump: number, seat: number): Card[] {
  if (!trick.length) return hand.slice();
  const led = suitOf(trick[0].c);
  const follow = hand.filter((c) => suitOf(c) === led);
  const best = trick[winningIndex(trick, trump)];
  const trumps = hand.filter((c) => suitOf(c) === trump);
  // the best trump on the table, if any
  const topTrump = trick.reduce<Card | null>((a, p) => (suitOf(p.c) === trump && (a === null || str(p.c, trump) > str(a, trump)) ? p.c : a), null);
  if (led === trump) {
    if (!follow.length) return hand.slice();
    const higher = follow.filter((c) => str(c, trump) > str(topTrump!, trump));
    return higher.length ? higher : follow;
  }
  if (follow.length) return follow;
  // out of the suit led
  if (best.s === partnerOf(seat)) return hand.slice();
  if (!trumps.length) return hand.slice();
  if (topTrump !== null) {
    const over = trumps.filter((c) => str(c, trump) > str(topTrump, trump));
    return over.length ? over : trumps;
  }
  return trumps;
}

export const legal = (m: Pick<Match, "hands" | "trick" | "trump">, seat: number) => legalCards(m.hands[seat], m.trick, m.trump ?? 0, seat);

/** Why a card can't be played, for a friendly message. */
export type Refusal = "follow" | "trump" | "over" | "climb" | "under";
export function refusal(hand: Card[], trick: Play[], trump: number, seat: number, c: Card): Refusal | null {
  const ok = legalCards(hand, trick, trump, seat);
  if (ok.includes(c) || !trick.length) return null;
  const led = suitOf(trick[0].c);
  if (led === trump) return suitOf(c) === trump ? "climb" : "follow";
  if (hand.some((x) => suitOf(x) === led)) return "follow";
  const trumped = trick.some((p) => suitOf(p.c) === trump);
  if (suitOf(c) === trump) return "over";
  return trumped ? (ok.some((x) => beats(x, trick[winningIndex(trick, trump)].c, led, trump)) ? "over" : "under") : "trump";
}

export function play(m: Match, seat: number, c: Card): Match | null {
  if (m.phase !== "play" || m.turn !== seat || m.trump === null || !legal(m, seat).includes(c)) return null;
  const trump = m.trump;
  const hands = m.hands.map((h, i) => (i === seat ? h.filter((x) => x !== c) : h));
  const trick = [...m.trick, { s: seat, c }];
  const ev: Extract<Ev, { t: "play" }> = { t: "play", s: seat, c };
  let beloteSaid = m.beloteSaid;
  if (seat === m.beloteSeat && suitOf(c) === trump && (rankOf(c) === 12 || rankOf(c) === 13)) {
    beloteSaid++;
    ev.bel = beloteSaid as 1 | 2;
  }
  // annonces are called with your first card
  if (m.rules.annonces && m.hands[seat].length === 8 && m.anns[seat].length) ev.ann = m.anns[seat].map((a) => a.k);
  const log: Ev[] = [...m.log, ev];
  if (trick.length < 4) return { ...m, hands, trick, log, beloteSaid, turn: (seat + 1) % 4 };
  const w = trick[winningIndex(trick, trump)].s;
  const tricks = m.tricks.slice() as [number, number];
  tricks[team(w)]++;
  const cardPts = m.cardPts.slice() as [number, number];
  cardPts[team(w)] += trick.reduce((a, p) => a + points(p.c, trump), 0);
  const lastTrick = !hands[0].length;
  if (lastTrick) cardPts[team(w)] += 10;
  let annTeam = m.annTeam;
  if (m.rules.annonces && hands[0].length === 7) {
    // first trick over: the best annonce decides which team scores (and shows) theirs
    annTeam = annWinner(m.anns, trump);
    if (annTeam !== null) for (const s of [annTeam, annTeam + 2]) if (m.anns[s].length) log.push({ t: "show", s, anns: m.anns[s] });
  }
  const after: Match = { ...m, hands, trick: [], log, beloteSaid, tricks, cardPts, annTeam, turn: w };
  return lastTrick ? settle(after) : after;
}

/** Points for a finished deal (or a deal played out in a bot's head), before any litige carried in. */
export function scoreDeal(o: {
  taker: number;
  cardPts: [number, number];
  tricks: [number, number];
  belote: [number, number];
  ann: [number, number];
}): Omit<HandResult, "litigeIn" | "score" | "trump" | "taker"> & { litigePts: number } {
  const A = team(o.taker);
  const D = 1 - A;
  const capot: 0 | 1 | null = o.tricks[0] === 8 ? 0 : o.tricks[1] === 8 ? 1 : null;
  const card = o.cardPts.slice() as [number, number];
  if (capot !== null) {
    card[capot] = 252;
    card[1 - capot] = 0;
  }
  const total = [0, 1].map((t) => card[t] + o.belote[t] + o.ann[t]);
  const pts: [number, number] = [0, 0];
  let made = false;
  let dedans = false;
  let litige = false;
  let litigePts = 0;
  if (capot === A || (capot === null && total[A] > total[D])) {
    made = true;
    pts[A] = total[A];
    pts[D] = total[D];
  } else if (capot === null && total[A] === total[D]) {
    litige = true;
    pts[D] = total[D];
    pts[A] = o.belote[A];
    litigePts = card[A] + o.ann[A];
  } else {
    dedans = true;
    pts[D] = (capot === D ? 252 : 162) + o.ann[0] + o.ann[1] + o.belote[D];
    pts[A] = o.belote[A];
  }
  return { card, belote: o.belote, ann: o.ann, tricks: o.tricks, made, dedans, litige, capot, pts, litigePts };
}

/** The deal is over: score it and see if the match is decided. */
function settle(m: Match): Match {
  const trump = m.trump!;
  const taker = m.taker!;
  const belote: [number, number] = [0, 0];
  if (m.beloteSeat !== null && m.beloteSaid >= 2) belote[team(m.beloteSeat)] = 20;
  const ann: [number, number] = [0, 0];
  if (m.annTeam !== null) ann[m.annTeam] = [m.annTeam, m.annTeam + 2].reduce((a, s) => a + m.anns[s].reduce((b, x) => b + x.pts, 0), 0);
  const r = scoreDeal({ taker, cardPts: m.cardPts, tricks: m.tricks, belote, ann });
  const pts = r.pts.slice() as [number, number];
  let litigeIn: HandResult["litigeIn"] = null;
  let litige = m.litige;
  if (m.litige && !r.litige) {
    const to = (r.made ? team(taker) : 1 - team(taker)) as 0 | 1;
    pts[to] += m.litige;
    litigeIn = { team: to, pts: m.litige };
    litige = 0;
  }
  litige += r.litigePts;
  const score: [number, number] = [m.score[0] + pts[0], m.score[1] + pts[1]];
  const res: HandResult = {
    taker,
    trump,
    card: r.card,
    belote: r.belote,
    ann: r.ann,
    tricks: r.tricks,
    made: r.made,
    dedans: r.dedans,
    litige: r.litige,
    capot: r.capot,
    litigeIn,
    pts,
    score,
  };
  let winner: 0 | 1 | null = null;
  if (Math.max(...score) >= m.rules.target && score[0] !== score[1]) winner = score[0] > score[1] ? 0 : 1;
  return { ...m, score, litige, last: res, history: [...m.history, res], phase: winner === null ? "between" : "over", winner };
}

/* ------------------------------------------------------------------ */
/* What a player can know                                              */
/* ------------------------------------------------------------------ */

export type Seen = {
  played: Set<Card>;
  /** voids[seat][suit]: that seat has shown it has none of the suit. */
  voids: boolean[][];
  /** The strongest trump (by str) each seat could still hold; -1 none, 7 no limit. */
  cap: number[];
  /** Cards known to be in a seat's hand (the turned card, the other half of a belote, shown annonces). */
  known: Map<Card, number>;
  /** Suits each seat threw away on a trick (not following, not trumping). */
  threw: boolean[][];
};

/** Everything public about the deal so far, from the log. */
export function seen(m: Pick<Match, "log" | "trump" | "taker" | "turned">): Seen {
  const played = new Set<Card>();
  const voids = [0, 1, 2, 3].map(() => [false, false, false, false]);
  const threw = [0, 1, 2, 3].map(() => [false, false, false, false]);
  const cap = [7, 7, 7, 7];
  const known = new Map<Card, number>();
  const trump = m.trump;
  if (trump === null) return { played, voids, cap, known, threw };
  if (m.taker !== null) known.set(m.turned, m.taker);
  let trick: Play[] = [];
  for (const e of m.log) {
    if (e.t === "show") {
      for (const a of e.anns) for (const c of a.cards) if (!played.has(c)) known.set(c, e.s);
      continue;
    }
    if (e.t !== "play") continue;
    if (trick.length) {
      const led = suitOf(trick[0].c);
      const su = suitOf(e.c);
      const top = trick.reduce<Card | null>((a, p) => (suitOf(p.c) === trump && (a === null || str(p.c, trump) > str(a, trump)) ? p.c : a), null);
      const best = trick[winningIndex(trick, trump)];
      if (su !== led) {
        voids[e.s][led] = true;
        if (led === trump) cap[e.s] = -1;
        else if (su !== trump) {
          threw[e.s][su] = true;
          if (best.s !== partnerOf(e.s)) {
            voids[e.s][trump] = true;
            cap[e.s] = -1;
          }
        } else if (top !== null && best.s !== partnerOf(e.s) && str(e.c, trump) < str(top, trump)) cap[e.s] = Math.min(cap[e.s], str(top, trump));
      } else if (led === trump && top !== null && str(e.c, trump) < str(top, trump)) cap[e.s] = Math.min(cap[e.s], str(top, trump));
    }
    // belote: the King (or Queen) called means the other one is in the same hand
    if (e.bel === 1) known.set(cardOf(trump, rankOf(e.c) === 13 ? 12 : 13), e.s);
    played.add(e.c);
    known.delete(e.c);
    trick.push({ s: e.s, c: e.c });
    if (trick.length === 4) trick = [];
  }
  return { played, voids, cap, known, threw };
}

/** Is `c` the strongest card of its suit still out (nobody else can hold a stronger one)? */
export function isMaster(c: Card, hand: Card[], played: Set<Card>, trump: number) {
  for (const x of suitCards(suitOf(c), trump)) {
    if (x === c) return true;
    if (!played.has(x) && !hand.includes(x)) return false;
  }
  return true;
}

/* ------------------------------------------------------------------ */
/* Bidding bots                                                        */
/* ------------------------------------------------------------------ */

export type BidWhy =
  | { kind: "take"; suit: number; cards: Card[] }
  | { kind: "pass"; suit: number | null; why: "weak" | "noJack" | "short" };

/** How good `hand` (5 cards + the turned card) is with `suit` as trump: about 5.5 and up is a take. */
export function strength(hand: Card[], suit: number): number {
  const tr = hand.filter((c) => suitOf(c) === suit);
  const has = (r: number) => tr.some((c) => rankOf(c) === r);
  let v = 0;
  if (has(11)) v += 3;
  if (has(9)) v += has(11) || tr.length >= 3 ? 2.2 : 1.4;
  if (has(1)) v += 1.4;
  if (has(10)) v += 1;
  for (const c of tr) if (![11, 9, 1, 10].includes(rankOf(c))) v += 0.7;
  if (tr.length >= 3) v += (tr.length - 2) * 0.5;
  if (has(13) && has(12)) v += 0.6;
  for (let s = 0; s < 4; s++) {
    if (s === suit) continue;
    const cs = hand.filter((c) => suitOf(c) === s);
    const a = cs.some((c) => rankOf(c) === 1);
    const ten = cs.some((c) => rankOf(c) === 10);
    if (a) v += 1;
    if (ten && a) v += 0.6;
    else if (ten && cs.length >= 2) v += 0.2;
    // a void or a single card lets the trumps win tricks
    if (!cs.length && tr.length >= 2) v += 0.4;
  }
  return v;
}

const top3 = (hand: Card[], suit: number) =>
  hand
    .filter((c) => suitOf(c) === suit)
    .sort((a, b) => str(b, suit) - str(a, suit))
    .slice(0, 3);

export function botBid(m: Match, seat: number, level: Level, rand: () => number): { suit: number | null; why: BidWhy } {
  const turnedSuit = suitOf(m.turned);
  const hand = [...m.hands[seat], m.turned];
  const options = m.round === 1 ? [turnedSuit] : [0, 1, 2, 3].filter((s) => s !== turnedSuit);
  let best: { suit: number; v: number } | null = null;
  for (const s of options) {
    let v = strength(hand, s);
    if (level === "easy") v += rand() * 2.4 - 1.2;
    if (level === "hard") v = v * 0.45 + mcBid(m, seat, s) * 0.55;
    if (!best || v > best.v) best = { suit: s, v };
  }
  const line = level === "hard" ? 5.4 : level === "medium" ? 5.6 : 5.3;
  // last to speak in the second round: a little bolder rather than throwing the cards in
  const lastWord = m.round === 2 && m.passes === 3 ? 0.4 : 0;
  // the other team is about to win: take more chances
  const t = team(seat);
  const urgent = m.score[1 - t] >= m.rules.target - 160 && m.score[1 - t] > m.score[t] ? 0.4 : 0;
  if (best && best.v >= line - lastWord - urgent) return { suit: best.suit, why: { kind: "take", suit: best.suit, cards: top3(hand, best.suit) } };
  const s0 = best?.suit ?? null;
  const tr = s0 === null ? [] : hand.filter((c) => suitOf(c) === s0);
  const why = s0 !== null && !tr.some((c) => rankOf(c) === 11) ? "noJack" : tr.length <= 1 ? "short" : "weak";
  return { suit: null, why: { kind: "pass", suit: s0, why } };
}

/**
 * Hard's bid check: play the deal out many times with this suit as trump (the unseen cards dealt at
 * random), and turn the average result into the same scale as `strength`.
 */
export function mcBid(m: Match, seat: number, suit: number, n = 36): number {
  let h = 2166136261;
  for (const c of m.hands[seat]) h = Math.imul(h ^ c, 16777619);
  const rand = mulberry32((h ^ suit * 7919) >>> 0);
  const mine = new Set([...m.hands[seat], m.turned]);
  const unseen = DECK.filter((c) => !mine.has(c));
  const t = team(seat);
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const pool = shuffle(unseen, rand);
    const hands: Card[][] = [[], [], [], []];
    hands[seat] = [...m.hands[seat], m.turned, pool.pop()!, pool.pop()!];
    for (let s = 0; s < 4; s++) if (s !== seat) while (hands[s].length < 8) hands[s].push(pool.pop()!);
    const r = rollout(hands, [], suit, seat, (m.dealer + 1) % 4, [0, 0], [0, 0], null, new Uint8Array(52));
    const res = scoreDeal({ taker: seat, cardPts: r.cardPts, tricks: r.tricks, belote: beloteOf(hands, suit), ann: [0, 0] });
    sum += res.pts[t] - res.pts[1 - t];
  }
  // about +60 average for a good take; map 0 → 5, +60 → 7
  return 5 + sum / n / 30;
}

function beloteOf(hands: Card[][], trump: number): [number, number] {
  const b: [number, number] = [0, 0];
  const K = cardOf(trump, 13);
  const Q = cardOf(trump, 12);
  hands.forEach((h, s) => {
    if (h.includes(K) && h.includes(Q)) b[team(s)] = 20;
  });
  return b;
}

/* ------------------------------------------------------------------ */
/* Playing bots                                                        */
/* ------------------------------------------------------------------ */

export type PlayWhy =
  | "only" // just one card may be played
  | "drawTrumps" // pull the defenders' trumps
  | "leadMaster" // highest card left in its suit: it should win
  | "leadLow" // lead a small card, keep the big ones
  | "leadVoid" // lead a suit your partner can trump
  | "charge" // partner is sure to win: give them points
  | "partnerWins" // partner winning: play low
  | "winCheap" // the smallest card that takes the trick
  | "winHigh" // a strong card nobody after you can beat
  | "trump" // out of the suit: trump it
  | "overTrump" // an opponent trumped: trump higher
  | "underTrump" // must trump but can't beat them: smallest trump
  | "climb" // trump led: you have to go higher
  | "cantWin" // can't win: get rid of your smallest
  | "discard" // out of the suit, no trump needed: throw away junk
  | "belote"; // King or Queen of trump: belote / rebelote

export type BotPlay = { c: Card; why: PlayWhy };

const lowPts = (cs: Card[], trump: number) => cs.reduce((a, b) => (points(b, trump) * 10 + str(b, trump) < points(a, trump) * 10 + str(a, trump) ? b : a));
const lowStr = (cs: Card[], trump: number) => cs.reduce((a, b) => (str(b, trump) < str(a, trump) ? b : a));
const highStr = (cs: Card[], trump: number) => cs.reduce((a, b) => (str(b, trump) > str(a, trump) ? b : a));

/** A card to throw away: low points, from a suit we don't need, keeping trumps and guarded tens. */
function junk(opts: Card[], hand: Card[], trump: number, played: Set<Card>): Card {
  const side = opts.filter((c) => suitOf(c) !== trump);
  const pool = side.length ? side : opts;
  const score = (c: Card) => {
    const s = suitOf(c);
    const len = hand.filter((x) => suitOf(x) === s).length;
    let v = points(c, trump) * 3 + str(c, trump);
    // don't bare a ten that still has the Ace out against it
    if (rankOf(c) !== 10 && hand.some((x) => suitOf(x) === s && rankOf(x) === 10) && !played.has(cardOf(s, 1)) && !hand.includes(cardOf(s, 1)) && len === 2) v += 25;
    // never throw a master card
    if (s !== trump && isMaster(c, hand, played, trump) && points(c, trump) >= 10) v += 30;
    if (s === trump) v += 60;
    return v - (len === 1 ? 2 : 0);
  };
  return pool.reduce((a, b) => (score(b) < score(a) ? b : a));
}

/** Card points of the cards on the table. */
const trickPts = (trick: Play[], trump: number) => trick.reduce((a, p) => a + points(p.c, trump), 0);

/** Could any opponent still to play this trick beat `card` (as far as we can tell)? */
function oppCanBeat(m: Match, seat: number, card: Card, k: Seen, toPlay: number[]): boolean {
  const trump = m.trump!;
  const led = suitOf(m.trick.length ? m.trick[0].c : card);
  const hand = m.hands[seat];
  for (const o of toPlay) {
    if (team(o) === team(seat)) continue;
    const su = suitOf(card);
    if (!k.voids[o][led]) {
      // stronger cards of the same suit still out
      if (su === led && suitCards(su, trump).some((x) => str(x, trump) > str(card, trump) && !k.played.has(x) && !hand.includes(x) && (su !== trump || str(x, trump) <= k.cap[o]))) return true;
    } else if (led !== trump && !k.voids[o][trump] && k.cap[o] >= 0) {
      if (su !== trump) return true;
      if (suitCards(trump, trump).some((x) => str(x, trump) > str(card, trump) && !k.played.has(x) && !hand.includes(x) && str(x, trump) <= k.cap[o])) return true;
    }
  }
  return false;
}

export function botPlay(m: Match, seat: number, level: Level, rand: () => number): BotPlay {
  const opts = legal(m, seat);
  const trump = m.trump!;
  if (opts.length === 1) return { c: opts[0], why: "only" };
  if (level === "easy" && rand() < 0.4) {
    const c = opts[Math.floor(rand() * opts.length)];
    return { c, why: explain(m, seat, c) };
  }
  const hand = m.hands[seat];
  const k = seen(m);
  const partner = partnerOf(seat);
  const taker = m.taker!;
  const attack = team(seat) === team(taker);
  const opps = [(seat + 1) % 4, (seat + 3) % 4];
  const master = (c: Card) => isMaster(c, hand, k.played, trump);
  const myTrumps = hand.filter((c) => suitOf(c) === trump);
  const outTrumps = suitCards(trump, trump).filter((c) => !k.played.has(c) && !hand.includes(c));
  const oppsHaveTrumps = outTrumps.length > 0 && opps.some((o) => !k.voids[o][trump] && k.cap[o] >= 0);
  const pick = (c: Card, why: PlayWhy): BotPlay => {
    // King or Queen of trump with the other one in hand: it's a belote call
    if (seat === m.beloteSeat && suitOf(c) === trump && (rankOf(c) === 12 || rankOf(c) === 13) && (why === "cantWin" || why === "discard" || why === "leadLow")) return { c, why: "belote" };
    return { c, why };
  };

  // ---- leading ----
  if (!m.trick.length) {
    if (attack && myTrumps.length && oppsHaveTrumps) {
      const top = highStr(myTrumps, trump);
      if (master(top)) return pick(top, "drawTrumps");
      // the taker with plenty of trumps leads them even without the top one
      if (seat === taker && myTrumps.length >= 3 && level !== "easy") return pick(lowStr(myTrumps, trump), "drawTrumps");
    }
    // a sure winner in a side suit that nobody can trump
    const safe = (s: number) => !oppsHaveTrumps || opps.every((o) => !k.voids[o][s] || k.voids[o][trump] || k.cap[o] < 0);
    const masters = opts.filter((c) => suitOf(c) !== trump && master(c) && safe(suitOf(c)));
    if (masters.length) return pick(masters.reduce((a, b) => (points(b, trump) > points(a, trump) ? b : a)), "leadMaster");
    // a suit the partner is out of, while they still have trumps (and the opponents are not out of it too)
    if (level !== "easy") {
      const partnerCuts = opts.filter(
        (c) => suitOf(c) !== trump && k.voids[partner][suitOf(c)] && !k.voids[partner][trump] && k.cap[partner] >= 0 && opps.every((o) => !k.voids[o][suitOf(c)]),
      );
      if (partnerCuts.length && (attack || !outTrumps.every((c) => k.known.get(c) === partner))) return pick(lowPts(partnerCuts, trump), "leadVoid");
    }
    // otherwise a small card from a suit where we don't risk a ten, not a trump on defence
    const side = opts.filter((c) => suitOf(c) !== trump);
    const pool = side.length ? side : opts;
    const score = (c: Card) => {
      const s = suitOf(c);
      const cs = hand.filter((x) => suitOf(x) === s);
      let v = cs.length;
      const tenBare = cs.some((x) => rankOf(x) === 10) && !k.played.has(cardOf(s, 1)) && !hand.includes(cardOf(s, 1));
      if (tenBare) v -= 4;
      // the partner threw this suit away: they don't want it
      if (level !== "easy" && k.threw[partner][s]) v -= 2;
      // a suit the partner led earlier is one they like
      if (level !== "easy" && m.log.some((e, i) => e.t === "play" && e.s === partner && suitOf(e.c) === s && isLead(m.log, i))) v += 2;
      return v - points(c, trump) / 4;
    };
    const suit = suitOf(pool.reduce((a, b) => (score(b) > score(a) ? b : a)));
    return pick(lowPts(pool.filter((c) => suitOf(c) === suit), trump), "leadLow");
  }

  // ---- following ----
  const led = suitOf(m.trick[0].c);
  const wi = winningIndex(m.trick, trump);
  const best = m.trick[wi];
  const winners = opts.filter((c) => beats(c, best.c, led, trump));
  const losers = opts.filter((c) => !beats(c, best.c, led, trump));
  const following = opts.every((c) => suitOf(c) === led);
  const last = m.trick.length === 3;
  const toPlay = [1, 2, 3].map((d) => (seat + d) % 4).slice(0, 3 - m.trick.length);
  const potOnTable = trickPts(m.trick, trump);

  if (best.s === partner) {
    const sure = last || !oppCanBeat(m, partner, best.c, k, toPlay);
    if (sure) {
      // give the partner points: a ten or a big card we can spare
      const side = opts.filter((c) => suitOf(c) !== trump || led === trump);
      const pool = side.length ? side : opts;
      const keep = (c: Card) => suitOf(c) !== led && master(c) && points(c, trump) >= 10;
      const cands = pool.filter((c) => !keep(c) && (suitOf(c) !== trump || led !== trump || !master(c)));
      const from = cands.length ? cands : pool;
      const c = led === trump && following ? lowPts(from, trump) : from.reduce((a, b) => (points(b, trump) > points(a, trump) ? b : a));
      return pick(c, points(c, trump) >= 3 && suitOf(c) !== trump ? "charge" : led === trump ? "climb" : "partnerWins");
    }
    return pick(following ? lowPts(opts, trump) : junk(opts, hand, trump, k.played), led === trump && suitOf(opts[0]) === trump && winners.length ? "climb" : "partnerWins");
  }
  if (winners.length) {
    if (led === trump) {
      // trump led: we must go higher; spend the master only if it's worth it
      const mast = winners.filter(master);
      if (!last && mast.length && (potOnTable >= 10 || level === "hard")) return pick(lowStr(mast, trump), "winHigh");
      return pick(lowStr(winners, trump), "climb");
    }
    if (!following) {
      // trumping: the smallest trump that wins (higher if someone after us can over-trump)
      const tr = winners.filter((c) => suitOf(c) === trump);
      if (tr.length) {
        const overAfter = toPlay.some((o) => team(o) !== team(seat) && k.voids[o][led] && !k.voids[o][trump] && k.cap[o] >= 0);
        const c = overAfter && level !== "easy" ? (tr.filter(master).length ? lowStr(tr.filter(master), trump) : highStr(tr, trump)) : lowStr(tr, trump);
        const opTrumped = m.trick.some((p) => suitOf(p.c) === trump);
        // defenders with a poor trick may prefer to keep their trumps if the rules allow
        if (losers.length && potOnTable === 0 && !last && level === "hard" && !attack) return pick(junk(losers, hand, trump, k.played), "discard");
        return pick(c, opTrumped ? "overTrump" : "trump");
      }
      return pick(junk(opts, hand, trump, k.played), "discard");
    }
    // following a plain suit and able to win
    if (last) {
      // take it with the card worth most, keeping a master Ace if the ten also wins
      const byPts = winners.slice().sort((a, b) => points(b, trump) - points(a, trump));
      const ten = byPts.find((c) => rankOf(c) === 10);
      return pick(ten && byPts[0] !== ten && winners.length > 1 ? ten : byPts[0], "winCheap");
    }
    const mast = winners.filter(master);
    if (mast.length) {
      const c = mast.reduce((a, b) => (points(b, trump) > points(a, trump) ? b : a));
      if (!oppCanBeat(m, seat, c, k, toPlay)) return pick(c, "winHigh");
    }
    return pick(lowPts(losers.length ? losers : winners, trump), losers.length ? "cantWin" : "winCheap");
  }
  if (suitOf(opts[0]) === trump && opts.every((c) => suitOf(c) === trump) && led !== trump) return pick(lowStr(opts, trump), "underTrump");
  if (following) return pick(lowPts(opts, trump), "cantWin");
  return pick(junk(opts, hand, trump, k.played), "discard");
}

/** Was log[i] the first card of a trick? */
function isLead(log: Ev[], i: number) {
  let n = 0;
  for (let j = 0; j < i; j++) if (log[j].t === "play") n++;
  return n % 4 === 0;
}

/** Seeded randomness for one decision, so a deal always plays out the same way. */
export function decisionRand(seed: number, m: Match, seat: number) {
  return mulberry32((seed ^ Math.imul(m.handNo * 977 + m.log.length * 131 + seat * 17 + 1, 2654435761)) >>> 0);
}

/* ------------------------------------------------------------------ */
/* Hard: deal the unseen cards out and play to the end                 */
/* ------------------------------------------------------------------ */

/**
 * Play the deal out fast from here, with a quick sensible policy in every seat (mutable arrays).
 * `first` is the card `seat` puts down first. Returns the tricks and card points per team.
 */
function rollout(
  hands0: Card[][],
  trick0: Play[],
  trump: number,
  taker: number,
  seat: number,
  tricks0: [number, number],
  pts0: [number, number],
  first: Card | null,
  out0: Uint8Array,
): { tricks: [number, number]; cardPts: [number, number] } {
  const hands = hands0.map((h) => h.slice());
  const tricks = tricks0.slice() as [number, number];
  const cardPts = pts0.slice() as [number, number];
  const out = out0.slice();
  let trick: Play[] = trick0.slice();
  let s = seat;
  let card: Card | null = first;
  const top = (c: Card, h: Card[]) => {
    for (const x of suitCards(suitOf(c), trump)) {
      if (x === c) return true;
      if (!out[x] && !h.includes(x)) return false;
    }
    return true;
  };
  const pick = (s: number): Card => {
    const hand = hands[s];
    const opts = legalCards(hand, trick, trump, s);
    if (opts.length === 1) return opts[0];
    const attack = team(s) === team(taker);
    if (!trick.length) {
      const tr = opts.filter((c) => suitOf(c) === trump);
      if (attack && tr.length) {
        const hi = highStr(tr, trump);
        const left = suitCards(trump, trump).some((x) => !out[x] && !hand.includes(x));
        if (left && top(hi, hand)) return hi;
      }
      const tops = opts.filter((c) => suitOf(c) !== trump && top(c, hand));
      if (tops.length) return tops[0];
      const side = opts.filter((c) => suitOf(c) !== trump);
      return lowPts(side.length ? side : opts, trump);
    }
    const led = suitOf(trick[0].c);
    const best = trick[winningIndex(trick, trump)];
    const winners = opts.filter((c) => beats(c, best.c, led, trump));
    const following = suitOf(opts[0]) === led && opts.every((c) => suitOf(c) === led);
    const lastSeat = trick.length === 3;
    if (best.s === partnerOf(s) && (lastSeat || top(best.c, hand))) {
      const side = opts.filter((c) => suitOf(c) !== trump);
      const pool = side.length ? side : opts;
      return pool.reduce((a, b) => (points(b, trump) > points(a, trump) && !(rankOf(b) === 1 && suitOf(b) !== led) ? b : a));
    }
    if (winners.length && best.s !== partnerOf(s)) {
      if (lastSeat) return winners.reduce((a, b) => (points(b, trump) > points(a, trump) ? b : a));
      if (!following || led === trump) return lowStr(winners, trump);
      const sure = winners.filter((c) => top(c, hand));
      if (sure.length) return sure[0];
    }
    if (following) return lowPts(opts, trump);
    const side = opts.filter((c) => suitOf(c) !== trump);
    return lowPts(side.length ? side : opts, trump);
  };
  for (;;) {
    if (card === null) card = pick(s);
    const h = hands[s];
    h.splice(h.indexOf(card), 1);
    out[card] = 1;
    trick.push({ s, c: card });
    if (trick.length === 4) {
      const w = trick[winningIndex(trick, trump)].s;
      tricks[team(w)]++;
      cardPts[team(w)] += trickPts(trick, trump);
      trick = [];
      s = w;
      if (!hands[s].length) {
        cardPts[team(w)] += 10;
        return { tricks, cardPts };
      }
    } else s = (s + 1) % 4;
    card = null;
  }
}

/** Deal the unseen cards to the other seats, matching hand sizes, known voids, trump caps and known cards. */
function sampleWorld(m: Match, seat: number, k: Seen, rand: () => number): Card[][] | null {
  const trump = m.trump!;
  const others = [1, 2, 3].map((d) => (seat + d) % 4);
  const mine = new Set(m.hands[seat]);
  const unseen: Card[] = [];
  const hands: Card[][] = m.hands.map((h, i) => (i === seat ? h.slice() : []));
  const room = others.map((s) => m.hands[s].length);
  for (const c of DECK) {
    if (mine.has(c) || k.played.has(c)) continue;
    const owner = k.known.get(c);
    if (owner !== undefined && owner !== seat) {
      const i = others.indexOf(owner);
      if (i >= 0 && room[i] > 0) {
        hands[owner].push(c);
        room[i]--;
        continue;
      }
    }
    unseen.push(c);
  }
  const canHold = (c: Card, i: number, r: number[]) => {
    const s = others[i];
    return r[i] > 0 && !k.voids[s][suitOf(c)] && !(suitOf(c) === trump && str(c, trump) > k.cap[s]);
  };
  for (let tries = 0; tries < 30; tries++) {
    const r = room.slice();
    const hs = hands.map((h) => h.slice());
    const pool = shuffle(unseen, rand);
    // the most constrained cards first: those only one seat could hold
    const nFit = (c: Card) => others.reduce((a, _, i) => a + (canHold(c, i, room) ? 1 : 0), 0);
    pool.sort((a, b) => nFit(a) - nFit(b));
    let ok = true;
    for (const c of pool) {
      const f = others.map((_, i) => i).filter((i) => canHold(c, i, r));
      if (!f.length) {
        ok = false;
        break;
      }
      let x = rand() * f.reduce((a, i) => a + r[i], 0);
      let p = f[0];
      for (const i of f) {
        x -= r[i];
        if (x <= 0) {
          p = i;
          break;
        }
      }
      hs[others[p]].push(c);
      r[p]--;
    }
    if (ok) return hs;
  }
  // constraints too tight for random tries: ignore them
  const r = room.slice();
  const hs = hands.map((h) => h.slice());
  for (const c of shuffle(unseen, rand)) {
    const p = r.findIndex((x) => x > 0);
    if (p < 0) break;
    hs[others[p]].push(c);
    r[p]--;
  }
  return hs;
}

/**
 * Hard's look-ahead: deal the unseen cards out at random many times (respecting voids, trump limits and
 * cards known from belote or annonces), play each candidate card to the end of the deal and keep the
 * one that scores best for the team on average, dedans and capot included.
 */
export function lookAhead(m: Match, seat: number, rand: () => number, samples = 28): Card | null {
  const opts = legal(m, seat);
  if (opts.length <= 1) return opts[0] ?? null;
  const trump = m.trump!;
  const k = seen(m);
  const out = new Uint8Array(52);
  for (const c of k.played) out[c] = 1;
  const t = team(seat);
  const total = new Map<Card, number>(opts.map((c) => [c, 0]));
  const belote: [number, number] = [0, 0];
  if (m.beloteSeat !== null && (m.beloteSaid >= 1 || m.beloteSeat === seat)) belote[team(m.beloteSeat)] = 20;
  const ann: [number, number] = [0, 0];
  if (m.annTeam !== null) ann[m.annTeam] = [m.annTeam, m.annTeam + 2].reduce((a, s) => a + m.anns[s].reduce((b, x) => b + x.pts, 0), 0);
  let worlds = 0;
  for (let n = 0; n < samples; n++) {
    const hands = sampleWorld(m, seat, k, rand);
    if (!hands) continue;
    worlds++;
    for (const c of opts) {
      const r = rollout(hands, m.trick, trump, m.taker!, seat, m.tricks, m.cardPts, c, out);
      const res = scoreDeal({ taker: m.taker!, cardPts: r.cardPts, tricks: r.tricks, belote, ann });
      total.set(c, total.get(c)! + res.pts[t] - res.pts[1 - t]);
    }
  }
  if (!worlds) return null;
  let best = opts[0];
  for (const c of opts) {
    const d = total.get(c)! - total.get(best)!;
    if (d > 0 || (d === 0 && points(c, trump) * 10 + str(c, trump) < points(best, trump) * 10 + str(best, trump))) best = c;
  }
  return best;
}

/** Why a card is a good play here, in the words Teach me uses. */
export function explain(m: Match, seat: number, c: Card): PlayWhy {
  const opts = legal(m, seat);
  const trump = m.trump!;
  if (opts.length === 1) return "only";
  const hand = m.hands[seat];
  const k = seen(m);
  const isBel = seat === m.beloteSeat && suitOf(c) === trump && (rankOf(c) === 12 || rankOf(c) === 13);
  if (!m.trick.length) {
    if (suitOf(c) === trump && team(seat) === team(m.taker!)) return "drawTrumps";
    if (isBel) return "belote";
    if (isMaster(c, hand, k.played, trump)) return "leadMaster";
    if (k.voids[partnerOf(seat)][suitOf(c)] && !k.voids[partnerOf(seat)][trump]) return "leadVoid";
    return "leadLow";
  }
  const led = suitOf(m.trick[0].c);
  const best = m.trick[winningIndex(m.trick, trump)];
  const wins = beats(c, best.c, led, trump);
  const following = suitOf(c) === led;
  if (best.s === partnerOf(seat) && !wins) {
    if (isBel) return "belote";
    if (suitOf(c) === trump && led === trump) return "climb";
    return points(c, trump) >= 3 && suitOf(c) !== trump ? "charge" : following ? "partnerWins" : "discard";
  }
  if (led === trump && suitOf(c) === trump) return wins ? (isMaster(c, hand, k.played, trump) && m.trick.length < 3 ? "winHigh" : "climb") : isBel ? "belote" : "cantWin";
  if (!wins) {
    if (isBel) return "belote";
    if (suitOf(c) === trump) return "underTrump";
    return following ? "cantWin" : "discard";
  }
  if (!following) return m.trick.some((p) => suitOf(p.c) === trump) ? "overTrump" : "trump";
  if (m.trick.length === 3) return "winCheap";
  return isMaster(c, hand, k.played, trump) ? "winHigh" : "winCheap";
}

/** Hard: the look-ahead's card, with the reason in plain words. Falls back to the rules of thumb. */
export function hardPlay(m: Match, seat: number, rand: () => number, samples = 28): BotPlay {
  const c = lookAhead(m, seat, rand, samples);
  if (c === null) return botPlay(m, seat, "hard", rand);
  return { c, why: explain(m, seat, c) };
}

/** Teach me: the bid Hard would make, with why. */
export const suggestBid = (m: Match, seat: number) => botBid(m, seat, "hard", () => 0.5);

/** Let the bots play from here (seat → level); for simulations and tests. */
export function autoplay(m0: Match, levels: Level[], seed: number, look = true, deals = 1): Match {
  let m = m0;
  let done = 0;
  for (let guard = 0; guard < 4000; guard++) {
    if (m.phase === "between") {
      done++;
      if (done >= deals) break;
      m = nextHand(m, mulberry32(seed + m.handNo * 101));
      continue;
    }
    if (m.phase === "over") break;
    const s = m.turn;
    const r = decisionRand(seed, m, s);
    if (m.phase === "bid") {
      m = bid(m, s, botBid(m, s, levels[s], r).suit, r) ?? m;
    } else {
      const p = levels[s] === "hard" && look ? hardPlay(m, s, r) : botPlay(m, s, levels[s], r);
      m = play(m, s, p.c) ?? m;
    }
  }
  return m;
}
