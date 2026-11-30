import { variantImage } from "@/lib/variantImage";
import { notFound } from "next/navigation";
import { ArticleView } from "@/components/ArticleView";
import { GameView, gameAlternates } from "@/components/GameView";
import { gameOf } from "@/content/articles";
import { findGameBySlug, games, coverImage } from "@/lib/games";
import { coverUrl } from "@/lib/gameCovers";
import { gamesSegment } from "@/lib/gameRoute";
import {
  articleAlternates,
  findLocalizedArticle,
  guidesSegment,
  localizedArticles,
  validateTranslations,
} from "@/lib/guides";
import { isLocale, prefixedLocales } from "@/lib/i18n";
import { defaultGameDescription, defaultGameTitle, gameSeoFor, padDescription } from "@/lib/gameTitles";
import type { Viewport } from "next";
import { indexOnly, pageMetadata, partialMetadata, textViewport, viewport } from "@/lib/seo";
import { variantIndexIn } from "@/lib/variantIndex";
import { findVariantBySlug, parentOf, variantAlternates, variants } from "@/lib/variants";

/**
 * Localized pages one level under a section segment:
 * games (/es/juegos/<slug>/) and translated guides (/es/guias/<slug>/).
 */
type Params = Promise<{ lang: string; segment: string; slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  validateTranslations();
  return prefixedLocales.flatMap((lang) => [
    ...games.map((g) => ({ lang, segment: gamesSegment[lang], slug: g.slug[lang] })),
    ...variants.map((v) => ({ lang, segment: gamesSegment[lang], slug: v.slug[lang] })),
    ...localizedArticles(lang).map((a) => ({ lang, segment: guidesSegment[lang], slug: a.slug })),
  ]);
}

/** Guides can be pinch-zoomed; game pages keep the lock. */
export async function generateViewport({ params }: { params: Params }): Promise<Viewport> {
  const r = await resolve(params);
  return r?.kind === "guide" ? textViewport : viewport;
}

async function resolve(params: Params) {
  const { lang, segment, slug } = await params;
  if (!isLocale(lang) || lang === "en") return null;
  if (segment === gamesSegment[lang]) {
    const variant = findVariantBySlug(lang, slug);
    if (variant) return { kind: "variant" as const, lang, variant };
    const game = findGameBySlug(lang, slug);
    return game ? { kind: "game" as const, lang, game } : null;
  }
  if (segment === guidesSegment[lang]) {
    const article = findLocalizedArticle(lang, slug);
    return article ? { kind: "guide" as const, lang, article } : null;
  }
  return null;
}

export async function generateMetadata({ params }: { params: Params }) {
  const found = await resolve(params);
  if (!found) return {};
  if (found.kind === "guide") {
    const { lang, article } = found;
    return partialMetadata({
      locale: lang,
      title: article.seoTitle,
      description: article.description,
      alternates: articleAlternates(article.source),
      article: {
        published: article.published,
        updated: article.updated,
        image: coverUrl(gameOf(article).art) ?? undefined,
      },
    });
  }
  if (found.kind === "variant") {
    const { lang, variant } = found;
    return indexOnly(
      pageMetadata({
        locale: lang,
        title: `${variant.seo[lang].title} | GameLake`,
        description: padDescription(variant.seo[lang].description, lang),
        alternates: variantAlternates(variant),
        image: variantImage(variant, coverImage(parentOf(variant), lang), lang),
      }),
      lang,
      variantAlternates(variant),
      variantIndexIn(variant.id),
    );
  }
  const { lang, game } = found;
  const seo = gameSeoFor(game.id, lang);
  return indexOnly(
    pageMetadata({
      locale: lang,
      title: `${seo?.title ?? defaultGameTitle(game.name[lang], lang)} | GameLake`,
      description: seo ? padDescription(seo.description, lang) : defaultGameDescription(game.blurb[lang], lang),
      alternates: gameAlternates(game),
      image: coverImage(game, lang),
    }),
    lang,
    gameAlternates(game),
    game.indexIn,
  );
}

export default async function LocaleSectionPage({ params }: { params: Params }) {
  const found = await resolve(params);
  if (!found) notFound();
  if (found.kind === "guide") return <ArticleView article={found.article} />;
  if (found.kind === "variant")
    return <GameView locale={found.lang} game={parentOf(found.variant)} variant={found.variant} />;
  return <GameView locale={found.lang} game={found.game} />;
}
