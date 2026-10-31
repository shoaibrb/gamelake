import Link from "next/link";
import {
  articlePath,
  articles,
  articlesForGame,
  gamesWithGuides,
  guidesPath,
} from "@/content/articles";
import { siteUrl } from "@/lib/seo";
import { englishOnlyAlternates } from "./ArticleView";
import { GameArt } from "./GameArt";
import { gameHref } from "./GameCard";
import { SiteShell } from "./SiteShell";
import g from "./guides.module.css";

export const guidesIndexTitle = "Game guides: rules, setup and how to win";
export const guidesIndexDescription =
  "Plain-English guides to Chess, Checkers, Solitaire, Sudoku, Ludo, Reversi, Nonograms, Word Guess, Water Sort and more: rules, setup and how to win.";

export function GuidesIndexView() {
  const url = `${siteUrl}${guidesPath}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: guidesIndexTitle,
      description: guidesIndexDescription,
      url,
      inLanguage: "en",
      publisher: { "@type": "Organization", name: "GameLake", url: siteUrl },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: articles.map((a, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${siteUrl}${articlePath(a)}`,
          name: a.title,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "GameLake",
          item: `${siteUrl}/`,
        },
        { "@type": "ListItem", position: 2, name: "Guides", item: url },
      ],
    },
  ];
  return (
    <SiteShell locale="en" alternates={englishOnlyAlternates(guidesPath)}>
      <main className={g.main}>
        <div className={g.indexHead}>
          <nav aria-label="Breadcrumb" className={g.crumbs}>
            <Link href="/">GameLake</Link>
            <span aria-hidden="true">›</span>
            <span aria-current="page">Guides</span>
          </nav>
          <h1 className={g.title}>Game guides</h1>
          <p className={g.answer}>
            Short, clear guides to the classic games on GameLake: how to set
            them up, what the rules really say, and the strategies that win.
            Every guide has diagrams and a button to try it straight away.
          </p>
        </div>
        {gamesWithGuides().map((game) => (
          <section
            key={game.id}
            className={g.group}
            aria-labelledby={`g-${game.id}`}
          >
            <div className={g.groupHead}>
              <span className={g.groupArt}>
                <GameArt art={game.art} />
              </span>
              <h2 id={`g-${game.id}`}>{game.name.en}</h2>
              <Link href={gameHref("en", game)} className={g.groupPlay}>
                Play free
              </Link>
            </div>
            <ul className={g.cards}>
              {articlesForGame(game.id).map((a) => (
                <li key={a.slug}>
                  <Link href={articlePath(a)} className={g.card}>
                    <strong>{a.title}</strong>
                    <span>{a.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </main>
    </SiteShell>
  );
}
