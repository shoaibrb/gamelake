import Link from "next/link";
import { categoryNames, gamesSegment, type Game, coverAlt } from "@/lib/games";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { GameArt } from "./GameArt";
import s from "./site.module.css";

export function gameHref(locale: Locale, game: Game) {
  return localePath(locale, `${gamesSegment[locale]}/${game.slug[locale]}/`);
}

export function GameCard({
  game,
  locale,
  badge,
}: {
  game: Game;
  locale: Locale;
  badge?: string;
}) {
  return (
    <Link href={gameHref(locale, game)} className={s.card}>
      <div className={s.thumb}>
        <GameArt art={game.art} alt={coverAlt(locale, game.name[locale])} />
        {badge && <span className={s.cardBadge}>{badge}</span>}
        {game.original && (
          <span className={s.originalRibbon}>
            {getDictionary(locale).original}
          </span>
        )}
      </div>
      <p className={s.cardTitle}>{game.name[locale]}</p>
      <p className={s.cardMeta}>{categoryNames[game.category][locale]}</p>
    </Link>
  );
}
