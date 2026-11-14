import { getDictionary, locales, localePath, type Locale } from "@/lib/i18n";
import { meStrings } from "@/lib/meStrings";
import { pageMetadata } from "@/lib/seo";
import { LeaderboardPage } from "./LeaderboardPage";
import { SiteShell } from "./SiteShell";
import s from "./site.module.css";

export const leaderboardAlternates = Object.fromEntries(
  locales.map((l) => [l, localePath(l, "leaderboard/")]),
) as Record<Locale, string>;

export function leaderboardMetadata(locale: Locale) {
  return {
    ...pageMetadata({
      locale,
      title: `${meStrings[locale].leaderboard} | GameLake`,
      description: getDictionary(locale).metaDescription,
      alternates: leaderboardAlternates,
    }),
    // live player data, nothing for search: like My games
    robots: { index: false, follow: true },
  };
}

export function LeaderboardView({ locale }: { locale: Locale }) {
  return (
    <SiteShell locale={locale} alternates={leaderboardAlternates}>
      <main className={s.main}>
        <LeaderboardPage locale={locale} />
      </main>
    </SiteShell>
  );
}
