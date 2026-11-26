import { COUPLE_IDS } from "@/games/couples/ids";

/**
 * Couples games played by two people who know each other: their online card says "partner", not "friend", and their start
 * card keeps a private table ready (Shoaib, 26 Nov 2026). Two Truths (2–8 people) and Escape Room stay friend games.
 */
const PARTNER = new Set<string>([...COUPLE_IDS, "thisorthat", "drawtogether", "lovetester", "minddial", "heartstring", "seesaw", "duet"]);
export const isPartnerGame = (game: string) => PARTNER.has(game);
