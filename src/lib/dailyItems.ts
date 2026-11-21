import { categoryNames, games } from "@/lib/games";
import { coverUrl } from "@/lib/gameCovers";
import { gamesSegment } from "@/lib/gameRoute";
import { localePath, type Locale } from "./i18n";
import { DAILY_IDS } from "@/games/shared/dailies";

/** A daily game as the Daily hub and the home Today strip show it. */
export type DailyItem = {
  id: string;
  name: string;
  category: string;
  href: string;
  cover: string | null;
};

/** Every daily, in the hub's order (kept separate so the home page doesn't pull in the hub). */
export function dailyItems(locale: Locale): DailyItem[] {
  return DAILY_IDS.flatMap((id) => {
    const g = games.find((x) => x.id === id);
    if (!g) return [];
    return [
      {
        id,
        name: g.name[locale],
        category: categoryNames[g.category][locale],
        href: localePath(locale, `${gamesSegment[locale]}/${g.slug[locale]}/`),
        cover: coverUrl(g.art),
      },
    ];
  });
}
