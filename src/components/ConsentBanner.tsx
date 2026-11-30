"use client";

import { IntentLink as Link } from "@/components/IntentLink";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n";
import { CONSENT_EVENT, getConsent, isIgnored, loadAnalytics, openConsent, region, setConsent, startGoogleCmp } from "@/lib/consent";
import { loadSiteConfig } from "@/lib/siteConfig";
import s from "./consent.module.css";

const TEXT: Record<Locale, { title: string; body: string; accept: string; decline: string; more: string; settings: string }> = {
  en: {
    title: "Cookies",
    body: "We use analytics cookies to see which games are loved. Your choice, either way.",
    accept: "Accept",
    decline: "Decline",
    more: "Privacy policy",
    settings: "Cookie settings",
  },
  es: {
    title: "Cookies",
    body: "Usamos cookies de analítica para saber qué juegos gustan. Tú decides.",
    accept: "Aceptar",
    decline: "Rechazar",
    more: "Política de privacidad",
    settings: "Ajustes de cookies",
  },
  pt: {
    title: "Cookies",
    body: "Usamos cookies de análise para saber de que jogos gostam. A escolha é sua.",
    accept: "Aceitar",
    decline: "Recusar",
    more: "Política de privacidade",
    settings: "Definições de cookies",
  },
  tr: {
    title: "Çerezler",
    body: "Hangi oyunların sevildiğini görmek için analiz çerezleri kullanırız. Seçim sizin.",
    accept: "Kabul et",
    decline: "Reddet",
    more: "Gizlilik politikası",
    settings: "Çerez ayarları",
  },
  fr: {
    title: "Cookies",
    body: "Nous utilisons des cookies de mesure pour savoir quels jeux plaisent. À vous de choisir.",
    accept: "Accepter",
    decline: "Refuser",
    more: "Politique de confidentialité",
    settings: "Réglages des cookies",
  },
  de: {
    title: "Cookies",
    body: "Wir nutzen Analyse-Cookies, um zu sehen, welche Spiele gefallen. Du entscheidest.",
    accept: "Akzeptieren",
    decline: "Ablehnen",
    more: "Datenschutzerklärung",
    settings: "Cookie-Einstellungen",
  },
  it: {
    title: "Cookie",
    body: "Usiamo cookie di analisi per capire quali giochi vanno per la maggiore. Scegli tu, in ogni caso.",
    accept: "Accetta",
    decline: "Rifiuta",
    more: "Informativa sulla privacy",
    settings: "Impostazioni cookie",
  },
  pl: {
    title: "Ciasteczka",
    body: "Używamy ciasteczek analitycznych, żeby wiedzieć, które gry lubicie najbardziej. Wybór należy do ciebie.",
    accept: "Akceptuję",
    decline: "Odrzucam",
    more: "Polityka prywatności",
    settings: "Ustawienia cookies",
  },
  nl: {
    title: "Cookies",
    body: "We gebruiken analytische cookies om te zien welke spellen populair zijn. Jij kiest, wat je ook kiest.",
    accept: "Accepteren",
    decline: "Weigeren",
    more: "Privacybeleid",
    settings: "Cookie-instellingen",
  },
  sv: {
    title: "Kakor",
    body: "Vi använder analyskakor för att se vilka spel som är älskade. Du bestämmer, oavsett vad du väljer.",
    accept: "Godkänn",
    decline: "Avvisa",
    more: "Integritetspolicy",
    settings: "Cookie-inställningar",
  },
  ja: {
    title: "Cookieについて",
    body: "どのゲームが人気かを知るため、分析用Cookieを使っています。使うかどうかは、あなたが決められます。",
    accept: "同意する",
    decline: "同意しない",
    more: "プライバシーポリシー",
    settings: "Cookie設定",
  },
  ko: {
    title: "쿠키",
    body: "어떤 게임이 사랑받는지 보려고 분석 쿠키를 사용해요. 어느 쪽을 고르든 괜찮아요.",
    accept: "허용",
    decline: "거부",
    more: "개인정보 처리방침",
    settings: "쿠키 설정",
  },
};

/** The footer link that reopens the choice. */
export function CookieSettingsLink({ locale }: { locale: Locale }) {
  return (
    <button type="button" className={s.settingsLink} onClick={openConsent}>
      {TEXT[locale].settings}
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
  const t = TEXT[locale];

  useEffect(() => {
    // the footer's "Cookie settings" reopens it for everyone, team browsers included; only the first ask skips them
    const reopen = () => setOpen(true);
    window.addEventListener(CONSENT_EVENT, reopen);
    if (isIgnored()) return () => window.removeEventListener(CONSENT_EVENT, reopen);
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
  const choose = (v: "yes" | "no") => {
    setConsent(v);
    setOpen(false);
  };
  return (
    <div className={s.banner} role="dialog" aria-label={t.title}>
      <p className={s.text}>
        {t.body}{" "}
        <Link href={localePath(locale, "privacy/")} className={s.more}>
          {t.more}
        </Link>
      </p>
      <div className={s.buttons}>
        <button type="button" className={s.btn} onClick={() => choose("no")}>
          {t.decline}
        </button>
        <button type="button" className={s.btn} onClick={() => choose("yes")}>
          {t.accept}
        </button>
      </div>
    </div>
  );
}
