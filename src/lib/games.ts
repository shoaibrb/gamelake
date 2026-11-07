import type { Locale } from "./i18n";
import { coupleGames, coupleIds } from "./coupleGames";

export type GameArt =
  | "crossword"
  | "sudoku"
  | "minesweeper"
  | "chess"
  | "snake"
  | "tictactoe"
  | "wordsearch"
  | "connect4"
  | "solitaire"
  | "spider"
  | "freecell"
  | "mahjong"
  | "2048"
  | "battleship"
  | "bubbleshooter"
  | "blockpuzzle"
  | "checkers"
  | "jigsaw"
  | "wordguess"
  | "reversi"
  | "ludo"
  | "watersort"
  | "rivercrossing"
  | "nonograms"
  | "dominoes"
  | "spacerocks"
  | "minigolf"
  | "brickbreaker"
  | "pinball"
  | "whackamole"
  | "airhockey"
  | "dinorun"
  | "pingpong"
  | "mancala"
  | "scramble"
  | "groups"
  | "hearts"
  | "spades"
  | "belote"
  | "pyramid"
  | "chinesecheckers"
  | "batak"
  | "farkle"
  | "okey"
  | "wordladder"
  | "golf"
  | "tripeaks"
  | "backgammon"
  | "hangman"
  | "yatzy"
  | "dotsandboxes"
  | "cribbage"
  | "memory"
  | "pinochle"
  | "shutthebox"
  | "morris"
  | "truco"
  | "thisorthat"
  | "redgreen"
  | "wouldyourather"
  | "knowme"
  | "neverhaveiever"
  | "hottakes"
  | "lovelanguage"
  | "fallinlove"
  | "deepquestions"
  | "datenight"
  | "truthordare"
  | "flirty"
  | "longdistance"
  | "firstdate"
  | "mostlikely"
  | "memories";

export type Category = "puzzle" | "word" | "board" | "cards" | "arcade" | "couples";

/** Games that have a cover at /public/covers/<art>.webp (drawn by scripts/covers). */
export const coversAvailable: ReadonlySet<GameArt> = new Set<GameArt>([
  "crossword", "sudoku", "minesweeper", "chess", "snake", "tictactoe", "wordsearch", "connect4",
  "solitaire", "spider", "freecell", "mahjong", "2048", "battleship", "bubbleshooter", "blockpuzzle",
  "checkers", "jigsaw", "wordguess", "reversi", "ludo", "watersort", "nonograms", "dominoes",
  "spacerocks",
  "rivercrossing",
  "minigolf",
  "brickbreaker",
  "pinball",
  "whackamole",
  "airhockey",
  "dinorun",
  "pingpong",
  "mancala",
  "scramble",
  "groups",
  "hearts",
  "spades",
  "pyramid",
  "belote",
  "chinesecheckers",
  "batak",
  "farkle",
  "okey",
  "wordladder",
  "golf",
  "tripeaks",
  "backgammon",
  "hangman",
  "yatzy",
  "dotsandboxes",
  "cribbage",
  "memory",
  "pinochle",
  "shutthebox",
  "morris",
  "truco",
  "thisorthat",
  ...coupleIds,
]);

export function coverUrl(art: GameArt): string | null {
  return coversAvailable.has(art) ? `/covers/${art}.webp` : null;
}

/** Covers are drawn square at this size (scripts/covers). */
export const COVER_PX = 720;

/** Alt text for a game's cover picture, in the page's language. */
export function coverAlt(locale: Locale, name: string): string {
  switch (locale) {
    case "es":
      return `Portada del juego ${name}`;
    case "pt":
      return `Capa do jogo ${name}`;
    case "tr":
      return `${name} oyununun kapak resmi`;
    case "fr":
      return `Illustration du jeu ${name}`;
    case "de":
      return `Titelbild des Spiels ${name}`;
    default:
      return `${name} game cover`;
  }
}

/** The cover as page metadata (og:image and twitter card), or nothing for a game without one. */
export function coverImage(game: Game, locale: Locale) {
  const url = coverUrl(game.art);
  return url ? { url, width: COVER_PX, height: COVER_PX, alt: coverAlt(locale, game.name[locale]) } : undefined;
}

export type Game = {
  id: string;
  art: GameArt;
  category: Category;
  daily?: boolean;
  /** Plays by the classic, original rules (shown as an "Original" badge). */
  original?: true;
  /** Localized display name. */
  name: Record<Locale, string>;
  /** Localized URL slug, matching the main search term in each language. */
  slug: Record<Locale, string>;
  /** One-line pitch shown on cards and game pages. */
  blurb: Record<Locale, string>;
  /**
   * Can other sites embed it (Embed button, /embed/<id>/ page with the GameLake bar)?
   * Every game we build is embeddable; games pulled from distributors set this to false.
   */
  embeddable?: boolean;
  /** Contributed games: the maker's name and link, shown on the game page and in the About page credits. */
  credit?: { name: string; url?: string };
};

/**
 * First batch of GameLake originals, chosen from Ahrefs keyword research
 * (high volume, KD 30 or less across the launch markets). Slugs follow the
 * local search term, e.g. /es/juegos/buscaminas.
 */
export const games: Game[] = [
  {
    id: "crossword",
    art: "crossword",
    category: "word",
    daily: true,
    name: { en: "Daily Crossword", es: "Crucigrama diario", pt: "Palavras Cruzadas", tr: "Günlük Bulmaca", fr: "Mots croisés", de: "Kreuzworträtsel" },
    slug: { en: "crossword", es: "crucigrama", pt: "palavras-cruzadas", tr: "bulmaca", fr: "mots-croises", de: "kreuzwortraetsel" },
    blurb: {
      en: "A fresh mini crossword every day.",
      es: "Un crucigrama nuevo cada día.",
      pt: "Palavras cruzadas novas todo dia.",
      tr: "Her gün yeni bir bulmaca.",
      fr: "Une nouvelle grille chaque jour.",
      de: "Jeden Tag ein neues Rätsel.",
    },
  },
  {
    id: "solitaire",
    art: "solitaire",
    category: "cards",
    original: true,
    daily: true,
    name: { en: "Solitaire", es: "Solitario", pt: "Paciência", tr: "Solitaire", fr: "Solitaire", de: "Solitär" },
    slug: { en: "solitaire", es: "solitario", pt: "paciencia", tr: "solitaire", fr: "solitaire", de: "solitaer" },
    blurb: {
      en: "Classic Klondike. Every deal can be won.",
      es: "Solitario clásico. Todas las manos tienen solución.",
      pt: "Paciência clássica. Toda mão tem solução.",
      tr: "Klasik Klondike. Her el kazanılabilir.",
      fr: "Le Klondike classique. Chaque donne est gagnable.",
      de: "Klassisches Klondike. Jedes Spiel ist lösbar.",
    },
  },
  {
    id: "spider",
    art: "spider",
    category: "cards",
    daily: true,
    original: true,
    name: { en: "Spider Solitaire", es: "Solitario Spider", pt: "Paciência Spider", tr: "Spider Solitaire", fr: "Spider Solitaire", de: "Spider Solitär" },
    slug: { en: "spider-solitaire", es: "solitario-spider", pt: "paciencia-spider", tr: "spider-solitaire", fr: "spider-solitaire", de: "spider-solitaer" },
    blurb: {
      en: "Two decks, ten columns, 1, 2 or 4 suits.",
      es: "Dos barajas, diez columnas, 1, 2 o 4 palos.",
      pt: "Dois baralhos, dez colunas, 1, 2 ou 4 naipes.",
      tr: "İki deste, on sütun, 1, 2 ya da 4 tür.",
      fr: "Deux jeux, dix colonnes, 1, 2 ou 4 couleurs.",
      de: "Zwei Decks, zehn Spalten, 1, 2 oder 4 Farben.",
    },
  },
  {
    id: "freecell",
    art: "freecell",
    category: "cards",
    daily: true,
    original: true,
    name: { en: "FreeCell", es: "FreeCell (Carta Blanca)", pt: "FreeCell", tr: "FreeCell", fr: "FreeCell", de: "FreeCell" },
    slug: { en: "freecell", es: "solitario-carta-blanca", pt: "freecell", tr: "freecell", fr: "freecell", de: "freecell" },
    blurb: {
      en: "Every card face up. Pure strategy.",
      es: "Todas las cartas a la vista. Pura estrategia.",
      pt: "Todas as cartas à vista. Pura estratégia.",
      tr: "Bütün kartlar açık. Tamamen strateji.",
      fr: "Toutes les cartes visibles. Pure stratégie.",
      de: "Alle Karten offen. Reine Strategie.",
    },
  },
  {
    id: "mahjong",
    art: "mahjong",
    category: "puzzle",
    daily: true,
    name: { en: "Mahjong Solitaire", es: "Mahjong", pt: "Mahjong", tr: "Mahjong", fr: "Mahjong", de: "Mahjong" },
    slug: { en: "mahjong-solitaire", es: "mahjong", pt: "mahjong", tr: "mahjong", fr: "mahjong", de: "mahjong" },
    blurb: {
      en: "Match pairs of free tiles. Every board can be cleared.",
      es: "Empareja fichas libres. Todos los tableros tienen solución.",
      pt: "Combine pares de peças livres. Todo tabuleiro tem solução.",
      tr: "Serbest taşları eşleştir. Her tahta temizlenebilir.",
      fr: "Associez les tuiles libres. Chaque plateau peut être terminé.",
      de: "Finde Paare freier Steine. Jedes Brett ist lösbar.",
    },
  },
  {
    id: "jigsaw",
    art: "jigsaw",
    category: "puzzle",
    daily: true,
    name: { en: "Jigsaw Puzzles", es: "Rompecabezas", pt: "Quebra-cabeça", tr: "Yapboz", fr: "Puzzle", de: "Puzzle" },
    slug: { en: "jigsaw-puzzles", es: "rompecabezas", pt: "quebra-cabeca", tr: "yapboz", fr: "puzzle-en-ligne", de: "puzzle-spiele" },
    blurb: {
      en: "Drag real jigsaw pieces into place. Easy to Hard, plus a daily.",
      es: "Arrastra piezas de verdad a su sitio. De fácil a difícil, con diario.",
      pt: "Arraste peças de verdade para o lugar. Do fácil ao difícil, com diário.",
      tr: "Gerçek yapboz parçalarını yerine sürükle. Kolaydan zora, günlük de var.",
      fr: "Placez de vraies pièces de puzzle. De facile à difficile, avec le puzzle du jour.",
      de: "Echte Puzzleteile an ihren Platz ziehen. Leicht bis schwer, mit Tagespuzzle.",
    },
  },
  {
    id: "2048",
    art: "2048",
    category: "puzzle",
    original: true,
    daily: true,
    name: { en: "2048", es: "2048", pt: "2048", tr: "2048", fr: "2048", de: "2048" },
    slug: { en: "2048", es: "2048", pt: "2048", tr: "2048", fr: "2048", de: "2048" },
    blurb: {
      en: "Slide, merge, reach 2048.",
      es: "Desliza, une y llega a 2048.",
      pt: "Deslize, junte e chegue a 2048.",
      tr: "Kaydır, birleştir, 2048'e ulaş.",
      fr: "Glissez, fusionnez, atteignez 2048.",
      de: "Schieben, verschmelzen, 2048 erreichen.",
    },
  },
  {
    id: "blockpuzzle",
    art: "blockpuzzle",
    category: "puzzle",
    daily: true,
    name: { en: "Block Puzzle", es: "Block Puzzle", pt: "Jogo de Blocos", tr: "Blok Oyunu", fr: "Block Puzzle", de: "Block Puzzle" },
    slug: { en: "block-puzzle", es: "block-puzzle", pt: "jogo-de-blocos", tr: "blok-oyunu", fr: "block-puzzle", de: "block-puzzle" },
    blurb: {
      en: "Drag blocks, fill lines, clear the pond.",
      es: "Arrastra bloques, llena líneas y limpia el estanque.",
      pt: "Arraste blocos, complete linhas e limpe a lagoa.",
      tr: "Blokları sürükle, çizgileri doldur, göleti temizle.",
      fr: "Glissez des blocs, remplissez des lignes, videz la mare.",
      de: "Blöcke ziehen, Reihen füllen, den Teich leeren.",
    },
  },
  {
    id: "nonograms",
    art: "nonograms",
    category: "puzzle",
    daily: true,
    name: { en: "Nonograms", es: "Nonogramas", pt: "Nonograma", tr: "Nonogram", fr: "Logimage", de: "Nonogramm" },
    slug: { en: "nonograms", es: "nonogramas", pt: "nonograma", tr: "nonogram", fr: "logimage", de: "nonogramm" },
    blurb: {
      en: "Use the number clues to paint a hidden picture.",
      es: "Usa las pistas numéricas para pintar un dibujo oculto.",
      pt: "Use as pistas de números para pintar um desenho escondido.",
      tr: "Sayı ipuçlarıyla gizli resmi boya.",
      fr: "Suivez les nombres pour révéler un dessin caché.",
      de: "Mit Zahlenhinweisen ein verstecktes Bild malen.",
    },
  },
  {
    id: "sudoku",
    art: "sudoku",
    category: "puzzle",
    daily: true,
    name: { en: "Sudoku", es: "Sudoku", pt: "Sudoku", tr: "Sudoku", fr: "Sudoku", de: "Sudoku" },
    slug: { en: "sudoku", es: "sudoku", pt: "sudoku", tr: "sudoku", fr: "sudoku", de: "sudoku" },
    blurb: {
      en: "Easy to expert, plus a daily board.",
      es: "De fácil a experto, con tablero diario.",
      pt: "Do fácil ao expert, com desafio diário.",
      tr: "Kolaydan uzmana, günlük tahtayla.",
      fr: "De facile à expert, avec la grille du jour.",
      de: "Von leicht bis Experte, mit Tagesrätsel.",
    },
  },
  {
    id: "minesweeper",
    art: "minesweeper",
    category: "puzzle",
    daily: true,
    original: true,
    name: { en: "Minesweeper", es: "Buscaminas", pt: "Campo Minado", tr: "Mayın Tarlası", fr: "Démineur", de: "Minesweeper" },
    slug: { en: "minesweeper", es: "buscaminas", pt: "campo-minado", tr: "mayin-tarlasi", fr: "demineur", de: "minesweeper" },
    blurb: {
      en: "The classic, rebuilt for touch screens.",
      es: "El clásico, rehecho para pantallas táctiles.",
      pt: "O clássico, refeito para telas de toque.",
      tr: "Klasik oyun, dokunmatik ekrana göre yenilendi.",
      fr: "Le classique, repensé pour le tactile.",
      de: "Der Klassiker, neu gebaut für Touchscreens.",
    },
  },
  {
    id: "chess",
    art: "chess",
    category: "board",
    name: { en: "Chess", es: "Ajedrez", pt: "Xadrez", tr: "Satranç", fr: "Échecs", de: "Schach" },
    slug: { en: "chess", es: "ajedrez", pt: "xadrez", tr: "satranc", fr: "echecs", de: "schach" },
    blurb: {
      en: "Play the bot from Easy to Hard, or a friend.",
      es: "Juega contra la computadora o un amigo.",
      pt: "Jogue contra o computador ou um amigo.",
      tr: "Bilgisayara ya da bir arkadaşına karşı oyna.",
      fr: "Jouez contre l'ordinateur ou un ami.",
      de: "Spiele gegen den Computer oder einen Freund.",
    },
  },
  {
    id: "checkers",
    art: "checkers",
    category: "board",
    name: { en: "Checkers", es: "Damas", pt: "Damas", tr: "Dama", fr: "Jeu de dames", de: "Dame" },
    slug: { en: "checkers", es: "damas", pt: "jogo-de-damas", tr: "dama", fr: "jeu-de-dames", de: "dame-spiel" },
    blurb: {
      en: "Jump, crown and clear the board. Bot or friend.",
      es: "Salta, corona y limpia el tablero. Bot o amigo.",
      pt: "Pule, vire dama e limpe o tabuleiro. Bot ou amigo.",
      tr: "Atla, dama çıkar, tahtayı temizle. Bot ya da arkadaş.",
      fr: "Sautez, allez à dame et videz le damier.",
      de: "Springen, Dame werden, Brett leeren. Bot oder Freund.",
    },
  },
  {
    id: "dominoes",
    art: "dominoes",
    category: "board",
    name: { en: "Dominoes", es: "Dominó", pt: "Dominó", tr: "Domino", fr: "Dominos", de: "Domino" },
    slug: { en: "dominoes", es: "domino", pt: "domino", tr: "domino", fr: "dominos", de: "domino-spiel" },
    blurb: {
      en: "Match the ends, empty your hand, beat Hops to 100.",
      es: "Casa las puntas, vacía tu mano y gánale a Hops.",
      pt: "Combine as pontas, bata e vença o Hops.",
      tr: "Uçları eşleştir, elini bitir, Hops'u yen.",
      fr: "Assortissez les bouts, videz votre main, battez Hops.",
      de: "Enden anlegen, Hand leeren, Hops schlagen.",
    },
  },
  {
    id: "snake",
    art: "snake",
    category: "arcade",
    original: true,
    name: { en: "Snake", es: "Snake", pt: "Jogo da Cobrinha", tr: "Yılan Oyunu", fr: "Jeu du serpent", de: "Snake" },
    slug: { en: "snake-game", es: "snake", pt: "jogo-da-cobrinha", tr: "yilan-oyunu", fr: "jeu-du-serpent", de: "snake" },
    blurb: {
      en: "Swipe to steer. How long can you grow?",
      es: "Desliza para girar. ¿Hasta dónde llegarás?",
      pt: "Deslize para virar. Até onde você chega?",
      tr: "Kaydırarak yönlendir. Ne kadar uzayabilirsin?",
      fr: "Glissez pour tourner. Jusqu'où irez-vous ?",
      de: "Wische zum Lenken. Wie lang wirst du?",
    },
  },
  {
    id: "bubbleshooter",
    art: "bubbleshooter",
    category: "arcade",
    original: true,
    daily: true,
    name: { en: "Bubble Shooter", es: "Bubble Shooter", pt: "Bubble Shooter", tr: "Balon Patlatma", fr: "Bubble Shooter", de: "Bubble Shooter" },
    slug: { en: "bubble-shooter", es: "bubble-shooter", pt: "bubble-shooter", tr: "balon-patlatma", fr: "bubble-shooter", de: "bubble-shooter" },
    blurb: {
      en: "Aim, bounce and pop three of a colour.",
      es: "Apunta, rebota y explota tres del mismo color.",
      pt: "Mire, quique e estoure três da mesma cor.",
      tr: "Nişan al, sektir, aynı renkten üçünü patlat.",
      fr: "Visez, rebondissez, éclatez trois bulles pareilles.",
      de: "Zielen, abprallen, drei gleiche platzen lassen.",
    },
  },
  {
    id: "watersort",
    art: "watersort",
    category: "puzzle",
    daily: true,
    name: { en: "Water Sort", es: "Ordenar colores", pt: "Water Sort", tr: "Su Sıralama", fr: "Water Sort", de: "Water Sort" },
    slug: { en: "water-sort", es: "ordenar-colores", pt: "water-sort", tr: "water-sort", fr: "water-sort", de: "water-sort" },
    blurb: {
      en: "Pour coloured water until every jar is one colour.",
      es: "Vierte agua de colores hasta que cada frasco sea de un color.",
      pt: "Despeje água colorida até cada pote ter uma só cor.",
      tr: "Her kavanoz tek renk olana kadar renkli suyu dök.",
      fr: "Versez l'eau colorée jusqu'à un bocal par couleur.",
      de: "Gieß farbiges Wasser, bis jedes Glas einfarbig ist.",
    },
  },
  {
    id: "rivercrossing",
    art: "rivercrossing",
    category: "puzzle",
    daily: true,
    name: { en: "River Crossing", es: "Cruzar el río", pt: "Travessia do Rio", tr: "Nehri Geç", fr: "Traversée du fleuve", de: "Flussüberquerung" },
    slug: { en: "river-crossing", es: "cruzar-el-rio", pt: "travessia-do-rio", tr: "nehri-gec", fr: "traversee-du-fleuve", de: "flussueberquerung" },
    blurb: {
      en: "Row foxes and chickens across the river without anyone being eaten.",
      es: "Cruza zorros y gallinas el río sin que nadie se coma a nadie.",
      pt: "Atravesse raposas e galinhas o rio sem que ninguém seja comido.",
      tr: "Tilkileri ve tavukları kimse yenmeden nehrin karşısına geçir.",
      fr: "Faites traverser renards et poules sans que personne soit mangé.",
      de: "Bring Füchse und Hühner über den Fluss, ohne dass jemand gefressen wird.",
    },
  },
  {
    id: "tictactoe",
    art: "tictactoe",
    category: "board",
    name: { en: "Tic-Tac-Toe", es: "Tres en raya", pt: "Jogo da Velha", tr: "XOX", fr: "Morpion", de: "Tic Tac Toe" },
    slug: { en: "tic-tac-toe", es: "tres-en-raya", pt: "jogo-da-velha", tr: "xox", fr: "morpion", de: "tic-tac-toe" },
    blurb: {
      en: "Beat the bot or a friend on one screen.",
      es: "Gana a la computadora o a un amigo.",
      pt: "Vença o computador ou um amigo.",
      tr: "Bilgisayarı ya da arkadaşını yen.",
      fr: "Battez l'ordinateur ou un ami.",
      de: "Schlage den Computer oder einen Freund.",
    },
  },
  {
    id: "wordguess",
    art: "wordguess",
    category: "word",
    daily: true,
    name: { en: "Word Guess", es: "Adivina la palabra", pt: "Adivinhe a Palavra", tr: "Kelime Tahmin", fr: "Mot mystère", de: "Wörter raten" },
    slug: { en: "word-guess", es: "adivina-la-palabra", pt: "adivinhe-a-palavra", tr: "kelime-tahmin", fr: "mot-mystere", de: "woerter-raten" },
    blurb: {
      en: "Guess the hidden 5-letter word in 6 tries.",
      es: "Adivina la palabra de 5 letras en 6 intentos.",
      pt: "Adivinhe a palavra de 5 letras em 6 tentativas.",
      tr: "Gizli 5 harfli kelimeyi 6 denemede bul.",
      fr: "Trouvez le mot de 5 lettres en 6 essais.",
      de: "Errate das Wort mit 5 Buchstaben in 6 Versuchen.",
    },
  },
  {
    id: "wordsearch",
    art: "wordsearch",
    category: "word",
    daily: true,
    name: { en: "Word Search", es: "Sopa de letras", pt: "Caça-Palavras", tr: "Kelime Avı", fr: "Mots mêlés", de: "Wortsuche" },
    slug: { en: "word-search", es: "sopa-de-letras", pt: "caca-palavras", tr: "kelime-avi", fr: "mots-meles", de: "wortsuche" },
    blurb: {
      en: "Find every hidden word. Drag to select.",
      es: "Encuentra todas las palabras ocultas.",
      pt: "Encontre todas as palavras escondidas.",
      tr: "Gizli kelimelerin hepsini bul.",
      fr: "Trouvez tous les mots cachés.",
      de: "Finde alle versteckten Wörter.",
    },
  },
  {
    id: "scramble",
    art: "scramble",
    category: "word",
    daily: true,
    name: { en: "Word Scramble", es: "Palabras desordenadas", pt: "Anagramas", tr: "Anagram", fr: "Mots mélangés", de: "Buchstabensalat" },
    slug: { en: "word-scramble", es: "palabras-desordenadas", pt: "anagramas", tr: "anagram", fr: "mots-melanges", de: "buchstabensalat" },
    blurb: {
      en: "Put the muddled letters back in order to spell each word.",
      es: "Ordena las letras revueltas para formar cada palabra.",
      pt: "Coloque as letras embaralhadas em ordem e forme cada palavra.",
      tr: "Karışık harfleri sıraya koy, her kelimeyi bul.",
      fr: "Remettez les lettres dans l'ordre pour retrouver chaque mot.",
      de: "Bring die durcheinandergewirbelten Buchstaben in die richtige Reihenfolge.",
    },
  },
  {
    id: "groups",
    art: "groups",
    category: "word",
    daily: true,
    name: { en: "Word Groups", es: "Agrupar palabras", pt: "Agrupar Palavras", tr: "Kelime Grupları", fr: "Groupes de mots", de: "Wortgruppen" },
    slug: { en: "word-grouping-game", es: "agrupar-palabras", pt: "agrupar-palavras", tr: "kelime-gruplari", fr: "groupes-de-mots", de: "wortgruppen" },
    blurb: {
      en: "Sort 16 words into 4 hidden groups. Four mistakes allowed.",
      es: "Ordena 16 palabras en 4 grupos ocultos. Tienes cuatro errores.",
      pt: "Separe 16 palavras em 4 grupos escondidos. Você tem quatro erros.",
      tr: "16 kelimeyi 4 gizli gruba ayır. Dört hata hakkın var.",
      fr: "Classez 16 mots en 4 groupes cachés. Quatre erreurs permises.",
      de: "Ordne 16 Wörter in 4 versteckte Gruppen. Vier Fehler erlaubt.",
    },
  },
  {
    id: "wordladder",
    art: "wordladder",
    category: "word",
    daily: true,
    original: true,
    name: { en: "Word Ladder", es: "Escalera de palabras", pt: "Escada de palavras", tr: "Kelime Merdiveni", fr: "Échelle de mots", de: "Wortleiter" },
    slug: { en: "word-ladder", es: "escalera-de-palabras", pt: "escada-de-palavras", tr: "kelime-merdiveni", fr: "echelle-de-mots", de: "wortleiter" },
    blurb: {
      en: "Change one letter at a time to turn the start word into the target.",
      es: "Cambia una letra cada vez hasta llegar a la palabra final.",
      pt: "Troque uma letra por vez até chegar à palavra final.",
      tr: "Her adımda tek harf değiştir, hedef kelimeye ulaş.",
      fr: "Changez une lettre à la fois jusqu'au mot d'arrivée.",
      de: "Ändere immer einen Buchstaben, bis du beim Zielwort bist.",
    },
  },
  {
    id: "hangman",
    art: "hangman",
    category: "word",
    daily: true,
    original: true,
    name: { en: "Hangman", es: "Ahorcado", pt: "Jogo da Forca", tr: "Adam Asmaca", fr: "Pendu", de: "Galgenmännchen" },
    slug: { en: "hangman", es: "ahorcado", pt: "jogo-da-forca", tr: "adam-asmaca", fr: "jeu-du-pendu", de: "galgenmaennchen" },
    blurb: {
      en: "Guess the hidden word letter by letter before the chalk figure takes a splash.",
      es: "Adivina la palabra oculta letra a letra antes de que el muñeco se dé un chapuzón.",
      pt: "Adivinhe a palavra escondida letra por letra antes que o boneco caia na água.",
      tr: "Tebeşir adam suya düşmeden gizli kelimeyi harf harf bul.",
      fr: "Devinez le mot caché lettre par lettre avant que le bonhomme fasse plouf.",
      de: "Errate das geheime Wort Buchstabe für Buchstabe, bevor das Männchen baden geht.",
    },
  },
  {
    id: "memory",
    art: "memory",
    category: "puzzle",
    daily: true,
    original: true,
    name: { en: "Memory Match", es: "Juego de Memoria", pt: "Jogo da Memória", tr: "Hafıza Oyunu", fr: "Jeu de Mémoire", de: "Paare finden" },
    slug: { en: "memory-match", es: "juego-de-memoria", pt: "jogo-da-memoria", tr: "hafiza-oyunu", fr: "jeu-de-memoire", de: "paare-finden" },
    blurb: {
      en: "Flip two cards, find the pairs: solo, against Hops, with friends or online.",
      es: "Gira dos cartas y encuentra las parejas: solo, contra Hops, con amigos u online.",
      pt: "Vire duas cartas e encontre os pares: sozinho, contra o Hops, com amigos ou online.",
      tr: "İki kart çevir, çiftleri bul: tek başına, Hops'a karşı, arkadaşlarla ya da çevrimiçi.",
      fr: "Retournez deux cartes, trouvez les paires : en solo, contre Hops, entre amis ou en ligne.",
      de: "Dreh zwei Karten um und finde die Paare: allein, gegen Hops, mit Freunden oder online.",
    },
  },
  {
    id: "shutthebox",
    art: "shutthebox",
    category: "board",
    daily: true,
    original: true,
    name: { en: "Shut the Box", es: "Cierra la Caja", pt: "Feche a Caixa", tr: "Kutuyu Kapat", fr: "Ferme la Boîte", de: "Klappenspiel" },
    slug: { en: "shut-the-box", es: "cierra-la-caja", pt: "feche-a-caixa", tr: "kutuyu-kapat", fr: "ferme-la-boite", de: "klappenspiel" },
    blurb: {
      en: "Roll two dice and flip down tiles that add up. Shut every tile to win at once.",
      es: "Tira dos dados y baja las fichas que sumen la tirada. Bájalas todas para ganar.",
      pt: "Jogue dois dados e abaixe as peças que somam o resultado. Feche todas para vencer.",
      tr: "İki zar at, toplamı tutan kapakları kapat. Hepsini kapatırsan hemen kazanırsın.",
      fr: "Lancez deux dés et abaissez les tuiles qui font le total. Fermez tout pour gagner.",
      de: "Würfle mit zwei Würfeln und klappe passende Zahlen zu. Alle zu, und du gewinnst.",
    },
  },
  {
    id: "battleship",
    art: "battleship",
    category: "board",
    name: { en: "Sea Battle", es: "Hundir la flota", pt: "Batalha Naval", tr: "Amiral Battı", fr: "Bataille navale", de: "Schiffe versenken" },
    slug: { en: "sea-battle", es: "hundir-la-flota", pt: "batalha-naval", tr: "amiral-batti", fr: "bataille-navale", de: "schiffe-versenken" },
    blurb: {
      en: "Hide your boats, then sink Hops' fleet first.",
      es: "Esconde tus barcos y hunde la flota de Hops.",
      pt: "Esconda seus barcos e afunde a frota do Hops.",
      tr: "Gemilerini sakla, Hops'un filosunu önce batır.",
      fr: "Cachez vos bateaux et coulez la flotte de Hops.",
      de: "Versteck deine Boote und versenke Hops' Flotte.",
    },
  },
  {
    id: "ludo",
    art: "ludo",
    category: "board",
    name: { en: "Ludo", es: "Ludo", pt: "Ludo", tr: "Kızma Birader", fr: "Petits chevaux", de: "Ludo" },
    slug: { en: "ludo", es: "ludo", pt: "ludo", tr: "kizma-birader", fr: "petits-chevaux", de: "ludo-spiel" },
    blurb: {
      en: "Race your 4 tokens home against Hops' gang or friends.",
      es: "Lleva tus 4 fichas a casa contra Hops y sus amigos.",
      pt: "Leve suas 4 peças para casa contra o Hops e amigos.",
      tr: "4 taşını Hops'un ekibinden ya da arkadaşlarından önce eve götür.",
      fr: "Rentrez vos 4 pions avant Hops et sa bande, ou vos amis.",
      de: "Bring deine 4 Figuren vor Hops' Bande oder Freunden ins Ziel.",
    },
  },
  {
    id: "chinesecheckers",
    art: "chinesecheckers",
    category: "board",
    name: { en: "Chinese Checkers", es: "Damas chinas", pt: "Damas chinesas", tr: "Çin daması", fr: "Dames chinoises", de: "Sternhalma" },
    slug: { en: "chinese-checkers", es: "damas-chinas", pt: "damas-chinesas", tr: "cin-damasi", fr: "dames-chinoises", de: "sternhalma" },
    blurb: {
      en: "Hop your marbles across the star, 2 to 6 players.",
      es: "Salta con tus canicas por la estrella, de 2 a 6 jugadores.",
      pt: "Pule com suas bolinhas pela estrela, de 2 a 6 jogadores.",
      tr: "Bilyelerinle yıldızın öbür ucuna atla, 2-6 oyuncu.",
      fr: "Faites sauter vos billes à travers l'étoile, de 2 à 6.",
      de: "Spring mit deinen Murmeln quer über den Stern, 2 bis 6 Spieler.",
    },
  },
  {
    id: "connect4",
    art: "connect4",
    category: "board",
    name: { en: "4 in a Row", es: "4 en raya", pt: "4 em Linha", tr: "4 Taş", fr: "4 en ligne", de: "Vier in einer Reihe" },
    slug: { en: "4-in-a-row", es: "4-en-raya", pt: "4-em-linha", tr: "4-tas", fr: "4-en-ligne", de: "vier-in-einer-reihe" },
    blurb: {
      en: "Four in a row wins. Bot or friend.",
      es: "Cuatro en línea gana. Bot o amigo.",
      pt: "Quatro em linha vence. Bot ou amigo.",
      tr: "Dört taşı yan yana getiren kazanır.",
      fr: "Quatre alignés pour gagner.",
      de: "Vier in einer Reihe gewinnt.",
    },
  },
  {
    id: "reversi",
    art: "reversi",
    category: "board",
    name: { en: "Reversi", es: "Reversi", pt: "Reversi", tr: "Reversi", fr: "Reversi", de: "Reversi" },
    slug: { en: "reversi", es: "reversi", pt: "reversi", tr: "reversi", fr: "reversi", de: "reversi" },
    blurb: {
      en: "Trap and flip discs. Most on the board wins.",
      es: "Encierra y voltea fichas. Gana quien tenga más.",
      pt: "Cerque e vire peças. Quem tiver mais vence.",
      tr: "Taşları sıkıştır ve çevir. En çok taşı olan kazanır.",
      fr: "Encerclez et retournez les pions. Le plus nombreux gagne.",
      de: "Steine einschließen und umdrehen. Wer mehr hat, gewinnt.",
    },
  },
  {
    id: "spacerocks",
    art: "spacerocks",
    category: "arcade",
    original: true,
    daily: true,
    name: { en: "Space Rocks", es: "Rocas espaciales", pt: "Rochas Espaciais", tr: "Uzay Kayaları", fr: "Rochers de l'espace", de: "Weltraumfelsen" },
    slug: { en: "asteroid-game", es: "juego-de-naves-espaciales", pt: "jogo-de-nave", tr: "uzay-oyunu", fr: "jeu-de-vaisseau-spatial", de: "raumschiff-spiel" },
    blurb: {
      en: "Fly Hops' lily-pad ship and blast the space rocks.",
      es: "Pilota la nave nenúfar de Hops y rompe las rocas espaciales.",
      pt: "Pilote a nave de vitória-régia do Hops e quebre as rochas.",
      tr: "Hops'un nilüfer gemisini uçur, uzay kayalarını parçala.",
      fr: "Pilotez le vaisseau nénuphar de Hops et cassez les rochers.",
      de: "Flieg Hops' Seerosen-Schiff und knack die Weltraumfelsen.",
    },
  },
  {
    id: "minigolf",
    art: "minigolf",
    category: "arcade",
    daily: true,
    name: { en: "Mini Golf", es: "Minigolf", pt: "Mini Golf", tr: "Mini Golf", fr: "Mini-golf", de: "Minigolf" },
    slug: { en: "mini-golf-game", es: "minigolf", pt: "mini-golf", tr: "mini-golf", fr: "mini-golf", de: "minigolf-spielen" },
    blurb: {
      en: "Putt across lily pads, docks and windmills.",
      es: "Golpea entre nenúfares, muelles y molinos.",
      pt: "Tacadas entre vitórias-régias, deques e moinhos.",
      tr: "Nilüferler, iskeleler ve yel değirmenleri arasında vur.",
      fr: "Jouez entre nénuphars, pontons et moulins.",
      de: "Putte über Seerosen, Stege und Windmühlen.",
    },
  },
  {
    id: "brickbreaker",
    art: "brickbreaker",
    category: "arcade",
    daily: true,
    name: { en: "Brick Breaker", es: "Brick Breaker", pt: "Quebra-Blocos", tr: "Blok Kırma", fr: "Casse-briques", de: "Brick Breaker" },
    slug: { en: "brick-breaker", es: "brick-breaker", pt: "quebra-blocos", tr: "blok-kirma-oyunu", fr: "casse-brique", de: "brick-breaker" },
    blurb: {
      en: "Bounce the pearl, break the shells, catch the power-ups.",
      es: "Rebota la perla, rompe las conchas, atrapa los poderes.",
      pt: "Rebata a pérola, quebre as conchas, pegue os poderes.",
      tr: "İnciyi sektir, kabukları kır, güçleri yakala.",
      fr: "Renvoyez la perle, cassez les coquillages, attrapez les bonus.",
      de: "Perle abprallen lassen, Muscheln knacken, Extras fangen.",
    },
  },
  {
    id: "pinball",
    art: "pinball",
    category: "arcade",
    daily: true,
    name: { en: "Pinball", es: "Pinball", pt: "Pinball", tr: "Pinball", fr: "Flipper", de: "Flipper" },
    slug: { en: "pinball-game", es: "pinball", pt: "pinball", tr: "pinball", fr: "flipper", de: "flipper" },
    blurb: {
      en: "Flip, bump and light up the lake. Go for multiball!",
      es: "Golpea, rebota e ilumina el lago. ¡A por el multibola!",
      pt: "Rebata, quique e ilumine o lago. Rumo ao multibola!",
      tr: "Paletle vur, tamponlara çarp, gölü ışıklandır.",
      fr: "Flippez, rebondissez, illuminez le lac. Visez le multibille !",
      de: "Flippern, abprallen, den See erleuchten. Auf zum Multiball!",
    },
  },
  {
    id: "whackamole",
    art: "whackamole",
    category: "arcade",
    original: true,
    daily: true,
    name: { en: "Whack-a-Mole", es: "Golpea al topo", pt: "Acerte a Toupeira", tr: "Köstebek Vurma", fr: "Tape-taupe", de: "Hau den Maulwurf" },
    slug: { en: "whack-a-mole", es: "whack-a-mole", pt: "whack-a-mole", tr: "kostebek-oyunu", fr: "tape-taupe", de: "hau-den-maulwurf" },
    blurb: {
      en: "Bonk the moles, grab the gold, let the turtle nap.",
      es: "Golpea los topos, caza el oro y deja dormir a la tortuga.",
      pt: "Acerte as toupeiras, pegue o ouro e deixe a tartaruga dormir.",
      tr: "Köstebeklere vur, altını kap, kaplumbağayı uyut.",
      fr: "Tapez les taupes, visez l'or, laissez dormir la tortue.",
      de: "Hau die Maulwürfe, schnapp dir Gold, lass die Schildkröte schlafen.",
    },
  },
  {
    id: "airhockey",
    art: "airhockey",
    category: "arcade",
    name: { en: "Air Hockey", es: "Air Hockey", pt: "Air Hockey", tr: "Air Hockey", fr: "Air Hockey", de: "Airhockey" },
    slug: { en: "air-hockey", es: "air-hockey", pt: "air-hockey", tr: "air-hockey", fr: "air-hockey", de: "airhockey" },
    blurb: {
      en: "Slide your lily pad, smash the pearl, beat Hops to 7.",
      es: "Desliza tu nenúfar, golpea la perla y gánale a Hops a 7.",
      pt: "Deslize a vitória-régia, acerte a pérola e vença o Hops até 7.",
      tr: "Nilüferini kaydır, inciye vur, Hops'u 7'de yen.",
      fr: "Glissez votre nénuphar, frappez la perle, battez Hops en 7.",
      de: "Seerosenblatt schieben, Perle schießen, Hops bis 7 schlagen.",
    },
  },
  {
    id: "dinorun",
    art: "dinorun",
    category: "arcade",
    daily: true,
    name: { en: "Dino Run", es: "Juego del dinosaurio", pt: "Jogo do Dinossauro", tr: "Dinozor Oyunu", fr: "Jeu du dinosaure", de: "Dino-Spiel" },
    slug: { en: "dinosaur-game", es: "juego-del-dinosaurio", pt: "jogo-do-dinossauro", tr: "dinozor-oyunu", fr: "jeu-du-dinosaure", de: "dino-spiel" },
    blurb: {
      en: "Jump the reeds, duck the dragonflies, run as far as you can.",
      es: "Salta juncos, esquiva libélulas y corre lo más lejos que puedas.",
      pt: "Pule juncos, desvie das libélulas e corra o mais longe que puder.",
      tr: "Sazların üstünden atla, yusufçuklardan eğil, olabildiğince uzağa koş.",
      fr: "Sautez les roseaux, évitez les libellules, courez le plus loin possible.",
      de: "Über Schilf springen, unter Libellen ducken, so weit laufen wie du kannst.",
    },
  },
  {
    id: "pingpong",
    art: "pingpong",
    category: "arcade",
    name: { en: "Ping Pong", es: "Ping Pong", pt: "Ping Pong", tr: "Masa Tenisi", fr: "Ping-pong", de: "Ping Pong" },
    slug: { en: "ping-pong-game", es: "ping-pong-online", pt: "jogo-de-ping-pong", tr: "masa-tenisi-oyunu", fr: "jeu-de-ping-pong", de: "ping-pong-spiel" },
    blurb: {
      en: "Rally with Hops on a table floating on the lake.",
      es: "Pelotea con Hops en una mesa que flota en el lago.",
      pt: "Troque bolas com o Hops numa mesa que flutua na lagoa.",
      tr: "Gölde yüzen bir masada Hops'la ralli yap.",
      fr: "Échangez avec Hops sur une table qui flotte sur le lac.",
      de: "Ballwechsel mit Hops an einem Tisch, der auf dem See schwimmt.",
    },
  },
  {
    id: "mancala",
    art: "mancala",
    category: "board",
    daily: true,
    name: { en: "Mancala", es: "Mancala", pt: "Mancala", tr: "Mangala", fr: "Mancala", de: "Kalaha" },
    slug: { en: "mancala", es: "mancala", pt: "mancala", tr: "mangala", fr: "mancala", de: "kalaha-spiel" },
    blurb: {
      en: "Sow pearls round the board, win extra turns, capture.",
      es: "Siembra perlas, gana turnos extra y captura.",
      pt: "Semeie pérolas, ganhe jogadas extras e capture.",
      tr: "Taşları dağıt, ekstra hamle kazan, taş topla.",
      fr: "Semez les perles, rejouez et capturez.",
      de: "Perlen verteilen, Extrazüge holen, Steine erbeuten.",
    },
  },
  {
    id: "hearts",
    art: "hearts",
    category: "cards",
    daily: true,
    original: true,
    name: { en: "Hearts", es: "Corazones", pt: "Copas", tr: "Hearts", fr: "Dame de pique", de: "Hearts" },
    slug: { en: "hearts", es: "juego-corazones", pt: "jogo-de-copas", tr: "hearts", fr: "dame-de-pique", de: "hearts-spielen" },
    blurb: {
      en: "Dodge the hearts and the Queen of spades with Hops and friends.",
      es: "Esquiva los corazones y la reina de picas con Hops y sus amigos.",
      pt: "Fuja das copas e da dama de espadas com o Hops e amigos.",
      tr: "Hops ve arkadaşlarıyla kupalardan ve maça kızından kaç.",
      fr: "Évitez les cœurs et la dame de pique avec Hops et ses amis.",
      de: "Weiche Herzen und der Pik-Dame aus, mit Hops und Freunden.",
    },
  },
  {
    id: "spades",
    art: "spades",
    category: "cards",
    daily: true,
    name: { en: "Spades", es: "Spades", pt: "Spades", tr: "Spades", fr: "Spades", de: "Spades" },
    slug: { en: "spades", es: "spades", pt: "spades", tr: "spades", fr: "spades", de: "spades" },
    blurb: {
      en: "Team up with Hops, bid your tricks and trump with spades.",
      es: "Forma pareja con Hops, apuesta tus bazas y gana con picas.",
      pt: "Faça dupla com o Hops, aposte suas vazas e corte com espadas.",
      tr: "Hops'la takım ol, sözünü ver, maçayla kes.",
      fr: "Faites équipe avec Hops, annoncez vos plis et coupez à pique.",
      de: "Spiel im Team mit Hops, sag deine Stiche an und stich mit Pik.",
    },
  },
  {
    id: "pyramid",
    art: "pyramid",
    category: "cards",
    daily: true,
    original: true,
    name: { en: "Pyramid Solitaire", es: "Solitario Pirámide", pt: "Paciência Pirâmide", tr: "Piramit Solitaire", fr: "Pyramide Solitaire", de: "Solitär Pyramide" },
    slug: { en: "pyramid-solitaire", es: "solitario-piramide", pt: "paciencia-piramide", tr: "piramit-solitaire", fr: "pyramide-solitaire", de: "solitaer-pyramide" },
    blurb: {
      en: "Pair cards that add up to 13 and clear the pyramid.",
      es: "Junta cartas que sumen 13 y despeja la pirámide.",
      pt: "Junte cartas que somem 13 e limpe a pirâmide.",
      tr: "Toplamı 13 eden kartları eşle, piramidi temizle.",
      fr: "Associez des cartes qui font 13 et videz la pyramide.",
      de: "Lege Paare mit der Summe 13 ab und räum die Pyramide ab.",
    },
  },
  {
    id: "belote",
    art: "belote",
    category: "cards",
    original: true,
    name: { en: "Belote", es: "Belote", pt: "Belote", tr: "Belote", fr: "Belote", de: "Belote" },
    slug: { en: "belote", es: "belote", pt: "belote", tr: "belote", fr: "belote", de: "belote" },
    blurb: {
      en: "France's favourite card game: take the trump with Hops and beat Pip and Shelly.",
      es: "El juego de cartas favorito de Francia: toma el triunfo con Hops.",
      pt: "O jogo de cartas favorito da França: pegue o trunfo com o Hops.",
      tr: "Fransa'nın en sevilen kart oyunu: Hops'la kozu al, rakipleri yen.",
      fr: "La belote classique : prenez l'atout avec Hops, belote et rebelote !",
      de: "Frankreichs liebstes Kartenspiel: Trumpf nehmen mit Hops als Partner.",
    },
  },
  {
    id: "batak",
    art: "batak",
    category: "cards",
    daily: true,
    name: { en: "Batak", es: "Batak", pt: "Batak", tr: "Batak", fr: "Batak", de: "Batak" },
    slug: { en: "batak", es: "batak", pt: "batak", tr: "batak", fr: "batak", de: "batak" },
    blurb: {
      en: "Win the auction, name trumps and take your tricks.",
      es: "Gana la subasta, elige el triunfo y haz tus bazas.",
      pt: "Ganhe o leilão, escolha o trunfo e faça suas vazas.",
      tr: "İhaleyi al, kozu seç, sözünü tut.",
      fr: "Remportez l'enchère, choisissez l'atout et faites vos plis.",
      de: "Gewinne das Reizen, bestimme Trumpf und hol deine Stiche.",
    },
  },
  {
    id: "farkle",
    art: "farkle",
    category: "board",
    daily: true,
    name: { en: "Farkle", es: "Farkle", pt: "Farkle", tr: "Farkle", fr: "Farkle", de: "Farkle" },
    slug: { en: "farkle", es: "farkle", pt: "farkle", tr: "farkle", fr: "farkle", de: "farkle" },
    blurb: {
      en: "Roll six dice, push your luck and race Hops to 10,000.",
      es: "Tira seis dados, arriésgate y gana a Hops la carrera a 10.000.",
      pt: "Jogue seis dados, arrisque e chegue a 10.000 antes do Hops.",
      tr: "Altı zar at, şansını zorla, 10.000'e Hops'tan önce ulaş.",
      fr: "Lancez six dés, tentez votre chance et filez vers 10 000.",
      de: "Sechs Würfel, volles Risiko: Schlag Hops im Rennen auf 10.000.",
    },
  },
  {
    id: "okey",
    art: "okey",
    category: "board",
    name: { en: "Okey", es: "Okey", pt: "Okey", tr: "Okey", fr: "Okey", de: "Okey" },
    slug: { en: "okey", es: "okey", pt: "okey", tr: "okey", fr: "okey", de: "okey" },
    blurb: {
      en: "Make runs and groups with your 14 tiles and beat Hops' pond friends.",
      es: "Forma escaleras y grupos con tus 14 fichas y gana a los amigos de Hops.",
      pt: "Forme sequências e trincas com 14 pedras e vença os amigos do Hops.",
      tr: "14 taşla seri ve per diz, eli bitir, Hops ve arkadaşlarını yen.",
      fr: "Formez suites et séries avec vos 14 tuiles et battez les amis de Hops.",
      de: "Bilde Reihen und Gruppen aus 14 Steinen und schlag Hops' Freunde.",
    },
  },
  {
    id: "golf",
    art: "golf",
    category: "cards",
    daily: true,
    original: true,
    name: { en: "Golf Solitaire", es: "Solitario Golf", pt: "Paciência Golfe", tr: "Golf Solitaire", fr: "Solitaire Golf", de: "Golf-Solitär" },
    slug: { en: "golf-solitaire", es: "solitario-golf", pt: "paciencia-golfe", tr: "golf-solitaire", fr: "solitaire-golf", de: "golf-solitaer" },
    blurb: {
      en: "Play cards one higher or lower and clear seven columns in nine holes.",
      es: "Juega cartas una más alta o más baja y despeja siete columnas en nueve hoyos.",
      pt: "Jogue cartas uma acima ou abaixo e limpe sete colunas em nove buracos.",
      tr: "Bir büyük ya da bir küçük kartı oyna, dokuz delikte yedi sütunu temizle.",
      fr: "Jouez une carte au-dessus ou en dessous et videz sept colonnes en neuf trous.",
      de: "Spiel Karten einen Rang höher oder tiefer und räum in neun Löchern sieben Spalten ab.",
    },
  },
  {
    id: "tripeaks",
    art: "tripeaks",
    category: "cards",
    daily: true,
    original: true,
    name: { en: "TriPeaks Solitaire", es: "Solitario TriPeaks", pt: "Paciência TriPeaks", tr: "TriPeaks Solitaire", fr: "Solitaire TriPeaks", de: "TriPeaks-Solitär" },
    slug: { en: "tripeaks-solitaire", es: "solitario-tripeaks", pt: "paciencia-tripeaks", tr: "tripeaks-solitaire", fr: "solitaire-tripeaks", de: "tripeaks-solitaer" },
    blurb: {
      en: "Play cards one higher or lower in long runs and clear all three peaks.",
      es: "Encadena cartas una más alta o más baja y despeja los tres picos.",
      pt: "Encadeie cartas uma acima ou abaixo e limpe os três picos.",
      tr: "Bir büyük ya da bir küçük kartları art arda oyna, üç tepeyi temizle.",
      fr: "Enchaînez les cartes au-dessus ou en dessous et videz les trois pics.",
      de: "Spiel lange Serien einen Rang höher oder tiefer und räum alle drei Gipfel ab.",
    },
  },
  {
    id: "backgammon",
    art: "backgammon",
    category: "board",
    original: true,
    name: { en: "Backgammon", es: "Backgammon", pt: "Gamão", tr: "Tavla", fr: "Backgammon", de: "Backgammon" },
    slug: { en: "backgammon", es: "backgammon", pt: "gamao", tr: "tavla", fr: "backgammon", de: "backgammon" },
    blurb: {
      en: "Race your 15 checkers home, hit blots and turn the cube.",
      es: "Lleva tus 15 fichas a casa, come las sueltas y dobla la apuesta.",
      pt: "Leve suas 15 pedras para casa, bata nas soltas e dobre a aposta.",
      tr: "15 pulunu evine taşı, açık pulları kır, marsla kazan.",
      fr: "Rentrez vos 15 pions, frappez les pions seuls, doublez la mise.",
      de: "Bring 15 Steine heim, schlag Blots und doppel den Einsatz.",
    },
  },
  {
    id: "yatzy",
    art: "yatzy",
    category: "board",
    daily: true,
    name: { en: "Yatzy", es: "Yatzy", pt: "Yatzy", tr: "Yatzy", fr: "Yams", de: "Yatzy" },
    slug: { en: "yatzy", es: "yatzy", pt: "yatzy", tr: "yatzy", fr: "yams", de: "yatzy" },
    blurb: {
      en: "Five dice, three rolls, thirteen boxes: fill your sheet and outscore Hops.",
      es: "Cinco dados, tres tiradas, trece casillas: llena tu hoja y gana a Hops.",
      pt: "Cinco dados, três jogadas, treze casas: preencha a cartela e vença o Hops.",
      tr: "Beş zar, üç atış, on üç kutu: tablonu doldur, Hops'u geç.",
      fr: "Cinq dés, trois lancers, treize cases : remplissez votre feuille et battez Hops.",
      de: "Fünf Würfel, drei Würfe, dreizehn Felder: füll deinen Block und schlag Hops.",
    },
  },
  {
    id: "morris",
    art: "morris",
    category: "board",
    name: { en: "Nine Men's Morris", es: "Juego del Molino", pt: "Trilha", tr: "Dokuz Taş", fr: "Jeu du Moulin", de: "Mühle" },
    slug: { en: "nine-mens-morris", es: "juego-del-molino", pt: "trilha", tr: "dokuz-tas", fr: "jeu-du-moulin", de: "muehle" },
    blurb: {
      en: "Make three in a row to take a piece. Leave Hops with two.",
      es: "Haz tres en línea para quitar una ficha. Deja a Hops con dos.",
      pt: "Faça três em linha para tirar uma peça. Deixe o Hops com duas.",
      tr: "Üç taşı dizip rakipten taş al. Hops'a iki taş bırak.",
      fr: "Alignez trois pions pour en prendre un. Laissez Hops à deux.",
      de: "Drei in einer Reihe nehmen einen Stein. Lass Hops mit zwei.",
    },
  },
  {
    id: "dotsandboxes",
    art: "dotsandboxes",
    category: "board",
    name: { en: "Dots and Boxes", es: "Timbiriche", pt: "Jogo dos Pontinhos", tr: "Kutu Kapmaca", fr: "Pipopipette", de: "Käsekästchen" },
    slug: { en: "dots-and-boxes", es: "timbiriche", pt: "jogo-dos-pontinhos", tr: "kutu-kapmaca", fr: "pipopipette", de: "kaesekaestchen" },
    blurb: {
      en: "Draw lines, close boxes and claim the most squares.",
      es: "Traza líneas, cierra cajas y quédate con la mayoría.",
      pt: "Trace linhas, feche quadrados e fique com a maioria.",
      tr: "Çizgi çiz, kutuları kapat, en çok kutuyu sen al.",
      fr: "Tracez des traits, fermez des cases, prenez-en le plus.",
      de: "Linien ziehen, Kästchen schließen, die meisten holen.",
    },
  },
  {
    id: "cribbage",
    art: "cribbage",
    category: "cards",
    original: true,
    name: { en: "Cribbage", es: "Cribbage", pt: "Cribbage", tr: "Cribbage", fr: "Cribbage", de: "Cribbage" },
    slug: { en: "cribbage", es: "cribbage", pt: "cribbage", tr: "cribbage", fr: "cribbage", de: "cribbage" },
    blurb: {
      en: "Fifteen two, fifteen four: peg your way to 121 before Hops.",
      es: "Quince dos, quince cuatro: llega a 121 antes que Hops.",
      pt: "Quinze dois, quinze quatro: chegue a 121 antes do Hops.",
      tr: "On beş iki, on beş dört: 121'e Hops'tan önce ulaş.",
      fr: "Quinze deux, quinze quatre : filez à 121 avant Hops.",
      de: "Fünfzehn zwei, fünfzehn vier: Steck dich vor Hops auf 121.",
    },
  },
  {
    id: "pinochle",
    art: "pinochle",
    category: "cards",
    name: { en: "Pinochle", es: "Pinochle", pt: "Pinochle", tr: "Pinochle", fr: "Pinochle", de: "Pinochle" },
    slug: { en: "pinochle", es: "pinochle", pt: "pinochle", tr: "pinochle", fr: "pinochle", de: "pinochle" },
    blurb: {
      en: "Bid, meld and take your counters with Shelly against Hops and Pip.",
      es: "Puja, canta y gana puntos con Shelly contra Hops y Pip.",
      pt: "Dê lances, mostre combinações e faça pontos com Shelly contra Hops e Pip.",
      tr: "İhale ver, perlerini aç, Shelly ile Hops ve Pip'e karşı puanları topla.",
      fr: "Enchérissez, montrez vos combinaisons et ramassez les points avec Shelly contre Hops et Pip.",
      de: "Reizen, melden und Punkte stechen mit Shelly gegen Hops und Pip.",
    },
  },
  {
    id: "truco",
    art: "truco",
    category: "cards",
    name: { en: "Truco", es: "Truco", pt: "Truco", tr: "Truco", fr: "Truco", de: "Truco" },
    slug: { en: "truco", es: "truco", pt: "truco", tr: "truco", fr: "truco", de: "truco" },
    blurb: {
      en: "Call Truco, sing Envido and bluff Hops out of the hand.",
      es: "Canta truco y envido, y hazle un farol a Hops.",
      pt: "Peça truco, cante envido e blefe contra o Hops.",
      tr: "Truco çağır, envido söyle, Hops'a blöf yap.",
      fr: "Annonce le truco, chante l'envido et bluffe Hops.",
      de: "Sag Truco an, singe Envido und bluffe Hops aus.",
    },
  },
  {
    id: "thisorthat",
    art: "thisorthat",
    category: "couples",
    daily: true,
    original: true,
    name: { en: "This or That", es: "Esto o Aquello", pt: "Isto ou Aquilo", tr: "Bu mu Şu mu", fr: "Ceci ou Cela", de: "Dies oder Das" },
    slug: { en: "this-or-that", es: "esto-o-aquello", pt: "isto-ou-aquilo", tr: "bu-mu-su-mu", fr: "ceci-ou-cela", de: "dies-oder-das" },
    blurb: {
      en: "Pick your favourite, guess your partner's, and find out how well you know each other.",
      es: "Elige tu favorito, adivina el de tu pareja y descubre cuánto se conocen.",
      pt: "Escolha seu favorito, adivinhe o do seu par e descubra o quanto vocês se conhecem.",
      tr: "Favorini seç, partnerinin seçimini tahmin et ve birbirinizi ne kadar tanıdığınızı keşfet.",
      fr: "Choisissez votre préféré, devinez celui de l'autre et découvrez à quel point vous vous connaissez.",
      de: "Wähle deinen Favoriten, rate den deines Partners und finde heraus, wie gut ihr euch kennt.",
    },
  },
  ...coupleGames,
];

/** Path segment for game pages in each language. */
export const gamesSegment: Record<Locale, string> = {
  en: "games",
  es: "juegos",
  pt: "jogos",
  tr: "oyunlar",
  fr: "jeux",
  de: "spiele",
};

/** Games other sites may embed (all first-party games unless marked otherwise). */
export function isEmbeddable(game: Game): boolean {
  return game.embeddable !== false;
}
export const embeddableGames = (): Game[] => games.filter(isEmbeddable);

export function findGameBySlug(locale: Locale, slug: string): Game | undefined {
  return games.find((g) => g.slug[locale] === slug);
}

export const categoryNames: Record<Category, Record<Locale, string>> = {
  puzzle: { en: "Puzzle", es: "Puzzles", pt: "Quebra-cabeça", tr: "Zeka", fr: "Réflexion", de: "Denkspiele" },
  word: { en: "Word", es: "Palabras", pt: "Palavras", tr: "Kelime", fr: "Mots", de: "Wörter" },
  board: { en: "Board", es: "De mesa", pt: "Tabuleiro", tr: "Masa", fr: "Société", de: "Brettspiele" },
  cards: { en: "Cards", es: "Cartas", pt: "Cartas", tr: "Kart", fr: "Cartes", de: "Karten" },
  arcade: { en: "Arcade", es: "Arcade", pt: "Arcade", tr: "Arcade", fr: "Arcade", de: "Arcade" },
  couples: { en: "Couples", es: "Parejas", pt: "Casais", tr: "Çiftler", fr: "Couples", de: "Paare" },
};
