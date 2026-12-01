/**
 * Strategy guides in every language: URL segments, the translation registry and
 * path / hreflang helpers. English articles come from `@/content/articles`;
 * translations from `@/content/articles/<locale>/index.ts`.
 *
 * Every guide is identified by its ENGLISH slug (`source`). A translation is
 * published at /<locale>/<guidesSegment>/<its own slug>/ and only links,
 * hreflang and sitemap entries for languages that actually exist are emitted.
 */
import { articles } from "@/content/articles";
import { couplesPath } from "./couples";
import { christmasPath } from "./christmas";
import { valentinePath } from "./valentine";
import { newYearPath } from "./newyear";
import { dailyHubPath } from "./dailyRoute";
import { CATEGORIES, categoryPath } from "./categories";
import { translations as de } from "@/content/articles/de";
import { translations as pl } from "@/content/articles/pl";
import { translations as it } from "@/content/articles/it";
import { translations as nl } from "@/content/articles/nl";
import { translations as sv } from "@/content/articles/sv";
import { translations as ja } from "@/content/articles/ja";
import { translations as ko } from "@/content/articles/ko";
import { translations as es } from "@/content/articles/es";
import { translations as fr } from "@/content/articles/fr";
import { translations as pt } from "@/content/articles/pt";
import { translations as tr } from "@/content/articles/tr";
import type { Article, TranslatedArticle } from "@/content/articles/types";
import { games, type Game } from "@/lib/games";
import { gamesSegment } from "@/lib/gameRoute";
import { variants } from "./variants";
import { locales, localePath, type Locale } from "./i18n";
import { mergedInto } from "./indexPlan";
import rawDates from "@/data/guideDates.json";
import { cleanGuideDates, datesOn } from "./guideDates";

/** Path segment for the guides in each language: /guides/, /es/guias/, /de/ratgeber/ … */
export const guidesSegment: Record<Locale, string> = {
  en: "guides",
  es: "guias",
  pt: "guias",
  tr: "rehberler",
  fr: "guides",
  de: "ratgeber",
  it: "guide",
  pl: "poradniki",
  nl: "uitleg",
  sv: "guider",
  ja: "guides",
  ko: "guides",
};

/** Guides merged into another page (src/lib/indexPlan.ts) redirect: lists, related links and search leave them out. */
const listed = (a: LocalizedArticle) => !mergedInto(localizedArticlePath(a));

/** A guide in one language. `source` is the English slug (equal to `slug` for English). */
export type LocalizedArticle = Article & { locale: Locale; source: string };

const registry: Record<Exclude<Locale, "en">, TranslatedArticle[]> = { es, pt, tr, fr, de, pl, it, nl, sv, ja, ko };

const englishOrder = new Map(articles.map((a, i) => [a.slug, i]));

/** Pages as their files have them, dates included (Admin › Publish dates compares against these). */
const fromFiles: Record<Locale, LocalizedArticle[]> = Object.fromEntries(
  locales.map((l) => [
    l,
    l === "en"
      ? articles.filter((a) => !a.noEn).map((a) => ({ ...a, locale: l, source: a.slug }))
      : [...registry[l]]
          .filter((t) => englishOrder.has(t.source))
          .sort((a, b) => englishOrder.get(a.source)! - englishOrder.get(b.source)!)
          .map((t) => ({ ...t, locale: l })),
  ]),
) as Record<Locale, LocalizedArticle[]>;

/** Dates set in Admin › Publish dates (src/lib/guideDates.ts), laid over the files' dates page by page. */
const guideDates = cleanGuideDates(rawDates);
const byLocale: Record<Locale, LocalizedArticle[]> = Object.fromEntries(
  locales.map((l) => [l, fromFiles[l].map((a) => {
    const own = guideDates.pages[a.source]?.[l];
    return own ? { ...a, ...datesOn(a, own) } : a;
  })]),
) as Record<Locale, LocalizedArticle[]>;

/** A page's dates as written in its guide file, before Admin › Publish dates: [published, updated]. */
export function fileDates(source: string, locale: Locale): [string, string] | null {
  const a = fromFiles[locale].find((x) => x.source === source);
  return a ? [a.published, a.updated] : null;
}

/** Guides published in a language, in the English index order. */
export function localizedArticles(locale: Locale): LocalizedArticle[] {
  return byLocale[locale];
}

export function hasGuides(locale: Locale): boolean {
  return byLocale[locale].length > 0;
}

/** Languages with at least one guide. */
export function guideLocales(): Locale[] {
  return locales.filter(hasGuides);
}

export function guidesIndexPath(locale: Locale): string {
  return localePath(locale, `${guidesSegment[locale]}/`);
}

export function localizedArticlePath(a: { locale: Locale; slug: string }): string {
  return localePath(a.locale, `${guidesSegment[a.locale]}/${a.slug}/`);
}

export function findLocalizedArticle(locale: Locale, slug: string): LocalizedArticle | undefined {
  return byLocale[locale].find((a) => a.slug === slug);
}

/** The guide `source` (English slug) in `locale`, if it has been translated. */
export function translationOf(source: string, locale: Locale): LocalizedArticle | undefined {
  return byLocale[locale].find((a) => a.source === source);
}

export function localizedArticlesForGame(locale: Locale, gameId: string): LocalizedArticle[] {
  return byLocale[locale].filter((a) => a.game === gameId && listed(a));
}

/** The guides a language lists (index, search): every published guide except the merged ones. */
export function listedArticles(locale: Locale): LocalizedArticle[] {
  return byLocale[locale].filter(listed);
}

/** Games that have guides in `locale`, in the site's game order. */
export function gamesWithLocalizedGuides(locale: Locale): Game[] {
  return games.filter((g) => byLocale[locale].some((a) => a.game === g.id && listed(a)));
}

/** Paths of every existing language version of a guide (hreflang, sitemap). */
export function articleAlternates(source: string): Partial<Record<Locale, string>> {
  const out: Partial<Record<Locale, string>> = {};
  for (const l of locales) {
    const a = translationOf(source, l);
    if (a) out[l] = localizedArticlePath(a);
  }
  return out;
}

/** Paths of every guides index that exists. */
export function guidesIndexAlternates(): Partial<Record<Locale, string>> {
  return Object.fromEntries(guideLocales().map((l) => [l, guidesIndexPath(l)]));
}

/**
 * Language switcher targets on a guide page: the same guide in that language,
 * else that language's guides index, else its home page.
 */
export function articleSwitcher(source: string): Record<Locale, string> {
  return Object.fromEntries(
    locales.map((l) => {
      const a = translationOf(source, l);
      return [l, a ? localizedArticlePath(a) : hasGuides(l) ? guidesIndexPath(l) : localePath(l)];
    }),
  ) as Record<Locale, string>;
}

/** Language switcher targets on a guides index: that index, or the home page. */
export function guidesIndexSwitcher(): Record<Locale, string> {
  return Object.fromEntries(
    locales.map((l) => [l, hasGuides(l) ? guidesIndexPath(l) : localePath(l)]),
  ) as Record<Locale, string>;
}

/**
 * Related guides for an article in its language. Each English slug in `related`
 * links to its translation when there is one; otherwise to the English guide
 * (`english: true`, shown with an "(English)" label). Unknown slugs are dropped.
 */
export function relatedGuides(a: LocalizedArticle): { article: LocalizedArticle; english: boolean }[] {
  return a.related.flatMap((slug) => {
    const own = translationOf(slug, a.locale);
    if (own) return listed(own) ? [{ article: own, english: false }] : [];
    const en = translationOf(slug, "en");
    return en && listed(en) ? [{ article: en, english: a.locale !== "en" }] : [];
  });
}

const slugRe = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/**
 * Build-time checks for translations (run from generateStaticParams, so `next build`
 * fails with a clear message instead of publishing a broken page).
 */
export function validateTranslations(): void {
  const problems: string[] = [];
  const enBySlug = new Map(articles.map((a) => [a.slug, a]));
  for (const l of locales) {
    if (l === "en") continue;
    const seenSlug = new Set<string>();
    const seenSource = new Set<string>();
    for (const t of registry[l]) {
      const where = `${l}/${t.source}.ts`;
      const en = enBySlug.get(t.source);
      if (!en) problems.push(`${where}: source "${t.source}" is not an English guide slug`);
      else if (t.game !== en.game) problems.push(`${where}: game "${t.game}" must be "${en.game}" as in English`);
      if (!slugRe.test(t.slug)) problems.push(`${where}: slug "${t.slug}" must be lower-case ASCII words joined by "-"`);
      if (seenSlug.has(t.slug)) problems.push(`${where}: slug "${t.slug}" is used twice in ${l}`);
      if (seenSource.has(t.source)) problems.push(`${where}: "${t.source}" is translated twice in ${l}`);
      seenSlug.add(t.slug);
      seenSource.add(t.source);
      for (const r of t.related) {
        if (!enBySlug.has(r)) problems.push(`${where}: related "${r}" must be an English guide slug`);
      }
      // Internal links in the text must point at pages that exist.
      const text = JSON.stringify([t.answer, t.sections, t.faq]);
      for (const m of text.matchAll(/\]\((\/[^)\s"]*)\)/g)) {
        if (!internalPathExists(m[1])) problems.push(`${where}: link ${m[1]} does not exist`);
      }
    }
  }
  if (problems.length) throw new Error(`Guide translations:\n- ${problems.join("\n- ")}`);
}

/** Does a site path (game page, guide, guides index or home) exist? Used to check links in guides. */
export function internalPathExists(path: string): boolean {
  const clean = path.split("#")[0];
  if (!clean.endsWith("/")) return false;
  for (const l of locales) {
    if (clean === localePath(l)) return true;
    if (clean === guidesIndexPath(l) && hasGuides(l)) return true;
    if (games.some((g) => clean === localePath(l, `${gamesSegment[l]}/${g.slug[l]}/`))) return true;
    if (variants.some((v) => clean === localePath(l, `${gamesSegment[l]}/${v.slug[l]}/`))) return true;
    if (byLocale[l].some((a) => clean === localizedArticlePath(a))) return true;
    if (CATEGORIES.some((c) => clean === categoryPath(l, c))) return true;
    if (clean === couplesPath(l)) return true;
    if (clean === christmasPath(l) || clean === newYearPath(l) || clean === valentinePath(l)) return true;
    if (clean === dailyHubPath(l)) return true;
    if (["about/", "privacy/", "terms/", "me/"].some((p) => clean === localePath(l, p))) return true;
  }
  return false;
}
