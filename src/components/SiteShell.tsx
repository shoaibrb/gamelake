import Link from "next/link";
import type { ReactNode } from "react";
import {
  getDictionary,
  localeNames,
  locales,
  localePath,
  type Locale,
} from "@/lib/i18n";
import { guideStrings } from "@/lib/guideStrings";
import { guidesIndexPath, hasGuides } from "@/lib/guides";
import { InstallCard, ServiceWorker } from "./Pwa";
import { TabBar } from "./TabBar";
import { RematchInbox } from "./RematchInbox";
import { OfflineWatcher } from "./Offline";
import { AppLinks } from "./AppMode";
import { HeaderSearch } from "./HeaderSearch";
import { AchievementToast } from "./AchievementToast";
import { ConsentBanner, CookieSettingsLink } from "./ConsentBanner";
import { dailyHubPath } from "@/lib/dailyRoute";
import { developersPath } from "@/lib/developerStrings";
import { contributePath, contributeStrings } from "@/lib/contributeStrings";
import { games, gamesSegment, type Category, type Game } from "@/lib/games";
import { HeaderMenu } from "./HeaderMenu";
import { CouplesHeart } from "./CouplesHeart";
import { LangFlag } from "./LangFlag";
import { couplesAll, couplesPath, couplesPromo, couplesWords } from "@/lib/couples";
import { christmasAll, christmasPath, christmasSeason, christmasWords } from "@/lib/christmas";
import { NEW_YEAR_IDS, newYearPath, newYearWords } from "@/lib/newyear";
import { parkourPath, parkourWords } from "@/lib/parkour";
import { friendsPath, friendsWords } from "@/lib/friendsGames";
import { CategoryIcon, catColors } from "./CategoryIcon";
import { categoryPath, categoryWords, gamesIn } from "@/lib/categories";
import s from "./site.module.css";

/** "Language", in each language (the language menu's name for screen readers). */
const LANGUAGE_LABEL: Record<Locale, string> = {
  en: "Language",
  es: "Idioma",
  pt: "Idioma",
  tr: "Dil",
  fr: "Langue",
  de: "Sprache",
  it: "Lingua",
  pl: "Język",
};

import { LogoMark } from "./LogoMark";
export { LogoMark };

type ShellProps = {
  locale: Locale;
  /** Path of this page in every language, for the language switcher. */
  alternates: Record<Locale, string>;
  /** Game pages: on phones, hide search and language rows so the game sits near the top. */
  compact?: boolean;
  children: ReactNode;
};

/** In the Android app these pages open in a browser tab over the app (see AppMode.tsx). */
const APP_BROWSER_PATHS = locales.flatMap((l) => [
  guidesIndexPath(l),
  developersPath(l),
  contributePath(l),
  localePath(l, "about/"),
  localePath(l, "privacy/"),
  localePath(l, "terms/"),
]);

/** Category links (header Games menu and footer), in this order; each has its own page. */
const FOOTER_CATEGORIES: Category[] = ["board", "cards", "puzzle", "word", "arcade"];
/** Well-known games for the footer's "Popular" line. */
const POPULAR_IDS = [
  "chess",
  "solitaire",
  "sudoku",
  "hearts",
  "mahjong",
  "backgammon",
  "wordguess",
  "spades",
  "crossword",
  "dotsandboxes",
];
const popular: Game[] = POPULAR_IDS.flatMap((id) => games.filter((g) => g.id === id));

export function SiteShell({
  locale,
  alternates,
  compact,
  children,
}: ShellProps) {
  const t = getDictionary(locale);
  return (
    <>
      <OfflineWatcher locale={locale} />
      <AppLinks browserPaths={APP_BROWSER_PATHS} />
      <header className={`${s.header} ${compact ? s.headerCompact : ""}`}>
        <Link
          href={localePath(locale)}
          className={s.logo}
          aria-label="GameLake home"
        >
          <LogoMark />
          <span className={s.wordmark}>gamelake</span>
        </Link>
        <HeaderSearch
          locale={locale}
          action={localePath(locale)}
          t={{ label: t.searchLabel, placeholder: t.searchPlaceholder, ...t.search }}
        />
        <nav className={s.nav} aria-label="Main">
          <HeaderMenu summary={t.search.games}>
            <div className={s.menuCats}>
              {christmasSeason() && (
                <Link href={christmasPath(locale)} className={`${s.menuCat} ${s.menuCouples} ${s.xmasOnly}`}>
                  <span className={s.menuCatIcon} style={{ background: "#e94b4b", color: "#fff" }} aria-hidden="true">
                    🎄
                  </span>
                  <span>
                    {christmasWords[locale].nav}
                    <small>{christmasWords[locale].count(christmasAll().length)}</small>
                  </span>
                </Link>
              )}
              {christmasSeason() && (
                <Link href={newYearPath(locale)} className={`${s.menuCat} ${s.menuCouples} ${s.nyeOnly}`}>
                  <span className={s.menuCatIcon} style={{ background: "#2a2466", color: "#ffd36b" }} aria-hidden="true">
                    🎆
                  </span>
                  <span>
                    {newYearWords[locale].nav}
                    <small>{christmasWords[locale].count(NEW_YEAR_IDS.length + 1)}</small>
                  </span>
                </Link>
              )}
              <Link href={couplesPath(locale)} className={`${s.menuCat} ${s.menuCouples}`}>
                <span className={s.menuCatIcon} style={{ background: "#ffb8c9", color: "#2a1530" }}>
                  <CouplesHeart />
                </span>
                <span>
                  {couplesWords[locale].nav}
                  <small>{couplesPromo[locale].count(couplesAll().length)}</small>
                </span>
              </Link>
              {FOOTER_CATEGORIES.map((cat) => (
                <Link key={cat} href={categoryPath(locale, cat)} className={s.menuCat}>
                  <span className={s.menuCatIcon} style={{ background: catColors[cat] }}>
                    <CategoryIcon category={cat} />
                  </span>
                  <span>
                    {t.footer.cats[cat]}
                    <small>{categoryWords[locale].count(gamesIn(cat).length)}</small>
                  </span>
                </Link>
              ))}
            </div>
            <div className={s.menuFoot}>
              <Link href={`${localePath(locale)}#new`}>{categoryWords[locale].allGames} ({games.length})</Link>
            </div>
          </HeaderMenu>
          <Link href={dailyHubPath(locale)}>{t.nav.daily}</Link>
          {christmasSeason() && (
            <Link href={christmasPath(locale)} className={`${s.navCouples} ${s.navXmas} ${s.xmasOnly}`}>
              <span aria-hidden="true">🎄</span>
              {christmasWords[locale].link}
            </Link>
          )}
          {christmasSeason() && (
            <Link href={newYearPath(locale)} className={`${s.navCouples} ${s.navNye} ${s.nyeOnly}`}>
              <span aria-hidden="true">🎆</span>
              {newYearWords[locale].link}
            </Link>
          )}
          <Link href={couplesPath(locale)} className={`${s.navCouples} ${s.xmasOff}`}>
            <CouplesHeart size={16} />
            {couplesPromo[locale].link}
          </Link>
          <Link href={localePath(locale, "leaderboard/")} rel="nofollow">{t.tabs.leaderboard}</Link>
          <Link href={localePath(locale, "me/")} rel="nofollow">{t.nav.myGames}</Link>
        </nav>
        <div data-app-hide>
          <InstallCard t={t.install} compact />
        </div>
      </header>
      <ServiceWorker />
      {children}
      <footer className={s.footer} data-app-hide data-build={process.env.NEXT_PUBLIC_BUILD}>
        <div className={s.footerInner}>
          <div className={s.footerTop}>
            <Link href={localePath(locale)} className={s.footerLogo} aria-label="GameLake home">
              <span className={s.footerWordmark}>gamelake</span>
            </Link>
            <nav className={s.footerRow} aria-label={t.search.games}>
              {FOOTER_CATEGORIES.map((cat) => (
                <Link key={cat} href={categoryPath(locale, cat)}>
                  {t.footer.cats[cat]}
                </Link>
              ))}
              <Link href={dailyHubPath(locale)}>{t.nav.daily}</Link>
              <Link href={couplesPath(locale)}>{couplesWords[locale].nav}</Link>
              <Link href={christmasPath(locale)}>{christmasWords[locale].nav}</Link>
              <Link href={newYearPath(locale)}>{newYearWords[locale].nav}</Link>
              <Link href={parkourPath(locale)}>{parkourWords[locale].nav}</Link>
              <Link href={friendsPath(locale)}>{friendsWords[locale].nav}</Link>
              {hasGuides(locale) && <Link href={guidesIndexPath(locale)}>{guideStrings[locale].guides}</Link>}
            </nav>
          </div>
          {/* languages live in the footer (like Poki), keeping the header free for games; opens upwards */}
          <div className={s.footerLangRow}>
            <HeaderMenu
              className={s.footerLang}
              label={`${LANGUAGE_LABEL[locale]}: ${localeNames[locale]}`}
              summary={
                <>
                  <LangFlag locale={locale} />
                  <span>{localeNames[locale]}</span>
                </>
              }
            >
              <nav aria-label={LANGUAGE_LABEL[locale]} className={s.langList}>
                {locales.map((l) => (
                  <Link
                    key={l}
                    href={alternates[l]}
                    className={s.langItem}
                    aria-current={l === locale ? "true" : undefined}
                    hrefLang={l}
                    lang={l}
                  >
                    <LangFlag locale={l} />
                    <span>{localeNames[l]}</span>
                  </Link>
                ))}
              </nav>
            </HeaderMenu>
          </div>
          <nav className={s.footerRow} aria-label={t.footer.popular}>
            <span className={s.footerLabel}>{t.footer.popular}:</span>
            {popular.map((g) => (
              <Link key={g.id} href={localePath(locale, `${gamesSegment[locale]}/${g.slug[locale]}/`)}>
                {g.name[locale]}
              </Link>
            ))}
          </nav>
          <div className={s.footerBar}>
            <span>© {new Date().getFullYear()} GameLake</span>
            <nav className={s.footerRow} aria-label="Footer">
              <Link href={localePath(locale, "about/")}>{t.footer.about}</Link>
              <Link href={developersPath(locale)}>{t.footer.developers}</Link>
              <Link href={contributePath(locale)}>{contributeStrings[locale].nav}</Link>
              <a href="mailto:hello@gamelake.com">{t.footer.contact}</a>
              <Link href={localePath(locale, "privacy/")}>{t.footer.privacy}</Link>
              <CookieSettingsLink locale={locale} />
              <Link href={localePath(locale, "terms/")}>{t.footer.terms}</Link>
              <a href="https://escenders.com" rel="noopener">
                {t.footer.operated}
              </a>
            </nav>
          </div>
        </div>
      </footer>
      <AchievementToast locale={locale} />
      <RematchInbox locale={locale} />
      <ConsentBanner locale={locale} />
      <TabBar locale={locale} />
    </>
  );
}
