import { variantImage } from "@/lib/variantImage";
import { notFound } from "next/navigation";
import { GameView, gameAlternates } from "@/components/GameView";
import { findGameBySlug, games, type Game, coverImage } from "@/lib/games";
import { gameSeoFor, padDescription } from "@/lib/gameTitles";
import { indexOnly, pageMetadata } from "@/lib/seo";
import { variantIndexIn } from "@/lib/variantIndex";
import { findVariantBySlug, parentOf, validateVariants, variantAlternates, variants } from "@/lib/variants";

export const dynamicParams = false;

export function generateStaticParams() {
  validateVariants();
  return [...games.map((g) => ({ slug: g.slug.en })), ...variants.map((v) => ({ slug: v.slug.en }))];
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
  const variant = findVariantBySlug("en", slug);
  if (variant) {
    const parent = parentOf(variant);
    return indexOnly(
      pageMetadata({
        locale: "en",
        title: `${variant.seo.en.title} | GameLake`,
        description: padDescription(variant.seo.en.description, "en"),
        alternates: variantAlternates(variant),
        image: variantImage(variant, coverImage(parent, "en"), "en"),
      }),
      "en",
      variantAlternates(variant),
      variantIndexIn(variant.id),
    );
  }
  const game = findGameBySlug("en", slug);
  if (!game) return {};
  const seo = gameSeoFor(game.id, "en");
  return indexOnly(
    pageMetadata({
      locale: "en",
      title: `${seo?.title ?? gameTitle(game)} | GameLake`,
      description: padDescription(
        seo?.description ?? `${game.blurb.en} Play ${game.name.en} free in your browser on phone or desktop, no download.`,
        "en",
      ),
      alternates: gameAlternates(game),
      image: coverImage(game, "en"),
    }),
    "en",
    gameAlternates(game),
    game.indexIn,
  );
}

export default async function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const variant = findVariantBySlug("en", slug);
  if (variant) return <GameView locale="en" game={parentOf(variant)} variant={variant} />;
  const game = findGameBySlug("en", slug);
  if (!game) notFound();
  return <GameView locale="en" game={game} />;
}
