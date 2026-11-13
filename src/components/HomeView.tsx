import { categoryNames, games, type Category } from "@/lib/games";
import { getDictionary, locales, localePath, type Locale } from "@/lib/i18n";
import { GameCard } from "./GameCard";
import { InstallCard } from "./Pwa";
import { DailyReminder } from "./DailyReminder";
import { PageTracker } from "./PageTracker";
import { siteUrl } from "@/lib/seo";
import { hreflang } from "@/lib/i18n";
import { SiteShell } from "./SiteShell";
import { TodayStrip } from "./TodayStrip";
import { JoinWithCode } from "./JoinWithCode";
import { dailyItems } from "@/lib/dailyItems";
import { dailyHubPath } from "@/lib/dailyRoute";
import { DAILY_IDS } from "@/games/shared/dailies";
import { CategoryIcon, catColors } from "./CategoryIcon";
import { CouplesHeart } from "./CouplesHeart";
import { couplesWords } from "@/lib/couples";
import { HomeBrowser, type BrowseItem } from "./HomeBrowser";
import { homeStrings } from "@/lib/homeStrings";
import { GENRES } from "@/lib/categories";
import { TABLE_GAMES } from "@/games/shared/tableProtocol";
import s from "./site.module.css";

/** Games with a same-device mode (two or more people on one screen). */
const LOCAL_PLAY = new Set(["airhockey", "backgammon", "checkers", "chess", "chinesecheckers", "connect4", "dotsandboxes", "drawtogether", "farkle", "hangman", "hopsketch", "ludo", "mancala", "memory", "morris", "pingpong", "reversi", "shutthebox", "thisorthat", "tictactoe", "wordquad", "yatzy"]);
/** Games that need at least two people. */
const TWO_PLUS = new Set(["hopsketch", "drawtogether", "thisorthat"]);

export function HomeView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const alternates = Object.fromEntries(
    locales.map((l) => [l, localePath(l)]),
  ) as Record<Locale, string>;
  const cats: Category[] = ["puzzle", "word", "cards", "board", "arcade"];
  const dailyCategories = new Set(DAILY_IDS.map((id) => games.find((g) => g.id === id)?.category)).size;
  // who can play each game: online tables seat up to `seats.max`; games with a same-device mode take turns on one screen
  const tables = TABLE_GAMES as Record<string, { seats: { max: number } }>;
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
      card: <GameCard game={g} locale={locale} badge={g.daily ? t.nav.daily.toUpperCase() : undefined} players={max > 1 ? `${min}–${max}` : undefined} />,
    };
  });
  const browseCats = [...cats, "couples" as Category].map((c) => ({
    id: c,
    name: c === "couples" ? couplesWords[locale].nav : c === "board" ? t.nav.board : categoryNames[c][locale],
    color: catColors[c],
    icon: c === "couples" ? <CouplesHeart size={18} /> : <CategoryIcon category={c} />,
  }));
  const genreNames = Object.fromEntries(GENRES.filter((x) => items.some((i) => i.genre === x.id)).map((x) => [x.id, x.name[locale]]));
  const genreCat = Object.fromEntries(GENRES.map((x) => [x.id, x.category])) as Record<string, Category>;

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
        <h1 className="sr-only">{t.tagline}</h1>
        <HomeBrowser
          locale={locale}
          items={items}
          cats={browseCats}
          genres={genreNames}
          genreCat={genreCat}
          allTitle={homeStrings[locale].allGames}
          top={
            <div id="daily" className={s.homeTop}>
              <TodayStrip
                locale={locale}
                items={dailyItems(locale)}
                allGames={games.map((g) => g.id)}
                dailyCategories={dailyCategories}
                hubHref={dailyHubPath(locale)}
              />
              <DailyReminder locale={locale} compact />
              <JoinWithCode locale={locale} />
            </div>
          }
        />

        <div className={s.installSlot} data-app-hide>
          <InstallCard t={t.install} />
        </div>
      </main>
    </SiteShell>
  );
}
