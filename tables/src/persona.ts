/**
 * Filler players (Shoaib, 29 Nov 2026: "bots as real players to avoid empty lobbies", like Poki and CrazyGames).
 * A filler sits in a seat Hops would have played: the table still plays it with the game's Hops brain and treats it as
 * Hops everywhere that matters (no results recorded against it, no "played with", never chats), but the seat is shown
 * to people as an ordinary player: a name, a frame, a level and a flag.
 *
 * Where they come in (tables/src/index.ts):
 *  - quick match with nobody else: a filler sits down 5–9 s in (`fillAt`);
 *  - a public open challenge: fillers start taking it 5 s after it's posted;
 *  - fillers' own open challenges, listed per game (Lobby `/ch-list`, `botBoard`): popular games first, then games
 *    people quit a lot. Taking one opens a table with the filler waiting at it.
 * Never in couples games, friends-only games, io rooms (they have Hops' named blobs already) or races (Hops can't race).
 */
import { COUPLE_IDS } from "../../src/games/couples/ids";
import { metaOf, isTableGame, TABLE_GAMES, type TableGame } from "../../src/games/shared/tableProtocol";

/** Couples and partner games: fillers never post, take or fill these. */
const COUPLES = new Set<string>([...COUPLE_IDS, "thisorthat", "drawtogether", "lovetester", "minddial", "heartstring", "seesaw", "duet", "twotruths", "escaperoom"]);

/**
 * Can a filler sit at this game's tables (by its meta alone, so functions/rt can ask without loading the plug-ins)?
 * The table also checks that a turn game's plug-in has a Hops move (`hasBot` in index.ts).
 */
export function fillable(game: string): game is TableGame {
  if (!isTableGame(game) || COUPLES.has(game)) return false;
  const m = metaOf(game);
  return !(m.friendsOnly || m.noHops || m.dropIn || m.solo);
}

export { persona, type Persona } from "../../src/games/shared/persona";

const CLASSICS = ["chess", "checkers", "connect4", "reversi", "ludo", "battleship", "dominoes", "gomoku", "backgammon", "hearts", "okey", "spades"];

/** Emote ids a filler uses (onlineStrings `emotes`): hi, nice move, wow, oops, good game, take your time, haha. */
export const FILL_EMOTES = { hi: 0, nice: 1, wow: 2, oops: 3, gg: 4, haha: 6 } as const;

/**
 * Fillers' own open challenges: which games show one now. Popular games first (the most played last week), then games
 * with many quits (people who'd leave an empty lobby), among the games fillers can play; a few change every 10 minutes
 * so the list never looks frozen.
 */
/** How many fillers' challenges each game shows (Friends › Open challenges): every game fillers can play has some, so a
 *  tile is never empty. The most played games show hundreds, the rest of the popular ones tens, games people quit a lot
 *  8–40, the others 2–15. The numbers move a little every 10 minutes (seeded by game and time, the same on every
 *  server copy), like a real list. */
export function botBoard(auto: { id: string; n: number; fin: number }[] | null, now: number, can: (g: string) => boolean): Record<string, number> {
  const ok = (auto ?? []).filter((g) => can(g.id));
  const popular = [...ok].sort((a, b) => b.n - a.n).slice(0, 8).map((g) => g.id);
  const quits = ok
    .filter((g) => g.n >= 5 && !popular.includes(g.id))
    .sort((a, b) => a.fin - b.fin)
    .slice(0, 6)
    .map((g) => g.id);
  const lead = popular.length ? popular : CLASSICS.filter((g) => can(g));
  const slot = Math.floor(now / 600_000);
  const roll = (g: string, lo: number, hi: number) => {
    let h = 2166136261 ^ slot;
    for (let i = 0; i < g.length; i++) h = Math.imul(h ^ g.charCodeAt(i), 16777619);
    return lo + ((h >>> 0) % (hi - lo + 1));
  };
  const out: Record<string, number> = {};
  for (const g of Object.keys(TABLE_GAMES)) {
    if (!can(g)) continue;
    const at = lead.indexOf(g);
    out[g] = at >= 0 && at < 3 ? roll(g, 120, 480) : at >= 0 ? roll(g, 24, 110) : quits.includes(g) ? roll(g, 8, 40) : roll(g, 2, 15);
  }
  return out;
}
