import { locales, type Locale } from "@/lib/i18n";
import { pageMetadata, partialMetadata, indexOnly, siteUrl } from "@/lib/seo";
import { coverAlt, coverUrl } from "@/lib/gameCovers";
import type { Category } from "@/lib/games";
import { categoryAlternates, categoryCopy } from "@/lib/categories";
import { couplesAlternates, couplesWords } from "@/lib/couples";
import { parkourAlternates, parkourWords } from "@/lib/parkour";
import { friendsAlternates, friendsWords } from "@/lib/friendsGames";
import { twoAlternates, twoWords } from "@/lib/twoPlayerGames";
import { ioAlternates, ioWords } from "@/lib/ioGames";
import { IDLE_INDEXED, idleAll, idleWords } from "@/lib/idleGames";
import { retentionStrings } from "@/lib/retentionStrings";
import { dailyHubPath } from "@/lib/dailyRoute";

/**
 * The search titles and descriptions of the pages that had their own layout before the 5 Dec 2026 hub layout (each market's
 * researched words, kept as they were when their old views were deleted).
 */
export const dailyAlternates = Object.fromEntries(locales.map((l) => [l, dailyHubPath(l)])) as Record<Locale, string>;

export function dailyMetadata(locale: Locale) {
  const t = retentionStrings[locale].hub;
  return pageMetadata({ locale, title: t.metaTitle, description: t.metaDescription, alternates: dailyAlternates, share: "daily" });
}

export function couplesMetadata(locale: Locale) {
  const w = couplesWords[locale];
  return pageMetadata({ locale, title: w.title, description: w.description, alternates: couplesAlternates, share: "couples" });
}

export function parkourMetadata(locale: Locale) {
  const w = parkourWords[locale];
  const cv = coverUrl("rooftop");
  return pageMetadata({
    locale,
    title: w.title,
    description: w.description,
    alternates: parkourAlternates,
    image: cv ? { url: `${siteUrl}${cv}`, width: 720, height: 720, alt: coverAlt(locale, "Rooftop Scramble") } : undefined,
  });
}

export function friendsMetadata(locale: Locale) {
  const w = friendsWords[locale];
  return pageMetadata({ locale, title: w.title, description: w.description, alternates: friendsAlternates, share: "friends" });
}

export function twoMetadata(locale: Locale) {
  const w = twoWords[locale]!;
  return partialMetadata({ locale, title: w.title, description: w.description, alternates: twoAlternates, share: "two" });
}

export function ioMetadata(locale: Locale) {
  const w = ioWords[locale]!;
  return partialMetadata({ locale, title: w.title, description: w.description, alternates: ioAlternates, share: "io" });
}

export function idleMetadata(locale: Locale) {
  const w = idleWords[locale];
  const md = partialMetadata({ locale, title: w.title, description: w.description, alternates: idleAll, share: "cat-idle" });
  return indexOnly(md, locale, idleAll, IDLE_INDEXED);
}

export function categoryMetadata(locale: Locale, cat: Category) {
  const c = categoryCopy(locale, cat);
  return pageMetadata({ locale, title: c.title, description: c.description, alternates: categoryAlternates(cat), share: `cat-${cat}` });
}
