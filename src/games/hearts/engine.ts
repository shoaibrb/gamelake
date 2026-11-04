/**
 * Hearts: the rules, the bots (Easy / Medium / Hard) and Hops' "Teach me" advice.
 * Pure functions on plain data, shared by the browser game and the online table server
 * (tables/src/plugins/hearts.ts), so both play by exactly the same rules.
 *
 * Seats go clockwise: 0 is you (bottom), 1 left, 2 top, 3 right. Play passes to the left (p + 1).
 * Cards use the shared ids (see ../cards/cards.ts): suit 0 spades, 1 hearts, 2 diamonds, 3 clubs;
 * in Hearts the Ace is the highest card.
 */
import { mulberry32, rankOf, shuffle, suitOf, type Card } from "../cards/cards";

export type Rand = () => number;
export type Level = "easy" | "medium" | "hard";

export const SPADES = 0;
export const HEARTS = 1;
export const DIAMONDS = 2;
export const CLUBS = 3;
/** Queen of spades (13 points). */
export const QS = 11;
export const KS = 12;
export const AS = 0;
/** Two of clubs: whoever holds it leads the first trick. */
export const TWO_CLUBS = CLUBS * 13 + 1;
export const TARGET = 100;

export const power = (c: Card) => (rankOf(c) === 1 ? 14 : rankOf(c));
export const pointsOf = (c: Card) =>
  suitOf(c) === HEARTS ? 1 : c === QS ? 13 : 0;
const isPoint = (c: Card) => pointsOf(c) > 0;

export type PassDir = "left" | "right" | "across" | "hold";
/** Passing goes left, right, across, then a hand with no passing, and round again. */
export const PASS_ORDER: PassDir[] = ["left", "right", "across", "hold"];
export const PASS_OFFSET: Record<PassDir, number> = {
  left: 1,
  right: 3,
  across: 2,
  hold: 0,
};
export const passDirOf = (handNo: number): PassDir => PASS_ORDER[handNo % 4];

export type Play = { p: number; c: Card };
export type Hand = {
  dir: PassDir;
  hands: Card[][];
  /** The three cards each seat picked to pass (null until picked). */
  pass: (Card[] | null)[];
  /** What each seat was handed (after the pass). */
  got: Card[][] | null;
  phase: "pass" | "play" | "done";
  trick: Play[];
  turn: number;
  /** Every card each seat has won in tricks. */
  taken: Card[][];
  tricks: number[];
  /** A heart has been played: hearts may be led. */
  broken: boolean;
  /** Tricks finished (0–13). */
  count: number;
  last: { plays: Play[]; winner: number } | null;
  /** Cards played so far this hand, in order. */
  played: Card[];
  /** Seats seen not following a suit: [seat][suit]. Everyone can see this. */
  voids: boolean[][];
};
export type Game = {
  scores: number[];
  handNo: number;
  hand: Hand;
  /** Points each hand added, per seat. */
  history: number[][];
  /** Who shot the moon in each finished hand (-1 for nobody). */
  moons: number[];
  over: boolean;
  target: number;
};

/** Where each suit sits in a sorted hand: ♣ ♦ ♠ ♥, so black and red alternate. */
const SUIT_POS = [2, 3, 1, 0];
/** A hand in display order: ♣ ♦ ♠ ♥, low to high. */
export function sortHand(cards: Card[]): Card[] {
  return cards
    .slice()
    .sort(
      (a, b) =>
        SUIT_POS[suitOf(a)] - SUIT_POS[suitOf(b)] || power(a) - power(b),
    );
}

export function deal(rand: Rand, handNo: number): Hand {
  const deck = shuffle(
    Array.from({ length: 52 }, (_, i) => i),
    rand,
  );
  const hands = [0, 1, 2, 3].map((p) =>
    sortHand(deck.slice(p * 13, p * 13 + 13)),
  );
  const dir = passDirOf(handNo);
  const h: Hand = {
    dir,
    hands,
    pass: [null, null, null, null],
    got: null,
    phase: "pass",
    trick: [],
    turn: 0,
    taken: [[], [], [], []],
    tricks: [0, 0, 0, 0],
    broken: false,
    count: 0,
    last: null,
    played: [],
    voids: [0, 1, 2, 3].map(() => [false, false, false, false]),
  };
  if (dir === "hold") return startPlay(h);
  return h;
}

function startPlay(h: Hand): Hand {
  const lead = h.hands.findIndex((cs) => cs.includes(TWO_CLUBS));
  return { ...h, phase: "play", turn: lead };
}

export function newGame(rand: Rand, target = TARGET): Game {
  return {
    scores: [0, 0, 0, 0],
    handNo: 0,
    hand: deal(rand, 0),
    history: [],
    moons: [],
    over: false,
    target,
  };
}

/** Seat `p` picks three cards to pass. Returns null if the pick isn't three of their own cards. */
export function setPass(h: Hand, p: number, cards: Card[]): Hand | null {
  if (h.phase !== "pass" || h.pass[p]) return null;
  if (!Array.isArray(cards) || cards.length !== 3 || new Set(cards).size !== 3)
    return null;
  if (!cards.every((c) => h.hands[p].includes(c))) return null;
  const pass = h.pass.slice();
  pass[p] = cards.slice();
  const next = { ...h, pass };
  return pass.every(Boolean) ? applyPasses(next) : next;
}

function applyPasses(h: Hand): Hand {
  const off = PASS_OFFSET[h.dir];
  const got: Card[][] = [[], [], [], []];
  h.pass.forEach((cs, p) => (got[(p + off) % 4] = cs!.slice()));
  const hands = h.hands.map((cs, p) =>
    sortHand([...cs.filter((c) => !h.pass[p]!.includes(c)), ...got[p]]),
  );
  return startPlay({ ...h, hands, got });
}

/** Seats still to pick their cards. */
export const pendingPass = (h: Hand) =>
  h.phase === "pass" ? [0, 1, 2, 3].filter((p) => !h.pass[p]) : [];

/** The cards seat `p` may play now (empty when it isn't their turn). */
export function legalPlays(h: Hand, p: number): Card[] {
  if (h.phase !== "play" || h.turn !== p) return [];
  const hand = h.hands[p];
  if (!h.trick.length) {
    if (h.count === 0)
      return hand.includes(TWO_CLUBS) ? [TWO_CLUBS] : hand.slice();
    if (h.broken) return hand.slice();
    const nonHearts = hand.filter((c) => suitOf(c) !== HEARTS);
    return nonHearts.length ? nonHearts : hand.slice();
  }
  const led = suitOf(h.trick[0].c);
  const follow = hand.filter((c) => suitOf(c) === led);
  if (follow.length) return follow;
  // no points on the very first trick, unless there's nothing else to play
  if (h.count === 0) {
    const clean = hand.filter((c) => !isPoint(c));
    if (clean.length) return clean;
    const hearts = hand.filter((c) => c !== QS);
    if (hearts.length) return hearts;
  }
  return hand.slice();
}

/** The seat taking the trick so far, and its card. */
export function trickWinner(trick: Play[]): Play | null {
  if (!trick.length) return null;
  const led = suitOf(trick[0].c);
  let best = trick[0];
  for (const t of trick)
    if (suitOf(t.c) === led && power(t.c) > power(best.c)) best = t;
  return best;
}

/** Play card `c` for seat `p`; null if it isn't a legal play. */
export function playCard(h: Hand, p: number, c: Card): Hand | null {
  if (!legalPlays(h, p).includes(c)) return null;
  const hands = h.hands.slice();
  hands[p] = hands[p].filter((x) => x !== c);
  const trick = [...h.trick, { p, c }];
  let voids = h.voids;
  if (trick.length > 1 && suitOf(c) !== suitOf(trick[0].c)) {
    voids = h.voids.map((v) => v.slice());
    voids[p][suitOf(trick[0].c)] = true;
  }
  const next: Hand = {
    ...h,
    hands,
    trick,
    voids,
    played: [...h.played, c],
    broken: h.broken || suitOf(c) === HEARTS,
    turn: (p + 1) % 4,
  };
  if (trick.length < 4) return next;
  const w = trickWinner(trick)!.p;
  const taken = h.taken.slice();
  taken[w] = [...taken[w], ...trick.map((t) => t.c)];
  const tricks = h.tricks.slice();
  tricks[w]++;
  const count = h.count + 1;
  return {
    ...next,
    trick: [],
    taken,
    tricks,
    count,
    turn: w,
    last: { plays: trick, winner: w },
    phase: count === 13 ? "done" : "play",
  };
}

/** Points per seat for a finished (or running) hand; a seat with all 26 shoots the moon. */
export function handPoints(h: Hand): { pts: number[]; moon: number } {
  const raw = h.taken.map((cs) => cs.reduce((n, c) => n + pointsOf(c), 0));
  const moon = raw.findIndex((n) => n === 26);
  if (moon >= 0) return { pts: raw.map((_, i) => (i === moon ? 0 : 26)), moon };
  return { pts: raw, moon: -1 };
}

/** Add a finished hand to the scores; deals the next hand unless the game is over. */
export function finishHand(g: Game, rand: Rand): Game {
  if (g.hand.phase !== "done") return g;
  const { pts, moon } = handPoints(g.hand);
  const scores = g.scores.map((s, i) => s + pts[i]);
  const history = [...g.history, pts];
  const moons = [...g.moons, moon];
  const low = Math.min(...scores);
  // over once someone reaches the target, with one clear lowest score (a tie plays another hand)
  const over =
    Math.max(...scores) >= g.target &&
    scores.filter((s) => s === low).length === 1;
  if (over) return { ...g, scores, history, moons, over };
  const handNo = g.handNo + 1;
  return {
    ...g,
    scores,
    history,
    moons,
    over,
    handNo,
    hand: deal(rand, handNo),
  };
}

export const winnerOf = (g: Game) => g.scores.indexOf(Math.min(...g.scores));

/* ------------------------------------------------------------------ */
/* What a seat knows                                                    */
/* ------------------------------------------------------------------ */

type Know = {
  p: number;
  hand: Card[];
  /** Cards not in my hand and not yet played. */
  unseen: Card[];
  /** Cards I passed that haven't been played yet: I know who has them. */
  passedTo: { seat: number; cards: Card[] } | null;
  /** Points each seat has taken this hand. */
  takenPts: number[];
  qsOut: boolean;
};

function know(h: Hand, p: number): Know {
  const played = new Set(h.played);
  const mine = new Set(h.hands[p]);
  const unseen: Card[] = [];
  for (let c = 0; c < 52; c++)
    if (!played.has(c) && !mine.has(c)) unseen.push(c);
  let passedTo: Know["passedTo"] = null;
  if (h.got && h.pass[p]) {
    const cards = h.pass[p]!.filter((c) => !played.has(c));
    passedTo = { seat: (p + PASS_OFFSET[h.dir]) % 4, cards };
  }
  return {
    p,
    hand: h.hands[p],
    unseen,
    passedTo,
    takenPts: h.taken.map((cs) => cs.reduce((n, c) => n + pointsOf(c), 0)),
    qsOut: !played.has(QS),
  };
}

const ofSuit = (cs: Card[], s: number) => cs.filter((c) => suitOf(c) === s);
const highest = (cs: Card[]) =>
  cs.reduce((a, b) => (power(b) > power(a) ? b : a));
const lowest = (cs: Card[]) =>
  cs.reduce((a, b) => (power(b) < power(a) ? b : a));

/* ------------------------------------------------------------------ */
/* Passing                                                              */
/* ------------------------------------------------------------------ */

export type PassWhy =
  "queen" | "bigSpade" | "void" | "bigHeart" | "high" | "moon";

/** How much a card is worth getting rid of (higher = pass it first). */
function passDanger(hand: Card[], c: Card, smart: boolean): number {
  const s = suitOf(c);
  const pw = power(c);
  const spades = ofSuit(hand, SPADES);
  const lowSpades = spades.filter((x) => power(x) < 12).length;
  let d = pw;
  if (c === QS) d += lowSpades >= (smart ? 4 : 3) ? -4 : 30;
  else if (s === SPADES && pw > 12)
    d += lowSpades >= 4 && !(smart && hand.includes(QS)) ? 0 : 16;
  else if (s === SPADES) d -= smart ? 6 : 2; // low spades guard against the queen
  if (s === HEARTS && pw >= 10) d += 3;
  if (s === HEARTS && pw < 6) d -= 3;
  if (smart && (s === CLUBS || s === DIAMONDS)) {
    const n = ofSuit(hand, s).length;
    // emptying a short suit lets you throw away bad cards later
    if (n <= 2) d += 6 - n;
    if (c === TWO_CLUBS) d -= 8;
  }
  return d;
}

function passWhy(hand: Card[], c: Card): PassWhy {
  const s = suitOf(c);
  if (c === QS) return "queen";
  if (s === SPADES && power(c) > 12) return "bigSpade";
  if ((s === CLUBS || s === DIAMONDS) && ofSuit(hand, s).length <= 2)
    return "void";
  if (s === HEARTS && power(c) >= 10) return "bigHeart";
  return "high";
}

/** Is this hand strong enough to try taking every point? (Hard only.) */
export function moonHand(hand: Card[]): boolean {
  const hearts = ofSuit(hand, HEARTS);
  const topHearts = hearts.filter((c) => power(c) >= 11).length;
  if (hearts.length < 5 || topHearts < 3 || !hand.includes(HEARTS * 13))
    return false;
  // few low cards in the other suits that would lose the lead
  const losers = hand.filter(
    (c) => suitOf(c) !== HEARTS && power(c) < 10,
  ).length;
  const aces = [0, 26, 39].filter((a) => hand.includes(a)).length;
  return losers <= 2 && aces >= 1;
}

export function botPass(hand: Card[], level: Level, rand: Rand): Card[] {
  if (level === "easy") {
    // somewhere among the higher cards, not very carefully
    const top = hand
      .slice()
      .sort((a, b) => power(b) - power(a))
      .slice(0, 7);
    return shuffle(top, rand).slice(0, 3);
  }
  if (level === "hard" && moonHand(hand)) {
    // going for the moon: give away the low cards that would lose the lead
    return hand
      .slice()
      .sort(
        (a, b) =>
          (suitOf(a) === HEARTS ? 100 : 0) +
          power(a) -
          (suitOf(b) === HEARTS ? 100 : 0) -
          power(b),
      )
      .slice(0, 3);
  }
  const smart = level === "hard";
  const out: Card[] = [];
  let left = hand.slice();
  for (let k = 0; k < 3; k++) {
    // re-rank after each pick: voiding a suit changes what the next card is worth
    const best = left.reduce((a, b) =>
      passDanger(left, b, smart) > passDanger(left, a, smart) ? b : a,
    );
    out.push(best);
    left = left.filter((c) => c !== best);
  }
  return out;
}

export function advisePass(hand: Card[]): { cards: Card[]; why: PassWhy } {
  if (moonHand(hand))
    return { cards: botPass(hand, "hard", Math.random), why: "moon" };
  const cards = botPass(hand, "hard", Math.random);
  return { cards, why: passWhy(hand, cards[0]) };
}

/* ------------------------------------------------------------------ */
/* Playing                                                              */
/* ------------------------------------------------------------------ */

export type PlayWhy =
  | "twoClubs"
  | "only"
  | "duck"
  | "firstTrick"
  | "lastClean"
  | "mustWin"
  | "dumpQueen"
  | "dumpBigSpade"
  | "dumpHeart"
  | "dumpHigh"
  | "leadLow"
  | "leadSpades"
  | "leadVoid"
  | "stopMoon"
  | "moon";

export type Choice = { card: Card; why: PlayWhy };

/** Is someone else trying to shoot the moon? Returns that seat, or -1. */
function moonThreat(h: Hand, k: Know): number {
  const total = k.takenPts.reduce((a, b) => a + b, 0);
  if (total < 10) return -1;
  const s = k.takenPts.findIndex((n) => n === total);
  return s >= 0 && s !== k.p ? s : -1;
}

/** Am I still on course for the moon (nobody else has a point yet)? */
const onMoon = (k: Know) => k.takenPts.every((n, i) => i === k.p || n === 0);

function choose(h: Hand, p: number, level: Level, moonPlan: boolean): Choice {
  const legal = legalPlays(h, p);
  if (legal.length === 1)
    return {
      card: legal[0],
      why: legal[0] === TWO_CLUBS && !h.trick.length ? "twoClubs" : "only",
    };
  const k = know(h, p);
  const hard = level === "hard";
  const trick = h.trick;
  const last = trick.length === 3;
  const trickPts = trick.reduce((n, t) => n + pointsOf(t.c), 0);
  const threat = hard ? moonThreat(h, k) : -1;
  const moon = hard && moonPlan && onMoon(k);

  /* ---- going for the moon: take everything ---- */
  if (moon) {
    if (!trick.length) {
      // lead from strength: the card most sure to win
      const sure = legal.filter(
        (c) =>
          !k.unseen.some((u) => suitOf(u) === suitOf(c) && power(u) > power(c)),
      );
      if (sure.length) return { card: highest(sure), why: "moon" };
      return { card: highest(legal), why: "moon" };
    }
    const led = suitOf(trick[0].c);
    if (suitOf(legal[0]) === led) return { card: highest(legal), why: "moon" };
    // can't follow: throw a low card that won't matter
    const nonPts = legal.filter((c) => !isPoint(c));
    return { card: lowest(nonPts.length ? nonPts : legal), why: "moon" };
  }

  /* ---- leading ---- */
  if (!trick.length) {
    const hand = k.hand;
    const holdQ = hand.includes(QS);
    const spades = ofSuit(hand, SPADES);
    let best = legal[0];
    let bestScore = Infinity;
    for (const c of legal) {
      const s = suitOf(c);
      const higher = k.unseen.filter(
        (u) => suitOf(u) === s && power(u) > power(c),
      ).length;
      const lower = k.unseen.filter(
        (u) => suitOf(u) === s && power(u) < power(c),
      ).length;
      const len = ofSuit(hand, s).length;
      let score = power(c);
      if (hard) {
        // a lead nobody can go under wins the trick for sure
        if (higher === 0 && k.unseen.some((u) => suitOf(u) === s)) score += 20;
        score += lower * 0.6;
        if (s === SPADES) {
          if (holdQ || c === KS || c === AS) score += 25;
          else if (
            k.qsOut &&
            power(c) < 12 &&
            !spades.some((x) => power(x) > 12)
          )
            score -= 6; // smoke out the queen
        }
        if (s === HEARTS) score += 2;
        // someone is out of this suit: they'll throw points on it
        const voidOpp = [1, 2, 3].some((d) => h.voids[(p + d) % 4][s]);
        if (voidOpp && (k.qsOut || k.unseen.some((u) => suitOf(u) === HEARTS)))
          score += 8;
        if (len <= 2 && s !== SPADES && s !== HEARTS) score -= 2; // run a short suit out
      } else {
        if (s === SPADES && (holdQ || c === KS || c === AS)) score += 20;
        if (s === HEARTS) score += 3;
      }
      if (score < bestScore) {
        bestScore = score;
        best = c;
      }
    }
    const s = suitOf(best);
    let why: PlayWhy = "leadLow";
    if (hard && s === SPADES && !holdQ && k.qsOut && power(best) < 12)
      why = "leadSpades";
    else if (ofSuit(hand, s).length === 1 && s !== HEARTS) why = "leadVoid";
    return { card: best, why };
  }

  const led = suitOf(trick[0].c);
  const top = trickWinner(trick)!;
  const following =
    suitOf(legal[0]) === led && legal.every((c) => suitOf(c) === led);

  /* ---- following suit ---- */
  if (following) {
    const under = legal.filter((c) => power(c) < power(top.c));
    // the very first trick can't carry points: get rid of a high club for free
    if (h.count === 0) return { card: highest(legal), why: "firstTrick" };
    // someone's going for the moon and this trick has points: take it to stop them
    if (threat >= 0 && top.p === threat && trickPts > 0) {
      const over = legal.filter((c) => power(c) > power(top.c) && c !== QS);
      if (over.length) return { card: lowest(over), why: "stopMoon" };
    }
    if (under.length) {
      // the highest card that still loses (never the queen onto my own trick... it's under, so it's theirs)
      return {
        card: highest(under),
        why: under.includes(QS) && highest(under) === QS ? "dumpQueen" : "duck",
      };
    }
    // every card wins this trick
    if (last && trickPts === 0) {
      const safe = legal.filter((c) => c !== QS);
      if (safe.length) return { card: highest(safe), why: "lastClean" };
    }
    const safe = legal.filter((c) => c !== QS);
    return { card: lowest(safe.length ? safe : legal), why: "mustWin" };
  }

  /* ---- can't follow: throw something away ---- */
  // don't feed points to a moon shooter
  if (threat >= 0 && top.p === threat && trick.length === 3) {
    const nonPts = legal.filter((c) => !isPoint(c));
    if (nonPts.length) return { card: highest(nonPts), why: "stopMoon" };
  }
  if (legal.includes(QS)) return { card: QS, why: "dumpQueen" };
  const bigSpades = legal.filter((c) => c === AS || c === KS);
  if (bigSpades.length && k.qsOut)
    return { card: highest(bigSpades), why: "dumpBigSpade" };
  const hearts = ofSuit(legal, HEARTS);
  if (
    hearts.length &&
    (!hard || power(highest(hearts)) >= 7 || legal.length - hearts.length === 0)
  )
    return { card: highest(hearts), why: "dumpHeart" };
  if (hard) {
    // the most dangerous card left: high, in a suit where others still hold lower cards
    let best = legal[0];
    let bestD = -Infinity;
    for (const c of legal) {
      const s = suitOf(c);
      const lower = k.unseen.filter(
        (u) => suitOf(u) === s && power(u) < power(c),
      ).length;
      const d =
        power(c) +
        lower * 0.8 -
        ofSuit(k.hand, s).length * 0.5 +
        (s === HEARTS ? 2 : 0);
      if (d > bestD) {
        bestD = d;
        best = c;
      }
    }
    return {
      card: best,
      why: suitOf(best) === HEARTS ? "dumpHeart" : "dumpHigh",
    };
  }
  return { card: highest(legal), why: "dumpHigh" };
}

/**
 * The card a bot plays. `moonPlan`: this bot decided after the pass to go for the moon (Hard).
 * Easy is mostly careless; Medium ducks and dumps sensibly; Hard counts cards, smokes out the
 * queen, stops moon shots and sometimes shoots the moon itself.
 */
export function botPlay(
  h: Hand,
  p: number,
  level: Level,
  rand: Rand,
  moonPlan = false,
): Card {
  const legal = legalPlays(h, p);
  if (level === "easy" && rand() < 0.55) {
    // careless, but not silly with the queen
    const pick = legal[Math.floor(rand() * legal.length)];
    if (pick === QS && legal.length > 1 && rand() < 0.6)
      return legal.find((c) => c !== QS)!;
    return pick;
  }
  if (level === "hard") {
    const ch = choose(h, p, "hard", moonPlan);
    if (ch.why === "moon" || ch.why === "only" || ch.why === "twoClubs")
      return ch.card;
    return searchPlay(h, p, rand);
  }
  return choose(h, p, "medium", moonPlan).card;
}

/**
 * Deal the cards seat `p` can't see to the other seats, in a way that fits everything `p` knows:
 * how many cards each holds, who has the cards `p` passed, and which suits each has run out of.
 */
function guessHands(h: Hand, p: number, k: Know, rand: Rand): Card[][] | null {
  const counts = h.hands.map((cs) => cs.length);
  for (let tries = 0; tries < 30; tries++) {
    const out: Card[][] = [[], [], [], []];
    out[p] = h.hands[p].slice();
    const fixed = new Set<Card>();
    if (k.passedTo)
      for (const c of k.passedTo.cards)
        if (h.hands[k.passedTo.seat].includes(c) || tries > 20) {
          out[k.passedTo.seat].push(c);
          fixed.add(c);
        }
    const rest = shuffle(
      k.unseen.filter((c) => !fixed.has(c)),
      rand,
    );
    // tightest suits first: cards that only one seat may hold go there
    let ok = true;
    for (const c of rest) {
      const s = suitOf(c);
      const can = [0, 1, 2, 3].filter(
        (q) =>
          q !== p &&
          out[q].length < counts[q] &&
          (tries > 24 || !h.voids[q][s]),
      );
      if (!can.length) {
        ok = false;
        break;
      }
      out[can[Math.floor(rand() * can.length)]].push(c);
    }
    if (ok) return out;
  }
  return null;
}

const POW = Array.from({ length: 52 }, (_, c) => power(c));
const SUIT = Array.from({ length: 52 }, (_, c) => suitOf(c));
const PTS = Array.from({ length: 52 }, (_, c) => pointsOf(c));

/** A quick, sensible card for the rollouts (Medium's habits, on bare arrays so thousands run fast). */
function quickCard(
  hand: Card[],
  trick: Play[],
  broken: boolean,
  count: number,
): Card {
  if (!trick.length) {
    if (count === 0 && hand.includes(TWO_CLUBS)) return TWO_CLUBS;
    const holdQ = hand.includes(QS);
    let best = -1;
    let bs = Infinity;
    for (const c of hand) {
      if (!broken && SUIT[c] === HEARTS && hand.some((x) => SUIT[x] !== HEARTS))
        continue;
      let sc = POW[c];
      if (SUIT[c] === SPADES && (holdQ || c === KS || c === AS)) sc += 20;
      if (SUIT[c] === HEARTS) sc += 3;
      if (sc < bs) {
        bs = sc;
        best = c;
      }
    }
    return best;
  }
  const led = SUIT[trick[0].c];
  let top = trick[0].c;
  let tpts = 0;
  for (const t of trick) {
    if (SUIT[t.c] === led && POW[t.c] > POW[top]) top = t.c;
    tpts += PTS[t.c];
  }
  let under = -1;
  let low = -1;
  let high = -1;
  let any = false;
  for (const c of hand) {
    if (SUIT[c] !== led) continue;
    any = true;
    if (POW[c] < POW[top] && (under < 0 || POW[c] > POW[under])) under = c;
    if (c !== QS && (low < 0 || POW[c] < POW[low])) low = c;
    if (c !== QS && (high < 0 || POW[c] > POW[high])) high = c;
  }
  if (any) {
    if (count === 0 && high >= 0) return high;
    if (under >= 0) return under;
    if (trick.length === 3 && tpts === 0 && high >= 0) return high;
    return low >= 0 ? low : hand.find((c) => SUIT[c] === led)!;
  }
  // void: queen, big spades, hearts, then the highest card (no points on the first trick)
  const clean = count === 0 ? hand.filter((c) => !PTS[c]) : hand;
  const from = clean.length ? clean : hand;
  if (from.includes(QS)) return QS;
  if (from.includes(AS)) return AS;
  if (from.includes(KS)) return KS;
  let best = from[0];
  for (const c of from) {
    const a = (SUIT[c] === HEARTS ? 20 : 0) + POW[c];
    const b = (SUIT[best] === HEARTS ? 20 : 0) + POW[best];
    if (a > b) best = c;
  }
  return best;
}

/** One quick guess of how the hand ends if `p` plays `c` now. Lower is better for `p`. */
function rollout(h: Hand, p: number, c: Card, hands: Card[][]): number {
  const hs = hands.map((a) => a.slice());
  let trick = h.trick.slice();
  let broken = h.broken;
  let count = h.count;
  const pts = h.taken.map((cs) => cs.reduce((n, x) => n + PTS[x], 0));
  let turn = p;
  const play = (q: number, card: Card) => {
    const hand = hs[q];
    hand.splice(hand.indexOf(card), 1);
    trick.push({ p: q, c: card });
    if (SUIT[card] === HEARTS) broken = true;
    if (trick.length < 4) {
      turn = (q + 1) % 4;
      return;
    }
    const w = trickWinner(trick)!.p;
    for (const t of trick) pts[w] += PTS[t.c];
    trick = [];
    count++;
    turn = w;
  };
  play(p, c);
  while (count < 13) play(turn, quickCard(hs[turn], trick, broken, count));
  const moon = pts.indexOf(26);
  if (moon >= 0) for (let i = 0; i < 4; i++) pts[i] = i === moon ? 0 : 26;
  return pts[p] - (pts[0] + pts[1] + pts[2] + pts[3] - pts[p]) / 3;
}

/**
 * Hard's card sense: try each legal card on many guesses of where the unseen cards are, play the
 * rest of the hand out, and pick the card that ends with the fewest points (moon shots included).
 */
export function searchPlay(h: Hand, p: number, rand: Rand, samples = 24): Card {
  const legal = legalPlays(h, p);
  if (legal.length === 1) return legal[0];
  const k = know(h, p);
  const sum = new Map<Card, number>(legal.map((c) => [c, 0]));
  let n = 0;
  for (let i = 0; i < samples; i++) {
    const hands = guessHands(h, p, k, rand);
    if (!hands) continue;
    n++;
    for (const c of legal) sum.set(c, sum.get(c)! + rollout(h, p, c, hands));
  }
  if (!n) return choose(h, p, "hard", false).card;
  return legal.reduce((a, b) => (sum.get(b)! < sum.get(a)! - 1e-9 ? b : a));
}

/** Hops' advice for seat `p`: the card he'd play and why. `moonPlan`: the hand looked like a moon shot after the pass. */
export function advisePlay(
  h: Hand,
  p: number,
  moonPlan = false,
  rand: Rand = Math.random,
): Choice | null {
  if (!legalPlays(h, p).length) return null;
  const ch = choose(h, p, "hard", moonPlan);
  if (ch.why === "moon" || ch.why === "only" || ch.why === "twoClubs")
    return ch;
  const card = searchPlay(h, p, rand, 40);
  return { card, why: explain(h, p, card) };
}

/** Why a card is a good play here, in the terms Hops explains it. */
export function explain(h: Hand, p: number, card: Card): PlayWhy {
  const k = know(h, p);
  const trick = h.trick;
  const s = suitOf(card);
  if (!trick.length) {
    if (card === TWO_CLUBS && h.count === 0) return "twoClubs";
    if (s === SPADES && !k.hand.includes(QS) && k.qsOut && power(card) < 12)
      return "leadSpades";
    if (s !== HEARTS && ofSuit(k.hand, s).length === 1) return "leadVoid";
    return "leadLow";
  }
  const led = suitOf(trick[0].c);
  const top = trickWinner(trick)!;
  const trickPts = trick.reduce((n, t) => n + pointsOf(t.c), 0);
  if (s === led) {
    if (h.count === 0) return "firstTrick";
    if (power(card) < power(top.c)) return card === QS ? "dumpQueen" : "duck";
    const threat = moonThreat(h, k);
    if (threat >= 0 && top.p === threat && trickPts > 0) return "stopMoon";
    if (trick.length === 3 && trickPts === 0) return "lastClean";
    return "mustWin";
  }
  if (card === QS) return "dumpQueen";
  if (card === AS || card === KS) return "dumpBigSpade";
  if (s === HEARTS) return "dumpHeart";
  return "dumpHigh";
}

/** A Hard bot decides to try for the moon right after the pass. */
export const planMoon = (h: Hand, p: number, level: Level) =>
  level === "hard" && moonHand(h.hands[p]);

/* ------------------------------------------------------------------ */
/* Running a whole hand with bots (simulation, Daily par)               */
/* ------------------------------------------------------------------ */

/** Play a hand to the end with bots in every seat. `levels[p]` per seat. */
export function autoHand(h0: Hand, levels: Level[], rand: Rand): Hand {
  let h = h0;
  if (h.phase === "pass") {
    for (const p of pendingPass(h))
      h = setPass(h, p, botPass(h.hands[p], levels[p], rand))!;
  }
  const moon = [0, 1, 2, 3].map((p) => planMoon(h, p, levels[p]));
  while (h.phase === "play")
    h = playCard(
      h,
      h.turn,
      botPlay(h, h.turn, levels[h.turn], rand, moon[h.turn]),
    )!;
  return h;
}

/* ------------------------------------------------------------------ */
/* Daily deal                                                           */
/* ------------------------------------------------------------------ */

/** Days since 2026-01-01 in local time: the same number for everyone that day. */
export function dailySeed(day: string): number {
  let x = 0x9e3779b9;
  for (const ch of `hearts:${day}`)
    x = Math.imul(x ^ ch.charCodeAt(0), 0x85ebca6b) >>> 0;
  return x >>> 0;
}

/**
 * The Daily: one hand, the same deal for everyone, passing left, with the three bots' passes fixed
 * by the day too. Par is what Hops (playing your seat with Hard's card sense) takes on that deal.
 */
export function dailyDeal(day: string): {
  hand: Hand;
  par: number;
  botPasses: Card[][];
} {
  const rand = mulberry32(dailySeed(day));
  const hand = deal(rand, 0);
  const botPasses = [1, 2, 3].map((p) =>
    botPass(hand.hands[p], "medium", rand),
  );
  // par: the same deal, Hops in your seat, the same bots; a few runs, the typical result
  const runs: number[] = [];
  for (let k = 0; k < 5; k++) {
    const r = mulberry32(dailySeed(day) ^ (k * 7919 + 1));
    let h = hand;
    h = setPass(h, 0, botPass(h.hands[0], "hard", r))!;
    botPasses.forEach((cs, i) => (h = setPass(h, i + 1, cs)!));
    h = autoHand(h, ["hard", "medium", "medium", "medium"], r);
    runs.push(handPoints(h).pts[0]);
  }
  runs.sort((a, b) => a - b);
  return { hand, par: runs[2], botPasses };
}

/** Bots' moves in the Daily come from this generator, so the same plays give the same answers. */
export const dailyRand = (day: string) =>
  mulberry32(dailySeed(day) ^ 0x5bd1e995);
