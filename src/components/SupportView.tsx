import { locales, localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { supportStrings } from "@/lib/supportStrings";
import { PageTracker } from "./PageTracker";
import { SiteShell } from "./SiteShell";
import { SupportBody } from "./SupportBody";
import s from "./site.module.css";

export const supportAlternates = Object.fromEntries(locales.map((l) => [l, localePath(l, "support/")])) as Record<Locale, string>;

export function supportMetadata(locale: Locale) {
  const t = supportStrings[locale];
  return {
    ...pageMetadata({ locale, title: `${t.eyebrow} | GameLake`, description: `${t.title} ${t.pwywSub}`, alternates: supportAlternates }),
    // a page about money, not a game: kept out of search (and away from players until Admin › Supporters switches it on)
    robots: { index: false, follow: true },
  };
}

/** gamelake.com/support (every language). Exists only while switched on: functions/support/_middleware.ts. */
export function SupportView({ locale }: { locale: Locale }) {
  return (
    <SiteShell locale={locale} alternates={supportAlternates}>
      <PageTracker page="support" locale={locale} />
      <main className={s.main}>
        <SupportBody locale={locale} back={localePath(locale, "support/")} />
      </main>
    </SiteShell>
  );
}
