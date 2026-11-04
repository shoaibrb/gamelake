import { categoryNames, coverUrl, games } from "@/lib/games";
import { localizedArticlePath, localizedArticles } from "@/lib/guides";
import { isLocale, locales } from "@/lib/i18n";
import { gameHref } from "@/components/GameCard";
import type { SearchIndex } from "@/lib/search";
import { parentOf, variantHref, variants } from "@/lib/variants";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((l) => ({ file: `${l}.json` }));
}

/**
 * /search-index/<locale>.json: the small index the header search box loads the
 * first time it is focused (games, plus guide titles), built at export time.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const locale = file.replace(/\.json$/, "");
  if (!isLocale(locale)) return new Response("Not found", { status: 404 });
  const names = Object.fromEntries(games.map((g) => [g.id, g.name[locale]]));
  const index: SearchIndex = {
    games: [
      ...games.map((g) => ({
        name: g.name[locale],
        en: g.name.en,
        slug: g.slug[locale],
        cat: categoryNames[g.category][locale],
        href: gameHref(locale, g),
        cover: coverUrl(g.art),
        ...(g.daily ? { daily: 1 as const } : {}),
      })),
      // variation pages ("spider 4 suits", "sopa de letras para niños") after the games themselves
      ...variants.map((v) => {
        const g = parentOf(v);
        return {
          name: v.name[locale],
          en: v.name.en,
          slug: v.slug[locale],
          cat: categoryNames[g.category][locale],
          href: variantHref(locale, v),
          cover: coverUrl(g.art),
        };
      }),
    ],
    guides: localizedArticles(locale).map((a) => ({
      title: a.title,
      game: names[a.game] ?? "",
      href: localizedArticlePath(a),
    })),
  };
  return new Response(JSON.stringify(index), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}
