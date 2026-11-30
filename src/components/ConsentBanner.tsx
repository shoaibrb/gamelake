"use client";

import { IntentLink as Link } from "@/components/IntentLink";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { localePath } from "@/lib/i18n";
import { CONSENT_EVENT, getAdsConsent, getConsent, isIgnored, loadAnalytics, openConsent, region, setAdsConsent, setConsent, startGoogleCmp } from "@/lib/consent";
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

type Opt = { more: string; title: string; lead: string; needed: string; neededSub: string; analytics: string; analyticsSub: string; ads: string; adsSub: string; save: string; all: string };

/** "More options": analytics and personalised ads chosen apart (Shoaib picked B + C, 30 Nov 2026). */
const OPT: Record<Locale, Opt> = {
  en: {
    more: "More options",
    title: "Cookie options",
    lead: "Pick what GameLake may use. You can change this any time under Cookie settings in the footer.",
    needed: "Needed for the site",
    neededSub: "Saves your progress, settings and sign-in. Always on.",
    analytics: "Analytics",
    analyticsSub: "Counts which games are played so we know what to make next.",
    ads: "Personalised ads",
    adsSub: "Lets Google choose ads for you. Off: ads don't use cookies to profile you.",
    save: "Save choices",
    all: "Accept all",
  },
  es: {
    more: "Más opciones",
    title: "Opciones de cookies",
    lead: "Elige qué puede usar GameLake. Puedes cambiarlo cuando quieras en Ajustes de cookies, al pie de la página.",
    needed: "Necesarias para el sitio",
    neededSub: "Guardan tu progreso, tus ajustes y tu sesión. Siempre activas.",
    analytics: "Analítica",
    analyticsSub: "Cuenta qué juegos se juegan para saber qué hacer después.",
    ads: "Anuncios personalizados",
    adsSub: "Deja que Google elija anuncios para ti. Desactivado: los anuncios no usan cookies para perfilarte.",
    save: "Guardar",
    all: "Aceptar todo",
  },
  pt: {
    more: "Mais opções",
    title: "Opções de cookies",
    lead: "Escolha o que o GameLake pode usar. Você pode mudar quando quiser em Configurações de cookies, no rodapé.",
    needed: "Necessários para o site",
    neededSub: "Guardam seu progresso, configurações e login. Sempre ligados.",
    analytics: "Análise",
    analyticsSub: "Conta quais jogos são jogados para sabermos o que fazer a seguir.",
    ads: "Anúncios personalizados",
    adsSub: "Deixa o Google escolher anúncios para você. Desligado: os anúncios não usam cookies para traçar seu perfil.",
    save: "Salvar escolhas",
    all: "Aceitar tudo",
  },
  tr: {
    more: "Daha fazla seçenek",
    title: "Çerez seçenekleri",
    lead: "GameLake'in neleri kullanabileceğini seç. İstediğin zaman alt bilgideki Çerez ayarları'ndan değiştirebilirsin.",
    needed: "Site için gerekli",
    neededSub: "İlerlemeni, ayarlarını ve oturumunu saklar. Her zaman açık.",
    analytics: "Analitik",
    analyticsSub: "Sırada ne yapacağımızı bilmek için hangi oyunların oynandığını sayar.",
    ads: "Kişiselleştirilmiş reklamlar",
    adsSub: "Reklamları Google senin için seçer. Kapalı: reklamlar seni profillemek için çerez kullanmaz.",
    save: "Seçimleri kaydet",
    all: "Tümünü kabul et",
  },
  fr: {
    more: "Plus d'options",
    title: "Options des cookies",
    lead: "Choisissez ce que GameLake peut utiliser. Vous pouvez changer d'avis à tout moment via Paramètres des cookies, en bas de page.",
    needed: "Nécessaires au site",
    neededSub: "Gardent votre progression, vos réglages et votre connexion. Toujours actifs.",
    analytics: "Mesure d'audience",
    analyticsSub: "Compte les jeux joués pour savoir quoi créer ensuite.",
    ads: "Annonces personnalisées",
    adsSub: "Google choisit les annonces pour vous. Désactivé : les annonces n'utilisent pas de cookies pour vous profiler.",
    save: "Enregistrer",
    all: "Tout accepter",
  },
  de: {
    more: "Weitere Optionen",
    title: "Cookie-Optionen",
    lead: "Wähle, was GameLake nutzen darf. Du kannst es jederzeit unter Cookie-Einstellungen in der Fußzeile ändern.",
    needed: "Für die Seite nötig",
    neededSub: "Speichern deinen Fortschritt, deine Einstellungen und deine Anmeldung. Immer an.",
    analytics: "Analyse",
    analyticsSub: "Zählt, welche Spiele gespielt werden, damit wir wissen, was wir als Nächstes machen.",
    ads: "Personalisierte Werbung",
    adsSub: "Google wählt Werbung für dich aus. Aus: Die Werbung nutzt keine Cookies für ein Profil von dir.",
    save: "Auswahl speichern",
    all: "Alle akzeptieren",
  },
  pl: {
    more: "Więcej opcji",
    title: "Opcje plików cookie",
    lead: "Wybierz, czego GameLake może używać. Możesz to zmienić w każdej chwili w Ustawieniach cookie w stopce.",
    needed: "Potrzebne do działania strony",
    neededSub: "Zapisują twoje postępy, ustawienia i logowanie. Zawsze włączone.",
    analytics: "Analityka",
    analyticsSub: "Liczy, w które gry się gra, żebyśmy wiedzieli, co robić dalej.",
    ads: "Spersonalizowane reklamy",
    adsSub: "Google dobiera reklamy dla ciebie. Wyłączone: reklamy nie używają plików cookie do profilowania.",
    save: "Zapisz wybór",
    all: "Akceptuj wszystkie",
  },
  it: {
    more: "Altre opzioni",
    title: "Opzioni dei cookie",
    lead: "Scegli cosa può usare GameLake. Puoi cambiarlo quando vuoi da Impostazioni cookie, in fondo alla pagina.",
    needed: "Necessari al sito",
    neededSub: "Salvano i tuoi progressi, le impostazioni e l'accesso. Sempre attivi.",
    analytics: "Analisi",
    analyticsSub: "Conta quali giochi si giocano, per sapere cosa fare dopo.",
    ads: "Annunci personalizzati",
    adsSub: "Google sceglie gli annunci per te. Disattivati: gli annunci non usano cookie per profilarti.",
    save: "Salva scelte",
    all: "Accetta tutto",
  },
  nl: {
    more: "Meer opties",
    title: "Cookie-opties",
    lead: "Kies wat GameLake mag gebruiken. Je kunt het altijd wijzigen via Cookie-instellingen onderaan de pagina.",
    needed: "Nodig voor de site",
    neededSub: "Bewaren je voortgang, instellingen en login. Altijd aan.",
    analytics: "Analyse",
    analyticsSub: "Telt welke spellen gespeeld worden, zodat we weten wat we hierna maken.",
    ads: "Gepersonaliseerde advertenties",
    adsSub: "Google kiest advertenties voor je. Uit: advertenties gebruiken geen cookies om een profiel van je te maken.",
    save: "Keuzes opslaan",
    all: "Alles accepteren",
  },
  sv: {
    more: "Fler alternativ",
    title: "Cookie-alternativ",
    lead: "Välj vad GameLake får använda. Du kan ändra det när som helst under Cookie-inställningar längst ner.",
    needed: "Behövs för sidan",
    neededSub: "Sparar dina framsteg, inställningar och inloggning. Alltid på.",
    analytics: "Analys",
    analyticsSub: "Räknar vilka spel som spelas så att vi vet vad vi ska göra härnäst.",
    ads: "Personanpassade annonser",
    adsSub: "Google väljer annonser åt dig. Av: annonserna använder inga cookies för att profilera dig.",
    save: "Spara val",
    all: "Godkänn alla",
  },
  ja: {
    more: "その他のオプション",
    title: "Cookieのオプション",
    lead: "GameLakeが使えるものを選んでください。フッターの「Cookie設定」からいつでも変更できます。",
    needed: "サイトに必要",
    neededSub: "進行状況、設定、ログインを保存します。常にオンです。",
    analytics: "分析",
    analyticsSub: "どのゲームが遊ばれているかを数え、次に作るものを決めます。",
    ads: "パーソナライズ広告",
    adsSub: "Googleがあなた向けの広告を選びます。オフにすると、広告はプロファイル作成にCookieを使いません。",
    save: "選択を保存",
    all: "すべて許可",
  },
  ko: {
    more: "더 많은 옵션",
    title: "쿠키 옵션",
    lead: "GameLake가 사용할 수 있는 것을 고르세요. 바닥글의 쿠키 설정에서 언제든지 바꿀 수 있어요.",
    needed: "사이트에 필요",
    neededSub: "진행 상황, 설정, 로그인을 저장해요. 항상 켜져 있어요.",
    analytics: "분석",
    analyticsSub: "어떤 게임을 하는지 세어 다음에 만들 것을 정해요.",
    ads: "맞춤 광고",
    adsSub: "Google이 맞춤 광고를 골라요. 끄면 광고가 프로필을 만들기 위해 쿠키를 쓰지 않아요.",
    save: "선택 저장",
    all: "모두 허용",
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
  const [opts, setOpts] = useState(false);
  const [an, setAn] = useState(false);
  const [ad, setAd] = useState(false);
  const t = TEXT[locale];
  const o = OPT[locale];

  useEffect(() => {
    // the footer's "Cookie settings" reopens it for everyone, team browsers included; only the first ask skips them
    const reopen = () => {
      setOpts(false);
      setOpen(true);
    };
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
    setAdsConsent(v);
    setOpen(false);
  };
  const showOpts = () => {
    setAn(getConsent() === "yes");
    setAd(getAdsConsent() === "yes");
    setOpts(true);
  };
  const save = () => {
    setConsent(an ? "yes" : "no");
    setAdsConsent(ad ? "yes" : "no");
    setOpen(false);
  };
  if (opts) {
    const row = (label: string, sub: string, on: boolean, set: ((v: boolean) => void) | null) => (
      <div className={s.opt}>
        <div className={s.optText}>
          <span className={s.optName}>{label}</span>
          <span className={s.optSub}>{sub}</span>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={on}
          aria-label={label}
          disabled={!set}
          className={s.sw}
          onClick={set ? () => set(!on) : undefined}
        />
      </div>
    );
    return (
      <div className={`${s.banner} ${s.panel}`} role="dialog" aria-label={o.title}>
        <h2 className={s.title}>{o.title}</h2>
        <p className={s.lead}>{o.lead}</p>
        {row(o.needed, o.neededSub, true, null)}
        {row(o.analytics, o.analyticsSub, an, setAn)}
        {row(o.ads, o.adsSub, ad, setAd)}
        <div className={s.buttons}>
          <button type="button" className={`${s.btn} ${s.solid}`} onClick={save}>
            {o.save}
          </button>
          <button type="button" className={`${s.btn} ${s.accept}`} onClick={() => choose("yes")}>
            {o.all}
          </button>
        </div>
      </div>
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
        <button type="button" className={`${s.btn} ${s.solid}`} onClick={() => choose("no")}>
          {t.decline}
        </button>
        <button type="button" className={`${s.btn} ${s.accept}`} onClick={() => choose("yes")}>
          {t.accept}
        </button>
      </div>
      <button type="button" className={s.optLink} onClick={showOpts}>
        {o.more}
      </button>
    </div>
  );
}
