import { GameIdProvider } from "@/games/shared/SponsorContext";
import { ScenePackProvider } from "@/games/shared/scenePack";
import { scenePack } from "@/games/shared/scenePackServer";
import { CoachProvider } from "@/games/shared/Coach";
import type { Game } from "@/lib/games";
import { games } from "@/lib/games";
import { coverAlt, coverUrl } from "@/lib/gameCovers";
import { gamesSegment } from "@/lib/gameRoute";
import { byPopularity } from "@/lib/popular";
import { GameOff, type OffPick } from "./GameOff";
import { CopyGuard } from "./CopyGuard";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { guideSet } from "@/content/guides";
import { quickStart } from "@/content/quickstart";
import { GameArt } from "./GameArt";
import { isDeck } from "@/games/couples/registry";
import { GameSwitch } from "./GameSwitch";
import { GameLoading } from "./GameLoading";
import lw from "./gameLoading.module.css";
import s from "./site.module.css";
import type { Variant } from "@/lib/variants";

/**
 * The game itself (with its short first-time "How to play" card), as shown inside the
 * player on the game page and inside the embed frame. A server component: each page
 * only loads the code of the one game it renders.
 */
export function GameBody({ locale, game, variant }: { locale: Locale; game: Game; variant?: Variant }) {
  const t = getDictionary(locale);
  const gs = guideSet(locale);
  const guide = gs.games[variant ? variant.id : game.id] ?? gs.games[game.id];
  const v = variant?.id;
  // three games to offer if this one is switched off for repairs (admin › Health): same category first
  const picks: OffPick[] = byPopularity(games.filter((g) => g.id !== game.id && !g.playtest))
    .sort((a, b) => Number(b.category === game.category) - Number(a.category === game.category))
    .slice(0, 3)
    .map((g) => ({
      id: g.id,
      name: g.name[locale],
      href: localePath(locale, `${gamesSegment[locale]}/${g.slug[locale]}/`),
      cover: coverUrl(g.art),
      alt: coverAlt(locale, g.name[locale]),
    }));
  const steps = quickStart(locale, v ?? game.id, game.id) ?? guide?.howTo.slice(0, 3);
  const title = variant ? variant.name[locale] : game.name[locale];
  return (
    <GameIdProvider id={game.id}>
    <ScenePackProvider pack={scenePack(game.id, v)}>
    <CoachProvider
      locale={locale}
      coach={
        guide
          ? {
              id: v ?? game.id,
              title,
              kicker: gs.labels.howToPlay.replace(/\?$/, ""),
              // three short lines for the first-time card; the full guide stays on the page
              steps: steps ?? [],
            }
          : null
      }
    >
      <GameOff id={game.id} locale={locale} picks={picks}>
      <CopyGuard locale={locale} id={game.id} name={title} path={localePath(locale, `${gamesSegment[locale]}/${game.slug[locale]}/`)}>
      <div className={lw.wrap}>
      <GameSwitch
        id={game.id}
        locale={locale}
        v={v}
        deck={isDeck(game.id)}
        fallback={
        <div className={s.stage}>
          <div className={s.stageArt}>
            <GameArt art={game.art} alt={coverAlt(locale, game.name[locale])} />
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
        }
      />
      <GameLoading id={game.id} locale={locale} name={title} cover={coverUrl(game.art)} alt={coverAlt(locale, title)} tip={steps?.[0]} />
      </div>
      </CopyGuard>
      </GameOff>
    </CoachProvider>
    </ScenePackProvider>
    </GameIdProvider>
  );
}
