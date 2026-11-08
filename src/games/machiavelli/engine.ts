import { mulberry32, shuffle } from "../cards/cards";
import { arrange, handPts, isJoker, rankOf, suitOf, type Card } from "../scala40/engine";

export { arrange, handPts, isJoker, rankOf, suitOf };
export type { Card };

/**
 * Machiavelli for 2–4 players: two decks and four jokers (108 cards), 13 cards each, the rest is the stock.
 *
 *  - Everything lies on one shared table of melds: a set (3–4 cards of one rank, every suit different) or a run
 *    (3+ cards of one suit in a row, the Ace low before the 2 or high after the King, never both), one joker per meld.
 *  - On your turn you may take the table apart and rebuild it any way you like, as long as every meld is valid at
 *    the end, no table card is lost and you added at least one card from your hand.
 *  - If you cannot (or will not) play a card, you draw one card from the stock and your turn ends.
 *  - The first player with an empty hand wins. If the stock is dry and nobody can play, the fewest points in hand win.
 *
 * Cards are the same numbers as in Scala 40: 0–103 are the two decks, 104–107 the jokers.
 */
export const HAND = 13;
export const MAX_TURNS = 400;
export const clone = <T,>(x: T): T => structuredClone(x);

export type Result = { winner: number | null; left: number[]; stuck: boolean };

export type Match = {
  seed: number;
  players: number;
  turn: number;
  stock: Card[];
  hands: Card[][];
  /** The shared table: each entry is one meld (cards in display order). */
  table: Card[][];
  phase: "play" | "over";
  /** Turns in a row nobody played while the stock was empty. */
  passes: number;
  turns: number;
  result: Result | null;
};

export const sortHand = (h: Card[]): Card[] =>
  h.slice().sort((a, b) => {
    const ja = isJoker(a), jb = isJoker(b);
    if (ja !== jb) return ja ? 1 : -1;
    return suitOf(a) - suitOf(b) || rankOf(a) - rankOf(b) || a - b;
  });

export function newMatch(seed: number, players: number, first = 0): Match {
  const rand = mulberry32(seed);
  const deck = shuffle(Array.from({ length: 108 }, (_, i) => i), rand);
  const hands: Card[][] = [];
  for (let p = 0; p < players; p++) hands.push(sortHand(deck.splice(0, HAND)));
  return { seed, players, turn: first % players, stock: deck, hands, table: [], phase: "play", passes: 0, turns: 0, result: null };
}

/** Is every group a valid meld? */
export const validGroups = (groups: Card[][]) => groups.every((g) => arrange(g) !== null);

/** Why a group is not (yet) a meld, for the board. */
export function groupState(g: Card[]): "ok" | "short" | "bad" {
  if (arrange(g)) return "ok";
  return g.length < 3 ? "short" : "bad";
}

/** Display order of a valid meld. */
export const ordered = (g: Card[]): Card[] => arrange(g)?.cards ?? g;

export type PlayWhy = "phase" | "lost" | "foreign" | "none" | "invalid";

/**
 * Play a turn: `groups` is the whole new table. Keeps every old table card, adds at least one card of the hand,
 * every group a valid meld.
 */
export function play(m: Match, groups: Card[][]): { ok: true } | { ok: false; why: PlayWhy } {
  if (m.phase !== "play") return { ok: false, why: "phase" };
  const flat = groups.flat();
  if (new Set(flat).size !== flat.length) return { ok: false, why: "invalid" };
  const onTable = new Set(m.table.flat());
  const have = new Set(flat);
  for (const c of onTable) if (!have.has(c)) return { ok: false, why: "lost" };
  const hand = m.hands[m.turn];
  const handSet = new Set(hand);
  const added: Card[] = [];
  for (const c of flat) {
    if (onTable.has(c)) continue;
    if (!handSet.has(c)) return { ok: false, why: "foreign" };
    added.push(c);
  }
  if (!added.length) return { ok: false, why: "none" };
  if (!validGroups(groups)) return { ok: false, why: "invalid" };
  m.table = groups.map(ordered);
  const gone = new Set(added);
  m.hands[m.turn] = hand.filter((c) => !gone.has(c));
  m.passes = 0;
  m.turns++;
  if (!m.hands[m.turn].length) return finish(m, m.turn, false), { ok: true };
  next(m);
  return { ok: true };
}

/** No card played: draw one (if any is left) and the turn ends. */
export function draw(m: Match): boolean {
  if (m.phase !== "play") return false;
  if (m.stock.length) {
    m.hands[m.turn] = sortHand([...m.hands[m.turn], m.stock.shift()!]);
    m.passes = 0;
  } else m.passes++;
  m.turns++;
  if (!m.stock.length && m.passes >= m.players) {
    stuck(m);
    return true;
  }
  if (m.turns >= MAX_TURNS) {
    stuck(m);
    return true;
  }
  next(m);
  return true;
}

function next(m: Match) {
  m.turn = (m.turn + 1) % m.players;
}

function pts(h: Card[]) {
  return h.reduce((a, c) => a + handPts(c), 0);
}

function finish(m: Match, winner: number | null, stuckEnd: boolean) {
  m.phase = "over";
  m.result = { winner, left: m.hands.map(pts), stuck: stuckEnd };
}

function stuck(m: Match) {
  const left = m.hands.map(pts);
  const best = Math.min(...left);
  const w = left.flatMap((v, i) => (v === best ? [i] : []));
  finish(m, w.length === 1 ? w[0] : null, true);
}

// ---------------------------------------------------------------- finding plays (Hops and Teach me)

export type Level = "easy" | "medium" | "hard";

/** Every valid meld that can be made from the pool (at most one joker), optionally holding `must`. */
export function meldsFrom(pool: Card[], must: Card | null = null): Card[][] {
  const out: Card[][] = [];
  const seen = new Set<string>();
  const add = (g: Card[]) => {
    if (must !== null && !g.includes(must)) return;
    const key = g.slice().sort((a, b) => a - b).join(",");
    if (seen.has(key) || !arrange(g)) return;
    seen.add(key);
    out.push(g);
  };
  const jokers = pool.filter(isJoker);
  const nat = pool.filter((c) => !isJoker(c));
  // sets: one card of each suit for a rank
  for (let r = 1; r <= 13; r++) {
    const bySuit: (Card | undefined)[] = [0, 1, 2, 3].map((s) => nat.find((c) => rankOf(c) === r && suitOf(c) === s));
    if (must !== null && !isJoker(must) && rankOf(must) === r) bySuit[suitOf(must)] = must;
    const have = bySuit.flatMap((c) => (c === undefined ? [] : [c]));
    if (have.length < 2) continue;
    const n = have.length;
    for (let mask = 1; mask < 1 << n; mask++) {
      const g: Card[] = [];
      for (let i = 0; i < n; i++) if (mask & (1 << i)) g.push(have[i]);
      if (g.length >= 3) add(g);
      else if (g.length === 2 && jokers.length) add([...g, jokers[0]]);
      if (g.length === 3 && jokers.length) add([...g, jokers[0]]);
    }
  }
  // runs: per suit, a window of ranks with at most one hole (filled by the joker)
  for (let s = 0; s < 4; s++) {
    const at = new Map<number, Card>();
    for (const c of nat) if (suitOf(c) === s && !at.has(rankOf(c))) at.set(rankOf(c), c);
    if (must !== null && !isJoker(must) && suitOf(must) === s) at.set(rankOf(must), must);
    const card = (r: number) => at.get(r === 14 ? 1 : r);
    for (let lo = 1; lo <= 12; lo++) {
      for (let hi = lo + 2; hi <= 14; hi++) {
        const g: Card[] = [];
        let holes = 0;
        for (let r = lo; r <= hi; r++) {
          const c = card(r);
          if (c === undefined) holes++;
          else g.push(c);
        }
        if (holes > 1 || g.length < 2) continue;
        if (holes === 1) {
          if (!jokers.length) continue;
          g.push(jokers[0]);
        }
        add(g);
      }
    }
  }
  return out;
}

/** Cards whose removal leaves the rest of the meld valid (as one or two melds, or nothing left): the pieces. */
function takeOut(g: Card[], c: Card): Card[][] | null {
  const rest = g.filter((x) => x !== c);
  if (!rest.length) return [];
  if (arrange(rest)) return [rest];
  const m = arrange(g);
  if (!m || m.kind !== "run") return null;
  const i = m.cards.indexOf(c);
  const left = m.cards.slice(0, i), right = m.cards.slice(i + 1);
  if (left.length >= 3 && right.length >= 3 && arrange(left) && arrange(right)) return [left, right];
  return null;
}

export type Step =
  | { kind: "attach"; cards: Card[]; to: number }
  | { kind: "meld"; cards: Card[] }
  | { kind: "take"; from: number; card: Card; cards: Card[] }
  | { kind: "swap"; to: number; card: Card; joker: Card };

export type Plan = { groups: Card[][]; used: Card[]; steps: Step[] };

/** The hand cards a plan plays are `used`; the steps are what Teach me explains. */
export function plan(table: Card[][], hand: Card[], level: Level): Plan {
  const groups = table.map((g) => g.slice());
  let h = hand.slice();
  const used: Card[] = [];
  const steps: Step[] = [];
  const remove = (cs: Card[]) => {
    h = h.filter((c) => !cs.includes(c));
    used.push(...cs);
  };
  for (let guard = 0; guard < 60 && h.length; guard++) {
    type Opt = { uses: number; rank: number; apply: () => void };
    let best: Opt | null = null;
    const consider = (o: Opt) => {
      if (!best || o.uses > best.uses || (o.uses === best.uses && o.rank < best.rank)) best = o;
    };
    // 1. add one card (two when hard) to a meld
    groups.forEach((g, gi) => {
      for (const c of h) {
        if (arrange([...g, c]))
          consider({ uses: 1, rank: 0, apply: () => { groups[gi] = arrange([...g, c])!.cards; remove([c]); steps.push({ kind: "attach", cards: [c], to: gi }); } });
      }
      if (level === "hard") {
        for (let a = 0; a < h.length; a++)
          for (let b = a + 1; b < h.length; b++) {
            const ms = arrange([...g, h[a], h[b]]);
            if (ms && !arrange([...g, h[a]]) && !arrange([...g, h[b]]))
              consider({ uses: 2, rank: 1, apply: () => { groups[gi] = ms.cards; remove([h[a], h[b]]); steps.push({ kind: "attach", cards: [h[a], h[b]], to: gi }); } });
          }
      }
    });
    // 2. a new meld from the hand alone
    for (const g of meldsFrom(h)) {
      consider({ uses: g.length, rank: 2, apply: () => { groups.push(arrange(g)!.cards); remove(g); steps.push({ kind: "meld", cards: g }); } });
    }
    if (level !== "easy") {
      // 3. borrow a card from the table to build a new meld with cards of the hand
      groups.forEach((g, gi) => {
        for (const t of g) {
          const pieces = takeOut(g, t);
          if (!pieces) continue;
          for (const mm of meldsFrom([...h, t], t)) {
            const own = mm.filter((c) => c !== t);
            if (own.length < 2) continue;
            consider({
              uses: own.length - 0,
              rank: 3,
              apply: () => {
                groups.splice(gi, 1, ...pieces.map((p) => arrange(p)!.cards));
                groups.push(arrange(mm)!.cards);
                remove(own);
                steps.push({ kind: "take", from: gi, card: t, cards: own });
              },
            });
          }
        }
      });
      // 4. swap a joker on the table for the card it stands for, then use the joker
      groups.forEach((g, gi) => {
        const j = g.find(isJoker);
        if (j === undefined) return;
        for (const c of h) {
          if (isJoker(c)) continue;
          const swapped = g.map((x) => (x === j ? c : x));
          if (!arrange(swapped)) continue;
          const pool = h.filter((x) => x !== c);
          const homeIdx = groups.findIndex((gg, k) => k !== gi && arrange([...gg, j]));
          if (homeIdx >= 0)
            consider({ uses: 2, rank: 4, apply: () => { groups[gi] = arrange(swapped)!.cards; groups[homeIdx] = arrange([...groups[homeIdx], j])!.cards; remove([c]); steps.push({ kind: "swap", to: gi, card: c, joker: j }); } });
          else {
            const mm = meldsFrom([...pool, j], j)[0];
            if (mm)
              consider({ uses: mm.length, rank: 4, apply: () => { groups[gi] = arrange(swapped)!.cards; groups.push(arrange(mm)!.cards); const own = mm.filter((x) => x !== j); remove([c, ...own]); steps.push({ kind: "swap", to: gi, card: c, joker: j }); } });
          }
        }
      });
    }
    if (!best) break;
    (best as Opt).apply();
  }
  return { groups, used, steps };
}

/** Hops plays one whole turn: everything he finds, or draws a card. Returns what happened. */
export function botTurn(m: Match, level: Level): { played: boolean; added: number } {
  const hand = m.hands[m.turn];
  const p = plan(m.table, hand, level);
  if (p.used.length && play(m, p.groups).ok) return { played: true, added: p.used.length };
  draw(m);
  return { played: false, added: 0 };
}

export type Lesson =
  | { kind: "draw" }
  | { kind: "attach"; cards: Card[]; to: number }
  | { kind: "meld"; cards: Card[] }
  | { kind: "take"; from: number; card: Card; cards: Card[] }
  | { kind: "swap"; to: number; card: Card; joker: Card };

/** The first step of the best play, for Teach me. */
export function teach(m: Match, p: number = m.turn): Lesson | null {
  if (m.phase !== "play" || p !== m.turn) return null;
  const pl = plan(m.table, m.hands[p], "medium");
  const s = pl.steps[0];
  return s ?? { kind: "draw" };
}
