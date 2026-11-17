import { localePath, type Locale } from "./i18n";

/** Words on the GameLake bar inside every embedded game, and on its end card. */
export type EmbedBarStrings = {
  fullScreen: string;
  moreGames: string;
  loading: string;
  /** End card line: "Played on GameLake". */
  playedOn: string;
  playMore: string;
};

export const embedBarStrings: Record<Locale, EmbedBarStrings> = {
  en: { fullScreen: "Play full screen", moreGames: "More games", loading: "Loading…", playedOn: "Played on GameLake", playMore: "More free games" },
  es: { fullScreen: "Pantalla completa", moreGames: "Más juegos", loading: "Cargando…", playedOn: "Jugado en GameLake", playMore: "Más juegos gratis" },
  pt: { fullScreen: "Tela cheia", moreGames: "Mais jogos", loading: "Carregando…", playedOn: "Jogado no GameLake", playMore: "Mais jogos grátis" },
  tr: { fullScreen: "Tam ekran oyna", moreGames: "Daha fazla oyun", loading: "Yükleniyor…", playedOn: "GameLake'te oynandı", playMore: "Daha fazla ücretsiz oyun" },
  fr: { fullScreen: "Plein écran", moreGames: "Plus de jeux", loading: "Chargement…", playedOn: "Joué sur GameLake", playMore: "Plus de jeux gratuits" },
  de: { fullScreen: "Im Vollbild spielen", moreGames: "Mehr Spiele", loading: "Lädt …", playedOn: "Gespielt auf GameLake", playMore: "Mehr kostenlose Spiele" },
  it: { fullScreen: "Gioca a schermo intero", moreGames: "Altri giochi", loading: "Caricamento…", playedOn: "Giocato su GameLake", playMore: "Altri giochi gratis" },
  pl: { fullScreen: "Pełny ekran", moreGames: "Więcej gier", loading: "Ładowanie…", playedOn: "Zagrano na GameLake", playMore: "Więcej darmowych gier" },
  nl: { fullScreen: "Volledig scherm", moreGames: "Meer spellen", loading: "Laden…", playedOn: "Gespeeld op GameLake", playMore: "Meer gratis spellen" },
  sv: { fullScreen: "Spela i helskärm", moreGames: "Fler spel", loading: "Laddar…", playedOn: "Spelat på GameLake", playMore: "Fler gratisspel" },
  ja: { fullScreen: "全画面で遊ぶ", moreGames: "ほかのゲーム", loading: "読み込み中…", playedOn: "GameLakeで遊べます", playMore: "無料ゲームをもっと" },
};

/**
 * Shown instead of the game when the embedding site has been blocked (it broke the
 * embedding rules). Used by functions/embed/_middleware.ts and by the embed page itself.
 */
export type EmbedBlockedStrings = { title: string; body: string; cta: string };
export const embedBlockedStrings: Record<Locale, EmbedBlockedStrings> = {
  en: { title: "This game can't be shown on this site", body: "Play it for free on GameLake instead.", cta: "Play on GameLake" },
  es: { title: "Este juego no se puede mostrar en esta web", body: "Juega gratis en GameLake.", cta: "Jugar en GameLake" },
  pt: { title: "Este jogo não pode ser exibido neste site", body: "Jogue de graça no GameLake.", cta: "Jogar no GameLake" },
  tr: { title: "Bu oyun bu sitede gösterilemez", body: "GameLake'te ücretsiz oynayabilirsin.", cta: "GameLake'te oyna" },
  fr: { title: "Ce jeu ne peut pas être affiché sur ce site", body: "Jouez-y gratuitement sur GameLake.", cta: "Jouer sur GameLake" },
  de: { title: "Dieses Spiel kann auf dieser Website nicht angezeigt werden", body: "Spiel es kostenlos auf GameLake.", cta: "Auf GameLake spielen" },
  it: { title: "Questo gioco non può essere mostrato su questo sito", body: "Gioca gratis su GameLake.", cta: "Gioca su GameLake" },
  pl: { title: "Tej gry nie można wyświetlić na tej stronie", body: "Zagraj w nią za darmo na GameLake.", cta: "Graj na GameLake" },
  nl: { title: "Dit spel kan niet op deze site worden getoond", body: "Speel het in plaats daarvan gratis op GameLake.", cta: "Speel op GameLake" },
  sv: { title: "Det här spelet kan inte visas på den här sidan", body: "Spela det gratis på GameLake i stället.", cta: "Spela på GameLake" },
  ja: { title: "このサイトではゲームを表示できません", body: "代わりにGameLakeで無料で遊べます。", cta: "GameLakeで遊ぶ" },
};

/** The Embed dialog on game pages and the developers page. */
export type EmbedDialogStrings = {
  button: string;
  getCode: string;
  title: (game: string) => string;
  intro: string;
  size: string;
  responsive: string;
  custom: string;
  width: string;
  height: string;
  theme: string;
  themes: { auto: string; dark: string; light: string };
  accent: string;
  accentDefault: string;
  transparent: string;
  language: string;
  preview: string;
  code: string;
  copy: string;
  copied: string;
  close: string;
  rules: string;
};

export const embedDialogStrings: Record<Locale, EmbedDialogStrings> = {
  en: {
    button: "Embed",
    getCode: "Get embed code",
    title: (g) => `Embed ${g} on your site`,
    intro: "Free to use. Paste the code into any page; the game keeps the GameLake bar and link.",
    size: "Size",
    responsive: "Responsive",
    custom: "Custom",
    width: "Width",
    height: "Height",
    theme: "Theme",
    themes: { auto: "Auto", dark: "Dark", light: "Light" },
    accent: "Accent colour",
    accentDefault: "GameLake lime",
    transparent: "Transparent background",
    language: "Language",
    preview: "Preview",
    code: "Embed code",
    copy: "Copy code",
    copied: "Copied!",
    close: "Close",
    rules: "Embedding rules",
  },
  es: {
    button: "Insertar",
    getCode: "Obtener código",
    title: (g) => `Inserta ${g} en tu web`,
    intro: "Gratis. Pega el código en cualquier página; el juego conserva la barra y el enlace de GameLake.",
    size: "Tamaño",
    responsive: "Adaptable",
    custom: "Personalizado",
    width: "Ancho",
    height: "Alto",
    theme: "Tema",
    themes: { auto: "Automático", dark: "Oscuro", light: "Claro" },
    accent: "Color de acento",
    accentDefault: "Lima de GameLake",
    transparent: "Fondo transparente",
    language: "Idioma",
    preview: "Vista previa",
    code: "Código para insertar",
    copy: "Copiar código",
    copied: "¡Copiado!",
    close: "Cerrar",
    rules: "Normas para insertar",
  },
  pt: {
    button: "Incorporar",
    getCode: "Pegar o código",
    title: (g) => `Incorpore ${g} no seu site`,
    intro: "Grátis. Cole o código em qualquer página; o jogo mantém a barra e o link do GameLake.",
    size: "Tamanho",
    responsive: "Responsivo",
    custom: "Personalizado",
    width: "Largura",
    height: "Altura",
    theme: "Tema",
    themes: { auto: "Automático", dark: "Escuro", light: "Claro" },
    accent: "Cor de destaque",
    accentDefault: "Lima do GameLake",
    transparent: "Fundo transparente",
    language: "Idioma",
    preview: "Prévia",
    code: "Código de incorporação",
    copy: "Copiar código",
    copied: "Copiado!",
    close: "Fechar",
    rules: "Regras de incorporação",
  },
  tr: {
    button: "Yerleştir",
    getCode: "Yerleştirme kodunu al",
    title: (g) => `${g} oyununu sitene yerleştir`,
    intro: "Ücretsiz. Kodu istediğin sayfaya yapıştır; oyunda GameLake çubuğu ve bağlantısı kalır.",
    size: "Boyut",
    responsive: "Esnek",
    custom: "Özel",
    width: "Genişlik",
    height: "Yükseklik",
    theme: "Tema",
    themes: { auto: "Otomatik", dark: "Koyu", light: "Açık" },
    accent: "Vurgu rengi",
    accentDefault: "GameLake yeşili",
    transparent: "Şeffaf arka plan",
    language: "Dil",
    preview: "Önizleme",
    code: "Yerleştirme kodu",
    copy: "Kodu kopyala",
    copied: "Kopyalandı!",
    close: "Kapat",
    rules: "Yerleştirme kuralları",
  },
  fr: {
    button: "Intégrer",
    getCode: "Obtenir le code",
    title: (g) => `Intégrer ${g} à votre site`,
    intro: "Gratuit. Collez le code dans n'importe quelle page ; le jeu garde la barre et le lien GameLake.",
    size: "Taille",
    responsive: "Adaptative",
    custom: "Personnalisée",
    width: "Largeur",
    height: "Hauteur",
    theme: "Thème",
    themes: { auto: "Auto", dark: "Sombre", light: "Clair" },
    accent: "Couleur d'accent",
    accentDefault: "Vert GameLake",
    transparent: "Fond transparent",
    language: "Langue",
    preview: "Aperçu",
    code: "Code d'intégration",
    copy: "Copier le code",
    copied: "Copié !",
    close: "Fermer",
    rules: "Règles d'intégration",
  },
  de: {
    button: "Einbetten",
    getCode: "Einbettungscode",
    title: (g) => `${g} auf deiner Website einbetten`,
    intro: "Kostenlos. Füge den Code in eine beliebige Seite ein; das Spiel behält die GameLake-Leiste und den Link.",
    size: "Größe",
    responsive: "Responsiv",
    custom: "Eigene",
    width: "Breite",
    height: "Höhe",
    theme: "Design",
    themes: { auto: "Automatisch", dark: "Dunkel", light: "Hell" },
    accent: "Akzentfarbe",
    accentDefault: "GameLake-Limette",
    transparent: "Transparenter Hintergrund",
    language: "Sprache",
    preview: "Vorschau",
    code: "Einbettungscode",
    copy: "Code kopieren",
    copied: "Kopiert!",
    close: "Schließen",
    rules: "Regeln fürs Einbetten",
  },
  it: {
    button: "Incorpora",
    getCode: "Ottieni il codice di incorporamento",
    title: (g) => `Incorpora ${g} nel tuo sito`,
    intro: "Uso gratuito. Incolla il codice in una pagina qualsiasi; il gioco mantiene la barra e il link di GameLake.",
    size: "Dimensioni",
    responsive: "Adattivo",
    custom: "Personalizzato",
    width: "Larghezza",
    height: "Altezza",
    theme: "Tema",
    themes: { auto: "Auto", dark: "Scuro", light: "Chiaro" },
    accent: "Colore d’accento",
    accentDefault: "Verde lime GameLake",
    transparent: "Sfondo trasparente",
    language: "Lingua",
    preview: "Anteprima",
    code: "Codice di incorporamento",
    copy: "Copia codice",
    copied: "Copiato!",
    close: "Chiudi",
    rules: "Regole di incorporamento",
  },
  pl: {
    button: "Osadź",
    getCode: "Pobierz kod osadzania",
    title: (g) => `Osadź na swojej stronie: ${g}`,
    intro: "Za darmo. Wklej kod na dowolnej stronie; gra zachowa pasek i link GameLake.",
    size: "Rozmiar",
    responsive: "Responsywny",
    custom: "Własny",
    width: "Szerokość",
    height: "Wysokość",
    theme: "Motyw",
    themes: { auto: "Auto", dark: "Ciemny", light: "Jasny" },
    accent: "Kolor akcentu",
    accentDefault: "Limonka GameLake",
    transparent: "Przezroczyste tło",
    language: "Język",
    preview: "Podgląd",
    code: "Kod osadzania",
    copy: "Kopiuj kod",
    copied: "Skopiowano!",
    close: "Zamknij",
    rules: "Zasady osadzania",
  },
  nl: {
    button: "Insluiten",
    getCode: "Insluitcode ophalen",
    title: (g) => `${g} op je site insluiten`,
    intro: "Gratis te gebruiken. Plak de code in een pagina; het spel behoudt de GameLake-balk en de link.",
    size: "Grootte",
    responsive: "Responsief",
    custom: "Aangepast",
    width: "Breedte",
    height: "Hoogte",
    theme: "Thema",
    themes: { auto: "Auto", dark: "Donker", light: "Licht" },
    accent: "Accentkleur",
    accentDefault: "GameLake-limoen",
    transparent: "Transparante achtergrond",
    language: "Taal",
    preview: "Voorbeeld",
    code: "Insluitcode",
    copy: "Kopieer code",
    copied: "Gekopieerd!",
    close: "Sluiten",
    rules: "Regels voor insluiten",
  },
  sv: {
    button: "Bädda in",
    getCode: "Hämta inbäddningskod",
    title: (g) => `Bädda in ${g} på din sida`,
    intro: "Gratis att använda. Klistra in koden på valfri sida. Spelet behåller GameLake-fältet och länken.",
    size: "Storlek",
    responsive: "Responsiv",
    custom: "Anpassad",
    width: "Bredd",
    height: "Höjd",
    theme: "Tema",
    themes: { auto: "Auto", dark: "Mörkt", light: "Ljust" },
    accent: "Accentfärg",
    accentDefault: "GameLake-lime",
    transparent: "Genomskinlig bakgrund",
    language: "Språk",
    preview: "Förhandsvisning",
    code: "Inbäddningskod",
    copy: "Kopiera koden",
    copied: "Kopierat!",
    close: "Stäng",
    rules: "Regler för inbäddning",
  },
  ja: {
    button: "埋め込み",
    getCode: "埋め込みコードを取得",
    title: (g) => `${g}をサイトに埋め込む`,
    intro: "無料で使えます。コードをページに貼り付けるだけ。ゲームにはGameLakeのバーとリンクが表示されます。",
    size: "サイズ",
    responsive: "レスポンシブ",
    custom: "カスタム",
    width: "幅",
    height: "高さ",
    theme: "テーマ",
    themes: { auto: "自動", dark: "ダーク", light: "ライト" },
    accent: "アクセントカラー",
    accentDefault: "GameLakeライム",
    transparent: "背景を透明にする",
    language: "言語",
    preview: "プレビュー",
    code: "埋め込みコード",
    copy: "コードをコピー",
    copied: "コピーしました！",
    close: "閉じる",
    rules: "埋め込みルール",
  },
};

/** The "For developers" page. */
export type DevelopersStrings = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  jumpEmbed: string;
  jumpContribute: string;
  embed: {
    h2: string;
    body: string[];
    rulesH3: string;
    rules: string[];
    paramsH3: string;
    paramsIntro: string;
    cols: [string, string, string];
    params: Record<"lang" | "theme" | "accent" | "bg" | "radius" | "mode", string>;
    gamesH3: string;
  };
  contribute: {
    h2: string;
    intro: string;
    acceptH3: string;
    accept: string[];
    getH3: string;
    get: string[];
    licenceH3: string;
    licence: string[];
    reviewH3: string;
    review: string[];
  };
  form: {
    h2: string;
    intro: string;
    name: string;
    email: string;
    title: string;
    description: string;
    descriptionHint: string;
    playUrl: string;
    playUrlHint: string;
    sourceUrl: string;
    optional: string;
    category: string;
    languages: string;
    rights: string;
    consent: string;
    submit: string;
    sending: string;
    successTitle: string;
    successBody: string;
    another: string;
    errors: {
      check: (field: string) => string;
      https: string;
      slowDown: string;
      offline: string;
    };
  };
};

export const developersSegment: Record<Locale, string> = {
  en: "developers",
  es: "desarrolladores",
  pt: "desenvolvedores",
  tr: "gelistiriciler",
  fr: "developpeurs",
  de: "entwickler",
  it: "sviluppatori",
  pl: "dla-programistow",
  nl: "ontwikkelaars",
  sv: "utvecklare",
  ja: "developers",
};

/** /developers/, /es/desarrolladores/ … */
export const developersPath = (l: Locale) => localePath(l, `${developersSegment[l]}/`);

const en: DevelopersStrings = {
  metaTitle: "For developers: embed free games or submit yours | GameLake",
  metaDescription: "Embed any GameLake game on your site for free with one line of code, or submit your HTML5 game to be published on GameLake with credit and a link.",
  h1: "For developers",
  lead: "Put our games on your site for free, or send us a game you've made. Both take a couple of minutes.",
  jumpEmbed: "Embed our games",
  jumpContribute: "Contribute a game",
  embed: {
    h2: "Embed our games",
    body: [
      "Every game made by GameLake can be embedded on your website, blog or school page, free. Pick a game below, choose a size, theme and accent colour, and copy the code. It's a normal iframe, so it works with WordPress, Wix, Squarespace, Ghost, Notion sites and plain HTML.",
      "The game runs on our servers and updates by itself. It plays on phones and computers, saves progress in the player's browser, and shows a small GameLake bar with a link back to the full game.",
    ],
    rulesH3: "The rules",
    rules: [
      "Keep the frame and the GameLake bar as they are: don't crop, cover, overlay or hide them.",
      "Don't present the game as your own or remove the credit link under it.",
      "Don't put the games on sites with illegal, adult, hateful or gambling content.",
      "We may stop an embed that breaks these rules, and we may change or retire games over time.",
    ],
    paramsH3: "Options",
    paramsIntro: "The dialog writes these for you. They go in the iframe address after the ?.",
    cols: ["Option", "Values", "What it does"],
    params: {
      lang: "Language of the game. Default en.",
      theme: "Light or dark frame. auto follows the player's device setting.",
      accent: "Replaces the GameLake lime on buttons and highlights. Text on it is kept readable.",
      bg: "Background around the game. transparent lets your page show through.",
      radius: "Corner radius of the frame in pixels. Default 12.",
      mode: "Daily games only: open straight on today's puzzle.",
    },
    gamesH3: "All embeddable games",
  },
  contribute: {
    h2: "Contribute a game",
    intro: "Made a browser game you're proud of? We'd love to see it. If it's a good fit, we publish it on GameLake in eight languages with your name on it.",
    acceptH3: "What we accept",
    accept: [
      "HTML5 games that run in the browser, with no plugin or download.",
      "Playable with touch and with a mouse, on a phone and on a computer.",
      "Works after it has loaded, without needing a constant connection.",
      "No external ads, trackers, analytics or in-app purchases.",
      "Family-friendly: no violence, gambling or adult content.",
      "Original work, or assets you have the right to use (please list licences).",
    ],
    getH3: "What you get",
    get: [
      "Credit and a link: your name (or studio) and a link to your site on the game's page and in our credits.",
      "Players: your game in front of GameLake players in eight languages, on phone and desktop.",
      "We don't pay for games and we don't charge you anything.",
    ],
    licenceH3: "The licence, in plain words",
    licence: [
      "You keep the copyright. You can keep selling or publishing your game anywhere else.",
      "You give GameLake a free, non-exclusive, worldwide licence to host the game, adapt it to fit the site (controls, layout, Hops, saving), translate it, and show it with GameLake branding, including in embeds on other sites.",
      "You confirm that you made the game or have the rights to everything in it, and that it doesn't break anyone else's rights.",
    ],
    reviewH3: "How review works",
    review: [
      "We play every submission. If it's a fit, we reply by email within about two weeks to talk details. If you don't hear from us, it isn't a fit this time.",
      "We don't run your code as it is. Accepted games are reviewed and rebuilt into our own game frame by us. Outside code never runs on gamelake.com without that review: it keeps players safe, and it's a firm rule.",
    ],
  },
  form: {
    h2: "Submit your game",
    intro: "Send a link to a playable build. We'll only use your email to reply about this game.",
    name: "Your name or studio",
    email: "Email",
    title: "Game title",
    description: "Short description",
    descriptionHint: "What is it, how do you play, what makes it fun? Up to 600 characters.",
    playUrl: "Link to a playable build",
    playUrlHint: "An https link, e.g. itch.io, GitHub Pages or your own site.",
    sourceUrl: "Link to the source code",
    optional: "optional",
    category: "Category",
    languages: "Languages the game supports",
    rights: "I made this game or have the rights to everything in it, and I agree to the licence above.",
    consent: "GameLake may email me about this submission.",
    submit: "Send game",
    sending: "Sending…",
    successTitle: "Thanks, we've got it!",
    successBody: "We'll play it soon. If it's a fit, we'll write to you within about two weeks.",
    another: "Submit another game",
    errors: {
      check: (f) => `Please check this field: ${f}.`,
      https: "Links must start with https://",
      slowDown: "That's a lot of submissions. Please try again in an hour.",
      offline: "We couldn't send it. Check your connection and try again, or write to hello@gamelake.com.",
    },
  },
};

const es: DevelopersStrings = {
  metaTitle: "Desarrolladores: inserta juegos o envía el tuyo | GameLake",
  metaDescription: "Inserta cualquier juego de GameLake en tu web gratis con una línea de código, o envía tu juego HTML5 para publicarlo en GameLake con crédito y enlace.",
  h1: "Para desarrolladores",
  lead: "Pon nuestros juegos en tu web gratis o envíanos un juego que hayas creado. Ambas cosas llevan un par de minutos.",
  jumpEmbed: "Inserta nuestros juegos",
  jumpContribute: "Envía un juego",
  embed: {
    h2: "Inserta nuestros juegos",
    body: [
      "Todos los juegos creados por GameLake se pueden insertar gratis en tu web, blog o página escolar. Elige un juego, el tamaño, el tema y el color de acento, y copia el código. Es un iframe normal, así que funciona con WordPress, Wix, Squarespace, Ghost, webs de Notion y HTML simple.",
      "El juego se ejecuta en nuestros servidores y se actualiza solo. Funciona en móvil y ordenador, guarda el progreso en el navegador del jugador y muestra una pequeña barra de GameLake con un enlace al juego completo.",
    ],
    rulesH3: "Las normas",
    rules: [
      "Deja el marco y la barra de GameLake tal cual: no los recortes, tapes, superpongas ni ocultes.",
      "No presentes el juego como tuyo ni quites el enlace de crédito que va debajo.",
      "No pongas los juegos en webs con contenido ilegal, para adultos, de odio o de apuestas.",
      "Podemos detener una inserción que incumpla estas normas, y los juegos pueden cambiar o retirarse con el tiempo.",
    ],
    paramsH3: "Opciones",
    paramsIntro: "El cuadro de diálogo las escribe por ti. Van en la dirección del iframe, después del ?.",
    cols: ["Opción", "Valores", "Qué hace"],
    params: {
      lang: "Idioma del juego. Por defecto en.",
      theme: "Marco claro u oscuro. auto sigue el ajuste del dispositivo del jugador.",
      accent: "Sustituye el lima de GameLake en botones y resaltados. El texto encima sigue siendo legible.",
      bg: "Fondo alrededor del juego. transparent deja ver tu página.",
      radius: "Radio de las esquinas del marco en píxeles. Por defecto 12.",
      mode: "Solo juegos diarios: abre directamente el reto de hoy.",
    },
    gamesH3: "Todos los juegos que se pueden insertar",
  },
  contribute: {
    h2: "Envía un juego",
    intro: "¿Has hecho un juego para navegador del que estás orgulloso? Nos encantaría verlo. Si encaja, lo publicamos en GameLake en ocho idiomas con tu nombre.",
    acceptH3: "Qué aceptamos",
    accept: [
      "Juegos HTML5 que funcionen en el navegador, sin plugins ni descargas.",
      "Que se jueguen con el dedo y con el ratón, en móvil y en ordenador.",
      "Que funcionen una vez cargados, sin necesitar conexión constante.",
      "Sin anuncios externos, rastreadores, analítica ni compras dentro del juego.",
      "Aptos para toda la familia: sin violencia, apuestas ni contenido adulto.",
      "Obra original, o recursos que tengas derecho a usar (indica las licencias).",
    ],
    getH3: "Qué consigues",
    get: [
      "Crédito y enlace: tu nombre (o estudio) y un enlace a tu web en la página del juego y en nuestros créditos.",
      "Jugadores: tu juego ante los jugadores de GameLake en ocho idiomas, en móvil y ordenador.",
      "No pagamos por los juegos y no te cobramos nada.",
    ],
    licenceH3: "La licencia, en palabras sencillas",
    licence: [
      "Conservas los derechos de autor. Puedes seguir vendiendo o publicando tu juego en cualquier otro sitio.",
      "Concedes a GameLake una licencia gratuita, no exclusiva y mundial para alojar el juego, adaptarlo a la web (controles, diseño, Hops, guardado), traducirlo y mostrarlo con la marca GameLake, también insertado en otras webs.",
      "Confirmas que has creado el juego o tienes los derechos de todo lo que contiene, y que no vulnera derechos de nadie.",
    ],
    reviewH3: "Cómo es la revisión",
    review: [
      "Jugamos a todos los envíos. Si encaja, te escribimos en unas dos semanas para hablar de los detalles. Si no tienes noticias nuestras, esta vez no encaja.",
      "No ejecutamos tu código tal cual. Nosotros revisamos los juegos aceptados y los reconstruimos dentro de nuestro propio marco. Ningún código externo se ejecuta en gamelake.com sin esa revisión: protege a los jugadores y es una norma firme.",
    ],
  },
  form: {
    h2: "Envía tu juego",
    intro: "Manda un enlace a una versión jugable. Solo usaremos tu email para responderte sobre este juego.",
    name: "Tu nombre o estudio",
    email: "Email",
    title: "Título del juego",
    description: "Descripción breve",
    descriptionHint: "¿Qué es, cómo se juega y qué lo hace divertido? Hasta 600 caracteres.",
    playUrl: "Enlace a una versión jugable",
    playUrlHint: "Un enlace https, por ejemplo itch.io, GitHub Pages o tu propia web.",
    sourceUrl: "Enlace al código fuente",
    optional: "opcional",
    category: "Categoría",
    languages: "Idiomas del juego",
    rights: "He creado este juego o tengo los derechos de todo lo que contiene, y acepto la licencia de arriba.",
    consent: "GameLake puede escribirme sobre este envío.",
    submit: "Enviar juego",
    sending: "Enviando…",
    successTitle: "¡Gracias, lo tenemos!",
    successBody: "Lo probaremos pronto. Si encaja, te escribiremos en unas dos semanas.",
    another: "Enviar otro juego",
    errors: {
      check: (f) => `Revisa este campo: ${f}.`,
      https: "Los enlaces deben empezar por https://",
      slowDown: "Son muchos envíos. Inténtalo de nuevo dentro de una hora.",
      offline: "No hemos podido enviarlo. Revisa tu conexión e inténtalo de nuevo, o escribe a hello@gamelake.com.",
    },
  },
};

const pt: DevelopersStrings = {
  metaTitle: "Desenvolvedores: incorpore jogos ou envie o seu | GameLake",
  metaDescription: "Incorpore qualquer jogo do GameLake no seu site de graça com uma linha de código, ou envie seu jogo HTML5 para ser publicado no GameLake com crédito e link.",
  h1: "Para desenvolvedores",
  lead: "Coloque nossos jogos no seu site de graça ou mande para nós um jogo que você criou. As duas coisas levam poucos minutos.",
  jumpEmbed: "Incorpore nossos jogos",
  jumpContribute: "Envie um jogo",
  embed: {
    h2: "Incorpore nossos jogos",
    body: [
      "Todo jogo feito pelo GameLake pode ser incorporado de graça no seu site, blog ou página da escola. Escolha um jogo, o tamanho, o tema e a cor de destaque, e copie o código. É um iframe comum, então funciona no WordPress, Wix, Squarespace, Ghost, sites do Notion e HTML puro.",
      "O jogo roda nos nossos servidores e se atualiza sozinho. Funciona no celular e no computador, salva o progresso no navegador do jogador e mostra uma pequena barra do GameLake com um link para o jogo completo.",
    ],
    rulesH3: "As regras",
    rules: [
      "Mantenha o quadro e a barra do GameLake como estão: não corte, cubra, sobreponha nem esconda.",
      "Não apresente o jogo como seu nem remova o link de crédito embaixo dele.",
      "Não coloque os jogos em sites com conteúdo ilegal, adulto, de ódio ou de apostas.",
      "Podemos interromper uma incorporação que quebre estas regras, e os jogos podem mudar ou sair do ar com o tempo.",
    ],
    paramsH3: "Opções",
    paramsIntro: "A janela escreve isso para você. Elas vão no endereço do iframe, depois do ?.",
    cols: ["Opção", "Valores", "O que faz"],
    params: {
      lang: "Idioma do jogo. Padrão en.",
      theme: "Quadro claro ou escuro. auto segue a configuração do aparelho do jogador.",
      accent: "Troca o lima do GameLake em botões e destaques. O texto em cima continua legível.",
      bg: "Fundo em volta do jogo. transparent deixa sua página aparecer.",
      radius: "Raio dos cantos do quadro em pixels. Padrão 12.",
      mode: "Só jogos diários: abre direto no desafio de hoje.",
    },
    gamesH3: "Todos os jogos que podem ser incorporados",
  },
  contribute: {
    h2: "Envie um jogo",
    intro: "Fez um jogo de navegador do qual se orgulha? Queremos ver. Se combinar com o site, publicamos no GameLake em oito idiomas com o seu nome.",
    acceptH3: "O que aceitamos",
    accept: [
      "Jogos HTML5 que rodam no navegador, sem plugin nem download.",
      "Jogáveis com toque e com mouse, no celular e no computador.",
      "Que funcionem depois de carregados, sem precisar de conexão o tempo todo.",
      "Sem anúncios externos, rastreadores, analytics nem compras no jogo.",
      "Para toda a família: sem violência, apostas ou conteúdo adulto.",
      "Trabalho original, ou recursos que você tem direito de usar (liste as licenças).",
    ],
    getH3: "O que você ganha",
    get: [
      "Crédito e link: seu nome (ou estúdio) e um link para o seu site na página do jogo e nos nossos créditos.",
      "Jogadores: seu jogo para os jogadores do GameLake em oito idiomas, no celular e no computador.",
      "Não pagamos pelos jogos e não cobramos nada de você.",
    ],
    licenceH3: "A licença, em palavras simples",
    licence: [
      "Os direitos autorais continuam seus. Você pode continuar vendendo ou publicando o jogo em qualquer outro lugar.",
      "Você dá ao GameLake uma licença gratuita, não exclusiva e mundial para hospedar o jogo, adaptá-lo ao site (controles, layout, Hops, salvamento), traduzi-lo e exibi-lo com a marca GameLake, inclusive incorporado em outros sites.",
      "Você confirma que criou o jogo ou tem os direitos de tudo o que há nele, e que ele não viola direitos de ninguém.",
    ],
    reviewH3: "Como funciona a análise",
    review: [
      "Jogamos todos os envios. Se combinar, respondemos por email em cerca de duas semanas para acertar os detalhes. Se você não tiver notícias nossas, desta vez não combinou.",
      "Não rodamos o seu código do jeito que está. Os jogos aceitos são revisados e refeitos por nós dentro do nosso próprio quadro. Nenhum código de fora roda no gamelake.com sem essa revisão: isso protege os jogadores e é uma regra firme.",
    ],
  },
  form: {
    h2: "Envie seu jogo",
    intro: "Mande um link para uma versão jogável. Só usaremos seu email para responder sobre este jogo.",
    name: "Seu nome ou estúdio",
    email: "Email",
    title: "Nome do jogo",
    description: "Descrição curta",
    descriptionHint: "O que é, como se joga e o que o torna divertido? Até 600 caracteres.",
    playUrl: "Link para uma versão jogável",
    playUrlHint: "Um link https, por exemplo itch.io, GitHub Pages ou o seu próprio site.",
    sourceUrl: "Link para o código-fonte",
    optional: "opcional",
    category: "Categoria",
    languages: "Idiomas do jogo",
    rights: "Eu criei este jogo ou tenho os direitos de tudo o que há nele, e aceito a licença acima.",
    consent: "O GameLake pode me enviar email sobre este envio.",
    submit: "Enviar jogo",
    sending: "Enviando…",
    successTitle: "Obrigado, recebemos!",
    successBody: "Vamos jogar em breve. Se combinar, escrevemos para você em cerca de duas semanas.",
    another: "Enviar outro jogo",
    errors: {
      check: (f) => `Confira este campo: ${f}.`,
      https: "Os links precisam começar com https://",
      slowDown: "São muitos envios. Tente de novo daqui a uma hora.",
      offline: "Não conseguimos enviar. Confira sua conexão e tente de novo, ou escreva para hello@gamelake.com.",
    },
  },
};

const tr: DevelopersStrings = {
  metaTitle: "Geliştiriciler: oyun yerleştir ya da gönder | GameLake",
  metaDescription: "GameLake oyunlarını tek satır kodla sitene ücretsiz yerleştir ya da HTML5 oyununu gönder; uygun olursa adın ve bağlantınla GameLake'te yayımlayalım.",
  h1: "Geliştiriciler için",
  lead: "Oyunlarımızı sitene ücretsiz koy ya da yaptığın bir oyunu bize gönder. İkisi de birkaç dakika sürer.",
  jumpEmbed: "Oyunlarımızı yerleştir",
  jumpContribute: "Oyun gönder",
  embed: {
    h2: "Oyunlarımızı yerleştir",
    body: [
      "GameLake'in yaptığı her oyunu web sitene, bloguna ya da okul sayfana ücretsiz yerleştirebilirsin. Aşağıdan bir oyun seç, boyutu, temayı ve vurgu rengini belirle, kodu kopyala. Sıradan bir iframe olduğu için WordPress, Wix, Squarespace, Ghost, Notion siteleri ve düz HTML ile çalışır.",
      "Oyun bizim sunucularımızda çalışır ve kendiliğinden güncellenir. Telefonda ve bilgisayarda oynanır, ilerlemeyi oyuncunun tarayıcısına kaydeder ve tam oyuna bağlantı veren küçük bir GameLake çubuğu gösterir.",
    ],
    rulesH3: "Kurallar",
    rules: [
      "Çerçeveyi ve GameLake çubuğunu olduğu gibi bırak: kırpma, örtme, üstüne bir şey koyma ya da gizleme.",
      "Oyunu kendi oyunun gibi gösterme, altındaki kaynak bağlantısını kaldırma.",
      "Oyunları yasa dışı, yetişkin, nefret ya da kumar içerikli sitelere koyma.",
      "Bu kurallara uymayan bir yerleştirmeyi durdurabiliriz; oyunlar zamanla değişebilir ya da kaldırılabilir.",
    ],
    paramsH3: "Seçenekler",
    paramsIntro: "Pencere bunları senin için yazar. iframe adresinde ? işaretinden sonra gelirler.",
    cols: ["Seçenek", "Değerler", "Ne yapar"],
    params: {
      lang: "Oyunun dili. Varsayılan en.",
      theme: "Açık ya da koyu çerçeve. auto, oyuncunun cihaz ayarını izler.",
      accent: "Düğmelerdeki ve vurgulardaki GameLake yeşilinin yerine geçer. Üzerindeki yazı okunur kalır.",
      bg: "Oyunun çevresindeki arka plan. transparent, sayfanın görünmesini sağlar.",
      radius: "Çerçeve köşelerinin piksel cinsinden yarıçapı. Varsayılan 12.",
      mode: "Yalnızca günlük oyunlar: doğrudan bugünün bulmacasıyla açılır.",
    },
    gamesH3: "Yerleştirilebilen tüm oyunlar",
  },
  contribute: {
    h2: "Oyun gönder",
    intro: "Gurur duyduğun bir tarayıcı oyunu mu yaptın? Görmek isteriz. Uygun olursa adınla birlikte GameLake'te sekiz dilde yayımlarız.",
    acceptH3: "Neleri kabul ediyoruz",
    accept: [
      "Eklenti ya da indirme gerektirmeden tarayıcıda çalışan HTML5 oyunlar.",
      "Telefonda dokunarak, bilgisayarda fareyle oynanabilen oyunlar.",
      "Yüklendikten sonra sürekli bağlantı gerektirmeden çalışan oyunlar.",
      "Harici reklam, izleyici, analiz aracı ya da uygulama içi satın alma yok.",
      "Aile dostu: şiddet, kumar ya da yetişkin içerik yok.",
      "Özgün çalışma ya da kullanma hakkın olan içerikler (lisansları belirt).",
    ],
    getH3: "Ne kazanırsın",
    get: [
      "Kaynak ve bağlantı: oyun sayfasında ve emeği geçenler bölümümüzde adın (ya da stüdyon) ve sitenin bağlantısı.",
      "Oyuncular: oyunun sekiz dilde, telefonda ve bilgisayarda GameLake oyuncularıyla buluşur.",
      "Oyunlar için ödeme yapmıyoruz, senden de hiçbir ücret almıyoruz.",
    ],
    licenceH3: "Lisans, sade bir dille",
    licence: [
      "Telif hakkı sende kalır. Oyununu başka her yerde satmaya ya da yayımlamaya devam edebilirsin.",
      "GameLake'e oyunu barındırmak, siteye uyarlamak (kontroller, düzen, Hops, kayıt), çevirmek ve başka sitelere yerleştirilenler dahil GameLake markasıyla göstermek için ücretsiz, münhasır olmayan, dünya çapında bir lisans verirsin.",
      "Oyunu senin yaptığını ya da içindeki her şeyin haklarına sahip olduğunu ve kimsenin hakkını ihlal etmediğini onaylarsın.",
    ],
    reviewH3: "İnceleme nasıl işler",
    review: [
      "Gönderilen her oyunu oynuyoruz. Uygun olursa ayrıntıları konuşmak için yaklaşık iki hafta içinde e-postayla yazarız. Bizden haber alamazsan bu sefer uygun olmamıştır.",
      "Kodunu olduğu gibi çalıştırmayız. Kabul edilen oyunları biz inceler ve kendi oyun çerçevemize yeniden kurarız. Bu inceleme olmadan gamelake.com'da hiçbir dış kod çalışmaz: oyuncuları korur ve kesin bir kuraldır.",
    ],
  },
  form: {
    h2: "Oyununu gönder",
    intro: "Oynanabilir bir sürümün bağlantısını gönder. E-postanı yalnızca bu oyunla ilgili sana yanıt vermek için kullanırız.",
    name: "Adın ya da stüdyon",
    email: "E-posta",
    title: "Oyunun adı",
    description: "Kısa açıklama",
    descriptionHint: "Ne, nasıl oynanıyor, onu eğlenceli yapan ne? En fazla 600 karakter.",
    playUrl: "Oynanabilir sürümün bağlantısı",
    playUrlHint: "Bir https bağlantısı; örneğin itch.io, GitHub Pages ya da kendi siten.",
    sourceUrl: "Kaynak kodun bağlantısı",
    optional: "isteğe bağlı",
    category: "Kategori",
    languages: "Oyunun desteklediği diller",
    rights: "Bu oyunu ben yaptım ya da içindeki her şeyin haklarına sahibim; yukarıdaki lisansı kabul ediyorum.",
    consent: "GameLake bu gönderimle ilgili bana e-posta gönderebilir.",
    submit: "Oyunu gönder",
    sending: "Gönderiliyor…",
    successTitle: "Teşekkürler, elimize ulaştı!",
    successBody: "Yakında oynayacağız. Uygun olursa yaklaşık iki hafta içinde sana yazarız.",
    another: "Başka bir oyun gönder",
    errors: {
      check: (f) => `Lütfen bu alanı kontrol et: ${f}.`,
      https: "Bağlantılar https:// ile başlamalı",
      slowDown: "Çok fazla gönderim yapıldı. Lütfen bir saat sonra yeniden dene.",
      offline: "Gönderemedik. Bağlantını kontrol edip yeniden dene ya da hello@gamelake.com adresine yaz.",
    },
  },
};

const fr: DevelopersStrings = {
  metaTitle: "Développeurs : intégrez ou proposez un jeu | GameLake",
  metaDescription: "Intégrez gratuitement n'importe quel jeu GameLake à votre site en une ligne de code, ou proposez votre jeu HTML5 pour qu'il soit publié sur GameLake avec crédit et lien.",
  h1: "Pour les développeurs",
  lead: "Mettez nos jeux sur votre site gratuitement, ou envoyez-nous un jeu que vous avez créé. Les deux prennent quelques minutes.",
  jumpEmbed: "Intégrer nos jeux",
  jumpContribute: "Proposer un jeu",
  embed: {
    h2: "Intégrer nos jeux",
    body: [
      "Chaque jeu créé par GameLake peut être intégré gratuitement à votre site, blog ou page d'école. Choisissez un jeu, une taille, un thème et une couleur d'accent, puis copiez le code. C'est une iframe classique : elle fonctionne avec WordPress, Wix, Squarespace, Ghost, les sites Notion et le HTML simple.",
      "Le jeu tourne sur nos serveurs et se met à jour tout seul. Il fonctionne sur mobile et ordinateur, enregistre la progression dans le navigateur du joueur et affiche une petite barre GameLake avec un lien vers le jeu complet.",
    ],
    rulesH3: "Les règles",
    rules: [
      "Laissez le cadre et la barre GameLake tels quels : ne les rognez pas, ne les couvrez pas, ne les masquez pas.",
      "Ne présentez pas le jeu comme le vôtre et ne retirez pas le lien de crédit en dessous.",
      "N'intégrez pas les jeux sur des sites au contenu illégal, adulte, haineux ou de jeux d'argent.",
      "Nous pouvons arrêter une intégration qui enfreint ces règles, et les jeux peuvent évoluer ou être retirés.",
    ],
    paramsH3: "Options",
    paramsIntro: "La fenêtre les écrit pour vous. Elles se placent dans l'adresse de l'iframe, après le ?.",
    cols: ["Option", "Valeurs", "Effet"],
    params: {
      lang: "Langue du jeu. Par défaut en.",
      theme: "Cadre clair ou sombre. auto suit le réglage de l'appareil du joueur.",
      accent: "Remplace le vert GameLake sur les boutons et les surbrillances. Le texte dessus reste lisible.",
      bg: "Fond autour du jeu. transparent laisse voir votre page.",
      radius: "Arrondi des coins du cadre, en pixels. Par défaut 12.",
      mode: "Jeux du jour uniquement : ouvre directement le défi du jour.",
    },
    gamesH3: "Tous les jeux intégrables",
  },
  contribute: {
    h2: "Proposer un jeu",
    intro: "Vous avez créé un jeu par navigateur dont vous êtes fier ? Nous aimerions le voir. S'il nous convient, nous le publions sur GameLake en huit langues, avec votre nom.",
    acceptH3: "Ce que nous acceptons",
    accept: [
      "Des jeux HTML5 qui tournent dans le navigateur, sans plugin ni téléchargement.",
      "Jouables au doigt et à la souris, sur mobile et sur ordinateur.",
      "Qui fonctionnent une fois chargés, sans connexion permanente.",
      "Sans publicités externes, traceurs, outils d'analyse ni achats intégrés.",
      "Pour toute la famille : pas de violence, de jeux d'argent ni de contenu adulte.",
      "Une création originale, ou des éléments que vous avez le droit d'utiliser (indiquez les licences).",
    ],
    getH3: "Ce que vous y gagnez",
    get: [
      "Crédit et lien : votre nom (ou studio) et un lien vers votre site sur la page du jeu et dans nos crédits.",
      "Des joueurs : votre jeu devant les joueurs de GameLake en huit langues, sur mobile et ordinateur.",
      "Nous ne payons pas les jeux et nous ne vous facturons rien.",
    ],
    licenceH3: "La licence, en clair",
    licence: [
      "Vous gardez vos droits d'auteur. Vous pouvez continuer à vendre ou publier votre jeu partout ailleurs.",
      "Vous accordez à GameLake une licence gratuite, non exclusive et mondiale pour héberger le jeu, l'adapter au site (commandes, mise en page, Hops, sauvegarde), le traduire et le présenter avec la marque GameLake, y compris intégré sur d'autres sites.",
      "Vous confirmez avoir créé le jeu ou détenir les droits sur tout ce qu'il contient, et qu'il ne porte atteinte aux droits de personne.",
    ],
    reviewH3: "Comment se passe l'examen",
    review: [
      "Nous jouons à chaque jeu reçu. S'il nous convient, nous vous écrivons sous deux semaines environ pour en parler. Sans nouvelles de notre part, il ne correspond pas cette fois-ci.",
      "Nous n'exécutons pas votre code tel quel. Les jeux acceptés sont relus et reconstruits par nos soins dans notre propre cadre de jeu. Aucun code extérieur ne tourne sur gamelake.com sans cet examen : cela protège les joueurs, et c'est une règle ferme.",
    ],
  },
  form: {
    h2: "Envoyer votre jeu",
    intro: "Envoyez un lien vers une version jouable. Nous n'utiliserons votre email que pour vous répondre au sujet de ce jeu.",
    name: "Votre nom ou studio",
    email: "Email",
    title: "Titre du jeu",
    description: "Courte description",
    descriptionHint: "De quoi s'agit-il, comment y joue-t-on, qu'est-ce qui le rend amusant ? 600 caractères maximum.",
    playUrl: "Lien vers une version jouable",
    playUrlHint: "Un lien https, par exemple itch.io, GitHub Pages ou votre propre site.",
    sourceUrl: "Lien vers le code source",
    optional: "facultatif",
    category: "Catégorie",
    languages: "Langues prises en charge",
    rights: "J'ai créé ce jeu ou je détiens les droits sur tout ce qu'il contient, et j'accepte la licence ci-dessus.",
    consent: "GameLake peut m'écrire au sujet de cet envoi.",
    submit: "Envoyer le jeu",
    sending: "Envoi…",
    successTitle: "Merci, c'est bien reçu !",
    successBody: "Nous y jouerons bientôt. S'il nous convient, nous vous écrirons sous deux semaines environ.",
    another: "Proposer un autre jeu",
    errors: {
      check: (f) => `Vérifiez ce champ : ${f}.`,
      https: "Les liens doivent commencer par https://",
      slowDown: "Beaucoup d'envois d'un coup. Réessayez dans une heure.",
      offline: "L'envoi a échoué. Vérifiez votre connexion et réessayez, ou écrivez à hello@gamelake.com.",
    },
  },
};

const de: DevelopersStrings = {
  metaTitle: "Für Entwickler: Spiele einbetten oder einreichen | GameLake",
  metaDescription: "Bette jedes GameLake-Spiel mit einer Zeile Code kostenlos auf deiner Website ein, oder reiche dein HTML5-Spiel ein und wir veröffentlichen es mit Nennung und Link.",
  h1: "Für Entwickler",
  lead: "Bring unsere Spiele kostenlos auf deine Website oder schick uns ein Spiel, das du gemacht hast. Beides dauert nur ein paar Minuten.",
  jumpEmbed: "Spiele einbetten",
  jumpContribute: "Spiel einreichen",
  embed: {
    h2: "Unsere Spiele einbetten",
    body: [
      "Jedes Spiel von GameLake lässt sich kostenlos auf deiner Website, deinem Blog oder deiner Schulseite einbetten. Wähle unten ein Spiel, Größe, Design und Akzentfarbe, und kopiere den Code. Es ist ein normales iframe und funktioniert mit WordPress, Wix, Squarespace, Ghost, Notion-Seiten und einfachem HTML.",
      "Das Spiel läuft auf unseren Servern und aktualisiert sich von selbst. Es läuft auf Handy und Computer, speichert den Fortschritt im Browser der Spieler und zeigt eine kleine GameLake-Leiste mit einem Link zum vollständigen Spiel.",
    ],
    rulesH3: "Die Regeln",
    rules: [
      "Lass den Rahmen und die GameLake-Leiste, wie sie sind: nicht beschneiden, abdecken, überlagern oder ausblenden.",
      "Gib das Spiel nicht als dein eigenes aus und entferne den Link darunter nicht.",
      "Bette die Spiele nicht auf Seiten mit illegalen, pornografischen, hetzerischen oder Glücksspiel-Inhalten ein.",
      "Wir können Einbettungen stoppen, die gegen diese Regeln verstoßen, und Spiele mit der Zeit ändern oder einstellen.",
    ],
    paramsH3: "Optionen",
    paramsIntro: "Der Dialog schreibt sie für dich. Sie stehen in der iframe-Adresse nach dem ?.",
    cols: ["Option", "Werte", "Wirkung"],
    params: {
      lang: "Sprache des Spiels. Standard en.",
      theme: "Heller oder dunkler Rahmen. auto folgt der Geräteeinstellung der Spieler.",
      accent: "Ersetzt das GameLake-Limettengrün auf Buttons und Markierungen. Text darauf bleibt lesbar.",
      bg: "Hintergrund um das Spiel. transparent lässt deine Seite durchscheinen.",
      radius: "Eckenradius des Rahmens in Pixeln. Standard 12.",
      mode: "Nur Tagesspiele: öffnet direkt das heutige Rätsel.",
    },
    gamesH3: "Alle Spiele zum Einbetten",
  },
  contribute: {
    h2: "Spiel einreichen",
    intro: "Du hast ein Browserspiel gemacht, auf das du stolz bist? Zeig es uns. Wenn es passt, veröffentlichen wir es auf GameLake in acht Sprachen, mit deinem Namen.",
    acceptH3: "Was wir annehmen",
    accept: [
      "HTML5-Spiele, die im Browser laufen, ohne Plugin oder Download.",
      "Spielbar mit Touch und mit der Maus, auf Handy und Computer.",
      "Laufen nach dem Laden auch ohne ständige Verbindung.",
      "Keine externe Werbung, Tracker, Analyse-Tools oder In-App-Käufe.",
      "Familienfreundlich: keine Gewalt, kein Glücksspiel, keine Inhalte für Erwachsene.",
      "Eigene Arbeit oder Inhalte, die du nutzen darfst (bitte Lizenzen angeben).",
    ],
    getH3: "Was du bekommst",
    get: [
      "Nennung und Link: dein Name (oder Studio) und ein Link zu deiner Website auf der Spielseite und in unseren Credits.",
      "Spieler: dein Spiel vor GameLake-Spielern in acht Sprachen, auf Handy und Desktop.",
      "Wir bezahlen keine Spiele, und wir verlangen auch nichts von dir.",
    ],
    licenceH3: "Die Lizenz in einfachen Worten",
    licence: [
      "Das Urheberrecht bleibt bei dir. Du kannst dein Spiel überall sonst weiter verkaufen oder veröffentlichen.",
      "Du gibst GameLake eine kostenlose, nicht exklusive, weltweite Lizenz, das Spiel zu hosten, an die Website anzupassen (Steuerung, Layout, Hops, Speichern), zu übersetzen und mit GameLake-Branding zu zeigen, auch eingebettet auf anderen Websites.",
      "Du bestätigst, dass du das Spiel gemacht hast oder die Rechte an allem darin besitzt und dass es keine Rechte anderer verletzt.",
    ],
    reviewH3: "So läuft die Prüfung",
    review: [
      "Wir spielen jede Einreichung. Wenn sie passt, melden wir uns innerhalb von etwa zwei Wochen per E-Mail. Wenn du nichts von uns hörst, passt es diesmal nicht.",
      "Wir führen deinen Code nicht einfach aus. Angenommene Spiele prüfen wir und bauen sie in unseren eigenen Spielrahmen ein. Fremder Code läuft auf gamelake.com nie ohne diese Prüfung: Das schützt die Spieler und ist eine feste Regel.",
    ],
  },
  form: {
    h2: "Dein Spiel einreichen",
    intro: "Schick uns einen Link zu einer spielbaren Version. Deine E-Mail nutzen wir nur, um dir zu diesem Spiel zu antworten.",
    name: "Dein Name oder Studio",
    email: "E-Mail",
    title: "Name des Spiels",
    description: "Kurze Beschreibung",
    descriptionHint: "Was ist es, wie spielt man es, was macht es spaßig? Bis zu 600 Zeichen.",
    playUrl: "Link zu einer spielbaren Version",
    playUrlHint: "Ein https-Link, z. B. itch.io, GitHub Pages oder deine eigene Website.",
    sourceUrl: "Link zum Quellcode",
    optional: "optional",
    category: "Kategorie",
    languages: "Sprachen des Spiels",
    rights: "Ich habe dieses Spiel gemacht oder besitze die Rechte an allem darin und stimme der Lizenz oben zu.",
    consent: "GameLake darf mir zu dieser Einreichung eine E-Mail schreiben.",
    submit: "Spiel senden",
    sending: "Wird gesendet …",
    successTitle: "Danke, ist angekommen!",
    successBody: "Wir spielen es bald. Wenn es passt, schreiben wir dir innerhalb von etwa zwei Wochen.",
    another: "Weiteres Spiel einreichen",
    errors: {
      check: (f) => `Bitte prüfe dieses Feld: ${f}.`,
      https: "Links müssen mit https:// beginnen",
      slowDown: "Das sind viele Einreichungen. Bitte versuch es in einer Stunde noch einmal.",
      offline: "Senden hat nicht geklappt. Prüfe deine Verbindung und versuch es noch einmal, oder schreib an hello@gamelake.com.",
    },
  },
};

const pl: DevelopersStrings = {
  metaTitle: "Dla deweloperów: osadź darmowe gry lub wyślij swoją | GameLake",
  metaDescription: "Osadź dowolną grę GameLake na swojej stronie za darmo, jedną linijką kodu, albo wyślij nam swoją grę HTML5. Opublikujemy ją na GameLake z podaniem autora i linkiem.",
  h1: "Dla deweloperów",
  lead: "Umieść nasze gry na swojej stronie za darmo albo wyślij nam grę, którą zrobiłeś. Jedno i drugie zajmie kilka minut.",
  jumpEmbed: "Osadź nasze gry",
  jumpContribute: "Wyślij swoją grę",
  embed: {
    h2: "Osadź nasze gry",
    body: [
      "Każdą grę stworzoną przez GameLake możesz osadzić na swojej stronie, blogu albo stronie szkoły, za darmo. Wybierz grę poniżej, ustaw rozmiar, motyw i kolor akcentu, a potem skopiuj kod. To zwykły iframe, więc działa w WordPressie, Wixie, Squarespace, Ghoście, na stronach w Notion i w czystym HTML-u.",
      "Gra działa na naszych serwerach i aktualizuje się sama. Można w nią grać na telefonie i komputerze, postępy zapisują się w przeglądarce gracza, a pod grą widać mały pasek GameLake z linkiem do pełnej wersji.",
    ],
    rulesH3: "Zasady",
    rules: [
      "Nie zmieniaj ramki ani paska GameLake: nie przycinaj ich, nie zasłaniaj, nie nakładaj niczego na nie i nie ukrywaj.",
      "Nie podawaj gry jako własnej i nie usuwaj linku z podpisem pod nią.",
      "Nie umieszczaj gier na stronach z treściami nielegalnymi, dla dorosłych, szerzącymi nienawiść lub związanymi z hazardem.",
      "Możemy wyłączyć osadzenie, które łamie te zasady, a z czasem możemy też zmieniać gry lub je wycofywać.",
    ],
    paramsH3: "Opcje",
    paramsIntro: "Okno osadzania zapisze je za ciebie. Trafiają do adresu iframe, po znaku ?.",
    cols: ["Opcja", "Wartości", "Co robi"],
    params: {
      lang: "Język gry. Domyślnie en.",
      theme: "Jasna lub ciemna ramka. Wartość auto dopasowuje się do ustawień urządzenia gracza.",
      accent: "Zastępuje limonkowy kolor GameLake na przyciskach i wyróżnieniach. Tekst na nim pozostaje czytelny.",
      bg: "Tło wokół gry. Wartość transparent pozwala prześwitywać twojej stronie.",
      radius: "Zaokrąglenie rogów ramki w pikselach. Domyślnie 12.",
      mode: "Tylko gry codzienne: od razu otwiera dzisiejszą łamigłówkę.",
    },
    gamesH3: "Wszystkie gry do osadzenia",
  },
  contribute: {
    h2: "Wyślij swoją grę",
    intro: "Zrobiłeś grę przeglądarkową, z której jesteś dumny? Chętnie ją zobaczymy. Jeśli do nas pasuje, opublikujemy ją na GameLake w ośmiu językach, z twoim nazwiskiem.",
    acceptH3: "Co przyjmujemy",
    accept: [
      "Gry HTML5 działające w przeglądarce, bez wtyczek i pobierania.",
      "Gry, w które da się grać dotykiem i myszką, na telefonie i na komputerze.",
      "Gry, które po załadowaniu działają bez stałego połączenia z internetem.",
      "Bez zewnętrznych reklam, trackerów, analityki i zakupów w aplikacji.",
      "Odpowiednie dla całej rodziny: bez przemocy, hazardu i treści dla dorosłych.",
      "Własne dzieło albo materiały, do których masz prawa (podaj licencje).",
    ],
    getH3: "Co zyskujesz",
    get: [
      "Autorstwo i link: twoje imię (lub nazwa studia) oraz link do twojej strony na stronie gry i w naszych podziękowaniach.",
      "Graczy: twoja gra trafi do graczy GameLake w ośmiu językach, na telefonach i komputerach.",
      "Nie płacimy za gry, ale też nie pobieramy od ciebie żadnych opłat.",
    ],
    licenceH3: "Licencja prostymi słowami",
    licence: [
      "Prawa autorskie zostają przy tobie. Możesz dalej sprzedawać i publikować swoją grę gdziekolwiek indziej.",
      "Udzielasz GameLake bezpłatnej, niewyłącznej licencji, obowiązującej na całym świecie, na hostowanie gry, dostosowanie jej do serwisu (sterowanie, układ, Hops, zapis postępów), tłumaczenie i pokazywanie z oznaczeniem GameLake, także w osadzeniach na innych stronach.",
      "Potwierdzasz, że sam zrobiłeś tę grę albo masz prawa do wszystkiego, co w niej jest, i że nie narusza ona niczyich praw.",
    ],
    reviewH3: "Jak wygląda weryfikacja",
    review: [
      "Gramy w każde zgłoszenie. Jeśli pasuje, odpiszemy mailem w ciągu około dwóch tygodni, żeby ustalić szczegóły. Jeśli nie dostaniesz od nas wiadomości, to znaczy, że tym razem się nie udało.",
      "Nie uruchamiamy twojego kodu w oryginalnej postaci. Przyjęte gry sprawdzamy i sami przebudowujemy do naszej ramki. Obcy kod nigdy nie działa na gamelake.com bez takiej weryfikacji: to chroni graczy i jest to twarda zasada.",
    ],
  },
  form: {
    h2: "Zgłoś swoją grę",
    intro: "Wyślij link do wersji, w którą można zagrać. Twojego maila użyjemy tylko po to, żeby odpisać w sprawie tej gry.",
    name: "Twoje imię lub studio",
    email: "E-mail",
    title: "Tytuł gry",
    description: "Krótki opis",
    descriptionHint: "Co to za gra, jak się w nią gra i co w niej fajnego? Do 600 znaków.",
    playUrl: "Link do wersji do gry",
    playUrlHint: "Link https, np. itch.io, GitHub Pages albo twoja strona.",
    sourceUrl: "Link do kodu źródłowego",
    optional: "opcjonalnie",
    category: "Kategoria",
    languages: "Języki, które obsługuje gra",
    rights: "Sam zrobiłem tę grę albo mam prawa do wszystkiego, co w niej jest, i zgadzam się na powyższą licencję.",
    consent: "GameLake może wysłać mi maila w sprawie tego zgłoszenia.",
    submit: "Wyślij grę",
    sending: "Wysyłanie…",
    successTitle: "Dzięki, mamy to!",
    successBody: "Wkrótce w nią zagramy. Jeśli do nas pasuje, odezwiemy się w ciągu około dwóch tygodni.",
    another: "Zgłoś kolejną grę",
    errors: {
      check: (f) => `Sprawdź to pole: ${f}.`,
      https: "Linki muszą zaczynać się od https://",
      slowDown: "To sporo zgłoszeń. Spróbuj ponownie za godzinę.",
      offline: "Nie udało się wysłać. Sprawdź połączenie i spróbuj jeszcze raz albo napisz na hello@gamelake.com.",
    },
  },
};

const it: DevelopersStrings = {
  metaTitle: "Per sviluppatori: incorpora giochi gratis | GameLake",
  metaDescription: "Incorpora gratis qualsiasi gioco di GameLake nel tuo sito con una riga di codice, o proponi il tuo gioco HTML5 per pubblicarlo con crediti e link.",
  h1: "Per sviluppatori",
  lead: "Metti i nostri giochi sul tuo sito gratis, oppure mandaci un gioco che hai creato tu. In entrambi i casi bastano un paio di minuti.",
  jumpEmbed: "Incorpora i nostri giochi",
  jumpContribute: "Proponi un gioco",
  embed: {
    h2: "Incorpora i nostri giochi",
    body: [
      "Ogni gioco creato da GameLake può essere incorporato gratis nel tuo sito, blog o pagina scolastica. Scegli un gioco qui sotto, imposta dimensione, tema e colore d’accento, poi copia il codice. È un normale iframe, quindi funziona con WordPress, Wix, Squarespace, Ghost, i siti Notion e con l’HTML semplice.",
      "Il gioco gira sui nostri server e si aggiorna da solo. Si gioca da telefono e da computer, salva i progressi nel browser di chi gioca e mostra una piccola barra GameLake con un link al gioco completo.",
    ],
    rulesH3: "Le regole",
    rules: [
      "Lascia il riquadro e la barra GameLake così come sono: non ritagliarli, coprirli, sovrapporci altro o nasconderli.",
      "Non presentare il gioco come tuo e non togliere il link ai crediti sotto il gioco.",
      "Non mettere i giochi su siti con contenuti illegali, per adulti, di odio o legati al gioco d’azzardo.",
      "Possiamo interrompere un’incorporazione che non rispetta queste regole, e col tempo possiamo modificare o ritirare dei giochi.",
    ],
    paramsH3: "Opzioni",
    paramsIntro: "Il pannello le scrive per te. Vanno nell’indirizzo dell’iframe, dopo il ?.",
    cols: ["Opzione", "Valori", "Cosa fa"],
    params: {
      lang: "Lingua del gioco. Predefinita: en.",
      theme: "Riquadro chiaro o scuro. auto segue l’impostazione del dispositivo di chi gioca.",
      accent: "Sostituisce il verde lime di GameLake su pulsanti ed elementi evidenziati. Il testo sopra resta leggibile.",
      bg: "Sfondo attorno al gioco. transparent lascia vedere la tua pagina.",
      radius: "Raggio degli angoli del riquadro in pixel. Predefinito: 12.",
      mode: "Solo per i giochi giornalieri: si apre direttamente sull’enigma di oggi.",
    },
    gamesH3: "Tutti i giochi incorporabili",
  },
  contribute: {
    h2: "Proponi un gioco",
    intro: "Hai creato un gioco per browser di cui vai fiero? Ci piacerebbe vederlo. Se è adatto, lo pubblichiamo su GameLake in otto lingue con il tuo nome.",
    acceptH3: "Cosa accettiamo",
    accept: [
      "Giochi HTML5 che girano nel browser, senza plugin né download.",
      "Giocabili sia con il touch sia con il mouse, da telefono e da computer.",
      "Funzionano anche dopo il caricamento, senza bisogno di una connessione continua.",
      "Niente pubblicità esterne, tracker, analytics o acquisti in-app.",
      "Adatti a tutta la famiglia: niente violenza, gioco d’azzardo o contenuti per adulti.",
      "Lavoro originale, oppure risorse che hai il diritto di usare (indica le licenze).",
    ],
    getH3: "Cosa ottieni",
    get: [
      "Crediti e link: il tuo nome (o studio) e un link al tuo sito nella pagina del gioco e nei nostri crediti.",
      "Giocatori: il tuo gioco davanti ai giocatori di GameLake in otto lingue, su telefono e computer.",
      "Non paghiamo i giochi e non ti chiediamo nulla.",
    ],
    licenceH3: "La licenza, in parole semplici",
    licence: [
      "Il copyright resta tuo. Puoi continuare a vendere o pubblicare il tuo gioco ovunque.",
      "Dai a GameLake una licenza gratuita, non esclusiva e valida in tutto il mondo per ospitare il gioco, adattarlo al sito (comandi, layout, Hops, salvataggio), tradurlo e mostrarlo con il marchio GameLake, anche nelle incorporazioni su altri siti.",
      "Confermi di aver creato il gioco o di avere i diritti su tutto ciò che contiene, e che non viola i diritti di nessun altro.",
    ],
    reviewH3: "Come funziona la revisione",
    review: [
      "Proviamo ogni proposta. Se è adatta, ti rispondiamo via email entro circa due settimane per parlare dei dettagli. Se non ci sentiamo, stavolta non è adatta.",
      "Non eseguiamo il tuo codice così com’è. I giochi accettati vengono revisionati e ricostruiti da noi nel nostro riquadro di gioco. Il codice esterno non gira mai su gamelake.com senza questa revisione: protegge chi gioca ed è una regola ferma.",
    ],
  },
  form: {
    h2: "Proponi il tuo gioco",
    intro: "Mandaci il link a una versione giocabile. Useremo la tua email solo per risponderti su questo gioco.",
    name: "Il tuo nome o studio",
    email: "Email",
    title: "Titolo del gioco",
    description: "Breve descrizione",
    descriptionHint: "Cos’è, come si gioca, cosa lo rende divertente? Massimo 600 caratteri.",
    playUrl: "Link a una versione giocabile",
    playUrlHint: "Un link https, ad esempio itch.io, GitHub Pages o il tuo sito.",
    sourceUrl: "Link al codice sorgente",
    optional: "facoltativo",
    category: "Categoria",
    languages: "Lingue supportate dal gioco",
    rights: "Ho creato questo gioco o ho i diritti su tutto ciò che contiene, e accetto la licenza qui sopra.",
    consent: "GameLake può scrivermi via email riguardo a questa proposta.",
    submit: "Invia il gioco",
    sending: "Invio in corso…",
    successTitle: "Grazie, l’abbiamo ricevuto!",
    successBody: "Lo proveremo presto. Se è adatto, ti scriveremo entro circa due settimane.",
    another: "Proponi un altro gioco",
    errors: {
      check: (f) => `Controlla questo campo: ${f}.`,
      https: "I link devono iniziare con https://",
      slowDown: "Sono tante proposte. Riprova tra un’ora.",
      offline: "Non siamo riusciti a inviarlo. Controlla la connessione e riprova, oppure scrivi a hello@gamelake.com.",
    },
  },
};

const ja: DevelopersStrings = {
  metaTitle: "開発者向け：無料ゲームの埋め込み・ゲーム投稿 | GameLake",
  metaDescription: "GameLakeのゲームを1行のコードで無料であなたのサイトに埋め込めます。HTML5ゲームの投稿も受付中。クレジットとリンク付きでGameLakeに掲載します。",
  h1: "開発者のみなさまへ",
  lead: "GameLakeのゲームを無料でサイトに設置したり、あなたが作ったゲームを送ったりできます。どちらも数分で完了します。",
  jumpEmbed: "ゲームを埋め込む",
  jumpContribute: "ゲームを投稿する",
  embed: {
    h2: "ゲームを埋め込む",
    body: [
      "GameLakeが作ったゲームは、あなたのウェブサイト、ブログ、学校のページに無料で埋め込めます。下からゲームを選び、サイズ、テーマ、アクセントカラーを決めて、コードをコピーするだけです。ふつうのiframeなので、WordPress、Wix、Squarespace、Ghost、Notionのサイト、通常のHTMLで使えます。",
      "ゲームはGameLakeのサーバーで動き、自動で更新されます。スマホでもパソコンでも遊べて、進行状況はプレイヤーのブラウザに保存されます。画面には小さなGameLakeバーが表示され、ゲーム本体へのリンクがついています。",
    ],
    rulesH3: "ルール",
    rules: [
      "フレームとGameLakeバーはそのまま使ってください。切り取り、覆い隠し、重ね表示、非表示にはしないでください。",
      "ゲームを自作のように見せたり、下のクレジットリンクを削除したりしないでください。",
      "違法、アダルト、差別的、ギャンブルに関するコンテンツのサイトには設置しないでください。",
      "ルールに反する埋め込みは停止する場合があります。また、ゲームは今後変更または終了することがあります。",
    ],
    paramsH3: "オプション",
    paramsIntro: "ダイアログが自動で書き出します。iframeのアドレスの「?」のあとに入ります。",
    cols: ["オプション", "値", "内容"],
    params: {
      lang: "ゲームの言語。初期値は en。",
      theme: "フレームのライト／ダーク。auto はプレイヤーの端末設定に合わせます。",
      accent: "ボタンや強調表示のGameLakeライムを置き換えます。上の文字は読みやすさを保ちます。",
      bg: "ゲームまわりの背景。transparent ならページの背景が透けて見えます。",
      radius: "フレームの角の丸み（ピクセル）。初期値は 12。",
      mode: "デイリーゲームのみ：今日のパズルをそのまま開きます。",
    },
    gamesH3: "埋め込めるゲーム一覧",
  },
  contribute: {
    h2: "ゲームを投稿する",
    intro: "自信作のブラウザゲームを作りましたか？ ぜひ見せてください。ぴったりの作品なら、あなたの名前入りで8言語のGameLakeに掲載します。",
    acceptH3: "受け付けるゲーム",
    accept: [
      "プラグインやダウンロードなしで、ブラウザで動くHTML5ゲーム。",
      "スマホでもパソコンでも、タッチとマウスの両方で遊べること。",
      "読み込み後は、常時接続しなくても動くこと。",
      "外部広告、トラッカー、アクセス解析、アプリ内課金がないこと。",
      "家族みんなで楽しめる内容で、暴力、ギャンブル、アダルト要素がないこと。",
      "オリジナル作品、または使用する権利のある素材（ライセンスを記載してください）。",
    ],
    getH3: "得られるもの",
    get: [
      "クレジットとリンク：ゲームのページとクレジットに、あなたの名前（またはスタジオ名）とサイトへのリンクを掲載します。",
      "プレイヤー：スマホでもパソコンでも、8言語のGameLakeプレイヤーにゲームを遊んでもらえます。",
      "ゲームの買い取りは行わず、あなたに費用もかかりません。",
    ],
    licenceH3: "ライセンスをやさしく説明",
    licence: [
      "著作権はあなたが持ち続けます。ほかの場所での販売や公開も自由です。",
      "GameLakeには、ゲームのホスティング、サイトに合わせた調整（操作、レイアウト、Hops、保存機能）、翻訳、GameLakeブランドでの表示（ほかのサイトへの埋め込みを含む）について、無料・非独占・全世界で使える権利をご提供いただきます。",
      "あなたがゲームを作ったこと、またはゲーム内のすべてに権利があること、そして他者の権利を侵害していないことをご確認いただきます。",
    ],
    reviewH3: "審査の流れ",
    review: [
      "投稿されたゲームはすべてスタッフが遊びます。掲載に合うと判断した場合は、約2週間以内にメールで詳細をご相談します。連絡がない場合は、今回は見送りとなります。",
      "コードはそのままでは動かしません。採用したゲームは、審査のうえ、GameLake独自のゲームフレームに作り直します。外部のコードが審査なしでgamelake.comで動くことはありません。プレイヤーの安全を守るための、厳格なルールです。",
    ],
  },
  form: {
    h2: "ゲームを投稿する",
    intro: "遊べるバージョンのリンクを送ってください。メールアドレスは、このゲームについての返信にのみ使います。",
    name: "お名前またはスタジオ名",
    email: "メールアドレス",
    title: "ゲームのタイトル",
    description: "短い説明",
    descriptionHint: "どんなゲームで、どう遊び、どこが楽しいですか？ 600文字まで。",
    playUrl: "遊べるバージョンのリンク",
    playUrlHint: "httpsのリンク（itch.io、GitHub Pages、ご自身のサイトなど）。",
    sourceUrl: "ソースコードのリンク",
    optional: "任意",
    category: "カテゴリ",
    languages: "対応言語",
    rights: "このゲームは自分で作ったもの、またはすべてに権利があるものであり、上記のライセンスに同意します。",
    consent: "この投稿について、GameLakeからメールを受け取ることに同意します。",
    submit: "送信",
    sending: "送信中…",
    successTitle: "ありがとうございます、受け取りました！",
    successBody: "近いうちに遊ばせていただきます。掲載に合う場合は、約2週間以内にご連絡します。",
    another: "別のゲームを投稿する",
    errors: {
      check: (f) => `次の項目をご確認ください：${f}`,
      https: "リンクは https:// から始めてください",
      slowDown: "投稿が多すぎます。1時間ほどあけてからもう一度お試しください。",
      offline: "送信できませんでした。接続を確認してもう一度お試しいただくか、hello@gamelake.com までご連絡ください。",
    },
  },
};

const nl: DevelopersStrings = {
  metaTitle: "Voor ontwikkelaars: spellen insluiten of insturen | GameLake",
  metaDescription: "Sluit elk GameLake-spel gratis in op je site met één regel code, of stuur je HTML5-spel in om op GameLake te publiceren met naam en link.",
  h1: "Voor ontwikkelaars",
  lead: "Zet onze spellen gratis op je site, of stuur ons een spel dat je zelf hebt gemaakt. Beide kost maar een paar minuten.",
  jumpEmbed: "Onze spellen insluiten",
  jumpContribute: "Een spel insturen",
  embed: {
    h2: "Onze spellen insluiten",
    body: [
      "Elk spel van GameLake kun je gratis insluiten op je website, blog of schoolpagina. Kies hieronder een spel, bepaal de grootte, het thema en de accentkleur, en kopieer de code. Het is een gewone iframe, dus het werkt met WordPress, Wix, Squarespace, Ghost, Notion-sites en gewone HTML.",
      "Het spel draait op onze servers en wordt vanzelf bijgewerkt. Het speelt op telefoon en computer, bewaart de voortgang in de browser van de speler en toont een kleine GameLake-balk met een link naar het volledige spel.",
    ],
    rulesH3: "De regels",
    rules: [
      "Laat het frame en de GameLake-balk zoals ze zijn: niet bijsnijden, afdekken, overlappen of verbergen.",
      "Presenteer het spel niet als je eigen werk en haal de link met vermelding eronder niet weg.",
      "Zet de spellen niet op sites met illegale, erotische, haatdragende of gokinhoud.",
      "We kunnen een ingesloten spel stoppen als het deze regels overtreedt, en we kunnen spellen na verloop van tijd aanpassen of weghalen.",
    ],
    paramsH3: "Opties",
    paramsIntro: "Het venster schrijft deze voor je. Ze komen in het iframe-adres na het ?.",
    cols: ["Optie", "Waarden", "Wat het doet"],
    params: {
      lang: "Taal van het spel. Standaard en.",
      theme: "Licht of donker frame. auto volgt de apparaatinstelling van de speler.",
      accent: "Vervangt het GameLake-limoengroen op knoppen en accenten. De tekst erop blijft goed leesbaar.",
      bg: "Achtergrond rond het spel. transparent laat je pagina doorschijnen.",
      radius: "Afronding van de hoeken van het frame in pixels. Standaard 12.",
      mode: "Alleen voor dagelijkse spellen: opent direct de puzzel van vandaag.",
    },
    gamesH3: "Alle spellen die je kunt insluiten",
  },
  contribute: {
    h2: "Een spel insturen",
    intro: "Heb je een browserspel gemaakt waar je trots op bent? We bekijken het graag. Past het bij ons, dan publiceren we het in acht talen op GameLake, met jouw naam erbij.",
    acceptH3: "Wat we accepteren",
    accept: [
      "HTML5-spellen die in de browser draaien, zonder plug-in of download.",
      "Speelbaar met touch en met een muis, op telefoon en computer.",
      "Werkt na het laden zonder dat je constant verbinding nodig hebt.",
      "Geen externe advertenties, trackers, analyse of aankopen in het spel.",
      "Geschikt voor het hele gezin: geen geweld, gokken of erotische inhoud.",
      "Eigen werk, of materiaal waarvoor je de rechten hebt (vermeld de licenties).",
    ],
    getH3: "Wat je krijgt",
    get: [
      "Vermelding en een link: je naam (of studio) en een link naar je site op de pagina van het spel en in onze credits.",
      "Spelers: je spel bij GameLake-spelers in acht talen, op telefoon en desktop.",
      "We betalen niet voor spellen en we rekenen jou niets aan.",
    ],
    licenceH3: "De licentie, in gewone woorden",
    licence: [
      "Je houdt het auteursrecht. Je kunt je spel overal anders blijven verkopen of publiceren.",
      "Je geeft GameLake een gratis, niet-exclusieve licentie voor de hele wereld om het spel te hosten, aan te passen aan de site (besturing, opmaak, Hops, opslaan), te vertalen en te tonen met GameLake-huisstijl, ook in ingesloten versies op andere sites.",
      "Je bevestigt dat je het spel zelf hebt gemaakt of de rechten hebt op alles wat erin zit, en dat het geen rechten van anderen schendt.",
    ],
    reviewH3: "Zo werkt de beoordeling",
    review: [
      "We spelen elke inzending. Past het bij ons, dan antwoorden we binnen ongeveer twee weken per e-mail om de details te bespreken. Hoor je niets van ons, dan past het deze keer niet.",
      "We draaien je code niet zoals die is. Geaccepteerde spellen beoordelen we en bouwen we zelf om naar ons eigen spelframe. Externe code draait nooit op gamelake.com zonder die controle: dat houdt spelers veilig, en het is een vaste regel.",
    ],
  },
  form: {
    h2: "Stuur je spel in",
    intro: "Stuur een link naar een speelbare versie. We gebruiken je e-mailadres alleen om over dit spel te antwoorden.",
    name: "Je naam of studio",
    email: "E-mail",
    title: "Titel van het spel",
    description: "Korte beschrijving",
    descriptionHint: "Wat is het, hoe speel je het en wat maakt het leuk? Maximaal 600 tekens.",
    playUrl: "Link naar een speelbare versie",
    playUrlHint: "Een https-link, bijvoorbeeld itch.io, GitHub Pages of je eigen site.",
    sourceUrl: "Link naar de broncode",
    optional: "optioneel",
    category: "Categorie",
    languages: "Talen die het spel ondersteunt",
    rights: "Ik heb dit spel zelf gemaakt of heb de rechten op alles wat erin zit, en ik ga akkoord met de licentie hierboven.",
    consent: "GameLake mag me mailen over deze inzending.",
    submit: "Spel versturen",
    sending: "Versturen…",
    successTitle: "Bedankt, we hebben het!",
    successBody: "We spelen het binnenkort. Past het bij ons, dan schrijven we je binnen ongeveer twee weken.",
    another: "Nog een spel insturen",
    errors: {
      check: (f) => `Controleer dit veld: ${f}.`,
      https: "Links moeten beginnen met https://",
      slowDown: "Dat zijn veel inzendingen. Probeer het over een uur opnieuw.",
      offline: "Versturen is niet gelukt. Controleer je verbinding en probeer het opnieuw, of schrijf naar hello@gamelake.com.",
    },
  },
};

const sv: DevelopersStrings = {
  metaTitle: "För utvecklare: bädda in gratisspel | GameLake",
  metaDescription: "Bädda in valfritt GameLake-spel på din sajt gratis med en kodrad, eller skicka in ditt HTML5-spel så publicerar vi det på GameLake med namn och länk.",
  h1: "För utvecklare",
  lead: "Ha våra spel på din sajt, helt gratis, eller skicka in ett spel du har gjort. Båda delarna tar bara ett par minuter.",
  jumpEmbed: "Bädda in våra spel",
  jumpContribute: "Bidra med ett spel",
  embed: {
    h2: "Bädda in våra spel",
    body: [
      "Alla spel som GameLake har gjort kan du bädda in på din webbplats, blogg eller skolsida, gratis. Välj ett spel nedan, bestäm storlek, tema och accentfärg och kopiera koden. Det är en vanlig iframe, så den fungerar med WordPress, Wix, Squarespace, Ghost, Notion-sajter och vanlig HTML.",
      "Spelet körs på våra servrar och uppdateras av sig självt. Det går att spela på mobil och dator, sparar framsteg i spelarens webbläsare och visar ett litet GameLake-fält med en länk till hela spelet.",
    ],
    rulesH3: "Reglerna",
    rules: [
      "Låt ramen och GameLake-fältet vara som de är: beskär, täck över, lägg inget ovanpå och dölj dem inte.",
      "Presentera inte spelet som ditt eget och ta inte bort länken med erkännande under det.",
      "Lägg inte spelen på sajter med olagligt, vuxet, hatfullt eller spelrelaterat innehåll.",
      "Vi kan stoppa en inbäddning som bryter mot reglerna, och vi kan ändra eller ta bort spel med tiden.",
    ],
    paramsH3: "Alternativ",
    paramsIntro: "Dialogrutan skriver dem åt dig. De läggs i iframens adress efter ?.",
    cols: ["Alternativ", "Värden", "Det här gör det"],
    params: {
      lang: "Spelets språk. Standard är en.",
      theme: "Ljus eller mörk ram. auto följer spelarens enhetsinställning.",
      accent: "Ersätter GameLake-limegrönt på knappar och markeringar. Texten på färgen förblir läsbar.",
      bg: "Bakgrunden runt spelet. transparent låter din sida synas igenom.",
      radius: "Ramens hörnradie i pixlar. Standard är 12.",
      mode: "Bara för dagliga spel: öppnas direkt på dagens pussel.",
    },
    gamesH3: "Alla spel som går att bädda in",
  },
  contribute: {
    h2: "Bidra med ett spel",
    intro: "Har du gjort ett webbläsarspel som du är stolt över? Vi vill gärna se det. Om det passar publicerar vi det på GameLake på åtta språk, med ditt namn på.",
    acceptH3: "Det här tar vi emot",
    accept: [
      "HTML5-spel som körs i webbläsaren, utan plugin eller nedladdning.",
      "Går att spela med både touch och mus, på mobil och dator.",
      "Fungerar när det väl har laddats, utan att kräva konstant uppkoppling.",
      "Inga externa annonser, spårare, analysverktyg eller köp i appen.",
      "Familjevänligt: inget våld, spelande om pengar eller vuxet innehåll.",
      "Eget verk, eller material du har rätt att använda (ange gärna licenser).",
    ],
    getH3: "Det här får du",
    get: [
      "Erkännande och en länk: ditt namn (eller din studio) och en länk till din sajt på spelets sida och i våra tack.",
      "Spelare: ditt spel framför GameLakes spelare på åtta språk, på mobil och dator.",
      "Vi betalar inte för spel och vi tar inte betalt av dig.",
    ],
    licenceH3: "Licensen, på vanlig svenska",
    licence: [
      "Du behåller upphovsrätten. Du kan fortsätta sälja eller publicera ditt spel var du vill.",
      "Du ger GameLake en kostnadsfri, icke-exklusiv licens som gäller över hela världen för att vara värd för spelet, anpassa det till sajten (kontroller, layout, Hops, sparning), översätta det och visa det med GameLakes varumärke, även i inbäddningar på andra sajter.",
      "Du intygar att du har gjort spelet eller har rättigheterna till allt i det, och att det inte kränker någon annans rättigheter.",
    ],
    reviewH3: "Så går granskningen till",
    review: [
      "Vi spelar alla bidrag. Om det passar svarar vi via e-post inom cirka två veckor för att prata om detaljerna. Hör du inget från oss passade det inte den här gången.",
      "Vi kör inte din kod som den är. Godkända spel granskas och byggs om av oss till vår egen spelram. Kod utifrån körs aldrig på gamelake.com utan den granskningen: det skyddar spelarna, och det är en fast regel.",
    ],
  },
  form: {
    h2: "Skicka in ditt spel",
    intro: "Skicka en länk till en spelbar version. Vi använder bara din e-post för att svara om det här spelet.",
    name: "Ditt namn eller din studio",
    email: "E-post",
    title: "Spelets titel",
    description: "Kort beskrivning",
    descriptionHint: "Vad är det, hur spelar man och vad gör det roligt? Max 600 tecken.",
    playUrl: "Länk till en spelbar version",
    playUrlHint: "En https-länk, till exempel itch.io, GitHub Pages eller din egen sajt.",
    sourceUrl: "Länk till källkoden",
    optional: "valfritt",
    category: "Kategori",
    languages: "Språk som spelet har stöd för",
    rights: "Jag har gjort det här spelet eller har rättigheterna till allt i det, och jag godkänner licensen ovan.",
    consent: "GameLake får mejla mig om det här bidraget.",
    submit: "Skicka spel",
    sending: "Skickar…",
    successTitle: "Tack, vi har fått det!",
    successBody: "Vi spelar det snart. Om det passar hör vi av oss inom cirka två veckor.",
    another: "Skicka in ett till",
    errors: {
      check: (f) => `Kontrollera det här fältet: ${f}.`,
      https: "Länkar måste börja med https://",
      slowDown: "Det var många bidrag. Försök igen om en timme.",
      offline: "Det gick inte att skicka. Kontrollera din uppkoppling och försök igen, eller skriv till hello@gamelake.com.",
    },
  },
};

export const developersStrings: Record<Locale, DevelopersStrings> = { en, es, pt, tr, fr, de, pl, it, nl, sv, ja };

/** "Made by <name>" on contributed games' pages, and the heading of the About page's game credits. */
export const creditStrings: Record<Locale, { madeBy: string; gameCredits: string }> = {
  en: { madeBy: "Made by", gameCredits: "Game credits" },
  es: { madeBy: "Creado por", gameCredits: "Créditos de los juegos" },
  pt: { madeBy: "Criado por", gameCredits: "Créditos dos jogos" },
  tr: { madeBy: "Yapımcı:", gameCredits: "Oyunların yapımcıları" },
  fr: { madeBy: "Créé par", gameCredits: "Crédits des jeux" },
  de: { madeBy: "Gemacht von", gameCredits: "Credits der Spiele" },
  it: { madeBy: "Creato da", gameCredits: "Crediti del gioco" },
  pl: { madeBy: "Autor", gameCredits: "Twórcy gry" },
  nl: { madeBy: "Gemaakt door", gameCredits: "Spelcredits" },
  sv: { madeBy: "Skapat av", gameCredits: "Medverkande" },
  ja: { madeBy: "制作", gameCredits: "ゲームクレジット" },
};
