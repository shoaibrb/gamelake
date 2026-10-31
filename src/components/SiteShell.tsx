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
import { HeaderSearch } from "./HeaderSearch";
import { AchievementToast } from "./AchievementToast";
import { dailyHubPath } from "@/lib/dailyRoute";
import { developersPath } from "@/lib/developerStrings";
import { categoryNames, games, gamesSegment, type Category } from "@/lib/games";
import s from "./site.module.css";

export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="18" fill="#C8F53B" />
      <path
        d="M26 12 L48 25 L26 38 Z"
        fill="#0A1F2B"
        stroke="#0A1F2B"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <path
        d="M10 51 q5.5 -5 11 0 t11 0 t11 0 t11 0"
        fill="none"
        stroke="#0A1F2B"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

type ShellProps = {
  locale: Locale;
  /** Path of this page in every language, for the language switcher. */
  alternates: Record<Locale, string>;
  /** Game pages: on phones, hide search and language rows so the game sits near the top. */
  compact?: boolean;
  children: ReactNode;
};

/** Footer columns: board games, puzzles, then the smaller categories stacked together. */
const FOOTER_GROUPS: Category[][] = [["board"], ["puzzle"], ["word", "cards"], ["arcade"]];

export function SiteShell({
  locale,
  alternates,
  compact,
  children,
}: ShellProps) {
  const t = getDictionary(locale);
  return (
    <>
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
          <Link href={`${localePath(locale)}#new`}>{t.nav.new}</Link>
          <Link href={dailyHubPath(locale)}>{t.nav.daily}</Link>
          <Link href={`${localePath(locale)}#board`}>{t.nav.board}</Link>
          <Link href={localePath(locale, "me/")}>{t.nav.myGames}</Link>
        </nav>
        <InstallCard t={t.install} compact />
        <nav className={s.langSelect} aria-label="Language">
          {locales.map((l) => (
            <Link
              key={l}
              href={alternates[l]}
              className={s.langLink}
              aria-current={l === locale ? "true" : undefined}
              hrefLang={l}
              lang={l}
            >
              {l.toUpperCase()}
              <span className="sr-only"> {localeNames[l]}</span>
            </Link>
          ))}
        </nav>
      </header>
      <ServiceWorker />
      {children}
      <footer className={s.footer} data-build={process.env.NEXT_PUBLIC_BUILD}>
        {/* every game, grouped by category: one click from any page to any game, for players and search engines */}
        <nav className={s.footerGames} aria-label={t.search.games}>
          {FOOTER_GROUPS.map((group) => (
            <div key={group.join("-")} className={s.footerCol}>
              {group.map((cat) => (
                <div key={cat}>
                  <h2 className={s.footerHead}>{categoryNames[cat][locale]}</h2>
                  <ul>
                    {games
                      .filter((g) => g.category === cat)
                      .map((g) => (
                        <li key={g.id}>
                          <Link href={localePath(locale, `${gamesSegment[locale]}/${g.slug[locale]}/`)}>{g.name[locale]}</Link>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
          ))}
        </nav>
        <div className={s.footerInner}>
          <div>
            <span className={s.wordmark}>gamelake</span>
            <p className={s.muted}>{t.tagline}</p>
          </div>
          <nav className={s.footerNav} aria-label="Footer">
            <Link href={dailyHubPath(locale)}>{t.nav.daily}</Link>
            <Link href={localePath(locale, "me/")}>{t.nav.myGames}</Link>
            {hasGuides(locale) && (
              <Link href={guidesIndexPath(locale)}>
                {guideStrings[locale].guides}
              </Link>
            )}
            <Link href={localePath(locale, "about/")}>{t.footer.about}</Link>
            <Link href={developersPath(locale)}>{t.footer.developers}</Link>
            <Link href={localePath(locale, "privacy/")}>
              {t.footer.privacy}
            </Link>
            <Link href={localePath(locale, "terms/")}>{t.footer.terms}</Link>
            <a href="mailto:hello@gamelake.com">{t.footer.contact}</a>
          </nav>
        </div>
      </footer>
      <AchievementToast locale={locale} />
      <TabBar locale={locale} />
    </>
  );
}
