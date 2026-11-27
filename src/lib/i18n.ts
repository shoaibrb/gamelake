export const locales = ["en", "es", "pt", "tr", "fr", "de", "pl", "it", "nl", "sv", "ja", "ko"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Locales served under a path prefix (/es, /pt …). English lives at the root. */
export const prefixedLocales = locales.filter((l) => l !== defaultLocale);

export const localeNames: Record<Locale, string> = {
  en: "English",
  es: "Español",
  pt: "Português",
  tr: "Türkçe",
  fr: "Français",
  de: "Deutsch",
  pl: "Polski",
  it: "Italiano",
  nl: "Nederlands",
  sv: "Svenska",
  ja: "日本語",
  ko: "한국어",
};

/** BCP-47 tags used for <html lang> and hreflang. */
export const hreflang: Record<Locale, string> = {
  en: "en",
  es: "es",
  pt: "pt-BR",
  tr: "tr",
  fr: "fr",
  de: "de",
  pl: "pl",
  it: "it",
  nl: "nl",
  sv: "sv",
  ja: "ja",
  ko: "ko",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Path for a locale: "/" + path for English, "/es/" + path otherwise. */
export function localePath(locale: Locale, path = ""): string {
  const clean = path.replace(/^\/+/, "");
  if (locale === defaultLocale) return `/${clean}`;
  return clean ? `/${locale}/${clean}` : `/${locale}/`;
}

export type Dictionary = {
  tagline: string;
  heroBody: string;
  searchPlaceholder: string;
  searchLabel: string;
  /** Live search dropdown under the header search box. */
  search: { games: string; guides: string; noGames: string; daily: string };
  nav: { new: string; daily: string; board: string; myGames: string; together: string };
  getApp: string;
  dailyBadge: string;
  dailyTitle: string;
  dailyBody: string;
  dailyCta: string;
  categories: string;
  trending: string;
  firstBatch: string;
  /** Label on the home hero's featured game (already upper case). */
  featured: string;
  seeAll: string;
  playNow: string;
  comingSoon: string;
  /** Badge for games that follow the classic, original rules (already upper case). */
  original: string;
  comingSoonBody: string;
  howToPlay: string;
  backToGames: string;
  footer: {
    about: string;
    developers: string;
    privacy: string;
    terms: string;
    contact: string;
    operated: string;
    /** Category links in the footer's first row. */
    cats: { board: string; cards: string; puzzle: string; word: string; arcade: string; io: string; idle: string; couples: string };
    /** Label before the footer's line of popular games. */
    popular: string;
  };
  tabs: { home: string; browse: string; daily: string; myGames: string; leaderboard: string; me: string; together: string };
  install: {
    title: string;
    body: string;
    button: string;
    iosTitle: string;
    iosSteps: [string, string, string];
    close: string;
    installed: string;
  };
  metaTitle: string;
  metaDescription: string;
};

const en: Dictionary = {
  tagline: "Come play by the lake.",
  heroBody: "Free puzzles, cards, word and board games. Play in your browser, or download your favourites to play offline.",
  searchPlaceholder: "Search games and guides",
  searchLabel: "Search games and guides",
  search: { games: "Games", guides: "Guides", noGames: "No games found", daily: "Daily" },
  nav: { new: "New", daily: "Daily", board: "Board games", myGames: "My games", together: "Friends" },
  getApp: "Get the app",
  dailyBadge: "DAILY PUZZLE",
  dailyTitle: "A new crossword every day. Dive in.",
  dailyBody: "Free daily crossword and sudoku. Share your time without spoiling the answers.",
  dailyCta: "Play today's puzzle",
  categories: "Categories",
  trending: "Trending now",
  firstBatch: "Made by GameLake",
  featured: "FEATURED",
  seeAll: "See all",
  playNow: "Play now",
  comingSoon: "Coming soon",
  original: "ORIGINAL",
  comingSoonBody: "This game is being built. It will play smoothly on phone and desktop, with no download.",
  howToPlay: "How to play",
  backToGames: "Back to games",
  footer: { about: "About", developers: "For developers", privacy: "Privacy", terms: "Terms", contact: "Contact", operated: "Operated by Escenders", cats: { board: "Board games", cards: "Card games", puzzle: "Puzzles", word: "Word games", arcade: "Arcade", io: "io games", idle: "Idle games", couples: "Couples games" }, popular: "Popular" },
  tabs: { home: "Home", browse: "Browse", daily: "Daily", myGames: "My games", leaderboard: "Leaderboard", me: "Me", together: "Friends" },
  install: {
    title: "Add GameLake to your home screen.",
    body: "Opens like an app, no store needed.",
    button: "Add",
    iosTitle: "Install GameLake",
    iosSteps: ["Tap the Share button in Safari", "Choose \"Add to Home Screen\"", "Tap Add. GameLake is now on your home screen"],
    close: "Done",
    installed: "Installed",
  },
  metaTitle: "GameLake: free online games to play anywhere",
  metaDescription: "Play free browser games on GameLake: crossword, sudoku, minesweeper, chess and more. Play on phone or desktop, in your browser or offline.",
};

const es: Dictionary = {
  tagline: "Ven a jugar junto al lago.",
  heroBody: "Juegos gratis de puzles, cartas, palabras y mesa. Juega en tu navegador o descarga tus favoritos para jugar sin conexión.",
  searchPlaceholder: "Buscar juegos y guías",
  searchLabel: "Buscar juegos y guías",
  search: { games: "Juegos", guides: "Guías", noGames: "No se encontraron juegos", daily: "Diario" },
  nav: { new: "Nuevos", daily: "Diarios", board: "Juegos de mesa", myGames: "Mis juegos", together: "Amigos" },
  getApp: "Instalar app",
  dailyBadge: "PUZZLE DIARIO",
  dailyTitle: "Un crucigrama nuevo cada día. Sumérgete.",
  dailyBody: "Crucigrama y sudoku diarios gratis. Comparte tu tiempo sin revelar las respuestas.",
  dailyCta: "Jugar el puzzle de hoy",
  categories: "Categorías",
  trending: "Populares ahora",
  firstBatch: "Hechos por GameLake",
  featured: "DESTACADO",
  seeAll: "Ver todos",
  playNow: "Jugar ahora",
  comingSoon: "Muy pronto",
  original: "ORIGINAL",
  comingSoonBody: "Estamos creando este juego. Funcionará en el móvil y en el ordenador, sin descargas.",
  howToPlay: "Cómo jugar",
  backToGames: "Volver a los juegos",
  footer: { about: "Acerca de", developers: "Desarrolladores", privacy: "Privacidad", terms: "Términos", contact: "Contacto", operated: "Gestionado por Escenders", cats: { board: "Juegos de mesa", cards: "Juegos de cartas", puzzle: "Puzzles", word: "Juegos de palabras", arcade: "Arcade", io: "Juegos io", idle: "Juegos idle", couples: "Juegos para parejas" }, popular: "Populares" },
  tabs: { home: "Inicio", browse: "Explorar", daily: "Diarios", myGames: "Mis juegos", leaderboard: "Clasificación", me: "Perfil", together: "Amigos" },
  install: {
    title: "Añade GameLake a tu pantalla de inicio.",
    body: "Se abre como una app, sin tienda.",
    button: "Añadir",
    iosTitle: "Instalar GameLake",
    iosSteps: ["Toca el botón Compartir en Safari", "Elige \"Añadir a pantalla de inicio\"", "Toca Añadir. GameLake ya está en tu pantalla de inicio"],
    close: "Listo",
    installed: "Instalado",
  },
  metaTitle: "GameLake: juegos online gratis para jugar donde quieras",
  metaDescription: "Juega gratis en GameLake: crucigramas, sudoku, buscaminas, ajedrez y más. En el móvil o el ordenador, en el navegador o sin conexión.",
};

const pt: Dictionary = {
  tagline: "Venha jogar à beira do lago.",
  heroBody: "Jogos grátis de quebra-cabeças, cartas, palavras e tabuleiro. Jogue no navegador ou baixe seus favoritos para jogar offline.",
  searchPlaceholder: "Buscar jogos e guias",
  searchLabel: "Buscar jogos e guias",
  search: { games: "Jogos", guides: "Guias", noGames: "Nenhum jogo encontrado", daily: "Diário" },
  nav: { new: "Novos", daily: "Diários", board: "Jogos de tabuleiro", myGames: "Meus jogos", together: "Amigos" },
  getApp: "Instalar app",
  dailyBadge: "DESAFIO DIÁRIO",
  dailyTitle: "Palavras cruzadas novas todo dia. Mergulhe.",
  dailyBody: "Palavras cruzadas e sudoku diários grátis. Compartilhe seu tempo sem entregar as respostas.",
  dailyCta: "Jogar o desafio de hoje",
  categories: "Categorias",
  trending: "Em alta agora",
  firstBatch: "Feitos pela GameLake",
  featured: "DESTAQUE",
  seeAll: "Ver todos",
  playNow: "Jogar agora",
  comingSoon: "Em breve",
  original: "ORIGINAL",
  comingSoonBody: "Este jogo está sendo criado. Vai rodar no celular e no computador, sem download.",
  howToPlay: "Como jogar",
  backToGames: "Voltar aos jogos",
  footer: { about: "Sobre", developers: "Para desenvolvedores", privacy: "Privacidade", terms: "Termos", contact: "Contato", operated: "Operado pela Escenders", cats: { board: "Jogos de tabuleiro", cards: "Jogos de cartas", puzzle: "Quebra-cabeças", word: "Jogos de palavras", arcade: "Arcade", io: "Jogos io", idle: "Jogos idle", couples: "Jogos para casais" }, popular: "Populares" },
  tabs: { home: "Início", browse: "Explorar", daily: "Diários", myGames: "Meus jogos", leaderboard: "Ranking", me: "Perfil", together: "Amigos" },
  install: {
    title: "Adicione o GameLake à tela inicial.",
    body: "Abre como um app, sem loja.",
    button: "Adicionar",
    iosTitle: "Instalar o GameLake",
    iosSteps: ["Toque no botão Compartilhar no Safari", "Escolha \"Adicionar à Tela de Início\"", "Toque em Adicionar. O GameLake já está na sua tela inicial"],
    close: "Pronto",
    installed: "Instalado",
  },
  metaTitle: "GameLake: jogos online grátis para jogar onde quiser",
  metaDescription: "Jogue grátis no GameLake: palavras cruzadas, sudoku, campo minado, xadrez e mais. No celular ou no computador, no navegador ou offline.",
};

const tr: Dictionary = {
  tagline: "Gel, gölün kıyısında oyna.",
  heroBody: "Ücretsiz bulmaca, kart, kelime ve masa oyunları. Tarayıcında oyna ya da favorilerini indirip çevrimdışı oyna.",
  searchPlaceholder: "Oyun ve rehber ara",
  searchLabel: "Oyun ve rehber ara",
  search: { games: "Oyunlar", guides: "Rehberler", noGames: "Oyun bulunamadı", daily: "Günlük" },
  nav: { new: "Yeni", daily: "Günlük", board: "Masa oyunları", myGames: "Oyunlarım", together: "Arkadaşlar" },
  getApp: "Uygulamayı yükle",
  dailyBadge: "GÜNLÜK BULMACA",
  dailyTitle: "Her gün yeni bir bulmaca. Hemen dal.",
  dailyBody: "Ücretsiz günlük bulmaca ve sudoku. Cevapları vermeden süreni paylaş.",
  dailyCta: "Bugünün bulmacasını oyna",
  categories: "Kategoriler",
  trending: "Şu an popüler",
  firstBatch: "GameLake yapımı",
  featured: "ÖNE ÇIKAN",
  seeAll: "Tümünü gör",
  playNow: "Hemen oyna",
  comingSoon: "Çok yakında",
  original: "ORİJİNAL",
  comingSoonBody: "Bu oyun hazırlanıyor. Telefonda ve bilgisayarda, indirmeden oynanacak.",
  howToPlay: "Nasıl oynanır",
  backToGames: "Oyunlara dön",
  footer: { about: "Hakkında", developers: "Geliştiriciler", privacy: "Gizlilik", terms: "Koşullar", contact: "İletişim", operated: "Escenders tarafından işletilir", cats: { board: "Masa oyunları", cards: "Kart oyunları", puzzle: "Zeka oyunları", word: "Kelime oyunları", arcade: "Arcade", io: "io oyunları", idle: "Idle oyunlar", couples: "Çiftler için oyunlar" }, popular: "Popüler" },
  tabs: { home: "Ana sayfa", browse: "Keşfet", daily: "Günlük", myGames: "Oyunlarım", leaderboard: "Sıralama", me: "Profil", together: "Arkadaşlar" },
  install: {
    title: "GameLake'i ana ekranına ekle.",
    body: "Uygulama gibi açılır, mağaza gerekmez.",
    button: "Ekle",
    iosTitle: "GameLake'i yükle",
    iosSteps: ["Safari'de Paylaş düğmesine dokun", "\"Ana Ekrana Ekle\" seçeneğini seç", "Ekle'ye dokun. GameLake artık ana ekranında"],
    close: "Tamam",
    installed: "Yüklendi",
  },
  metaTitle: "GameLake: her yerde oynayabileceğin ücretsiz online oyunlar",
  metaDescription: "GameLake'te ücretsiz oyna: bulmaca, sudoku, mayın tarlası, satranç ve daha fazlası. Telefonda veya bilgisayarda, tarayıcıda ya da çevrimdışı.",
};

const fr: Dictionary = {
  tagline: "Venez jouer au bord du lac.",
  heroBody: "Jeux gratuits de puzzles, de cartes, de mots et de plateau. Jouez dans votre navigateur ou téléchargez vos préférés pour jouer hors ligne.",
  searchPlaceholder: "Rechercher jeux et guides",
  searchLabel: "Rechercher jeux et guides",
  search: { games: "Jeux", guides: "Guides", noGames: "Aucun jeu trouvé", daily: "Du jour" },
  nav: { new: "Nouveautés", daily: "Du jour", board: "Jeux de société", myGames: "Mes jeux", together: "Amis" },
  getApp: "Installer l'app",
  dailyBadge: "GRILLE DU JOUR",
  dailyTitle: "Des mots croisés chaque jour. Plongez.",
  dailyBody: "Mots croisés et sudoku du jour gratuits. Partagez votre temps sans dévoiler les réponses.",
  dailyCta: "Jouer la grille du jour",
  categories: "Catégories",
  trending: "Tendances",
  firstBatch: "Créés par GameLake",
  featured: "À LA UNE",
  seeAll: "Tout voir",
  playNow: "Jouer",
  comingSoon: "Bientôt disponible",
  original: "ORIGINAL",
  comingSoonBody: "Ce jeu est en préparation. Il fonctionnera sur mobile et sur ordinateur, sans téléchargement.",
  howToPlay: "Comment jouer",
  backToGames: "Retour aux jeux",
  footer: { about: "À propos", developers: "Développeurs", privacy: "Confidentialité", terms: "Conditions", contact: "Contact", operated: "Exploité par Escenders", cats: { board: "Jeux de société", cards: "Jeux de cartes", puzzle: "Jeux de réflexion", word: "Jeux de mots", arcade: "Arcade", io: "Jeux io", idle: "Jeux idle", couples: "Jeux pour couples" }, popular: "Populaires" },
  tabs: { home: "Accueil", browse: "Explorer", daily: "Du jour", myGames: "Mes jeux", leaderboard: "Classement", me: "Profil", together: "Amis" },
  install: {
    title: "Ajoutez GameLake à votre écran d'accueil.",
    body: "S'ouvre comme une app, sans store.",
    button: "Ajouter",
    iosTitle: "Installer GameLake",
    iosSteps: ["Touchez le bouton Partager dans Safari", "Choisissez « Sur l'écran d'accueil »", "Touchez Ajouter. GameLake est sur votre écran d'accueil"],
    close: "Fermer",
    installed: "Installé",
  },
  metaTitle: "GameLake : jeux en ligne gratuits, où que vous soyez",
  metaDescription: "Jouez gratuitement sur GameLake : mots croisés, sudoku, démineur, échecs et plus. Sur mobile ou ordinateur, dans le navigateur ou hors ligne.",
};

const de: Dictionary = {
  tagline: "Komm spielen am See.",
  heroBody: "Kostenlose Rätsel-, Karten-, Wort- und Brettspiele. Spiel im Browser oder lade deine Favoriten herunter und spiel offline.",
  searchPlaceholder: "Spiele und Ratgeber suchen",
  searchLabel: "Spiele und Ratgeber suchen",
  search: { games: "Spiele", guides: "Ratgeber", noGames: "Keine Spiele gefunden", daily: "Täglich" },
  nav: { new: "Neu", daily: "Täglich", board: "Brettspiele", myGames: "Meine Spiele", together: "Freunde" },
  getApp: "App installieren",
  dailyBadge: "TAGESRÄTSEL",
  dailyTitle: "Jeden Tag ein neues Kreuzworträtsel. Eintauchen.",
  dailyBody: "Kostenloses tägliches Kreuzworträtsel und Sudoku. Teile deine Zeit, ohne die Lösung zu verraten.",
  dailyCta: "Heutiges Rätsel spielen",
  categories: "Kategorien",
  trending: "Gerade beliebt",
  firstBatch: "Von GameLake gemacht",
  featured: "EMPFOHLEN",
  seeAll: "Alle ansehen",
  playNow: "Jetzt spielen",
  comingSoon: "Bald verfügbar",
  original: "ORIGINAL",
  comingSoonBody: "Dieses Spiel ist in Arbeit. Es läuft auf Handy und Computer, ohne Download.",
  howToPlay: "So wird gespielt",
  backToGames: "Zurück zu den Spielen",
  footer: { about: "Über uns", developers: "Für Entwickler", privacy: "Datenschutz", terms: "Nutzungsbedingungen", contact: "Kontakt", operated: "Betrieben von Escenders", cats: { board: "Brettspiele", cards: "Kartenspiele", puzzle: "Denkspiele", word: "Wortspiele", arcade: "Arcade", io: "io-Spiele", idle: "Idle Games", couples: "Spiele für Paare" }, popular: "Beliebt" },
  tabs: { home: "Start", browse: "Entdecken", daily: "Täglich", myGames: "Meine Spiele", leaderboard: "Bestenliste", me: "Profil", together: "Freunde" },
  install: {
    title: "GameLake auf den Startbildschirm legen.",
    body: "Öffnet sich wie eine App, ohne Store.",
    button: "Hinzufügen",
    iosTitle: "GameLake installieren",
    iosSteps: ["Tippe in Safari auf Teilen", "Wähle „Zum Home-Bildschirm“", "Tippe auf Hinzufügen. GameLake ist jetzt auf deinem Startbildschirm"],
    close: "Fertig",
    installed: "Installiert",
  },
  metaTitle: "GameLake: kostenlose Online-Spiele für überall",
  metaDescription: "Spiele kostenlos auf GameLake: Kreuzworträtsel, Sudoku, Minesweeper, Schach und mehr. Auf Handy oder Computer, im Browser oder offline.",
};

const pl: Dictionary = {
  tagline: "Chodź pograć nad jeziorem.",
  heroBody: "Darmowe gry logiczne, karciane, słowne i planszowe. Graj w przeglądarce albo pobierz ulubione i graj offline.",
  searchPlaceholder: "Szukaj gier i poradników",
  searchLabel: "Szukaj gier i poradników",
  search: { games: "Gry", guides: "Poradniki", noGames: "Nie znaleziono gier", daily: "Codziennie" },
  nav: { new: "Nowe", daily: "Codziennie", board: "Planszówki", myGames: "Moje gry", together: "Znajomi" },
  getApp: "Zainstaluj aplikację",
  dailyBadge: "WYZWANIE DNIA",
  dailyTitle: "Nowa krzyżówka każdego dnia. Zanurz się.",
  dailyBody: "Darmowa codzienna krzyżówka i sudoku. Pochwal się czasem, nie zdradzając rozwiązania.",
  dailyCta: "Zagraj w dzisiejszą łamigłówkę",
  categories: "Kategorie",
  trending: "Teraz popularne",
  firstBatch: "Stworzone przez GameLake",
  featured: "POLECANE",
  seeAll: "Zobacz wszystkie",
  playNow: "Zagraj teraz",
  comingSoon: "Wkrótce",
  original: "ORYGINAŁ",
  comingSoonBody: "Ta gra jest w przygotowaniu. Działa na telefonie i komputerze, bez pobierania.",
  howToPlay: "Jak grać",
  backToGames: "Wróć do gier",
  footer: { about: "O nas", developers: "Dla deweloperów", privacy: "Prywatność", terms: "Regulamin", contact: "Kontakt", operated: "Prowadzone przez Escenders", cats: { board: "Gry planszowe", cards: "Gry karciane", puzzle: "Gry logiczne", word: "Gry słowne", arcade: "Gry zręcznościowe", io: "Gry io", idle: "Gry idle", couples: "Gry dla par" }, popular: "Popularne" },
  tabs: { home: "Start", browse: "Przeglądaj", daily: "Codziennie", myGames: "Moje gry", leaderboard: "Ranking", me: "Profil", together: "Znajomi" },
  install: {
    title: "Dodaj GameLake do ekranu głównego.",
    body: "Otwiera się jak aplikacja, bez sklepu.",
    button: "Dodaj",
    iosTitle: "Zainstaluj GameLake",
    iosSteps: ["W Safari stuknij Udostępnij", "Wybierz „Dodaj do ekranu początkowego”", "Stuknij Dodaj. GameLake jest już na twoim ekranie głównym"],
    close: "Gotowe",
    installed: "Zainstalowano",
  },
  metaTitle: "GameLake: darmowe gry online na każde urządzenie",
  metaDescription: "Graj za darmo na GameLake: pasjans, sudoku, saper, szachy, krzyżówki i wiele więcej. Na telefonie i komputerze, w przeglądarce albo offline.",
};

const it: Dictionary = {
  tagline: "Vieni a giocare sul lago.",
  heroBody: "Giochi gratis di logica, carte, parole e da tavolo. Gioca nel browser o scarica i tuoi preferiti e gioca offline.",
  searchPlaceholder: "Cerca giochi e guide",
  searchLabel: "Cerca giochi e guide",
  search: { games: "Giochi", guides: "Guide", noGames: "Nessun gioco trovato", daily: "Ogni giorno" },
  nav: { new: "Novità", daily: "Ogni giorno", board: "Da tavolo", myGames: "I miei giochi", together: "Amici" },
  getApp: "Installa l'app",
  dailyBadge: "SFIDA DEL GIORNO",
  dailyTitle: "Un nuovo cruciverba ogni giorno. Tuffati.",
  dailyBody: "Cruciverba e sudoku quotidiani, gratis. Condividi il tuo tempo senza svelare la soluzione.",
  dailyCta: "Gioca l'enigma di oggi",
  categories: "Categorie",
  trending: "I più giocati",
  firstBatch: "Creati da GameLake",
  featured: "IN EVIDENZA",
  seeAll: "Vedi tutti",
  playNow: "Gioca ora",
  comingSoon: "In arrivo",
  original: "ORIGINALE",
  comingSoonBody: "Questo gioco è in preparazione. Funziona su telefono e computer, senza scaricare nulla.",
  howToPlay: "Come si gioca",
  backToGames: "Torna ai giochi",
  footer: { about: "Chi siamo", developers: "Per sviluppatori", privacy: "Privacy", terms: "Termini", contact: "Contatti", operated: "Gestito da Escenders", cats: { board: "Giochi da tavolo", cards: "Giochi di carte", puzzle: "Giochi di logica", word: "Giochi di parole", arcade: "Giochi arcade", io: "Giochi io", idle: "Giochi idle", couples: "Giochi per coppie" }, popular: "Popolari" },
  tabs: { home: "Home", browse: "Sfoglia", daily: "Ogni giorno", myGames: "I miei giochi", leaderboard: "Classifica", me: "Profilo", together: "Amici" },
  install: {
    title: "Aggiungi GameLake alla schermata Home.",
    body: "Si apre come un'app, senza passare dallo store.",
    button: "Aggiungi",
    iosTitle: "Installa GameLake",
    iosSteps: ["In Safari tocca Condividi", "Scegli «Aggiungi alla schermata Home»", "Tocca Aggiungi. GameLake è sulla tua schermata Home"],
    close: "Fatto",
    installed: "Installata",
  },
  metaTitle: "GameLake: giochi online gratis per ogni dispositivo",
  metaDescription: "Gioca gratis su GameLake: solitario, sudoku, campo minato, scacchi, cruciverba e molto altro. Su telefono e computer, nel browser o offline.",
};

const ko: Dictionary = {
  tagline: "호숫가에서 함께 놀아요.",
  heroBody: "무료 퍼즐, 카드, 단어, 보드게임. 브라우저에서 바로 하거나, 좋아하는 게임을 내려받아 오프라인으로 즐기세요.",
  searchPlaceholder: "게임과 가이드 검색",
  searchLabel: "게임과 가이드 검색",
  search: { games: "게임", guides: "가이드", noGames: "찾은 게임이 없어요", daily: "데일리" },
  nav: { new: "새 게임", daily: "데일리", board: "보드게임", myGames: "내 게임", together: "친구" },
  getApp: "앱 받기",
  dailyBadge: "오늘의 퍼즐",
  dailyTitle: "매일 새로운 십자말풀이. 바로 시작해요.",
  dailyBody: "매일 무료 십자말풀이와 스도쿠. 정답을 알려 주지 않고 내 기록을 공유하세요.",
  dailyCta: "오늘의 퍼즐 하기",
  categories: "카테고리",
  trending: "지금 인기",
  firstBatch: "GameLake 오리지널",
  featured: "추천",
  seeAll: "모두 보기",
  playNow: "지금 하기",
  comingSoon: "곧 출시",
  original: "오리지널",
  comingSoonBody: "이 게임은 지금 만들고 있어요. 다운로드 없이 휴대폰과 데스크톱에서 부드럽게 즐길 수 있어요.",
  howToPlay: "게임 방법",
  backToGames: "게임 목록으로",
  footer: { about: "소개", developers: "개발자용", privacy: "개인정보처리방침", terms: "이용약관", contact: "문의", operated: "운영: Escenders", cats: { board: "보드게임", cards: "카드게임", puzzle: "퍼즐", word: "단어 게임", arcade: "아케이드", io: "io 게임", idle: "방치형 게임", couples: "커플 게임" }, popular: "인기" },
  tabs: { home: "홈", browse: "둘러보기", daily: "데일리", myGames: "내 게임", leaderboard: "리더보드", me: "나", together: "친구" },
  install: {
    title: "GameLake를 홈 화면에 추가하세요.",
    body: "앱처럼 열려요. 스토어는 필요 없어요.",
    button: "추가",
    iosTitle: "GameLake 설치",
    iosSteps: ["Safari에서 공유 버튼을 누르세요", "\"홈 화면에 추가\"를 고르세요", "추가를 누르면 GameLake가 홈 화면에 생겨요"],
    close: "완료",
    installed: "설치됨",
  },
  metaTitle: "GameLake: 어디서나 즐기는 무료 온라인 게임",
  metaDescription: "GameLake에서 무료 브라우저 게임을 즐기세요: 십자말풀이, 스도쿠, 지뢰찾기, 체스 등. 휴대폰이나 데스크톱에서, 브라우저 또는 오프라인으로 플레이하세요.",
};

const ja: Dictionary = {
  tagline: "さあ、湖のほとりで遊ぼう。",
  heroBody: "パズル、トランプ、言葉遊び、ボードゲームが無料で遊べます。ブラウザでそのまま遊べて、お気に入りはダウンロードしてオフラインでも楽しめます。",
  searchPlaceholder: "ゲームと攻略ガイドを検索",
  searchLabel: "ゲームと攻略ガイドを検索",
  search: { games: "ゲーム", guides: "攻略ガイド", noGames: "ゲームが見つかりません", daily: "デイリー" },
  nav: { new: "新着", daily: "デイリー", board: "ボードゲーム", myGames: "マイゲーム", together: "フレンド" },
  getApp: "アプリを入手",
  dailyBadge: "今日のパズル",
  dailyTitle: "毎日、新しいクロスワード。さっそく挑戦！",
  dailyBody: "無料のデイリークロスワードとナンプレ。答えをバラさずにタイムをシェアできます。",
  dailyCta: "今日のパズルを遊ぶ",
  categories: "カテゴリ",
  trending: "今話題のゲーム",
  firstBatch: "GameLakeオリジナル",
  featured: "注目",
  seeAll: "すべて見る",
  playNow: "今すぐ遊ぶ",
  comingSoon: "近日公開",
  original: "オリジナル",
  comingSoonBody: "このゲームは制作中です。ダウンロード不要で、スマホでもパソコンでもスムーズに遊べるようになります。",
  howToPlay: "遊び方",
  backToGames: "ゲーム一覧へ戻る",
  footer: { about: "GameLakeについて", developers: "開発者向け", privacy: "プライバシー", terms: "利用規約", contact: "お問い合わせ", operated: "運営：Escenders", cats: { board: "ボードゲーム", cards: "トランプゲーム", puzzle: "パズルゲーム", word: "言葉遊びゲーム", arcade: "アーケード", io: "ioゲーム", idle: "放置ゲーム", couples: "カップル向けゲーム" }, popular: "人気" },
  tabs: { home: "ホーム", browse: "探す", daily: "デイリー", myGames: "マイゲーム", leaderboard: "ランキング", me: "マイページ", together: "フレンド" },
  install: {
    title: "GameLakeをホーム画面に追加。",
    body: "アプリのように開けます。ストアは不要です。",
    button: "追加",
    iosTitle: "GameLakeをインストール",
    iosSteps: ["Safariの共有ボタンをタップ", "「ホーム画面に追加」を選択", "「追加」をタップすると、GameLakeがホーム画面に追加されます"],
    close: "完了",
    installed: "インストール済み",
  },
  metaTitle: "GameLake：無料オンラインゲームをどこでも",
  metaDescription: "GameLakeでクロスワード、ナンプレ、マインスイーパー、チェスなど無料のブラウザゲームが遊べます。スマホでもパソコンでも、ブラウザでもオフラインでも。",
};

const nl: Dictionary = {
  tagline: "Kom spelen aan het meer.",
  heroBody: "Gratis puzzels, kaart-, woord- en bordspellen. Speel in je browser, of download je favorieten om offline te spelen.",
  searchPlaceholder: "Zoek spellen en uitleg",
  searchLabel: "Zoek spellen en uitleg",
  search: { games: "Spellen", guides: "Uitleg", noGames: "Geen spellen gevonden", daily: "Dagelijks" },
  nav: { new: "Nieuw", daily: "Dagelijks", board: "Bordspellen", myGames: "Mijn spellen", together: "Vrienden" },
  getApp: "Download de app",
  dailyBadge: "DAGELIJKSE PUZZEL",
  dailyTitle: "Elke dag een nieuwe kruiswoordpuzzel. Duik erin.",
  dailyBody: "Gratis dagelijkse kruiswoordpuzzel en sudoku. Deel je tijd zonder de antwoorden te verklappen.",
  dailyCta: "Speel de puzzel van vandaag",
  categories: "Categorieën",
  trending: "Nu populair",
  firstBatch: "Gemaakt door GameLake",
  featured: "UITGELICHT",
  seeAll: "Alles bekijken",
  playNow: "Speel nu",
  comingSoon: "Binnenkort",
  original: "ORIGINEEL",
  comingSoonBody: "Dit spel is in de maak. Het speelt straks soepel op telefoon en desktop, zonder download.",
  howToPlay: "Zo speel je",
  backToGames: "Terug naar spellen",
  footer: { about: "Over ons", developers: "Voor ontwikkelaars", privacy: "Privacy", terms: "Voorwaarden", contact: "Contact", operated: "Beheerd door Escenders", cats: { board: "Bordspellen", cards: "Kaartspellen", puzzle: "Puzzels", word: "Woordspellen", arcade: "Arcade", io: "io games", idle: "Idle games", couples: "Voor koppels" }, popular: "Populair" },
  tabs: { home: "Home", browse: "Ontdek", daily: "Dagelijks", myGames: "Mijn spellen", leaderboard: "Ranglijst", me: "Ik", together: "Vrienden" },
  install: {
    title: "Zet GameLake op je beginscherm.",
    body: "Opent als een app, zonder appstore.",
    button: "Toevoegen",
    iosTitle: "GameLake installeren",
    iosSteps: ["Tik in Safari op de knop Deel", "Kies “Zet op beginscherm”", "Tik op Voeg toe. GameLake staat nu op je beginscherm"],
    close: "Klaar",
    installed: "Geïnstalleerd",
  },
  metaTitle: "GameLake: gratis online spelletjes, overal te spelen",
  metaDescription: "Speel gratis spelletjes op GameLake: kruiswoordpuzzel, sudoku, mijnenveger, schaken en meer. Op telefoon of computer, in je browser of offline.",
};

const sv: Dictionary = {
  tagline: "Kom och spela vid sjön.",
  heroBody: "Gratis pussel, kortspel, ordspel och brädspel. Spela i webbläsaren, eller ladda ner dina favoriter och spela offline.",
  searchPlaceholder: "Sök spel och guider",
  searchLabel: "Sök spel och guider",
  search: { games: "Spel", guides: "Guider", noGames: "Inga spel hittades", daily: "Dagligen" },
  nav: { new: "Nytt", daily: "Dagligen", board: "Brädspel", myGames: "Mina spel", together: "Vänner" },
  getApp: "Skaffa appen",
  dailyBadge: "DAGENS PUSSEL",
  dailyTitle: "Ett nytt korsord varje dag. Hoppa in.",
  dailyBody: "Gratis dagligt korsord och sudoku. Dela din tid utan att avslöja svaren.",
  dailyCta: "Spela dagens pussel",
  categories: "Kategorier",
  trending: "Populärt just nu",
  firstBatch: "Gjort av GameLake",
  featured: "UTVALT",
  seeAll: "Visa alla",
  playNow: "Spela nu",
  comingSoon: "Kommer snart",
  original: "ORIGINAL",
  comingSoonBody: "Det här spelet är under utveckling. Det kommer att fungera smidigt på mobil och dator, utan nedladdning.",
  howToPlay: "Så spelar du",
  backToGames: "Tillbaka till spelen",
  footer: { about: "Om oss", developers: "För utvecklare", privacy: "Integritet", terms: "Villkor", contact: "Kontakt", operated: "Drivs av Escenders", cats: { board: "Brädspel", cards: "Kortspel", puzzle: "Pusselspel", word: "Ordspel", arcade: "Arkadspel", io: "io-spel", idle: "Idle games", couples: "Spel för par" }, popular: "Populärt" },
  tabs: { home: "Hem", browse: "Utforska", daily: "Dagligen", myGames: "Mina spel", leaderboard: "Topplista", me: "Jag", together: "Vänner" },
  install: {
    title: "Lägg till GameLake på hemskärmen.",
    body: "Öppnas som en app, ingen butik behövs.",
    button: "Lägg till",
    iosTitle: "Installera GameLake",
    iosSteps: ["Tryck på Dela-knappen i Safari", "Välj ”Lägg till på hemskärmen”", "Tryck på Lägg till. Nu finns GameLake på din hemskärm"],
    close: "Klart",
    installed: "Installerad",
  },
  metaTitle: "GameLake: gratis onlinespel att spela var som helst",
  metaDescription: "Spela gratis webbläsarspel på GameLake: korsord, sudoku, minröj, schack och mer. Spela på mobil eller dator, i webbläsaren eller offline.",
};

export const dictionaries: Record<Locale, Dictionary> = { en, es, pt, tr, fr, de, pl, it, nl, sv, ja, ko };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
