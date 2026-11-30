"use client";

import { IntentLink as Link } from "@/components/IntentLink";
import { lazy, Suspense, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n";
import {
  getAdsConsent,
  getConsent,
  setAdsConsent,
  setConsent,
} from "@/lib/consent";
import s from "./consent.module.css";

const TEXT: Record<
  Locale,
  {
    title: string;
    body: string;
    accept: string;
    decline: string;
    more: string;
  }
> = {
  en: {
    title: "Cookies",
    body: "We use analytics cookies to see which games are loved. Your choice, either way.",
    accept: "Accept",
    decline: "Decline",
    more: "Privacy policy",
  },
  es: {
    title: "Cookies",
    body: "Usamos cookies de analítica para saber qué juegos gustan. Tú decides.",
    accept: "Aceptar",
    decline: "Rechazar",
    more: "Política de privacidad",
  },
  pt: {
    title: "Cookies",
    body: "Usamos cookies de análise para saber de que jogos gostam. A escolha é sua.",
    accept: "Aceitar",
    decline: "Recusar",
    more: "Política de privacidade",
  },
  tr: {
    title: "Çerezler",
    body: "Hangi oyunların sevildiğini görmek için analiz çerezleri kullanırız. Seçim sizin.",
    accept: "Kabul et",
    decline: "Reddet",
    more: "Gizlilik politikası",
  },
  fr: {
    title: "Cookies",
    body: "Nous utilisons des cookies de mesure pour savoir quels jeux plaisent. À vous de choisir.",
    accept: "Accepter",
    decline: "Refuser",
    more: "Politique de confidentialité",
  },
  de: {
    title: "Cookies",
    body: "Wir nutzen Analyse-Cookies, um zu sehen, welche Spiele gefallen. Du entscheidest.",
    accept: "Akzeptieren",
    decline: "Ablehnen",
    more: "Datenschutzerklärung",
  },
  it: {
    title: "Cookie",
    body: "Usiamo cookie di analisi per capire quali giochi vanno per la maggiore. Scegli tu, in ogni caso.",
    accept: "Accetta",
    decline: "Rifiuta",
    more: "Informativa sulla privacy",
  },
  pl: {
    title: "Ciasteczka",
    body: "Używamy ciasteczek analitycznych, żeby wiedzieć, które gry lubicie najbardziej. Wybór należy do ciebie.",
    accept: "Akceptuję",
    decline: "Odrzucam",
    more: "Polityka prywatności",
  },
  nl: {
    title: "Cookies",
    body: "We gebruiken analytische cookies om te zien welke spellen populair zijn. Jij kiest, wat je ook kiest.",
    accept: "Accepteren",
    decline: "Weigeren",
    more: "Privacybeleid",
  },
  sv: {
    title: "Kakor",
    body: "Vi använder analyskakor för att se vilka spel som är älskade. Du bestämmer, oavsett vad du väljer.",
    accept: "Godkänn",
    decline: "Avvisa",
    more: "Integritetspolicy",
  },
  ja: {
    title: "Cookieについて",
    body: "どのゲームが人気かを知るため、分析用Cookieを使っています。使うかどうかは、あなたが決められます。",
    accept: "同意する",
    decline: "同意しない",
    more: "プライバシーポリシー",
  },
  ko: {
    title: "쿠키",
    body: "어떤 게임이 사랑받는지 보려고 분석 쿠키를 사용해요. 어느 쪽을 고르든 괜찮아요.",
    accept: "허용",
    decline: "거부",
    more: "개인정보 처리방침",
  },
};

/** "More options" (the panel and its words load only when tapped: ConsentOptions.tsx). */
const MORE: Record<Locale, string> = {
  en: "More options",
  es: "Más opciones",
  pt: "Mais opções",
  tr: "Daha fazla seçenek",
  fr: "Plus d'options",
  de: "Weitere Optionen",
  pl: "Więcej opcji",
  it: "Altre opzioni",
  nl: "Meer opties",
  sv: "Fler alternativ",
  ja: "その他のオプション",
  ko: "더 많은 옵션",
};
const ConsentOptions = lazy(() => import("./ConsentOptions"));

/** The cookie notice: Decline and Accept filled alike, and More options (Shoaib picked B + C, 30 Nov 2026). */
export default function ConsentNotice({
  locale,
  onDone,
}: {
  locale: Locale;
  onDone: () => void;
}) {
  const [opts, setOpts] = useState(false);
  const [an, setAn] = useState(false);
  const [ad, setAd] = useState(false);
  const t = TEXT[locale];
  const choose = (v: "yes" | "no") => {
    setConsent(v);
    setAdsConsent(v);
    onDone();
  };
  const showOpts = () => {
    setAn(getConsent() === "yes");
    setAd(getAdsConsent() === "yes");
    setOpts(true);
  };
  const save = () => {
    setConsent(an ? "yes" : "no");
    setAdsConsent(ad ? "yes" : "no");
    onDone();
  };
  if (opts) {
    return (
      <Suspense fallback={null}>
        <ConsentOptions
          locale={locale}
          an={an}
          ad={ad}
          setAn={setAn}
          setAd={setAd}
          onSave={save}
          onAll={() => choose("yes")}
        />
      </Suspense>
    );
  }
  return (
    <div className={`${s.banner} ${s.ask}`} role="dialog" aria-label={t.title}>
      <p className={s.text}>
        {t.body}{" "}
        <Link href={localePath(locale, "privacy/")} className={s.more}>
          {t.more}
        </Link>
      </p>
      <div className={s.buttons}>
        <button
          type="button"
          className={`${s.btn} ${s.solid}`}
          onClick={() => choose("no")}
        >
          {t.decline}
        </button>
        <button
          type="button"
          className={`${s.btn} ${s.accept}`}
          onClick={() => choose("yes")}
        >
          {t.accept}
        </button>
      </div>
      <button type="button" className={s.optLink} onClick={showOpts}>
        {MORE[locale]}
      </button>
    </div>
  );
}
