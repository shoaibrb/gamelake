import type { Locale } from "@/lib/i18n";
import type { Rival } from "../streetfootball/rivals";

/**
 * Offline opponents are Hops (Shoaib, 30 Nov 2026): online, Play meets players who look like anyone else; with no internet,
 * or an embed that can't reach the tables, the other side is Hops by name and plays at Easy, and the game is practice.
 */

/** Hops' name per language (two-letter keys, one string so the per-language text slicer leaves it alone). */
const NAME = new Map("ko:홉스".split(" ").map((x) => x.split(":") as [string, string]));
export const hopsName = (locale: Locale) => NAME.get(locale) ?? "Hops";

/** One of Hops' seats in a room of many (Hops 1, Hops 2 …). */
export const hopsSeatName = (locale: Locale, seat: number) => `${hopsName(locale)} ${seat + 1}`;

/** Hops as the opponent: level 1 is the Easy band, so every `byBand` knob plays him at Easy. `n` numbers him when several
 *  seats are his (Hops, Hops 2, Hops 3). Here, not in rivals.ts, so board games don't load the rival picker for him. */
export const hopsRival = (locale: Locale, n = 1): Rival => ({ name: n > 1 ? `${hopsName(locale)} ${n}` : hopsName(locale), hat: "none~~hops", level: 1, cc: "", frame: "none", avatar: "hops", hops: true });

const softened = new WeakSet<object>();
/** An io room on this device plays at Easy: Hops' blobs, kites, choirs and runners hunt less and slip more. The engines
 *  stay as they are (the tables share them); only this room's copies of the numbers change, once. */
export function easyRoom<G extends { p: { agg: number; skill?: number }[] }>(g: G): G {
  if (softened.has(g)) return g;
  softened.add(g);
  for (const k of g.p) {
    k.agg *= 0.5;
    if (typeof k.skill === "number") k.skill *= 0.7;
  }
  return g;
}
