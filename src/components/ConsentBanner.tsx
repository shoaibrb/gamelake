"use client";

import { lazy, Suspense, useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import {
  CONSENT_EVENT,
  getConsent,
  isIgnored,
  loadAnalytics,
  openConsent,
  region,
  startGoogleCmp,
} from "@/lib/consent";
import { loadSiteConfig } from "@/lib/siteConfig";
import s from "./consent.module.css";

const SETTINGS: Record<Locale, string> = {
  en: "Cookie settings",
  es: "Ajustes de cookies",
  pt: "Definições de cookies",
  tr: "Çerez ayarları",
  fr: "Réglages des cookies",
  de: "Cookie-Einstellungen",
  it: "Impostazioni cookie",
  pl: "Ustawienia cookies",
  nl: "Cookie-instellingen",
  sv: "Cookie-inställningar",
  ja: "Cookie設定",
  ko: "쿠키 설정",
};

/** The notice itself (its words in 12 languages) loads only when it opens: ConsentNotice.tsx. */
const ConsentNotice = lazy(() => import("./ConsentNotice"));

/** The footer link that reopens the choice. */
export function CookieSettingsLink({ locale }: { locale: Locale }) {
  return (
    <button type="button" className={s.settingsLink} onClick={openConsent}>
      {SETTINGS[locale]}
    </button>
  );
}

/**
 * Asks once whether Google Analytics may be used. Accept and Decline look the same;
 * nothing from Google is loaded before "Accept". Not shown to the owner's own browser.
 * In the EU/EEA, UK and Switzerland Google's own banner (AdSense › Privacy & messaging) takes over when Admin › Ads
 * switches it on, since the ads on guides need its consent; this one stays for Türkiye and Brazil.
 */
export function ConsentBanner({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // the footer's "Cookie settings" reopens it for everyone, team browsers included; only the first ask skips them
    const reopen = () => setOpen(true);
    window.addEventListener(CONSENT_EVENT, reopen);
    if (isIgnored())
      return () => window.removeEventListener(CONSENT_EVENT, reopen);
    let alive = true;
    // EU/EEA, UK, Switzerland: Google's banner instead of this one once Admin › Ads switches it on (src/lib/adSettings.ts)
    Promise.all([region(), loadSiteConfig()]).then(([r, cfg]) => {
      if (!alive) return;
      if (r.gdpr && cfg.cmp) {
        startGoogleCmp(cfg.cmp.client);
        loadAnalytics();
        return;
      }
      // asked once per browser: after any choice this never shows again (except via the footer link)
      if (getConsent() === null) {
        if (r.ask) setOpen(true);
        else loadAnalytics(true);
      } else loadAnalytics();
    });
    return () => {
      alive = false;
      window.removeEventListener(CONSENT_EVENT, reopen);
    };
  }, []);

  if (!open) return null;
  return (
    <Suspense fallback={null}>
      <ConsentNotice locale={locale} onDone={() => setOpen(false)} />
    </Suspense>
  );
}
