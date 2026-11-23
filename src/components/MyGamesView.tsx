import { getDictionary, locales, localePath, type Locale } from "@/lib/i18n";
import { accountStrings } from "@/lib/accountStrings";
import { pageMetadata } from "@/lib/seo";
import { MyGames } from "./MyGames";
import { dailyItems } from "@/lib/dailyItems";
import { dailyHubPath } from "@/lib/dailyRoute";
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
  return (
    <SiteShell locale={locale} alternates={meAlternates}>
      <main className={s.main}>
        <MyGames locale={locale} dailies={dailyItems(locale)} hubHref={dailyHubPath(locale)} />
      </main>
    </SiteShell>
  );
}
