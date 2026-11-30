import type { Locale } from "@/lib/i18n";
import { persona, type Persona } from "../shared/persona";
import { rivalLevel } from "../shared/rivalSkill";

/**
 * Play matches you with a rival who looks like any other player (Shoaib, 29 Nov 2026: "a new bot disguised as a player
 * unless the player rematches them"): a name, a flag, a level and a frame from the same pool as the tables' filler
 * players, so a rival here looks like the ones sitting at other games' tables. Rematch keeps the rival; Play finds a new one.
 */
/** The country a page's language most likely plays from (a rival comes from there one time in three). A string, so the
 *  per-language text slicer leaves it alone: it's two letters a language, not text. */
const NEAR = new Map("es:ES pt:BR tr:TR fr:FR de:DE pl:PL it:IT nl:NL sv:SE ja:JP ko:KR".split(" ").map((x) => x.split(":") as [string, string]));

export type Rival = Persona & { frame: string; avatar: string };

/** `game`: its level (and so how well it plays) comes from this browser's record in that game (rivalSkill.ts). */
export function newRival(locale: Locale, last?: string | null, game?: string): Rival {
  const taken = last ? [last] : [];
  const p = persona(Math.random, NEAR.get(locale) ?? null, taken, game ? rivalLevel(game) : undefined);
  const [frame = "none", , avatar = "letter"] = p.hat.split("~");
  return { ...p, frame, avatar };
}

/** How long "Finding your opponent…" shows: a real search takes a moment, never the same moment twice. */
export const findMs = () => 1400 + Math.random() * 2200;
