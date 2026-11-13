import { getDictionary, locales, localePath, type Locale } from "@/lib/i18n";
import { accountStrings } from "@/lib/accountStrings";
import { pageMetadata } from "@/lib/seo";
import { MyGames } from "./MyGames";
import { TodayStrip } from "./TodayStrip";
import { games } from "@/lib/games";
import { dailyItems } from "@/lib/dailyItems";
import { dailyHubPath } from "@/lib/dailyRoute";
import { DAILY_IDS } from "@/games/shared/dailies";
import { SiteShell } from "./SiteShell";
import s from "./site.module.css";

export const meAlternates = Object.fromEntries(
  locales.map((l) => [l, localePath(l, "me/")]),
) as Record<Locale, string>;

export function meMetadata(locale: Locale) {
  return {
    ...pageMetadata({
      locale,
      title: `${accountStrings[locale].myGames} | GameLake`,
      description: getDictionary(locale).metaDescription,
      alternates: meAlternates,
    }),
    robots: { index: false, follow: true },
  };
}

export function MyGamesView({ locale }: { locale: Locale }) {
  const dailyCategories = new Set(DAILY_IDS.map((id) => games.find((g) => g.id === id)?.category)).size;
  return (
    <SiteShell locale={locale} alternates={meAlternates}>
      <main className={s.main}>
        <MyGames
          locale={locale}
          today={
            <div id="daily" style={{ marginBottom: "var(--space-6)", scrollMarginTop: "var(--header-h)" }}>
              <TodayStrip
                locale={locale}
                items={dailyItems(locale)}
                allGames={games.map((g) => g.id)}
                dailyCategories={dailyCategories}
                hubHref={dailyHubPath(locale)}
              />
            </div>
          }
        />
      </main>
    </SiteShell>
  );
}
