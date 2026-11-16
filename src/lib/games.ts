import type { Locale } from "./i18n";
import { coupleGames, coupleIds } from "./coupleGames";

export type GameArt =
  | "drift"
  | "stickragdoll"
  | "rooftop"
  | "tabletennis"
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
  | "wordquad"
  | "flags"
  | "mapquiz"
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
  | "crazyeights"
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
  | "burraco"
  | "scala40"
  | "machiavelli"
  | "briscola"
  | "scopa"
  | "tressette"
  | "shutthebox"
  | "morris"
  | "truco"
  | "thisorthat"
  | "drawtogether"
  | "hopsketch"
  | "xmasquiz"
  | "bingo"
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
  | "memories"
  | "compatibility"
  | "twentyone"
  | "lovetester"
  | "minddial"
  | "mash"
  | "heartstring"
  | "fortune";

export type Category = "puzzle" | "word" | "board" | "cards" | "arcade" | "couples";

/** Games that have a cover at /public/covers/<art>.webp (drawn by scripts/covers). */
export const coversAvailable: ReadonlySet<GameArt> = new Set<GameArt>([
  "crossword", "sudoku", "minesweeper", "chess", "snake", "tictactoe", "wordsearch", "connect4",
  "solitaire", "spider", "freecell", "mahjong", "2048", "battleship", "bubbleshooter", "blockpuzzle",
  "checkers", "jigsaw", "wordguess", "wordquad", "flags", "mapquiz", "reversi", "ludo", "watersort", "nonograms", "dominoes",
  "spacerocks",
  "rivercrossing",
  "minigolf",
  "tabletennis",
  "drift",
  "rooftop",
  "stickragdoll",
  "rooftop",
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
  "crazyeights",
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
  "burraco",
  "scala40",
  "machiavelli",
  "briscola",
  "scopa",
  "tressette",
  "shutthebox",
  "morris",
  "truco",
  "thisorthat",
  "drawtogether",
  "hopsketch",
  "xmasquiz",
  "bingo",
  "lovetester",
  "minddial",
  "mash",
  "heartstring",
  "fortune",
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
    case "pl":
      return `Okładka gry ${name}`;
    case "it":
      return `Copertina del gioco ${name}`;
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
  /** Still being play-tested: a "Playtest" badge on its card and page title (strings in `playtestLabel`). */
  playtest?: true;
};

export const playtestLabel: Record<Locale, string> = {
  en: "Playtest", es: "En pruebas", pt: "Em teste", tr: "Test", fr: "En test", de: "Testphase", it: "In prova", pl: "Testy",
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
    name: { en: "Daily Crossword", es: "Crucigrama diario", pt: "Palavras Cruzadas", tr: "Günlük Bulmaca", fr: "Mots croisés", de: "Kreuzworträtsel", it: "Cruciverba online", pl: "Krzyżówka dnia" },
    slug: { en: "crossword", es: "crucigrama", pt: "palavras-cruzadas", tr: "bulmaca", fr: "mots-croises", de: "kreuzwortraetsel", it: "cruciverba-online", pl: "krzyzowki" },
    blurb: {
      en: "A fresh mini crossword every day.",
      es: "Un crucigrama nuevo cada día.",
      pt: "Palavras cruzadas novas todo dia.",
      tr: "Her gün yeni bir bulmaca.",
      fr: "Une nouvelle grille chaque jour.",
      de: "Jeden Tag ein neues Rätsel.",
      it: "Cruciverba gratis: ogni giorno un nuovo schema.",
      pl: "Świeża mini krzyżówka każdego dnia.",
    },
  },
  {
    id: "solitaire",
    art: "solitaire",
    category: "cards",
    original: true,
    daily: true,
    name: { en: "Solitaire", es: "Solitario", pt: "Paciência", tr: "Solitaire", fr: "Solitaire", de: "Solitär", it: "Solitario", pl: "Pasjans" },
    slug: { en: "solitaire", es: "solitario", pt: "paciencia", tr: "solitaire", fr: "solitaire", de: "solitaer", it: "solitario", pl: "pasjans" },
    blurb: {
      en: "Classic Klondike. Every deal can be won.",
      es: "Solitario clásico. Todas las manos tienen solución.",
      pt: "Paciência clássica. Toda mão tem solução.",
      tr: "Klasik Klondike. Her el kazanılabilir.",
      fr: "Le Klondike classique. Chaque donne est gagnable.",
      de: "Klassisches Klondike. Jedes Spiel ist lösbar.",
      it: "Il Klondike classico. Ogni mano si può vincere.",
      pl: "Klasyczny Klondike. Każde rozdanie da się wygrać.",
    },
  },
  {
    id: "spider",
    art: "spider",
    category: "cards",
    daily: true,
    original: true,
    name: { en: "Spider Solitaire", es: "Solitario Spider", pt: "Paciência Spider", tr: "Spider Solitaire", fr: "Spider Solitaire", de: "Spider Solitär", it: "Solitario Spider", pl: "Pasjans Pająk" },
    slug: { en: "spider-solitaire", es: "solitario-spider", pt: "paciencia-spider", tr: "spider-solitaire", fr: "spider-solitaire", de: "spider-solitaer", it: "solitario-spider", pl: "pasjans-pajak" },
    blurb: {
      en: "Two decks, ten columns, 1, 2 or 4 suits.",
      es: "Dos barajas, diez columnas, 1, 2 o 4 palos.",
      pt: "Dois baralhos, dez colunas, 1, 2 ou 4 naipes.",
      tr: "İki deste, on sütun, 1, 2 ya da 4 tür.",
      fr: "Deux jeux, dix colonnes, 1, 2 ou 4 couleurs.",
      de: "Zwei Decks, zehn Spalten, 1, 2 oder 4 Farben.",
      it: "Due mazzi, dieci colonne, 1, 2 o 4 semi.",
      pl: "Dwie talie, dziesięć kolumn, 1, 2 lub 4 kolory.",
    },
  },
  {
    id: "freecell",
    art: "freecell",
    category: "cards",
    daily: true,
    original: true,
    name: { en: "FreeCell", es: "FreeCell (Carta Blanca)", pt: "FreeCell", tr: "FreeCell", fr: "FreeCell", de: "FreeCell", it: "FreeCell", pl: "FreeCell" },
    slug: { en: "freecell", es: "solitario-carta-blanca", pt: "freecell", tr: "freecell", fr: "freecell", de: "freecell", it: "freecell", pl: "freecell" },
    blurb: {
      en: "Every card face up. Pure strategy.",
      es: "Todas las cartas a la vista. Pura estrategia.",
      pt: "Todas as cartas à vista. Pura estratégia.",
      tr: "Bütün kartlar açık. Tamamen strateji.",
      fr: "Toutes les cartes visibles. Pure stratégie.",
      de: "Alle Karten offen. Reine Strategie.",
      it: "Tutte le carte scoperte. Pura strategia.",
      pl: "Wszystkie karty odkryte. Czysta strategia.",
    },
  },
  {
    id: "mahjong",
    art: "mahjong",
    category: "puzzle",
    daily: true,
    name: { en: "Mahjong Solitaire", es: "Mahjong", pt: "Mahjong", tr: "Mahjong", fr: "Mahjong", de: "Mahjong", it: "Mahjong", pl: "Mahjong" },
    slug: { en: "mahjong-solitaire", es: "mahjong", pt: "mahjong", tr: "mahjong", fr: "mahjong", de: "mahjong", it: "mahjong", pl: "mahjong" },
    blurb: {
      en: "Match pairs of free tiles. Every board can be cleared.",
      es: "Empareja fichas libres. Todos los tableros tienen solución.",
      pt: "Combine pares de peças livres. Todo tabuleiro tem solução.",
      tr: "Serbest taşları eşleştir. Her tahta temizlenebilir.",
      fr: "Associez les tuiles libres. Chaque plateau peut être terminé.",
      de: "Finde Paare freier Steine. Jedes Brett ist lösbar.",
      it: "Abbina le coppie di tessere libere. Ogni schema si può risolvere.",
      pl: "Łącz pary wolnych kafelków. Każdą planszę da się rozebrać.",
    },
  },
  {
    id: "jigsaw",
    art: "jigsaw",
    category: "puzzle",
    daily: true,
    name: { en: "Jigsaw Puzzles", es: "Rompecabezas", pt: "Quebra-cabeça", tr: "Yapboz", fr: "Puzzle", de: "Puzzle", it: "Puzzle", pl: "Puzzle" },
    slug: { en: "jigsaw-puzzles", es: "rompecabezas", pt: "quebra-cabeca", tr: "yapboz", fr: "puzzle-en-ligne", de: "puzzle-spiele", it: "puzzle-online", pl: "puzzle-online" },
    blurb: {
      en: "Drag real jigsaw pieces into place. Easy to Hard, plus a daily.",
      es: "Arrastra piezas de verdad a su sitio. De fácil a difícil, con diario.",
      pt: "Arraste peças de verdade para o lugar. Do fácil ao difícil, com diário.",
      tr: "Gerçek yapboz parçalarını yerine sürükle. Kolaydan zora, günlük de var.",
      fr: "Placez de vraies pièces de puzzle. De facile à difficile, avec le puzzle du jour.",
      de: "Echte Puzzleteile an ihren Platz ziehen. Leicht bis schwer, mit Tagespuzzle.",
      it: "Trascina i pezzi del puzzle al loro posto. Da Facile a Difficile, più uno al giorno.",
      pl: "Układaj prawdziwe puzzle, przeciągając elementy na miejsce. Od łatwego do trudnego, plus puzzle dnia.",
    },
  },
  {
    id: "2048",
    art: "2048",
    category: "puzzle",
    original: true,
    daily: true,
    name: { en: "2048", es: "2048", pt: "2048", tr: "2048", fr: "2048", de: "2048", it: "2048", pl: "2048" },
    slug: { en: "2048", es: "2048", pt: "2048", tr: "2048", fr: "2048", de: "2048", it: "2048", pl: "2048" },
    blurb: {
      en: "Slide, merge, reach 2048.",
      es: "Desliza, une y llega a 2048.",
      pt: "Deslize, junte e chegue a 2048.",
      tr: "Kaydır, birleştir, 2048'e ulaş.",
      fr: "Glissez, fusionnez, atteignez 2048.",
      de: "Schieben, verschmelzen, 2048 erreichen.",
      it: "Fai scorrere, unisci, arriva a 2048.",
      pl: "Przesuwaj, łącz, dojdź do 2048.",
    },
  },
  {
    id: "blockpuzzle",
    art: "blockpuzzle",
    category: "puzzle",
    daily: true,
    name: { en: "Block Puzzle", es: "Block Puzzle", pt: "Jogo de Blocos", tr: "Blok Oyunu", fr: "Block Puzzle", de: "Block Puzzle", it: "Blocchi", pl: "Klocki" },
    slug: { en: "block-puzzle", es: "block-puzzle", pt: "jogo-de-blocos", tr: "blok-oyunu", fr: "block-puzzle", de: "block-puzzle", it: "blocchi", pl: "klocki" },
    blurb: {
      en: "Drag blocks, fill lines, clear the pond.",
      es: "Arrastra bloques, llena líneas y limpia el estanque.",
      pt: "Arraste blocos, complete linhas e limpe a lagoa.",
      tr: "Blokları sürükle, çizgileri doldur, göleti temizle.",
      fr: "Glissez des blocs, remplissez des lignes, videz la mare.",
      de: "Blöcke ziehen, Reihen füllen, den Teich leeren.",
      it: "Trascina i blocchi, completa le righe, libera lo stagno.",
      pl: "Przeciągaj klocki, uzupełniaj linie, czyść staw.",
    },
  },
  {
    id: "nonograms",
    art: "nonograms",
    category: "puzzle",
    daily: true,
    name: { en: "Nonograms", es: "Nonogramas", pt: "Nonograma", tr: "Nonogram", fr: "Logimage", de: "Nonogramm", it: "Nonogrammi", pl: "Nonogramy" },
    slug: { en: "nonograms", es: "nonogramas", pt: "nonograma", tr: "nonogram", fr: "logimage", de: "nonogramm", it: "nonogrammi", pl: "nonogramy" },
    blurb: {
      en: "Use the number clues to paint a hidden picture.",
      es: "Usa las pistas numéricas para pintar un dibujo oculto.",
      pt: "Use as pistas de números para pintar um desenho escondido.",
      tr: "Sayı ipuçlarıyla gizli resmi boya.",
      fr: "Suivez les nombres pour révéler un dessin caché.",
      de: "Mit Zahlenhinweisen ein verstecktes Bild malen.",
      it: "Usa i numeri per dipingere un'immagine nascosta.",
      pl: "Odkryj ukryty obrazek dzięki liczbom podpowiedzi.",
    },
  },
  {
    id: "sudoku",
    art: "sudoku",
    category: "puzzle",
    daily: true,
    name: { en: "Sudoku", es: "Sudoku", pt: "Sudoku", tr: "Sudoku", fr: "Sudoku", de: "Sudoku", it: "Sudoku", pl: "Sudoku" },
    slug: { en: "sudoku", es: "sudoku", pt: "sudoku", tr: "sudoku", fr: "sudoku", de: "sudoku", it: "sudoku", pl: "sudoku" },
    blurb: {
      en: "Easy to expert, plus a daily board.",
      es: "De fácil a experto, con tablero diario.",
      pt: "Do fácil ao expert, com desafio diário.",
      tr: "Kolaydan uzmana, günlük tahtayla.",
      fr: "De facile à expert, avec la grille du jour.",
      de: "Von leicht bis Experte, mit Tagesrätsel.",
      it: "Da facile a esperto, più una griglia al giorno.",
      pl: "Od łatwego do eksperta, plus plansza dnia.",
    },
  },
  {
    id: "minesweeper",
    art: "minesweeper",
    category: "puzzle",
    daily: true,
    original: true,
    name: { en: "Minesweeper", es: "Buscaminas", pt: "Campo Minado", tr: "Mayın Tarlası", fr: "Démineur", de: "Minesweeper", it: "Campo minato", pl: "Saper" },
    slug: { en: "minesweeper", es: "buscaminas", pt: "campo-minado", tr: "mayin-tarlasi", fr: "demineur", de: "minesweeper", it: "campo-minato", pl: "saper" },
    blurb: {
      en: "The classic, rebuilt for touch screens.",
      es: "El clásico, rehecho para pantallas táctiles.",
      pt: "O clássico, refeito para telas de toque.",
      tr: "Klasik oyun, dokunmatik ekrana göre yenilendi.",
      fr: "Le classique, repensé pour le tactile.",
      de: "Der Klassiker, neu gebaut für Touchscreens.",
      it: "Il classico, rifatto per i touch screen.",
      pl: "Klasyk przebudowany na ekrany dotykowe.",
    },
  },
  {
    id: "chess",
    art: "chess",
    category: "board",
    name: { en: "Chess", es: "Ajedrez", pt: "Xadrez", tr: "Satranç", fr: "Échecs", de: "Schach", it: "Scacchi", pl: "Szachy" },
    slug: { en: "chess", es: "ajedrez", pt: "xadrez", tr: "satranc", fr: "echecs", de: "schach", it: "scacchi", pl: "szachy" },
    blurb: {
      en: "Play the bot from Easy to Hard, or a friend.",
      es: "Juega contra la computadora o un amigo.",
      pt: "Jogue contra o computador ou um amigo.",
      tr: "Bilgisayara ya da bir arkadaşına karşı oyna.",
      fr: "Jouez contre l'ordinateur ou un ami.",
      de: "Spiele gegen den Computer oder einen Freund.",
      it: "Sfida il bot da Facile a Difficile, o un amico.",
      pl: "Graj z botem od łatwego do trudnego lub ze znajomym.",
    },
  },
  {
    id: "checkers",
    art: "checkers",
    category: "board",
    name: { en: "Checkers", es: "Damas", pt: "Damas", tr: "Dama", fr: "Jeu de dames", de: "Dame", it: "Dama", pl: "Warcaby" },
    slug: { en: "checkers", es: "damas", pt: "jogo-de-damas", tr: "dama", fr: "jeu-de-dames", de: "dame-spiel", it: "dama", pl: "warcaby" },
    blurb: {
      en: "Jump, crown and clear the board. Bot or friend.",
      es: "Salta, corona y limpia el tablero. Bot o amigo.",
      pt: "Pule, vire dama e limpe o tabuleiro. Bot ou amigo.",
      tr: "Atla, dama çıkar, tahtayı temizle. Bot ya da arkadaş.",
      fr: "Sautez, allez à dame et videz le damier.",
      de: "Springen, Dame werden, Brett leeren. Bot oder Freund.",
      it: "Salta, fai dama e libera la scacchiera. Bot o amico.",
      pl: "Skacz, koronuj i czyść planszę. Bot lub znajomy.",
    },
  },
  {
    id: "dominoes",
    art: "dominoes",
    category: "board",
    name: { en: "Dominoes", es: "Dominó", pt: "Dominó", tr: "Domino", fr: "Dominos", de: "Domino", it: "Domino", pl: "Domino" },
    slug: { en: "dominoes", es: "domino", pt: "domino", tr: "domino", fr: "dominos", de: "domino-spiel", it: "domino", pl: "domino" },
    blurb: {
      en: "Match the ends, empty your hand, beat Hops to 100.",
      es: "Casa las puntas, vacía tu mano y gánale a Hops.",
      pt: "Combine as pontas, bata e vença o Hops.",
      tr: "Uçları eşleştir, elini bitir, Hops'u yen.",
      fr: "Assortissez les bouts, videz votre main, battez Hops.",
      de: "Enden anlegen, Hand leeren, Hops schlagen.",
      it: "Abbina le estremità, svuota la mano, batti Hops a 100.",
      pl: "Dopasuj końce, opróżnij rękę, pokonaj Hops do 100.",
    },
  },
  {
    id: "snake",
    art: "snake",
    category: "arcade",
    original: true,
    name: { en: "Snake", es: "Snake", pt: "Jogo da Cobrinha", tr: "Yılan Oyunu", fr: "Jeu du serpent", de: "Snake", it: "Serpente", pl: "Wąż" },
    slug: { en: "snake-game", es: "snake", pt: "jogo-da-cobrinha", tr: "yilan-oyunu", fr: "jeu-du-serpent", de: "snake", it: "serpente", pl: "waz" },
    blurb: {
      en: "Swipe to steer. How long can you grow?",
      es: "Desliza para girar. ¿Hasta dónde llegarás?",
      pt: "Deslize para virar. Até onde você chega?",
      tr: "Kaydırarak yönlendir. Ne kadar uzayabilirsin?",
      fr: "Glissez pour tourner. Jusqu'où irez-vous ?",
      de: "Wische zum Lenken. Wie lang wirst du?",
      it: "Scorri per guidare. Fino a che lunghezza arrivi?",
      pl: "Przesuwaj palcem, by sterować. Jak długo urośniesz?",
    },
  },
  {
    id: "bubbleshooter",
    art: "bubbleshooter",
    category: "arcade",
    original: true,
    daily: true,
    name: { en: "Bubble Shooter", es: "Bubble Shooter", pt: "Bubble Shooter", tr: "Balon Patlatma", fr: "Bubble Shooter", de: "Bubble Shooter", it: "Bolle", pl: "Kulki" },
    slug: { en: "bubble-shooter", es: "bubble-shooter", pt: "bubble-shooter", tr: "balon-patlatma", fr: "bubble-shooter", de: "bubble-shooter", it: "bubble-shooter", pl: "kulki" },
    blurb: {
      en: "Aim, bounce and pop your way through endless levels.",
      es: "Apunta, rebota y explota burbujas en niveles sin fin.",
      pt: "Mire, quique e estoure bolinhas em fases sem fim.",
      tr: "Nişan al, sektir, sonsuz bölümde balon patlat.",
      fr: "Visez, rebondissez, éclatez des bulles sans fin.",
      de: "Zielen, abprallen, platzen lassen: endlose Level.",
      it: "Mira, rimbalza e fai scoppiare bolle in livelli infiniti.",
      pl: "Celuj, odbijaj i rozbijaj kulki na niekończących się poziomach.",
    },
  },
  {
    id: "watersort",
    art: "watersort",
    category: "puzzle",
    daily: true,
    name: { en: "Water Sort", es: "Ordenar colores", pt: "Water Sort", tr: "Su Sıralama", fr: "Water Sort", de: "Water Sort", it: "Water Sort", pl: "Water Sort" },
    slug: { en: "water-sort", es: "ordenar-colores", pt: "water-sort", tr: "water-sort", fr: "water-sort", de: "water-sort", it: "water-sort", pl: "water-sort" },
    blurb: {
      en: "Pour coloured water until every jar is one colour.",
      es: "Vierte agua de colores hasta que cada frasco sea de un color.",
      pt: "Despeje água colorida até cada pote ter uma só cor.",
      tr: "Her kavanoz tek renk olana kadar renkli suyu dök.",
      fr: "Versez l'eau colorée jusqu'à un bocal par couleur.",
      de: "Gieß farbiges Wasser, bis jedes Glas einfarbig ist.",
      it: "Versa l'acqua colorata finché ogni barattolo ha un solo colore.",
      pl: "Przelewaj kolorową wodę, aż w każdym słoju będzie jeden kolor.",
    },
  },
  {
    id: "rivercrossing",
    art: "rivercrossing",
    category: "puzzle",
    daily: true,
    name: { en: "River Crossing", es: "Cruzar el río", pt: "Travessia do Rio", tr: "Nehri Geç", fr: "Traversée du fleuve", de: "Fluss überqueren", it: "Attraversa il fiume", pl: "Przeprawa przez rzekę" },
    slug: { en: "river-crossing", es: "cruzar-el-rio", pt: "travessia-do-rio", tr: "nehri-gec", fr: "traversee-du-fleuve", de: "fluss-ueberqueren", it: "attraversa-il-fiume", pl: "przeprawa-przez-rzeke" },
    blurb: {
      en: "Row foxes and chickens across the river without anyone being eaten.",
      es: "Cruza zorros y gallinas el río sin que nadie se coma a nadie.",
      pt: "Atravesse raposas e galinhas o rio sem que ninguém seja comido.",
      tr: "Tilkileri ve tavukları kimse yenmeden nehrin karşısına geçir.",
      fr: "Faites traverser renards et poules sans que personne soit mangé.",
      de: "Bring Füchse und Hühner über den Fluss, ohne dass jemand gefressen wird.",
      it: "Fai attraversare il fiume a volpi e galline senza che nessuno venga mangiato.",
      pl: "Przewieź przez rzekę lisy i kury tak, by nikt nikogo nie zjadł.",
    },
  },
  {
    id: "tictactoe",
    art: "tictactoe",
    category: "board",
    name: { en: "Tic-Tac-Toe", es: "Tres en raya", pt: "Jogo da Velha", tr: "XOX", fr: "Morpion", de: "Tic Tac Toe", it: "Tris", pl: "Kółko i krzyżyk" },
    slug: { en: "tic-tac-toe", es: "tres-en-raya", pt: "jogo-da-velha", tr: "xox", fr: "morpion", de: "tic-tac-toe", it: "tris", pl: "kolko-i-krzyzyk" },
    blurb: {
      en: "Beat the bot or a friend on one screen.",
      es: "Gana a la computadora o a un amigo.",
      pt: "Vença o computador ou um amigo.",
      tr: "Bilgisayarı ya da arkadaşını yen.",
      fr: "Battez l'ordinateur ou un ami.",
      de: "Schlage den Computer oder einen Freund.",
      it: "Batti il bot o un amico su un solo schermo.",
      pl: "Pokonaj bota lub znajomego na jednym ekranie.",
    },
  },
  {
    id: "wordguess",
    art: "wordguess",
    category: "word",
    daily: true,
    name: { en: "Word Guess", es: "Adivina la palabra", pt: "Adivinhe a Palavra", tr: "Kelime Tahmin", fr: "Mot mystère", de: "Wörter raten", it: "Indovina la parola", pl: "Zgadnij słowo" },
    slug: { en: "word-guess", es: "adivina-la-palabra", pt: "adivinhe-a-palavra", tr: "kelime-tahmin", fr: "mot-mystere", de: "woerter-raten", it: "indovina-la-parola", pl: "zgadnij-slowo" },
    blurb: {
      en: "Guess the hidden 5-letter word in 6 tries.",
      es: "Adivina la palabra de 5 letras en 6 intentos.",
      pt: "Adivinhe a palavra de 5 letras em 6 tentativas.",
      tr: "Gizli 5 harfli kelimeyi 6 denemede bul.",
      fr: "Trouvez le mot de 5 lettres en 6 essais.",
      de: "Errate das Wort mit 5 Buchstaben in 6 Versuchen.",
      it: "Indovina la parola nascosta di 5 lettere in 6 tentativi.",
      pl: "Zgadnij ukryte 5-literowe słowo w 6 próbach.",
    },
  },
  {
    id: "wordquad",
    art: "wordquad",
    category: "word",
    daily: true,
    name: { en: "Word Guess Quad", es: "Adivina 4 palabras", pt: "Quarteto de Palavras", tr: "Dörtlü Kelime Tahmin", fr: "Mot mystère x4", de: "Vier Wörter raten", it: "Indovina 4 parole", pl: "Zgadnij 4 słowa" },
    slug: { en: "word-guess-quad", es: "adivina-4-palabras", pt: "quarteto-de-palavras", tr: "dortlu-kelime-tahmin", fr: "mot-mystere-x4", de: "vier-woerter-raten", it: "indovina-4-parole", pl: "zgadnij-4-slowa" },
    blurb: {
      en: "Guess 4 hidden words at once, or 8 on the big board. One keyboard, every guess counts on every board.",
      es: "Adivina 4 palabras ocultas a la vez, u 8 en el tablero grande. Un solo teclado y cada intento cuenta en todos los tableros.",
      pt: "Adivinhe 4 palavras ao mesmo tempo, ou 8 no tabuleiro grande. Um só teclado e cada palpite vale em todos os tabuleiros.",
      tr: "Aynı anda 4 gizli kelimeyi, büyük tahtada 8'ini bul. Tek klavye, her tahmin tüm tahtalarda sayılır.",
      fr: "Trouvez 4 mots cachés à la fois, ou 8 sur le grand plateau. Un seul clavier, chaque essai compte sur toutes les grilles.",
      de: "Errate 4 versteckte Wörter gleichzeitig, oder 8 auf dem großen Brett. Eine Tastatur, jeder Versuch zählt auf allen Feldern.",
      it: "Indovina 4 parole nascoste insieme, o 8 nel tabellone grande. Una sola tastiera, ogni tentativo vale su tutte le griglie.",
      pl: "Zgadnij 4 ukryte słowa naraz albo 8 na dużej planszy. Jedna klawiatura, każda próba liczy się na wszystkich planszach.",
    },
  },
  {
    id: "flags",
    art: "flags",
    category: "puzzle",
    daily: true,
    name: { en: "Flag Quiz", es: "Juego de banderas", pt: "Quiz de Bandeiras", tr: "Bayrak Bilmece", fr: "Quiz des drapeaux", de: "Flaggen-Quiz", it: "Quiz bandiere", pl: "Flagi quiz" },
    slug: { en: "flag-quiz", es: "juego-de-banderas", pt: "quiz-de-bandeiras", tr: "bayrak-bilmece", fr: "quiz-drapeaux", de: "flaggen-quiz", it: "quiz-bandiere", pl: "flagi-quiz" },
    blurb: {
      en: "Name the country of every flag, then guess the Daily country from its outline with distance and direction clues.",
      es: "Adivina el país de cada bandera y descubre el país del día por su silueta, con pistas de distancia y dirección.",
      pt: "Diga de que país é cada bandeira e descubra o país do dia pelo contorno, com dicas de distância e direção.",
      tr: "Her bayrağın hangi ülkeye ait olduğunu bul, günün ülkesini de mesafe ve yön ipuçlarıyla şeklinden tahmin et.",
      fr: "Trouvez le pays de chaque drapeau, puis devinez le pays du jour d'après sa silhouette, avec distance et direction.",
      de: "Errate das Land zu jeder Flagge und dann das Land des Tages an seinem Umriss, mit Entfernung und Richtung als Hinweis.",
      it: "Indovina il paese di ogni bandiera, poi il paese del giorno dalla sua sagoma, con indizi su distanza e direzione.",
      pl: "Odgadnij kraj każdej flagi, a potem kraj dnia po jego kształcie, z podpowiedziami o odległości i kierunku.",
    },
  },
  {
    id: "mapquiz",
    art: "mapquiz",
    category: "puzzle",
    daily: true,
    name: { en: "Map Quiz", es: "Juego de mapas", pt: "Jogo dos Países", tr: "Harita Oyunu", fr: "Quiz des pays", de: "Länder-Quiz", it: "Quiz geografia", pl: "Quiz geograficzny" },
    slug: { en: "map-quiz", es: "juego-de-mapas", pt: "jogo-dos-paises", tr: "harita-oyunu", fr: "quiz-pays-du-monde", de: "laender-quiz", it: "quiz-geografia", pl: "quiz-geograficzny" },
    blurb: {
      en: "Tap the country on the map: Europe, Africa, Asia, the Americas and the whole world, level by level, plus a Daily.",
      es: "Toca el país en el mapa: Europa, África, Asia, América y el mundo entero, nivel a nivel, y un reto diario.",
      pt: "Toque no país no mapa: Europa, África, Ásia, Américas e o mundo todo, fase a fase, e um desafio diário.",
      tr: "Haritada ülkeye dokun: Avrupa, Afrika, Asya, Amerika ve tüm dünya, seviye seviye, bir de günlük harita.",
      fr: "Touchez le pays sur la carte : Europe, Afrique, Asie, Amériques et le monde entier, niveau par niveau, plus un défi du jour.",
      de: "Tippe das Land auf der Karte an: Europa, Afrika, Asien, Amerika und die ganze Welt, Level für Level, dazu ein tägliches Rätsel.",
      it: "Tocca il paese sulla mappa: Europa, Africa, Asia, Americhe e il mondo intero, livello per livello, più una sfida del giorno.",
      pl: "Wskaż kraj na mapie: Europa, Afryka, Azja, obie Ameryki i cały świat, poziom po poziomie, do tego codzienna mapa.",
    },
  },
  {
    id: "wordsearch",
    art: "wordsearch",
    category: "word",
    daily: true,
    name: { en: "Word Search", es: "Sopa de letras", pt: "Caça-Palavras", tr: "Kelime Avı", fr: "Mots mêlés", de: "Wortsuche", it: "Cerca parole", pl: "Wykreślanka" },
    slug: { en: "word-search", es: "sopa-de-letras", pt: "caca-palavras", tr: "kelime-avi", fr: "mots-meles", de: "wortsuche", it: "cerca-parole", pl: "wykreslanka" },
    blurb: {
      en: "Find every hidden word. Drag to select.",
      es: "Encuentra todas las palabras ocultas.",
      pt: "Encontre todas as palavras escondidas.",
      tr: "Gizli kelimelerin hepsini bul.",
      fr: "Trouvez tous les mots cachés.",
      de: "Finde alle versteckten Wörter.",
      it: "Trova tutte le parole nascoste. Trascina per selezionare.",
      pl: "Znajdź wszystkie ukryte słowa. Przeciągaj, by zaznaczać.",
    },
  },
  {
    id: "scramble",
    art: "scramble",
    category: "word",
    daily: true,
    name: { en: "Word Scramble", es: "Palabras desordenadas", pt: "Anagramas", tr: "Anagram", fr: "Mots mélangés", de: "Buchstabensalat", it: "Anagrammi", pl: "Anagramy" },
    slug: { en: "word-scramble", es: "palabras-desordenadas", pt: "anagramas", tr: "anagram", fr: "mots-melanges", de: "buchstabensalat", it: "anagrammi", pl: "anagramy" },
    blurb: {
      en: "Put the muddled letters back in order to spell each word.",
      es: "Ordena las letras revueltas para formar cada palabra.",
      pt: "Coloque as letras embaralhadas em ordem e forme cada palavra.",
      tr: "Karışık harfleri sıraya koy, her kelimeyi bul.",
      fr: "Remettez les lettres dans l'ordre pour retrouver chaque mot.",
      de: "Bring die durcheinandergewirbelten Buchstaben in die richtige Reihenfolge.",
      it: "Rimetti in ordine le lettere confuse per formare ogni parola.",
      pl: "Ułóż pomieszane litery w odpowiedniej kolejności i odgadnij każde słowo.",
    },
  },
  {
    id: "groups",
    art: "groups",
    category: "word",
    daily: true,
    name: { en: "Word Groups", es: "Agrupar palabras", pt: "Agrupar Palavras", tr: "Kelime Grupları", fr: "Groupes de mots", de: "Wortgruppen", it: "Gruppi di parole", pl: "Grupy słów" },
    slug: { en: "word-grouping-game", es: "agrupar-palabras", pt: "agrupar-palavras", tr: "kelime-gruplari", fr: "groupes-de-mots", de: "wortgruppen", it: "gruppi-di-parole", pl: "grupy-slow" },
    blurb: {
      en: "Sort 16 words into 4 hidden groups. Four mistakes allowed.",
      es: "Ordena 16 palabras en 4 grupos ocultos. Tienes cuatro errores.",
      pt: "Separe 16 palavras em 4 grupos escondidos. Você tem quatro erros.",
      tr: "16 kelimeyi 4 gizli gruba ayır. Dört hata hakkın var.",
      fr: "Classez 16 mots en 4 groupes cachés. Quatre erreurs permises.",
      de: "Ordne 16 Wörter in 4 versteckte Gruppen. Vier Fehler erlaubt.",
      it: "Dividi 16 parole in 4 gruppi nascosti. Quattro errori concessi.",
      pl: "Posortuj 16 słów do 4 ukrytych grup. Masz cztery błędy.",
    },
  },
  {
    id: "wordladder",
    art: "wordladder",
    category: "word",
    daily: true,
    original: true,
    name: { en: "Word Ladder", es: "Escalera de palabras", pt: "Escada de palavras", tr: "Kelime Merdiveni", fr: "Échelle de mots", de: "Wortleiter", it: "Scala di parole", pl: "Drabina słów" },
    slug: { en: "word-ladder", es: "escalera-de-palabras", pt: "escada-de-palavras", tr: "kelime-merdiveni", fr: "echelle-de-mots", de: "wortleiter", it: "scala-di-parole", pl: "drabina-slow" },
    blurb: {
      en: "Change one letter at a time to turn the start word into the target.",
      es: "Cambia una letra cada vez hasta llegar a la palabra final.",
      pt: "Troque uma letra por vez até chegar à palavra final.",
      tr: "Her adımda tek harf değiştir, hedef kelimeye ulaş.",
      fr: "Changez une lettre à la fois jusqu'au mot d'arrivée.",
      de: "Ändere immer einen Buchstaben, bis du beim Zielwort bist.",
      it: "Cambia una lettera alla volta per trasformare la parola di partenza in quella finale.",
      pl: "Zmieniaj po jednej literze, by zamienić słowo startowe w docelowe.",
    },
  },
  {
    id: "hangman",
    art: "hangman",
    category: "word",
    daily: true,
    original: true,
    name: { en: "Hangman", es: "Ahorcado", pt: "Jogo da Forca", tr: "Adam Asmaca", fr: "Pendu", de: "Galgenmännchen", it: "Impiccato", pl: "Wisielec" },
    slug: { en: "hangman", es: "ahorcado", pt: "jogo-da-forca", tr: "adam-asmaca", fr: "jeu-du-pendu", de: "galgenmaennchen", it: "impiccato", pl: "wisielec" },
    blurb: {
      en: "Guess the hidden word letter by letter before the chalk figure takes a splash.",
      es: "Adivina la palabra oculta letra a letra antes de que el muñeco se dé un chapuzón.",
      pt: "Adivinhe a palavra escondida letra por letra antes que o boneco caia na água.",
      tr: "Tebeşir adam suya düşmeden gizli kelimeyi harf harf bul.",
      fr: "Devinez le mot caché lettre par lettre avant que le bonhomme fasse plouf.",
      de: "Errate das geheime Wort Buchstabe für Buchstabe, bevor das Männchen baden geht.",
      it: "Indovina la parola nascosta lettera per lettera prima che l'omino di gesso faccia un tuffo.",
      pl: "Odgadnij ukryte słowo litera po literze, zanim kredowy ludzik wpadnie do wody.",
    },
  },
  {
    id: "hopsketch",
    art: "hopsketch",
    category: "word",
    original: true,
    name: { en: "Hopsketch", es: "Hopsketch", pt: "Hopsketch", tr: "Hopsketch", fr: "Hopsketch", de: "Hopsketch", it: "Hopsketch", pl: "Hopsketch" },
    slug: { en: "guess-the-drawing", es: "adivina-el-dibujo", pt: "desenhe-e-adivinhe", tr: "ciz-ve-tahmin-et", fr: "devine-le-dessin", de: "zeichnen-und-raten", it: "disegna-e-indovina", pl: "kalambury" },
    blurb: {
      en: "Guess the drawing with up to 8 friends: one draws, everyone else races to guess the word.",
      es: "Adivina el dibujo con hasta 8 amigos: uno dibuja y los demás compiten por adivinar la palabra.",
      pt: "Desenhe e adivinhe com até 8 amigos: um desenha e os outros correm para acertar a palavra.",
      tr: "8 arkadaşına kadar çiz ve tahmin et: biri çizer, diğerleri kelimeyi ilk bulmak için yarışır.",
      fr: "Devinez le dessin avec jusqu'à 8 amis : l'un dessine, les autres font la course pour trouver le mot.",
      de: "Zeichnen und Raten mit bis zu 8 Freunden: Einer zeichnet, alle anderen raten um die Wette.",
      it: "Disegna e indovina con fino a 8 amici: uno disegna, gli altri fanno a gara a indovinare la parola.",
      pl: "Kalambury z nawet 8 znajomymi: jedna osoba rysuje, a reszta ściga się, kto pierwszy zgadnie hasło.",
    },
  },
  {
    id: "xmasquiz",
    art: "xmasquiz",
    category: "word",
    daily: true,
    original: true,
    name: { en: "Christmas Quiz", es: "Quiz de Navidad", pt: "Quiz de Natal", tr: "Yılbaşı Bilgi Yarışması", fr: "Quiz de Noël", de: "Weihnachtsquiz", it: "Quiz di Natale", pl: "Quiz świąteczny" },
    slug: { en: "christmas-quiz", es: "quiz-de-navidad", pt: "quiz-de-natal", tr: "yilbasi-bilgi-yarismasi", fr: "quiz-de-noel", de: "weihnachtsquiz", it: "quiz-di-natale", pl: "quiz-swiateczny" },
    blurb: {
      en: "Christmas trivia, movies, songs, riddles and emoji: play solo, pass the phone round the table or online with up to 8.",
      es: "Trivial navideño, películas, canciones, adivinanzas y emojis: solo, pasando el móvil o online con hasta 8.",
      pt: "Perguntas de Natal, filmes, músicas, charadas e emojis: sozinho, passando o celular ou online com até 8.",
      tr: "Noel ve yılbaşı soruları, filmler, şarkılar, bilmeceler ve emojiler: tek başına, telefonu dolaştırarak ya da 8 kişiye kadar çevrimiçi.",
      fr: "Quiz de Noël : traditions, films, chansons, devinettes et emojis, en solo, en se passant le téléphone ou en ligne jusqu'à 8.",
      de: "Weihnachtsquiz mit Fragen zu Bräuchen, Filmen, Liedern, Rätseln und Emojis: allein, reihum am Handy oder online mit bis zu 8.",
      it: "Quiz di Natale su tradizioni, film, canzoni, indovinelli ed emoji: da solo, passandovi il telefono o online fino a 8.",
      pl: "Quiz świąteczny: tradycje, filmy, piosenki, zagadki i emoji. Solo, podając sobie telefon albo online do 8 osób.",
    },
  },
  {
    id: "bingo",
    art: "bingo",
    category: "board",
    original: true,
    name: { en: "Bingo", es: "Bingo", pt: "Bingo", tr: "Tombala", fr: "Loto", de: "Bingo", it: "Tombola", pl: "Bingo" },
    slug: { en: "bingo", es: "bingo", pt: "bingo", tr: "tombala", fr: "loto", de: "bingo", it: "tombola", pl: "bingo" },
    blurb: {
      en: "75-ball or 90-ball bingo: play Hops and friends, call a game at home with printable cards, or play online with up to 8.",
      es: "Bingo de 75 o 90 bolas: juega contra Hops, canta una partida en casa con cartones para imprimir u online con hasta 8.",
      pt: "Bingo de 75 ou 90 bolas: jogue contra o Hops, cante uma partida em casa com cartelas para imprimir ou online com até 8.",
      tr: "90 ya da 75 toplu tombala: Hops'a karşı oyna, evde kartları yazdırıp torbayı çek ya da 8 kişiye kadar çevrimiçi oyna.",
      fr: "Loto à 90 ou 75 boules : jouez contre Hops, animez une partie à la maison avec des cartons à imprimer, ou en ligne jusqu'à 8.",
      de: "Bingo mit 90 oder 75 Kugeln: gegen Hops spielen, zu Hause mit Karten zum Ausdrucken ziehen oder online mit bis zu 8.",
      it: "Tombola online gratis con 90 numeri (o bingo a 75): gioca contro Hops, fai il tabellone a casa con cartelle da stampare o online fino a 8.",
      pl: "Bingo na 90 lub 75 kul: graj z Hopsem, poprowadź losowanie w domu z kartami do druku albo graj online do 8 osób.",
    },
  },
  {
    id: "memory",
    art: "memory",
    category: "puzzle",
    daily: true,
    original: true,
    name: { en: "Memory Match", es: "Juego de Memoria", pt: "Jogo da Memória", tr: "Hafıza Oyunu", fr: "Jeu de Mémoire", de: "Paare finden", it: "Memory", pl: "Memory" },
    slug: { en: "memory-match", es: "juego-de-memoria", pt: "jogo-da-memoria", tr: "hafiza-oyunu", fr: "jeu-de-memoire", de: "paare-finden", it: "memory", pl: "memory" },
    blurb: {
      en: "Flip two cards, find the pairs: solo, against Hops, with friends or online.",
      es: "Gira dos cartas y encuentra las parejas: solo, contra Hops, con amigos u online.",
      pt: "Vire duas cartas e encontre os pares: sozinho, contra o Hops, com amigos ou online.",
      tr: "İki kart çevir, çiftleri bul: tek başına, Hops'a karşı, arkadaşlarla ya da çevrimiçi.",
      fr: "Retournez deux cartes, trouvez les paires : en solo, contre Hops, entre amis ou en ligne.",
      de: "Dreh zwei Karten um und finde die Paare: allein, gegen Hops, mit Freunden oder online.",
      it: "Gira due carte, trova le coppie: da solo, contro Hops, con gli amici o online.",
      pl: "Odwróć dwie karty i znajdź pary: solo, z Hops, ze znajomymi lub online.",
    },
  },
  {
    id: "shutthebox",
    art: "shutthebox",
    category: "board",
    daily: true,
    original: true,
    name: { en: "Shut the Box", es: "Cierra la Caja", pt: "Feche a Caixa", tr: "Kutuyu Kapat", fr: "Ferme la Boîte", de: "Klappenspiel", it: "Chiudi la scatola", pl: "Zamknij pudełko" },
    slug: { en: "shut-the-box", es: "cierra-la-caja", pt: "feche-a-caixa", tr: "kutuyu-kapat", fr: "ferme-la-boite", de: "klappenspiel", it: "chiudi-la-scatola", pl: "zamknij-pudelko" },
    blurb: {
      en: "Roll two dice and flip down tiles that add up. Shut every tile to win at once.",
      es: "Tira dos dados y baja las fichas que sumen la tirada. Bájalas todas para ganar.",
      pt: "Jogue dois dados e abaixe as peças que somam o resultado. Feche todas para vencer.",
      tr: "İki zar at, toplamı tutan kapakları kapat. Hepsini kapatırsan hemen kazanırsın.",
      fr: "Lancez deux dés et abaissez les tuiles qui font le total. Fermez tout pour gagner.",
      de: "Würfle mit zwei Würfeln und klappe passende Zahlen zu. Alle zu, und du gewinnst.",
      it: "Tira due dadi e abbassa le tessere che sommano il risultato. Chiudi tutte le tessere e vinci subito.",
      pl: "Rzuć dwiema kostkami i zamykaj kafelki o tej samej sumie. Zamknij wszystkie, by od razu wygrać.",
    },
  },
  {
    id: "battleship",
    art: "battleship",
    category: "board",
    name: { en: "Sea Battle", es: "Hundir la flota", pt: "Batalha Naval", tr: "Amiral Battı", fr: "Bataille navale", de: "Schiffe versenken", it: "Battaglia navale", pl: "Statki" },
    slug: { en: "sea-battle", es: "hundir-la-flota", pt: "batalha-naval", tr: "amiral-batti", fr: "bataille-navale", de: "schiffe-versenken", it: "battaglia-navale", pl: "statki" },
    blurb: {
      en: "Hide your boats, then sink Hops' fleet first.",
      es: "Esconde tus barcos y hunde la flota de Hops.",
      pt: "Esconda seus barcos e afunde a frota do Hops.",
      tr: "Gemilerini sakla, Hops'un filosunu önce batır.",
      fr: "Cachez vos bateaux et coulez la flotte de Hops.",
      de: "Versteck deine Boote und versenke Hops' Flotte.",
      it: "Nascondi le tue barche, poi affonda per primo la flotta di Hops.",
      pl: "Ukryj swoje łódki i pierwszy zatop flotę Hops.",
    },
  },
  {
    id: "ludo",
    art: "ludo",
    category: "board",
    name: { en: "Ludo", es: "Ludo", pt: "Ludo", tr: "Kızma Birader", fr: "Petits chevaux", de: "Ludo", it: "Non t'arrabbiare", pl: "Chińczyk" },
    slug: { en: "ludo", es: "ludo", pt: "ludo", tr: "kizma-birader", fr: "petits-chevaux", de: "ludo-spiel", it: "non-ti-arrabbiare", pl: "chinczyk" },
    blurb: {
      en: "Race your 4 tokens home against Hops' gang or friends.",
      es: "Lleva tus 4 fichas a casa contra Hops y sus amigos.",
      pt: "Leve suas 4 peças para casa contra o Hops e amigos.",
      tr: "4 taşını Hops'un ekibinden ya da arkadaşlarından önce eve götür.",
      fr: "Rentrez vos 4 pions avant Hops et sa bande, ou vos amis.",
      de: "Bring deine 4 Figuren vor Hops' Bande oder Freunden ins Ziel.",
      it: "Porta a casa le tue 4 pedine prima della banda di Hops o degli amici.",
      pl: "Doprowadź 4 pionki do domu przed bandą Hops lub znajomymi.",
    },
  },
  {
    id: "chinesecheckers",
    art: "chinesecheckers",
    category: "board",
    name: { en: "Chinese Checkers", es: "Damas chinas", pt: "Damas chinesas", tr: "Çin daması", fr: "Dames chinoises", de: "Sternhalma", it: "Dama cinese", pl: "Chińskie warcaby" },
    slug: { en: "chinese-checkers", es: "damas-chinas", pt: "damas-chinesas", tr: "cin-damasi", fr: "dames-chinoises", de: "sternhalma", it: "dama-cinese", pl: "chinskie-warcaby" },
    blurb: {
      en: "Hop your marbles across the star, 2 to 6 players.",
      es: "Salta con tus canicas por la estrella, de 2 a 6 jugadores.",
      pt: "Pule com suas bolinhas pela estrela, de 2 a 6 jogadores.",
      tr: "Bilyelerinle yıldızın öbür ucuna atla, 2-6 oyuncu.",
      fr: "Faites sauter vos billes à travers l'étoile, de 2 à 6.",
      de: "Spring mit deinen Murmeln quer über den Stern, 2 bis 6 Spieler.",
      it: "Fai saltare le tue biglie attraverso la stella, da 2 a 6 giocatori.",
      pl: "Skacz kulkami przez gwiazdę, 2–6 graczy.",
    },
  },
  {
    id: "connect4",
    art: "connect4",
    category: "board",
    name: { en: "4 in a Row", es: "4 en raya", pt: "4 em Linha", tr: "4 Taş", fr: "4 en ligne", de: "Vier in einer Reihe", it: "Forza 4", pl: "Cztery w rzędzie" },
    slug: { en: "4-in-a-row", es: "4-en-raya", pt: "4-em-linha", tr: "4-tas", fr: "4-en-ligne", de: "vier-in-einer-reihe", it: "forza-4", pl: "cztery-w-rzedzie" },
    blurb: {
      en: "Four in a row wins. Bot or friend.",
      es: "Cuatro en línea gana. Bot o amigo.",
      pt: "Quatro em linha vence. Bot ou amigo.",
      tr: "Dört taşı yan yana getiren kazanır.",
      fr: "Quatre alignés pour gagner.",
      de: "Vier in einer Reihe gewinnt.",
      it: "Quattro in fila e vinci. Bot o amico.",
      pl: "Cztery w rzędzie wygrywają. Bot lub znajomy.",
    },
  },
  {
    id: "reversi",
    art: "reversi",
    category: "board",
    name: { en: "Reversi", es: "Reversi", pt: "Reversi", tr: "Reversi", fr: "Reversi", de: "Reversi", it: "Othello", pl: "Reversi" },
    slug: { en: "reversi", es: "reversi", pt: "reversi", tr: "reversi", fr: "reversi", de: "reversi", it: "reversi", pl: "reversi" },
    blurb: {
      en: "Trap and flip discs. Most on the board wins.",
      es: "Encierra y voltea fichas. Gana quien tenga más.",
      pt: "Cerque e vire peças. Quem tiver mais vence.",
      tr: "Taşları sıkıştır ve çevir. En çok taşı olan kazanır.",
      fr: "Encerclez et retournez les pions. Le plus nombreux gagne.",
      de: "Steine einschließen und umdrehen. Wer mehr hat, gewinnt.",
      it: "Intrappola e gira i dischi. Vince chi ne ha di più sulla scacchiera.",
      pl: "Otaczaj i odwracaj pionki. Wygrywa ten, kto ma ich więcej.",
    },
  },
  {
    id: "spacerocks",
    art: "spacerocks",
    category: "arcade",
    original: true,
    daily: true,
    name: { en: "Space Rocks", es: "Rocas espaciales", pt: "Rochas Espaciais", tr: "Uzay Kayaları", fr: "Rochers de l'espace", de: "Weltraumfelsen", it: "Asteroidi", pl: "Asteroidy" },
    slug: { en: "asteroid-game", es: "juego-de-naves-espaciales", pt: "jogo-de-nave", tr: "uzay-oyunu", fr: "jeu-de-vaisseau-spatial", de: "raumschiff-spiel", it: "asteroidi", pl: "asteroidy" },
    blurb: {
      en: "Fly Hops' lily-pad ship and blast the space rocks.",
      es: "Pilota la nave nenúfar de Hops y rompe las rocas espaciales.",
      pt: "Pilote a nave de vitória-régia do Hops e quebre as rochas.",
      tr: "Hops'un nilüfer gemisini uçur, uzay kayalarını parçala.",
      fr: "Pilotez le vaisseau nénuphar de Hops et cassez les rochers.",
      de: "Flieg Hops' Seerosen-Schiff und knack die Weltraumfelsen.",
      it: "Pilota la navicella a ninfea di Hops e distruggi gli asteroidi.",
      pl: "Pilotuj statek Hops z liści lilii i rozwalaj kosmiczne skały.",
    },
  },
  {
    id: "minigolf",
    art: "minigolf",
    category: "arcade",
    daily: true,
    name: { en: "Mini Golf", es: "Minigolf", pt: "Mini Golf", tr: "Mini Golf", fr: "Mini-golf", de: "Minigolf", it: "Minigolf", pl: "Minigolf" },
    slug: { en: "mini-golf-game", es: "minigolf", pt: "mini-golf", tr: "mini-golf", fr: "mini-golf", de: "minigolf-spielen", it: "minigolf", pl: "minigolf" },
    blurb: {
      en: "Putt through hedge mazes, neon, canyons and snow.",
      es: "Golpea entre setos, neón, cañones y nieve.",
      pt: "Tacadas entre sebes, neon, cânions e neve.",
      tr: "Çitler, neon, kanyonlar ve kar arasında vur.",
      fr: "Jouez entre haies, néon, canyons et neige.",
      de: "Putte durch Hecken, Neon, Canyons und Schnee.",
      it: "Tira tra siepi, neon, canyon e neve.",
      pl: "Uderzaj wśród żywopłotów, neonów, kanionów i śniegu.",
    },
  },
  {
    id: "brickbreaker",
    art: "brickbreaker",
    category: "arcade",
    daily: true,
    name: { en: "Brick Breaker", es: "Brick Breaker", pt: "Quebra-Blocos", tr: "Blok Kırma", fr: "Casse-briques", de: "Brick Breaker", it: "Rompi mattoni", pl: "Łamacz cegieł" },
    slug: { en: "brick-breaker", es: "brick-breaker", pt: "quebra-blocos", tr: "blok-kirma-oyunu", fr: "casse-brique", de: "brick-breaker", it: "rompi-mattoni", pl: "lamacz-cegiel" },
    blurb: {
      en: "Bounce the ball, smash the bricks, catch the power-ups.",
      es: "Rebota la bola, rompe los ladrillos, atrapa los poderes.",
      pt: "Rebata a bola, quebre os blocos, pegue os poderes.",
      tr: "Topu sektir, blokları kır, güçleri yakala.",
      fr: "Renvoyez la balle, cassez les briques, attrapez les bonus.",
      de: "Ball abprallen lassen, Steine knacken, Extras fangen.",
      it: "Fai rimbalzare la palla, rompi i mattoni, afferra i potenziamenti.",
      pl: "Odbijaj piłkę, rozbijaj cegły, łap bonusy.",
    },
  },
  {
    id: "pinball",
    art: "pinball",
    category: "arcade",
    daily: true,
    name: { en: "Pinball", es: "Pinball", pt: "Pinball", tr: "Pinball", fr: "Flipper", de: "Flipper", it: "Flipper", pl: "Flipper" },
    slug: { en: "pinball-game", es: "pinball", pt: "pinball", tr: "pinball", fr: "flipper", de: "flipper", it: "flipper", pl: "flipper" },
    blurb: {
      en: "Flip, bump and light up the lake. Go for multiball!",
      es: "Golpea, rebota e ilumina el lago. ¡A por el multibola!",
      pt: "Rebata, quique e ilumine o lago. Rumo ao multibola!",
      tr: "Paletle vur, tamponlara çarp, gölü ışıklandır.",
      fr: "Flippez, rebondissez, illuminez le lac. Visez le multibille !",
      de: "Flippern, abprallen, den See erleuchten. Auf zum Multiball!",
      it: "Colpisci, rimbalza e illumina il lago. Punta al multiball!",
      pl: "Odbijaj, uderzaj i rozświetl jezioro. Celuj w multiball!",
    },
  },
  {
    id: "whackamole",
    art: "whackamole",
    category: "arcade",
    original: true,
    daily: true,
    name: { en: "Whack-a-Mole", es: "Golpea al topo", pt: "Acerte a Toupeira", tr: "Köstebek Vurma", fr: "Tape-taupe", de: "Hau den Maulwurf", it: "Acchiappa la talpa", pl: "Uderz kreta" },
    slug: { en: "whack-a-mole", es: "whack-a-mole", pt: "whack-a-mole", tr: "kostebek-oyunu", fr: "tape-taupe", de: "hau-den-maulwurf", it: "acchiappa-la-talpa", pl: "uderz-kreta" },
    blurb: {
      en: "Bonk the moles, grab the gold, let the turtle nap.",
      es: "Golpea los topos, caza el oro y deja dormir a la tortuga.",
      pt: "Acerte as toupeiras, pegue o ouro e deixe a tartaruga dormir.",
      tr: "Köstebeklere vur, altını kap, kaplumbağayı uyut.",
      fr: "Tapez les taupes, visez l'or, laissez dormir la tortue.",
      de: "Hau die Maulwürfe, schnapp dir Gold, lass die Schildkröte schlafen.",
      it: "Colpisci le talpe, prendi l'oro, lascia dormire la tartaruga.",
      pl: "Walnij krety, zgarnij złoto, pozwól żółwiowi pospać.",
    },
  },
  {
    id: "airhockey",
    art: "airhockey",
    category: "arcade",
    name: { en: "Air Hockey", es: "Air Hockey", pt: "Air Hockey", tr: "Air Hockey", fr: "Air Hockey", de: "Airhockey", it: "Air hockey", pl: "Cymbergaj" },
    slug: { en: "air-hockey", es: "air-hockey", pt: "air-hockey", tr: "air-hockey", fr: "air-hockey", de: "airhockey", it: "air-hockey", pl: "cymbergaj" },
    blurb: {
      en: "Slide your mallet, smash the pearl, beat Hops to 7.",
      es: "Desliza tu mazo, golpea la perla y gánale a Hops a 7.",
      pt: "Deslize o rebatedor, acerte a pérola e vença o Hops até 7.",
      tr: "Raketini kaydır, inciye vur, Hops'u 7'de yen.",
      fr: "Glissez votre maillet, frappez la perle, battez Hops en 7.",
      de: "Schläger schieben, Perle schießen, Hops bis 7 schlagen.",
      it: "Muovi il tuo spingidisco, colpisci la perla, batti Hops a 7.",
      pl: "Przesuwaj odbijak, odbij perłę, pokonaj Hopsa do 7.",
    },
  },
  {
    id: "dinorun",
    art: "dinorun",
    category: "arcade",
    daily: true,
    name: { en: "Dino Run", es: "Juego del dinosaurio", pt: "Jogo do Dinossauro", tr: "Dinozor Oyunu", fr: "Jeu du dinosaure", de: "Dino-Spiel", it: "Gioco del dinosauro", pl: "Gra dinozaur" },
    slug: { en: "dinosaur-game", es: "juego-del-dinosaurio", pt: "jogo-do-dinossauro", tr: "dinozor-oyunu", fr: "jeu-du-dinosaure", de: "dino-spiel", it: "gioco-del-dinosauro", pl: "gra-dinozaur" },
    blurb: {
      en: "Jump the reeds, duck the dragonflies, run as far as you can.",
      es: "Salta juncos, esquiva libélulas y corre lo más lejos que puedas.",
      pt: "Pule juncos, desvie das libélulas e corra o mais longe que puder.",
      tr: "Sazların üstünden atla, yusufçuklardan eğil, olabildiğince uzağa koş.",
      fr: "Sautez les roseaux, évitez les libellules, courez le plus loin possible.",
      de: "Über Schilf springen, unter Libellen ducken, so weit laufen wie du kannst.",
      it: "Salta le canne, schiva le libellule, corri più lontano che puoi.",
      pl: "Przeskakuj trzciny, unikaj ważek, biegnij jak najdalej.",
    },
  },
  {
    id: "pingpong",
    art: "pingpong",
    category: "arcade",
    name: { en: "Ping Pong", es: "Ping Pong", pt: "Ping Pong", tr: "Ping Pong", fr: "Ping-pong", de: "Ping Pong", it: "Ping Pong", pl: "Ping Pong" },
    slug: { en: "ping-pong-game", es: "ping-pong-online", pt: "jogo-de-ping-pong", tr: "masa-tenisi-oyunu", fr: "jeu-de-ping-pong", de: "ping-pong-spiel", it: "ping-pong", pl: "ping-pong" },
    blurb: {
      en: "Arcade ping pong on a pro table: beat Hops, play a friend or go online.",
      es: "Ping pong arcade en una mesa profesional: gana a Hops, juega con un amigo o en línea.",
      pt: "Ping pong arcade numa mesa profissional: vença o Hops, jogue com um amigo ou online.",
      tr: "Turnuva masasında arcade ping pong: Hops'u yen, arkadaşınla ya da çevrim içi oyna.",
      fr: "Du ping-pong arcade sur une table de compétition : battez Hops, jouez à deux ou en ligne.",
      de: "Arcade-Ping-Pong am Profi-Tisch: schlag Hops, spiel zu zweit oder online.",
      it: "Ping pong arcade su un tavolo da torneo: batti Hops, gioca con un amico o online.",
      pl: "Zręcznościowy ping pong na turniejowym stole: pokonaj Hopsa, zagraj z kumplem lub online.",
    },
  },
  {
    id: "drift",
    art: "drift",
    category: "arcade",
    name: { en: "Drift Racing", es: "Drift Racing", pt: "Drift Racing", tr: "Drift Yarışı", fr: "Drift Racing", de: "Drift Racing", it: "Drift Racing", pl: "Drift Racing" },
    slug: { en: "drift-games", es: "juego-de-drift", pt: "jogo-de-drift", tr: "drift-oyunu", fr: "jeu-de-drift", de: "drift-spiel", it: "gioco-di-drift", pl: "gra-drift" },
    blurb: {
      en: "Drift four 3D circuits, from neon nights to snow, and race seven rivals.",
      es: "Derrapa en cuatro circuitos 3D, del neón nocturno a la nieve, y gana a siete rivales.",
      pt: "Faça drift em quatro circuitos 3D, do neon noturno à neve, e vença sete rivais.",
      tr: "Neon geceden kara dört 3D pistte drift yap ve yedi rakibi geç.",
      fr: "Driftez sur quatre circuits 3D, des nuits néon à la neige, et battez sept rivaux.",
      de: "Drifte über vier 3D-Strecken, von Neon-Nächten bis Schnee, und schlag sieben Gegner.",
      it: "Fai drift su quattro circuiti 3D, dalle notti al neon alla neve, e batti sette rivali.",
      pl: "Driftuj na czterech torach 3D, od neonowych nocy po śnieg, i pokonaj siedmiu rywali.",
    },
  },
  {
    id: "rooftop",
    art: "rooftop",
    category: "arcade",
    embeddable: false,
    name: { en: "Rooftop Scramble", es: "Rooftop Scramble", pt: "Rooftop Scramble", tr: "Rooftop Scramble", fr: "Rooftop Scramble", de: "Rooftop Scramble", it: "Rooftop Scramble", pl: "Rooftop Scramble" },
    slug: { en: "rooftop-scramble", es: "rooftop-scramble", pt: "rooftop-scramble", tr: "rooftop-scramble", fr: "rooftop-scramble", de: "rooftop-scramble", it: "rooftop-scramble", pl: "rooftop-scramble" },
    blurb: {
      en: "Race across the rooftops with up to 8 friends and stay ahead of the pigeon flock.",
      es: "Corre por los tejados con hasta 8 amigos y escapa de la bandada de palomas.",
      pt: "Corra pelos telhados com até 8 amigos e fuja do bando de pombos.",
      tr: "8 arkadaşınla çatılarda yarış ve güvercin sürüsünden kaç.",
      fr: "Cours sur les toits avec jusqu'à 8 amis et garde une longueur d'avance sur les pigeons.",
      de: "Renn mit bis zu 8 Freunden über die Dächer und bleib vor dem Taubenschwarm.",
      it: "Corri sui tetti con fino a 8 amici e resta davanti allo stormo di piccioni.",
      pl: "Ścigaj się po dachach z maksymalnie 8 znajomymi i uciekaj przed stadem gołębi.",
    },
  },
  {
    id: "stickragdoll",
    art: "stickragdoll",
    category: "arcade",
    name: { en: "Ragdoll Ruckus", es: "Ragdoll Ruckus", pt: "Ragdoll Ruckus", tr: "Ragdoll Ruckus", fr: "Ragdoll Ruckus", de: "Ragdoll Ruckus", it: "Ragdoll Ruckus", pl: "Ragdoll Ruckus" },
    slug: { en: "stickman-ragdoll", es: "juego-de-pelea-stickman", pt: "jogo-de-luta-stickman", tr: "stickman-dovus-oyunu", fr: "jeu-de-combat-stickman", de: "stickman-kampfspiel", it: "gioco-di-combattimento-stickman", pl: "gra-stickman-walka" },
    blurb: {
      en: "Floppy stickman ragdoll fights: 8 fighters, weapons, wild specials and online duels.",
      es: "Peleas de stickman ragdoll: 8 luchadores, armas, especiales locos y duelos online.",
      pt: "Lutas de stickman ragdoll: 8 lutadores, armas, especiais malucos e duelos online.",
      tr: "Stickman ragdoll dövüşleri: 8 dövüşçü, silahlar, çılgın özel hareketler ve online düellolar.",
      fr: "Combats de stickmen ragdoll : 8 combattants, des armes, des spéciales folles et des duels en ligne.",
      de: "Wabbelige Stickman-Ragdoll-Kämpfe: 8 Kämpfer, Waffen, verrückte Specials und Online-Duelle.",
      it: "Lotte tra stickman ragdoll: 8 lottatori, armi, mosse speciali folli e duelli online.",
      pl: "Walki stickmanów ragdoll: 8 wojowników, bronie, szalone specjalne ciosy i pojedynki online.",
    },
  },
  {
    id: "tabletennis",
    art: "tabletennis",
    category: "arcade",
    name: { en: "Table Tennis 3D", es: "Tenis de mesa 3D", pt: "Tênis de mesa 3D", tr: "Masa Tenisi 3D", fr: "Tennis de table 3D", de: "Tischtennis 3D", it: "Tennis da tavolo 3D", pl: "Tenis stołowy 3D" },
    slug: { en: "table-tennis-game", es: "tenis-de-mesa", pt: "tenis-de-mesa", tr: "masa-tenisi-3d", fr: "tennis-de-table", de: "tischtennis-spiel", it: "tennis-da-tavolo", pl: "tenis-stolowy" },
    blurb: {
      en: "Real table tennis in a neon club: spin, smash and climb the Tour.",
      es: "Tenis de mesa de verdad en un club de neón: efectos, remates y la Gira.",
      pt: "Tênis de mesa de verdade num clube neon: efeito, cortadas e a Turnê.",
      tr: "Neon bir kulüpte gerçek masa tenisi: falso, smaç ve Tur.",
      fr: "Du vrai tennis de table en club néon : effets, smashs et Tournée.",
      de: "Echtes Tischtennis im Neon-Club: Spin, Schmetterbälle und die Tour.",
      it: "Vero tennis da tavolo in un club al neon: effetti, schiacciate e il Tour.",
      pl: "Prawdziwy tenis stołowy w neonowym klubie: rotacja, smecze i Turniej.",
    },
  },
  {
    id: "mancala",
    art: "mancala",
    category: "board",
    daily: true,
    name: { en: "Mancala", es: "Mancala", pt: "Mancala", tr: "Mangala", fr: "Mancala", de: "Kalaha", it: "Mancala", pl: "Mancala" },
    slug: { en: "mancala", es: "mancala", pt: "mancala", tr: "mangala", fr: "mancala", de: "kalaha-spiel", it: "mancala", pl: "mancala" },
    blurb: {
      en: "Sow pearls round the board, win extra turns, capture.",
      es: "Siembra perlas, gana turnos extra y captura.",
      pt: "Semeie pérolas, ganhe jogadas extras e capture.",
      tr: "Taşları dağıt, ekstra hamle kazan, taş topla.",
      fr: "Semez les perles, rejouez et capturez.",
      de: "Perlen verteilen, Extrazüge holen, Steine erbeuten.",
      it: "Semina le perle lungo la scacchiera, vinci turni extra, cattura.",
      pl: "Rozkładaj perły po planszy, zdobywaj dodatkowe ruchy i przejmuj perły rywala.",
    },
  },
  {
    id: "hearts",
    art: "hearts",
    category: "cards",
    daily: true,
    original: true,
    name: { en: "Hearts", es: "Corazones", pt: "Copas", tr: "Hearts", fr: "Dame de pique", de: "Hearts", it: "Cuori", pl: "Kierki" },
    slug: { en: "hearts", es: "juego-corazones", pt: "jogo-de-copas", tr: "hearts", fr: "dame-de-pique", de: "hearts-spielen", it: "cuori", pl: "kierki" },
    blurb: {
      en: "Dodge the hearts and the Queen of spades with Hops and friends.",
      es: "Esquiva los corazones y la reina de picas con Hops y sus amigos.",
      pt: "Fuja das copas e da dama de espadas com o Hops e amigos.",
      tr: "Hops ve arkadaşlarıyla kupalardan ve maça kızından kaç.",
      fr: "Évitez les cœurs et la dame de pique avec Hops et ses amis.",
      de: "Weiche Herzen und der Pik-Dame aus, mit Hops und Freunden.",
      it: "Schiva i cuori e la donna di picche con Hops e gli amici.",
      pl: "Unikaj kierów i damy pik razem z Hops i znajomymi.",
    },
  },
  {
    id: "crazyeights",
    art: "crazyeights",
    category: "cards",
    name: { en: "Crazy Eights", es: "Ocho locos", pt: "Oito maluco", tr: "Çılgın Sekizler", fr: "8 américain", de: "Mau Mau", it: "Crazy Eights", pl: "Makao" },
    slug: { en: "crazy-eights", es: "ocho-locos", pt: "oito-maluco", tr: "cilgin-sekizler", fr: "8-americain", de: "mau-mau", it: "crazy-eights", pl: "makao" },
    blurb: {
      en: "Match the suit or number, wild 8s, action cards and four rule sets.",
      es: "Iguala palo o número, ochos comodín, cartas de acción y cuatro reglas.",
      pt: "Combine naipe ou número, oitos coringa, cartas de ação e quatro regras.",
      tr: "Renge ya da sayıya uy: joker 8'ler, aksiyon kartları ve dört kural seti.",
      fr: "Même couleur ou valeur, 8 jokers, cartes action et quatre règles.",
      de: "Farbe oder Wert bedienen: Mau Mau, Makao und Crazy Eights in einem.",
      it: "Stesso seme o numero, 8 jolly, carte azione e quattro regolamenti.",
      pl: "Kolor albo wartość: Makao, Mau Mau i Crazy Eights w jednej grze.",
    },
  },
  {
    id: "spades",
    art: "spades",
    category: "cards",
    daily: true,
    name: { en: "Spades", es: "Spades", pt: "Spades", tr: "Spades", fr: "Spades", de: "Spades", it: "Spades", pl: "Spades" },
    slug: { en: "spades", es: "spades", pt: "spades", tr: "spades", fr: "spades", de: "spades", it: "spades", pl: "spades" },
    blurb: {
      en: "Team up with Hops, bid your tricks and trump with spades.",
      es: "Forma pareja con Hops, apuesta tus bazas y gana con picas.",
      pt: "Faça dupla com o Hops, aposte suas vazas e corte com espadas.",
      tr: "Hops'la takım ol, sözünü ver, maçayla kes.",
      fr: "Faites équipe avec Hops, annoncez vos plis et coupez à pique.",
      de: "Spiel im Team mit Hops, sag deine Stiche an und stich mit Pik.",
      it: "Fai squadra con Hops, dichiara le tue prese e usa le picche come briscola.",
      pl: "Połącz siły z Hops, licytuj lewy i przebijaj pikami.",
    },
  },
  {
    id: "pyramid",
    art: "pyramid",
    category: "cards",
    daily: true,
    original: true,
    name: { en: "Pyramid Solitaire", es: "Solitario Pirámide", pt: "Paciência Pirâmide", tr: "Piramit Solitaire", fr: "Pyramide Solitaire", de: "Solitär Pyramide", it: "Solitario Piramide", pl: "Pasjans Piramida" },
    slug: { en: "pyramid-solitaire", es: "solitario-piramide", pt: "paciencia-piramide", tr: "piramit-solitaire", fr: "pyramide-solitaire", de: "solitaer-pyramide", it: "solitario-piramide", pl: "pasjans-piramida" },
    blurb: {
      en: "Pair cards that add up to 13 and clear the pyramid.",
      es: "Junta cartas que sumen 13 y despeja la pirámide.",
      pt: "Junte cartas que somem 13 e limpe a pirâmide.",
      tr: "Toplamı 13 eden kartları eşle, piramidi temizle.",
      fr: "Associez des cartes qui font 13 et videz la pyramide.",
      de: "Lege Paare mit der Summe 13 ab und räum die Pyramide ab.",
      it: "Abbina le carte che sommano 13 e svuota la piramide.",
      pl: "Łącz karty dające razem 13 i rozbierz piramidę.",
    },
  },
  {
    id: "belote",
    art: "belote",
    category: "cards",
    original: true,
    name: { en: "Belote", es: "Belote", pt: "Belote", tr: "Belote", fr: "Belote", de: "Belote", it: "Belote", pl: "Belote" },
    slug: { en: "belote", es: "belote", pt: "belote", tr: "belote", fr: "belote", de: "belote", it: "belote", pl: "belote" },
    blurb: {
      en: "France's favourite card game: take the trump with Hops and beat Pip and Shelly.",
      es: "El juego de cartas favorito de Francia: toma el triunfo con Hops.",
      pt: "O jogo de cartas favorito da França: pegue o trunfo com o Hops.",
      tr: "Fransa'nın en sevilen kart oyunu: Hops'la kozu al, rakipleri yen.",
      fr: "La belote classique : prenez l'atout avec Hops, belote et rebelote !",
      de: "Frankreichs liebstes Kartenspiel: Trumpf nehmen mit Hops als Partner.",
      it: "Il gioco di carte preferito in Francia: prendi l'atout con Hops e batti Pip e Shelly.",
      pl: "Ulubiona gra karciana Francuzów: wybierz atu razem z Hops i pokonaj Pip i Shelly.",
    },
  },
  {
    id: "batak",
    art: "batak",
    category: "cards",
    daily: true,
    name: { en: "Batak", es: "Batak", pt: "Batak", tr: "Batak", fr: "Batak", de: "Batak", it: "Batak", pl: "Batak" },
    slug: { en: "batak", es: "batak", pt: "batak", tr: "batak", fr: "batak", de: "batak", it: "batak", pl: "batak" },
    blurb: {
      en: "Win the auction, name trumps and take your tricks.",
      es: "Gana la subasta, elige el triunfo y haz tus bazas.",
      pt: "Ganhe o leilão, escolha o trunfo e faça suas vazas.",
      tr: "İhaleyi al, kozu seç, sözünü tut.",
      fr: "Remportez l'enchère, choisissez l'atout et faites vos plis.",
      de: "Gewinne das Reizen, bestimme Trumpf und hol deine Stiche.",
      it: "Vinci l'asta, scegli la briscola e prendi le tue prese.",
      pl: "Wygraj licytację, wybierz atu i zbieraj lewy.",
    },
  },
  {
    id: "farkle",
    art: "farkle",
    category: "board",
    daily: true,
    name: { en: "Farkle", es: "Farkle", pt: "Farkle", tr: "Farkle", fr: "Farkle", de: "Farkle", it: "Farkle", pl: "Farkle" },
    slug: { en: "farkle", es: "farkle", pt: "farkle", tr: "farkle", fr: "farkle", de: "farkle", it: "farkle", pl: "farkle" },
    blurb: {
      en: "Roll six dice, push your luck and race Hops to 10,000.",
      es: "Tira seis dados, arriésgate y gana a Hops la carrera a 10.000.",
      pt: "Jogue seis dados, arrisque e chegue a 10.000 antes do Hops.",
      tr: "Altı zar at, şansını zorla, 10.000'e Hops'tan önce ulaş.",
      fr: "Lancez six dés, tentez votre chance et filez vers 10 000.",
      de: "Sechs Würfel, volles Risiko: Schlag Hops im Rennen auf 10.000.",
      it: "Tira sei dadi, sfida la fortuna e arriva a 10.000 prima di Hops.",
      pl: "Rzuć sześcioma kośćmi, zaryzykuj i ścigaj się z Hops do 10 000.",
    },
  },
  {
    id: "okey",
    art: "okey",
    category: "board",
    name: { en: "Okey", es: "Okey", pt: "Okey", tr: "Okey", fr: "Okey", de: "Okey", it: "Okey", pl: "Okey" },
    slug: { en: "okey", es: "okey", pt: "okey", tr: "okey", fr: "okey", de: "okey", it: "okey", pl: "okey" },
    blurb: {
      en: "Make runs and groups with your 14 tiles and beat Hops' pond friends.",
      es: "Forma escaleras y grupos con tus 14 fichas y gana a los amigos de Hops.",
      pt: "Forme sequências e trincas com 14 pedras e vença os amigos do Hops.",
      tr: "14 taşla seri ve per diz, eli bitir, Hops ve arkadaşlarını yen.",
      fr: "Formez suites et séries avec vos 14 tuiles et battez les amis de Hops.",
      de: "Bilde Reihen und Gruppen aus 14 Steinen und schlag Hops' Freunde.",
      it: "Forma scale e gruppi con le tue 14 tessere e batti gli amici di Hops dello stagno.",
      pl: "Układaj sekwencje i grupy ze swoich 14 kafelków i pokonaj stawowych kumpli Hops.",
    },
  },
  {
    id: "golf",
    art: "golf",
    category: "cards",
    daily: true,
    original: true,
    name: { en: "Golf Solitaire", es: "Solitario Golf", pt: "Paciência Golfe", tr: "Golf Solitaire", fr: "Solitaire Golf", de: "Golf-Solitär", it: "Solitario Golf", pl: "Pasjans Golf" },
    slug: { en: "golf-solitaire", es: "solitario-golf", pt: "paciencia-golfe", tr: "golf-solitaire", fr: "solitaire-golf", de: "golf-solitaer", it: "solitario-golf", pl: "pasjans-golf" },
    blurb: {
      en: "Play cards one higher or lower and clear seven columns in nine holes.",
      es: "Juega cartas una más alta o más baja y despeja siete columnas en nueve hoyos.",
      pt: "Jogue cartas uma acima ou abaixo e limpe sete colunas em nove buracos.",
      tr: "Bir büyük ya da bir küçük kartı oyna, dokuz delikte yedi sütunu temizle.",
      fr: "Jouez une carte au-dessus ou en dessous et videz sept colonnes en neuf trous.",
      de: "Spiel Karten einen Rang höher oder tiefer und räum in neun Löchern sieben Spalten ab.",
      it: "Gioca carte più alte o più basse di uno e libera sette colonne in nove buche.",
      pl: "Zagrywaj karty o jeden wyżej lub niżej i rozbierz siedem kolumn w dziewięciu dołkach.",
    },
  },
  {
    id: "tripeaks",
    art: "tripeaks",
    category: "cards",
    daily: true,
    original: true,
    name: { en: "TriPeaks Solitaire", es: "Solitario TriPeaks", pt: "Paciência TriPeaks", tr: "TriPeaks Solitaire", fr: "Solitaire TriPeaks", de: "TriPeaks-Solitär", it: "Solitario TriPeaks", pl: "Pasjans TriPeaks" },
    slug: { en: "tripeaks-solitaire", es: "solitario-tripeaks", pt: "paciencia-tripeaks", tr: "tripeaks-solitaire", fr: "solitaire-tripeaks", de: "tripeaks-solitaer", it: "solitario-tripeaks", pl: "pasjans-tripeaks" },
    blurb: {
      en: "Play cards one higher or lower in long runs and clear all three peaks.",
      es: "Encadena cartas una más alta o más baja y despeja los tres picos.",
      pt: "Encadeie cartas uma acima ou abaixo e limpe os três picos.",
      tr: "Bir büyük ya da bir küçük kartları art arda oyna, üç tepeyi temizle.",
      fr: "Enchaînez les cartes au-dessus ou en dessous et videz les trois pics.",
      de: "Spiel lange Serien einen Rang höher oder tiefer und räum alle drei Gipfel ab.",
      it: "Gioca carte più alte o più basse di uno in lunghe serie e libera tutti e tre i picchi.",
      pl: "Zagrywaj karty o jeden wyżej lub niżej w długich seriach i rozbierz wszystkie trzy szczyty.",
    },
  },
  {
    id: "backgammon",
    art: "backgammon",
    category: "board",
    original: true,
    name: { en: "Backgammon", es: "Backgammon", pt: "Gamão", tr: "Tavla", fr: "Backgammon", de: "Backgammon", it: "Backgammon", pl: "Tryktrak" },
    slug: { en: "backgammon", es: "backgammon", pt: "gamao", tr: "tavla", fr: "backgammon", de: "backgammon", it: "backgammon", pl: "tryktrak" },
    blurb: {
      en: "Race your 15 checkers home, hit blots and turn the cube.",
      es: "Lleva tus 15 fichas a casa, come las sueltas y dobla la apuesta.",
      pt: "Leve suas 15 pedras para casa, bata nas soltas e dobre a aposta.",
      tr: "15 pulunu evine taşı, açık pulları kır, marsla kazan.",
      fr: "Rentrez vos 15 pions, frappez les pions seuls, doublez la mise.",
      de: "Bring 15 Steine heim, schlag Blots und doppel den Einsatz.",
      it: "Porta a casa le tue 15 pedine, colpisci le pedine sole e gira il videocubo.",
      pl: "Doprowadź 15 pionów do domu, zbijaj pojedyncze piony i podwajaj stawkę.",
    },
  },
  {
    id: "yatzy",
    art: "yatzy",
    category: "board",
    daily: true,
    name: { en: "Yatzy", es: "Yatzy", pt: "Yatzy", tr: "Yatzy", fr: "Yams", de: "Yatzy", it: "Yatzy", pl: "Yatzy" },
    slug: { en: "yatzy", es: "yatzy", pt: "yatzy", tr: "yatzy", fr: "yams", de: "yatzy", it: "yatzy", pl: "yatzy" },
    blurb: {
      en: "Five dice, three rolls, thirteen boxes: fill your sheet and outscore Hops.",
      es: "Cinco dados, tres tiradas, trece casillas: llena tu hoja y gana a Hops.",
      pt: "Cinco dados, três jogadas, treze casas: preencha a cartela e vença o Hops.",
      tr: "Beş zar, üç atış, on üç kutu: tablonu doldur, Hops'u geç.",
      fr: "Cinq dés, trois lancers, treize cases : remplissez votre feuille et battez Hops.",
      de: "Fünf Würfel, drei Würfe, dreizehn Felder: füll deinen Block und schlag Hops.",
      it: "Cinque dadi, tre lanci, tredici caselle: riempi il tuo foglio e batti Hops.",
      pl: "Pięć kości, trzy rzuty, trzynaście pól: wypełnij kartę i pokonaj Hops.",
    },
  },
  {
    id: "morris",
    art: "morris",
    category: "board",
    name: { en: "Nine Men's Morris", es: "Juego del Molino", pt: "Trilha", tr: "Dokuz Taş", fr: "Jeu du Moulin", de: "Mühle", it: "Mulino", pl: "Młynek" },
    slug: { en: "nine-mens-morris", es: "juego-del-molino", pt: "trilha", tr: "dokuz-tas", fr: "jeu-du-moulin", de: "muehle", it: "mulino", pl: "mlynek" },
    blurb: {
      en: "Make three in a row to take a piece. Leave Hops with two.",
      es: "Haz tres en línea para quitar una ficha. Deja a Hops con dos.",
      pt: "Faça três em linha para tirar uma peça. Deixe o Hops com duas.",
      tr: "Üç taşı dizip rakipten taş al. Hops'a iki taş bırak.",
      fr: "Alignez trois pions pour en prendre un. Laissez Hops à deux.",
      de: "Drei in einer Reihe nehmen einen Stein. Lass Hops mit zwei.",
      it: "Fai tris per prendere una pedina. Lascia Hops con due.",
      pl: "Ułóż trzy w rzędzie, by zabrać pionek. Zostaw Hops tylko dwa.",
    },
  },
  {
    id: "dotsandboxes",
    art: "dotsandboxes",
    category: "board",
    name: { en: "Dots and Boxes", es: "Timbiriche", pt: "Jogo dos Pontinhos", tr: "Kutu Kapmaca", fr: "Pipopipette", de: "Käsekästchen", it: "Punti e quadrati", pl: "Kropki i kreski" },
    slug: { en: "dots-and-boxes", es: "timbiriche", pt: "jogo-dos-pontinhos", tr: "kutu-kapmaca", fr: "pipopipette", de: "kaesekaestchen", it: "punti-e-quadrati", pl: "kropki-i-kreski" },
    blurb: {
      en: "Draw lines, close boxes and claim the most squares.",
      es: "Traza líneas, cierra cajas y quédate con la mayoría.",
      pt: "Trace linhas, feche quadrados e fique com a maioria.",
      tr: "Çizgi çiz, kutuları kapat, en çok kutuyu sen al.",
      fr: "Tracez des traits, fermez des cases, prenez-en le plus.",
      de: "Linien ziehen, Kästchen schließen, die meisten holen.",
      it: "Traccia linee, chiudi i quadrati e conquista il maggior numero di caselle.",
      pl: "Rysuj linie, zamykaj pola i zdobądź najwięcej kwadratów.",
    },
  },
  {
    id: "cribbage",
    art: "cribbage",
    category: "cards",
    original: true,
    name: { en: "Cribbage", es: "Cribbage", pt: "Cribbage", tr: "Cribbage", fr: "Cribbage", de: "Cribbage", it: "Cribbage", pl: "Cribbage" },
    slug: { en: "cribbage", es: "cribbage", pt: "cribbage", tr: "cribbage", fr: "cribbage", de: "cribbage", it: "cribbage", pl: "cribbage" },
    blurb: {
      en: "Fifteen two, fifteen four: peg your way to 121 before Hops.",
      es: "Quince dos, quince cuatro: llega a 121 antes que Hops.",
      pt: "Quinze dois, quinze quatro: chegue a 121 antes do Hops.",
      tr: "On beş iki, on beş dört: 121'e Hops'tan önce ulaş.",
      fr: "Quinze deux, quinze quatre : filez à 121 avant Hops.",
      de: "Fünfzehn zwei, fünfzehn vier: Steck dich vor Hops auf 121.",
      it: "Quindici due, quindici quattro: segna i punti fino a 121 prima di Hops.",
      pl: "Piętnaście dwa, piętnaście cztery: przesuwaj kołki do 121 przed Hops.",
    },
  },
  {
    id: "pinochle",
    art: "pinochle",
    category: "cards",
    name: { en: "Pinochle", es: "Pinochle", pt: "Pinochle", tr: "Pinochle", fr: "Pinochle", de: "Pinochle", it: "Pinochle", pl: "Pinochle" },
    slug: { en: "pinochle", es: "pinochle", pt: "pinochle", tr: "pinochle", fr: "pinochle", de: "pinochle", it: "pinochle", pl: "pinochle" },
    blurb: {
      en: "Bid, meld and take your counters with Shelly against Hops and Pip.",
      es: "Puja, canta y gana puntos con Shelly contra Hops y Pip.",
      pt: "Dê lances, mostre combinações e faça pontos com Shelly contra Hops e Pip.",
      tr: "İhale ver, perlerini aç, Shelly ile Hops ve Pip'e karşı puanları topla.",
      fr: "Enchérissez, montrez vos combinaisons et ramassez les points avec Shelly contre Hops et Pip.",
      de: "Reizen, melden und Punkte stechen mit Shelly gegen Hops und Pip.",
      it: "Dichiara, fai le combinazioni e prendi i punti con Shelly contro Hops e Pip.",
      pl: "Licytuj, melduj i zbieraj punkty z Shelly przeciwko Hops i Pip.",
    },
  },
  {
    id: "burraco",
    art: "burraco",
    category: "cards",
    name: { en: "Burraco", es: "Burraco", pt: "Buraco", tr: "Burraco", fr: "Burraco", de: "Burraco", it: "Burraco", pl: "Burraco" },
    slug: { en: "burraco", es: "burraco", pt: "buraco", tr: "burraco", fr: "burraco", de: "burraco", it: "burraco", pl: "burraco" },
    blurb: {
      en: "Meld runs and sets, build a burraco and go out before Hops.",
      es: "Baja escaleras y tríos, haz un burraco y cierra antes que Hops.",
      pt: "Baixe sequências e trincas, faça um buraco e bata antes do Hops.",
      tr: "Seri ve takımlar aç, burraco yap ve Hops'tan önce bitir.",
      fr: "Pose suites et brelans, fais un burraco et ferme avant Hops.",
      de: "Lege Folgen und Sätze aus, bau einen Burraco und geh vor Hops raus.",
      it: "Cala scale e tris, fai un burraco e chiudi prima di Hops.",
      pl: "Wykładaj sekwencje i trójki, zrób burraco i skończ przed Hopsem.",
    },
  },
  {
    id: "scala40",
    art: "scala40",
    category: "cards",
    name: { en: "Scala 40", es: "Scala 40", pt: "Scala 40", tr: "Scala 40", fr: "Scala 40", de: "Scala 40", it: "Scala 40", pl: "Scala 40" },
    slug: { en: "scala-40", es: "scala-40", pt: "scala-40", tr: "scala-40", fr: "scala-40", de: "scala-40", it: "scala-40", pl: "scala-40" },
    blurb: {
      en: "Open with 40 points, add to any meld and go out before Hops.",
      es: "Abre con 40 puntos, añade a cualquier combinación y cierra antes que Hops.",
      pt: "Abra com 40 pontos, junte a qualquer jogo e bata antes do Hops.",
      tr: "40 puanla aç, her pere ekle ve Hops'tan önce bitir.",
      fr: "Ouvre avec 40 points, ajoute à toute combinaison et ferme avant Hops.",
      de: "Eröffne mit 40 Punkten, leg überall an und geh vor Hops raus.",
      it: "Apri con 40 punti, attacca a ogni combinazione e chiudi prima di Hops.",
      pl: "Otwórz za 40 punktów, dokładaj do układów i skończ przed Hopsem.",
    },
  },
  {
    id: "machiavelli",
    art: "machiavelli",
    category: "cards",
    name: { en: "Machiavelli", es: "Machiavelli", pt: "Machiavelli", tr: "Machiavelli", fr: "Machiavelli", de: "Machiavelli", it: "Machiavelli", pl: "Machiavelli" },
    slug: { en: "machiavelli", es: "machiavelli", pt: "machiavelli", tr: "machiavelli", fr: "machiavelli", de: "machiavelli", it: "machiavelli", pl: "machiavelli" },
    blurb: {
      en: "Take the shared table apart, rebuild it and empty your hand before Hops.",
      es: "Desarma la mesa compartida, reconstrúyela y vacía tu mano antes que Hops.",
      pt: "Desmonte a mesa compartilhada, reconstrua-a e esvazie a mão antes do Hops.",
      tr: "Ortak masayı söküp yeniden kur ve elini Hops'tan önce boşalt.",
      fr: "Démonte la table commune, reconstruis-la et vide ta main avant Hops.",
      de: "Bau den gemeinsamen Tisch um und leere deine Hand vor Hops.",
      it: "Smonta il tavolo condiviso, ricostruiscilo e svuota la mano prima di Hops.",
      pl: "Przebuduj wspólny stół i opróżnij rękę przed Hopsem.",
    },
  },
  {
    id: "briscola",
    art: "briscola",
    category: "cards",
    name: { en: "Briscola", es: "Briscola", pt: "Briscola", tr: "Briscola", fr: "Briscola", de: "Briscola", it: "Briscola", pl: "Briscola" },
    slug: { en: "briscola", es: "briscola", pt: "briscola", tr: "briscola", fr: "briscola", de: "briscola", it: "briscola", pl: "briscola" },
    blurb: {
      en: "The Italian trick-taking classic: win tricks, grab the Aces and Threes, and let a tiny trump beat a giant Ace.",
      es: "El clásico italiano de bazas: gana bazas, quédate los Ases y los Treses y deja que un triunfo pequeño venza a un As.",
      pt: "O clássico italiano de vazas: ganhe vazas, leve os Ases e os Ternos e deixe um trunfo pequeno vencer um Ás.",
      tr: "İtalyan el kazanma klasiği: el kazan, As ve Üçlüleri topla, küçük bir koz büyük bir Ası yensin.",
      fr: "Le classique italien des plis : gagne des plis, ramasse les As et les Trois, et laisse un petit atout battre un As.",
      de: "Der italienische Stichspiel-Klassiker: Stiche gewinnen, Asse und Dreier sammeln und einen kleinen Trumpf ein Ass schlagen lassen.",
      it: "Il classico italiano a prese: vinci le mani, raccogli Assi e Tre e fai battere un Asso da una piccola briscola.",
      pl: "Włoski klasyk lew: wygrywaj lewy, zbieraj Asy i Trójki i pozwól małemu atutowi pokonać Asa.",
    },
  },
  {
    id: "scopa",
    art: "scopa",
    category: "cards",
    name: { en: "Scopa", es: "Scopa", pt: "Scopa", tr: "Scopa", fr: "Scopa", de: "Scopa", it: "Scopa", pl: "Scopa" },
    slug: { en: "scopa", es: "scopa", pt: "scopa", tr: "scopa", fr: "scopa", de: "scopa", it: "scopa", pl: "scopa" },
    blurb: {
      en: "The Italian capture classic: match or add up the cards on the table, sweep it clean for a scopa and grab the 7 of coins.",
      es: "El clásico italiano de capturas: empareja o suma las cartas de la mesa, barre la mesa para una scopa y llévate el siete de oros.",
      pt: "O clássico italiano de capturas: combine ou some as cartas da mesa, limpe a mesa para fazer uma scopa e leve o sete de ouros.",
      tr: "İtalyan toplama klasiği: masadaki kartları eşleştir ya da topla, masayı süpürüp scopa yap ve para yedilisini kap.",
      fr: "Le classique italien de la prise : associe ou additionne les cartes de la table, balaie-la pour faire une scopa et ramasse le sept de deniers.",
      de: "Der italienische Fangspiel-Klassiker: Karten auf dem Tisch gleich oder per Summe nehmen, den Tisch für eine Scopa leerfegen und die Sieben der Münzen schnappen.",
      it: "Il classico italiano della presa: abbina o somma le carte sul tavolo, spazza via tutto per fare scopa e prendi il sette bello.",
      pl: "Włoski klasyk zbierania: dobieraj lub sumuj karty ze stołu, wyczyść stół, by zrobić scopę, i zgarnij siódemkę monet.",
    },
  },
  {
    id: "tressette",
    art: "tressette",
    category: "cards",
    name: { en: "Tressette", es: "Tressette", pt: "Tressette", tr: "Tressette", fr: "Tressette", de: "Tressette", it: "Tressette", pl: "Tressette" },
    slug: { en: "tressette", es: "tressette", pt: "tressette", tr: "tressette", fr: "tressette", de: "tressette", it: "tressette", pl: "tressette" },
    blurb: {
      en: "The Italian trick-taking classic with no trumps: the Three beats the Ace, you must follow suit, and every point counts.",
      es: "El clásico italiano de bazas sin triunfos: el Tres vence al As, hay que servir al palo y cada punto cuenta.",
      pt: "O clássico italiano de vazas sem trunfos: o Três vence o Ás, é preciso seguir o naipe e cada ponto conta.",
      tr: "Kozsuz İtalyan el kazanma klasiği: Üçlü Ası yener, renge uymak zorundasın ve her puan önemli.",
      fr: "Le classique italien des plis sans atout : le Trois bat l'As, il faut fournir la couleur et chaque point compte.",
      de: "Der italienische Stichspiel-Klassiker ohne Trumpf: Die Drei schlägt das Ass, Bedienen ist Pflicht und jeder Punkt zählt.",
      it: "Il classico italiano a prese senza briscola: il Tre batte l'Asso, si deve rispondere al seme e ogni punto conta.",
      pl: "Włoski klasyk lew bez atutu: Trójka bije Asa, trzeba dokładać do koloru i liczy się każdy punkt.",
    },
  },
  {
    id: "truco",
    art: "truco",
    category: "cards",
    name: { en: "Truco", es: "Truco", pt: "Truco", tr: "Truco", fr: "Truco", de: "Truco", it: "Truco", pl: "Truco" },
    slug: { en: "truco", es: "truco", pt: "truco", tr: "truco", fr: "truco", de: "truco", it: "truco", pl: "truco" },
    blurb: {
      en: "Call Truco, sing Envido and bluff Hops out of the hand.",
      es: "Canta truco y envido, y hazle un farol a Hops.",
      pt: "Peça truco, cante envido e blefe contra o Hops.",
      tr: "Truco çağır, envido söyle, Hops'a blöf yap.",
      fr: "Annonce le truco, chante l'envido et bluffe Hops.",
      de: "Sag Truco an, singe Envido und bluffe Hops aus.",
      it: "Chiama Truco, canta Envido e bluffa per far uscire Hops dalla mano.",
      pl: "Zawołaj Truco, zaśpiewaj Envido i blefem wygoń Hops z rozdania.",
    },
  },
  {
    id: "thisorthat",
    art: "thisorthat",
    category: "couples",
    daily: true,
    original: true,
    name: { en: "This or That", es: "Esto o Aquello", pt: "Isto ou Aquilo", tr: "Bu mu Şu mu", fr: "Ceci ou Cela", de: "Dies oder Das", it: "Meglio questo o quello?", pl: "Wolisz?" },
    slug: { en: "this-or-that", es: "esto-o-aquello", pt: "isto-ou-aquilo", tr: "bu-mu-su-mu", fr: "ceci-ou-cela", de: "dies-oder-das", it: "questo-o-quello", pl: "wolisz" },
    blurb: {
      en: "Pick your favourite, guess your partner's, and find out how well you know each other.",
      es: "Elige tu favorito, adivina el de tu pareja y descubre cuánto se conocen.",
      pt: "Escolha seu favorito, adivinhe o do seu par e descubra o quanto vocês se conhecem.",
      tr: "Favorini seç, partnerinin seçimini tahmin et ve birbirinizi ne kadar tanıdığınızı keşfet.",
      fr: "Choisissez votre préféré, devinez celui de l'autre et découvrez à quel point vous vous connaissez.",
      de: "Wähle deinen Favoriten, rate den deines Partners und finde heraus, wie gut ihr euch kennt.",
      it: "Scegli il tuo preferito, indovina quello del partner e scopri quanto vi conoscete.",
      pl: "Wybierz swoje ulubione, zgadnij wybór drugiej połówki i sprawdź, jak dobrze się znacie.",
    },
  },
  {
    id: "drawtogether",
    art: "drawtogether",
    category: "couples",
    name: { en: "Draw Together", es: "Dibujar juntos", pt: "Desenhar juntos", tr: "Birlikte Çiz", fr: "Dessiner à deux", de: "Zusammen malen", it: "Disegnare insieme", pl: "Rysujcie razem" },
    slug: { en: "draw-together", es: "dibujar-juntos", pt: "desenhar-juntos", tr: "birlikte-ciz", fr: "dessiner-a-deux", de: "zusammen-malen", it: "disegnare-insieme", pl: "rysujcie-razem" },
    blurb: {
      en: "Draw one picture together from two phones, live: pen, marker, crayon, rainbow and stamps, and a free invite link.",
      es: "Dibujen un cuadro juntos desde dos móviles, en directo: lápiz, rotulador, cera, arcoíris, sellos y un enlace gratis.",
      pt: "Desenhem um quadro juntos em dois celulares, ao vivo: caneta, marcador, giz de cera, arco-íris, carimbos e um link grátis.",
      tr: "İki telefondan tek bir resmi canlı olarak birlikte çizin: kalem, keçeli kalem, pastel boya, gökkuşağı, damgalar ve ücretsiz bağlantı.",
      fr: "Dessinez un tableau à deux depuis deux téléphones, en direct : stylo, feutre, craie grasse, arc-en-ciel, tampons et lien gratuit.",
      de: "Zeichnet zusammen ein Bild auf zwei Handys, live: Stift, Marker, Wachsmalstift, Regenbogen, Stempel und ein kostenloser Link.",
      it: "Disegnate un quadro insieme da due telefoni, dal vivo: penna, pennarello, pastello, arcobaleno, timbri e un link gratuito.",
      pl: "Rysujcie jeden obraz razem na dwóch telefonach, na żywo: pióro, marker, kredka, tęcza, stemple i darmowy link.",
    },
  },
  {
    id: "lovetester",
    art: "lovetester",
    category: "couples",
    original: true,
    name: { en: "Love Tester", es: "Test del amor", pt: "Teste do amor", tr: "Aşk Testi", fr: "Test d'amour", de: "Liebestest", it: "Test dell'amore", pl: "Test miłości" },
    slug: { en: "love-tester", es: "test-del-amor", pt: "teste-do-amor", tr: "ask-testi", fr: "test-d-amour", de: "liebestest", it: "test-dell-amore", pl: "test-milosci" },
    blurb: {
      en: "A retro arcade love machine: tap to the beat together and see how hot the meter gets, from Ice cold to Soulmates.",
      es: "Una máquina del amor de arcade retro: toquen al ritmo juntos y vean cuánto sube el medidor, de Frío polar a Almas gemelas.",
      pt: "Uma máquina do amor de fliperama retrô: toquem juntos na batida e vejam o medidor esquentar, de Frio polar a Almas gêmeas.",
      tr: "Retro bir atari aşk makinesi: birlikte ritme dokunun, ölçerin ne kadar ısındığını görün, Buz gibi'den Ruh eşi'ne.",
      fr: "Une machine à amour d'arcade rétro : tapez ensemble en rythme et voyez la jauge chauffer, de Glacial à Âmes sœurs.",
      de: "Eine Retro-Liebesmaschine aus der Spielhalle: Tippt gemeinsam im Takt und seht, wie heiß die Anzeige wird, von Eiskalt bis Seelenverwandt.",
      it: "Una macchina dell'amore da sala giochi rétro: toccate a tempo insieme e guardate il misuratore scaldarsi, da Gelido ad Anime gemelle.",
      pl: "Retro automat miłości: stukajcie razem w rytm i zobaczcie, jak gorąco robi się na mierniku, od Lodowato do Bratnich dusz.",
    },
  },
  {
    id: "minddial",
    art: "minddial",
    category: "couples",
    original: true,
    name: { en: "Mind Dial", es: "Mind Dial", pt: "Mind Dial", tr: "Mind Dial", fr: "Mind Dial", de: "Mind Dial", it: "Mind Dial", pl: "Mind Dial" },
    slug: { en: "mind-dial", es: "mind-dial", pt: "mind-dial", tr: "mind-dial", fr: "mind-dial", de: "mind-dial", it: "mind-dial", pl: "mind-dial" },
    blurb: {
      en: "The clue game for 2 to 8: one sees a secret spot on the dial and gives a clue, the others turn the needle. Are you on the same wavelength?",
      es: "El juego de pistas para 2 a 8: uno ve un punto secreto en el dial y da una pista, los demás giran la aguja. ¿Están en la misma onda?",
      pt: "O jogo de dicas para 2 a 8: um vê um ponto secreto no mostrador e dá uma dica, os outros giram o ponteiro. Vocês estão na mesma sintonia?",
      tr: "2 ila 8 kişilik ipucu oyunu: biri kadranda gizli bir nokta görüp ipucu verir, diğerleri ibreyi çevirir. Aynı frekansta mısınız?",
      fr: "Le jeu d'indices pour 2 à 8 : l'un voit un point secret sur le cadran et donne un indice, les autres tournent l'aiguille. Êtes-vous sur la même longueur d'onde ?",
      de: "Das Hinweisspiel für 2 bis 8: Einer sieht einen geheimen Punkt auf der Skala und gibt einen Hinweis, die anderen drehen die Nadel. Seid ihr auf einer Wellenlänge?",
      it: "Il gioco di indizi da 2 a 8: uno vede un punto segreto sul quadrante e dà un indizio, gli altri girano l'ago. Siete sulla stessa lunghezza d'onda?",
      pl: "Gra we wskazówki dla 2–8 osób: jedna widzi tajny punkt na tarczy i daje wskazówkę, reszta obraca strzałkę. Czy nadajecie na tych samych falach?",
    },
  },
  {
    id: "mash",
    art: "mash",
    category: "couples",
    original: true,
    name: { en: "MASH", es: "MASH", pt: "MASH", tr: "MASH", fr: "MASH", de: "MASH", it: "MASH", pl: "MASH" },
    slug: { en: "mash-game", es: "juego-mash", pt: "jogo-mash", tr: "mash-oyunu", fr: "jeu-mash", de: "mash-spiel", it: "gioco-mash", pl: "gra-mash" },
    blurb: {
      en: "The classic paper fortune game on notebook paper: fill in your options, draw the spiral and let MASH count out your future.",
      es: "El clásico juego de papel para adivinar el futuro: escribe tus opciones, dibuja la espiral y deja que MASH cuente tu futuro.",
      pt: "O clássico jogo de papel que adivinha o futuro: escreva suas opções, desenhe a espiral e deixe o MASH contar seu futuro.",
      tr: "Defter sayfasında klasik kağıt fal oyunu: seçeneklerini yaz, sarmalı çiz, MASH geleceğini saysın.",
      fr: "Le classique jeu d'avenir sur papier : écris tes choix, dessine la spirale et laisse MASH compter ton avenir.",
      de: "Das klassische Zukunftsspiel auf Papier: Trag deine Möglichkeiten ein, zeichne die Spirale und lass MASH deine Zukunft auszählen.",
      it: "Il classico gioco di carta per predire il futuro: scrivi le tue opzioni, disegna la spirale e lascia che MASH conti il tuo futuro.",
      pl: "Klasyczna papierowa wróżba na kartce z zeszytu: wpisz opcje, narysuj spiralę i niech MASH odliczy twoją przyszłość.",
    },
  },
  {
    id: "heartstring",
    art: "heartstring",
    category: "couples",
    original: true,
    name: { en: "Heartstring", es: "Heartstring", pt: "Heartstring", tr: "Heartstring", fr: "Heartstring", de: "Heartstring", it: "Heartstring", pl: "Heartstring" },
    slug: { en: "heartstring", es: "heartstring", pt: "heartstring", tr: "heartstring", fr: "heartstring", de: "heartstring", it: "heartstring", pl: "heartstring" },
    blurb: {
      en: "A co-op platformer for two: Rosa and Blu are tied by one glowing string. Jump, pull each other up and reach the lantern door together.",
      es: "Un juego de plataformas cooperativo para dos: Rosa y Blu están atados por un hilo de luz. Salten, súbanse el uno al otro y lleguen juntos a la puerta.",
      pt: "Um jogo de plataforma cooperativo para dois: Rosa e Blu estão presos por um fio de luz. Pulem, puxem um ao outro e cheguem juntos à porta.",
      tr: "İki kişilik ortak bir platform oyunu: Rosa ile Blu parlayan tek bir iple bağlı. Zıplayın, birbirinizi yukarı çekin ve fenerli kapıya birlikte varın.",
      fr: "Un jeu de plateforme coopératif à deux : Rosa et Blu sont reliés par un fil lumineux. Sautez, hissez-vous l'un l'autre et rejoignez la porte ensemble.",
      de: "Ein Koop-Jump-'n'-Run für zwei: Rosa und Blu hängen an einem leuchtenden Faden. Springt, zieht euch gegenseitig hoch und erreicht zusammen die Laternentür.",
      it: "Un platform cooperativo per due: Rosa e Blu sono legati da un filo luminoso. Saltate, tiratevi su a vicenda e raggiungete insieme la porta della lanterna.",
      pl: "Platformówka dla dwojga: Rosę i Blu łączy jedna świecąca nitka. Skaczcie, wciągajcie się nawzajem i dojdźcie razem do drzwi z lampionem.",
    },
  },
  {
    id: "fortune",
    art: "fortune",
    category: "couples",
    original: true,
    name: { en: "Paper Fortune Teller", es: "Comecocos de papel", pt: "Adivinho de papel", tr: "Kağıttan Fal", fr: "Cocotte en papier", de: "Himmel und Hölle aus Papier", it: "Indovino di carta", pl: "Piekło-niebo z papieru" },
    slug: { en: "paper-fortune-teller", es: "comecocos-de-papel", pt: "adivinho-de-papel", tr: "kagittan-fal", fr: "cocotte-en-papier", de: "himmel-und-hoelle-papier", it: "indovino-di-carta", pl: "pieklo-niebo-z-papieru" },
    blurb: {
      en: "The folded paper fortune teller from school, made for two: pick a colour, pick a number, lift the flap. Love, future, dares and date ideas.",
      es: "El comecocos de papel del colegio, hecho para dos: elige un color, un número y levanta la solapa. Amor, futuro, retos e ideas de citas.",
      pt: "O adivinho de papel da escola, feito para dois: escolha uma cor, um número e levante a aba. Amor, futuro, desafios e ideias de encontro.",
      tr: "Okuldaki kağıttan fal, iki kişi için: bir renk seç, bir sayı seç, kapağı kaldır. Aşk, gelecek, cesaret ve buluşma fikirleri.",
      fr: "La cocotte en papier de l'école, faite pour deux : choisis une couleur, un chiffre, soulève le rabat. Amour, avenir, gages et sorties.",
      de: "Das gefaltete Himmel und Hölle aus der Schule, für zwei: Farbe wählen, Zahl wählen, Lasche anheben. Liebe, Zukunft, Mutproben und Dates.",
      it: "L'indovino di carta della scuola, fatto per due: scegli un colore, un numero e alza la linguetta. Amore, futuro, sfide e idee per uscire.",
      pl: "Papierowe piekło-niebo ze szkoły, dla dwojga: wybierz kolor, liczbę i podnieś klapkę. Miłość, przyszłość, wyzwania i pomysły na randkę.",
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
  it: "giochi",
  pl: "gry",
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
  puzzle: { en: "Puzzle", es: "Puzzles", pt: "Quebra-cabeça", tr: "Zeka", fr: "Réflexion", de: "Denkspiele", it: "Logica", pl: "Gry logiczne" },
  word: { en: "Word", es: "Palabras", pt: "Palavras", tr: "Kelime", fr: "Mots", de: "Wörter", it: "Parole", pl: "Gry słowne" },
  board: { en: "Board", es: "De mesa", pt: "Tabuleiro", tr: "Masa", fr: "Société", de: "Brettspiele", it: "Da tavolo", pl: "Gry planszowe" },
  cards: { en: "Cards", es: "Cartas", pt: "Cartas", tr: "Kart", fr: "Cartes", de: "Karten", it: "Carte", pl: "Gry karciane" },
  arcade: { en: "Arcade", es: "Arcade", pt: "Arcade", tr: "Arcade", fr: "Arcade", de: "Arcade", it: "Arcade", pl: "Gry zręcznościowe" },
  couples: { en: "Couples", es: "Parejas", pt: "Casais", tr: "Çiftler", fr: "Couples", de: "Paare", it: "Per coppie", pl: "Gry dla par" },
};
