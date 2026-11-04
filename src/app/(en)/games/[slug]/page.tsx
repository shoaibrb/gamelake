import { notFound } from "next/navigation";
import { GameView, gameAlternates } from "@/components/GameView";
import { findGameBySlug, games, type Game, coverImage } from "@/lib/games";
import { gameSeoFor } from "@/lib/gameTitles";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return games.map((g) => ({ slug: g.slug.en }));
}

/**
 * The part of the title before the brand. Classic-rules games say "the Original"
 * (people search "original solitaire"); kept to about 60 characters.
 */
function gameTitle(game: Game) {
  const name = game.name.en;
  if (game.original) {
    for (const t of [`${name}: Play the Original Free Online`, `${name}: Play the Original Free`]) {
      if (t.length <= 60) return t;
    }
  }
  return `${name}: play free online`;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = findGameBySlug("en", slug);
  if (!game) return {};
  const seo = gameSeoFor(game.id, "en");
  return pageMetadata({
    locale: "en",
    title: `${seo?.title ?? gameTitle(game)} | GameLake`,
    description:
      seo?.description ??
      `${game.blurb.en} Play ${game.name.en} free in your browser on phone or desktop, no download.`,
    alternates: gameAlternates(game),
    image: coverImage(game, "en"),
  });
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = findGameBySlug("en", slug);
  if (!game) notFound();
  return <GameView locale="en" game={game} />;
}
