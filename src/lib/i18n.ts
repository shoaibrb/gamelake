export const locales = ["en", "es", "pt", "tr", "fr", "de"] as const;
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
};

/** BCP-47 tags used for <html lang> and hreflang. */
export const hreflang: Record<Locale, string> = {
  en: "en",
  es: "es",
  pt: "pt-BR",
  tr: "tr",
  fr: "fr",
  de: "de",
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
  searchPlaceholder: string;
  searchLabel: string;
  nav: { new: string; daily: string; board: string; myGames: string };
  getApp: string;
  dailyBadge: string;
  dailyTitle: string;
  dailyBody: string;
  dailyCta: string;
  categories: string;
  trending: string;
  firstBatch: string;
  seeAll: string;
  playNow: string;
  comingSoon: string;
  comingSoonBody: string;
  howToPlay: string;
  backToGames: string;
  footer: { about: string; developers: string; privacy: string; terms: string; contact: string };
  metaTitle: string;
  metaDescription: string;
};

const en: Dictionary = {
  tagline: "No downloads. No waiting. Just dive in.",
  searchPlaceholder: "Search games",
  searchLabel: "Search games",
  nav: { new: "New", daily: "Daily", board: "Board games", myGames: "My games" },
  getApp: "Get the app",
  dailyBadge: "DAILY PUZZLE",
  dailyTitle: "A new crossword every day. Dive in.",
  dailyBody: "Free daily crossword and sudoku. Share your time without spoiling the answers.",
  dailyCta: "Play today's puzzle",
  categories: "Categories",
  trending: "Trending now",
  firstBatch: "GameLake originals",
  seeAll: "See all",
  playNow: "Play now",
  comingSoon: "Coming soon",
  comingSoonBody: "This game is being built. It will play smoothly on phone and desktop, with no download.",
  howToPlay: "How to play",
  backToGames: "Back to games",
  footer: { about: "About", developers: "For developers", privacy: "Privacy", terms: "Terms", contact: "Contact" },
  metaTitle: "GameLake: free online games, no downloads",
  metaDescription: "Play free browser games on GameLake: crossword, sudoku, minesweeper, chess and more. Works on phone and desktop, no download needed.",
};

const es: Dictionary = {
  tagline: "Sin descargas. Sin esperas. Solo sumérgete.",
  searchPlaceholder: "Buscar juegos",
  searchLabel: "Buscar juegos",
  nav: { new: "Nuevos", daily: "Diarios", board: "Juegos de mesa", myGames: "Mis juegos" },
  getApp: "Instalar app",
  dailyBadge: "PUZZLE DIARIO",
  dailyTitle: "Un crucigrama nuevo cada día. Sumérgete.",
  dailyBody: "Crucigrama y sudoku diarios gratis. Comparte tu tiempo sin revelar las respuestas.",
  dailyCta: "Jugar el puzzle de hoy",
  categories: "Categorías",
  trending: "Populares ahora",
  firstBatch: "Originales de GameLake",
  seeAll: "Ver todos",
  playNow: "Jugar ahora",
  comingSoon: "Muy pronto",
  comingSoonBody: "Estamos creando este juego. Funcionará en el móvil y en el ordenador, sin descargas.",
  howToPlay: "Cómo jugar",
  backToGames: "Volver a los juegos",
  footer: { about: "Acerca de", developers: "Desarrolladores", privacy: "Privacidad", terms: "Términos", contact: "Contacto" },
  metaTitle: "GameLake: juegos online gratis, sin descargas",
  metaDescription: "Juega gratis en GameLake: crucigramas, sudoku, buscaminas, ajedrez y más. En el móvil y el ordenador, sin descargar nada.",
};

const pt: Dictionary = {
  tagline: "Sem downloads. Sem espera. É só mergulhar.",
  searchPlaceholder: "Buscar jogos",
  searchLabel: "Buscar jogos",
  nav: { new: "Novos", daily: "Diários", board: "Jogos de tabuleiro", myGames: "Meus jogos" },
  getApp: "Instalar app",
  dailyBadge: "DESAFIO DIÁRIO",
  dailyTitle: "Palavras cruzadas novas todo dia. Mergulhe.",
  dailyBody: "Palavras cruzadas e sudoku diários grátis. Compartilhe seu tempo sem entregar as respostas.",
  dailyCta: "Jogar o desafio de hoje",
  categories: "Categorias",
  trending: "Em alta agora",
  firstBatch: "Originais GameLake",
  seeAll: "Ver todos",
  playNow: "Jogar agora",
  comingSoon: "Em breve",
  comingSoonBody: "Este jogo está sendo criado. Vai rodar no celular e no computador, sem download.",
  howToPlay: "Como jogar",
  backToGames: "Voltar aos jogos",
  footer: { about: "Sobre", developers: "Para desenvolvedores", privacy: "Privacidade", terms: "Termos", contact: "Contato" },
  metaTitle: "GameLake: jogos online grátis, sem download",
  metaDescription: "Jogue grátis no GameLake: palavras cruzadas, sudoku, campo minado, xadrez e mais. No celular e no computador, sem baixar nada.",
};

const tr: Dictionary = {
  tagline: "İndirme yok. Bekleme yok. Hemen dal.",
  searchPlaceholder: "Oyun ara",
  searchLabel: "Oyun ara",
  nav: { new: "Yeni", daily: "Günlük", board: "Masa oyunları", myGames: "Oyunlarım" },
  getApp: "Uygulamayı yükle",
  dailyBadge: "GÜNLÜK BULMACA",
  dailyTitle: "Her gün yeni bir bulmaca. Hemen dal.",
  dailyBody: "Ücretsiz günlük bulmaca ve sudoku. Cevapları vermeden süreni paylaş.",
  dailyCta: "Bugünün bulmacasını oyna",
  categories: "Kategoriler",
  trending: "Şu an popüler",
  firstBatch: "GameLake oyunları",
  seeAll: "Tümünü gör",
  playNow: "Hemen oyna",
  comingSoon: "Çok yakında",
  comingSoonBody: "Bu oyun hazırlanıyor. Telefonda ve bilgisayarda, indirmeden oynanacak.",
  howToPlay: "Nasıl oynanır",
  backToGames: "Oyunlara dön",
  footer: { about: "Hakkında", developers: "Geliştiriciler", privacy: "Gizlilik", terms: "Koşullar", contact: "İletişim" },
  metaTitle: "GameLake: ücretsiz online oyunlar, indirmeden oyna",
  metaDescription: "GameLake'te ücretsiz oyna: bulmaca, sudoku, mayın tarlası, satranç ve daha fazlası. Telefonda ve bilgisayarda, indirmeden.",
};

const fr: Dictionary = {
  tagline: "Pas de téléchargement. Pas d'attente. Plongez.",
  searchPlaceholder: "Rechercher un jeu",
  searchLabel: "Rechercher un jeu",
  nav: { new: "Nouveautés", daily: "Du jour", board: "Jeux de société", myGames: "Mes jeux" },
  getApp: "Installer l'app",
  dailyBadge: "GRILLE DU JOUR",
  dailyTitle: "Des mots croisés chaque jour. Plongez.",
  dailyBody: "Mots croisés et sudoku du jour gratuits. Partagez votre temps sans dévoiler les réponses.",
  dailyCta: "Jouer la grille du jour",
  categories: "Catégories",
  trending: "Tendances",
  firstBatch: "Les originaux GameLake",
  seeAll: "Tout voir",
  playNow: "Jouer",
  comingSoon: "Bientôt disponible",
  comingSoonBody: "Ce jeu est en préparation. Il fonctionnera sur mobile et sur ordinateur, sans téléchargement.",
  howToPlay: "Comment jouer",
  backToGames: "Retour aux jeux",
  footer: { about: "À propos", developers: "Développeurs", privacy: "Confidentialité", terms: "Conditions", contact: "Contact" },
  metaTitle: "GameLake : jeux en ligne gratuits, sans téléchargement",
  metaDescription: "Jouez gratuitement sur GameLake : mots croisés, sudoku, démineur, échecs et plus. Sur mobile et ordinateur, sans rien télécharger.",
};

const de: Dictionary = {
  tagline: "Kein Download. Kein Warten. Einfach eintauchen.",
  searchPlaceholder: "Spiele suchen",
  searchLabel: "Spiele suchen",
  nav: { new: "Neu", daily: "Täglich", board: "Brettspiele", myGames: "Meine Spiele" },
  getApp: "App installieren",
  dailyBadge: "TAGESRÄTSEL",
  dailyTitle: "Jeden Tag ein neues Kreuzworträtsel. Eintauchen.",
  dailyBody: "Kostenloses tägliches Kreuzworträtsel und Sudoku. Teile deine Zeit, ohne die Lösung zu verraten.",
  dailyCta: "Heutiges Rätsel spielen",
  categories: "Kategorien",
  trending: "Gerade beliebt",
  firstBatch: "GameLake-Originale",
  seeAll: "Alle ansehen",
  playNow: "Jetzt spielen",
  comingSoon: "Bald verfügbar",
  comingSoonBody: "Dieses Spiel ist in Arbeit. Es läuft auf Handy und Computer, ohne Download.",
  howToPlay: "So wird gespielt",
  backToGames: "Zurück zu den Spielen",
  footer: { about: "Über uns", developers: "Für Entwickler", privacy: "Datenschutz", terms: "Nutzungsbedingungen", contact: "Kontakt" },
  metaTitle: "GameLake: kostenlose Online-Spiele ohne Download",
  metaDescription: "Spiele kostenlos auf GameLake: Kreuzworträtsel, Sudoku, Minesweeper, Schach und mehr. Auf Handy und Computer, ohne Download.",
};

export const dictionaries: Record<Locale, Dictionary> = { en, es, pt, tr, fr, de };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
