import { notFound } from "next/navigation";
import { GameView, gameAlternates } from "@/components/GameView";
import { findGameBySlug, games } from "@/lib/games";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return games.map((g) => ({ slug: g.slug.en }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = findGameBySlug("en", slug);
  if (!game) return {};
  return pageMetadata({
    locale: "en",
    title: `${game.name.en}: play free online | GameLake`,
    description: `${game.blurb.en} Play ${game.name.en} free in your browser on phone or desktop, no download.`,
    alternates: gameAlternates(game),
  });
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = findGameBySlug("en", slug);
  if (!game) notFound();
  return <GameView locale="en" game={game} />;
}
