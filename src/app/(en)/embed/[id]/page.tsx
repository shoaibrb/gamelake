import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { EmbedFrame, EMBED_BOOT } from "@/components/EmbedFrame";
import { GameBody } from "@/components/GameBody";
import { gameAlternates } from "@/components/GameView";
import { embeddableGames } from "@/lib/games";
import { locales, type Locale } from "@/lib/i18n";
import { siteUrl } from "@/lib/seo";

/**
 * /embed/<game id>/: the game alone, for other sites to put in an iframe.
 * One static page per game; language, theme and colours come from the query string.
 * Never indexed (noindex here and in public/_headers), canonical to the real game page,
 * and left out of the sitemap, llms.txt and IndexNow.
 */
type Params = Promise<{ id: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return embeddableGames().map((g) => ({ id: g.id }));
}

const find = (id: string) => embeddableGames().find((g) => g.id === id);

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const game = find((await params).id);
  if (!game) return {};
  return {
    metadataBase: new URL(siteUrl),
    title: `${game.name.en} | GameLake`,
    robots: { index: false, follow: true },
    alternates: { canonical: `${siteUrl}${gameAlternates(game).en}` },
    icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }] },
  };
}

export default async function EmbedPage({ params }: { params: Params }) {
  const game = find((await params).id);
  if (!game) notFound();
  // every language's version of the game, so the page can pick one from ?lang= in the browser
  const variants = Object.fromEntries(
    locales.map((l) => [l, <GameBody key={l} locale={l} game={game} />]),
  ) as Record<Locale, ReactNode>;
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: EMBED_BOOT }} />
      <EmbedFrame game={game} variants={variants} />
    </>
  );
}
