"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n";
import { CONSENT_EVENT, getConsent, isIgnored, loadAnalytics, openConsent, setConsent } from "@/lib/consent";
import s from "./consent.module.css";

const TEXT: Record<Locale, { title: string; body: string; accept: string; decline: string; more: string; settings: string }> = {
  en: {
    title: "Cookies",
    body: "We'd like to use Google Analytics cookies to see which games people enjoy. Games work the same either way, and nothing is loaded unless you accept.",
    accept: "Accept",
    decline: "Decline",
    more: "Privacy policy",
    settings: "Cookie settings",
  },
  es: {
    title: "Cookies",
    body: "Nos gustaría usar cookies de Google Analytics para saber qué juegos disfruta la gente. Los juegos funcionan igual y no se carga nada si no aceptas.",
    accept: "Aceptar",
    decline: "Rechazar",
    more: "Política de privacidad",
    settings: "Ajustes de cookies",
  },
  pt: {
    title: "Cookies",
    body: "Gostaríamos de usar cookies do Google Analytics para saber de que jogos as pessoas gostam. Os jogos funcionam da mesma forma e nada é carregado se você não aceitar.",
    accept: "Aceitar",
    decline: "Recusar",
    more: "Política de privacidade",
    settings: "Definições de cookies",
  },
  tr: {
    title: "Çerezler",
    body: "Hangi oyunların sevildiğini görmek için Google Analytics çerezleri kullanmak istiyoruz. Oyunlar her iki durumda da aynı çalışır; kabul etmezseniz hiçbir şey yüklenmez.",
    accept: "Kabul et",
    decline: "Reddet",
    more: "Gizlilik politikası",
    settings: "Çerez ayarları",
  },
  fr: {
    title: "Cookies",
    body: "Nous aimerions utiliser les cookies de Google Analytics pour savoir quels jeux plaisent. Les jeux fonctionnent de la même façon et rien n'est chargé si vous n'acceptez pas.",
    accept: "Accepter",
    decline: "Refuser",
    more: "Politique de confidentialité",
    settings: "Réglages des cookies",
  },
  de: {
    title: "Cookies",
    body: "Wir möchten Google-Analytics-Cookies verwenden, um zu sehen, welche Spiele gefallen. Die Spiele funktionieren in beiden Fällen gleich, und ohne deine Zustimmung wird nichts geladen.",
    accept: "Akzeptieren",
    decline: "Ablehnen",
    more: "Datenschutzerklärung",
    settings: "Cookie-Einstellungen",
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
 */
export function ConsentBanner({ locale }: { locale: Locale }) {
  const [open, setOpen] = useState(false);
  const t = TEXT[locale];

  useEffect(() => {
    if (isIgnored()) return;
    loadAnalytics();
    if (getConsent() === null) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(CONSENT_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_EVENT, reopen);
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
