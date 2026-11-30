"use client";

import type { Locale } from "@/lib/i18n";
import s from "./consent.module.css";

type Opt = {
  title: string;
  lead: string;
  needed: string;
  neededSub: string;
  analytics: string;
  analyticsSub: string;
  ads: string;
  adsSub: string;
  save: string;
  all: string;
};

/** "More options": analytics and personalised ads chosen apart (Shoaib picked B + C, 30 Nov 2026). */
const OPT: Record<Locale, Opt> = {
  en: {
    title: "Cookie options",
    lead: "Pick what GameLake may use. You can change this any time under Cookie settings in the footer.",
    needed: "Needed for the site",
    neededSub: "Saves your progress, settings and sign-in. Always on.",
    analytics: "Analytics",
    analyticsSub: "Counts which games are played so we know what to make next.",
    ads: "Personalised ads",
    adsSub:
      "Lets Google choose ads for you. Off: ads don't use cookies to profile you.",
    save: "Save choices",
    all: "Accept all",
  },
  es: {
    title: "Opciones de cookies",
    lead: "Elige qué puede usar GameLake. Puedes cambiarlo cuando quieras en Ajustes de cookies, al pie de la página.",
    needed: "Necesarias para el sitio",
    neededSub: "Guardan tu progreso, tus ajustes y tu sesión. Siempre activas.",
    analytics: "Analítica",
    analyticsSub: "Cuenta qué juegos se juegan para saber qué hacer después.",
    ads: "Anuncios personalizados",
    adsSub:
      "Deja que Google elija anuncios para ti. Desactivado: los anuncios no usan cookies para perfilarte.",
    save: "Guardar",
    all: "Aceptar todo",
  },
  pt: {
    title: "Opções de cookies",
    lead: "Escolha o que o GameLake pode usar. Você pode mudar quando quiser em Configurações de cookies, no rodapé.",
    needed: "Necessários para o site",
    neededSub: "Guardam seu progresso, configurações e login. Sempre ligados.",
    analytics: "Análise",
    analyticsSub:
      "Conta quais jogos são jogados para sabermos o que fazer a seguir.",
    ads: "Anúncios personalizados",
    adsSub:
      "Deixa o Google escolher anúncios para você. Desligado: os anúncios não usam cookies para traçar seu perfil.",
    save: "Salvar escolhas",
    all: "Aceitar tudo",
  },
  tr: {
    title: "Çerez seçenekleri",
    lead: "GameLake'in neleri kullanabileceğini seç. İstediğin zaman alt bilgideki Çerez ayarları'ndan değiştirebilirsin.",
    needed: "Site için gerekli",
    neededSub: "İlerlemeni, ayarlarını ve oturumunu saklar. Her zaman açık.",
    analytics: "Analitik",
    analyticsSub:
      "Sırada ne yapacağımızı bilmek için hangi oyunların oynandığını sayar.",
    ads: "Kişiselleştirilmiş reklamlar",
    adsSub:
      "Reklamları Google senin için seçer. Kapalı: reklamlar seni profillemek için çerez kullanmaz.",
    save: "Seçimleri kaydet",
    all: "Tümünü kabul et",
  },
  fr: {
    title: "Options des cookies",
    lead: "Choisissez ce que GameLake peut utiliser. Vous pouvez changer d'avis à tout moment via Paramètres des cookies, en bas de page.",
    needed: "Nécessaires au site",
    neededSub:
      "Gardent votre progression, vos réglages et votre connexion. Toujours actifs.",
    analytics: "Mesure d'audience",
    analyticsSub: "Compte les jeux joués pour savoir quoi créer ensuite.",
    ads: "Annonces personnalisées",
    adsSub:
      "Google choisit les annonces pour vous. Désactivé : les annonces n'utilisent pas de cookies pour vous profiler.",
    save: "Enregistrer",
    all: "Tout accepter",
  },
  de: {
    title: "Cookie-Optionen",
    lead: "Wähle, was GameLake nutzen darf. Du kannst es jederzeit unter Cookie-Einstellungen in der Fußzeile ändern.",
    needed: "Für die Seite nötig",
    neededSub:
      "Speichern deinen Fortschritt, deine Einstellungen und deine Anmeldung. Immer an.",
    analytics: "Analyse",
    analyticsSub:
      "Zählt, welche Spiele gespielt werden, damit wir wissen, was wir als Nächstes machen.",
    ads: "Personalisierte Werbung",
    adsSub:
      "Google wählt Werbung für dich aus. Aus: Die Werbung nutzt keine Cookies für ein Profil von dir.",
    save: "Auswahl speichern",
    all: "Alle akzeptieren",
  },
  pl: {
    title: "Opcje plików cookie",
    lead: "Wybierz, czego GameLake może używać. Możesz to zmienić w każdej chwili w Ustawieniach cookie w stopce.",
    needed: "Potrzebne do działania strony",
    neededSub:
      "Zapisują twoje postępy, ustawienia i logowanie. Zawsze włączone.",
    analytics: "Analityka",
    analyticsSub:
      "Liczy, w które gry się gra, żebyśmy wiedzieli, co robić dalej.",
    ads: "Spersonalizowane reklamy",
    adsSub:
      "Google dobiera reklamy dla ciebie. Wyłączone: reklamy nie używają plików cookie do profilowania.",
    save: "Zapisz wybór",
    all: "Akceptuj wszystkie",
  },
  it: {
    title: "Opzioni dei cookie",
    lead: "Scegli cosa può usare GameLake. Puoi cambiarlo quando vuoi da Impostazioni cookie, in fondo alla pagina.",
    needed: "Necessari al sito",
    neededSub:
      "Salvano i tuoi progressi, le impostazioni e l'accesso. Sempre attivi.",
    analytics: "Analisi",
    analyticsSub: "Conta quali giochi si giocano, per sapere cosa fare dopo.",
    ads: "Annunci personalizzati",
    adsSub:
      "Google sceglie gli annunci per te. Disattivati: gli annunci non usano cookie per profilarti.",
    save: "Salva scelte",
    all: "Accetta tutto",
  },
  nl: {
    title: "Cookie-opties",
    lead: "Kies wat GameLake mag gebruiken. Je kunt het altijd wijzigen via Cookie-instellingen onderaan de pagina.",
    needed: "Nodig voor de site",
    neededSub: "Bewaren je voortgang, instellingen en login. Altijd aan.",
    analytics: "Analyse",
    analyticsSub:
      "Telt welke spellen gespeeld worden, zodat we weten wat we hierna maken.",
    ads: "Gepersonaliseerde advertenties",
    adsSub:
      "Google kiest advertenties voor je. Uit: advertenties gebruiken geen cookies om een profiel van je te maken.",
    save: "Keuzes opslaan",
    all: "Alles accepteren",
  },
  sv: {
    title: "Cookie-alternativ",
    lead: "Välj vad GameLake får använda. Du kan ändra det när som helst under Cookie-inställningar längst ner.",
    needed: "Behövs för sidan",
    neededSub: "Sparar dina framsteg, inställningar och inloggning. Alltid på.",
    analytics: "Analys",
    analyticsSub:
      "Räknar vilka spel som spelas så att vi vet vad vi ska göra härnäst.",
    ads: "Personanpassade annonser",
    adsSub:
      "Google väljer annonser åt dig. Av: annonserna använder inga cookies för att profilera dig.",
    save: "Spara val",
    all: "Godkänn alla",
  },
  ja: {
    title: "Cookieのオプション",
    lead: "GameLakeが使えるものを選んでください。フッターの「Cookie設定」からいつでも変更できます。",
    needed: "サイトに必要",
    neededSub: "進行状況、設定、ログインを保存します。常にオンです。",
    analytics: "分析",
    analyticsSub: "どのゲームが遊ばれているかを数え、次に作るものを決めます。",
    ads: "パーソナライズ広告",
    adsSub:
      "Googleがあなた向けの広告を選びます。オフにすると、広告はプロファイル作成にCookieを使いません。",
    save: "選択を保存",
    all: "すべて許可",
  },
  ko: {
    title: "쿠키 옵션",
    lead: "GameLake가 사용할 수 있는 것을 고르세요. 바닥글의 쿠키 설정에서 언제든지 바꿀 수 있어요.",
    needed: "사이트에 필요",
    neededSub: "진행 상황, 설정, 로그인을 저장해요. 항상 켜져 있어요.",
    analytics: "분석",
    analyticsSub: "어떤 게임을 하는지 세어 다음에 만들 것을 정해요.",
    ads: "맞춤 광고",
    adsSub:
      "Google이 맞춤 광고를 골라요. 끄면 광고가 프로필을 만들기 위해 쿠키를 쓰지 않아요.",
    save: "선택 저장",
    all: "모두 허용",
  },
};

type Props = {
  locale: Locale;
  an: boolean;
  ad: boolean;
  setAn: (v: boolean) => void;
  setAd: (v: boolean) => void;
  onSave: () => void;
  onAll: () => void;
};

/** The cookie notice's "More options" panel: analytics and personalised ads chosen apart. */
export default function ConsentOptions({
  locale,
  an,
  ad,
  setAn,
  setAd,
  onSave,
  onAll,
}: Props) {
  const o = OPT[locale];
  const row = (
    label: string,
    sub: string,
    on: boolean,
    set: ((v: boolean) => void) | null,
  ) => (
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
    <div
      className={`${s.banner} ${s.panel}`}
      role="dialog"
      aria-label={o.title}
    >
      <h2 className={s.title}>{o.title}</h2>
      <p className={s.lead}>{o.lead}</p>
      {row(o.needed, o.neededSub, true, null)}
      {row(o.analytics, o.analyticsSub, an, setAn)}
      {row(o.ads, o.adsSub, ad, setAd)}
      <div className={s.buttons}>
        <button
          type="button"
          className={`${s.btn} ${s.solid}`}
          onClick={onSave}
        >
          {o.save}
        </button>
        <button
          type="button"
          className={`${s.btn} ${s.accept}`}
          onClick={onAll}
        >
          {o.all}
        </button>
      </div>
    </div>
  );
}
