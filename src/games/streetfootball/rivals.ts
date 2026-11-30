import type { Locale } from "@/lib/i18n";
import { persona, type Persona } from "../shared/persona";
import { rivalLevel } from "../shared/rivalSkill";
import { hopsRival } from "../shared/hopsRoom";

export { hopsRival };

/**
 * Play matches you with a rival who looks like any other player (Shoaib, 29 Nov 2026: "a new bot disguised as a player
 * unless the player rematches them"): a name, a flag, a level and a frame from the same pool as the tables' filler
 * players, so a rival here looks like the ones sitting at other games' tables. Rematch keeps the rival; Play finds a new one.
 */
/** The country a page's language most likely plays from (a rival comes from there one time in three). A string, so the
 *  per-language text slicer leaves it alone: it's two letters a language, not text. */
const NEAR = new Map("es:ES pt:BR tr:TR fr:FR de:DE pl:PL it:IT nl:NL sv:SE ja:JP ko:KR".split(" ").map((x) => x.split(":") as [string, string]));

/** `hops`: Hops himself (no internet, or an embed that can't reach the tables): plays at Easy, shows his face, no flag or
 *  level, and the game counts as practice (Shoaib, 30 Nov 2026: online players meet disguised players, offline only Hops). */
export type Rival = Persona & { frame: string; avatar: string; hops?: true };

/** `game`: its level (and so how well it plays) comes from this browser's record in that game (rivalSkill.ts). */
export function newRival(locale: Locale, last?: string | null, game?: string): Rival {
  const taken = last ? [last] : [];
  const p = persona(Math.random, NEAR.get(locale) ?? null, taken, game ? rivalLevel(game) : undefined);
  const [frame = "none", , avatar = "letter"] = p.hat.split("~");
  return { ...p, frame, avatar };
}



/** No internet right now (the browser says so). Embeds pass `embedded`: they can't reach the tables either. */
export const offlineNow = (embedded = false) => embedded || (typeof navigator !== "undefined" && navigator.onLine === false);

/** Play's opponent: a rival who looks like any other player when online, Hops when not. */
export const matchRival = (locale: Locale, last: string | null | undefined, game: string, embedded = false): Rival =>
  offlineNow(embedded) ? hopsRival(locale) : newRival(locale, last, game);

/** The little picture beside a rival's name: their flag, or Hops' face. */
export const rivalBadge = (r: Rival) => (r.hops ? "/hop/face-happy.svg" : `/flags/${r.cc.toLowerCase()}.svg`);

/** How long "Finding your opponent…" shows: a real search takes a moment, never the same moment twice. */
export const findMs = () => 1400 + Math.random() * 2200;
