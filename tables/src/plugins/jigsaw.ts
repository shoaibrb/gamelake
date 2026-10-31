import { gridFor, pictureById, pictures } from "../../../src/games/jigsaw/engine";
import { COUNTDOWN_S } from "../../../src/games/shared/tableProtocol";
import type { RacePlugin } from "./types";

/**
 * The quickest a person can drag pieces in, on average: one second a piece. A real Medium race
 * (35 pieces) takes a few minutes; even a speed-solver who knows the picture needs 2–3 s a piece.
 */
export const MIN_MS_PER_PIECE = 1000;
/** Pieces that may arrive "early": a joined group snaps several pieces in at once. */
const BURST = 4;

type Sec = { total: number };
/** The pieces this seat has in place, and when its race started (server clock). */
type Mine = { placed: number[]; t0: number };

/** How many pieces a seat may have placed `ms` after the start. */
export const allowed = (ms: number) => BURST + Math.floor(Math.max(0, ms) / MIN_MS_PER_PIECE);

/**
 * Same picture and Medium cut for both (picture id + cut seed; nothing to hide). The browser says which
 * pieces are in place after every drop; the table keeps the count, refuses lists that come faster than
 * a person could place pieces (the browser tries again a moment later), and accepts the finish only when
 * every piece is in.
 */
export const jigsaw: RacePlugin<Sec, Mine> = {
  kind: "race",
  setup(_locale, rand) {
    const pic = pictures[Math.floor(rand() * pictures.length)];
    const seed = Math.floor(rand() * 2 ** 31);
    const [cols, rows] = gridFor("medium", pictureById(pic.id));
    return { secret: { total: cols * rows }, pub: { pic: pic.id, seed, total: cols * rows } };
  },
  // seats are set up when the countdown begins; the pieces can be touched once it ends
  seat: () => ({ placed: [], t0: Date.now() + COUNTDOWN_S * 1000 }),
  act(sec, mine, d) {
    if (!mine) return null;
    const list = (d as { placed?: unknown } | null)?.placed;
    if (!Array.isArray(list) || list.length > sec.total) return null;
    if (!list.every((i) => Number.isInteger(i) && i >= 0 && i < sec.total)) return null;
    const placed = [...new Set([...mine.placed, ...(list as number[])])].sort((a, b) => a - b);
    if (placed.length === mine.placed.length) return null;
    const ms = Date.now() - mine.t0;
    if (placed.length > allowed(ms)) {
      // too fast for a person: not counted; the browser sends its list again once it could be real
      const wait = (placed.length - BURST) * MIN_MS_PER_PIECE - ms;
      return { reply: { wait: Math.max(200, wait) } };
    }
    const done = placed.length === sec.total;
    return {
      mine: { ...mine, placed },
      pct: done ? 100 : Math.min(99, Math.round((placed.length / sec.total) * 100)),
      ...(done ? { done: true } : {}),
    };
  },
  view: (_sec, mine) => ({ placed: mine.placed }),
};
