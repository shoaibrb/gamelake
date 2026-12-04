import { categoryNames, games } from "@/lib/games";
import { orgGraph } from "@/lib/orgSchema";
import { coverAlt, coverUrl, type Category } from "@/lib/gameCovers";
import { gameHref } from "@/lib/gameRoute";
import { LOCAL_PLAY } from "@/lib/localPlay";
import { getDictionary, locales, localePath, type Locale } from "@/lib/i18n";
import { InstallCard } from "./Pwa";
import { PageTracker } from "./PageTracker";
import { siteUrl } from "@/lib/seo";
import { hreflang } from "@/lib/i18n";
import { SiteShell } from "./SiteShell";
import { couplesPath, couplesWords } from "@/lib/couples";
import { HomeWall, type WallGame, type WallHub, type WallKind } from "./home/HomeWall";
import { homeHubs } from "@/lib/homeHubs";
import { QUIZ_IDS, quizNav, quizPath } from "@/lib/quizHub";
import { FOOTBALL_IDS, footballNav, footballPath } from "@/lib/footballHub";
import { parkourEntries, parkourMore, parkourPath, parkourWords } from "@/lib/parkour";
import { twoGroups, twoPath, twoWords } from "@/lib/twoPlayerGames";
import { dailyHubPath } from "@/lib/dailyRoute";
import { DAILY_IDS } from "@/games/shared/dailies";
import { homeIntro } from "@/lib/homeIntro";
import { HomeCopy } from "./HomeCopy";
import { homeCopyEn } from "@/content/home/en";
import { wallStrings } from "@/lib/wallStrings";
import { categoryPath, GENRES } from "@/lib/categories";
import { TABLE_GAMES } from "@/games/shared/tableProtocol";
import { OCCASIONS } from "@/lib/occasions";
import { variantById, variantCoverUrl, variantHref } from "@/lib/variants";
import { TWO_PLUS } from "@/lib/homeSpotlight";
import { rowRule, wallRule as wallRuleOf, type RowsSetting, type WallRule, type WallSetting } from "@/lib/homeWall";
import rowPins from "@/data/rows.json";
import wallPins from "@/data/wall.json";
import { byPopularity, playsOf, popularIds } from "@/lib/popular";
import { newGameIds } from "@/lib/newGames";
import previews from "@/data/previews.json";
import { christmasPath, christmasSeason, christmasWords } from "@/lib/christmas";
import { newYearPath, newYearWords } from "@/lib/newyear";
import { IntentLink } from "./IntentLink";
import s from "./site.module.css";

/** the kinds of game in the order their rows show when there is no play data (io and idle first: few games, easily missed) */
const KIND_ORDER: Category[] = ["io", "arcade", "idle", "puzzle", "cards", "word", "board", "couples"];
const CLIPS = new Set<string>((previews as { ids: string[] }).ids);

export function HomeView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const w = wallStrings[locale];
  const alternates = Object.fromEntries(locales.map((l) => [l, localePath(l)])) as Record<Locale, string>;
  const tables = TABLE_GAMES as Record<string, { seats: { max: number } }>;
  const occIds = OCCASIONS.map((o) => ({ id: o.id, ids: new Set(o.ids()) }));
  const occOf = (id: string) => occIds.filter((o) => o.ids.has(id)).map((o) => o.id);
  // seasonal games: in filtered views only under their occasion (picking Word games shouldn't show a Christmas quiz)
  const SEASONAL = new Set(["xmasquiz"]);
  const kindName = (c: Category) => (c === "couples" ? couplesWords[locale].nav : c === "board" ? t.nav.board : categoryNames[c][locale]);
  const hot = new Set(popularIds.slice(0, 8));
  const now = Date.now();
  // the New tag goes on the ten newest games only (more and it stops meaning anything)
  const freshTag = new Set(newGameIds(now).slice(0, 10));
  const list: WallGame[] = games.map((g) => {
    const online = !!tables[g.id];
    const local = g.category === "couples" || LOCAL_PLAY.has(g.id);
    const max = Math.max(online ? tables[g.id].seats.max : 1, local ? 2 : 1);
    const min = g.category === "couples" || TWO_PLUS.has(g.id) ? 2 : 1;
    const plays = playsOf(g.id);
    return {
      id: g.id,
      name: g.name[locale],
      href: gameHref(locale, g),
      cover: coverUrl(g.art),
      alt: coverAlt(locale, g.name[locale]),
      kind: g.category,
      kindName: kindName(g.category),
      genre: GENRES.find((x) => x.games.includes(g.id))?.id ?? null,
      min,
      max,
      on: online,
      lo: local,
      occ: occOf(g.id),
      ...(SEASONAL.has(g.id) ? { season: true } : {}),
      ...(g.playtest ? { playtest: true } : {}),
      seats: w.seats(min, max),
      ...(plays ? { plays } : {}),
      ...(freshTag.has(g.id) ? { fresh: true } : hot.has(g.id) ? { hot: true } : {}),
      ...(CLIPS.has(g.id) ? { clip: `/previews/${g.id}.mp4` } : {}),
    };
  });
  // variation pages of an occasion (Christmas Word Search …): only listed while that occasion is picked
  const seen = new Set(list.map((g) => g.id));
  for (const o of occIds) {
    for (const id of o.ids) {
      const v = variantById(id);
      const parent = v && list.find((g) => g.id === v.parent);
      if (!v || !parent || seen.has(id)) continue;
      seen.add(id);
      list.push({ ...parent, id, name: v.name[locale], href: variantHref(locale, v), cover: variantCoverUrl(v) ?? parent.cover, alt: coverAlt(locale, v.name[locale]), occ: occOf(id), only: true, fresh: undefined, hot: undefined, clip: undefined });
    }
  }
  const main = list.filter((g) => !g.only && !g.season);
  const ranked = byPopularity(main);
  // the wall: this week's most played games, with the admin's pins (Admin › Home spotlight › Game wall, src/lib/homeWall.ts)
  const wallIds = ranked.map((g) => g.id);
  const wallRule = wallRuleOf(wallPins as WallSetting, locale);
  const wallDay = new Date(now).toISOString().slice(0, 10);
  // the rows' pins from the build (Admin › Home spotlight › Home rows); the page applies newer ones from /api/config
  const rowRules = (keys: string[]) => Object.fromEntries(keys.map((k) => [k, rowRule(rowPins as RowsSetting, locale, k)]).filter(([, r]) => r)) as Record<string, WallRule>;
  const byKind = (c: Category) => main.filter((g) => g.kind === c);
  // a row: the most played first, then up to two new games, then the rest by plays
  const rowIds = (c: Category) => {
    const r = byPopularity(byKind(c));
    const fresh = r.slice(1).filter((g) => g.fresh).slice(0, 2);
    return [...r.slice(0, 1), ...fresh, ...r.filter((g, i) => i > 0 && !fresh.includes(g))].map((g) => g.id);
  };
  // rows by plays per game this year (a kind with few games isn't buried under one with many), else KIND_ORDER
  const perGame = (c: Category) => {
    const gs = byKind(c);
    return gs.reduce((n, g) => n + (playsOf(g.id) ?? 0), 0) / Math.max(1, gs.length);
  };
  const kindsShown = KIND_ORDER.filter((c) => byKind(c).length);
  const sorted = [...kindsShown].sort((a, b) => perGame(b) - perGame(a) || KIND_ORDER.indexOf(a) - KIND_ORDER.indexOf(b));
  const kinds: WallKind[] = kindsShown.map((c) => ({ kind: c, name: kindName(c), count: byKind(c).length, href: c === "couples" ? couplesPath(locale) : categoryPath(locale, c) }));
  const genres = Object.fromEntries(GENRES.filter((x) => main.some((g) => g.genre === x.id)).map((x) => [x.id, x.name[locale]]));
  const genreKind = Object.fromEntries(GENRES.map((x) => [x.id, x.category])) as Record<string, Category>;
  // "More ways to play": the hub pages, each shown with the cover of its most played game (30 Nov 2026)
  const hw = homeHubs[locale];
  const coverOf = (ids: readonly string[]) => {
    const g = byPopularity(main.filter((x) => ids.includes(x.id)))[0];
    return g?.cover ? { cover: g.cover, alt: g.alt } : null;
  };
  const two = twoGroups();
  const twoIds = [...two.coop, ...two.local, ...two.duel].map((x) => x.game.id);
  const pkIds = [...parkourEntries(), ...parkourMore()].map((e) => e.game.id);
  const hubList: (Omit<WallHub, "cover" | "alt"> & { ids: readonly string[] })[] = [
    { id: "football", name: footballNav[locale], line: hw.football(FOOTBALL_IDS.length), href: footballPath(locale), accent: "#3ecf6e", ids: FOOTBALL_IDS },
    ...(twoPath(locale) && twoWords[locale]
      ? [{ id: "two", name: twoWords[locale]!.nav, line: hw.two(twoIds.length), href: twoPath(locale)!, accent: "#ff7aa8", ids: twoIds }]
      : []),
    { id: "parkour", name: parkourWords[locale].nav, line: hw.parkour(pkIds.length), href: parkourPath(locale), accent: "#ffb547", ids: pkIds },
    { id: "quiz", name: quizNav[locale], line: hw.quiz(QUIZ_IDS.length), href: quizPath(locale), accent: "#ffe45c", ids: QUIZ_IDS },
    { id: "daily", name: t.nav.daily, line: hw.daily(DAILY_IDS.length), href: dailyHubPath(locale), accent: "#59c3ff", ids: DAILY_IDS },
  ];
  const hubs: WallHub[] = hubList.flatMap(({ ids, ...h }) => {
    const c = coverOf(ids);
    return c ? [{ ...h, ...c }] : [];
  });
  const occasions = OCCASIONS.map((o) => ({ id: o.id, label: `${o.emoji} ${o.name[locale]}`, order: o.ids() }));

  return (
    <SiteShell locale={locale} alternates={alternates}>
      <main className={`${s.main} ${s.mainHome}`}>
        <PageTracker page="home" locale={locale} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(orgGraph(`${siteUrl}${localePath(locale)}`, hreflang[locale])).replace(/</g, "\\u003c"),
          }}
        />
        <h1 className="sr-only">{homeIntro[locale].h1}</h1>
        <HomeWall
          locale={locale}
          games={list}
          wallIds={wallIds}
          wallRule={wallRule}
          wallDay={wallDay}
          newIds={newGameIds(now).filter((id) => seen.has(id))}
          sections={sorted.map((c) => ({ kind: c, ids: rowIds(c) }))}
          rowRules={rowRules(["new", ...sorted])}
          kinds={kinds}
          genres={genres}
          genreKind={genreKind}
          occasions={occasions}
          hubs={{ title: hw.title, items: hubs }}
          before={
            // From 1 December the visitor's own date (seasonScript: <html data-xmas>, from 26 Dec data-nye) shows the season's
            // page above the wall; builds after the season leave it out (christmasSeason)
            christmasSeason() ? (
              <div className={s.homeSeasons}>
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
              </div>
            ) : undefined
          }
        />

        {/* The words go under the games (Shoaib, 4 Dec 2026): English has its 1,000-word copy; the other languages keep the
            short paragraph until theirs is written with each market's own terms. */}
        {locale === "en" ? (
          <HomeCopy md={homeCopyEn} />
        ) : (
          <section className={s.homeAbout} aria-labelledby="home-about">
            <h2 id="home-about">{homeIntro[locale].title}</h2>
            <p>{homeIntro[locale].text(games.length)}</p>
          </section>
        )}

        <div className={s.installSlot} data-app-hide>
          <InstallCard t={t.install} />
        </div>
      </main>
    </SiteShell>
  );
}
