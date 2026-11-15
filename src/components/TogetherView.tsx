import { getDictionary, locales, localePath, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { togetherStrings } from "@/lib/togetherStrings";
import { SiteShell } from "./SiteShell";
import { Together } from "./Together";
import s from "./site.module.css";

export const togetherAlternates = Object.fromEntries(
  locales.map((l) => [l, localePath(l, "together/")]),
) as Record<Locale, string>;

export function togetherMetadata(locale: Locale) {
  return {
    ...pageMetadata({
      locale,
      title: togetherStrings[locale].metaTitle,
      description: getDictionary(locale).metaDescription,
      alternates: togetherAlternates,
    }),
    // a personal hub (your recent tables): like Me and Leaderboard, kept out of search
    robots: { index: false, follow: true },
  };
}

export function TogetherView({ locale }: { locale: Locale }) {
  return (
    <SiteShell locale={locale} alternates={togetherAlternates}>
      <main className={s.main}>
        <Together locale={locale} />
      </main>
    </SiteShell>
  );
}
