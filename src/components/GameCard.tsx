import Link from "next/link";
import { categoryNames, gamesSegment, type Game, coverAlt, playtestLabel } from "@/lib/games";
import { localePath, type Locale } from "@/lib/i18n";
import { GameArt } from "./GameArt";
import s from "./site.module.css";

export function gameHref(locale: Locale, game: Game) {
  return localePath(locale, `${gamesSegment[locale]}/${game.slug[locale]}/`);
}

export function GameCard({
  game,
  locale,
  badge,
  players,
}: {
  game: Game;
  locale: Locale;
  badge?: string;
  /** "1–8": how many can play, shown on the cover (home page) */
  players?: string;
}) {
  return (
    <Link href={gameHref(locale, game)} className={s.card}>
      <div className={s.thumb}>
        <GameArt art={game.art} alt={coverAlt(locale, game.name[locale])} />
        {(badge ?? (game.playtest ? playtestLabel[locale] : undefined)) && <span className={s.cardBadge}>{badge ?? playtestLabel[locale]}</span>}
        {players && (
          <span className={s.cardPlayers}>
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
              <circle cx="9" cy="8" r="3.5" />
              <path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6" />
              <circle cx="17" cy="9" r="2.5" />
              <path d="M16 14c3 0 5 2 5 5" />
            </svg>
            {players}
          </span>
        )}
      </div>
      <p className={s.cardTitle}>{game.name[locale]}</p>
      <p className={s.cardMeta}>{categoryNames[game.category][locale]}</p>
    </Link>
  );
}
