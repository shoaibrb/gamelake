import type { MetadataRoute } from "next";
import { gameAlternates } from "@/components/GameView";
import {
  articleAlternates,
  guidesIndexAlternates,
  localizedArticles,
  translationOf,
} from "@/lib/guides";
import { dailyAlternates } from "@/components/hubs/hubMeta";
import { developersAlternates } from "@/components/DevelopersView";
import { games } from "@/lib/games";
import { couplesAlternates } from "@/lib/couples";
import { christmasAlternates } from "@/lib/christmas";
import { newYearOwn } from "@/lib/newyear";
import { valentineAlternates } from "@/lib/valentine";
import { parkourAlternates } from "@/lib/parkour";
import { friendsAlternates } from "@/lib/friendsGames";
import { twoAlternates } from "@/lib/twoPlayerGames";
import { idleAlternates } from "@/lib/idleGames";
import { footballAlternates } from "@/lib/footballHub";
import { quizAlternates } from "@/lib/quizHub";
import { NEW_HUB_IDS, newHubAlternates } from "@/lib/hubs/newHubs";
import { ioAlternates } from "@/lib/ioGames";
import { VIEW_CATEGORIES, categoryAlternates } from "@/lib/categories";
import { variantAlternates, variants } from "@/lib/variants";
import { variantIndexIn } from "@/lib/variantIndex";
import { hreflang, locales, localePath, type Locale } from "@/lib/i18n";
import { siteUrl, withDefault } from "@/lib/seo";
import { indexable, pathOf } from "@/lib/indexPlan";
import { creditedAuthors } from "@/components/AuthorView";
import { authorPath } from "@/lib/authorsData";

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
    priority,
    alternates: { languages },
  }));
}

/**
 * Pages that exist in only some languages (guides): one entry per existing
 * version, with hreflang alternates (and x-default -> English) when there are several.
 */
function partialEntries(
  paths: Partial<Record<Locale, string>>,
  priority: number,
  lastModified?: (l: Locale) => string | undefined,
): MetadataRoute.Sitemap {
  const existing = locales.filter((l) => paths[l]);
  const languages =
    existing.length > 1
      ? {
          ...Object.fromEntries(
            existing.map((l) => [hreflang[l], `${siteUrl}${paths[l]}`]),
          ),
          ...(paths.en ? { "x-default": `${siteUrl}${paths.en}` } : {}),
        }
      : undefined;
  return existing.map((l) => ({
    url: `${siteUrl}${paths[l]}`,
    ...(lastModified?.(l) ? { lastModified: lastModified(l) } : {}),
    priority,
    ...(languages ? { alternates: { languages } } : {}),
  }));
}

/** The index plan (src/lib/indexPlan.ts): held pages leave the sitemap and every entry's hreflang list. */
function planned(list: MetadataRoute.Sitemap): MetadataRoute.Sitemap {
  return list
    .filter((e) => indexable(pathOf(e.url)))
    .map((e) => {
      const langs = e.alternates?.languages as Record<string, string> | undefined;
      if (!langs) return e;
      const kept = withDefault(Object.entries(langs).filter(([, u]) => indexable(pathOf(u))));
      const { alternates: _drop, ...rest } = e;
      void _drop;
      return kept.length > 2 ? { ...rest, alternates: { languages: Object.fromEntries(kept) } } : rest;
    });
}

export default function sitemap(): MetadataRoute.Sitemap {
  return planned(allEntries());
}

function allEntries(): MetadataRoute.Sitemap {
  const home = Object.fromEntries(
    locales.map((l) => [l, localePath(l)]),
  ) as Record<Locale, string>;
  const page = (k: string) =>
    Object.fromEntries(
      locales.map((l) => [l, localePath(l, `${k}/`)]),
    ) as Record<Locale, string>;
  return [
    ...entries(home, 1),
    ...games.flatMap((g) => {
      const all = gameAlternates(g);
      // a game indexed in only some languages lists just those pages
      return g.indexIn ? partialEntries(Object.fromEntries(g.indexIn.map((l) => [l, all[l]])), 0.8) : entries(all, 0.8);
    }),
    ...variants.flatMap((v) => {
      const all = variantAlternates(v);
      const only = variantIndexIn(v.id);
      // a variation indexed in only some languages lists just those pages (src/lib/variantIndex.ts)
      return only ? partialEntries(Object.fromEntries(only.map((l) => [l, all[l]])), 0.7) : entries(all, 0.7);
    }),
    ...VIEW_CATEGORIES.flatMap((c) => entries(categoryAlternates(c), 0.9)),
    ...entries(dailyAlternates, 0.9),
    ...entries(couplesAlternates, 0.8),
    ...entries(christmasAlternates, 0.8),
    ...partialEntries(newYearOwn, 0.8),
    ...entries(valentineAlternates, 0.8),
    ...entries(parkourAlternates, 0.8),
    ...entries(friendsAlternates, 0.8),
    ...partialEntries(twoAlternates, 0.8),
    ...partialEntries(idleAlternates, 0.8),
    ...entries(footballAlternates, 0.8),
    ...entries(quizAlternates, 0.8),
    ...NEW_HUB_IDS.flatMap((id) => entries(newHubAlternates(id), 0.8)),
    ...partialEntries(ioAlternates, 0.8),
    ...entries(developersAlternates, 0.4),
    ...["about", "privacy", "terms"].flatMap((k) => entries(page(k), 0.3)),
    // authors with guides (English pages, src/components/AuthorView.tsx)
    ...creditedAuthors().flatMap((id) => partialEntries({ en: authorPath(id) }, 0.4)),
    // Guides: English plus whichever translations exist.
    // the index changes when its newest guide does
    ...partialEntries(guidesIndexAlternates(), 0.6, (l) =>
      localizedArticles(l)
        .map((a) => a.updated)
        .sort()
        .at(-1),
    ),
    ...localizedArticles("en").flatMap((a) =>
      partialEntries(
        articleAlternates(a.source),
        0.6,
        (l) => translationOf(a.source, l)?.updated,
      ),
    ),
  ];
}
