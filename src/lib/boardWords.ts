import type { Locale } from "./i18n";
import { accountStrings, type AccountStrings } from "./accountStrings";
import { meStrings } from "./meStrings";

/** The words a leaderboard shows, in one language: game pages pass them from the server, so the board's code doesn't
 * carry the account and Me strings in twelve languages to every game page. */
export type BoardWords = Pick<
  AccountStrings,
  "leaderboard" | "today" | "week" | "allTime" | "daily" | "easy" | "medium" | "hard" | "online" | "wins" | "win" | "points" | "you" | "empty" | "notRanked" | "offline" | "loading" | "level"
> & { guest: string };

export function boardWords(locale: Locale): BoardWords {
  const a = accountStrings[locale];
  const { leaderboard, today, week, allTime, daily, easy, medium, hard, online, wins, win, points, you, empty, notRanked, offline, loading, level } = a;
  return { leaderboard, today, week, allTime, daily, easy, medium, hard, online, wins, win, points, you, empty, notRanked, offline, loading, level, guest: meStrings[locale].guestCardBody };
}
