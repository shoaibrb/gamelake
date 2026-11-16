/**
 * Mind Dial: a cooperative clue game for 2–8. Each card is a scale between two opposites; a hidden target
 * sits somewhere on it (0–100). The clue-giver sees the target and gives a clue; the others turn the
 * needle to where they think it is. The closer, the more points for the whole team. Shared by the page
 * and the online table (tables/src/plugins/minddial.ts).
 */

export const CARD_COUNT = 40;
export const GAME_LENGTHS = [6, 10] as const;
export const MAX_POINTS = 4;
/** Distance from the target for 4, 3 and 2 points (on the 0–100 scale): the zones drawn on the dial. */
export const ZONES = [4, 11, 18] as const;
export const CLUE_MAX = 40;

export function pointsFor(target: number, guess: number): number {
  const d = Math.abs(target - guess);
  return d <= ZONES[0] ? 4 : d <= ZONES[1] ? 3 : d <= ZONES[2] ? 2 : 0;
}

export type Deal = { card: number; target: number };

/** n cards for a game, never twice, unseen ones first; targets away from the very ends so every zone fits. */
export function deal(n: number, rand: () => number, avoid: number[] = []): Deal[] {
  const ids = Array.from({ length: CARD_COUNT }, (_, i) => i);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [ids[i], ids[j]] = [ids[j], ids[i]];
  }
  const fresh = ids.filter((i) => !avoid.includes(i));
  const old = ids.filter((i) => avoid.includes(i));
  return [...fresh, ...old].slice(0, n).map((card) => ({ card, target: 6 + Math.round(rand() * 88) }));
}

/** Who gives the clue for card i (players take turns). */
export const giverOf = (i: number, players: number) => i % players;

export type Band = "minds" | "close" | "warm" | "fresh";
/** The team's verdict from points scored out of the most possible. */
export function bandOf(points: number, cards: number): Band {
  const r = cards ? points / (cards * MAX_POINTS) : 0;
  return r >= 0.75 ? "minds" : r >= 0.55 ? "close" : r >= 0.35 ? "warm" : "fresh";
}

/** A clue as sent by a browser: trimmed, one line, at most CLUE_MAX characters. */
export function cleanClue(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const s = raw.replace(/\s+/g, " ").trim().slice(0, CLUE_MAX);
  return s.length ? s : null;
}

export function cleanGuess(raw: unknown): number | null {
  return typeof raw === "number" && Number.isFinite(raw) && raw >= 0 && raw <= 100 ? Math.round(raw) : null;
}
