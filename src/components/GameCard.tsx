import { categoryNames, type Game } from "@/lib/games";
import { coverAlt } from "@/lib/gameCovers";
import { localePath, type Locale } from "@/lib/i18n";
import { variantCoverUrl, variantHref, type Variant } from "@/lib/variants";
import { GameArt } from "./GameArt";
import { GameTagBadge } from "./GameTagBadge";
import { IntentLink } from "./IntentLink";
import s from "./site.module.css";

export { gameHref } from "@/lib/gameRoute";
import { gameHref } from "@/lib/gameRoute";

export function GameCard({
  game,
  locale,
  badge,
  players,
  playersLabel,
  variant,
}: {
  game: Game;
  locale: Locale;
  /** show one of the game's variation pages (own name, link and cover when it has one) */
  variant?: Variant;
  badge?: string;
  /** "1–8" or "2": how many can play, shown on the cover (home page) */
  players?: string;
  /** The same in words ("2 players"), for the tooltip and screen readers */
  playersLabel?: string;
}) {
  return (
    <IntentLink href={variant ? variantHref(locale, variant) : gameHref(locale, game)} className={s.card} data-game={game.id}>
      <div className={s.thumb} data-thumb="">
        {variantCoverUrl(variant) ? (
          // eslint-disable-next-line @next/next/no-img-element -- static export
          <img src={variantCoverUrl(variant)!} alt={coverAlt(locale, variant!.name[locale])} width={720} height={720} loading="lazy" decoding="async" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <GameArt art={game.art} alt={coverAlt(locale, (variant ?? game).name[locale])} />
        )}
        {badge ? <span className={s.cardBadge}>{badge}</span> : <GameTagBadge id={game.id} playtest={game.playtest} locale={locale} className={s.cardBadge} />}
        {players && (
          <span className={s.cardPlayers} title={playersLabel} aria-label={playersLabel}>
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
      <p className={s.cardTitle}>{(variant ?? game).name[locale]}</p>
      <p className={s.cardMeta}>{categoryNames[game.category][locale]}</p>
    </IntentLink>
  );
}
