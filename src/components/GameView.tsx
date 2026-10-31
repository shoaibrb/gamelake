import Link from "next/link";
import { categoryNames, games, gamesSegment, type Game } from "@/lib/games";
import { getDictionary, locales, localePath, type Locale } from "@/lib/i18n";
import { Minesweeper } from "@/games/minesweeper/Minesweeper";
import { Sudoku } from "@/games/sudoku/Sudoku";
import { WordSearch } from "@/games/wordsearch/WordSearch";
import { TicTacToe } from "@/games/tictactoe/TicTacToe";
import { Connect4 } from "@/games/connect4/Connect4";
import { Snake } from "@/games/snake/Snake";
import { Chess } from "@/games/chess/Chess";
import { Checkers } from "@/games/checkers/Checkers";
import { Dominoes } from "@/games/dominoes/Dominoes";
import { Crossword } from "@/games/crossword/Crossword";
import { Solitaire } from "@/games/solitaire/Solitaire";
import { Spider } from "@/games/spider/Spider";
import { FreeCell } from "@/games/freecell/FreeCell";
import { Mahjong } from "@/games/mahjong/Mahjong";
import { G2048 } from "@/games/g2048/G2048";
import { BlockPuzzle } from "@/games/blockpuzzle/BlockPuzzle";
import { Jigsaw } from "@/games/jigsaw/Jigsaw";
import { Nonograms } from "@/games/nonograms/Nonograms";
import { Battleship } from "@/games/battleship/Battleship";
import { BubbleShooter } from "@/games/bubbleshooter/BubbleShooter";
import { WordGuess } from "@/games/wordguess/WordGuess";
import { Reversi } from "@/games/reversi/Reversi";
import { Ludo } from "@/games/ludo/Ludo";
import { WaterSort } from "@/games/watersort/WaterSort";
import { GameArt } from "./GameArt";
import { CoachProvider } from "@/games/shared/Coach";
import { PlayerFrame } from "./PlayerFrame";
import { Leaderboard } from "./Leaderboard";
import { PageTracker } from "./PageTracker";
import { guideSet } from "@/content/guides";
import { guideStrings } from "@/lib/guideStrings";
import { localizedArticlePath, localizedArticlesForGame } from "@/lib/guides";
import { coverUrl } from "@/lib/games";
import { hreflang } from "@/lib/i18n";
import { siteUrl } from "@/lib/seo";
import { gameHref } from "./GameCard";
import { SiteShell } from "./SiteShell";
import s from "./site.module.css";

export function gameAlternates(game: Game) {
  return Object.fromEntries(
    locales.map((l) => [
      l,
      localePath(l, `${gamesSegment[l]}/${game.slug[l]}/`),
    ]),
  ) as Record<Locale, string>;
}

export function GameView({ locale, game }: { locale: Locale; game: Game }) {
  const t = getDictionary(locale);
  const next = games.filter((g) => g.id !== game.id).slice(0, 6);
  const gs = guideSet(locale);
  const guide = gs.games[game.id];
  // Strategy guides published in this language (none: no panel).
  const articles = localizedArticlesForGame(locale, game.id);
  const url = `${siteUrl}${gameAlternates(game)[locale]}`;
  const cover = coverUrl(game.art);
  // Structured data: the game itself, its FAQ and the breadcrumb trail.
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "VideoGame",
      name: game.name[locale],
      description: guide?.intro ?? game.blurb[locale],
      url,
      inLanguage: hreflang[locale],
      genre: categoryNames[game.category][locale],
      gamePlatform: ["Web browser", "Mobile web"],
      applicationCategory: "Game",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
      ...(cover ? { image: `${siteUrl}${cover}` } : {}),
      publisher: { "@type": "Organization", name: "GameLake", url: siteUrl },
    },
    ...(guide?.faq.length
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: guide.faq.map(([q, a]) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
          },
        ]
      : []),
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "GameLake",
          item: `${siteUrl}${localePath(locale)}`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: game.name[locale],
          item: url,
        },
      ],
    },
  ];

  return (
    <SiteShell locale={locale} alternates={gameAlternates(game)} compact>
      <main className={s.main}>
        <div className={s.gameLayout}>
          <div className={s.gameMain}>
            <Link href={localePath(locale)} className={s.back}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 5 L8 12 L15 19" />
              </svg>
              {t.backToGames}
            </Link>
            <PlayerFrame locale={locale}>
              <CoachProvider
                locale={locale}
                coach={
                  guide
                    ? {
                        id: game.id,
                        title: game.name[locale],
                        kicker: gs.labels.howToPlay.replace(/\?$/, ""),
                        steps: guide.howTo,
                      }
                    : null
                }
              >
                {game.id === "minesweeper" ? (
                  <Minesweeper locale={locale} />
                ) : game.id === "sudoku" ? (
                  <Sudoku locale={locale} />
                ) : game.id === "wordsearch" ? (
                  <WordSearch locale={locale} />
                ) : game.id === "tictactoe" ? (
                  <TicTacToe locale={locale} />
                ) : game.id === "connect4" ? (
                  <Connect4 locale={locale} />
                ) : game.id === "snake" ? (
                  <Snake locale={locale} />
                ) : game.id === "reversi" ? (
                  <Reversi locale={locale} />
                ) : game.id === "chess" ? (
                  <Chess locale={locale} />
                ) : game.id === "checkers" ? (
                  <Checkers locale={locale} />
                ) : game.id === "dominoes" ? (
                  <Dominoes locale={locale} />
                ) : game.id === "solitaire" ? (
                  <Solitaire locale={locale} />
                ) : game.id === "spider" ? (
                  <Spider locale={locale} />
                ) : game.id === "freecell" ? (
                  <FreeCell locale={locale} />
                ) : game.id === "mahjong" ? (
                  <Mahjong locale={locale} />
                ) : game.id === "jigsaw" ? (
                  <Jigsaw locale={locale} />
                ) : game.id === "2048" ? (
                  <G2048 locale={locale} />
                ) : game.id === "bubbleshooter" ? (
                  <BubbleShooter locale={locale} />
                ) : game.id === "watersort" ? (
                  <WaterSort locale={locale} />
                ) : game.id === "blockpuzzle" ? (
                  <BlockPuzzle locale={locale} />
                ) : game.id === "nonograms" ? (
                  <Nonograms locale={locale} />
                ) : game.id === "battleship" ? (
                  <Battleship locale={locale} />
                ) : game.id === "ludo" ? (
                  <Ludo locale={locale} />
                ) : game.id === "crossword" ? (
                  <Crossword locale={locale} />
                ) : game.id === "wordguess" ? (
                  <WordGuess locale={locale} />
                ) : (
                  <div className={s.stage}>
                    <div className={s.stageArt}>
                      <GameArt art={game.art} />
                    </div>
                    <div className={s.stageMessage}>
                      <span className={s.badge}>
                        {t.comingSoon.toUpperCase()}
                      </span>
                      <p style={{ margin: 0, maxWidth: 420 }}>
                        {t.comingSoonBody}
                      </p>
                    </div>
                  </div>
                )}
              </CoachProvider>
            </PlayerFrame>
            <div>
              <div className={s.titleRow}>
                <h1 className={s.gameTitle}>{game.name[locale]}</h1>
                {game.original && (
                  <span className={s.originalTag}>{t.original}</span>
                )}
              </div>
              <p className={s.muted}>
                {categoryNames[game.category][locale]} · {game.blurb[locale]}
              </p>
              {guide && <p className={s.intro}>{guide.intro}</p>}
            </div>
            <Leaderboard locale={locale} game={game.id} />
            <PageTracker page={game.id} locale={locale} game />
            {guide ? (
              <>
                <section className={s.panel}>
                  <h2>{gs.labels.howToPlay}</h2>
                  <ol className={s.steps}>
                    {guide.howTo.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ol>
                </section>
                <section className={s.panel}>
                  <h2>{gs.labels.tips}</h2>
                  <ul className={s.tips}>
                    {guide.tips.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </section>
                {articles.length > 0 && (
                  <section className={s.panel}>
                    <h2>{guideStrings[locale].guides}</h2>
                    <ul className={s.tips}>
                      {articles.map((a) => (
                        <li key={a.slug}>
                          <Link href={localizedArticlePath(a)}>{a.title}</Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
                <section className={s.panel}>
                  <h2>{gs.labels.faq}</h2>
                  {guide.faq.map(([q, a]) => (
                    <details key={q} className={s.faq}>
                      <summary>{q}</summary>
                      <p>{a}</p>
                    </details>
                  ))}
                </section>
              </>
            ) : (
              <section className={s.panel}>
                <h2>{t.howToPlay}</h2>
                <p className={s.muted}>{game.blurb[locale]}</p>
              </section>
            )}
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
              }}
            />
          </div>
          <aside className={s.aside} aria-label={t.trending}>
            <h2 className={s.sectionTitle} style={{ fontSize: 22 }}>
              {t.trending}
            </h2>
            {next.map((g) => (
              <Link key={g.id} href={gameHref(locale, g)} className={s.row}>
                <span className={s.rowThumb}>
                  <GameArt art={g.art} />
                </span>
                <span>
                  <strong style={{ display: "block", fontSize: 15 }}>
                    {g.name[locale]}
                  </strong>
                  <span className={s.muted} style={{ fontSize: 12 }}>
                    {categoryNames[g.category][locale]}
                  </span>
                </span>
              </Link>
            ))}
          </aside>
        </div>
      </main>
    </SiteShell>
  );
}
