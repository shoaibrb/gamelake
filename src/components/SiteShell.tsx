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
import { ServiceWorker } from "./Pwa";
import { TabBar } from "./TabBar";
import { HeaderMe } from "./HeaderMe";
import { RematchInbox } from "./RematchInbox";
import { TableNotices } from "./TableNotices";
import { NoticeWatch } from "./notices/NoticeWatch";
import { FriendWatch } from "./FriendWatch";
import { AuthWatch } from "./auth/AuthWatch";
import { ErrorLogger } from "./ErrorLogger";
import { NavProgress } from "./NavProgress";
import { OfflineWatcher } from "./OfflineWatcher";
import { AppLinks } from "./AppMode";
import { HeaderSearch } from "./HeaderSearch";
import { HeaderCode } from "./HeaderCode";
import { headerCodeWords } from "@/lib/headerCodeWords";
import { AchievementToast } from "./AchievementToast";
import { ConsentBanner, CookieSettingsLink } from "./ConsentBanner";
import { dailyHubPath } from "@/lib/dailyRoute";
import { developersPath } from "@/lib/developerStrings";
import { type Category } from "@/lib/gameCovers";
import { HeaderMenu } from "./HeaderMenu";
import { CouplesHeart } from "./CouplesHeart";
import { LangFlag } from "./LangFlag";
import { KindBadge, KIND_ACCENT, KIND_TINT } from "./home/KindIcon";
import { footerWords } from "@/lib/footerWords";
import { couplesPath, couplesWords } from "@/lib/couples";
import { christmasPath, christmasSeason, christmasWords } from "@/lib/christmas";
import { valentinePath, valentineWords } from "@/lib/valentine";
import { newYearPath, newYearWords } from "@/lib/newyear";
import { parkourPath, parkourWords } from "@/lib/parkour";
import { twoPath, twoWords } from "@/lib/twoPlayerGames";
import { footballNav, footballPath } from "@/lib/footballHub";
import { quizNav, quizPath } from "@/lib/quizHub";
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
  localePath(l, "about/"),
  localePath(l, "privacy/"),
  localePath(l, "terms/"),
]);

/** The footer's kinds of game, in the home page's order; couples links its hub. */
const FOOTER_KINDS: Category[] = ["arcade", "io", "idle", "puzzle", "word", "cards", "board", "couples"];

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
        {!compact && (
          <div className={s.codeSlot}>
            <HeaderCode locale={locale} label={headerCodeWords[locale]} />
          </div>
        )}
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
          <Link href={localePath(locale, "leaderboard/")} className={s.navItem}>
            <svg className={s.navIcon} viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
              <path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M9 20h6" />
            </svg>
            <span className={s.navLabel}>{t.tabs.leaderboard}</span>
          </Link>
          <Link href={localePath(locale, "me/")} className={s.navItem} style={{ position: "relative" }}>
            <HeaderMe className={s.navIcon} />
            <span className={s.meDot} aria-hidden="true" />
            <span className={s.navLabel}>{t.tabs.me}</span>
          </Link>
        </nav>
      </header>
      <ServiceWorker />
      {children}
      <footer className={`${s.footer} ${look ? `${ev.ftr} ${ev[look]}` : ""}`} data-app-hide data-build={process.env.NEXT_PUBLIC_BUILD}>
        <div className={s.footerInner}>
          <div className={s.footTop}>
            <Link href={localePath(locale)} className={s.footerLogo} aria-label={landmarks[locale].home}>
              <span className={s.footerWordmark}>gamelake</span>
            </Link>
            <span className={s.footTag}>{t.tagline}</span>
            <span className={s.footSocial}>
              <a href="https://www.instagram.com/gamelake_/" rel="noopener me" aria-label="Instagram">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
              </a>
              <a href="https://www.pinterest.com/gamelake_/" rel="noopener me" aria-label="Pinterest">
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M10.5 20.5l1.6-7.2M12.1 13.3c-.6-1.7.2-4 2.2-4 2.6 0 2.8 4.5.2 5.6-1 .4-1.8-.2-2.1-.9" /></svg>
              </a>
            </span>
          </div>
          {/* the kinds of game as tiles (29 Nov 2026, Shoaib approved the footer canvas); 9+ split into two even rows */}
          <nav className={s.footKinds} aria-label={t.search.games} style={{ ["--n" as string]: FOOTER_KINDS.length > 8 ? Math.ceil(FOOTER_KINDS.length / 2) : FOOTER_KINDS.length }}>
            {FOOTER_KINDS.map((k) => (
              <Link key={k} href={k === "couples" ? couplesPath(locale) : categoryPath(locale, k)} className={s.footKind} style={{ ["--k" as string]: KIND_ACCENT[k], ["--kt" as string]: KIND_TINT[k] }}>
                <KindBadge kind={k} size={32} />
                <span>{k === "couples" ? couplesWords[locale].nav : t.footer.cats[k]}</span>
              </Link>
            ))}
          </nav>
          <div className={s.footCols}>
            <nav aria-labelledby="ft-ways">
              <h2 id="ft-ways" className={s.footHead}>{footerWords[locale].ways}</h2>
              <Link href={dailyHubPath(locale)}>{t.nav.daily}</Link>
              <Link href={friendsPath(locale)}>{friendsWords[locale].nav}</Link>
              {twoPath(locale) && <Link href={twoPath(locale)!}>{twoWords[locale]!.nav}</Link>}
              <Link href={parkourPath(locale)}>{parkourWords[locale].nav}</Link>
              <Link href={footballPath(locale)}>{footballNav[locale]}</Link>
              <Link href={quizPath(locale)}>{quizNav[locale]}</Link>
              {hasGuides(locale) && <Link href={guidesIndexPath(locale)}>{guideStrings[locale].guides}</Link>}
            </nav>
            <nav aria-labelledby="ft-season">
              <h2 id="ft-season" className={s.footHead}>{footerWords[locale].season}</h2>
              <Link href={christmasPath(locale)}>{christmasWords[locale].nav}</Link>
              <Link href={newYearPath(locale)}>{newYearWords[locale].nav}</Link>
              <Link href={valentinePath(locale)}>{valentineWords[locale].nav}</Link>
            </nav>
            <nav aria-labelledby="ft-site">
              <h2 id="ft-site" className={s.footHead}>GameLake</h2>
              <Link href={localePath(locale, "about/")}>{t.footer.about}</Link>
              <Link href={developersPath(locale)}>{t.footer.developers}</Link>
              <AdvertiseLink />
              <SupportLink locale={locale} />
              <Link href={`${localePath(locale, "about/")}#contact`}>{t.footer.contact}</Link>
              <Link href={localePath(locale, "privacy/")}>{t.footer.privacy}</Link>
              <CookieSettingsLink locale={locale} />
              <Link href={localePath(locale, "terms/")}>{t.footer.terms}</Link>
            </nav>
          </div>
          <div className={s.footerBar}>
            <span>© {new Date().getFullYear()} GameLake</span>
            {/* languages: flag + code, a two-column menu (8 a column) that opens upwards */}
            <HeaderMenu
              className={s.footerLang}
              label={`${LANGUAGE_LABEL[locale]}: ${localeNames[locale]}`}
              summary={
                <>
                  <LangFlag locale={locale} />
                  <span>{locale.toUpperCase()}</span>
                </>
              }
            >
              <nav aria-label={LANGUAGE_LABEL[locale]} className={`${s.langList} ${s.langCols}`}>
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
        </div>
      </footer>
      <AchievementToast locale={locale} />
      <RematchInbox locale={locale} />
      <TableNotices locale={locale} />
      <NoticeWatch locale={locale} />
      <FriendWatch />
      <AuthWatch locale={locale} />
      <ErrorLogger />
      <NavProgress />
      <ConsentBanner locale={locale} />
      <TabBar locale={locale} />
    </>
  );
}
