/** The couples games, planned and live (decks.ts keeps the live ones' metas). Its own file so code that only needs the
 * ids (covers, the online tables' list) doesn't load every deck's names and steps in twelve languages. */
export const COUPLE_IDS = ["fallinlove", "deepquestions", "datenight", "firstdate", "longdistance", "flirty", "memories", "redgreen", "wouldyourather", "knowme", "neverhaveiever", "hottakes", "lovelanguage", "truthordare", "mostlikely", "compatibility", "twentyone"] as const;
export type CoupleId = (typeof COUPLE_IDS)[number];
