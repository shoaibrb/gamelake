import type { Locale } from "./i18n";
import { games, gamesSegment, type Game } from "./games";
import { locales, localePath } from "./i18n";

/**
 * Variations of a game: the same game opened on one setting (draw 3, 4 suits, a harder or a
 * kids' word search), each with its own page, URL, title and page guide in every language.
 * They are searched for on their own ("spider solitaire 4 suits", "sopa de letras para niños"),
 * so each gets a page that answers that search, linked from the main game page.
 *
 * Scores, sponsor placements, the leaderboard and the embed belong to the parent game.
 * Slugs follow Ahrefs data per market (4 Nov 2026) and live in the games segment, so they must
 * never clash with a game slug in the same language (checked at build time below).
 */
export type VariantId =
  | "solitaire-turn-3"
  | "spider-4-suits"
  | "spider-1-suit"
  | "wordsearch-hard"
  | "wordsearch-kids"
  | "mapquiz-europe"
  | "mapquiz-africa"
  | "mapquiz-asia"
  | "mapquiz-middle-east"
  | "mapquiz-north-america"
  | "mapquiz-central-america"
  | "mapquiz-south-america"
  | "mapquiz-oceania";

export type Variant = {
  id: VariantId;
  /** The game it is a variation of. */
  parent: string;
  name: Record<Locale, string>;
  slug: Record<Locale, string>;
  blurb: Record<Locale, string>;
  /** Search title (before " | GameLake", 49 characters or fewer) and meta description (155 or fewer). */
  seo: Record<Locale, { title: string; description: string }>;
};

export const variants: Variant[] = [
  {
    id: "solitaire-turn-3",
    parent: "solitaire",
    name: {
      en: "Klondike Solitaire Turn 3",
      es: "Solitario 3 cartas",
      pt: "Paciência 3 cartas",
      tr: "Solitaire 3 kart",
      fr: "Solitaire 3 cartes",
      de: "Solitär 3 Karten",
      it: "Solitario Klondike a 3 carte",
      pl: "Pasjans Klondike 3 karty",
    },
    slug: {
      en: "klondike-solitaire-turn-3",
      es: "solitario-3-cartas",
      pt: "paciencia-3-cartas",
      tr: "solitaire-3-kart",
      fr: "solitaire-3-cartes",
      de: "solitaer-3-karten",
      it: "solitario-klondike-3-carte",
      pl: "pasjans-klondike-3-karty",
    },
    blurb: {
      en: "Classic Klondike, three cards at a time. Every deal can be won.",
      es: "Klondike clásico robando de tres en tres. Todas las manos tienen solución.",
      pt: "Paciência clássica virando três cartas por vez. Toda mão tem solução.",
      tr: "Klasik Klondike, desteden üçer kart. Her el kazanılabilir.",
      fr: "Le Klondike classique, tirage par trois. Chaque donne est gagnable.",
      de: "Klassisches Klondike, drei Karten auf einmal. Jedes Spiel ist lösbar.",
      it: "Il classico Klondike, tre carte alla volta. Ogni mano si può vincere.",
      pl: "Klasyczny Klondike, dobierasz po trzy karty. Każde rozdanie da się wygrać.",
    },
    seo: {
      en: {
        title: "Klondike Solitaire Turn 3: Play Free Online",
        description: "Play Klondike Solitaire turn 3 (draw 3) free online. Every deal is checked winnable, with Undo and a Teach me button. Phone or computer, no download.",
      },
      es: {
        title: "Solitario 3 cartas: juega gratis online",
        description: "Juega al solitario de 3 cartas (Klondike, robar tres) gratis online. Todas las manos tienen solución, con deshacer y pistas de Hops. Sin descargas.",
      },
      pt: {
        title: "Paciência 3 cartas: jogue grátis online",
        description: "Jogue Paciência 3 cartas (Klondike, virando três) grátis online. Toda mão tem solução, com desfazer e dicas do Hops. No celular ou no computador.",
      },
      tr: {
        title: "Solitaire 3 kart: ücretsiz online oyna",
        description: "Klondike Solitaire'i üçer kart çekerek ücretsiz online oyna. Her el çözülebilir, geri alma ve Hops'tan ipuçları var. Telefonda ya da bilgisayarda.",
      },
      fr: {
        title: "Solitaire 3 cartes : jouer gratuitement",
        description: "Jouez au solitaire 3 cartes (Klondike, tirage par trois) gratuitement en ligne. Chaque donne est gagnable, avec annulation et conseils de Hops.",
      },
      de: {
        title: "Solitär 3 Karten: kostenlos online spielen",
        description: "Solitär mit 3 Karten (Klondike, drei Karten ziehen) kostenlos online spielen. Jedes Spiel ist lösbar, mit Rückgängig und Tipps von Hops.",
      },
      it: {
        title: "Solitario Klondike a 3 carte: gioca gratis online",
        description: "Gioca al Solitario Klondike a 3 carte gratis online. Ogni mano è vincibile, con Annulla e il pulsante Insegnami. Da telefono o computer, senza download.",
      },
      pl: {
        title: "Pasjans Klondike 3 karty: graj online za darmo",
        description: "Zagraj w Pasjans Klondike z dobieraniem 3 kart online za darmo. Każde rozdanie da się wygrać, do tego Cofnij i przycisk Naucz mnie. Bez pobierania.",
      },
    },
  },
  {
    id: "spider-4-suits",
    parent: "spider",
    name: {
      en: "Spider Solitaire 4 Suits",
      es: "Solitario Spider 4 palos",
      pt: "Paciência Spider 4 naipes",
      tr: "Spider Solitaire 4 renk",
      fr: "Spider Solitaire 4 couleurs",
      de: "Spider Solitär 4 Farben",
      it: "Solitario Spider a 4 semi",
      pl: "Pasjans Pająk 4 kolory",
    },
    slug: {
      en: "spider-solitaire-4-suits",
      es: "solitario-spider-4-palos",
      pt: "paciencia-spider-4-naipes",
      tr: "spider-solitaire-4-renk",
      fr: "spider-solitaire-4-couleurs",
      de: "spider-solitaer-4-farben",
      it: "solitario-spider-4-semi",
      pl: "pasjans-pajak-4-kolory",
    },
    blurb: {
      en: "The hardest Spider: all four suits, two decks, ten columns.",
      es: "El Spider más difícil: los cuatro palos, dos barajas, diez columnas.",
      pt: "O Spider mais difícil: os quatro naipes, dois baralhos, dez colunas.",
      tr: "En zor Spider: dört renk, iki deste, on sütun.",
      fr: "Le Spider le plus dur : quatre couleurs, deux jeux, dix colonnes.",
      de: "Das schwerste Spider: alle vier Farben, zwei Decks, zehn Spalten.",
      it: "Lo Spider più difficile: tutti e quattro i semi, due mazzi, dieci colonne.",
      pl: "Najtrudniejszy Pająk: cztery kolory, dwie talie, dziesięć kolumn.",
    },
    seo: {
      en: {
        title: "Spider Solitaire 4 Suits: Play Free Online",
        description: "Play Spider Solitaire with 4 suits free online: the expert version, with unlimited Undo and a Teach me button that shows a good move. No download.",
      },
      es: {
        title: "Solitario Spider 4 palos: juega gratis",
        description: "Juega al Solitario Spider de 4 palos gratis online, la versión más difícil. Deshacer sin límite y pistas de Hops. En el móvil o el ordenador.",
      },
      pt: {
        title: "Paciência Spider 4 naipes: jogue grátis",
        description: "Jogue Paciência Spider com 4 naipes grátis online, a versão mais difícil. Desfazer sem limite e dicas do Hops. No celular ou no computador.",
      },
      tr: {
        title: "Spider Solitaire 4 renk: ücretsiz oyna",
        description: "Spider Solitaire'i 4 renkle ücretsiz online oyna, en zor sürüm. Sınırsız geri alma ve Hops'tan ipuçları. Telefonda ya da bilgisayarda.",
      },
      fr: {
        title: "Spider Solitaire 4 couleurs : gratuit",
        description: "Jouez au Spider Solitaire 4 couleurs gratuitement en ligne, la version experte. Annulation illimitée et conseils de Hops. Sur mobile ou ordinateur.",
      },
      de: {
        title: "Spider Solitär 4 Farben: kostenlos spielen",
        description: "Spider Solitär mit 4 Farben kostenlos online spielen, die Profi-Version. Unbegrenzt rückgängig und Tipps von Hops. Auf Handy oder Computer.",
      },
      it: {
        title: "Solitario Spider a 4 semi: gioca gratis online",
        description: "Gioca al Solitario Spider a 4 semi gratis online: per esperti, con Annulla illimitato e il pulsante Insegnami che suggerisce una mossa. Senza download.",
      },
      pl: {
        title: "Pasjans Pająk 4 kolory: graj online za darmo",
        description: "Pasjans Pająk na 4 kolory online za darmo: wersja dla ekspertów, z nieograniczonym Cofnij i przyciskiem Naucz mnie. Bez pobierania.",
      },
    },
  },
  {
    id: "spider-1-suit",
    parent: "spider",
    name: {
      en: "Spider Solitaire 1 Suit",
      es: "Solitario Spider 1 palo",
      pt: "Paciência Spider 1 naipe",
      tr: "Spider Solitaire tek renk",
      fr: "Spider Solitaire 1 couleur",
      de: "Spider Solitär 1 Farbe",
      it: "Solitario Spider a 1 seme",
      pl: "Pasjans Pająk 1 kolor",
    },
    slug: {
      en: "spider-solitaire-1-suit",
      es: "solitario-spider-1-palo",
      pt: "paciencia-spider-1-naipe",
      tr: "spider-solitaire-tek-renk",
      fr: "spider-solitaire-1-couleur",
      de: "spider-solitaer-1-farbe",
      it: "solitario-spider-1-seme",
      pl: "pasjans-pajak-1-kolor",
    },
    blurb: {
      en: "Relaxed Spider with one suit: the best way to learn.",
      es: "Spider tranquilo con un solo palo: la mejor forma de aprender.",
      pt: "Spider tranquilo com um só naipe: o melhor jeito de aprender.",
      tr: "Tek renkli rahat Spider: öğrenmenin en iyi yolu.",
      fr: "Un Spider détendu à une couleur : idéal pour apprendre.",
      de: "Entspanntes Spider mit einer Farbe: ideal zum Lernen.",
      it: "Spider rilassante con un solo seme: il modo migliore per imparare.",
      pl: "Spokojny Pająk z jednym kolorem: najlepszy sposób na naukę.",
    },
    seo: {
      en: {
        title: "Spider Solitaire 1 Suit: Play Free Online",
        description: "Play Spider Solitaire with 1 suit free online: the relaxed version, perfect for learning. Unlimited Undo and hints from Hops. No download.",
      },
      es: {
        title: "Solitario Spider 1 palo: juega gratis",
        description: "Juega al Solitario Spider de 1 palo gratis online, la versión tranquila para aprender. Deshacer sin límite y pistas de Hops. Sin descargas.",
      },
      pt: {
        title: "Paciência Spider 1 naipe: jogue grátis",
        description: "Jogue Paciência Spider com 1 naipe grátis online, a versão tranquila para aprender. Desfazer sem limite e dicas do Hops. Sem download.",
      },
      tr: {
        title: "Spider Solitaire tek renk: ücretsiz oyna",
        description: "Spider Solitaire'i tek renkle ücretsiz online oyna, öğrenmek için en rahat sürüm. Sınırsız geri alma ve Hops'tan ipuçları.",
      },
      fr: {
        title: "Spider Solitaire 1 couleur : gratuit",
        description: "Jouez au Spider Solitaire 1 couleur gratuitement en ligne, la version détente pour apprendre. Annulation illimitée et conseils de Hops.",
      },
      de: {
        title: "Spider Solitär 1 Farbe: kostenlos spielen",
        description: "Spider Solitär mit 1 Farbe kostenlos online spielen, die entspannte Version zum Lernen. Unbegrenzt rückgängig und Tipps von Hops.",
      },
      it: {
        title: "Solitario Spider a 1 seme: gioca gratis online",
        description: "Gioca al Solitario Spider a 1 seme gratis online: la versione rilassante, perfetta per imparare. Annulla illimitato e suggerimenti da Hops. Senza download.",
      },
      pl: {
        title: "Pasjans Pająk 1 kolor: graj online za darmo",
        description: "Zagraj w Pasjans Pająk na 1 kolor online za darmo: spokojna wersja, idealna do nauki. Nieograniczone Cofnij i podpowiedzi od Hops. Bez pobierania.",
      },
    },
  },
  {
    id: "wordsearch-hard",
    parent: "wordsearch",
    name: {
      en: "Hard Word Search",
      es: "Sopa de letras difícil",
      pt: "Caça-Palavras Difícil",
      tr: "Zor Kelime Avı",
      fr: "Mots mêlés difficiles",
      de: "Schweres Suchsel",
      it: "Cerca parole difficile",
      pl: "Trudna wykreślanka",
    },
    slug: {
      en: "hard-word-search",
      es: "sopa-de-letras-dificil",
      pt: "caca-palavras-dificil",
      tr: "zor-kelime-avi",
      fr: "mots-meles-difficiles",
      de: "suchsel-schwer",
      it: "cerca-parole-difficile",
      pl: "trudna-wykreslanka",
    },
    blurb: {
      en: "Big grids, words in all 8 directions and decoys to trip you up.",
      es: "Tableros grandes, palabras en las 8 direcciones y señuelos.",
      pt: "Grades grandes, palavras nas 8 direções e iscas para confundir.",
      tr: "Büyük tablolar, 8 yönde kelimeler ve seni şaşırtan tuzaklar.",
      fr: "Grandes grilles, mots dans les 8 directions et leurres.",
      de: "Große Gitter, Wörter in alle 8 Richtungen und fiese Köder.",
      it: "Griglie grandi, parole in tutte e 8 le direzioni e lettere esca per metterti in difficoltà.",
      pl: "Duże plansze, słowa w 8 kierunkach i podchwytliwe zmyłki.",
    },
    seo: {
      en: {
        title: "Hard Word Search Puzzles: Play Free Online",
        description: "Hard word search puzzles free online: 12×12 and 14×14 grids, words backwards and diagonal, plus decoy letters. Play on phone or computer, no download.",
      },
      es: {
        title: "Sopa de letras difícil: juega gratis online",
        description: "Sopas de letras difíciles gratis online: tableros de 12×12 y 14×14, palabras al revés y en diagonal, y señuelos. En el móvil o el ordenador.",
      },
      pt: {
        title: "Caça-palavras difícil: jogue grátis online",
        description: "Caça-palavras difícil grátis online: grades de 12×12 e 14×14, palavras de trás para frente e na diagonal, e iscas. No celular ou no computador.",
      },
      tr: {
        title: "Zor kelime avı: ücretsiz online oyna",
        description: "Zor kelime avı bulmacaları ücretsiz: 12×12 ve 14×14 tablolar, tersten ve çapraz kelimeler, tuzak harfler. Telefonda ya da bilgisayarda oyna.",
      },
      fr: {
        title: "Mots mêlés difficiles : jouer gratuitement",
        description: "Mots mêlés difficiles gratuits en ligne : grilles de 12×12 et 14×14, mots à l'envers et en diagonale, et leurres. Sur mobile ou ordinateur.",
      },
      de: {
        title: "Suchsel schwer: kostenlos online spielen",
        description: "Schwere Suchsel kostenlos online: Gitter mit 12×12 und 14×14 Feldern, Wörter rückwärts und diagonal, dazu Köder. Auf Handy oder Computer.",
      },
      it: {
        title: "Cerca parole difficili: gioca gratis online",
        description: "Cerca parole difficili gratis online: griglie 12×12 e 14×14, parole al contrario e in diagonale, più lettere esca. Da telefono o computer, senza download.",
      },
      pl: {
        title: "Trudna wykreślanka online za darmo",
        description: "Trudna wykreślanka za darmo online: plansze 12×12 i 14×14, słowa od tyłu i po skosie oraz zmylające litery. Na telefonie i komputerze.",
      },
    },
  },
  {
    id: "wordsearch-kids",
    parent: "wordsearch",
    name: {
      en: "Word Search for Kids",
      es: "Sopa de letras para niños",
      pt: "Caça-Palavras Infantil",
      tr: "Çocuklar için Kelime Avı",
      fr: "Mots mêlés pour enfants",
      de: "Suchsel für Kinder",
      it: "Cerca parole per bambini",
      pl: "Wykreślanka dla dzieci",
    },
    slug: {
      en: "word-search-for-kids",
      es: "sopa-de-letras-para-ninos",
      pt: "caca-palavras-infantil",
      tr: "cocuklar-icin-kelime-avi",
      fr: "mots-meles-enfants",
      de: "suchsel-fuer-kinder",
      it: "cerca-parole-per-bambini",
      pl: "wykreslanka-dla-dzieci",
    },
    blurb: {
      en: "Big letters, short words and a picture for every word.",
      es: "Letras grandes, palabras cortas y un dibujo para cada palabra.",
      pt: "Letras grandes, palavras curtas e um desenho para cada palavra.",
      tr: "Büyük harfler, kısa kelimeler ve her kelimeye bir resim.",
      fr: "Grandes lettres, mots courts et une image pour chaque mot.",
      de: "Große Buchstaben, kurze Wörter und ein Bild zu jedem Wort.",
      it: "Lettere grandi, parole corte e un’immagine per ogni parola.",
      pl: "Duże litery, krótkie słowa i obrazek do każdego słowa.",
    },
    seo: {
      en: {
        title: "Word Search for Kids: Free Online Puzzles",
        description: "Free word search for kids: big letters, short words with a picture each, and themes like animals, colours and toys. Easy on a phone or tablet.",
      },
      es: {
        title: "Sopa de letras para niños: gratis online",
        description: "Sopa de letras para niños gratis: letras grandes, palabras cortas con dibujo y temas como animales, colores y juguetes. Fácil en móvil o tablet.",
      },
      pt: {
        title: "Caça-palavras infantil: jogue grátis online",
        description: "Caça-palavras infantil grátis: letras grandes, palavras curtas com desenho e temas como animais, cores e brinquedos. Fácil no celular ou tablet.",
      },
      tr: {
        title: "Çocuklar için kelime avı: ücretsiz oyna",
        description: "Çocuklar için ücretsiz kelime avı: büyük harfler, resimli kısa kelimeler; hayvanlar, renkler, oyuncaklar gibi temalar. Telefon ve tablette kolay.",
      },
      fr: {
        title: "Mots mêlés pour enfants : gratuit en ligne",
        description: "Mots mêlés pour enfants gratuits : grandes lettres, mots courts illustrés et thèmes comme les animaux, les couleurs et les jouets. Facile sur tablette.",
      },
      de: {
        title: "Suchsel für Kinder: kostenlos online",
        description: "Suchsel für Kinder kostenlos: große Buchstaben, kurze Wörter mit Bild und Themen wie Tiere, Farben und Spielzeug. Einfach auf Handy oder Tablet.",
      },
      it: {
        title: "Cerca parole per bambini: giochi gratis online",
        description: "Cerca parole per bambini gratis: lettere grandi, parole corte con immagine e temi come animali, colori e giocattoli. Facile su telefono o tablet.",
      },
      pl: {
        title: "Wykreślanka dla dzieci online za darmo",
        description: "Darmowa wykreślanka dla dzieci: duże litery, krótkie słowa z obrazkami i motywy jak zwierzęta, kolory i zabawki. Wygodna na telefonie i tablecie.",
      },
    },
  },
  {
    id: "mapquiz-europe",
    parent: "mapquiz",
    name: {
      en: "Europe Map Quiz",
      es: "Países de Europa: juego del mapa",
      pt: "Países da Europa: quiz do mapa",
      tr: "Avrupa Haritası Oyunu",
      fr: "Quiz pays d'Europe",
      de: "Europa-Länder-Quiz",
      it: "Cartina muta Europa: quiz",
      pl: "Mapa Europy quiz",
    },
    slug: {
      en: "europe-map-quiz",
      es: "paises-de-europa-juego",
      pt: "paises-da-europa-quiz",
      tr: "avrupa-haritasi-oyunu",
      fr: "quiz-pays-europe",
      de: "europa-laender-quiz",
      it: "cartina-muta-europa-quiz",
      pl: "mapa-europy-quiz",
    },
    blurb: {
      en: "Tap the countries of Europe on the map, from Russia to Vatican City, level by level.",
      es: "Toca los países de Europa en el mapa, de Rusia a la Ciudad del Vaticano, nivel a nivel.",
      pt: "Toque nos países da Europa no mapa, da Rússia ao Vaticano, fase por fase.",
      tr: "Avrupa haritasında ülkelere dokun, Rusya'dan Vatikan'a kadar, seviye seviye.",
      fr: "Touchez les pays d'Europe sur la carte, de la Russie au Vatican, niveau par niveau.",
      de: "Tippe die Länder Europas auf der Karte an, von Russland bis zur Vatikanstadt, Level für Level.",
      it: "Tocca gli stati d’Europa sulla cartina muta, dalla Russia alla Città del Vaticano, livello dopo livello.",
      pl: "Wskaż na mapie państwa Europy, od Rosji po Watykan, poziom po poziomie.",
    },
    seo: {
      en: {
        title: "Europe Map Quiz: Countries of Europe Game",
        description: "Find all 46 countries of Europe on the map, from big Russia to tiny Vatican City. Tap, zoom, clear levels of 10, or type the names on Hard. Free.",
      },
      es: {
        title: "Países de Europa: juego del mapa mudo",
        description: "Encuentra los 46 países de Europa en el mapa mudo, de la enorme Rusia a la diminuta Ciudad del Vaticano. Toca, haz zoom o escribe los nombres en Difícil.",
      },
      pt: {
        title: "Países da Europa: quiz com os 46 no mapa",
        description: "Ache os 46 países da Europa no mapa, da enorme Rússia ao minúsculo Vaticano. Toque, dê zoom, passe fases de 10 ou escreva os nomes no Difícil. Grátis.",
      },
      tr: {
        title: "Avrupa Haritası Oyunu: Avrupa Ülkelerini Bul",
        description: "Avrupa haritasında 46 ülkenin hepsini bul, dev Rusya'dan minik Vatikan'a kadar. Dokun, yakınlaştır, 10'arlı seviyeleri geç ya da Zor'da adları yaz.",
      },
      fr: {
        title: "Quiz pays d'Europe : le jeu de la carte",
        description: "Trouvez les 46 pays d'Europe sur la carte, de l'immense Russie au minuscule Vatican. Touchez, zoomez, réussissez les niveaux ou tapez les noms. Gratuit.",
      },
      de: {
        title: "Europa-Länder-Quiz: alle 46 Länder auf der Karte",
        description: "Finde alle 46 Länder Europas auf der Karte, vom riesigen Russland bis zur winzigen Vatikanstadt. Antippen, zoomen, Level schaffen oder auf Schwer raten.",
      },
      it: {
        title: "Cartina muta Europa: quiz sugli stati europei",
        description: "Trova tutti i 46 stati sulla cartina muta dell’Europa, dalla Russia alla Città del Vaticano. Tocca, fai zoom, supera livelli da 10 o scrivi i nomi. Gratis.",
      },
      pl: {
        title: "Mapa Europy quiz: państwa Europy na mapie",
        description: "Znajdź na mapie wszystkie 46 państw Europy, od ogromnej Rosji po maleńki Watykan. Dotykaj, przybliżaj, przechodź poziomy albo wpisuj nazwy. Za darmo.",
      },
    },
  },
  {
    id: "mapquiz-africa",
    parent: "mapquiz",
    name: {
      en: "Africa Map Quiz",
      es: "Mapa de África: juego de países",
      pt: "Países da África: quiz do mapa",
      tr: "Afrika Haritası Oyunu",
      fr: "Quiz pays d'Afrique",
      de: "Afrika-Länder-Quiz",
      it: "Cartina Africa: quiz",
      pl: "Mapa Afryki quiz",
    },
    slug: {
      en: "africa-map-quiz",
      es: "mapa-de-africa-juego",
      pt: "paises-da-africa-quiz",
      tr: "afrika-haritasi-oyunu",
      fr: "quiz-pays-afrique",
      de: "afrika-laender-quiz",
      it: "cartina-africa-quiz",
      pl: "mapa-afryki-quiz",
    },
    blurb: {
      en: "Tap all 54 countries of Africa on the map, level by level.",
      es: "Toca los 54 países de África en el mapa, nivel a nivel.",
      pt: "Toque nos 54 países da África no mapa, fase por fase.",
      tr: "Afrika haritasında 54 ülkenin hepsine dokun, seviye seviye.",
      fr: "Touchez les 54 pays d'Afrique sur la carte, niveau par niveau.",
      de: "Tippe alle 54 Länder Afrikas auf der Karte an, Level für Level.",
      it: "Tocca tutti i 54 stati dell’Africa sulla cartina, livello dopo livello.",
      pl: "Wskaż na mapie wszystkie 54 państwa Afryki, poziom po poziomie.",
    },
    seo: {
      en: {
        title: "Africa Map Quiz: All 54 Countries of Africa",
        description: "Find all 54 countries of Africa on the map, from Algeria to the Seychelles. Tap, zoom, clear levels of 10, or name them on Hard. Free to play.",
      },
      es: {
        title: "Mapa de África: juego con los 54 países",
        description: "Juego de los países de África: encuentra los 54 en el mapa, de Argelia a Seychelles. Toca, haz zoom, supera niveles de 10 o nómbralos en Difícil. Gratis.",
      },
      pt: {
        title: "Países da África: quiz com os 54 no mapa",
        description: "Ache os 54 países da África no mapa, da Argélia às Seicheles. Toque, dê zoom, passe fases de 10 ou diga os nomes no Difícil. Grátis para jogar.",
      },
      tr: {
        title: "Afrika Haritası Oyunu: 54 Ülkenin Hepsi",
        description: "Afrika haritasında 54 ülkenin hepsini bul, Cezayir'den Seyşeller'e kadar. Dokun, yakınlaştır, 10'arlı seviyeleri geç ya da Zor'da adlarını yaz.",
      },
      fr: {
        title: "Quiz pays d'Afrique : les 54 pays sur la carte",
        description: "Trouvez les 54 pays d'Afrique sur la carte, de l'Algérie aux Seychelles. Touchez, zoomez, réussissez les niveaux ou nommez-les en Difficile. Gratuit.",
      },
      de: {
        title: "Afrika-Länder-Quiz: alle 54 Länder Afrikas",
        description: "Finde alle 54 Länder Afrikas auf der Karte, von Algerien bis zu den Seychellen. Antippen, zoomen, Level schaffen oder auf Schwer benennen. Kostenlos.",
      },
      it: {
        title: "Cartina Africa: quiz sui 54 stati africani",
        description: "Trova tutti i 54 stati sulla cartina dell’Africa, dall’Algeria alle Seychelles. Tocca, fai zoom, supera livelli da 10 o scrivi i nomi in Difficile. Gratis.",
      },
      pl: {
        title: "Mapa Afryki quiz: wszystkie 54 państwa Afryki",
        description: "Znajdź na mapie wszystkie 54 państwa Afryki, od Algierii po Seszele. Dotykaj, przybliżaj, przechodź poziomy po 10 albo nazywaj je w trybie Trudnym.",
      },
    },
  },
  {
    id: "mapquiz-asia",
    parent: "mapquiz",
    name: {
      en: "Asia Map Quiz",
      es: "Mapa de Asia: juego de países",
      pt: "Países da Ásia: quiz do mapa",
      tr: "Asya Haritası Oyunu",
      fr: "Quiz pays d'Asie",
      de: "Asien-Länder-Quiz",
      it: "Cartina Asia: quiz",
      pl: "Mapa Azji quiz",
    },
    slug: {
      en: "asia-map-quiz",
      es: "mapa-de-asia-juego",
      pt: "paises-da-asia-quiz",
      tr: "asya-haritasi-oyunu",
      fr: "quiz-pays-asie",
      de: "asien-laender-quiz",
      it: "cartina-asia-quiz",
      pl: "mapa-azji-quiz",
    },
    blurb: {
      en: "Tap the countries of Asia on the map, from Türkiye to Japan.",
      es: "Toca los países de Asia en el mapa, de Turquía a Japón.",
      pt: "Toque nos países da Ásia no mapa, da Turquia ao Japão.",
      tr: "Asya haritasında ülkelere dokun, Türkiye'den Japonya'ya kadar.",
      fr: "Touchez les pays d'Asie sur la carte, de la Turquie au Japon.",
      de: "Tippe die Länder Asiens auf der Karte an, von der Türkei bis Japan.",
      it: "Tocca gli stati dell’Asia sulla cartina, dalla Turchia al Giappone.",
      pl: "Wskaż na mapie państwa Azji, od Turcji po Japonię.",
    },
    seo: {
      en: {
        title: "Asia Map Quiz: Countries of Asia Game",
        description: "Find the 48 countries of Asia on the map, from Türkiye to Japan and from Russia to Indonesia. Tap, zoom, clear levels of 10, or type on Hard.",
      },
      es: {
        title: "Mapa de Asia: juego de los 48 países",
        description: "Encuentra los 48 países de Asia en el mapa, de Turquía a Japón y de Rusia a Indonesia. Toca, haz zoom, supera niveles de 10 o escribe en Difícil.",
      },
      pt: {
        title: "Países da Ásia: quiz com os 48 no mapa",
        description: "Ache os 48 países da Ásia no mapa, da Turquia ao Japão e da Rússia à Indonésia. Toque, dê zoom, passe fases de 10 ou escreva os nomes no Difícil.",
      },
      tr: {
        title: "Asya Haritası Oyunu: Asya Ülkelerini Bul",
        description: "Asya haritasında 48 ülkeyi bul, Türkiye'den Japonya'ya, Rusya'dan Endonezya'ya. Dokun, yakınlaştır, 10'arlı seviyeleri geç ya da Zor'da yaz.",
      },
      fr: {
        title: "Quiz pays d'Asie : le jeu de la carte d'Asie",
        description: "Trouvez les 48 pays d'Asie sur la carte, de la Turquie au Japon et de la Russie à l'Indonésie. Touchez, zoomez, réussissez les niveaux. Gratuit.",
      },
      de: {
        title: "Asien-Länder-Quiz: 48 Länder auf der Karte",
        description: "Finde die 48 Länder Asiens auf der Karte, von der Türkei bis Japan und von Russland bis Indonesien. Antippen, zoomen oder auf Schwer eintippen.",
      },
      it: {
        title: "Cartina Asia: quiz sugli stati asiatici",
        description: "Trova i 48 stati sulla cartina dell’Asia, dalla Turchia al Giappone e dalla Russia all’Indonesia. Tocca, fai zoom, supera livelli da 10 o scrivi i nomi.",
      },
      pl: {
        title: "Mapa Azji quiz: państwa Azji na mapie",
        description: "Znajdź na mapie 48 państw Azji, od Turcji po Japonię i od Rosji po Indonezję. Dotykaj, przybliżaj, przechodź poziomy po 10 albo wpisuj nazwy.",
      },
    },
  },
  {
    id: "mapquiz-middle-east",
    parent: "mapquiz",
    name: {
      en: "Middle East Map Quiz",
      es: "Mapa de Oriente Medio: juego",
      pt: "Mapa do Oriente Médio: quiz",
      tr: "Orta Doğu Haritası Oyunu",
      fr: "Carte du Moyen-Orient : quiz",
      de: "Naher Osten Karte: Länder-Quiz",
      it: "Cartina Medio Oriente: quiz",
      pl: "Mapa Bliskiego Wschodu quiz",
    },
    slug: {
      en: "middle-east-map-quiz",
      es: "mapa-oriente-medio-juego",
      pt: "mapa-do-oriente-medio-quiz",
      tr: "orta-dogu-haritasi-oyunu",
      fr: "carte-moyen-orient-quiz",
      de: "naher-osten-karte-quiz",
      it: "cartina-medio-oriente-quiz",
      pl: "mapa-bliskiego-wschodu-quiz",
    },
    blurb: {
      en: "Tap the 16 countries of the Middle East on the map.",
      es: "Toca los 16 países de Oriente Medio en el mapa.",
      pt: "Toque nos 16 países do Oriente Médio no mapa.",
      tr: "Orta Doğu haritasında 16 ülkeye dokun.",
      fr: "Touchez les 16 pays du Moyen-Orient sur la carte.",
      de: "Tippe die 16 Länder des Nahen Ostens auf der Karte an.",
      it: "Tocca i 16 stati del Medio Oriente sulla cartina.",
      pl: "Wskaż na mapie 16 państw Bliskiego Wschodu.",
    },
    seo: {
      en: {
        title: "Middle East Map Quiz: Find Every Country",
        description: "Find the 16 countries of the Middle East on the map, from Egypt and Türkiye to Iran and Oman. Tap, zoom, clear levels, or type the names on Hard.",
      },
      es: {
        title: "Mapa de Oriente Medio: juego de los 16 países",
        description: "Encuentra los 16 países de Oriente Medio en el mapa, de Egipto y Turquía a Irán y Omán. Toca, haz zoom, supera niveles o escribe los nombres en Difícil.",
      },
      pt: {
        title: "Mapa do Oriente Médio: quiz dos 16 países",
        description: "Ache os 16 países do Oriente Médio no mapa, do Egito e da Turquia ao Irã e a Omã. Toque, dê zoom, passe fases ou escreva os nomes no Difícil.",
      },
      tr: {
        title: "Orta Doğu Haritası: Orta Doğu Ülkeleri Oyunu",
        description: "Orta Doğu ülkelerinin 16'sını da haritada bul, Mısır ve Türkiye'den İran ve Umman'a. Dokun, yakınlaştır, seviyeleri geç ya da Zor'da adları yaz.",
      },
      fr: {
        title: "Carte du Moyen-Orient : quiz des 16 pays",
        description: "Trouvez les 16 pays du Moyen-Orient sur la carte, de l'Égypte et la Turquie à l'Iran et Oman. Touchez, zoomez ou tapez les noms en Difficile.",
      },
      de: {
        title: "Naher Osten Karte: alle 16 Länder im Quiz",
        description: "Finde die 16 Länder des Nahen Ostens auf der Karte, von Ägypten und der Türkei bis Iran und Oman. Antippen, zoomen, Level schaffen oder auf Schwer tippen.",
      },
      it: {
        title: "Cartina Medio Oriente: quiz sui 16 stati",
        description: "Trova i 16 stati sulla cartina del Medio Oriente, da Egitto e Turchia fino a Iran e Oman. Tocca, fai zoom, supera i livelli o scrivi i nomi in Difficile.",
      },
      pl: {
        title: "Mapa Bliskiego Wschodu quiz: 16 państw",
        description: "Znajdź na mapie 16 państw Bliskiego Wschodu, od Egiptu i Turcji po Iran i Oman. Dotykaj, przybliżaj, przechodź poziomy albo wpisuj nazwy w trybie Trudnym.",
      },
    },
  },
  {
    id: "mapquiz-north-america",
    parent: "mapquiz",
    name: {
      en: "North America Map Quiz",
      es: "Mapa de América del Norte: juego",
      pt: "Países da América do Norte: quiz",
      tr: "Kuzey Amerika Haritası Oyunu",
      fr: "Quiz Amérique du Nord",
      de: "Nordamerika Karte: Länder-Quiz",
      it: "Cartina America del Nord: quiz",
      pl: "Mapa Ameryki Północnej quiz",
    },
    slug: {
      en: "north-america-map-quiz",
      es: "mapa-america-del-norte-juego",
      pt: "paises-da-america-do-norte-quiz",
      tr: "kuzey-amerika-haritasi-oyunu",
      fr: "quiz-amerique-du-nord",
      de: "nordamerika-karte-quiz",
      it: "cartina-america-del-nord-quiz",
      pl: "mapa-ameryki-polnocnej-quiz",
    },
    blurb: {
      en: "Tap the 23 countries of North America, Central America and the Caribbean.",
      es: "Toca los 23 países de América del Norte, Centroamérica y el Caribe.",
      pt: "Toque nos 23 países da América do Norte, da América Central e do Caribe.",
      tr: "Kuzey Amerika, Orta Amerika ve Karayipler'deki 23 ülkeye dokun.",
      fr: "Touchez les 23 pays d'Amérique du Nord, d'Amérique centrale et des Caraïbes.",
      de: "Tippe die 23 Länder Nordamerikas, Mittelamerikas und der Karibik an.",
      it: "Tocca i 23 stati dell’America del Nord, dell’America Centrale e dei Caraibi.",
      pl: "Wskaż 23 państwa Ameryki Północnej, Ameryki Środkowej i Karaibów.",
    },
    seo: {
      en: {
        title: "North America Map Quiz: All 23 Countries",
        description: "Find the 23 countries of North America on the map: Canada, the US, Mexico, Central America and the Caribbean islands. Tap, zoom and clear levels.",
      },
      es: {
        title: "Mapa de América del Norte: juego de 23 países",
        description: "Encuentra los 23 países de América del Norte en el mapa: Canadá, Estados Unidos, México, Centroamérica y las islas del Caribe. Toca, haz zoom y avanza.",
      },
      pt: {
        title: "Países da América do Norte: quiz dos 23",
        description: "Ache os 23 países da América do Norte no mapa: Canadá, Estados Unidos, México, América Central e as ilhas do Caribe. Toque, dê zoom e passe fases.",
      },
      tr: {
        title: "Kuzey Amerika Haritası Oyunu: 23 Ülke",
        description: "Kuzey Amerika haritasında 23 ülkeyi bul: Kanada, ABD, Meksika, Orta Amerika ve Karayip adaları. Dokun, yakınlaştır ve seviyeleri geç.",
      },
      fr: {
        title: "Carte de l'Amérique du Nord : quiz des 23 pays",
        description: "Trouvez les 23 pays d'Amérique du Nord sur la carte : Canada, États-Unis, Mexique, Amérique centrale et îles des Caraïbes. Touchez, zoomez, jouez.",
      },
      de: {
        title: "Nordamerika Karte: alle 23 Länder im Quiz",
        description: "Finde die 23 Länder Nordamerikas auf der Karte: Kanada, die USA, Mexiko, Mittelamerika und die Karibikinseln. Antippen, zoomen, Level schaffen.",
      },
      it: {
        title: "Cartina America del Nord: quiz sui 23 stati",
        description: "Trova i 23 stati sulla cartina dell’America del Nord: Canada, Stati Uniti, Messico, America Centrale e Caraibi. Tocca, fai zoom, supera i livelli.",
      },
      pl: {
        title: "Mapa Ameryki Północnej quiz: 23 państwa",
        description: "Znajdź na mapie 23 państwa Ameryki Północnej: Kanadę, USA, Meksyk, Amerykę Środkową i wyspy Karaibów. Dotykaj, przybliżaj i przechodź poziomy.",
      },
    },
  },
  {
    id: "mapquiz-central-america",
    parent: "mapquiz",
    name: {
      en: "Central America & Caribbean Map Quiz",
      es: "Centroamérica y Caribe: juego del mapa",
      pt: "Países da América Central e Caribe",
      tr: "Orta Amerika ve Karayipler Haritası",
      fr: "Quiz Amérique centrale et Caraïbes",
      de: "Mittelamerika & Karibik Karte: Quiz",
      it: "Cartina America Centrale e Caraibi: quiz",
      pl: "Mapa Ameryki Środkowej i Karaibów",
    },
    slug: {
      en: "central-america-caribbean-map-quiz",
      es: "mapa-centroamerica-caribe-juego",
      pt: "paises-da-america-central-quiz",
      tr: "orta-amerika-haritasi-oyunu",
      fr: "carte-amerique-centrale-quiz",
      de: "mittelamerika-karibik-karte-quiz",
      it: "cartina-america-centrale-quiz",
      pl: "mapa-ameryki-srodkowej-quiz",
    },
    blurb: {
      en: "Tap the 7 countries of Central America and the 13 Caribbean island nations.",
      es: "Toca los 7 países de Centroamérica y los 13 países insulares del Caribe.",
      pt: "Toque nos 7 países da América Central e nas 13 nações insulares do Caribe.",
      tr: "Orta Amerika'nın 7 ülkesine ve Karayipler'in 13 ada ülkesine dokun.",
      fr: "Touchez les 7 pays d'Amérique centrale et les 13 États insulaires des Caraïbes.",
      de: "Tippe die 7 Länder Mittelamerikas und die 13 Inselstaaten der Karibik an.",
      it: "Tocca i 7 stati dell’America Centrale e i 13 stati insulari dei Caraibi.",
      pl: "Wskaż 7 państw Ameryki Środkowej i 13 wyspiarskich państw Karaibów.",
    },
    seo: {
      en: {
        title: "Central America & Caribbean Map Quiz",
        description: "Find the 7 countries of Central America and the 13 island nations of the Caribbean on the map. Zoom in on the small islands and clear levels of 10.",
      },
      es: {
        title: "Países de Centroamérica y mapa del Caribe",
        description: "Encuentra los 7 países de Centroamérica y los 13 países insulares del Caribe en el mapa. Haz zoom en las islas pequeñas y supera niveles de 10. Gratis.",
      },
      pt: {
        title: "Países da América Central e Caribe: quiz",
        description: "Ache os 7 países da América Central e as 13 nações insulares do Caribe no mapa. Dê zoom nas ilhas pequenas e passe fases de 10 países. Grátis.",
      },
      tr: {
        title: "Orta Amerika Ülkeleri ve Karayipler Oyunu",
        description: "Orta Amerika ülkelerinin 7'sini ve Karayipler'in 13 ada ülkesini haritada bul. Küçük adalarda yakınlaştır ve 10'arlı seviyeleri geç.",
      },
      fr: {
        title: "Carte Amérique centrale et Caraïbes : quiz",
        description: "Trouvez sur la carte les 7 pays d'Amérique centrale et les 13 États insulaires des Caraïbes. Zoomez sur les petites îles et réussissez les niveaux.",
      },
      de: {
        title: "Mittelamerika & Karibik Karte: Länder-Quiz",
        description: "Finde die 7 Länder Mittelamerikas und die 13 Inselstaaten der Karibik auf der Karte. Zoome bei den kleinen Inseln hinein und schaffe Level mit 10 Ländern.",
      },
      it: {
        title: "Cartina America Centrale e Caraibi: quiz",
        description: "Trova sulla cartina i 7 stati dell’America Centrale e i 13 stati insulari dei Caraibi. Fai zoom sulle isole più piccole e supera livelli da 10. Gratis.",
      },
      pl: {
        title: "Mapa Ameryki Środkowej quiz: Karaiby",
        description: "Znajdź na mapie 7 państw Ameryki Środkowej i 13 wyspiarskich państw Karaibów. Przybliżaj małe wyspy i przechodź kolejne poziomy po 10 państw.",
      },
    },
  },
  {
    id: "mapquiz-south-america",
    parent: "mapquiz",
    name: {
      en: "South America Map Quiz",
      es: "Mapa de América del Sur: juego",
      pt: "Países da América do Sul: quiz",
      tr: "Güney Amerika Haritası Oyunu",
      fr: "Quiz pays d'Amérique du Sud",
      de: "Südamerika-Länder-Quiz",
      it: "Cartina America del Sud: quiz",
      pl: "Mapa Ameryki Południowej quiz",
    },
    slug: {
      en: "south-america-map-quiz",
      es: "mapa-america-del-sur-juego",
      pt: "paises-da-america-do-sul-quiz",
      tr: "guney-amerika-haritasi-oyunu",
      fr: "quiz-amerique-du-sud",
      de: "suedamerika-laender-quiz",
      it: "cartina-america-del-sud-quiz",
      pl: "mapa-ameryki-poludniowej-quiz",
    },
    blurb: {
      en: "Tap the 12 countries of South America on the map.",
      es: "Toca los 12 países de América del Sur en el mapa.",
      pt: "Toque nos 12 países da América do Sul no mapa.",
      tr: "Güney Amerika haritasında 12 ülkeye dokun.",
      fr: "Touchez les 12 pays d'Amérique du Sud sur la carte.",
      de: "Tippe die 12 Länder Südamerikas auf der Karte an.",
      it: "Tocca i 12 stati dell’America del Sud sulla cartina.",
      pl: "Wskaż na mapie 12 państw Ameryki Południowej.",
    },
    seo: {
      en: {
        title: "South America Map Quiz: All 12 Countries",
        description: "Find the 12 countries of South America on the map, from Colombia to Argentina. Tap them, then name them on Hard. Short, free and good for practice.",
      },
      es: {
        title: "Mapa de América del Sur: juego de 12 países",
        description: "Encuentra los 12 países de América del Sur en el mapa, de Colombia a Argentina. Tócalos y nómbralos en Difícil. Corto, gratis e ideal para practicar.",
      },
      pt: {
        title: "Países da América do Sul: quiz dos 12",
        description: "Ache os 12 países da América do Sul no mapa, da Colômbia à Argentina. Toque neles e depois escreva os nomes no Difícil. Rápido, grátis e bom para treinar.",
      },
      tr: {
        title: "Güney Amerika Haritası Oyunu: 12 Ülke",
        description: "Güney Amerika haritasında 12 ülkeyi bul, Kolombiya'dan Arjantin'e. Önce dokun, sonra Zor'da adlarını yaz. Kısa, ücretsiz ve pratik için ideal.",
      },
      fr: {
        title: "Pays d'Amérique du Sud : quiz de la carte",
        description: "Trouvez les 12 pays d'Amérique du Sud sur la carte, de la Colombie à l'Argentine. Touchez-les, puis nommez-les en Difficile. Court et gratuit.",
      },
      de: {
        title: "Südamerika-Länder-Quiz: alle 12 Länder",
        description: "Finde die 12 Länder Südamerikas auf der Karte, von Kolumbien bis Argentinien. Erst antippen, dann auf Schwer benennen. Kurz, kostenlos und gut zum Üben.",
      },
      it: {
        title: "Cartina America del Sud: quiz sui 12 stati",
        description: "Trova i 12 stati sulla cartina dell’America del Sud, dalla Colombia all’Argentina. Toccali, poi scrivine i nomi in Difficile. Breve e gratis.",
      },
      pl: {
        title: "Mapa Ameryki Południowej quiz: 12 państw",
        description: "Znajdź na mapie 12 państw Ameryki Południowej, od Kolumbii po Argentynę. Najpierw je wskaż, potem nazwij w trybie Trudnym. Krótko, za darmo, do nauki.",
      },
    },
  },
  {
    id: "mapquiz-oceania",
    parent: "mapquiz",
    name: {
      en: "Oceania Map Quiz",
      es: "Mapa de Oceanía: juego de países",
      pt: "Mapa da Oceania: quiz",
      tr: "Okyanusya Haritası Oyunu",
      fr: "Quiz carte de l'Océanie",
      de: "Ozeanien Karte: Länder-Quiz",
      it: "Cartina Oceania: quiz",
      pl: "Mapa Australii i Oceanii quiz",
    },
    slug: {
      en: "oceania-map-quiz",
      es: "mapa-de-oceania-juego",
      pt: "mapa-da-oceania-quiz",
      tr: "okyanusya-haritasi-oyunu",
      fr: "carte-oceanie-quiz",
      de: "ozeanien-karte-quiz",
      it: "cartina-oceania-quiz",
      pl: "mapa-australii-i-oceanii-quiz",
    },
    blurb: {
      en: "Tap Australia, New Zealand and the island nations of the Pacific.",
      es: "Toca Australia, Nueva Zelanda y los países insulares del Pacífico.",
      pt: "Toque na Austrália, na Nova Zelândia e nas nações insulares do Pacífico.",
      tr: "Avustralya'ya, Yeni Zelanda'ya ve Pasifik'in ada ülkelerine dokun.",
      fr: "Touchez l'Australie, la Nouvelle-Zélande et les États insulaires du Pacifique.",
      de: "Tippe Australien, Neuseeland und die Inselstaaten des Pazifiks an.",
      it: "Tocca Australia, Nuova Zelanda e gli stati insulari del Pacifico.",
      pl: "Wskaż Australię, Nową Zelandię i wyspiarskie państwa Pacyfiku.",
    },
    seo: {
      en: {
        title: "Oceania Map Quiz: Australia and the Pacific",
        description: "Find the countries of Oceania on the map: Australia, New Zealand, Papua New Guinea and the Pacific island nations from Fiji to Kiribati. Free.",
      },
      es: {
        title: "Mapa de Oceanía: juego de Australia y el Pacífico",
        description: "Encuentra los países del mapa de Oceanía: Australia, Nueva Zelanda, Papua Nueva Guinea y las islas del Pacífico, de Fiji a Kiribati. Gratis.",
      },
      pt: {
        title: "Mapa da Oceania: quiz da Austrália ao Pacífico",
        description: "Ache os países da Oceania no mapa: Austrália, Nova Zelândia, Papua-Nova Guiné e as ilhas do Pacífico, de Fiji a Kiribati. Grátis.",
      },
      tr: {
        title: "Okyanusya Haritası Oyunu: Avustralya ve Pasifik",
        description: "Okyanusya haritasında ülkeleri bul: Avustralya, Yeni Zelanda, Papua Yeni Gine ve Fiji'den Kiribati'ye Pasifik ada ülkeleri. Ücretsiz.",
      },
      fr: {
        title: "Carte de l'Océanie : quiz Australie et Pacifique",
        description: "Trouvez les pays d'Océanie sur la carte : Australie, Nouvelle-Zélande, Papouasie-Nouvelle-Guinée et îles du Pacifique, des Fidji à Kiribati. Gratuit.",
      },
      de: {
        title: "Ozeanien Karte: Australien und der Pazifik",
        description: "Finde die Länder Ozeaniens auf der Karte: Australien, Neuseeland, Papua-Neuguinea und die Inselstaaten im Pazifik von Fidschi bis Kiribati. Kostenlos.",
      },
      it: {
        title: "Cartina Oceania: quiz su Australia e Pacifico",
        description: "Trova gli stati sulla cartina dell’Oceania: Australia, Nuova Zelanda, Papua Nuova Guinea e le isole del Pacifico, dalle Figi a Kiribati. Gratis.",
      },
      pl: {
        title: "Mapa Australii i Oceanii quiz: wyspy Pacyfiku",
        description: "Znajdź na mapie państwa Oceanii: Australię, Nową Zelandię, Papuę-Nową Gwineę i wyspiarskie państwa Pacyfiku, od Fidżi po Kiribati. Za darmo.",
      },
    },
  },
];

const byId = new Map(variants.map((v) => [v.id, v]));

export function variantById(id: string): Variant | undefined {
  return byId.get(id as VariantId);
}

export function variantsOf(gameId: string): Variant[] {
  return variants.filter((v) => v.parent === gameId);
}

export function parentOf(v: Variant): Game {
  return games.find((g) => g.id === v.parent)!;
}

export function findVariantBySlug(locale: Locale, slug: string): Variant | undefined {
  return variants.find((v) => v.slug[locale] === slug);
}

export function variantHref(locale: Locale, v: Variant): string {
  return localePath(locale, `${gamesSegment[locale]}/${v.slug[locale]}/`);
}

export function variantAlternates(v: Variant): Record<Locale, string> {
  return Object.fromEntries(locales.map((l) => [l, variantHref(l, v)])) as Record<Locale, string>;
}

/** A variation slug must not shadow a game (or another variation) in the same language. */
export function validateVariants(): void {
  for (const l of locales) {
    const seen = new Set(games.map((g) => g.slug[l]));
    for (const v of variants) {
      if (!games.some((g) => g.id === v.parent)) throw new Error(`variant ${v.id}: unknown parent ${v.parent}`);
      if (seen.has(v.slug[l])) throw new Error(`variant ${v.id}: slug "${v.slug[l]}" (${l}) is already taken`);
      seen.add(v.slug[l]);
      if (v.seo[l].title.length > 49) throw new Error(`variant ${v.id}: ${l} title over 49 characters`);
      if (v.seo[l].description.length > 155) throw new Error(`variant ${v.id}: ${l} description over 155 characters`);
    }
  }
}

/**
 * Strategy guides whose "Play" button opens a variation instead of the main game
 * (English slug → variation), so the guide and the page that plays it point at each other.
 */
const guidePlays: Record<string, VariantId> = {
  "word-search-for-kids": "wordsearch-kids",
};

export function variantForGuide(source: string): Variant | undefined {
  const id = guidePlays[source];
  return id ? byId.get(id) : undefined;
}
