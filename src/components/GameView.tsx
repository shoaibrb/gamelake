import { IntentLink as Link } from "@/components/IntentLink";
import { orgRef } from "@/lib/orgSchema";
import { SponsorButton } from "./SponsorButton";
import { GameTagBadge } from "./GameTagBadge";
import { categoryNames, games, type Game, coverImage } from "@/lib/games";
import { gamesSegment } from "@/lib/gameRoute";
import { coverAlt } from "@/lib/gameCovers";
import { getDictionary, locales, localePath, type Locale } from "@/lib/i18n";
import { GameArt } from "./GameArt";
import { GameBody } from "./GameBody";
import { PlayerFrame } from "./PlayerFrame";
import { OfflineDownloadButton } from "./Offline";
import { ReportProblemButton, ReportProblemHost } from "./ReportProblem";
import { GameAd } from "./GuideAd";
import { gameName } from "@/lib/gameNames";
import { DAILY_IDS } from "@/games/shared/dailies";
import { reportStrings } from "@/lib/reportStrings";
import { creditStrings } from "@/lib/developerStrings";
import { Leaderboard } from "./Leaderboard";
import { boardWords } from "@/lib/boardWords";
import { PageTracker } from "./PageTracker";
import { LangSuggest } from "./LangSuggest";
import { guideSet } from "@/content/guides";
import { guideStrings } from "@/lib/guideStrings";
import { localizedArticlePath, localizedArticlesForGame } from "@/lib/guides";
import { coverUrl } from "@/lib/gameCovers";
import { hreflang } from "@/lib/i18n";
import { siteUrl } from "@/lib/seo";
import { gameHref } from "@/lib/gameRoute";
import { SiteShell } from "./SiteShell";
import { categoryPath } from "@/lib/categories";
import { footballNav, footballPath, isFootball } from "@/lib/footballHub";
import { homeHubs } from "@/lib/homeHubs";
import { coupleIds } from "@/lib/coupleGames";

/** Couples games have no winner: their tips heading says so. */
const TIPS_TOGETHER: Record<Locale, string> = {
  en: "Tips for a great game",
  es: "Consejos para una gran partida",
  pt: "Dicas para uma ótima partida",
  tr: "Keyifli bir oyun için ipuçları",
  fr: "Astuces pour une partie réussie",
  de: "Tipps für ein schönes Spiel",
  it: "Consigli per una bella partita",
  pl: "Wskazówki na udaną grę",
  nl: "Tips voor een topspel",
  sv: "Tips för ett riktigt bra spel",
  ja: "もっと楽しむコツ",
  ko: "더 재미있게 하는 팁",
};
const TOGETHER = new Set<string>([...coupleIds, "thisorthat", "drawtogether"]);
import s from "./site.module.css";
import gp from "./gamePage.module.css";
import { gamePageStrings } from "@/lib/gamePageStrings";
import { wallStrings } from "@/lib/wallStrings";
import { byPopularity } from "@/lib/popular";
import { newGameIds } from "@/lib/newGames";
import { dailyHubPath } from "@/lib/dailyRoute";
import { TABLE_GAMES } from "@/games/shared/tableProtocol";
import { LOCAL_PLAY } from "@/lib/localPlay";
import { TWO_PLUS } from "@/lib/homeSpotlight";
import { hasBoards } from "@/lib/boardGames";
import { variantAlternates, variantCoverUrl, variantHref, variantsOf, type Variant } from "@/lib/variants";

/** Heading of the row of links to a game's variations (and back to the game). */
const otherWays: Record<Locale, string> = {
  en: "Ways to play",
  es: "Modalidades",
  pt: "Modalidades",
  tr: "Oyun türleri",
  fr: "Variantes",
  de: "Spielvarianten",
  it: "Modi di giocare",
  pl: "Inne sposoby gry",
  nl: "Manieren om te spelen",
  sv: "Sätt att spela",
  ja: "遊び方いろいろ",
  ko: "플레이 방법",
};

export function gameAlternates(game: Game) {
  return Object.fromEntries(
    locales.map((l) => [
      l,
      localePath(l, `${gamesSegment[l]}/${game.slug[l]}/`),
    ]),
  ) as Record<Locale, string>;
}

export function GameView({ locale, game, variant }: { locale: Locale; game: Game; variant?: Variant }) {
  const t = getDictionary(locale);
  const gs = guideSet(locale);
  const vCover = variantCoverUrl(variant);
  const baseCover = coverImage(game, locale);
  const ownCover = vCover && baseCover ? { ...baseCover, url: vCover, alt: coverAlt(locale, variant!.name[locale]) } : baseCover;
  // a variation page (e.g. Spider 4 suits) has its own name, pitch, guide and URL; the rest is the game's
  const name = variant ? variant.name[locale] : game.name[locale];
  // football games sit under the football hub (footballHub.ts); the rest under their category
  const crumbPath = isFootball(game.id) ? footballPath(locale) : categoryPath(locale, game.category);
  const crumbName = isFootball(game.id) ? footballNav[locale] : getDictionary(locale).footer.cats[game.category];
  const blurb = variant ? variant.blurb[locale] : game.blurb[locale];
  const guide = gs.games[variant ? variant.id : game.id];
  const alternates = variant ? variantAlternates(variant) : gameAlternates(game);
  const siblings = variantsOf(game.id);
  // Strategy guides published in this language (none: no panel).
  const articles = localizedArticlesForGame(locale, game.id);
  const url = `${siteUrl}${alternates[locale]}`;
  const cover = vCover ?? coverUrl(game.art);
  // players, as the home page counts them: online seats, same-device play, solo unless it needs two
  const tables = TABLE_GAMES as Record<string, { seats: { min?: number; max: number } }>;
  const online = !!tables[game.id];
  const local = game.category === "couples" || LOCAL_PLAY.has(game.id);
  const maxP = Math.max(online ? tables[game.id].seats.max : 1, local ? 2 : 1);
  const minP = game.category === "couples" || TWO_PLUS.has(game.id) ? 2 : 1;
  const seats = wallStrings[locale].seats(minP, maxP);
  // Structured data: the game itself, its FAQ and the breadcrumb trail.
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "VideoGame",
      name,
      description: guide?.intro ?? blurb,
      url,
      inLanguage: hreflang[locale],
      genre: categoryNames[game.category][locale],
      gamePlatform: ["Web browser", "Mobile web"],
      applicationCategory: "Game",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
      numberOfPlayers: { "@type": "QuantitativeValue", minValue: minP, maxValue: maxP },
      playMode: maxP > 1 ? (minP > 1 ? "MultiPlayer" : ["SinglePlayer", "MultiPlayer"]) : "SinglePlayer",
      ...(cover ? { image: `${siteUrl}${cover}` } : {}),
      publisher: orgRef,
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
          name: crumbName,
          item: `${siteUrl}${crumbPath}`,
        },
        ...(variant
          ? [
              {
                "@type": "ListItem",
                position: 3,
                name: game.name[locale],
                item: `${siteUrl}${gameAlternates(game)[locale]}`,
              },
            ]
          : []),
        {
          "@type": "ListItem",
          position: variant ? 4 : 3,
          name,
          item: url,
        },
      ],
    },
  ];

  // covers beside and under the game: same kind first (most played), then the most played of the rest
  const pool = byPopularity(games.filter((g) => g.id !== game.id && !g.playtest));
  // football games show the other football games first, and "See all" goes to the football hub (30 Nov 2026)
  const football = isFootball(game.id);
  const sameKind = (g: Game) => (football ? isFootball(g.id) : g.category === game.category);
  const near = [...pool.filter(sameKind), ...pool.filter((g) => !sameKind(g))];
  // the 300×250 spot shows first: on football pages it holds the other football games
  const side = football ? near.slice(6, 15) : near.slice(0, 9);
  const inRect = football ? near.slice(0, 6) : near.slice(9, 15);
  const wall = pool.filter((g) => !side.includes(g) && !inRect.includes(g)).slice(0, 10);
  const freshIds = newGameIds();
  const fresh = new Set(freshIds.slice(0, 10));
  const newest = freshIds.map((id) => pool.find((g) => g.id === id)).filter((g): g is Game => !!g);
  // the rail: more of the same kind (the mockup's "More sports games"), else the newest games
  const more = near.slice(15).filter((g) => !wall.includes(g) && g.category === game.category);
  const sky = (more.length >= 8 ? more : [...more, ...newest.filter((g) => !more.includes(g)), ...pool.filter((g) => !more.includes(g) && !newest.includes(g) && !wall.includes(g) && !side.includes(g) && !inRect.includes(g))]).slice(0, 8);
  const left = pool.filter((g) => !side.includes(g) && !inRect.includes(g) && !wall.includes(g) && !sky.includes(g)).slice(0, 4);
  const dailies = DAILY_IDS.slice(0, 3).map((id) => gameName(id, locale)).join(", ");
  const ad = guideStrings[locale].advertisement;
  const p = gamePageStrings[locale];
  const w = wallStrings[locale];

  const tile = (g: Game) => (
    <Link key={g.id} href={gameHref(locale, g)} className={gp.tile} data-game={g.id} data-thumb="">
      <GameArt art={g.art} alt={coverAlt(locale, g.name[locale])} />
      {fresh.has(g.id) && <span className={gp.newTag}>{w.newTag}</span>}
      <span className={gp.name} aria-hidden="true">{g.name[locale]}</span>
    </Link>
  );

  return (
    <SiteShell locale={locale} alternates={alternates} compact>
      <main className={`${s.main} ${s.mainHome}`} data-gl-game={game.id}>
        <div className={gp.top} data-game-layout>
          {/* first child: TableChat measures it to dock talk games' chat in the side column beside it */}
          <div className={gp.play} data-bleed="">
            <PlayerFrame
              locale={locale}
              appExtra={
                <>
                  <OfflineDownloadButton locale={locale} game={game} place="bar" />
                </>
              }
            >
              <GameBody locale={locale} game={game} variant={variant} />
            </PlayerFrame>
          </div>
          {/* very wide screens: a slim column left of the game, ad spot 160×600 (p4), covers while it's off */}
          <aside className={gp.left} aria-label={p.playNext}>
            <GameAd slot="p4" locale={locale} label={ad}>
              <div className={gp.leftCovers}>{left.map(tile)}</div>
            </GameAd>
          </aside>
          <aside className={gp.side} aria-label={p.playNext} data-game-side="">
            {/* talk games dock their table chat here, above the covers, on wide screens (TableChat) */}
            <div id="gl-chat-dock" className={s.chatDock} />
            <div className={gp.sideHead}>
              <h2>{p.playNext}</h2>
              {football ? (
                <Link href={footballPath(locale)}>{homeHubs[locale].allFootball}</Link>
              ) : (
                <Link href={categoryPath(locale, game.category)}>{w.seeAll}</Link>
              )}
            </div>
            {/* ad spot 300×250 (p1): GameLake's own covers until Admin › Ads switches it on */}
            <div className={`${gp.spot} ${gp.spotRect}`}>
              <GameAd slot="p1" locale={locale} label={ad}>
                <div className={gp.grid3}>{inRect.map(tile)}</div>
              </GameAd>
            </div>
            <div className={gp.grid3}>{side.map(tile)}</div>
          </aside>
          <div className={gp.title}>
            {ownCover && (
              // the game's own picture, so search engines show this game's cover for this page
              // eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer
              <img className={gp.cover} src={ownCover.url} alt={ownCover.alt} width={ownCover.width} height={ownCover.height} decoding="async" />
            )}
            <div className={gp.head}>
              <nav className={gp.crumbs} aria-label={guideStrings[locale].breadcrumb}>
                <Link href={localePath(locale)}>GameLake</Link> ›{" "}
                <Link href={crumbPath}>{crumbName}</Link>
                {variant && (
                  <>
                    {" "}› <Link href={gameAlternates(game)[locale]}>{game.name[locale]}</Link>
                  </>
                )}
              </nav>
              <h1 className={gp.h1}>
                {name}
                <GameTagBadge id={game.id} playtest={game.playtest} locale={locale} className={s.playtestBadge} />
              </h1>
              <p className={gp.meta}>
                {seats}
                {online ? ` · ${w.online}` : ""}
                {game.daily ? ` · ${p.daily}` : ""}
                {` · ${p.langsVal(locales.length)}`}
              </p>
            </div>
            {/* Download, the report flag, then the sponsor's button while a deal runs (it joins at the end) */}
            <div className={gp.acts}>
              <OfflineDownloadButton locale={locale} game={game} place="title" />
              <ReportProblemButton label={reportStrings[locale].button} />
              <SponsorButton locale={locale} gameId={game.id} />
            </div>
            {(game.credit || siblings.length > 0) && (
              <div className={gp.below}>
                {game.credit && (
                  <p className={s.muted} style={{ margin: "12px 0 0" }}>
                    {creditStrings[locale].madeBy}{" "}
                    {game.credit.url ? (
                      <a href={game.credit.url} target="_blank" rel="noopener">
                        {game.credit.name}
                      </a>
                    ) : (
                      game.credit.name
                    )}
                  </p>
                )}
                {siblings.length > 0 && (
                  <nav className={s.variants} aria-label={otherWays[locale]}>
                    <span className={s.variantsLabel}>{otherWays[locale]}</span>
                    <Link href={gameAlternates(game)[locale]} className={s.variantPill} aria-current={variant ? undefined : "page"}>
                      {game.name[locale]}
                    </Link>
                    {siblings.map((v) => (
                      <Link key={v.id} href={variantHref(locale, v)} className={s.variantPill} aria-current={variant?.id === v.id ? "page" : undefined}>
                        {v.name[locale]}
                      </Link>
                    ))}
                  </nav>
                )}
              </div>
            )}
          </div>
        </div>

        <section className={gp.wall} aria-labelledby="gl-also">
          <h2 id="gl-also" className={gp.wallHead}>
            {p.alsoPlayed}
          </h2>
          {wall.map(tile)}
        </section>

        {/* ad spot 728×90 (p2), computers only: the daily banner until ads run on game pages */}
        <div className={`${gp.spot} ${gp.spotLeader} ${gp.leader}`}>
          <GameAd slot="p2" locale={locale} label={ad}>
            <Link href={dailyHubPath(locale)} className={gp.daily}>
              {p.dailyBanner(dailies)} <b>{p.dailyGo} →</b>
            </Link>
          </GameAd>
        </div>

        <div className={gp.cols}>
          <div className={gp.body}>
            {/* PageTracker: a variation's visits count for its game (analytics and sponsor reports are per game) */}
            <PageTracker page={game.id} locale={locale} game />
            <LangSuggest locale={locale} />
            <section className={gp.answer}>
              <p className={gp.kicker}>{p.quick}</p>
              <p>{guide?.intro ?? blurb}</p>
            </section>
            <section className={s.panel}>
              <h2>{p.facts}</h2>
              <dl className={gp.facts}>
                <div>
                  <dt>{w.players}</dt>
                  <dd>{seats}</dd>
                </div>
                <div>
                  <dt>{p.online}</dt>
                  <dd>{online ? p.onlineYes : p.onlineNo}</dd>
                </div>
                <div>
                  <dt>{p.kind}</dt>
                  <dd>
                    <Link href={categoryPath(locale, game.category)}>{getDictionary(locale).footer.cats[game.category]}</Link>
                  </dd>
                </div>
                {game.daily && (
                  <div>
                    <dt>{p.daily}</dt>
                    <dd>{p.dailyYes}</dd>
                  </div>
                )}
                <div>
                  <dt>{p.device}</dt>
                  <dd>{p.deviceVal}</dd>
                </div>
                <div>
                  <dt>{p.price}</dt>
                  <dd>{p.priceVal}</dd>
                </div>
                <div>
                  <dt>{p.langs}</dt>
                  <dd>{p.langsVal(locales.length)}</dd>
                </div>
              </dl>
            </section>
            {guide ? (
              <>
                {/* "Full rules" on the first-time How to play card scrolls here (html's scroll-padding keeps it below the header) and focuses it */}
                <section id="how-to-play" tabIndex={-1} className={s.panel} style={{ outline: "none" }}>
                  <h2>{gs.labels.howToPlay}</h2>
                  <ol className={s.steps}>
                    {guide.howTo.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ol>
                </section>
                <section className={s.panel}>
                  <h2>{TOGETHER.has(game.id) ? TIPS_TOGETHER[locale] : gs.labels.tips}</h2>
                  <ul className={s.tips}>
                    {guide.tips.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </section>
                <section className={s.panel}>
                  <h2>{gs.labels.faq}</h2>
                  {guide.faq.map(([q, a]) => (
                    <details key={q} className={s.faq}>
                      <summary>{q}</summary>
                      <p>{a}</p>
                    </details>
                  ))}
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
              </>
            ) : (
              <section className={s.panel}>
                <h2>{t.howToPlay}</h2>
                <p className={s.muted}>{blurb}</p>
              </section>
            )}
          </div>
          <aside className={gp.rail}>
            {/* ad spot 300×600 (p3), computers only: the newest games until ads run on game pages */}
            <div className={`${gp.spot} ${gp.spotSky}`}>
              <GameAd slot="p3" locale={locale} label={ad}>
                <div className={gp.skyFill}>
                  <h2 className={gp.railHead}>{p.more}</h2>
                  <div className={gp.grid2}>{sky.map(tile)}</div>
                </div>
              </GameAd>
            </div>
            {hasBoards(game.id) && <Leaderboard locale={locale} game={game.id} t={boardWords(locale)} />}
          </aside>
        </div>
        <ReportProblemHost locale={locale} game={{ id: game.id, name: game.name[locale] }} />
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
