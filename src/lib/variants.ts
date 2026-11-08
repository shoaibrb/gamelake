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
  | "wordsearch-kids";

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
