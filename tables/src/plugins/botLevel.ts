import { moveLevel, type Band } from "../../../src/games/shared/persona";
import type { BotLevel, Rand, TableCtx } from "./types";

/**
 * The strength of a move the plugin plays itself for `seat` (`auto` turns): a filler's by its band, everyone else's
 * (Hops, a person's timed-out turn, a person asking Hops to play for them) Medium. Never read from the message.
 */
export function seatLevel(ctx: TableCtx | undefined, seat: number, rand: Rand): BotLevel {
  if (!ctx?.bots?.[seat]) return "medium";
  const b = ctx.band?.[seat];
  return typeof b === "number" && b >= 0 && b <= 4 ? moveLevel(b as Band, rand) : "medium";
}

/** A seat's band (0 Easy … 4 Hard): a filler's from its badge, anyone else Medium. */
export function seatBand(ctx: TableCtx | undefined, seat: number): Band {
  if (!ctx?.bots?.[seat]) return 2;
  const b = ctx.band?.[seat];
  return typeof b === "number" && b >= 0 && b <= 4 ? (b as Band) : 2;
}

/** For bots that act every few seconds (Spot the Difference, Hidden Objects, the crossword race): how much longer
 *  (over 1) or shorter a filler of this band waits between finds. Medium = 1, as they always played. */
export function paceOf(ctx: TableCtx | undefined, seat: number): number {
  return [1.6, 1.25, 1, 0.82, 0.68][seatBand(ctx, seat)];
}

/** The same band as a level name for engines with easy / normal / hard. */
export function normalLevel(ctx: TableCtx | undefined, seat: number, rand: Rand): "easy" | "normal" | "hard" {
  const l = seatLevel(ctx, seat, rand);
  return l === "medium" ? "normal" : l;
}

/** A level from a band kept on a game's own state (`s.band[seat]`, set from ctx in its tick), Medium when unknown. */
export function levelOfBand(band: number | undefined, rand: Rand): BotLevel {
  return typeof band === "number" && band >= 0 && band <= 4 ? moveLevel(band as Band, rand) : "medium";
}
