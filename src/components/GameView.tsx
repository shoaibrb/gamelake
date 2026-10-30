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
import { Crossword } from "@/games/crossword/Crossword";
import { GameArt } from "./GameArt";
import { Leaderboard } from "./Leaderboard";
import { PageTracker } from "./PageTracker";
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
            <div className={s.player} data-player>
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
              ) : game.id === "chess" ? (
                <Chess locale={locale} />
              ) : game.id === "crossword" ? (
                <Crossword locale={locale} />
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
            </div>
            <div>
              <h1 className={s.gameTitle}>{game.name[locale]}</h1>
              <p className={s.muted}>
                {categoryNames[game.category][locale]} · {game.blurb[locale]}
              </p>
            </div>
            <Leaderboard locale={locale} game={game.id} />
            <PageTracker page={game.id} locale={locale} game />
            <section className={s.panel}>
              <h2>{t.howToPlay}</h2>
              <p className={s.muted}>{game.blurb[locale]}</p>
            </section>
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
