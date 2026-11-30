import type { Locale } from "./i18n";

/** Interface text of the guide pages (article, index, game-page list, footer) in every language. */
export type GuideStrings = {
  /** Footer link, breadcrumb and game-page panel heading. */
  guides: string;
  /** H1 of the guides index. */
  indexH1: string;
  /** <title> of the guides index (before " | GameLake"). */
  indexTitle: string;
  /** Meta description of the guides index, given the games that have guides ("Dominoes and Chess"). */
  indexDescription: (names: string) => string;
  /** Paragraph under the index H1. */
  indexIntro: string;
  /** Button beside each game on the index. */
  playFree: string;
  /** Main call to action on a guide: "Play Dominoes free". */
  playGame: (game: string) => string;
  /** aria-label of the play card. */
  playAria: (game: string) => string;
  tryItNow: string;
  /** Appended to the game's blurb in the play card. */
  freeInBrowser: string;
  byTeam: string;
  /** Labels before the names in the byline. */
  writtenBy: string;
  reviewedBy: string;
  playtestedBy: string;
  translatedBy: string;
  /**
   * For one person in several roles (src/lib/authorsData.ts `bylineParts`): the roles as words in byline order (written,
   * reviewed, playtested, translated), how the last two join, how the rest join, and the label around them ("{} by").
   */
  roleWords: [string, string, string, string];
  roleAnd: string;
  roleSep: string;
  roleForm: string;
  /** Text before the published / updated dates. */
  published: string;
  updated: string;
  inThisGuide: string;
  faq: string;
  relatedGuides: string;
  /** Label above every ad on a guide page (src/components/GuideAd.tsx). */
  advertisement: string;
  allGuides: string;
  /** Marks a related guide that only exists in English. */
  inEnglish: string;
  breadcrumb: string;
  /** Locale for Intl date formatting. */
  dateLocale: string;
};

/** "A, B and C" in the page's language. */
export function listFormat(locale: Locale, items: string[]): string {
  return new Intl.ListFormat(guideStrings[locale].dateLocale, { type: "conjunction" }).format(items);
}

export const guideStrings: Record<Locale, GuideStrings> = {
  en: {
    guides: "Guides",
    indexH1: "Game guides",
    indexTitle: "Game guides: rules, setup and how to win",
    indexDescription: () =>
      "Plain-English guides to Chess, Checkers, Solitaire, Sudoku, Ludo, Dominoes, Reversi, Nonograms, Word Guess and more: rules, setup and how to win.",
    indexIntro:
      "Short, clear guides to the classic games on GameLake: how to set them up, what the rules really say, and the strategies that win. Every guide has diagrams and a button to try it straight away.",
    playFree: "Play free",
    playGame: (g) => `Play ${g} free`,
    playAria: (g) => `Play ${g}`,
    tryItNow: "Try it now on GameLake",
    freeInBrowser: "Free in your browser, no download.",
    byTeam: "By the GameLake team",
    writtenBy: "Written by",
    reviewedBy: "Reviewed by",
    playtestedBy: "Playtested by",
    translatedBy: "Translated by",
    roleWords: ["written", "reviewed", "playtested", "translated"],
    roleAnd: " and ",
    roleSep: ", ",
    roleForm: "{} by",
    published: "Published",
    updated: "Updated",
    inThisGuide: "In this guide",
    faq: "Frequently asked questions",
    relatedGuides: "Related guides",
    advertisement: "Advertisement",
    allGuides: "All game guides →",
    inEnglish: "(English)",
    breadcrumb: "Breadcrumb",
    dateLocale: "en-US",
  },
  es: {
    guides: "Guías",
    indexH1: "Guías de juegos",
    indexTitle: "Guías de juegos: reglas, preparación y cómo ganar",
    indexDescription: (names) =>
      `Guías claras de ${names}: reglas, cómo se prepara cada juego y estrategias para ganar, con diagramas.`,
    indexIntro:
      "Guías cortas y claras de los juegos clásicos de GameLake: cómo se preparan, qué dicen de verdad las reglas y las estrategias que ganan. Cada guía tiene diagramas y un botón para probarlo al momento.",
    playFree: "Jugar gratis",
    playGame: (g) => `Jugar a ${g} gratis`,
    playAria: (g) => `Jugar a ${g}`,
    tryItNow: "Pruébalo ahora en GameLake",
    freeInBrowser: "Gratis en el navegador, sin descargas.",
    byTeam: "Por el equipo de GameLake",
    writtenBy: "Escrito por",
    reviewedBy: "Revisado por",
    playtestedBy: "Probado por",
    translatedBy: "Traducido por",
    roleWords: ["escrito", "revisado", "probado", "traducido"],
    roleAnd: " y ",
    roleSep: ", ",
    roleForm: "{} por",
    published: "Publicado el",
    updated: "Actualizado el",
    inThisGuide: "En esta guía",
    faq: "Preguntas frecuentes",
    relatedGuides: "Guías relacionadas",
    advertisement: "Publicidad",
    allGuides: "Todas las guías →",
    inEnglish: "(en inglés)",
    breadcrumb: "Ruta de navegación",
    dateLocale: "es-ES",
  },
  pt: {
    guides: "Guias",
    indexH1: "Guias de jogos",
    indexTitle: "Guias de jogos: regras, preparação e como ganhar",
    indexDescription: (names) =>
      `Guias claros de ${names}: regras, como montar cada jogo e estratégias para ganhar, com diagramas.`,
    indexIntro:
      "Guias curtos e claros dos jogos clássicos do GameLake: como montar, o que as regras dizem de verdade e as estratégias que ganham. Todo guia tem diagramas e um botão para testar na hora.",
    playFree: "Jogar grátis",
    playGame: (g) => `Jogar ${g} grátis`,
    playAria: (g) => `Jogar ${g}`,
    tryItNow: "Experimente agora no GameLake",
    freeInBrowser: "Grátis no navegador, sem download.",
    byTeam: "Pela equipe do GameLake",
    writtenBy: "Escrito por",
    reviewedBy: "Revisado por",
    playtestedBy: "Testado por",
    translatedBy: "Traduzido por",
    roleWords: ["escrito", "revisado", "testado", "traduzido"],
    roleAnd: " e ",
    roleSep: ", ",
    roleForm: "{} por",
    published: "Publicado em",
    updated: "Atualizado em",
    inThisGuide: "Neste guia",
    faq: "Perguntas frequentes",
    relatedGuides: "Guias relacionados",
    advertisement: "Publicidade",
    allGuides: "Todos os guias →",
    inEnglish: "(em inglês)",
    breadcrumb: "Navegação estrutural",
    dateLocale: "pt-BR",
  },
  tr: {
    guides: "Rehberler",
    indexH1: "Oyun rehberleri",
    indexTitle: "Oyun rehberleri: kurallar, kurulum ve kazanma yolları",
    indexDescription: (names) =>
      `${names} için anlaşılır rehberler: kurallar, oyunun kurulumu ve kazandıran stratejiler, şemalarla.`,
    indexIntro:
      "GameLake'teki klasik oyunlar için kısa ve anlaşılır rehberler: nasıl kurulur, kurallar gerçekte ne der ve hangi stratejiler kazandırır. Her rehberde şemalar ve oyunu hemen denemek için bir düğme var.",
    playFree: "Ücretsiz oyna",
    playGame: (g) => `${g} ücretsiz oyna`,
    playAria: (g) => `${g} oyna`,
    tryItNow: "Şimdi GameLake'te dene",
    freeInBrowser: "Tarayıcında ücretsiz, indirme yok.",
    byTeam: "GameLake ekibi",
    writtenBy: "Yazar:",
    reviewedBy: "İnceleyen:",
    playtestedBy: "Test eden:",
    translatedBy: "Çeviren:",
    roleWords: ["yazan", "inceleyen", "test eden", "çeviren"],
    roleAnd: " ve ",
    roleSep: ", ",
    roleForm: "{}:",
    published: "Yayın tarihi:",
    updated: "Güncelleme:",
    inThisGuide: "Bu rehberde",
    faq: "Sık sorulan sorular",
    relatedGuides: "İlgili rehberler",
    advertisement: "Reklam",
    allGuides: "Tüm oyun rehberleri →",
    inEnglish: "(İngilizce)",
    breadcrumb: "Sayfa yolu",
    dateLocale: "tr-TR",
  },
  fr: {
    guides: "Guides",
    indexH1: "Guides de jeux",
    indexTitle: "Guides de jeux : règles, mise en place et comment gagner",
    indexDescription: (names) =>
      `Des guides clairs pour ${names} : règles, mise en place et stratégies gagnantes, avec des schémas.`,
    indexIntro:
      "Des guides courts et clairs pour les jeux classiques de GameLake : la mise en place, ce que disent vraiment les règles et les stratégies qui gagnent. Chaque guide a des schémas et un bouton pour essayer tout de suite.",
    playFree: "Jouer gratuitement",
    playGame: (g) => `Jouer à ${g} gratuitement`,
    playAria: (g) => `Jouer à ${g}`,
    tryItNow: "Essayez maintenant sur GameLake",
    freeInBrowser: "Gratuit dans votre navigateur, sans téléchargement.",
    byTeam: "Par l'équipe GameLake",
    writtenBy: "Écrit par",
    reviewedBy: "Relu par",
    playtestedBy: "Testé par",
    translatedBy: "Traduit par",
    roleWords: ["écrit", "relu", "testé", "traduit"],
    roleAnd: " et ",
    roleSep: ", ",
    roleForm: "{} par",
    published: "Publié le",
    updated: "Mis à jour le",
    inThisGuide: "Dans ce guide",
    faq: "Questions fréquentes",
    relatedGuides: "Guides associés",
    advertisement: "Publicité",
    allGuides: "Tous les guides →",
    inEnglish: "(en anglais)",
    breadcrumb: "Fil d'Ariane",
    dateLocale: "fr-FR",
  },
  de: {
    guides: "Ratgeber",
    indexH1: "Spiele-Ratgeber",
    indexTitle: "Spiele-Ratgeber: Regeln, Aufbau und Gewinnstrategien",
    indexDescription: (names) =>
      `Verständliche Ratgeber zu ${names}: Regeln, Aufbau und Strategien zum Gewinnen, mit Diagrammen.`,
    indexIntro:
      "Kurze, klare Ratgeber zu den klassischen Spielen auf GameLake: wie man sie aufbaut, was die Regeln wirklich sagen und welche Strategien gewinnen. Jeder Ratgeber hat Diagramme und einen Button, mit dem du das Spiel sofort ausprobierst.",
    playFree: "Kostenlos spielen",
    playGame: (g) => `${g} kostenlos spielen`,
    playAria: (g) => `${g} spielen`,
    tryItNow: "Jetzt auf GameLake ausprobieren",
    freeInBrowser: "Kostenlos im Browser, ohne Download.",
    byTeam: "Vom GameLake-Team",
    writtenBy: "Geschrieben von",
    reviewedBy: "Geprüft von",
    playtestedBy: "Getestet von",
    translatedBy: "Übersetzt von",
    roleWords: ["geschrieben", "geprüft", "getestet", "übersetzt"],
    roleAnd: " und ",
    roleSep: ", ",
    roleForm: "{} von",
    published: "Veröffentlicht am",
    updated: "Aktualisiert am",
    inThisGuide: "In diesem Ratgeber",
    faq: "Häufige Fragen",
    relatedGuides: "Ähnliche Ratgeber",
    advertisement: "Anzeige",
    allGuides: "Alle Ratgeber →",
    inEnglish: "(auf Englisch)",
    breadcrumb: "Brotkrümelnavigation",
    dateLocale: "de-DE",
  },
  it: {
    guides: "Guide",
    indexH1: "Guide ai giochi",
    indexTitle: "Guide ai giochi: regole, preparazione e come vincere",
    indexDescription: () =>
      "Guide semplici a Scacchi, Dama, Solitario, Sudoku, Non t’arrabbiare, Domino, Othello, Nonogrammi, Indovina la parola e altro: regole, preparazione e come vincere.",
    indexIntro:
      "Guide brevi e chiare ai giochi classici di GameLake: come prepararli, cosa dicono davvero le regole e le strategie che portano alla vittoria. Ogni guida ha schemi illustrati e un pulsante per provare subito.",
    playFree: "Gioca gratis",
    playGame: (g) => `Gioca a ${g} gratis`,
    playAria: (g) => `Gioca a ${g}`,
    tryItNow: "Provalo subito su GameLake",
    freeInBrowser: "Gratis nel browser, senza scaricare nulla.",
    byTeam: "Dal team di GameLake",
    writtenBy: "Scritto da",
    reviewedBy: "Revisionato da",
    playtestedBy: "Testato da",
    translatedBy: "Tradotto da",
    roleWords: ["scritto", "revisionato", "testato", "tradotto"],
    roleAnd: " e ",
    roleSep: ", ",
    roleForm: "{} da",
    published: "Pubblicata",
    updated: "Aggiornata",
    inThisGuide: "In questa guida",
    faq: "Domande frequenti",
    relatedGuides: "Guide correlate",
    advertisement: "Pubblicità",
    allGuides: "Tutte le guide ai giochi →",
    inEnglish: "(in inglese)",
    breadcrumb: "Percorso di navigazione",
    dateLocale: "it-IT",
  },
  pl: {
    guides: "Poradniki",
    indexH1: "Poradniki do gier",
    indexTitle: "Poradniki do gier: zasady, przygotowanie i jak wygrać",
    indexDescription: () =>
      "Proste poradniki do gier: Szachy, Warcaby, Pasjans, Sudoku, Chińczyk, Domino, Reversi, Nonogramy, Zgadnij słowo i nie tylko. Zasady, przygotowanie i jak wygrać.",
    indexIntro:
      "Krótkie, jasne poradniki do klasycznych gier na GameLake: jak je ustawić, co naprawdę mówią zasady i jakie strategie dają zwycięstwo. Każdy poradnik ma diagramy i przycisk, żeby od razu spróbować.",
    playFree: "Graj za darmo",
    playGame: (g) => `${g}: graj za darmo`,
    playAria: (g) => `Graj: ${g}`,
    tryItNow: "Wypróbuj od razu na GameLake",
    freeInBrowser: "Za darmo w przeglądarce, bez pobierania.",
    byTeam: "Zespół GameLake",
    writtenBy: "Autor:",
    reviewedBy: "Recenzja:",
    playtestedBy: "Testy:",
    translatedBy: "Tłumaczenie:",
    roleWords: ["tekst", "recenzja", "testy", "tłumaczenie"],
    roleAnd: " i ",
    roleSep: ", ",
    roleForm: "{}:",
    published: "Opublikowano",
    updated: "Zaktualizowano",
    inThisGuide: "W tym poradniku",
    faq: "Najczęstsze pytania",
    relatedGuides: "Powiązane poradniki",
    advertisement: "Reklama",
    allGuides: "Wszystkie poradniki →",
    inEnglish: "(po angielsku)",
    breadcrumb: "Ścieżka nawigacji",
    dateLocale: "pl-PL",
  },
  nl: {
    guides: "Uitleg",
    indexH1: "Spelletjes uitleg",
    indexTitle: "Spelletjes uitleg: regels, opstelling en winnen",
    indexDescription: () =>
      "Heldere uitleg over Schaken, Dammen, Patience, Sudoku, Ludo, Domino, Reversi, Nonogram, Woord raden en meer: regels, opstelling en hoe je wint.",
    indexIntro:
      "Korte, duidelijke uitleg over de klassieke spellen op GameLake: hoe je ze opzet, wat de regels echt zeggen en welke strategieën werken. Bij elke uitleg staan schema’s en een knop om het meteen te proberen.",
    playFree: "Speel gratis",
    playGame: (g) => `Speel ${g} gratis`,
    playAria: (g) => `Speel ${g}`,
    tryItNow: "Probeer het nu op GameLake",
    freeInBrowser: "Gratis in je browser, zonder download.",
    byTeam: "Door het GameLake-team",
    writtenBy: "Geschreven door",
    reviewedBy: "Gecontroleerd door",
    playtestedBy: "Getest door",
    translatedBy: "Vertaald door",
    roleWords: ["geschreven", "gecontroleerd", "getest", "vertaald"],
    roleAnd: " en ",
    roleSep: ", ",
    roleForm: "{} door",
    published: "Gepubliceerd",
    updated: "Bijgewerkt",
    inThisGuide: "In deze uitleg",
    faq: "Veelgestelde vragen",
    relatedGuides: "Meer uitleg",
    advertisement: "Advertentie",
    allGuides: "Alle uitleg →",
    inEnglish: "(Engels)",
    breadcrumb: "Kruimelpad",
    dateLocale: "nl-NL",
  },
  sv: {
    guides: "Guider",
    indexH1: "Spelguider",
    indexTitle: "Spelguider: regler, upplägg och hur du vinner",
    indexDescription: () =>
      "Tydliga guider till Schack, Dam, Patiens, Sudoku, Fia, Domino, Reversi, Nonogram, Gissa ordet och mer: regler, upplägg och hur du vinner.",
    indexIntro:
      "Korta, tydliga guider till klassikerna på GameLake: hur du ställer upp spelet, vad reglerna egentligen säger och vilka strategier som vinner. Varje guide har diagram och en knapp så att du kan prova direkt.",
    playFree: "Spela gratis",
    playGame: (g) => `Spela ${g} gratis`,
    playAria: (g) => `Spela ${g}`,
    tryItNow: "Prova direkt på GameLake",
    freeInBrowser: "Gratis i webbläsaren, ingen nedladdning.",
    byTeam: "Av GameLake-teamet",
    writtenBy: "Skriven av",
    reviewedBy: "Granskad av",
    playtestedBy: "Testspelad av",
    translatedBy: "Översatt av",
    roleWords: ["skriven", "granskad", "testspelad", "översatt"],
    roleAnd: " och ",
    roleSep: ", ",
    roleForm: "{} av",
    published: "Publicerad",
    updated: "Uppdaterad",
    inThisGuide: "I den här guiden",
    faq: "Vanliga frågor",
    relatedGuides: "Relaterade guider",
    advertisement: "Annons",
    allGuides: "Alla spelguider →",
    inEnglish: "(på engelska)",
    breadcrumb: "Brödsmulor",
    dateLocale: "sv-SE",
  },
  ja: {
    guides: "攻略ガイド",
    indexH1: "ゲームの攻略ガイド",
    indexTitle: "ゲーム攻略ガイド：ルール・準備・勝ち方",
    indexDescription: () =>
      "チェス、チェッカー、ソリティア、ナンプレ、ルドー、ドミノゲーム、リバーシ、お絵かきロジック、ことば当てなどを、やさしい言葉で解説。ルール、準備、勝ち方がわかります。",
    indexIntro:
      "GameLakeで遊べる定番ゲームの、短くてわかりやすいガイドです。準備のしかた、ルールの正しい理解、勝つためのコツを紹介します。どのガイドも図解つきで、すぐに遊べるボタンがあります。",
    playFree: "無料で遊ぶ",
    playGame: (g) => `${g}を無料で遊ぶ`,
    playAria: (g) => `${g}を遊ぶ`,
    tryItNow: "GameLakeで今すぐ遊ぶ",
    freeInBrowser: "ブラウザで無料、ダウンロード不要。",
    byTeam: "GameLakeチーム",
    writtenBy: "執筆",
    reviewedBy: "監修",
    playtestedBy: "テストプレイ",
    translatedBy: "翻訳",
    roleWords: ["執筆", "監修", "テストプレイ", "翻訳"],
    roleAnd: "・",
    roleSep: "・",
    roleForm: "{}",
    published: "公開日",
    updated: "更新日",
    inThisGuide: "このガイドの内容",
    faq: "よくある質問",
    relatedGuides: "関連ガイド",
    advertisement: "広告",
    allGuides: "攻略ガイド一覧 →",
    inEnglish: "（英語）",
    breadcrumb: "パンくずリスト",
    dateLocale: "ja-JP",
  },
  ko: {
    guides: "가이드",
    indexH1: "게임 가이드",
    indexTitle: "게임 가이드: 규칙, 준비 방법, 이기는 법",
    indexDescription: () =>
      "체스, 체커, 솔리테어, 스도쿠, 루도, 도미노, 리버시, 노노그램, 단어 맞추기 등을 쉽게 설명한 가이드: 규칙, 준비 방법, 이기는 법.",
    indexIntro:
      "GameLake의 클래식 게임을 짧고 명확하게 정리한 가이드예요. 게임 준비 방법, 규칙이 실제로 말하는 것, 이기는 전략까지 담았어요. 모든 가이드에 그림과 바로 해 볼 수 있는 버튼이 있어요.",
    playFree: "무료로 플레이",
    playGame: (g) => `${g} 무료로 플레이`,
    playAria: (g) => `${g} 플레이`,
    tryItNow: "GameLake에서 지금 해 보기",
    freeInBrowser: "브라우저에서 무료, 다운로드 없음.",
    byTeam: "GameLake 팀 작성",
    writtenBy: "작성",
    reviewedBy: "검토",
    playtestedBy: "테스트 플레이",
    translatedBy: "번역",
    roleWords: ["작성", "검토", "테스트 플레이", "번역"],
    roleAnd: " 및 ",
    roleSep: ", ",
    roleForm: "{}",
    published: "게시일",
    updated: "업데이트",
    inThisGuide: "이 가이드의 내용",
    faq: "자주 묻는 질문",
    relatedGuides: "관련 가이드",
    allGuides: "모든 게임 가이드 →",
    inEnglish: "(영어)",
    breadcrumb: "이동 경로",
    dateLocale: "ko-KR",
    advertisement: "광고",
  },
};

const SINGLE = { written: "writtenBy", reviewed: "reviewedBy", playtested: "playtestedBy", translated: "translatedBy" } as const;
const ORDER = ["written", "reviewed", "playtested", "translated"] as const;

/** The label before one byline part: "Written by", or for one person in several roles "Reviewed and translated by". */
export function roleLabel(t: GuideStrings, roles: readonly (typeof ORDER)[number][]): string {
  if (roles.length === 1) return t[SINGLE[roles[0]]];
  const w = [...roles].sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b)).map((r) => t.roleWords[ORDER.indexOf(r)]);
  const list = w.slice(0, -1).join(t.roleSep) + t.roleAnd + w[w.length - 1];
  return t.roleForm.replace("{}", list.charAt(0).toLocaleUpperCase(t.dateLocale) + list.slice(1));
}
