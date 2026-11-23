import { categoryNames, games } from "@/lib/games";
import { coverAlt, coverUrl, type Category } from "@/lib/gameCovers";
import { gamesSegment } from "@/lib/gameRoute";
import { LOCAL_PLAY } from "@/lib/localPlay";
import { getDictionary, locales, localePath, type Locale } from "@/lib/i18n";
import { GameCard } from "./GameCard";
import { InstallCard } from "./Pwa";
import { PageTracker } from "./PageTracker";
import { siteUrl } from "@/lib/seo";
import { hreflang } from "@/lib/i18n";
import { SiteShell } from "./SiteShell";
import { JoinWithCode } from "./JoinWithCode";
import { CategoryIcon, catColors } from "./CategoryIcon";
import { CouplesHeart } from "./CouplesHeart";
import { couplesWords } from "@/lib/couples";
import { HomeBrowser, type BrowseItem } from "./HomeBrowser";
import { homeStrings } from "@/lib/homeStrings";
import { homeIntro } from "@/lib/homeIntro";
import { GENRES } from "@/lib/categories";
import { TABLE_GAMES } from "@/games/shared/tableProtocol";
import { togetherStrings } from "@/lib/togetherStrings";
import { OCCASIONS } from "@/lib/occasions";
import { variantById } from "@/lib/variants";
import { HomeSpotlight, type SpotGame } from "./HomeSpotlight";
import { pickSpot, TWO_PLUS } from "@/lib/homeSpotlight";
import { soloGame } from "@/lib/homeSettings";
import { popularIds } from "@/lib/popular";
import { christmasPath, christmasSeason, christmasWords } from "@/lib/christmas";
import { newYearPath, newYearWords } from "@/lib/newyear";
import { IntentLink } from "./IntentLink";
import s from "./site.module.css";

/** Games with a same-device mode (two or more people on one screen). */

export function HomeView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const alternates = Object.fromEntries(
    locales.map((l) => [l, localePath(l)]),
  ) as Record<Locale, string>;
  const cats: Category[] = ["puzzle", "word", "cards", "board", "arcade", "io"];
  // who can play each game: online tables seat up to `seats.max`; games with a same-device mode take turns on one screen
  const tables = TABLE_GAMES as Record<string, { seats: { max: number } }>;
  const occIds = OCCASIONS.map((o) => ({ id: o.id, ids: new Set(o.ids()) }));
  const occOf = (id: string) => occIds.filter((o) => o.ids.has(id)).map((o) => o.id);
  // seasonal games: in filtered views only under their occasion (picking Word games shouldn't show a Christmas quiz)
  const SEASONAL = new Set(["xmasquiz"]);
  // "2" when only two can play (not "2–2"), "2–8" when two to eight can; the full words show on hover and to screen readers
  const seatText = (min: number, max: number) => (max > 1 ? (min === max ? `${min}` : `${min}–${max}`) : undefined);
  const seatWords = (min: number, max: number) => (max > 1 ? togetherStrings[locale].players(min, max) : undefined);
  const items: BrowseItem[] = games.map((g) => {
    const online = !!tables[g.id];
    const local = g.category === "couples" || LOCAL_PLAY.has(g.id);
    const max = Math.max(online ? tables[g.id].seats.max : 1, local ? 2 : 1);
    const min = g.category === "couples" || TWO_PLUS.has(g.id) ? 2 : 1;
    const genre = GENRES.find((x) => x.games.includes(g.id))?.id ?? null;
    return {
      id: g.id,
      cat: g.category,
      genre,
      min,
      max,
      online,
      local,
      occ: occOf(g.id),
      season: SEASONAL.has(g.id),
      card: <GameCard game={g} locale={locale} badge={g.daily ? t.nav.daily.toUpperCase() : undefined} players={seatText(min, max)} playersLabel={seatWords(min, max)} />,
    };
  });
  // variation pages of an occasion (Christmas Word Search …): only in the grid while that occasion is picked
  const seen = new Set(items.map((i) => i.id));
  for (const o of occIds) {
    for (const id of o.ids) {
      const v = variantById(id);
      const parent = v && items.find((i) => i.id === v.parent);
      const game = v && games.find((g) => g.id === v.parent);
      if (!v || !parent || !game || seen.has(id)) continue;
      seen.add(id);
      items.push({ ...parent, id, occ: occOf(id), only: true, card: <GameCard game={game} variant={v} locale={locale} players={seatText(parent.min, parent.max)} playersLabel={seatWords(parent.min, parent.max)} /> });
    }
  }
  const occasions = OCCASIONS.map((o) => ({ id: o.id, label: `${o.emoji} ${o.name[locale]}`, window: o.windows?.[locale] ?? o.window, hub: o.hub?.(locale), order: o.ids() }));
  const browseCats = [...cats, "couples" as Category].map((c) => ({
    id: c,
    name: c === "couples" ? couplesWords[locale].nav : c === "board" ? t.nav.board : categoryNames[c][locale],
    color: catColors[c],
    icon: c === "couples" ? <CouplesHeart size={18} /> : <CategoryIcon category={c} />,
  }));
  const genreNames = Object.fromEntries(GENRES.filter((x) => items.some((i) => i.genre === x.id)).map((x) => [x.id, x.name[locale]]));
  const genreCat = Object.fromEntries(GENRES.map((x) => [x.id, x.category])) as Record<string, Category>;
  // the spotlight's games, in this page's language: Admin › Home spotlight may pin any game; the automatic pick takes only
  // the ones one person can start alone (`solo`)
  const spotInfo: Record<string, SpotGame> = Object.fromEntries(
    games
      .map((g) => [
        g.id,
        {
          name: g.name[locale],
          href: localePath(locale, `${gamesSegment[locale]}/${g.slug[locale]}/`),
          cover: coverUrl(g.art),
          alt: coverAlt(locale, g.name[locale]),
          kind: g.category === "board" ? t.nav.board : categoryNames[g.category][locale],
          ...(soloGame(g.id) ? {} : { duo: true }),
        },
      ]),
  );
  const firstSpot = pickSpot(null, null, locale, "", popularIds, soloGame);

  return (
    <SiteShell locale={locale} alternates={alternates}>
      <main className={s.main}>
        <PageTracker page="home" locale={locale} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              { "@context": "https://schema.org", "@type": "WebSite", name: "GameLake", url: `${siteUrl}${localePath(locale)}`, inLanguage: hreflang[locale] },
              { "@context": "https://schema.org", "@type": "Organization", name: "GameLake", url: siteUrl, logo: `${siteUrl}/icon-512.png` },
            ]).replace(/</g, "\\u003c"),
          }}
        />
        <h1 className="sr-only">{homeIntro[locale].h1}</h1>
        <HomeBrowser
          locale={locale}
          items={items}
          cats={browseCats}
          genres={genreNames}
          genreCat={genreCat}
          occasions={occasions}
          allTitle={homeStrings[locale].allGames}
          top={
            <div className={s.homeTop}>
              <JoinWithCode locale={locale} />
            </div>
          }
          spotlight={
            <>
              {/* From 1 December the visitor's own date (seasonScript: <html data-xmas>, from 26 Dec data-nye) puts the season's
                  page first on home; builds after the season leave it out (christmasSeason) */}
              {christmasSeason() && (
                <>
                  <IntentLink href={christmasPath(locale)} className={`${s.homeSeason} ${s.homeXmas}`}>
                    <span aria-hidden="true">🎄</span>
                    <span>
                      <b>{christmasWords[locale].nav}</b>
                      <small>{christmasWords[locale].description}</small>
                    </span>
                    <span aria-hidden="true">→</span>
                  </IntentLink>
                  <IntentLink href={newYearPath(locale)} className={`${s.homeSeason} ${s.homeNye}`}>
                    <span aria-hidden="true">🎆</span>
                    <span>
                      <b>{newYearWords[locale].nav}</b>
                      <small>{newYearWords[locale].description}</small>
                    </span>
                    <span aria-hidden="true">→</span>
                  </IntentLink>
                </>
              )}
              <HomeSpotlight locale={locale} first={firstSpot} info={spotInfo} total={games.length} popular={popularIds} />
            </>
          }
        />

        {/* a few lines saying what the site is (AdSense prep, 23 Nov 2026): plain text under the games, not in the way */}
        <section className={s.homeAbout} aria-labelledby="home-about">
          <h2 id="home-about">{homeIntro[locale].title}</h2>
          <p>{homeIntro[locale].text(games.length)}</p>
        </section>

        <div className={s.installSlot} data-app-hide>
          <InstallCard t={t.install} />
        </div>
      </main>
    </SiteShell>
  );
}
