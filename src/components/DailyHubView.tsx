import { hreflang, locales, type Locale } from "@/lib/i18n";
import { retentionStrings } from "@/lib/retentionStrings";
import { dailyHubPath } from "@/lib/dailyRoute";
import { pageMetadata, siteUrl } from "@/lib/seo";
import { dailyItems } from "@/lib/dailyItems";
import { DailyHub } from "./DailyHub";
import { SiteShell } from "./SiteShell";
import s from "./site.module.css";

export const dailyAlternates = Object.fromEntries(locales.map((l) => [l, dailyHubPath(l)])) as Record<Locale, string>;

export function dailyMetadata(locale: Locale) {
  const t = retentionStrings[locale].hub;
  return pageMetadata({ locale, title: t.metaTitle, description: t.metaDescription, alternates: dailyAlternates, share: "daily" });
}

export function DailyHubView({ locale }: { locale: Locale }) {
  const items = dailyItems(locale);
  const t = retentionStrings[locale].hub;
  const url = `${siteUrl}${dailyHubPath(locale)}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: t.title,
    description: t.metaDescription,
    url,
    inLanguage: hreflang[locale],
    isPartOf: { "@type": "WebSite", name: "GameLake", url: siteUrl },
    mainEntity: {
      "@type": "ItemList",
      name: t.title,
      itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, url: `${siteUrl}${it.href}` })),
    },
  };
  return (
    <SiteShell locale={locale} alternates={dailyAlternates}>
      <main className={s.main}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <DailyHub locale={locale} items={items} />
      </main>
    </SiteShell>
  );
}
