import { games, type Game } from "@/lib/games";
import { type Category } from "@/lib/gameCovers";
import { coupleIds } from "./coupleGames";
import { localePath, locales, type Locale } from "./i18n";
import { listFormat } from "./guideStrings";
import { isTableGame } from "@/games/shared/tableProtocol";

/** Category pages, in the order the site lists them. */
/** io games became a category of their own on 23 Nov 2026 (Shoaib approved it at five io games). Its page is the io games page
 *  (src/lib/ioGames.ts, IoGamesView): same address in every language, so the hub "became" the category and nothing moved. */
/** Idle games became one too on 27 Nov 2026, at four idle games (its page is the idle games page, src/lib/idleGames.ts). */
export const CATEGORIES: Category[] = ["board", "cards", "puzzle", "word", "arcade", "io", "idle"];
/** Categories drawn by CategoryView (io and idle have their own pages, the former hubs). */
export const VIEW_CATEGORIES: Category[] = CATEGORIES.filter((c) => c !== "io" && c !== "idle");
/** Every category games can be in, for lists grouped by category (the couples games have the couples hub, not a category page). */
export const LISTED_CATEGORIES: Category[] = [...CATEGORIES, "couples"];

/** URL segment of each category page, per language (the term people search for). */
export const categorySlug: Record<Category, Record<Locale, string>> = {
  board: { en: "board-games", es: "juegos-de-mesa", pt: "jogos-de-tabuleiro", tr: "masa-oyunlari", fr: "jeux-de-societe", de: "brettspiele", it: "giochi-da-tavolo", pl: "gry-planszowe", nl: "bordspellen", sv: "bradspel", ja: "board-game", ko: "board-games" },
  cards: { en: "card-games", es: "juegos-de-cartas", pt: "jogos-de-cartas", tr: "kart-oyunlari", fr: "jeux-de-cartes", de: "kartenspiele", it: "giochi-di-carte", pl: "gry-karciane", nl: "kaartspellen", sv: "kortspel", ja: "trump", ko: "card-games" },
  puzzle: { en: "puzzle-games", es: "juegos-de-logica", pt: "jogos-de-quebra-cabeca", tr: "zeka-oyunlari", fr: "jeux-de-reflexion", de: "denkspiele", it: "giochi-di-logica", pl: "gry-logiczne", nl: "puzzelspellen", sv: "pusselspel", ja: "puzzle", ko: "puzzle-games" },
  word: { en: "word-games", es: "juegos-de-palabras", pt: "jogos-de-palavras", tr: "kelime-oyunlari", fr: "jeux-de-mots", de: "wortspiele", it: "giochi-di-parole", pl: "gry-slowne", nl: "woordspellen", sv: "ordspel", ja: "kotoba-asobi", ko: "word-games" },
  arcade: { en: "arcade-games", es: "juegos-arcade", pt: "jogos-de-arcade", tr: "arcade-oyunlari", fr: "jeux-d-arcade", de: "arcade-spiele", it: "giochi-arcade", pl: "gry-zrecznosciowe", nl: "arcadespellen", sv: "arkadspel", ja: "arcade", ko: "arcade-games" },
  io: { en: "io-games", es: "juegos-io", pt: "jogos-io", tr: "io-oyunlari", fr: "jeux-io", de: "io-spiele", it: "giochi-io", pl: "gry-io", nl: "io-games", sv: "io-spel", ja: "io-game", ko: "io-games" },
  // Ahrefs 27 Nov 2026: SE, FR, PL, ES search the English "idle games" far more than their own words (se idle spel 0–10,
  // fr jeux idle 80 vs idle game 1.7K), so SE and FR take it in the address; BR jogos idle 350, PL gry idle 100, ES juegos idle 100
  // keep their own. tr/it/nl/ko pages are for players only (noindex: under 900).
  idle: { en: "idle-games", es: "juegos-idle", pt: "jogos-idle", tr: "idle-oyunlar", fr: "idle-games", de: "idle-games", it: "giochi-idle", pl: "gry-idle", nl: "idle-games", sv: "idle-games", ja: "houchi-game", ko: "idle-games" },
  // not a category page: its link is the couples hub (src/lib/couples.ts couplesSegment)
  couples: { en: "couples-games", es: "juegos-para-parejas", pt: "jogos-para-casais", tr: "ciftler-icin-oyunlar", fr: "jeux-pour-couples", de: "spiele-fuer-paare", it: "giochi-per-coppie", pl: "gry-dla-par", nl: "spelletjes-voor-koppels", sv: "spel-for-par", ja: "couple-games", ko: "couples-games" },
};

/** The category as people say it: "board games", "juegos de mesa", "Brettspiele". */
export const categoryPhrase: Record<Category, Record<Locale, string>> = {
  board: { en: "board games", es: "juegos de mesa", pt: "jogos de tabuleiro", tr: "masa oyunları", fr: "jeux de société", de: "Brettspiele", it: "giochi da tavolo", pl: "gry planszowe", nl: "bordspellen", sv: "brädspel", ja: "ボードゲーム", ko: "보드게임" },
  cards: { en: "card games", es: "juegos de cartas", pt: "jogos de cartas", tr: "kart oyunları", fr: "jeux de cartes", de: "Kartenspiele", it: "giochi di carte", pl: "gry karciane", nl: "kaartspellen", sv: "kortspel", ja: "トランプゲーム", ko: "카드게임" },
  puzzle: { en: "puzzle games", es: "juegos de lógica", pt: "jogos de quebra-cabeça", tr: "zeka oyunları", fr: "jeux de réflexion", de: "Denkspiele", it: "giochi di logica", pl: "gry logiczne", nl: "puzzelspellen", sv: "pusselspel", ja: "パズルゲーム", ko: "퍼즐 게임" },
  word: { en: "word games", es: "juegos de palabras", pt: "jogos de palavras", tr: "kelime oyunları", fr: "jeux de mots", de: "Wortspiele", it: "giochi di parole", pl: "gry słowne", nl: "woordspellen", sv: "ordspel", ja: "言葉遊びゲーム", ko: "단어 게임" },
  arcade: { en: "arcade games", es: "juegos arcade", pt: "jogos de arcade", tr: "arcade oyunları", fr: "jeux d'arcade", de: "Arcade-Spiele", it: "giochi arcade", pl: "gry zręcznościowe", nl: "arcadespellen", sv: "arkadspel", ja: "アーケードゲーム", ko: "아케이드 게임" },
  io: { en: "io games", es: "juegos io", pt: "jogos io", tr: "io oyunları", fr: "jeux io", de: "io-Spiele", it: "giochi io", pl: "gry io", nl: "io games", sv: "io-spel", ja: "ioゲーム", ko: "io 게임" },
  idle: { en: "idle games", es: "juegos idle", pt: "jogos idle", tr: "idle oyunlar", fr: "jeux idle", de: "Idle Games", it: "giochi idle", pl: "gry idle", nl: "idle games", sv: "idle games", ja: "放置ゲーム", ko: "방치형 게임" },
  couples: { en: "couples games", es: "juegos para parejas", pt: "jogos para casais", tr: "çiftler için oyunlar", fr: "jeux pour couples", de: "Spiele für Paare", it: "giochi per coppie", pl: "gry dla par", nl: "spelletjes voor koppels", sv: "spel för par", ja: "カップル向けゲーム", ko: "커플 게임" },
};

export const categoryPath = (locale: Locale, cat: Category) => localePath(locale, `${categorySlug[cat][locale]}/`);
export const categoryAlternates = (cat: Category) =>
  Object.fromEntries(locales.map((l) => [l, categoryPath(l, cat)])) as Record<Locale, string>;
export const categoryFromSlug = (locale: Locale, slug: string): Category | undefined =>
  CATEGORIES.find((c) => categorySlug[c][locale] === slug);

/** Seasonal games (Christmas Quiz): left off category pages; they live on their occasion's hub page. */
export const SEASONAL_GAMES: ReadonlySet<string> = new Set(["xmasquiz"]);
export const gamesIn = (cat: Category): Game[] => games.filter((g) => g.category === cat);
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const titleCase = (s: string) => s.replace(/\b\w/g, (c) => c.toUpperCase());
/** Italian and Polish titles capitalise only the first word ("Giochi di logica", not "Giochi Di Logica"). */
const sentenceCase = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

type Words = {
  h1: (p: string) => string;
  title: (p: string) => string;
  description: (n: number, p: string, top: string) => string;
  intro: (n: number, p: string, list: string) => string;
  online: (list: string) => string;
  daily: (list: string) => string;
  breadcrumb: string;
  allGames: string;
  guidesH2: string;
  moreH2: string;
  faqH2: string;
  faq: {
    which: (p: string) => [string, (list: string) => string];
    phone: (p: string) => [string, string];
    friends: (p: string) => [string, (list: string) => string];
    account: [string, string];
  };
  count: (n: number) => string;
  /** The hero (16 Nov 2026, like the parkour page): badge, the most played list's label, its Play button and the genre badge. */
  mostPlayed: string;
  play: (name: string) => string;
  topBadge: string;
};

export const categoryWords: Record<Locale, Words> = {
  en: {
    h1: (p) => `Free ${titleCase(p)} Online`,
    title: (p) => `Free ${titleCase(p)} Online, No Download`,
    description: (n, p, top) => `Play ${n} free ${p} on GameLake: ${top}. No download, no sign-up, on phone and computer.`,
    intro: (n, p, list) => `GameLake has ${n} free ${p} you can play right now: ${list}. They run in your browser on a phone, tablet or computer, with no download and no sign-up.`,
    online: (list) => ` ${list} can also be played online with a friend.`,
    daily: (list) => ` ${list} have a new Daily puzzle every day.`,
    breadcrumb: "Breadcrumb",
    allGames: "All games",
    guidesH2: "Guides",
    moreH2: "More categories",
    faqH2: "Frequently asked questions",
    faq: {
      which: (p) => [`What free ${p} can I play on GameLake?`, (list) => `${list}. New games are added every week.`],
      phone: (p) => [`Can I play ${p} on my phone?`, "Yes. Every game on GameLake is made for touch screens and also works with a mouse and keyboard. It plays in your browser, so there's no app to install."],
      friends: (p) => [`Can I play ${p} with friends online?`, (list) => `Yes: ${list} have online tables. Choose Online, send the link or the 6-letter code, and your friend joins straight away.`],
      account: ["Do I need an account?", "No. You can play every game as a guest; an account only keeps your scores and progress safe across devices."],
    },
    count: (n) => `${n} games`,
    mostPlayed: "Most played this week",
    play: (n) => `Play ${n}`,
    topBadge: "MOST PLAYED",
  },
  es: {
    h1: (p) => `${cap(p)} gratis online`,
    title: (p) => `${cap(p)} gratis online sin descargar`,
    description: (n, p, top) => `Juega gratis a ${n} ${p} en GameLake: ${top}. Sin descargas ni registro, en móvil y ordenador.`,
    intro: (n, p, list) => `GameLake tiene ${n} ${p} gratis para jugar ahora mismo: ${list}. Funcionan en el navegador del móvil, la tableta o el ordenador, sin descargas y sin registro.`,
    online: (list) => ` ${list} también se pueden jugar online con un amigo.`,
    daily: (list) => ` ${list} tienen un reto diario nuevo cada día.`,
    breadcrumb: "Ruta de navegación",
    allGames: "Todos los juegos",
    guidesH2: "Guías",
    moreH2: "Más categorías",
    faqH2: "Preguntas frecuentes",
    faq: {
      which: (p) => [`¿Qué ${p} gratis hay en GameLake?`, (list) => `${list}. Cada semana añadimos juegos nuevos.`],
      phone: (p) => [`¿Puedo jugar a ${p} en el móvil?`, "Sí. Todos los juegos de GameLake están hechos para pantallas táctiles y también funcionan con ratón y teclado. Se juegan en el navegador, sin instalar ninguna app."],
      friends: (p) => [`¿Puedo jugar a ${p} online con amigos?`, (list) => `Sí: ${list} tienen mesas online. Elige En línea, envía el enlace o el código de 6 letras y tu amigo entra al momento.`],
      account: ["¿Necesito una cuenta?", "No. Puedes jugar a todo como invitado; la cuenta solo sirve para guardar tus puntuaciones y tu progreso en todos tus dispositivos."],
    },
    count: (n) => `${n} juegos`,
    mostPlayed: "Los más jugados esta semana",
    play: (n) => `Jugar a ${n}`,
    topBadge: "MÁS JUGADO",
  },
  pt: {
    h1: (p) => `${cap(p)} grátis online`,
    title: (p) => `${cap(p)} grátis online sem download`,
    description: (n, p, top) => `Jogue ${n} ${p} grátis no GameLake: ${top}. Sem download nem cadastro, no celular e no computador.`,
    intro: (n, p, list) => `O GameLake tem ${n} ${p} grátis para jogar agora: ${list}. Eles rodam no navegador do celular, tablet ou computador, sem download e sem cadastro.`,
    online: (list) => ` ${list} também podem ser jogados online com um amigo.`,
    daily: (list) => ` ${list} têm um desafio diário novo todo dia.`,
    breadcrumb: "Navegação",
    allGames: "Todos os jogos",
    guidesH2: "Guias",
    moreH2: "Mais categorias",
    faqH2: "Perguntas frequentes",
    faq: {
      which: (p) => [`Quais ${p} grátis tem no GameLake?`, (list) => `${list}. Jogos novos chegam toda semana.`],
      phone: (p) => [`Dá para jogar ${p} no celular?`, "Sim. Todos os jogos do GameLake são feitos para telas de toque e também funcionam com mouse e teclado. Você joga no navegador, sem instalar app."],
      friends: (p) => [`Dá para jogar ${p} online com amigos?`, (list) => `Sim: ${list} têm mesas online. Escolha Online, envie o link ou o código de 6 letras e seu amigo entra na hora.`],
      account: ["Preciso de uma conta?", "Não. Você pode jogar tudo como convidado; a conta só serve para guardar suas pontuações e seu progresso em todos os aparelhos."],
    },
    count: (n) => `${n} jogos`,
    mostPlayed: "Os mais jogados da semana",
    play: (n) => `Jogar ${n}`,
    topBadge: "MAIS JOGADO",
  },
  tr: {
    h1: (p) => `Ücretsiz ${p}`,
    title: (p) => `${cap(p)}: ücretsiz online oyna, indirmeden`,
    description: (n, p, top) => `GameLake'te ${n} ücretsiz ${p.replace(/ları$|leri$/, "u")} oyna: ${top}. İndirme ve üyelik yok, telefonda ve bilgisayarda.`,
    intro: (n, p, list) => `GameLake'te hemen oynayabileceğin ${n} ücretsiz ${p} var: ${list}. Hepsi telefon, tablet ya da bilgisayarda tarayıcıda çalışır; indirme ve üyelik gerekmez.`,
    online: (list) => ` ${list} bir arkadaşınla çevrim içi de oynanabilir.`,
    daily: (list) => ` ${list} her gün yeni bir Günün bulmacasıyla gelir.`,
    breadcrumb: "Sayfa yolu",
    allGames: "Tüm oyunlar",
    guidesH2: "Rehberler",
    moreH2: "Diğer kategoriler",
    faqH2: "Sık sorulan sorular",
    faq: {
      which: (p) => [`GameLake'te hangi ücretsiz ${p} var?`, (list) => `${list}. Her hafta yeni oyunlar ekleniyor.`],
      phone: (p) => [`${cap(p)} telefonda oynanır mı?`, "Evet. GameLake'teki tüm oyunlar dokunmatik ekran için yapıldı, fare ve klavyeyle de çalışır. Tarayıcıda oynanır, uygulama kurmana gerek yok."],
      friends: (p) => [`${cap(p)} arkadaşlarla çevrim içi oynanır mı?`, (list) => `Evet: ${list} çevrim içi masalara sahip. Çevrim içi'yi seç, bağlantıyı ya da 6 harfli kodu gönder, arkadaşın hemen katılsın.`],
      account: ["Hesap açmam gerekiyor mu?", "Hayır. Tüm oyunları misafir olarak oynayabilirsin; hesap sadece puanlarını ve ilerlemeni cihazlar arasında korur."],
    },
    count: (n) => `${n} oyun`,
    mostPlayed: "Bu hafta en çok oynananlar",
    play: (n) => `${n} oyna`,
    topBadge: "EN ÇOK OYNANAN",
  },
  fr: {
    h1: (p) => `${cap(p)} gratuits en ligne`,
    title: (p) => `${cap(p)} gratuits en ligne`,
    description: (n, p, top) => `Jouez à ${n} ${p} gratuits sur GameLake : ${top}. Sans téléchargement ni inscription, sur mobile et ordinateur.`,
    intro: (n, p, list) => `GameLake propose ${n} ${p} gratuits à lancer tout de suite : ${list}. Ils tournent dans le navigateur du mobile, de la tablette ou de l'ordinateur, sans téléchargement ni inscription.`,
    online: (list) => ` ${list} se jouent aussi en ligne avec un ami.`,
    daily: (list) => ` ${list} proposent un nouveau défi du jour chaque jour.`,
    breadcrumb: "Fil d'Ariane",
    allGames: "Tous les jeux",
    guidesH2: "Guides",
    moreH2: "Autres catégories",
    faqH2: "Questions fréquentes",
    faq: {
      which: (p) => [`Quels ${p} gratuits trouve-t-on sur GameLake ?`, (list) => `${list}. De nouveaux jeux arrivent chaque semaine.`],
      phone: (p) => [`Peut-on jouer aux ${p} sur mobile ?`, "Oui. Tous les jeux de GameLake sont faits pour les écrans tactiles et fonctionnent aussi à la souris et au clavier. On joue dans le navigateur, sans appli à installer."],
      friends: (p) => [`Peut-on jouer aux ${p} en ligne avec des amis ?`, (list) => `Oui : ${list} ont des tables en ligne. Choisissez En ligne, envoyez le lien ou le code à 6 lettres, et votre ami vous rejoint aussitôt.`],
      account: ["Faut-il un compte ?", "Non. Tous les jeux se jouent en invité ; un compte sert seulement à garder vos scores et votre progression sur tous vos appareils."],
    },
    count: (n) => `${n} jeux`,
    mostPlayed: "Les plus joués cette semaine",
    play: (n) => `Jouer à ${n}`,
    topBadge: "LE PLUS JOUÉ",
  },
  de: {
    h1: (p) => `${p} kostenlos online spielen`,
    title: (p) => `${p} kostenlos online spielen`,
    description: (n, p, top) => `${n} ${p} kostenlos auf GameLake: ${top}. Ohne Download und ohne Anmeldung, auf Handy und Computer.`,
    intro: (n, p, list) => `Auf GameLake gibt es ${n} kostenlose ${p}, die du sofort spielen kannst: ${list}. Sie laufen im Browser auf Handy, Tablet oder Computer, ohne Download und ohne Anmeldung.`,
    online: (list) => ` ${list} kannst du auch online mit Freunden spielen.`,
    daily: (list) => ` ${list} haben jeden Tag ein neues Tagesrätsel.`,
    breadcrumb: "Brotkrümelnavigation",
    allGames: "Alle Spiele",
    guidesH2: "Ratgeber",
    moreH2: "Weitere Kategorien",
    faqH2: "Häufige Fragen",
    faq: {
      which: (p) => [`Welche kostenlosen ${p} gibt es auf GameLake?`, (list) => `${list}. Jede Woche kommen neue Spiele dazu.`],
      phone: (p) => [`Kann ich ${p} auf dem Handy spielen?`, "Ja. Alle Spiele auf GameLake sind für Touchscreens gemacht und funktionieren auch mit Maus und Tastatur. Du spielst im Browser, ohne App."],
      friends: (p) => [`Kann ich ${p} online mit Freunden spielen?`, (list) => `Ja: ${list} haben Online-Tische. Wähl Online, schick den Link oder den 6-stelligen Code, und dein Freund ist sofort dabei.`],
      account: ["Brauche ich ein Konto?", "Nein. Du kannst alles als Gast spielen; ein Konto sichert nur deine Punkte und deinen Fortschritt auf allen Geräten."],
    },
    count: (n) => `${n} Spiele`,
    mostPlayed: "Diese Woche am meisten gespielt",
    play: (n) => `${n} spielen`,
    topBadge: "MEISTGESPIELT",
  },
  it: {
    h1: (p) => `${sentenceCase(p)} gratis online`,
    title: (p) => `${sentenceCase(p)} gratis online, senza download`,
    description: (n, p, top) => `Gioca a ${n} ${p} gratis su GameLake: ${top}. Senza download né registrazione, da telefono e da computer.`,
    intro: (n, p, list) => `GameLake ha ${n} ${p} gratis a cui puoi giocare subito: ${list}. Si giocano nel browser, da telefono, tablet o computer, senza download né registrazione.`,
    online: (list) => ` Puoi giocare online con un amico anche a ${list}.`,
    daily: (list) => ` ${list}: ogni giorno c’è un nuovo enigma del giorno.`,
    breadcrumb: "Breadcrumb",
    allGames: "Tutti i giochi",
    guidesH2: "Guide",
    moreH2: "Altre categorie",
    faqH2: "Domande frequenti",
    faq: {
      which: (p) => [`A quali ${p} gratis posso giocare su GameLake?`, (list) => `${list}. Ogni settimana aggiungiamo nuovi giochi.`],
      phone: (p) => [`Posso giocare a ${p} dal telefono?`, "Sì. Ogni gioco di GameLake è pensato per gli schermi touch e funziona anche con mouse e tastiera. Si gioca nel browser, quindi non devi installare nessuna app."],
      friends: (p) => [`Posso giocare a ${p} online con gli amici?`, (list) => `Sì: ${list} hanno i tavoli online. Scegli Online, manda il link o il codice di 6 lettere e il tuo amico entra subito.`],
      account: ["Serve un account?", "No. Puoi giocare a tutti i giochi come ospite; l’account serve solo a tenere al sicuro punteggi e progressi su tutti i tuoi dispositivi."],
    },
    count: (n) => `${n} giochi`,
    mostPlayed: "I più giocati della settimana",
    play: (n) => `Gioca a ${n}`,
    topBadge: "PIÙ GIOCATO",
  },
  pl: {
    h1: (p) => `${sentenceCase(p)} online za darmo`,
    title: (p) => `${sentenceCase(p)} online za darmo, bez pobierania`,
    description: (n, p, top) => `Graj za darmo w ${p} na GameLake (liczba gier: ${n}), m.in. ${top}. Bez pobierania i rejestracji, na telefonie i komputerze.`,
    intro: (n, p, list) => `Na GameLake zagrasz w ${p} za darmo od ręki (gier: ${n}): ${list}. Działają w przeglądarce na telefonie, tablecie i komputerze, bez pobierania i rejestracji.`,
    online: (list) => ` Ze znajomym online: ${list}.`,
    daily: (list) => ` Codziennie nowa łamigłówka dnia: ${list}.`,
    breadcrumb: "Ścieżka nawigacji",
    allGames: "Wszystkie gry",
    guidesH2: "Poradniki",
    moreH2: "Więcej kategorii",
    faqH2: "Najczęstsze pytania",
    faq: {
      which: (p) => [`Jakie darmowe ${p} są na GameLake?`, (list) => `${list}. Co tydzień dodajemy nowe gry.`],
      phone: (p) => [`Czy mogę grać w ${p} na telefonie?`, "Tak. Każda gra na GameLake jest dostosowana do ekranów dotykowych, a działa też z myszką i klawiaturą. Grasz w przeglądarce, więc nie musisz niczego instalować."],
      friends: (p) => [`Czy mogę grać w ${p} online ze znajomymi?`, (list) => `Tak: ${list} mają tryb online. Wybierz Online, wyślij link albo 6-literowy kod, a znajomy od razu dołączy.`],
      account: ["Czy potrzebuję konta?", "Nie. W każdą grę zagrasz jako gość; konto tylko chroni twoje wyniki i postępy na różnych urządzeniach."],
    },
    count: (n) => `Gry: ${n}`,
    mostPlayed: "Najczęściej grane w tym tygodniu",
    play: (n) => `Zagraj: ${n}`,
    topBadge: "NAJCZĘŚCIEJ GRANE",
  },
  nl: {
    h1: (p) => `Gratis ${p} online spelen`,
    title: (p) => `Gratis ${p} online, zonder download`,
    description: (n, p, top) => `Speel ${n} gratis ${p} op GameLake: ${top}. Geen download, geen account, op telefoon en computer.`,
    intro: (n, p, list) => `GameLake heeft ${n} gratis ${p} die je nu meteen kunt spelen: ${list}. Ze draaien in je browser op telefoon, tablet of computer, zonder download en zonder aanmelding.`,
    online: (list) => ` ${list} kun je ook online met een vriend spelen.`,
    daily: (list) => ` Bij ${list} vind je elke dag een nieuwe Dagelijkse puzzel.`,
    breadcrumb: "Kruimelpad",
    allGames: "Alle spellen",
    guidesH2: "Uitleg",
    moreH2: "Meer categorieën",
    faqH2: "Veelgestelde vragen",
    faq: {
      which: (p) => [`Welke gratis ${p} kan ik spelen op GameLake?`, (list) => `${list}. Elke week komen er nieuwe spellen bij.`],
      phone: (p) => [`Kan ik ${p} op mijn telefoon spelen?`, "Ja. Elk spel op GameLake is gemaakt voor touchscreens en werkt ook met muis en toetsenbord. Je speelt in je browser, dus je hoeft geen app te installeren."],
      friends: (p) => [`Kan ik ${p} online met vrienden spelen?`, (list) => `Ja: ${list} hebben online tafels. Kies Online spelen, stuur de link of de code van 6 letters, en je vriend doet meteen mee.`],
      account: ["Heb ik een account nodig?", "Nee. Je kunt elk spel als gast spelen; met een account blijven je scores en voortgang bewaard op al je apparaten."],
    },
    count: (n) => `${n} ${n === 1 ? "spel" : "spellen"}`,
    mostPlayed: "Meest gespeeld deze week",
    play: (n) => `Speel ${n}`,
    topBadge: "MEEST GESPEELD",
  },
  sv: {
    h1: (p) => `Gratis ${p} online`,
    title: (p) => `Gratis ${p} online, utan nedladdning`,
    description: (n, p, top) => `Spela ${n} gratis ${p} på GameLake: ${top}. Ingen nedladdning, ingen registrering, på mobil och dator.`,
    intro: (n, p, list) => `GameLake har ${n} gratis ${p} som du kan spela direkt: ${list}. De körs i webbläsaren på mobil, surfplatta eller dator, utan nedladdning och utan registrering.`,
    online: (list) => ` ${list} kan också spelas online med en vän.`,
    daily: (list) => ` ${list} har ett nytt Dagens pussel varje dag.`,
    breadcrumb: "Brödsmulor",
    allGames: "Alla spel",
    guidesH2: "Guider",
    moreH2: "Fler kategorier",
    faqH2: "Vanliga frågor",
    faq: {
      which: (p) => [`Vilka gratis ${p} kan jag spela på GameLake?`, (list) => `${list}. Nya spel tillkommer varje vecka.`],
      phone: (p) => [`Kan jag spela ${p} på mobilen?`, "Ja. Alla spel på GameLake är gjorda för pekskärmar och fungerar även med mus och tangentbord. Du spelar i webbläsaren, så du behöver inte installera någon app."],
      friends: (p) => [`Kan jag spela ${p} med vänner online?`, (list) => `Ja: ${list} har onlinebord. Välj Spela online, skicka länken eller koden med 6 tecken, så går din vän med direkt.`],
      account: ["Behöver jag ett konto?", "Nej. Du kan spela alla spel som gäst. Ett konto sparar bara dina poäng och dina framsteg på alla enheter."],
    },
    count: (n) => `${n} spel`,
    mostPlayed: "Mest spelade den här veckan",
    play: (n) => `Spela ${n}`,
    topBadge: "MEST SPELADE",
  },
  ja: {
    h1: (p) => `無料の${titleCase(p)}をオンラインで遊ぶ`,
    title: (p) => `無料の${titleCase(p)}｜ダウンロード不要でオンライン`,
    description: (n, p, top) => `GameLakeで遊べる無料の${p}${n}ゲーム：${top}。ダウンロード・登録不要、スマホでもパソコンでもOK。`,
    intro: (n, p, list) => `GameLakeでは、今すぐ遊べる無料の${p}を${n}ゲーム用意しています：${list}。スマホ、タブレット、パソコンのブラウザで、ダウンロードも登録もなしで遊べます。`,
    online: (list) => `${list}は、友だちとオンラインでも遊べます。`,
    daily: (list) => `${list}は毎日新しい今日のパズルが登場します。`,
    breadcrumb: "パンくずリスト",
    allGames: "すべてのゲーム",
    guidesH2: "攻略ガイド",
    moreH2: "ほかのカテゴリ",
    faqH2: "よくある質問",
    faq: {
      which: (p) => [`GameLakeで遊べる無料の${p}は？`, (list) => `${list}。毎週新しいゲームが加わります。`],
      phone: (p) => [`${p}はスマホで遊べますか？`, "はい。GameLakeのゲームはすべてタッチ操作に対応していて、マウスとキーボードでも遊べます。ブラウザで動くので、アプリのインストールは不要です。"],
      friends: (p) => [`${p}を友だちとオンラインで遊べますか？`, (list) => `はい。${list}にはオンラインテーブルがあります。「オンライン」を選び、リンクか6文字のコードを送れば、友だちがすぐに参加できます。`],
      account: ["アカウントは必要ですか？", "いいえ。すべてのゲームをゲストで遊べます。アカウントを作ると、スコアや進行状況を別の端末でも引き継げます。"],
    },
    count: (n) => `${n}ゲーム`,
    mostPlayed: "今週の人気ゲーム",
    play: (n) => `${n}を遊ぶ`,
    topBadge: "人気",
  },
  ko: {
    h1: (p) => `무료 온라인 ${titleCase(p)}`,
    title: (p) => `무료 온라인 ${titleCase(p)}, 다운로드 없이`,
    description: (n, p, top) => `GameLake에서 무료 ${p} ${n}개를 즐기세요: ${top}. 다운로드도 가입도 필요 없고, 휴대폰과 컴퓨터에서 바로 할 수 있어요.`,
    intro: (n, p, list) => `GameLake에는 지금 바로 할 수 있는 무료 ${p}이(가) ${n}개 있어요: ${list}. 휴대폰, 태블릿, 컴퓨터의 브라우저에서 실행되고, 다운로드나 가입이 필요 없어요.`,
    online: (list) => ` ${list}은(는) 친구와 온라인으로도 할 수 있어요.`,
    daily: (list) => ` ${list}에는 매일 새로운 데일리 퍼즐이 나와요.`,
    breadcrumb: "탐색 경로",
    allGames: "모든 게임",
    guidesH2: "가이드",
    moreH2: "다른 카테고리",
    faqH2: "자주 묻는 질문",
    faq: {
      which: (p) => [`GameLake에서 어떤 무료 ${p}을(를) 할 수 있나요?`, (list) => `${list}. 매주 새 게임이 추가돼요.`],
      phone: (p) => [`휴대폰으로 ${p}을(를) 할 수 있나요?`, "네. GameLake의 모든 게임은 터치스크린에 맞게 만들어졌고, 마우스와 키보드로도 할 수 있어요. 브라우저에서 실행되니 설치할 앱이 없어요."],
      friends: (p) => [`친구와 온라인으로 ${p}을(를) 할 수 있나요?`, (list) => `네: ${list}에는 온라인 테이블이 있어요. 온라인을 고르고 링크나 6자리 코드를 보내면 친구가 바로 들어와요.`],
      account: ["계정이 필요한가요?", "아니요. 모든 게임을 게스트로 할 수 있어요. 계정은 여러 기기에서 점수와 진행 상황을 안전하게 지켜 줄 뿐이에요."],
    },
    count: (n) => `게임 ${n}개`,
    mostPlayed: "이번 주 가장 많이 한 게임",
    play: (n) => `${n} 하기`,
    topBadge: "가장 인기",
  },
};

const MORE: Record<Locale, string> = { en: "more", es: "más", pt: "mais", tr: "daha fazlası", fr: "d'autres", de: "weitere", it: "altro", pl: "więcej", nl: "meer", sv: "fler", ja: "more", ko: "더 보기" };

/** Everything a category page says, worked out from the games it holds (so it never goes stale). */
export function categoryCopy(locale: Locale, cat: Category) {
  const w = categoryWords[locale];
  const p = categoryPhrase[cat][locale];
  const list = gamesIn(cat).filter((g) => !SEASONAL_GAMES.has(g.id));
  const names = list.map((g) => g.name[locale]);
  const online = list.filter((g) => isTableGame(g.id)).map((g) => g.name[locale]);
  const daily = list.filter((g) => g.daily).map((g) => g.name[locale]);
  const fmt = (xs: string[]) => listFormat(locale, xs);
  /** First few names, then "and more" when the list is longer. */
  const some = (xs: string[], k: number) => fmt(xs.length > k ? [...xs.slice(0, k - 1), MORE[locale]] : xs);
  // description: as many names as fit in 155 characters
  let description = "";
  for (let k = Math.min(4, names.length); k >= 1; k--) {
    description = w.description(names.length, p, fmt(k < names.length ? [...names.slice(0, k), MORE[locale]] : names));
    if (description.length <= 155) break;
  }
  const intro =
    w.intro(names.length, p, some(names, 6)) +
    (online.length ? w.online(some(online, 5)) : "") +
    (daily.length ? w.daily(some(daily, 4)) : "");
  const [q1, a1] = w.faq.which(p);
  const [q2, a2] = w.faq.phone(p);
  const faq: [string, string][] = [
    [q1, a1(fmt(names))],
    [q2, a2],
    online.length ? (() => { const [q, a] = w.faq.friends(p); return [q, a(fmt(online))] as [string, string]; })() : w.faq.account,
  ];
  return { h1: w.h1(p), title: `${w.title(p)} | GameLake`, description, intro, faq, list };
}

/* ---------- Genres: the sections inside each category ---------- */

type L = Record<Locale, string>;
export type Genre = { id: string; category: Category; name: L; games: string[] };

/**
 * Every game belongs to exactly one genre (checked below, so a new game that isn't
 * listed here stops the build). Order here = order on the guides, category and
 * developers pages.
 */
export const GENRES: Genre[] = [
  { id: "strategy", category: "board", games: ["chess", "shogi", "go", "janggi", "checkers", "reversi", "isolation", "morris", "connect4", "gomoku", "tictactoe", "dotsandboxes", "battleship", "mancala"],
    name: { en: "Strategy classics", es: "Clásicos de estrategia", pt: "Clássicos de estratégia", tr: "Klasik strateji oyunları", fr: "Classiques de stratégie", de: "Strategie-Klassiker", it: "Classici di strategia", pl: "Klasyki strategiczne", nl: "Strategieklassiekers", sv: "Strategiklassiker", ja: "定番の戦略ゲーム", ko: "전략 고전 게임" } },
  { id: "race", category: "board", games: ["ludo", "goose", "yutnori", "backgammon", "chinesecheckers"],
    name: { en: "Race games", es: "Juegos de recorrido", pt: "Jogos de percurso", tr: "Yarış oyunları", fr: "Jeux de parcours", de: "Laufspiele", it: "Giochi di corsa", pl: "Gry wyścigowe", nl: "Renspellen", sv: "Kapplöpningsspel", ja: "すごろく系ゲーム", ko: "레이스 게임" } },
  { id: "dice", category: "board", games: ["shutthebox", "farkle", "yatzy"],
    name: { en: "Dice games", es: "Juegos de dados", pt: "Jogos de dados", tr: "Zar oyunları", fr: "Jeux de dés", de: "Würfelspiele", it: "Giochi di dadi", pl: "Gry w kości", nl: "Dobbelspellen", sv: "Tärningsspel", ja: "サイコロゲーム", ko: "주사위 게임" } },
  { id: "bingo", category: "board", games: ["bingo"],
    name: { en: "Bingo and lotto", es: "Bingo", pt: "Bingo", tr: "Tombala", fr: "Loto et bingo", de: "Bingo und Lotto", it: "Tombola e bingo", pl: "Bingo", nl: "Bingo en lotto", sv: "Bingo och lotto", ja: "ビンゴ・ロト", ko: "빙고와 로또" } },
  { id: "tiles", category: "board", games: ["dominoes", "okey", "okey101"],
    name: { en: "Tile games", es: "Juegos de fichas", pt: "Jogos de peças", tr: "Taş oyunları", fr: "Jeux de tuiles", de: "Steinspiele", it: "Giochi con le tessere", pl: "Gry z kafelkami", nl: "Steenspellen", sv: "Brickspel", ja: "タイルゲーム", ko: "타일 게임" } },
  { id: "solitaire", category: "cards", games: ["solitaire", "spider", "freecell", "pyramid", "golf", "tripeaks"],
    name: { en: "Solitaire", es: "Solitarios", pt: "Paciências", tr: "Solitaire oyunları", fr: "Réussites", de: "Patiencen", it: "Solitario", pl: "Pasjans", nl: "Patience", sv: "Patiens", ja: "ソリティア", ko: "솔리테어" } },
  { id: "tricks", category: "cards", games: ["hearts", "spades", "belote", "klaverjassen", "toepen", "plump", "batak", "pinochle", "briscola"],
    name: { en: "Trick-taking games", es: "Juegos de bazas", pt: "Jogos de vazas", tr: "El almalı oyunlar", fr: "Jeux de levées", de: "Stichspiele", it: "Giochi a prese", pl: "Gry w lewy", nl: "Slagenspellen", sv: "Stickspel", ja: "トリックテイキングゲーム", ko: "트릭 테이킹 게임" } },
  { id: "rummy", category: "cards", games: ["burraco", "scala40", "machiavelli"],
    name: { en: "Rummy games", es: "Juegos de rummy", pt: "Jogos de rummy", tr: "Remi oyunları", fr: "Jeux de rami", de: "Rommé-Spiele", it: "Giochi di ramino", pl: "Gry w remika", nl: "Rummyspellen", sv: "Rummyspel", ja: "ラミーゲーム", ko: "러미 게임" } },
  { id: "cardclassics", category: "cards", games: ["crazyeights", "cribbage", "truco", "scopa", "koikoi", "daifugo", "tarot", "karuta", "tressette"],
    name: { en: "More card classics", es: "Más clásicos de cartas", pt: "Mais clássicos de cartas", tr: "Diğer klasik kart oyunları", fr: "Autres classiques de cartes", de: "Weitere Kartenklassiker", it: "Altri classici di carte", pl: "Więcej klasyków karcianych", nl: "Meer kaartklassiekers", sv: "Fler kortklassiker", ja: "そのほかの定番トランプ", ko: "그 밖의 카드 고전" } },
  { id: "together", category: "couples", games: ["thisorthat", ...coupleIds],
    name: { en: "Questions for two", es: "Preguntas para dos", pt: "Perguntas para dois", tr: "İki kişilik sorular", fr: "Questions à deux", de: "Fragen für zwei", it: "Domande per due", pl: "Pytania dla dwojga", nl: "Vragen voor twee", sv: "Frågor för två", ja: "ふたりの質問", ko: "둘을 위한 질문" } },
  { id: "duo", category: "couples", games: ["lovetester", "minddial", "mash", "fortune", "coupleshow"],
    name: { en: "Party games for two", es: "Juegos de fiesta para dos", pt: "Jogos de festa a dois", tr: "İki kişilik parti oyunları", fr: "Jeux d'ambiance à deux", de: "Partyspiele zu zweit", it: "Giochi di festa per due", pl: "Gry imprezowe dla dwojga", nl: "Partyspellen voor twee", sv: "Partyspel för två", ja: "ふたりで盛り上がるゲーム", ko: "둘이 하는 파티 게임" } },
  { id: "coop", category: "couples", games: ["heartstring", "cindercove", "seesaw", "duet"],
    name: { en: "Co-op adventures", es: "Aventuras cooperativas", pt: "Aventuras cooperativas", tr: "Ortak maceralar", fr: "Aventures en coop", de: "Koop-Abenteuer", it: "Avventure cooperative", pl: "Przygody w kooperacji", nl: "Samen op avontuur", sv: "Samarbetsäventyr", ja: "協力アドベンチャー", ko: "협동 모험" } },
  { id: "create", category: "couples", games: ["drawtogether"],
    name: { en: "Create together", es: "Crear juntos", pt: "Criar juntos", tr: "Birlikte yaratın", fr: "Créer à deux", de: "Gemeinsam gestalten", it: "Creare insieme", pl: "Twórzcie razem", nl: "Samen creëren", sv: "Skapa tillsammans", ja: "いっしょに作る", ko: "함께 만들기" } },
  { id: "logic", category: "puzzle", games: ["escaperoom", "sudoku", "nonograms", "starbattle", "maze", "minesweeper", "rivercrossing"],
    name: { en: "Logic puzzles", es: "Puzles de lógica", pt: "Quebra-cabeças de lógica", tr: "Mantık bulmacaları", fr: "Casse-tête logiques", de: "Logikrätsel", it: "Giochi di logica", pl: "Łamigłówki logiczne", nl: "Logicapuzzels", sv: "Logikpussel", ja: "ロジックパズル", ko: "논리 퍼즐" } },
  { id: "match", category: "puzzle", games: ["spotdiff", "hidden", "mahjong", "memory", "watersort"],
    name: { en: "Match and sort", es: "Emparejar y ordenar", pt: "Combinar e ordenar", tr: "Eşleştir ve sırala", fr: "Associer et trier", de: "Zuordnen und sortieren", it: "Abbina e ordina", pl: "Dopasuj i sortuj", nl: "Combineren en sorteren", sv: "Para ihop och sortera", ja: "そろえて仕分け", ko: "맞추고 정리하기" } },
  { id: "pieces", category: "puzzle", games: ["2048", "applegame", "colorlines", "blockpuzzle", "fruitmerge", "tangram", "jigsaw"],
    name: { en: "Pieces and numbers", es: "Piezas y números", pt: "Peças e números", tr: "Parçalar ve sayılar", fr: "Pièces et nombres", de: "Teile und Zahlen", it: "Pezzi e numeri", pl: "Układanki i liczby", nl: "Stukjes en cijfers", sv: "Bitar och siffror", ja: "ピースと数字のパズル", ko: "조각과 숫자" } },
  { id: "colouring", category: "puzzle", games: ["colorbynumber"],
    name: { en: "Colouring games", es: "Juegos para colorear", pt: "Jogos de pintar", tr: "Boyama oyunları", fr: "Coloriages", de: "Malspiele", it: "Giochi da colorare", pl: "Kolorowanki", nl: "Kleurspellen", sv: "Målarspel", ja: "塗り絵ゲーム", ko: "색칠 게임" } },
  { id: "geography", category: "puzzle", games: ["flags", "mapquiz"],
    name: { en: "Flags and geography", es: "Banderas y geografía", pt: "Bandeiras e geografia", tr: "Bayraklar ve coğrafya", fr: "Drapeaux et géographie", de: "Flaggen und Geografie", it: "Bandiere e geografia", pl: "Flagi i geografia", nl: "Vlaggen en aardrijkskunde", sv: "Flaggor och geografi", ja: "国旗と地理", ko: "국기와 지리" } },
  { id: "quiz", category: "word", games: ["gkquiz", "xmasquiz"],
    name: { en: "Quiz and trivia", es: "Quiz y trivial", pt: "Quiz e perguntas", tr: "Bilgi yarışmaları", fr: "Quiz", de: "Quiz und Wissen", it: "Quiz", pl: "Quizy", nl: "Quiz en trivia", sv: "Quiz och frågesport", ja: "クイズ・雑学", ko: "퀴즈와 상식" } },
  { id: "grids", category: "word", games: ["crossword", "arrowwords", "wordsearch"],
    name: { en: "Crosswords and word search", es: "Crucigramas y sopas de letras", pt: "Palavras cruzadas e caça-palavras", tr: "Bulmaca ve kelime avı", fr: "Mots croisés et mots mêlés", de: "Kreuzworträtsel und Suchsel", it: "Cruciverba e cerca parole", pl: "Krzyżówki i wykreślanki", nl: "Kruiswoordpuzzels en woordzoekers", sv: "Korsord och ordletare", ja: "クロスワード・ことば探し", ko: "십자말풀이와 단어 찾기" } },
  { id: "guess", category: "word", games: ["wordguess", "lingle", "wordquad", "hangman", "groups"],
    name: { en: "Guess the word", es: "Adivina la palabra", pt: "Adivinhe a palavra", tr: "Kelimeyi tahmin et", fr: "Devinez le mot", de: "Wörter raten", it: "Indovina la parola", pl: "Zgadnij słowo", nl: "Raad het woord", sv: "Gissa ordet", ja: "ことば当て", ko: "단어 맞히기" } },
  { id: "wordplay", category: "word", games: ["wordhive", "scramble", "wordladder", "wordchain", "wordtiles", "typing"],
    name: { en: "Letter games", es: "Juegos de letras", pt: "Jogos de letras", tr: "Harf oyunları", fr: "Jeux de lettres", de: "Buchstabenspiele", it: "Giochi di lettere", pl: "Gry z literami", nl: "Letterspellen", sv: "Bokstavsspel", ja: "文字ゲーム", ko: "글자 게임" } },
  { id: "wordparty", category: "word", games: ["hopsketch", "stop", "twotruths"],
    name: { en: "Party games with friends", es: "Juegos de fiesta con amigos", pt: "Jogos de festa com amigos", tr: "Arkadaşlarla parti oyunları", fr: "Jeux d'ambiance entre amis", de: "Partyspiele mit Freunden", it: "Giochi di festa con gli amici", pl: "Gry imprezowe ze znajomymi", nl: "Partyspellen met vrienden", sv: "Partyspel med vänner", ja: "友だちと遊ぶパーティーゲーム", ko: "친구와 하는 파티 게임" } },
  { id: "arcadeclassics", category: "arcade", games: ["snake", "spacerocks", "brickbreaker", "bubbleshooter", "pinball"],
    name: { en: "Arcade classics", es: "Clásicos arcade", pt: "Clássicos de arcade", tr: "Klasik arcade oyunları", fr: "Classiques d'arcade", de: "Arcade-Klassiker", it: "Classici arcade", pl: "Klasyki zręcznościowe", nl: "Arcadeklassiekers", sv: "Arkadklassiker", ja: "定番アーケード", ko: "아케이드 고전" } },
  { id: "sports", category: "arcade", games: ["footballgrid", "guessfootballer", "footballbingo", "footballquiz", "pool", "penalty", "goalkeeper", "streetfootball", "minigolf", "airhockey", "pingpong", "tabletennis"],
    name: { en: "Sports games", es: "Juegos de deportes", pt: "Jogos de esporte", tr: "Spor oyunları", fr: "Jeux de sport", de: "Sportspiele", it: "Giochi sportivi", pl: "Gry sportowe", nl: "Sportspellen", sv: "Sportspel", ja: "スポーツゲーム", ko: "스포츠 게임" } },
  { id: "racing", category: "arcade", games: ["drift", "rooftop", "dirtflip"],
    name: { en: "Racing games", es: "Juegos de carreras", pt: "Jogos de corrida", tr: "Yarış oyunları", fr: "Jeux de course", de: "Rennspiele", it: "Giochi di corse", pl: "Gry wyścigowe", nl: "Racespellen", sv: "Racingspel", ja: "レーシングゲーム", ko: "레이싱 게임" } },
  { id: "partycoop", category: "arcade", games: ["huddleup", "threelegged"],
    name: { en: "Party co-op", es: "Fiesta cooperativa", pt: "Festa cooperativa", tr: "Ortak parti oyunları", fr: "Fête en coop", de: "Koop-Partyspiele", it: "Feste cooperative", pl: "Imprezy w kooperacji", nl: "Coöp-partyspellen", sv: "Sällskapsspel i samarbete", ja: "協力パーティー", ko: "협동 파티" } },
  { id: "io", category: "io", games: ["goosquad", "kitefight", "fireflychoir", "shadowtag", "dominorush"],
    name: { en: "io games", es: "Juegos io", pt: "Jogos io", tr: "io oyunları", fr: "Jeux io", de: "io-Spiele", it: "Giochi io", pl: "Gry io", nl: "io-games", sv: "io-spel", ja: "ioゲーム", ko: "io 게임" } },
  { id: "fighting", category: "arcade", games: ["stickragdoll", "scribble"],
    name: { en: "Fighting games", es: "Juegos de peleas", pt: "Jogos de luta", tr: "Dövüş oyunları", fr: "Jeux de combat", de: "Kampfspiele", it: "Giochi di combattimento", pl: "Gry bijatyki", nl: "Vechtspellen", sv: "Fightingspel", ja: "格闘ゲーム", ko: "격투 게임" } },
  { id: "shooting", category: "arcade", games: ["armory", "riftpatrol"],
    name: { en: "Shooting games", es: "Juegos de disparos", pt: "Jogos de tiro", tr: "Nişancı oyunları", fr: "Jeux de tir", de: "Schießspiele", it: "Giochi di tiro", pl: "Gry strzelanki", nl: "Schietspellen", sv: "Skjutspel", ja: "シューティングゲーム", ko: "슈팅 게임" } },
  { id: "defense", category: "arcade", games: ["towerdefense"],
    name: { en: "Tower defense", es: "Defensa de torres", pt: "Defesa de torres", tr: "Kule savunma", fr: "Défense de tours", de: "Tower Defense", it: "Difesa delle torri", pl: "Obrona wież", nl: "Torenverdediging", sv: "Tornförsvar", ja: "タワーディフェンス", ko: "타워 디펜스" } },
  { id: "idle", category: "idle", games: ["puddle", "starseed", "candycounter", "lanternnight"],
    name: { en: "Idle and clicker", es: "Idle y clicker", pt: "Idle e clicker", tr: "Idle ve tıklama", fr: "Idle et clicker", de: "Idle und Klicker", it: "Idle e clicker", pl: "Idle i klikanie", nl: "Idle en klikken", sv: "Idle och klick", ja: "放置・クリッカー", ko: "방치형·클리커" } },
  { id: "reflex", category: "arcade", games: ["reaction", "whackamole", "dinorun", "hardest"],
    name: { en: "Quick reflexes", es: "Reflejos rápidos", pt: "Reflexos rápidos", tr: "Hızlı refleksler", fr: "Réflexes", de: "Reaktionsspiele", it: "Riflessi veloci", pl: "Szybki refleks", nl: "Snelle reflexen", sv: "Snabba reflexer", ja: "反射神経ゲーム", ko: "순발력 게임" } },
];

const genreById = new Map<string, Genre>();
for (const ge of GENRES) for (const id of ge.games) genreById.set(id, ge);
for (const g of games) {
  const ge = genreById.get(g.id);
  if (!ge) throw new Error(`Game "${g.id}" has no genre: add it to GENRES in src/lib/categories.ts`);
  if (ge.category !== g.category) throw new Error(`Game "${g.id}" is in genre "${ge.id}" (${ge.category}) but its category is ${g.category}`);
}

export const genreOf = (gameId: string): Genre => genreById.get(gameId)!;
export const genresIn = (cat: Category): Genre[] => GENRES.filter((ge) => ge.category === cat);
/** A genre's games as Game objects, in the genre's order (only ones that exist). */
export const gamesOfGenre = (ge: Genre): Game[] => ge.games.flatMap((id) => games.filter((g) => g.id === id));
