import type { Locale } from "@/lib/i18n";

/** One value per language. */
export type L6<T> = Record<Locale, T>;

/**
 * "guess": both players answer a question privately, then guess the other's answer (like This or That).
 * "talk": a shared deck of cards to read and answer out loud; the game just moves you through it.
 * "match": both answer privately, then both answers show (no guessing); the result is how often you matched,
 * per pack (Couple Compatibility Test: the packs are its areas, and Mix takes the same number from each).
 */
export type DeckKind = "guess" | "talk" | "match";

export type PackDef = {
  id: string;
  name: L6<string>;
  /** A few words on what is in it, shown under the pack name. */
  eg: L6<string>;
};

/**
 * The light half of a couples game: everything the site needs to list it, set it up and describe it.
 * Lives in decks/<id>.meta.ts. The cards themselves are in decks/<id>.items.ts (loaded only when the
 * game opens, and by the table server), the page guide in decks/<id>.guide.ts.
 */
export type DeckMeta = {
  id: string;
  kind: DeckKind;
  name: L6<string>;
  slug: L6<string>;
  blurb: L6<string>;
  /** Three short lines for the first-time "How to play" card. */
  quickstart: L6<[string, string, string]>;
  /** Text on the setup panel. */
  intro: L6<string>;
  /** One line over the cards while you answer (guess) or read (talk). */
  hint: L6<string>;
  packs: PackDef[];
  /** How many cards a game uses. The first is the default; a single entry means "the whole deck". */
  rounds: number[];
  /** Play the cards in the order of the file (36 Questions), not shuffled. Packs are then its sets. */
  fixed?: boolean;
  /** guess decks whose answers are always the same (Red flag / Green flag): the labels, so an item is just its prompt. */
  opts?: L6<string[]>;
  /** guess decks: a small picture for each option (public/couples/<name>.svg), for decks where the options are always the same. */
  optPics?: string[];
  /** The calm backdrop in the game: three gradient colours, a glow and one faint motif (a key of ART in shared/scenes.ts: heart, flag, thisor, chat, question, spark, plane). */
  scene: { c: [string, string, string]; glow?: string; mark: string };
  /** Name of the genre section on the guides pages, if not the shared "together". */
  genre?: string;
};

/** A card. guess: t = [prompt, option A, option B, (C, D)], or just [prompt] when the deck has `opts`. talk: t = [text]. */
export type Item = {
  /** Pack id. */
  p: string;
  /** guess: picture per option (public/couples/<name>.svg or tot/<name>), overriding the deck's optPics. */
  pic?: string[];
  t: Partial<Record<Locale, string[]>> & { en: string[] };
};

/** Page guide shown under the game (same shape as src/content/guides). */
export type DeckGuide = {
  intro: string;
  howTo: string[];
  tips: string[];
  faq: [string, string][];
};
