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
import { AchievementToast } from "./AchievementToast";
import { dailyHubPath } from "@/lib/dailyRoute";
import { developersPath } from "@/lib/developerStrings";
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
        <form className={s.search} role="search" action={localePath(locale)}>
          <label htmlFor="q" className="sr-only">
            {t.searchLabel}
          </label>
          <svg
            className={s.searchIcon}
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--ink-muted)"
            strokeWidth="2.5"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20 L16 16" />
          </svg>
          <input
            id="q"
            name="q"
            type="search"
            className={s.searchInput}
            placeholder={t.searchPlaceholder}
          />
        </form>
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
        <div className={s.footerInner}>
          <div>
            <span className={s.wordmark}>gamelake</span>
            <p className={s.muted}>{t.tagline}</p>
          </div>
          <nav className={s.footerNav} aria-label="Footer">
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
