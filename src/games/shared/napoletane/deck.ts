/**
 * The Neapolitan deck used by Scopa, Briscola, Tressette and Truco: hand-coloured 19th-century cards from the
 * British Museum (public domain, see public/cards/napoletane/SOURCE.txt). suit 0 coins, 1 cups, 2 swords,
 * 3 batons; rank 1-7, 8 knave, 9 knight, 10 king.
 */
export const faceUrl = (suit: number, rank: number) => `/cards/napoletane/${suit}${rank}.webp`;
export const BACK_URL = "/cards/napoletane/back.webp";
/** Ink colour of each suit, for the corner index. */
export const SUIT_INK = ["#9a6a00", "#8a2a5a", "#2b4f9a", "#2f6b2c"];

let warmed = false;
/** Fetch all 41 pictures once the table is up, so no card pops in blank mid-game. */
export function warmDeck() {
  if (warmed || typeof window === "undefined") return;
  warmed = true;
  const go = () => {
    for (let s = 0; s < 4; s++) for (let r = 1; r <= 10; r++) new Image().src = faceUrl(s, r);
    new Image().src = BACK_URL;
  };
  const w = window as Window & { requestIdleCallback?: (f: () => void) => void };
  if (w.requestIdleCallback) w.requestIdleCallback(go);
  else setTimeout(go, 200);
}
