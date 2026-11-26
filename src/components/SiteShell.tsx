import { AdvertiseLink } from "./AdvertiseLink";
import { SupportLink } from "./SupportLink";
import { IntentLink as Link } from "@/components/IntentLink";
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
import { HeaderMe } from "./HeaderMe";
import { RematchInbox } from "./RematchInbox";
import { TableNotices } from "./TableNotices";
import { NoticeWatch } from "./notices/NoticeWatch";
import { FriendWatch } from "./FriendWatch";
import { ErrorLogger } from "./ErrorLogger";
import { NavProgress } from "./NavProgress";
import { OfflineWatcher } from "./OfflineWatcher";
import { AppLinks } from "./AppMode";
import { HeaderSearch } from "./HeaderSearch";
import { AchievementToast } from "./AchievementToast";
import { ConsentBanner, CookieSettingsLink } from "./ConsentBanner";
import { dailyHubPath } from "@/lib/dailyRoute";
import { developersPath } from "@/lib/developerStrings";
import { contributePath, contributeStrings } from "@/lib/contributeStrings";
import { games, type Game } from "@/lib/games";
import { gamesSegment } from "@/lib/gameRoute";
import { type Category } from "@/lib/gameCovers";
import { HeaderMenu } from "./HeaderMenu";
import { CouplesHeart } from "./CouplesHeart";
import { LangFlag } from "./LangFlag";
import { couplesPath, couplesWords } from "@/lib/couples";
import { christmasPath, christmasSeason, christmasWords } from "@/lib/christmas";
import { valentinePath, valentineWords } from "@/lib/valentine";
import { newYearPath, newYearWords } from "@/lib/newyear";
import { parkourPath, parkourWords } from "@/lib/parkour";
import { twoPath, twoWords } from "@/lib/twoPlayerGames";
import { idlePath, idleWords } from "@/lib/idleGames";
import { friendsPath, friendsWords } from "@/lib/friendsGames";
import { categoryPath } from "@/lib/categories";
import s from "./site.module.css";
import ev from "./eventShell.module.css";

/** Screen-reader names for the logo link and the header/footer menus. */
const landmarks: Record<Locale, { home: string; main: string; footer: string }> = {
  en: { home: "GameLake home", main: "Main menu", footer: "Footer" },
  es: { home: "Inicio de GameLake", main: "Menú principal", footer: "Pie de página" },
  pt: { home: "Página inicial do GameLake", main: "Menu principal", footer: "Rodapé" },
  tr: { home: "GameLake ana sayfası", main: "Ana menü", footer: "Alt bilgi" },
  fr: { home: "Accueil GameLake", main: "Menu principal", footer: "Pied de page" },
  de: { home: "GameLake-Startseite", main: "Hauptmenü", footer: "Fußzeile" },
  pl: { home: "Strona główna GameLake", main: "Menu główne", footer: "Stopka" },
  it: { home: "Home di GameLake", main: "Menu principale", footer: "Piè di pagina" },
  nl: { home: "GameLake-startpagina", main: "Hoofdmenu", footer: "Voettekst" },
  sv: { home: "GameLakes startsida", main: "Huvudmeny", footer: "Sidfot" },
  ja: { home: "GameLakeホーム", main: "メインメニュー", footer: "フッター" },
  ko: { home: "GameLake 홈", main: "메인 메뉴", footer: "바닥글" },
};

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
  nl: "Taal",
  sv: "Språk",
  ja: "言語",
  ko: "언어",
};

import { LogoMark } from "./LogoMark";
export { LogoMark };

type ShellProps = {
  locale: Locale;
  /** Path of this page in every language, for the language switcher. */
  alternates: Record<Locale, string>;
  /** Game pages: on phones, hide search and language rows so the game sits near the top. */
  compact?: boolean;
  /** Occasion pages only (16 Nov 2026): the header and footer take the page's own look (eventShell.module.css). */
  look?: "xmas" | "ny" | "val";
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
const FOOTER_CATEGORIES: Category[] = ["board", "cards", "puzzle", "word", "arcade", "io"];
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
  look,
  children,
}: ShellProps) {
  const t = getDictionary(locale);
  return (
    <>
      <OfflineWatcher locale={locale} />
      <AppLinks browserPaths={APP_BROWSER_PATHS} />
      <header
        className={`${s.header} ${compact ? s.headerCompact : ""} ${look ? `${ev.hdr} ${ev[look]}` : ""}`}
      >
        <Link
          href={localePath(locale)}
          className={s.logo}
          aria-label={landmarks[locale].home}
        >
          <LogoMark />
          <span className={s.wordmark}>gamelake</span>
        </Link>
        <HeaderSearch
          locale={locale}
          action={localePath(locale)}
          t={{ label: t.searchLabel, placeholder: t.searchPlaceholder, ...t.search }}
        />
        <nav className={s.nav} aria-label={landmarks[locale].main}>
          {/* Games menu and Daily went on 16 Nov 2026 (Shoaib): Home's filters browse, the footer links the categories,
              Daily is on Me's Today strip. Each item has the phone tab bar's icon. */}
          <Link href={localePath(locale, "together/")} className={s.navItem} style={{ position: "relative" }}>
            <svg className={s.navIcon} viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="9" cy="8.5" r="3.2" />
              <path d="M3 19.5c.8-3.2 3.1-5 6-5s5.2 1.8 6 5" />
              <circle cx="16.5" cy="9" r="2.6" />
              <path d="M15.6 14.6c2.6-.3 4.6 1.3 5.4 4.4" />
            </svg>
            <span className={s.frBadge} aria-hidden="true" />
            <span className={s.navLabel}>{t.nav.together}</span>
          </Link>
          {christmasSeason() && (
            <Link href={christmasPath(locale)} className={`${s.navCouples} ${s.navXmas} ${s.xmasOnly}`}>
              <span aria-hidden="true">🎄</span>
              <span className={s.navLabel}>{christmasWords[locale].link}</span>
            </Link>
          )}
          {christmasSeason() && (
            <Link href={newYearPath(locale)} className={`${s.navCouples} ${s.navNye} ${s.nyeOnly}`}>
              <span aria-hidden="true">🎆</span>
              <span className={s.navLabel}>{newYearWords[locale].link}</span>
            </Link>
          )}
          {/* Couples left the header on 17 Nov 2026 (Shoaib): only seasonal pills join Play together, Leaderboard and Me.
              Valentine's (15 Jan – 15 Feb, pt 20 May – 13 Jun) is marked by seasonScript as <html data-val>. */}
          <Link href={valentinePath(locale)} className={`${s.navCouples} ${s.valOnly}`}>
            <CouplesHeart size={16} />
            <span className={s.navLabel}>{valentineWords[locale].nav}</span>
          </Link>
          <Link href={localePath(locale, "leaderboard/")} rel="nofollow" className={s.navItem}>
            <svg className={s.navIcon} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
              <path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M9 20h6" />
            </svg>
            <span className={s.navLabel}>{t.tabs.leaderboard}</span>
          </Link>
          <Link href={localePath(locale, "me/")} rel="nofollow" className={s.navItem} style={{ position: "relative" }}>
            <HeaderMe className={s.navIcon} />
            <span className={s.meDot} aria-hidden="true" />
            <span className={s.navLabel}>{t.tabs.me}</span>
          </Link>
        </nav>
        <div data-app-hide>
          <InstallCard t={t.install} compact />
        </div>
      </header>
      <ServiceWorker />
      {children}
      <footer className={`${s.footer} ${look ? `${ev.ftr} ${ev[look]}` : ""}`} data-app-hide data-build={process.env.NEXT_PUBLIC_BUILD}>
        <div className={s.footerInner}>
          <div className={s.footerTop}>
            <Link href={localePath(locale)} className={s.footerLogo} aria-label={landmarks[locale].home}>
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
              <Link href={valentinePath(locale)}>{valentineWords[locale].nav}</Link>
              <Link href={parkourPath(locale)}>{parkourWords[locale].nav}</Link>
              <Link href={friendsPath(locale)}>{friendsWords[locale].nav}</Link>
              {twoPath(locale) && <Link href={twoPath(locale)!}>{twoWords[locale]!.nav}</Link>}
              {idlePath(locale) && <Link href={idlePath(locale)!}>{idleWords[locale]!.nav}</Link>}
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
            <nav className={s.footerRow} aria-label={landmarks[locale].footer}>
              <Link href={localePath(locale, "about/")}>{t.footer.about}</Link>
              <Link href={developersPath(locale)}>{t.footer.developers}</Link>
              <Link href={contributePath(locale)}>{contributeStrings[locale].nav}</Link>
              <AdvertiseLink />
              <SupportLink locale={locale} />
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
      <TableNotices locale={locale} />
      <NoticeWatch locale={locale} />
      <FriendWatch />
      <ErrorLogger />
      <NavProgress />
      <ConsentBanner locale={locale} />
      <TabBar locale={locale} />
    </>
  );
}
