/**
 * Klaverjassen, the Dutch café card game: four players in two partnerships (seats across from each
 * other), 32 cards (7 to Ace), 8 tricks a deal. Pure rules + bots, shared by the browser and the online
 * table plug-in (tables/src/plugins/klaverjassen.ts), so both play by exactly the same rules.
 *
 * Seats: 0 South (you), 1 West, 2 North (your partner), 3 East. Play goes round the table to the LEFT
 * (clockwise), as in the Netherlands: 0 → 1 → 2 → 3. Team 0 = seats 0 and 2 ("Wij"), team 1 = 1 and 3 ("Zij").
 *
 * The rules (KNKB-style, as in clubs and online rooms):
 *  - Deal 3-2-3, eight cards each. The player left of the dealer ("voorhand") chooses trump first and
 *    leads the first trick.
 *  - Choosing trump: with `choose: "draw"` a suit is drawn; in turn each player may play it or pass; if all
 *    four pass, voorhand must name one of the other three suits ("verplicht"). With `choose: "forced"`
 *    voorhand simply names any suit. Whoever names trump makes their team the players ("spelers").
 *  - Trumps rank J 9 A 10 K Q 8 7 (20, 14, 11, 10, 4, 3, 0, 0 points); other suits A 10 K Q J 9 8 7
 *    (11, 10, 4, 3, 2, 0, 0, 0). The last trick is worth 10 more: 162 in all.
 *  - Follow suit. When trump is led you must go higher than the best trump on the table if you can.
 *    Out of the suit led you must trump, and over-trump an earlier trump if you can; you never under-trump
 *    while you still hold another card. Rotterdams: always so. Amsterdams: when your partner is winning
 *    the trick you may play anything instead.
 *  - Roem is scored in the trick, for whoever wins it: three in a row in one suit 20, four in a row 50
 *    (order 7 8 9 10 J Q K A), King and Queen of trump ("stuk") 20, four Aces, Tens, Kings or Queens 100,
 *    four Jacks 200.
 *  - The players must score more than half of all points (cards and roem); otherwise they are "nat"
 *    and the other team scores 162 and all the roem. All eight tricks to one team is "pit": 100 roem more.
 *  - A game is 16 deals (a "boom") or 8; the higher total wins (a tie plays one more deal).
 */
import { mulberry32, rankOf, shuffle, suitOf, type Card } from "../cards/cards";

export type { Card };
export type Level = "easy" | "medium" | "hard";
export type Variant = "rotterdam" | "amsterdam";
export type Choose = "draw" | "forced";
export type Rules = { variant: Variant; deals: 8 | 16; choose: Choose };
export type RoemKind = "seq3" | "seq4" | "stuk" | "four" | "jacks" | "pit";
export type Roem = { k: RoemKind; pts: number };
export type Ev =
  | { t: "bid"; s: number; suit: number | null }
  | { t: "play"; s: number; c: Card }
  /** A finished trick: who won it, its card points and roem (pit on the last one). */
  | { t: "trick"; w: number; pts: number; roem: Roem[] };
export type Play = { s: number; c: Card };

export const team = (seat: number) => seat % 2;
export const partnerOf = (seat: number) => (seat + 2) % 4;
export const DEFAULT_RULES: Rules = { variant: "rotterdam", deals: 16, choose: "draw" };

/* ------------------------------------------------------------------ */
/* Cards                                                               */
/* ------------------------------------------------------------------ */

/** rankOf values in the deck: A=1, 7…K = 7…13. */
const RANKS32 = [1, 7, 8, 9, 10, 11, 12, 13];
export const DECK: Card[] = [0, 1, 2, 3].flatMap((s) => RANKS32.map((r) => s * 13 + r - 1));
const STR_PLAIN: Record<number, number> = { 7: 0, 8: 1, 9: 2, 11: 3, 12: 4, 13: 5, 10: 6, 1: 7 };
const STR_TRUMP: Record<number, number> = { 7: 0, 8: 1, 12: 2, 13: 3, 10: 4, 1: 5, 9: 6, 11: 7 };
const PTS_PLAIN: Record<number, number> = { 1: 11, 10: 10, 13: 4, 12: 3, 11: 2, 9: 0, 8: 0, 7: 0 };
const PTS_TRUMP: Record<number, number> = { 11: 20, 9: 14, 1: 11, 10: 10, 13: 4, 12: 3, 8: 0, 7: 0 };
/** Order for roem sequences: 7 8 9 10 J Q K A. */
const ORD_SEQ: Record<number, number> = { 7: 0, 8: 1, 9: 2, 10: 3, 11: 4, 12: 5, 13: 6, 1: 7 };

export const str = (c: Card, trump: number | null) => (suitOf(c) === trump ? STR_TRUMP : STR_PLAIN)[rankOf(c)];
export const points = (c: Card, trump: number | null) => (suitOf(c) === trump ? PTS_TRUMP : PTS_PLAIN)[rankOf(c)];
export const cardOf = (suit: number, rank: number) => suit * 13 + rank - 1;
export const suitCards = (suit: number, trump: number | null) => RANKS32.map((r) => cardOf(suit, r)).sort((a, b) => str(b, trump) - str(a, trump));

const SUIT_ORDER = [0, 1, 3, 2];
/** Trumps first, then the other suits with colours alternating; strongest first within a suit. */
export function sortHand(h: Card[], trump: number | null = null): Card[] {
  let order = SUIT_ORDER;
  if (trump !== null) {
    const red = (x: number) => x === 1 || x === 2;
    const rest = SUIT_ORDER.filter((x) => x !== trump);
    const a = rest.filter((x) => red(x) !== red(trump));
    const b = rest.filter((x) => red(x) === red(trump));
    const alt: number[] = [];
    while (a.length || b.length) {
      if (a.length) alt.push(a.shift()!);
      if (b.length) alt.push(b.shift()!);
    }
    order = [trump, ...alt];
  }
  return h.slice().sort((x, y) => order.indexOf(suitOf(x)) - order.indexOf(suitOf(y)) || str(y, trump) - str(x, trump));
}

/* ------------------------------------------------------------------ */
/* Roem                                                                */
/* ------------------------------------------------------------------ */

/** Roem in a trick of four cards (or fewer, for the bots' guesses). */
export function roemOf(cards: Card[], trump: number): Roem[] {
  const out: Roem[] = [];
  if (cards.length === 4 && cards.every((c) => rankOf(c) === rankOf(cards[0]))) {
    const r = rankOf(cards[0]);
    if (r === 11) out.push({ k: "jacks", pts: 200 });
    else if (r === 1 || r === 10 || r === 13 || r === 12) out.push({ k: "four", pts: 100 });
    return out;
  }
  for (let s = 0; s < 4; s++) {
    const ords = cards
      .filter((c) => suitOf(c) === s)
      .map((c) => ORD_SEQ[rankOf(c)])
      .sort((a, b) => a - b);
    let best = 1;
    let run = 1;
    for (let i = 1; i < ords.length; i++) {
      run = ords[i] === ords[i - 1] + 1 ? run + 1 : 1;
      best = Math.max(best, run);
    }
    if (best >= 4) out.push({ k: "seq4", pts: 50 });
    else if (best === 3) out.push({ k: "seq3", pts: 20 });
  }
  if (cards.includes(cardOf(trump, 13)) && cards.includes(cardOf(trump, 12))) out.push({ k: "stuk", pts: 20 });
  return out;
}
export const roemPts = (r: Roem[]) => r.reduce((a, x) => a + x.pts, 0);

/* ------------------------------------------------------------------ */
/* The match                                                           */
/* ------------------------------------------------------------------ */

export type HandResult = {
  taker: number;
  trump: number;
  /** Card points per team as taken (162 in all). */
  card: [number, number];
  /** Roem per team as taken (pit included). */
  roem: [number, number];
  tricks: [number, number];
  nat: boolean;
  /** Team that took every trick, or null. */
  pit: 0 | 1 | null;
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
  /** The suit drawn for the first round (null with `choose: "forced"`). */
  proposed: number | null;
  log: Ev[];
  phase: "bid" | "play" | "between" | "over";
  /** 1: play or pass the drawn suit; 2: voorhand must name trump. */
  round: 1 | 2;
  passes: number;
  taker: number | null;
  trump: number | null;
  turn: number;
  trick: Play[];
  tricks: [number, number];
  cardPts: [number, number];
  roem: [number, number];
  last: HandResult | null;
  history: HandResult[];
  winner: 0 | 1 | null;
};

export const voorhand = (m: Pick<Match, "dealer">) => (m.dealer + 1) % 4;

function freshDeal(m: Pick<Match, "rules" | "score" | "handNo" | "last" | "history" | "winner">, dealer: number, rand: () => number): Match {
  const d = shuffle(DECK, rand);
  const hands: Card[][] = [[], [], [], []];
  let i = 0;
  for (const n of [3, 2, 3])
    for (let k = 1; k <= 4; k++) {
      const seat = (dealer + k) % 4;
      for (let j = 0; j < n; j++) hands[seat].push(d[i++]);
    }
  const draw = m.rules.choose === "draw";
  return {
    rules: m.rules,
    score: m.score,
    handNo: m.handNo,
    last: m.last,
    history: m.history,
    winner: m.winner,
    dealer,
    hands: hands.map((h) => sortHand(h)),
    proposed: draw ? Math.floor(rand() * 4) : null,
    log: [],
    phase: "bid",
    round: draw ? 1 : 2,
    passes: 0,
    taker: null,
    trump: null,
    turn: (dealer + 1) % 4,
    trick: [],
    tricks: [0, 0],
    cardPts: [0, 0],
    roem: [0, 0],
  };
}

export function newMatch(rules: Rules, rand: () => number, dealer = 3): Match {
  return freshDeal({ rules, score: [0, 0], handNo: 1, last: null, history: [], winner: null }, dealer, rand);
}

/** The next deal: the deal passes to the left. */
export function nextHand(m: Match, rand: () => number): Match {
  if (m.phase !== "between") return m;
  return { ...freshDeal(m, (m.dealer + 1) % 4, rand), handNo: m.handNo + 1 };
}

/* ------------------------------------------------------------------ */
/* Choosing trump                                                      */
/* ------------------------------------------------------------------ */

/** May `seat` make this bid now? `suit` null = pass (only in round 1). */
export function canBid(m: Pick<Match, "phase" | "turn" | "round" | "proposed" | "dealer">, seat: number, suit: number | null) {
  if (m.phase !== "bid" || m.turn !== seat) return false;
  if (m.round === 1) return suit === null || suit === m.proposed;
  if (suit === null || !Number.isInteger(suit) || suit < 0 || suit > 3) return false;
  return seat === voorhand(m) && suit !== m.proposed;
}

export function bid(m: Match, seat: number, suit: number | null): Match | null {
  if (!canBid(m, seat, suit)) return null;
  const log: Ev[] = [...m.log, { t: "bid", s: seat, suit }];
  if (suit === null) {
    const passes = m.passes + 1;
    // everyone passed: voorhand has to name another suit
    if (passes >= 4) return { ...m, log, passes: 0, round: 2, turn: voorhand(m) };
    return { ...m, log, passes, turn: (seat + 1) % 4 };
  }
  return { ...m, log, taker: seat, trump: suit, phase: "play", turn: voorhand(m), passes: 0, hands: m.hands.map((h) => sortHand(h, suit)) };
}

/* ------------------------------------------------------------------ */
/* Playing                                                             */
/* ------------------------------------------------------------------ */

export function beats(a: Card, b: Card, led: number, trump: number) {
  const sa = suitOf(a);
  const sb = suitOf(b);
  if (sa === sb) return str(a, trump) > str(b, trump);
  if (sa === trump) return true;
  if (sb === trump) return false;
  return sa === led;
}

export function winningIndex(trick: Play[], trump: number) {
  if (!trick.length) return -1;
  const led = suitOf(trick[0].c);
  let w = 0;
  for (let i = 1; i < trick.length; i++) if (beats(trick[i].c, trick[w].c, led, trump)) w = i;
  return w;
}

const topTrumpOf = (trick: Play[], trump: number) =>
  trick.reduce<Card | null>((a, p) => (suitOf(p.c) === trump && (a === null || str(p.c, trump) > str(a, trump)) ? p.c : a), null);

/** Cards `hand` (held by `seat`) may play on `trick`. */
export function legalCards(hand: Card[], trick: Play[], trump: number, seat: number, variant: Variant): Card[] {
  if (!trick.length) return hand.slice();
  const led = suitOf(trick[0].c);
  const follow = hand.filter((c) => suitOf(c) === led);
  const top = topTrumpOf(trick, trump);
  if (led === trump) {
    if (!follow.length) return hand.slice();
    const higher = follow.filter((c) => str(c, trump) > str(top!, trump));
    return higher.length ? higher : follow;
  }
  if (follow.length) return follow;
  const trumps = hand.filter((c) => suitOf(c) === trump);
  if (!trumps.length) return hand.slice();
  if (variant === "amsterdam" && trick[winningIndex(trick, trump)].s === partnerOf(seat)) return hand.slice();
  if (top === null) return trumps;
  const over = trumps.filter((c) => str(c, trump) > str(top, trump));
  if (over.length) return over;
  // can't over-trump: no under-trumping while another card is left
  const others = hand.filter((c) => suitOf(c) !== trump);
  return others.length ? others : trumps;
}

export const legal = (m: Pick<Match, "hands" | "trick" | "trump" | "rules">, seat: number) => legalCards(m.hands[seat], m.trick, m.trump ?? 0, seat, m.rules.variant);

/** Why a card can't be played, for a friendly message. */
export type Refusal = "follow" | "climb" | "trump" | "over" | "under";
export function refusal(hand: Card[], trick: Play[], trump: number, seat: number, variant: Variant, c: Card): Refusal | null {
  const ok = legalCards(hand, trick, trump, seat, variant);
  if (ok.includes(c) || !trick.length) return null;
  const led = suitOf(trick[0].c);
  if (hand.some((x) => suitOf(x) === led)) return suitOf(c) === led ? "climb" : "follow";
  if (suitOf(c) === trump) return "under";
  return trick.some((p) => suitOf(p.c) === trump) ? "over" : "trump";
}

export function play(m: Match, seat: number, c: Card): Match | null {
  if (m.phase !== "play" || m.turn !== seat || m.trump === null || !legal(m, seat).includes(c)) return null;
  const trump = m.trump;
  const hands = m.hands.map((h, i) => (i === seat ? h.filter((x) => x !== c) : h));
  const trick = [...m.trick, { s: seat, c }];
  const log: Ev[] = [...m.log, { t: "play", s: seat, c }];
  if (trick.length < 4) return { ...m, hands, trick, log, turn: (seat + 1) % 4 };
  const w = trick[winningIndex(trick, trump)].s;
  const tricks = m.tricks.slice() as [number, number];
  tricks[team(w)]++;
  const lastTrick = !hands[0].length;
  const pts = trickPts(trick, trump) + (lastTrick ? 10 : 0);
  const cardPts = m.cardPts.slice() as [number, number];
  cardPts[team(w)] += pts;
  const r = roemOf(trick.map((p) => p.c), trump);
  if (lastTrick && tricks[team(w)] === 8) r.push({ k: "pit", pts: 100 });
  const roem = m.roem.slice() as [number, number];
  roem[team(w)] += roemPts(r);
  log.push({ t: "trick", w, pts, roem: r });
  const after: Match = { ...m, hands, trick: [], log, tricks, cardPts, roem, turn: w };
  return lastTrick ? settle(after) : after;
}

const trickPts = (trick: Play[], trump: number) => trick.reduce((a, p) => a + points(p.c, trump), 0);

/** Points for a finished deal, from the card points and roem each team took. */
export function scoreDeal(o: { taker: number; cardPts: [number, number]; roem: [number, number]; tricks: [number, number] }) {
  const A = team(o.taker);
  const D = 1 - A;
  const pit: 0 | 1 | null = o.tricks[0] === 8 ? 0 : o.tricks[1] === 8 ? 1 : null;
  const total = [0, 1].map((k) => o.cardPts[k] + o.roem[k]);
  const pts: [number, number] = [0, 0];
  const nat = total[A] <= total[D];
  if (nat) pts[D] = 162 + o.roem[0] + o.roem[1];
  else {
    pts[A] = total[A];
    pts[D] = total[D];
  }
  return { pit, nat, pts };
}

function settle(m: Match): Match {
  const taker = m.taker!;
  const r = scoreDeal({ taker, cardPts: m.cardPts, roem: m.roem, tricks: m.tricks });
  const score: [number, number] = [m.score[0] + r.pts[0], m.score[1] + r.pts[1]];
  const res: HandResult = { taker, trump: m.trump!, card: m.cardPts, roem: m.roem, tricks: m.tricks, nat: r.nat, pit: r.pit, pts: r.pts, score };
  let winner: 0 | 1 | null = null;
  if (m.handNo >= m.rules.deals && score[0] !== score[1]) winner = score[0] > score[1] ? 0 : 1;
  return { ...m, score, last: res, history: [...m.history, res], phase: winner === null ? "between" : "over", winner };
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
};

/** Everything public about the deal so far, from the log. */
export function seen(m: Pick<Match, "log" | "trump" | "rules">): Seen {
  const played = new Set<Card>();
  const voids = [0, 1, 2, 3].map(() => [false, false, false, false]);
  const cap = [7, 7, 7, 7];
  const trump = m.trump;
  if (trump === null) return { played, voids, cap };
  let trick: Play[] = [];
  for (const e of m.log) {
    if (e.t !== "play") continue;
    if (trick.length) {
      const led = suitOf(trick[0].c);
      const su = suitOf(e.c);
      const top = topTrumpOf(trick, trump);
      const best = trick[winningIndex(trick, trump)];
      const free = m.rules.variant === "amsterdam" && best.s === partnerOf(e.s);
      if (su !== led) {
        voids[e.s][led] = true;
        if (led === trump) cap[e.s] = -1;
        else if (su !== trump) {
          // didn't trump: out of trumps, or (no over-trump possible) holds none higher than the top
          if (!free) {
            if (top === null) {
              voids[e.s][trump] = true;
              cap[e.s] = -1;
            } else cap[e.s] = Math.min(cap[e.s], str(top, trump));
          }
        } else if (top !== null && str(e.c, trump) < str(top, trump)) {
          // under-trumped: only trumps left, none higher
          cap[e.s] = Math.min(cap[e.s], str(top, trump));
          for (let s = 0; s < 4; s++) if (s !== trump) voids[e.s][s] = true;
        }
      } else if (led === trump && top !== null && str(e.c, trump) < str(top, trump)) cap[e.s] = Math.min(cap[e.s], str(top, trump));
    }
    played.add(e.c);
    trick.push({ s: e.s, c: e.c });
    if (trick.length === 4) trick = [];
  }
  return { played, voids, cap };
}

export function isMaster(c: Card, hand: Card[], played: Set<Card>, trump: number) {
  for (const x of suitCards(suitOf(c), trump)) {
    if (x === c) return true;
    if (!played.has(x) && !hand.includes(x)) return false;
  }
  return true;
}

/* ------------------------------------------------------------------ */
/* Fast play-out (bots and Teach me)                                   */
/* ------------------------------------------------------------------ */

const lowPts = (cs: Card[], trump: number) => cs.reduce((a, b) => (points(b, trump) * 10 + str(b, trump) < points(a, trump) * 10 + str(a, trump) ? b : a));
const lowStr = (cs: Card[], trump: number) => cs.reduce((a, b) => (str(b, trump) < str(a, trump) ? b : a));
const highStr = (cs: Card[], trump: number) => cs.reduce((a, b) => (str(b, trump) > str(a, trump) ? b : a));

type Out = { tricks: [number, number]; cardPts: [number, number]; roem: [number, number] };

/** A quick sensible card for `s` (with every hand known to it, as in a sampled world). */
function quickPick(hands: Card[][], trick: Play[], trump: number, taker: number, s: number, variant: Variant, out: Uint8Array): Card {
  const hand = hands[s];
  const opts = legalCards(hand, trick, trump, s, variant);
  if (opts.length === 1) return opts[0];
  const top = (c: Card) => {
    for (const x of suitCards(suitOf(c), trump)) {
      if (x === c) return true;
      if (!out[x] && !hand.includes(x)) return false;
    }
    return true;
  };
  if (!trick.length) {
    const tr = opts.filter((c) => suitOf(c) === trump);
    if (team(s) === team(taker) && tr.length) {
      const hi = highStr(tr, trump);
      const left = suitCards(trump, trump).some((x) => !out[x] && !hand.includes(x));
      if (left && top(hi)) return hi;
    }
    const tops = opts.filter((c) => suitOf(c) !== trump && top(c));
    if (tops.length) return tops[0];
    const side = opts.filter((c) => suitOf(c) !== trump);
    return lowPts(side.length ? side : opts, trump);
  }
  const led = suitOf(trick[0].c);
  const best = trick[winningIndex(trick, trump)];
  const lastSeat = trick.length === 3;
  const cards = trick.map((p) => p.c);
  const roemWith = (c: Card) => roemPts(roemOf([...cards, c], trump));
  if (best.s === partnerOf(s) && (lastSeat || top(best.c))) {
    // partner wins: add points and roem, but keep our own winners
    return opts.reduce((a, b) => {
      const v = (c: Card) => points(c, trump) + roemWith(c) - (top(c) && suitOf(c) !== led ? 12 : 0) - (suitOf(c) === trump ? 8 : 0);
      return v(b) > v(a) ? b : a;
    });
  }
  const winners = opts.filter((c) => beats(c, best.c, led, trump));
  if (winners.length) {
    if (lastSeat) return winners.reduce((a, b) => (points(b, trump) + roemWith(b) > points(a, trump) + roemWith(a) ? b : a));
    if (suitOf(winners[0]) === trump && led !== trump) return lowStr(winners, trump);
    if (led === trump) return lowStr(winners, trump);
    const sure = winners.filter((c) => top(c));
    if (sure.length) return sure[0];
  }
  // can't win: least points, and no roem for them
  return opts.reduce((a, b) => {
    const v = (c: Card) => points(c, trump) * 2 + str(c, trump) * 0.1 + roemWith(c) + (suitOf(c) === trump && led !== trump ? 6 : 0);
    return v(b) < v(a) ? b : a;
  });
}

/** Play the deal out from here; `first` is the card `seat` puts down first. */
function rollout(hands0: Card[][], trick0: Play[], trump: number, taker: number, seat: number, start: Out, first: Card | null, out0: Uint8Array, variant: Variant): Out {
  const hands = hands0.map((h) => h.slice());
  const o: Out = { tricks: start.tricks.slice() as [number, number], cardPts: start.cardPts.slice() as [number, number], roem: start.roem.slice() as [number, number] };
  const out = out0.slice();
  let trick: Play[] = trick0.slice();
  let s = seat;
  let card: Card | null = first;
  for (;;) {
    if (card === null) card = quickPick(hands, trick, trump, taker, s, variant, out);
    const h = hands[s];
    h.splice(h.indexOf(card), 1);
    out[card] = 1;
    trick.push({ s, c: card });
    if (trick.length === 4) {
      const w = trick[winningIndex(trick, trump)].s;
      const t = team(w);
      o.tricks[t]++;
      o.cardPts[t] += trickPts(trick, trump);
      o.roem[t] += roemPts(roemOf(trick.map((p) => p.c), trump));
      trick = [];
      s = w;
      if (!hands[s].length) {
        o.cardPts[t] += 10;
        if (o.tricks[t] === 8) o.roem[t] += 100;
        return o;
      }
    } else s = (s + 1) % 4;
    card = null;
  }
}

/** Deal the unseen cards to the other seats, matching hand sizes, known voids and trump limits. */
function sampleWorld(m: Match, seat: number, k: Seen, rand: () => number): Card[][] {
  const trump = m.trump!;
  const others = [1, 2, 3].map((d) => (seat + d) % 4);
  const mine = new Set(m.hands[seat]);
  const unseen = DECK.filter((c) => !mine.has(c) && !k.played.has(c));
  const room = others.map((s) => m.hands[s].length);
  const canHold = (c: Card, i: number, r: number[]) => {
    const s = others[i];
    return r[i] > 0 && !k.voids[s][suitOf(c)] && !(suitOf(c) === trump && str(c, trump) > k.cap[s]);
  };
  for (let tries = 0; tries < 30; tries++) {
    const r = room.slice();
    const hs: Card[][] = m.hands.map((h, i) => (i === seat ? h.slice() : []));
    const pool = shuffle(unseen, rand);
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
  const r = room.slice();
  const hs: Card[][] = m.hands.map((h, i) => (i === seat ? h.slice() : []));
  for (const c of shuffle(unseen, rand)) {
    const p = r.findIndex((x) => x > 0);
    if (p < 0) break;
    hs[others[p]].push(c);
    r[p]--;
  }
  return hs;
}

/** Each legal card's average score (our team minus theirs, nat and pit included) over sampled deals. */
export function evaluate(m: Match, seat: number, rand: () => number, samples: number): Map<Card, number> {
  const opts = legal(m, seat);
  const trump = m.trump!;
  const k = seen(m);
  const out = new Uint8Array(52);
  for (const c of k.played) out[c] = 1;
  const t = team(seat);
  const total = new Map<Card, number>(opts.map((c) => [c, 0]));
  const start: Out = { tricks: m.tricks, cardPts: m.cardPts, roem: m.roem };
  for (let n = 0; n < samples; n++) {
    const hands = sampleWorld(m, seat, k, rand);
    for (const c of opts) {
      const r = rollout(hands, m.trick, trump, m.taker!, seat, start, c, out, m.rules.variant);
      const res = scoreDeal({ taker: m.taker!, ...r });
      total.set(c, total.get(c)! + res.pts[t] - res.pts[1 - t]);
    }
  }
  for (const c of opts) total.set(c, total.get(c)! / Math.max(1, samples));
  return total;
}

/* ------------------------------------------------------------------ */
/* Bots                                                                */
/* ------------------------------------------------------------------ */

export type PlayWhy =
  | "only"
  | "drawTrumps"
  | "leadMaster"
  | "leadLow"
  | "leadVoid"
  | "charge"
  | "roemGive"
  | "roemAvoid"
  | "partnerWins"
  | "winCheap"
  | "winHigh"
  | "trump"
  | "overTrump"
  | "climb"
  | "cantWin"
  | "discard";
export type BotPlay = { c: Card; why: PlayWhy };

const SAMPLES: Record<Level, number> = { easy: 4, medium: 12, hard: 36 };

export function botPlay(m: Match, seat: number, level: Level, rand: () => number): BotPlay {
  const opts = legal(m, seat);
  if (opts.length === 1) return { c: opts[0], why: "only" };
  if (level === "easy" && rand() < 0.3) {
    const c = opts[Math.floor(rand() * opts.length)];
    return { c, why: explain(m, seat, c) };
  }
  const ev = evaluate(m, seat, rand, SAMPLES[level]);
  const trump = m.trump!;
  let best = opts[0];
  for (const c of opts) {
    const d = ev.get(c)! - ev.get(best)!;
    if (d > 0.01 || (Math.abs(d) <= 0.01 && points(c, trump) * 10 + str(c, trump) < points(best, trump) * 10 + str(best, trump))) best = c;
  }
  return { c: best, why: explain(m, seat, best) };
}

/** Why a card is a good play here, in the words Teach me uses. */
export function explain(m: Match, seat: number, c: Card): PlayWhy {
  const opts = legal(m, seat);
  const trump = m.trump!;
  if (opts.length === 1) return "only";
  const hand = m.hands[seat];
  const k = seen(m);
  if (!m.trick.length) {
    if (suitOf(c) === trump && team(seat) === team(m.taker!)) return "drawTrumps";
    if (isMaster(c, hand, k.played, trump)) return "leadMaster";
    if (k.voids[partnerOf(seat)][suitOf(c)] && !k.voids[partnerOf(seat)][trump]) return "leadVoid";
    return "leadLow";
  }
  const led = suitOf(m.trick[0].c);
  const best = m.trick[winningIndex(m.trick, trump)];
  const wins = beats(c, best.c, led, trump);
  const following = suitOf(c) === led;
  const cards = m.trick.map((p) => p.c);
  const addsRoem = roemPts(roemOf([...cards, c], trump)) > roemPts(roemOf(cards, trump));
  if (best.s === partnerOf(seat) && !wins) {
    if (addsRoem) return "roemGive";
    return points(c, trump) >= 3 && suitOf(c) !== trump ? "charge" : following ? "partnerWins" : "discard";
  }
  if (!wins) {
    const couldGive = opts.some((x) => !beats(x, best.c, led, trump) && roemPts(roemOf([...cards, x], trump)) > roemPts(roemOf(cards, trump)));
    if (couldGive && !addsRoem) return "roemAvoid";
    return following ? "cantWin" : "discard";
  }
  if (led === trump) return isMaster(c, hand, k.played, trump) && m.trick.length < 3 ? "winHigh" : "climb";
  if (!following) return m.trick.some((p) => suitOf(p.c) === trump) ? "overTrump" : "trump";
  if (m.trick.length === 3) return "winCheap";
  return isMaster(c, hand, k.played, trump) ? "winHigh" : "winCheap";
}

/** Average result (our team minus theirs) of playing with `suit` as trump, the unseen cards dealt at random. */
export function bidValue(m: Match, seat: number, suit: number, n = 24): number {
  let h = 2166136261;
  for (const c of m.hands[seat]) h = Math.imul(h ^ c, 16777619);
  const rand = mulberry32((h ^ (suit * 7919) ^ (m.handNo * 31)) >>> 0);
  const mine = new Set(m.hands[seat]);
  const unseen = DECK.filter((c) => !mine.has(c));
  const t = team(seat);
  const lead = voorhand(m);
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const pool = shuffle(unseen, rand);
    const hands: Card[][] = [[], [], [], []];
    hands[seat] = m.hands[seat].slice();
    for (let s = 0; s < 4; s++) if (s !== seat) while (hands[s].length < 8) hands[s].push(pool.pop()!);
    const r = rollout(hands, [], suit, seat, lead, { tricks: [0, 0], cardPts: [0, 0], roem: [0, 0] }, null, new Uint8Array(52), m.rules.variant);
    const res = scoreDeal({ taker: seat, ...r });
    sum += res.pts[t] - res.pts[1 - t];
  }
  return sum / n;
}

export type BidWhy = { kind: "play"; suit: number; cards: Card[] } | { kind: "pass"; suit: number; why: "weak" | "noJack" | "short" } | { kind: "forced"; suit: number; cards: Card[] };

const top3 = (hand: Card[], suit: number) =>
  hand
    .filter((c) => suitOf(c) === suit)
    .sort((a, b) => str(b, suit) - str(a, suit))
    .slice(0, 3);

export function botBid(m: Match, seat: number, level: Level, rand: () => number): { suit: number | null; why: BidWhy } {
  const hand = m.hands[seat];
  const n = level === "hard" ? 32 : level === "medium" ? 16 : 8;
  const noise = level === "easy" ? (rand() - 0.5) * 50 : 0;
  if (m.round === 2) {
    const opts = [0, 1, 2, 3].filter((x) => x !== m.proposed);
    let best = opts[0];
    let bv = -Infinity;
    for (const x of opts) {
      const v = bidValue(m, seat, x, n) + (level === "easy" ? (rand() - 0.5) * 30 : 0);
      if (v > bv) {
        bv = v;
        best = x;
      }
    }
    return { suit: best, why: { kind: "forced", suit: best, cards: top3(hand, best) } };
  }
  const suit = m.proposed!;
  const v = bidValue(m, seat, suit, n) + noise;
  // passing hands the choice to the others (and voorhand may end up forced): a take needs a real edge
  const line = seat === voorhand(m) ? 8 : 18;
  if (v >= line) return { suit, why: { kind: "play", suit, cards: top3(hand, suit) } };
  const tr = hand.filter((c) => suitOf(c) === suit);
  const why = !tr.some((c) => rankOf(c) === 11) ? "noJack" : tr.length <= 2 ? "short" : "weak";
  return { suit: null, why: { kind: "pass", suit, why } };
}

/** Teach me: the bid Hard would make, with why. */
export const suggestBid = (m: Match, seat: number) => botBid(m, seat, "hard", () => 0.5);

/** Seeded randomness for one decision, so a deal always plays out the same way. */
export function decisionRand(seed: number, m: Pick<Match, "handNo" | "log">, seat: number) {
  return mulberry32((seed ^ Math.imul(m.handNo * 977 + m.log.length * 131 + seat * 17 + 1, 2654435761)) >>> 0);
}

/** Let the bots play from here (seat → level); for simulations and tests. */
export function autoplay(m0: Match, levels: Level[], seed: number, deals = 1): Match {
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
    if (m.phase === "bid") m = bid(m, s, botBid(m, s, levels[s], r).suit) ?? m;
    else m = play(m, s, botPlay(m, s, levels[s], r).c) ?? m;
  }
  return m;
}
