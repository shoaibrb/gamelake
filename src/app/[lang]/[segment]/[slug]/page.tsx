import { notFound } from "next/navigation";
import { GameView, gameAlternates } from "@/components/GameView";
import { findGameBySlug, games, gamesSegment } from "@/lib/games";
import { isLocale, prefixedLocales } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

type Params = Promise<{ lang: string; segment: string; slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return prefixedLocales.flatMap((lang) => games.map((g) => ({ lang, segment: gamesSegment[lang], slug: g.slug[lang] })));
}

async function resolve(params: Params) {
  const { lang, segment, slug } = await params;
  if (!isLocale(lang) || segment !== gamesSegment[lang]) return null;
  const game = findGameBySlug(lang, slug);
  return game ? { lang, game } : null;
}

export async function generateMetadata({ params }: { params: Params }) {
  const found = await resolve(params);
  if (!found) return {};
  const { lang, game } = found;
  return pageMetadata({
    locale: lang,
    title: `${game.name[lang]} | GameLake`,
    description: game.blurb[lang],
    alternates: gameAlternates(game),
  });
}

export default async function LocaleGamePage({ params }: { params: Params }) {
  const found = await resolve(params);
  if (!found) notFound();
  return <GameView locale={found.lang} game={found.game} />;
}
