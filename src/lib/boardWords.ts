import type { Locale } from "./i18n";
import { accountStrings, type AccountStrings } from "./accountStrings";
import { meStrings } from "./meStrings";

/** The words a leaderboard shows, in one language: game pages pass them from the server, so the board's code doesn't
 * carry the account and Me strings in twelve languages to every game page. */
export type BoardWords = Pick<
  AccountStrings,
  "leaderboard" | "today" | "week" | "allTime" | "daily" | "easy" | "medium" | "hard" | "online" | "wins" | "win" | "points" | "you" | "empty" | "notRanked" | "offline" | "loading" | "level"
> & { guest: string; full: string };

/** "See the full leaderboard" under a game page's top 5 */
const FULL: Record<Locale, string> = {
  en: "See the full leaderboard",
  es: "Ver la clasificación completa",
  pt: "Ver a classificação completa",
  tr: "Tüm sıralamayı gör",
  fr: "Voir le classement complet",
  de: "Ganze Bestenliste ansehen",
  it: "Vedi la classifica completa",
  pl: "Zobacz cały ranking",
  nl: "Bekijk de hele ranglijst",
  sv: "Se hela topplistan",
  ja: "ランキングをすべて見る",
  ko: "전체 순위 보기",
};

export function boardWords(locale: Locale): BoardWords {
  const a = accountStrings[locale];
  const { leaderboard, today, week, allTime, daily, easy, medium, hard, online, wins, win, points, you, empty, notRanked, offline, loading, level } = a;
  return { leaderboard, today, week, allTime, daily, easy, medium, hard, online, wins, win, points, you, empty, notRanked, offline, loading, level, guest: meStrings[locale].guestCardBody, full: FULL[locale] };
}
