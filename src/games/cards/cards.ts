/**
 * Playing-card basics shared by Solitaire, Spider and FreeCell.
 * A card is a number: id = deckIndex * 52 + suit * 13 + (rank - 1).
 * Suits: 0 spades, 1 hearts, 2 diamonds, 3 clubs (hearts and diamonds are red).
 */
export type Card = number;

export const SUITS = ["♠", "♥", "♦", "♣"] as const;
export const RANKS = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"] as const;

export const suitOf = (c: Card) => Math.floor((c % 52) / 13);
export const rankOf = (c: Card) => (c % 13) + 1;
export const isRed = (c: Card) => {
  const s = suitOf(c);
  return s === 1 || s === 2;
};
export const label = (c: Card) => `${RANKS[rankOf(c) - 1]}${SUITS[suitOf(c)]}`;

/** Card ids for `decks` full decks, optionally limited to some suits (Spider uses 1 or 2 suits, repeated). */
export function makeDeck(decks = 1, suits: number[] = [0, 1, 2, 3]): Card[] {
  const out: Card[] = [];
  const perDeck = 52;
  const needed = decks * perDeck;
  // repeat the chosen suits until we have as many cards as `decks` full decks
  let copy = 0;
  while (out.length < needed) {
    for (const s of suits) {
      for (let r = 0; r < 13 && out.length < needed; r++) out.push(copy * 52 + s * 13 + r);
    }
    copy++;
  }
  return out;
}

export function shuffle<T>(a: T[], rand: () => number): T[] {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

/** Small fast seeded RNG (same as the other games). */
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
