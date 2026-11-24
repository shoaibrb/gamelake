import { IntentLink as Link } from "@/components/IntentLink";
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
import { ReportProblemHost, ReportProblemStrip } from "./ReportProblem";
import { contributeStrings } from "@/lib/contributeStrings";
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
import { gameHref } from "./GameCard";
import { SiteShell } from "./SiteShell";
import { categoryPath } from "@/lib/categories";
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
  const next = games.filter((g) => g.id !== game.id).slice(0, 6);
  const gs = guideSet(locale);
  const vCover = variantCoverUrl(variant);
  const baseCover = coverImage(game, locale);
  const ownCover = vCover && baseCover ? { ...baseCover, url: vCover, alt: coverAlt(locale, variant!.name[locale]) } : baseCover;
  // a variation page (e.g. Spider 4 suits) has its own name, pitch, guide and URL; the rest is the game's
  const name = variant ? variant.name[locale] : game.name[locale];
  const blurb = variant ? variant.blurb[locale] : game.blurb[locale];
  const guide = gs.games[variant ? variant.id : game.id];
  const alternates = variant ? variantAlternates(variant) : gameAlternates(game);
  const siblings = variantsOf(game.id);
  // Strategy guides published in this language (none: no panel).
  const articles = localizedArticlesForGame(locale, game.id);
  const url = `${siteUrl}${alternates[locale]}`;
  const cover = vCover ?? coverUrl(game.art);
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
          name: getDictionary(locale).footer.cats[game.category],
          item: `${siteUrl}${categoryPath(locale, game.category)}`,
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

  return (
    <SiteShell locale={locale} alternates={alternates} compact>
      <main className={s.main}>
        <div className={s.gameLayout} data-game-layout>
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
            <div className={s.titleBlock}>
              {ownCover && (
                // the game's own picture, so search engines show this game's cover for this page
                // eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer
                <img
                  className={s.titleCover}
                  src={ownCover.url}
                  alt={ownCover.alt}
                  width={ownCover.width}
                  height={ownCover.height}
                  loading="lazy"
                  decoding="async"
                />
              )}
              <div className={s.titleRow}>
                <h1 className={s.gameTitle}>
                  {name}
                  <GameTagBadge id={game.id} playtest={game.playtest} locale={locale} className={s.playtestBadge} />
                </h1>
              </div>
              <p className={s.muted}>
                <Link href={categoryPath(locale, game.category)} className={s.catLink}>
                  {getDictionary(locale).footer.cats[game.category]}
                </Link>{" "}
                · {blurb}
              </p>
              {game.credit && (
                <p className={s.muted}>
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
              {/* Download (and the sponsor's button while a deal runs) sit with the title, so nothing sits on the game's own edge */}
              <div className={s.titleActs}>
                <OfflineDownloadButton locale={locale} game={game} place="title" />
                <SponsorButton locale={locale} gameId={game.id} />
              </div>
              {guide && <p className={s.intro}>{guide.intro}</p>}
              {siblings.length > 0 && (
                <nav className={s.variants} aria-label={otherWays[locale]}>
                  <span className={s.variantsLabel}>{otherWays[locale]}</span>
                  <Link
                    href={gameAlternates(game)[locale]}
                    className={s.variantPill}
                    aria-current={variant ? undefined : "page"}
                  >
                    {game.name[locale]}
                  </Link>
                  {siblings.map((v) => (
                    <Link
                      key={v.id}
                      href={variantHref(locale, v)}
                      className={s.variantPill}
                      aria-current={variant?.id === v.id ? "page" : undefined}
                    >
                      {v.name[locale]}
                    </Link>
                  ))}
                </nav>
              )}
            </div>
            {hasBoards(game.id) && <Leaderboard locale={locale} game={game.id} t={boardWords(locale)} />}
            {/* a variation's visits count for its game (analytics and sponsor reports are per game) */}
            <PageTracker page={game.id} locale={locale} game />
            <LangSuggest locale={locale} />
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
                <p className={s.muted}>{blurb}</p>
              </section>
            )}
            <ReportProblemStrip strip={contributeStrings[locale].report.strip} button={contributeStrings[locale].report.button} />
            <ReportProblemHost locale={locale} game={{ id: game.id, name: game.name[locale] }} />
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
              }}
            />
          </div>
          <aside className={s.aside} aria-label={t.trending}>
            {/* talk games dock their table chat here, above Trending, on wide screens (TableChat) */}
            <div id="gl-chat-dock" className={s.chatDock} />
            <h2 className={s.sectionTitle} style={{ fontSize: 22 }}>
              {t.trending}
            </h2>
            {next.map((g) => (
              <Link key={g.id} href={gameHref(locale, g)} className={s.row} data-game={g.id}>
                <span className={s.rowThumb} data-thumb="">
                  <GameArt art={g.art} alt={coverAlt(locale, g.name[locale])} />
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
