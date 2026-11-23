"use client";

import { useEffect } from "react";
import { localeNames, localePath, locales, type Locale } from "@/lib/i18n";
import { rememberAppLanguage, useAppMode } from "@/lib/appMode";
import o from "./offline.module.css";

/**
 * In the Android app, links to guides and info pages open in a browser tab (a Custom Tab over the
 * app; closing it comes straight back), so the app itself stays the library, the games, Daily and
 * My games. Links to other websites do the same. Does nothing on the website.
 * `browserPaths`: path prefixes of those pages, in every language (worked out on the server).
 */
export function AppLinks({ browserPaths }: { browserPaths: string[] }) {
  const app = useAppMode();
  useEffect(() => {
    if (!app) return;
    const prefixes = browserPaths;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const url = new URL(a.href, location.href);
      const outside = url.origin !== location.origin;
      if (outside || prefixes.some((p) => url.pathname.startsWith(p))) {
        e.preventDefault();
        window.open(url.href, "_blank", "noopener");
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [app, browserPaths]);
  return null;
}

const TITLE: Record<Locale, string> = {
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

/** My games › Language, in the app only (the website has its language list in the footer). */
export function AppLanguage({ locale }: { locale: Locale }) {
  const app = useAppMode();
  if (!app) return null;
  return (
    <section className={o.section} aria-labelledby="gl-app-lang" style={{ marginBottom: "var(--space-6)" }}>
      <h2 id="gl-app-lang" className={o.sectionTitle}>
        {TITLE[locale]}
      </h2>
      <div className={o.langGrid}>
        {locales.map((l) => (
          <a
            key={l}
            href={localePath(l, "me/")}
            lang={l}
            className={`${o.langBtn} ${l === locale ? o.langOn : ""}`}
            aria-current={l === locale ? "true" : undefined}
            onClick={() => rememberAppLanguage(l)}
          >
            {localeNames[l]}
          </a>
        ))}
      </div>
    </section>
  );
}
