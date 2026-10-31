import type { MetadataRoute } from "next";
import { gameAlternates } from "@/components/GameView";
import { dailyAlternates } from "@/components/DailyHubView";
import { articlePath, articles, guidesPath } from "@/content/articles";
import { games } from "@/lib/games";
import { hreflang, locales, localePath, type Locale } from "@/lib/i18n";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

function entries(
  paths: Record<Locale, string>,
  priority: number,
): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    locales.map((l) => [hreflang[l], `${siteUrl}${paths[l]}`]),
  );
  return locales.map((l) => ({
    url: `${siteUrl}${paths[l]}`,
    changeFrequency: "daily" as const,
    priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const home = Object.fromEntries(
    locales.map((l) => [l, localePath(l)]),
  ) as Record<Locale, string>;
  const page = (k: string) =>
    Object.fromEntries(
      locales.map((l) => [l, localePath(l, `${k}/`)]),
    ) as Record<Locale, string>;
  return [
    ...entries(home, 1),
    ...games.flatMap((g) => entries(gameAlternates(g), 0.8)),
    ...entries(dailyAlternates, 0.9),
    ...["about", "privacy", "terms"].flatMap((k) => entries(page(k), 0.3)),
    // Guides are English only: no language alternates.
    {
      url: `${siteUrl}${guidesPath}`,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    ...articles.map((a) => ({
      url: `${siteUrl}${articlePath(a)}`,
      lastModified: a.updated,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
