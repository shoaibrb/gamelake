import { input, newGame, result, snap, step, view, wakeAt, type HS } from "../../../src/games/hopsketch/engine";
import { registerAllWords } from "../../../src/games/hopsketch/words";
import { checkChat } from "../../../server/chatFilter";

registerAllWords();
import type { LivePlugin } from "./types";

/**
 * Hopsketch (Guess the Drawing): 2–8 people take turns drawing while the others type guesses
 * (src/games/hopsketch/engine.ts). The table keeps the secret word, checks guesses, keeps score and moves
 * the turns on. It has no clock: it wakes when a message arrives, and its alarm wakes it for the next timer
 * (word pick, hints, end of turn), so an idle table costs nothing.
 */
export const hopsketch: LivePlugin<HS> = {
  kind: "live",
  hz: 0,
  init: (n, rand, _round, now, ctx) =>
    newGame(n, ctx?.locale ?? "en", Math.floor(rand() * 2147483647), now, ctx?.bots ?? [], {
      rounds: Number(ctx?.options?.laps) || undefined,
      seconds: Number(ctx?.options?.secs) || undefined,
      theme: ctx?.options?.theme,
    }),
  input: (s, seat, d, now) => {
    // a wrong guess is shown to everyone, so it passes the same filter as table chat
    input(s, seat, d, now, (t) => checkChat(t, s.lang).ok);
    return null;
  },
  tick: (s, now, _rand, ctx) => step(s, now, ctx?.bots),
  flushAt: (s) => wakeAt(s),
  snap: (s, seat) => snap(s, seat),
  result: (s) => result(s),
  view: (s, seat) => view(s, seat),
};
