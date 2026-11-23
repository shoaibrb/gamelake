import type { Locale } from "./i18n";
import { games, type Game } from "@/lib/games";
import { gamesSegment } from "@/lib/gameRoute";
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
  | "mapquiz-oceania"
  | "mapquiz-us-states"
  | "mapquiz-es-provinces"
  | "mapquiz-tr-provinces"
  | "mapquiz-br-states"
  | "mapquiz-fr-departments"
  | "mapquiz-de-states"
  | "mapquiz-it-regions"
  | "mapquiz-pl-voivodeships"
  | "mapquiz-nl-provinces"
  | "mapquiz-se-counties"
  | "mapquiz-jp-prefectures"
  | "mapquiz-kr-provinces"
  | "flags-capitals"
  | "flags-capitals-europe"
  | "wordsearch-christmas"
  | "xmasquiz-movies"
  | "xmasquiz-riddles"
  | "xmasquiz-emoji"
  | "bingo-christmas"
  | "bingo-caller"
  | "scramble-christmas"
  | "hopsketch-christmas"
  | "solitaire-christmas"
  | "mahjong-christmas"
  | "jigsaw-christmas"
  | "crossword-christmas"
  | "wordsearch-newyear"
  | "bingo-newyear"
  | "xmasquiz-newyear"
  | "wordsearch-valentine"
  | "crossword-valentine"
  | "klaverjassen-amsterdam"
  | "shogi-tsume"
  | "spotdiff-hard"
  | "colorbynumber-math";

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
      nl: "Klondike Patience 3 kaarten",
      sv: "Patiens med 3 kort",
      ja: "ソリティア 3枚めくり",
      ko: "클론다이크 솔리테어 3장 넘기기",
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
      nl: "klondike-patience-3-kaarten",
      sv: "patiens-3-kort",
      ja: "solitaire-3-mai",
      ko: "klondike-solitaire-turn-3",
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
      nl: "Klassieke Klondike, steeds drie kaarten tegelijk. Elke deal is te winnen.",
      sv: "Klassisk Klondike, tre kort i taget. Varje giv går att vinna.",
      ja: "定番のクロンダイクを3枚めくりで。どの配置も必ずクリアできます。",
      ko: "고전 클론다이크를 한 번에 세 장씩. 모든 판을 깰 수 있어요.",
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
        title: "Solitaire 3 cartes gratuit : jouer en ligne",
        description: "Jouez au solitaire 3 cartes gratuit en ligne (Klondike tirage par trois, ou triple solitaire). Chaque donne est gagnable, sans inscription.",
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
      nl: {
        title: "Klondike Patience 3 kaarten: gratis online",
        description: "Speel Klondike Patience met 3 kaarten gratis online. Elke deal is winbaar, met Ongedaan maken en Leer het me. Op telefoon of pc, zonder download.",
      },
      sv: {
        title: "Patiens 3 kort: spela gratis online",
        description: "Spela patiens (Klondike) med 3 kort gratis online. Varje giv går att vinna, med Ångra och en Lär mig-knapp. Mobil eller dator, ingen nedladdning.",
      },
      ja: {
        title: "ソリティア 3枚めくり｜無料オンライン",
        description: "ソリティア（クロンダイク）の3枚めくりを無料でオンラインプレイ。すべての配置がクリア可能と確認済みで、元に戻す機能と「教えて」ボタン付き。スマホでもパソコンでも、ダウンロード不要。",
      },
      ko: {
        title: "클론다이크 솔리테어 3장 넘기기: 무료 온라인",
        description: "클론다이크 솔리테어 3장 넘기기를 무료로. 모든 판은 깰 수 있는지 확인했고 되돌리기와 알려 줘 버튼도 있어요. 폰이나 컴퓨터로, 설치 없이.",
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
      nl: "Spider Solitaire 4 kleuren",
      sv: "Harpan 4 färger",
      ja: "スパイダーソリティア 4スート",
      ko: "스파이더 카드놀이 4무늬",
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
      nl: "spider-solitaire-4-kleuren",
      sv: "harpan-4-farger",
      ja: "spider-solitaire-4-suit",
      ko: "spider-solitaire-4-suits",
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
      nl: "De moeilijkste Spider: alle vier de kleuren, twee decks, tien kolommen.",
      sv: "Den svåraste Harpan: alla fyra färger, två kortlekar, tio kolumner.",
      ja: "最高難度のスパイダー。4種類のマーク、トランプ2組、10列で挑戦します。",
      ko: "가장 어려운 스파이더: 네 무늬, 덱 두 개, 열 열 개.",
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
      nl: {
        title: "Spider Solitaire 4 kleuren: gratis online",
        description: "Speel Spider Solitaire met 4 kleuren gratis online: de expertversie met onbeperkt ongedaan maken en Leer het me voor een goede zet. Geen download.",
      },
      sv: {
        title: "Harpan 4 färger: spela gratis online",
        description: "Spela Harpan med 4 färger gratis online: expertversionen, med obegränsad Ångra och en Lär mig-knapp som visar ett bra drag. Ingen nedladdning.",
      },
      ja: {
        title: "スパイダーソリティア 4スート｜無料オンライン",
        description: "スパイダーソリティアの4スートを無料でオンラインプレイ。上級者向けのバージョンで、元に戻すは無制限、「教えて」ボタンで良い手を確認できます。ダウンロード不要。",
      },
      ko: {
        title: "스파이더 카드놀이 4무늬: 무료 온라인",
        description: "4무늬 스파이더 카드놀이를 무료로: 전문가 버전, 무제한 되돌리기와 좋은 수를 보여 주는 알려 줘 버튼. 설치 없이.",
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
      nl: "Spider Solitaire 1 kleur",
      sv: "Harpan 1 färg",
      ja: "スパイダーソリティア 1スート",
      ko: "스파이더 카드놀이 1무늬",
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
      nl: "spider-solitaire-1-kleur",
      sv: "harpan-1-farg",
      ja: "spider-solitaire-1-suit",
      ko: "spider-solitaire-1-suit",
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
      nl: "Ontspannen Spider met één kleur: de beste manier om te leren.",
      sv: "Avslappnad Harpan med en färg: det bästa sättet att lära sig.",
      ja: "マークは1種類だけのやさしいスパイダー。覚えるならこれがいちばんです。",
      ko: "한 무늬로 하는 느긋한 스파이더: 배우기에 가장 좋아요.",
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
      nl: {
        title: "Spider Solitaire 1 kleur: gratis online",
        description: "Speel Spider Solitaire met 1 kleur gratis online: de relaxte versie, ideaal om te leren. Onbeperkt ongedaan maken en hints van Hops. Geen download.",
      },
      sv: {
        title: "Harpan 1 färg: spela gratis online",
        description: "Spela Harpan med 1 färg gratis online: den lugna versionen, perfekt för att lära sig. Obegränsad Ångra och tips från Hops. Ingen nedladdning.",
      },
      ja: {
        title: "スパイダーソリティア 1スート｜無料オンライン",
        description: "スパイダーソリティアの1スートを無料でオンラインプレイ。のんびり遊べて、ルールを覚えるのにぴったり。元に戻すは無制限で、Hopsのヒントもあります。ダウンロード不要。",
      },
      ko: {
        title: "스파이더 카드놀이 1무늬: 무료 온라인",
        description: "1무늬 스파이더 카드놀이를 무료로: 배우기 딱 좋은 느긋한 버전. 무제한 되돌리기와 홉스의 힌트. 설치 없이.",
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
      nl: "Moeilijke woordzoeker",
      sv: "Svår ordletare",
      ja: "ことば探し むずかしい",
      ko: "어려운 단어 찾기",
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
      nl: "moeilijke-woordzoeker",
      sv: "svar-ordletare",
      ja: "kotoba-sagashi-muzukashii",
      ko: "hard-word-search",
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
      nl: "Grote rasters, woorden in alle 8 richtingen en valse woorden die je op het verkeerde been zetten.",
      sv: "Stora rutnät, ord i alla 8 riktningar och villospår som försöker lura dig.",
      ja: "大きな盤面、8方向すべてに隠れたことば、まぎらわしいダミー文字つき。",
      ko: "큰 판, 여덟 방향의 단어, 헷갈리게 하는 가짜 글자.",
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
      nl: {
        title: "Moeilijke woordzoekers: gratis online spelen",
        description: "Moeilijke woordzoekers gratis online: rasters van 12×12 en 14×14, woorden achterstevoren en diagonaal, plus nepletters. Op telefoon of pc, geen download.",
      },
      sv: {
        title: "Svåra ordletare: spela gratis online",
        description: "Svåra ordletare gratis online: rutnät på 12×12 och 14×14, ord baklänges och diagonalt samt lurbokstäver. Spela på mobil eller dator, utan nedladdning.",
      },
      ja: {
        title: "むずかしいことば探し｜無料オンラインパズル",
        description: "むずかしいことば探しを無料でオンラインプレイ。12×12と14×14の盤面に、逆向きや斜めのことば、ダミー文字も入っています。スマホでもパソコンでも、ダウンロード不要。",
      },
      ko: {
        title: "어려운 단어 찾기 퍼즐: 무료 온라인",
        description: "어려운 단어 찾기를 무료로: 12×12와 14×14 판, 거꾸로와 대각선 단어, 가짜 글자까지. 폰이나 컴퓨터로, 설치 없이.",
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
      nl: "Woordzoeker voor kinderen",
      sv: "Ordletare för barn",
      ja: "こども向けことば探し",
      ko: "어린이 단어 찾기",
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
      nl: "woordzoeker-voor-kinderen",
      sv: "ordletare-for-barn",
      ja: "kotoba-sagashi-kodomo",
      ko: "word-search-for-kids",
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
      nl: "Grote letters, korte woorden en bij elk woord een plaatje.",
      sv: "Stora bokstäver, korta ord och en bild till varje ord.",
      ja: "大きな文字、短いことば、ことばごとにイラストつき。",
      ko: "큰 글자, 짧은 단어, 단어마다 그림.",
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
      nl: {
        title: "Woordzoeker voor kinderen: gratis online",
        description: "Gratis woordzoeker voor kinderen: grote letters, korte woorden met een plaatje en thema's als dieren, kleuren en speelgoed. Fijn op telefoon of tablet.",
      },
      sv: {
        title: "Ordletare för barn: gratis pussel online",
        description: "Gratis ordletare för barn: stora bokstäver, korta ord med en bild var och teman som djur, färger och leksaker. Lätt att spela på mobil eller surfplatta.",
      },
      ja: {
        title: "こども向けことば探し｜無料オンラインパズル",
        description: "無料のこども向けことば探し。大きな文字、短いことば、ことばごとのイラストつき。どうぶつ、いろ、おもちゃなどのテーマで、スマホやタブレットでも遊びやすいです。",
      },
      ko: {
        title: "어린이 단어 찾기: 무료 온라인 퍼즐",
        description: "어린이용 무료 단어 찾기: 큰 글자, 그림이 있는 짧은 단어, 동물·색깔·장난감 같은 주제. 폰이나 태블릿으로 쉽게.",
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
      nl: "Topografie quiz Europa",
      sv: "Länder i Europa quiz",
      ja: "ヨーロッパ地図クイズ",
      ko: "유럽 지도 퀴즈",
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
      nl: "topografie-europa",
      sv: "lander-i-europa-quiz",
      ja: "europe-chizu-quiz",
      ko: "europe-map-quiz",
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
      nl: "Tik de landen van Europa aan op de kaart, van Rusland tot Vaticaanstad, level voor level.",
      sv: "Tryck på Europas länder på kartan, från Ryssland till Vatikanstaten, nivå för nivå.",
      ja: "地図上でヨーロッパの国をタップ。ロシアからバチカン市国まで、レベルごとに挑戦します。",
      ko: "러시아부터 바티칸까지 유럽 나라를 지도에서 레벨별로 눌러요.",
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
      nl: {
        title: "Topografie Europa: quiz landen van Europa",
        description: "Zoek alle 46 landen van Europa op de kaart, van Rusland tot piepklein Vaticaanstad. Tik, zoom, haal levels van 10 of typ de namen op Moeilijk. Gratis.",
      },
      sv: {
        title: "Länder i Europa quiz: hitta alla på kartan",
        description: "Hitta alla 46 länder i Europa på kartan, från Ryssland till Vatikanstaten. Tryck, zooma och klara nivåer om 10, eller skriv namnen på Svår. Gratis.",
      },
      ja: {
        title: "ヨーロッパ地図クイズ｜ヨーロッパの国当てゲーム",
        description: "地図でヨーロッパ46か国を探そう。大きなロシアから小さなバチカン市国まで。タップとズームで、10か国ずつのレベルをクリア。むずかしいは国名を入力。無料。",
      },
      ko: {
        title: "유럽 지도 퀴즈: 유럽 나라 맞추기",
        description: "커다란 러시아부터 작은 바티칸까지 유럽 46개국을 지도에서 찾아보세요. 누르고 확대하고 10개씩 레벨을 깨거나 어려움에서 이름을 입력해요. 무료.",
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
      nl: "Topografie quiz Afrika",
      sv: "Länder i Afrika quiz",
      ja: "アフリカ地図クイズ",
      ko: "아프리카 지도 퀴즈",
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
      nl: "topografie-afrika",
      sv: "lander-i-afrika-quiz",
      ja: "africa-chizu-quiz",
      ko: "africa-map-quiz",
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
      nl: "Tik alle 54 landen van Afrika aan op de kaart, level voor level.",
      sv: "Tryck på Afrikas alla 54 länder på kartan, nivå för nivå.",
      ja: "地図上でアフリカ54か国をすべてタップ。レベルごとに挑戦します。",
      ko: "아프리카 54개국을 지도에서 레벨별로 눌러요.",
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
      nl: {
        title: "Topografie Afrika: alle 54 landen van Afrika",
        description: "Zoek alle 54 landen van Afrika op de kaart, van Algerije tot de Seychellen. Tik, zoom, haal levels van 10 of typ de namen op Moeilijk. Gratis te spelen.",
      },
      sv: {
        title: "Länder i Afrika quiz: alla 54 länder",
        description: "Hitta alla 54 länder i Afrika på kartan, från Algeriet till Seychellerna. Tryck, zooma och klara nivåer om 10, eller skriv namnen på Svår. Gratis.",
      },
      ja: {
        title: "アフリカ地図クイズ｜アフリカ54か国を当てよう",
        description: "地図でアフリカ54か国を探そう。アルジェリアからセーシェルまで。タップとズームで、10か国ずつのレベルをクリア。むずかしいは国名を入力。無料で遊べます。",
      },
      ko: {
        title: "아프리카 지도 퀴즈: 아프리카 54개국",
        description: "알제리부터 세이셸까지 아프리카 54개국을 지도에서 찾아보세요. 누르고 확대하고 10개씩 레벨을 깨거나 어려움에서 이름을 맞혀요. 무료.",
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
      nl: "Topografie quiz Azië",
      sv: "Länder i Asien quiz",
      ja: "アジア地図クイズ",
      ko: "아시아 지도 퀴즈",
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
      nl: "topografie-azie",
      sv: "lander-i-asien-quiz",
      ja: "asia-chizu-quiz",
      ko: "asia-map-quiz",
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
      nl: "Tik de landen van Azië aan op de kaart, van Turkije tot Japan.",
      sv: "Tryck på Asiens länder på kartan, från Turkiet till Japan.",
      ja: "地図上でアジアの国をタップ。トルコから日本まで挑戦します。",
      ko: "튀르키예부터 일본까지 아시아 나라를 지도에서 눌러요.",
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
      nl: {
        title: "Topografie Azië: quiz landen van Azië",
        description: "Zoek de 48 landen van Azië op de kaart, van Turkije tot Japan en van Rusland tot Indonesië. Tik, zoom, haal levels van 10 of typ op Moeilijk.",
      },
      sv: {
        title: "Länder i Asien quiz: hitta alla på kartan",
        description: "Hitta Asiens 48 länder på kartan, från Turkiet till Japan och från Ryssland till Indonesien. Tryck, zooma, klara nivåer om 10 eller skriv på Svår.",
      },
      ja: {
        title: "アジア地図クイズ｜アジアの国当てゲーム",
        description: "地図でアジア48か国を探そう。トルコから日本まで、ロシアからインドネシアまで。タップとズームで、10か国ずつのレベルをクリア。むずかしいは国名を入力。",
      },
      ko: {
        title: "아시아 지도 퀴즈: 아시아 나라 맞추기",
        description: "튀르키예부터 일본까지, 러시아부터 인도네시아까지 아시아 48개국을 지도에서 찾아보세요. 누르고 확대하고 10개씩 레벨을 깨거나 어려움에서 입력해요.",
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
      nl: "Topografie quiz Midden-Oosten",
      sv: "Länder i Mellanöstern quiz",
      ja: "中東地図クイズ",
      ko: "중동 지도 퀴즈",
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
      nl: "topografie-midden-oosten",
      sv: "lander-i-mellanostern-quiz",
      ja: "chuto-chizu-quiz",
      ko: "middle-east-map-quiz",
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
      nl: "Tik de 16 landen van het Midden-Oosten aan op de kaart.",
      sv: "Tryck på Mellanösterns 16 länder på kartan.",
      ja: "地図上で中東の16か国をタップ。",
      ko: "중동 16개국을 지도에서 눌러요.",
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
      nl: {
        title: "Topografie Midden-Oosten: vind elk land",
        description: "Zoek de 16 landen van het Midden-Oosten op de kaart, van Egypte en Turkije tot Iran en Oman. Tik, zoom, haal levels of typ de namen op Moeilijk.",
      },
      sv: {
        title: "Länder i Mellanöstern quiz: hitta alla 16",
        description: "Hitta Mellanösterns 16 länder på kartan, från Egypten och Turkiet till Iran och Oman. Tryck, zooma, klara nivåer eller skriv namnen på Svår.",
      },
      ja: {
        title: "中東地図クイズ：全16か国の位置を当てよう",
        description: "地図上で中東の16か国を探そう。エジプトやトルコからイラン、オマーンまで。タップとズームでレベルクリア、むずかしいは国名を入力します。",
      },
      ko: {
        title: "중동 지도 퀴즈: 모든 나라 찾기",
        description: "이집트와 튀르키예부터 이란과 오만까지 중동 16개국을 지도에서 찾아보세요. 누르고 확대하고 레벨을 깨거나 어려움에서 이름을 입력해요.",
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
      nl: "Topografie quiz Noord-Amerika",
      sv: "Länder i Nordamerika quiz",
      ja: "北アメリカ地図クイズ",
      ko: "북아메리카 지도 퀴즈",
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
      nl: "topografie-noord-amerika",
      sv: "lander-i-nordamerika-quiz",
      ja: "kita-america-chizu-quiz",
      ko: "north-america-map-quiz",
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
      nl: "Tik de 23 landen van Noord-Amerika, Midden-Amerika en het Caribisch gebied aan.",
      sv: "Tryck på de 23 länderna i Nordamerika, Centralamerika och Karibien.",
      ja: "北アメリカ、中央アメリカ、カリブ海の23か国をタップしよう。",
      ko: "북아메리카, 중앙아메리카, 카리브해의 23개국을 눌러요.",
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
      nl: {
        title: "Topografie Noord-Amerika: alle 23 landen",
        description: "Zoek de 23 landen van Noord-Amerika op de kaart: Canada, de VS, Mexico, Midden-Amerika en de Caribische eilanden. Tik, zoom en haal levels.",
      },
      sv: {
        title: "Länder i Nordamerika quiz: alla 23 länder",
        description: "Hitta Nordamerikas 23 länder på kartan: Kanada, USA, Mexiko, Centralamerika och öarna i Karibien. Tryck, zooma och klara nivåer.",
      },
      ja: {
        title: "北アメリカ地図クイズ：全23か国をタップ",
        description: "カナダ、アメリカ、メキシコ、中央アメリカ、カリブ海の島々まで、北アメリカの23か国を地図で探そう。タップとズームでレベルクリア。",
      },
      ko: {
        title: "북아메리카 지도 퀴즈: 23개국 전부",
        description: "캐나다, 미국, 멕시코, 중앙아메리카, 카리브해 섬나라까지 북아메리카 23개국을 지도에서 찾아보세요. 누르고 확대하고 레벨을 깨요.",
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
      nl: "Topografie quiz Midden-Amerika en Caribisch gebied",
      sv: "Centralamerika och Karibien quiz",
      ja: "中央アメリカ・カリブ海地図クイズ",
      ko: "중앙아메리카·카리브해 지도 퀴즈",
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
      nl: "topografie-midden-amerika-caribisch-gebied",
      sv: "centralamerika-karibien-quiz",
      ja: "chuo-america-caribbean-chizu-quiz",
      ko: "central-america-caribbean-map-quiz",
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
      nl: "Tik de 7 landen van Midden-Amerika en de 13 eilandstaten van het Caribisch gebied aan.",
      sv: "Tryck på Centralamerikas 7 länder och de 13 önationerna i Karibien.",
      ja: "中央アメリカの7か国とカリブ海の13の島国をタップしよう。",
      ko: "중앙아메리카 7개국과 카리브해 섬나라 13개국을 눌러요.",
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
      nl: {
        title: "Topografie Midden-Amerika en Caribisch gebied",
        description: "Zoek de 7 landen van Midden-Amerika en de 13 eilandstaten van het Caribisch gebied op de kaart. Zoom in op de kleine eilanden en haal levels van 10.",
      },
      sv: {
        title: "Centralamerika och Karibien quiz: alla länder",
        description: "Hitta Centralamerikas 7 länder och Karibiens 13 önationer på kartan. Zooma in på de små öarna och klara nivåer om 10.",
      },
      ja: {
        title: "中央アメリカ・カリブ海地図クイズ",
        description: "中央アメリカの7か国とカリブ海の13の島国を地図で探そう。小さな島はズームして、10問ずつレベルクリア。",
      },
      ko: {
        title: "중앙아메리카·카리브해 지도 퀴즈",
        description: "중앙아메리카 7개국과 카리브해 섬나라 13개국을 지도에서 찾아보세요. 작은 섬은 확대하고 10개씩 레벨을 깨요.",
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
      nl: "Topografie quiz Zuid-Amerika",
      sv: "Länder i Sydamerika quiz",
      ja: "南アメリカ地図クイズ",
      ko: "남아메리카 지도 퀴즈",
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
      nl: "topografie-zuid-amerika",
      sv: "lander-i-sydamerika-quiz",
      ja: "minami-america-chizu-quiz",
      ko: "south-america-map-quiz",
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
      nl: "Tik de 12 landen van Zuid-Amerika aan op de kaart.",
      sv: "Tryck på Sydamerikas 12 länder på kartan.",
      ja: "南アメリカの12か国を地図でタップしよう。",
      ko: "남아메리카 12개국을 지도에서 눌러요.",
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
      nl: {
        title: "Topografie Zuid-Amerika: alle 12 landen",
        description: "Zoek de 12 landen van Zuid-Amerika op de kaart, van Colombia tot Argentinië. Tik ze aan en typ ze daarna op Moeilijk. Kort, gratis en goed om te oefenen.",
      },
      sv: {
        title: "Länder i Sydamerika quiz: alla 12 länder",
        description: "Hitta Sydamerikas 12 länder på kartan, från Colombia till Argentina. Tryck på dem och skriv sedan namnen på Svår. Kort, gratis och bra träning.",
      },
      ja: {
        title: "南アメリカ地図クイズ：全12か国を探そう",
        description: "コロンビアからアルゼンチンまで、南アメリカの12か国を地図で探そう。タップで答えて、むずかしいは国名を入力。短時間で遊べる無料の練習ゲームです。",
      },
      ko: {
        title: "남아메리카 지도 퀴즈: 12개국 전부",
        description: "콜롬비아부터 아르헨티나까지 남아메리카 12개국을 지도에서 찾아보세요. 누르고, 어려움에서 이름을 맞혀요. 짧고 무료라 연습하기 좋아요.",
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
      nl: "Topografie quiz Oceanië",
      sv: "Länder i Oceanien quiz",
      ja: "オセアニア地図クイズ",
      ko: "오세아니아 지도 퀴즈",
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
      nl: "topografie-oceanie",
      sv: "lander-i-oceanien-quiz",
      ja: "oceania-chizu-quiz",
      ko: "oceania-map-quiz",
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
      nl: "Tik Australië, Nieuw-Zeeland en de eilandstaten in de Stille Oceaan aan.",
      sv: "Tryck på Australien, Nya Zeeland och önationerna i Stilla havet.",
      ja: "オーストラリア、ニュージーランド、太平洋の島国をタップしよう。",
      ko: "호주, 뉴질랜드, 태평양 섬나라를 눌러요.",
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
      nl: {
        title: "Topografie Oceanië: Australië en de Stille Oceaan",
        description: "Zoek de landen van Oceanië op de kaart: Australië, Nieuw-Zeeland, Papoea-Nieuw-Guinea en de eilandstaten in de Stille Oceaan van Fiji tot Kiribati. Gratis.",
      },
      sv: {
        title: "Oceanien quiz: Australien och Stilla havet",
        description: "Hitta länderna i Oceanien på kartan: Australien, Nya Zeeland, Papua Nya Guinea och önationerna i Stilla havet från Fiji till Kiribati. Gratis.",
      },
      ja: {
        title: "オセアニア地図クイズ：豪州と太平洋の島国",
        description: "オーストラリア、ニュージーランド、パプアニューギニア、フィジーからキリバスまで、太平洋の島国を地図で探そう。無料で遊べます。",
      },
      ko: {
        title: "오세아니아 지도 퀴즈: 호주와 태평양",
        description: "호주, 뉴질랜드, 파푸아뉴기니, 피지부터 키리바시까지 태평양 섬나라를 지도에서 찾아보세요. 무료.",
      },
    },
  },
  {
    id: "mapquiz-us-states",
    parent: "mapquiz",
    name: {
      en: "50 States Quiz",
      es: "Estados de EE. UU.: juego de mapa",
      pt: "Quiz dos 50 Estados dos EUA",
      tr: "ABD Eyaletleri Oyunu",
      fr: "Quiz des 50 États américains",
      de: "US-Bundesstaaten-Quiz",
      it: "Quiz dei 50 stati USA",
      pl: "Stany USA quiz",
      nl: "50 staten quiz",
      sv: "Delstater i USA quiz",
      ja: "アメリカ50州クイズ",
      ko: "미국 50개 주 퀴즈",
    },
    slug: {
      en: "50-states-quiz",
      es: "estados-de-eeuu-juego",
      pt: "estados-dos-eua-quiz",
      tr: "abd-eyaletleri-oyunu",
      fr: "etats-americains-quiz",
      de: "us-bundesstaaten-quiz",
      it: "stati-usa-quiz",
      pl: "stany-usa-quiz",
      nl: "50-staten-quiz",
      sv: "delstater-i-usa-quiz",
      ja: "america-50-shu-quiz",
      ko: "50-states-quiz",
    },
    blurb: {
      en: "Tap all 50 US states on the map, level by level.",
      es: "Toca los 50 estados de Estados Unidos en el mapa, nivel a nivel.",
      pt: "Toque nos 50 estados dos EUA no mapa, fase por fase.",
      tr: "ABD'nin 50 eyaletini haritada seviye seviye bul.",
      fr: "Touchez les 50 États américains sur la carte, niveau par niveau.",
      de: "Tippe alle 50 US-Bundesstaaten auf der Karte an, Level für Level.",
      it: "Tocca tutti i 50 stati USA sulla cartina, livello dopo livello.",
      pl: "Wskaż na mapie wszystkie 50 stanów USA, poziom po poziomie.",
      nl: "Tik alle 50 staten van de VS aan op de kaart, level voor level.",
      sv: "Tryck på USA:s alla 50 delstater på kartan, nivå för nivå.",
      ja: "アメリカ50州を地図でタップ。レベルごとに挑戦しよう。",
      ko: "미국 50개 주를 지도에서 레벨별로 눌러요.",
    },
    seo: {
      en: {
        title: "50 States Quiz: Find Every US State on the Map",
        description: "Find all 50 US states on the map, from Alaska to Rhode Island. Tap them level by level, then type the names on Hard. Free, no sign-up.",
      },
      es: {
        title: "Estados de EE. UU. juego: los 50 en el mapa",
        description: "Encuentra los 50 estados de Estados Unidos en el mapa, de Alaska a Rhode Island. Tócalos nivel a nivel y escribe los nombres en Difícil. Gratis.",
      },
      pt: {
        title: "Quiz dos Estados dos EUA: todos os 50 no mapa",
        description: "Encontre os 50 estados dos EUA no mapa, do Alasca a Rhode Island. Toque neles fase por fase e digite os nomes no Difícil. Grátis, sem cadastro.",
      },
      tr: {
        title: "ABD Eyaletleri Oyunu: 50 Eyaleti Haritada Bul",
        description: "Alaska'dan Rhode Island'a, ABD'nin 50 eyaletini haritada bul. Seviye seviye dokun, Zor modda adlarını yaz. Ücretsiz, üyelik gerekmez.",
      },
      fr: {
        title: "Quiz des 50 États américains sur la carte",
        description: "Trouvez les 50 États des États-Unis sur la carte, de l'Alaska au Rhode Island. Touchez-les niveau par niveau, puis tapez leur nom en Difficile. Gratuit.",
      },
      de: {
        title: "US-Bundesstaaten-Quiz: alle 50 Staaten der USA",
        description: "Finde alle 50 Bundesstaaten der USA auf der Karte, von Alaska bis Rhode Island. Tippe sie Level für Level an oder tippe die Namen auf Schwer. Gratis.",
      },
      it: {
        title: "Quiz stati USA: trova tutti i 50 sulla cartina",
        description: "Trova tutti i 50 stati degli USA sulla cartina, dall’Alaska al Rhode Island. Toccali livello dopo livello, poi scrivi i nomi in Difficile. Gratis.",
      },
      pl: {
        title: "Stany USA quiz: wszystkie 50 stanów na mapie",
        description: "Znajdź na mapie wszystkie 50 stanów USA, od Alaski po Rhode Island. Wskazuj je poziom po poziomie, a w trybie Trudnym wpisuj nazwy. Za darmo.",
      },
      nl: {
        title: "50 staten quiz: vind elke staat van de VS",
        description: "Zoek alle 50 staten van de VS op de kaart, van Alaska tot Rhode Island. Tik ze level voor level aan en typ de namen op Moeilijk. Gratis, zonder account.",
      },
      sv: {
        title: "Delstater i USA quiz: alla 50 på kartan",
        description: "Hitta alla 50 delstater i USA på kartan, från Alaska till Rhode Island. Tryck dem nivå för nivå och skriv namnen på Svår. Gratis, ingen registrering.",
      },
      ja: {
        title: "アメリカ50州クイズ：地図で全州を探そう",
        description: "アラスカからロードアイランドまで、アメリカ50州を地図で探そう。レベルごとにタップ、むずかしいは州名を入力。無料・登録不要です。",
      },
      ko: {
        title: "미국 50개 주 퀴즈: 지도에서 모든 주 찾기",
        description: "알래스카부터 로드아일랜드까지 미국 50개 주를 지도에서 찾아보세요. 레벨별로 누르고 어려움에서 이름을 입력해요. 무료, 가입 없이.",
      },
    },
  },
  {
    id: "mapquiz-es-provinces",
    parent: "mapquiz",
    name: {
      en: "Spain Provinces Quiz",
      es: "Provincias de España: juego",
      pt: "Quiz das Províncias da Espanha",
      tr: "İspanya İlleri Oyunu",
      fr: "Quiz des provinces d'Espagne",
      de: "Spanien-Provinzen-Quiz",
      it: "Quiz delle province spagnole",
      pl: "Prowincje Hiszpanii quiz",
      nl: "Provincies van Spanje quiz",
      sv: "Spaniens provinser quiz",
      ja: "スペイン県クイズ",
      ko: "스페인 주 퀴즈",
    },
    slug: {
      en: "spain-provinces-quiz",
      es: "provincias-de-espana-juego",
      pt: "provincias-da-espanha-quiz",
      tr: "ispanya-illeri-oyunu",
      fr: "provinces-espagne-quiz",
      de: "spanien-provinzen-quiz",
      it: "province-spagnole-quiz",
      pl: "prowincje-hiszpanii-quiz",
      nl: "provincies-spanje-quiz",
      sv: "spaniens-provinser-quiz",
      ja: "spain-ken-quiz",
      ko: "spain-provinces-quiz",
    },
    blurb: {
      en: "Tap Spain's 50 provinces on the map, from A Coruña to Almería.",
      es: "Toca las 50 provincias de España en el mapa, de A Coruña a Almería.",
      pt: "Toque nas 50 províncias da Espanha no mapa, da Corunha a Almería.",
      tr: "İspanya'nın 50 ilini A Coruña'dan Almería'ya haritada bul.",
      fr: "Touchez les 50 provinces d'Espagne sur la carte, de La Corogne à Almería.",
      de: "Tippe die 50 Provinzen Spaniens auf der Karte an, von A Coruña bis Almería.",
      it: "Tocca le 50 province della Spagna sulla cartina, da La Coruña ad Almería.",
      pl: "Wskaż na mapie 50 prowincji Hiszpanii, od A Coruña po Almeríę.",
      nl: "Tik de 50 provincies van Spanje aan op de kaart, van A Coruña tot Almería.",
      sv: "Tryck på Spaniens 50 provinser på kartan, från A Coruña till Almería.",
      ja: "ア・コルーニャからアルメリアまで、スペインの50県を地図でタップしよう。",
      ko: "아코루냐부터 알메리아까지 스페인 50개 주를 지도에서 눌러요.",
    },
    seo: {
      en: {
        title: "Spain Provinces Quiz: All 50 on the Map",
        description: "Find all 50 provinces of Spain on the map, including the Balearic and Canary Islands. Tap them level by level, or type the names on Hard. Free.",
      },
      es: {
        title: "Provincias de España juego: las 50 en el mapa",
        description: "Juego de las provincias de España: encuentra las 50 en el mapa, con Baleares y Canarias. Tócalas nivel a nivel o escribe los nombres en Difícil. Gratis.",
      },
      pt: {
        title: "Províncias da Espanha: quiz com as 50 no mapa",
        description: "Encontre as 50 províncias da Espanha no mapa, incluindo as Ilhas Baleares e as Canárias. Toque nelas fase por fase ou digite os nomes no Difícil. Grátis.",
      },
      tr: {
        title: "İspanya İlleri Oyunu: 50 İli Haritada Bul",
        description: "Balear ve Kanarya Adaları dahil İspanya'nın 50 ilini haritada bul. Seviye seviye dokun ya da Zor modda adlarını yaz. Ücretsiz harita oyunu.",
      },
      fr: {
        title: "Quiz provinces d'Espagne : les 50 sur la carte",
        description: "Trouvez les 50 provinces d'Espagne sur la carte, Baléares et Canaries comprises. Touchez-les niveau par niveau, ou tapez leur nom en Difficile. Gratuit.",
      },
      de: {
        title: "Spanien-Provinzen-Quiz: alle 50 auf der Karte",
        description: "Finde alle 50 Provinzen Spaniens auf der Karte, auch die Balearen und Kanaren. Tippe sie Level für Level an oder tippe die Namen auf Schwer. Gratis.",
      },
      it: {
        title: "Quiz province spagnole: tutte e 50 sulla cartina",
        description: "Trova tutte le 50 province della Spagna sulla cartina, Isole Baleari e Canarie comprese. Toccale livello dopo livello o scrivi i nomi in Difficile. Gratis.",
      },
      pl: {
        title: "Prowincje Hiszpanii quiz: wszystkie 50 na mapie",
        description: "Znajdź na mapie wszystkie 50 prowincji Hiszpanii, z Balearami i Wyspami Kanaryjskimi. Wskazuj je poziom po poziomie albo wpisuj nazwy. Za darmo.",
      },
      nl: {
        title: "Provincies van Spanje quiz: alle 50 op de kaart",
        description: "Zoek alle 50 provincies van Spanje op de kaart, inclusief de Balearen en de Canarische Eilanden. Tik ze aan of typ de namen op Moeilijk. Gratis.",
      },
      sv: {
        title: "Spaniens provinser quiz: alla 50 på kartan",
        description: "Hitta alla 50 provinser i Spanien på kartan, inklusive Balearerna och Kanarieöarna. Tryck dem nivå för nivå eller skriv namnen på Svår. Gratis.",
      },
      ja: {
        title: "スペイン県クイズ：地図で全50県を探そう",
        description: "バレアレス諸島とカナリア諸島を含む、スペインの50県を地図で探そう。レベルごとにタップ、むずかしいは県名を入力。無料で遊べます。",
      },
      ko: {
        title: "스페인 주 퀴즈: 지도에서 50개 전부",
        description: "발레아레스와 카나리아 제도를 포함해 스페인 50개 주를 지도에서 찾아보세요. 레벨별로 누르거나 어려움에서 이름을 입력해요. 무료.",
      },
    },
  },
  {
    id: "mapquiz-tr-provinces",
    parent: "mapquiz",
    name: {
      en: "Türkiye Provinces Quiz",
      es: "Provincias de Turquía: juego",
      pt: "Quiz das Províncias da Turquia",
      tr: "Türkiye Haritası Oyunu",
      fr: "Quiz des provinces de Turquie",
      de: "Türkei-Provinzen-Quiz",
      it: "Quiz delle province turche",
      pl: "Prowincje Turcji quiz",
      nl: "Provincies van Turkije quiz",
      sv: "Turkiets provinser quiz",
      ja: "トルコ県クイズ",
      ko: "튀르키예 주 퀴즈",
    },
    slug: {
      en: "turkiye-provinces-quiz",
      es: "provincias-de-turquia-juego",
      pt: "provincias-da-turquia-quiz",
      tr: "turkiye-haritasi-oyunu",
      fr: "provinces-turquie-quiz",
      de: "tuerkei-provinzen-quiz",
      it: "province-turche-quiz",
      pl: "prowincje-turcji-quiz",
      nl: "provincies-turkije-quiz",
      sv: "turkiets-provinser-quiz",
      ja: "turkey-ken-quiz",
      ko: "turkiye-provinces-quiz",
    },
    blurb: {
      en: "Tap Türkiye's 81 provinces on the map, level by level.",
      es: "Toca las 81 provincias de Turquía en el mapa, nivel a nivel.",
      pt: "Toque nas 81 províncias da Turquia no mapa, fase por fase.",
      tr: "Türkiye'nin 81 ilini haritada seviye seviye bul.",
      fr: "Touchez les 81 provinces de Turquie sur la carte, niveau par niveau.",
      de: "Tippe die 81 Provinzen der Türkei auf der Karte an, Level für Level.",
      it: "Tocca le 81 province della Turchia sulla cartina, livello dopo livello.",
      pl: "Wskaż na mapie 81 prowincji Turcji, poziom po poziomie.",
      nl: "Tik de 81 provincies van Turkije aan op de kaart, level voor level.",
      sv: "Tryck på Turkiets 81 provinser på kartan, nivå för nivå.",
      ja: "トルコの81県を地図でタップ。レベルごとに挑戦しよう。",
      ko: "튀르키예 81개 주를 지도에서 레벨별로 눌러요.",
    },
    seo: {
      en: {
        title: "Türkiye Provinces Quiz: All 81 on the Map",
        description: "Find all 81 provinces of Türkiye on the map, from Edirne to Hakkari. Tap them level by level, or type the names on Hard. A free map game.",
      },
      es: {
        title: "Provincias de Turquía juego: las 81 en el mapa",
        description: "Encuentra las 81 provincias de Turquía en el mapa, de Edirne a Hakkâri. Tócalas nivel a nivel o escribe los nombres en Difícil. Un juego de mapas gratis.",
      },
      pt: {
        title: "Províncias da Turquia: quiz com as 81 no mapa",
        description: "Encontre as 81 províncias da Turquia no mapa, de Edirne a Hakkâri. Toque nelas fase por fase ou digite os nomes no Difícil. Um jogo de mapa grátis.",
      },
      tr: {
        title: "Türkiye Haritası Oyunu: 81 İli Haritada Bul",
        description: "Ücretsiz Türkiye haritası oyunu: Edirne'den Hakkâri'ye 81 ili bul. Seviye seviye dokun, Zor modda il adlarını yaz. Üyelik gerektirmeyen harita oyunu.",
      },
      fr: {
        title: "Quiz provinces de Turquie : les 81 sur la carte",
        description: "Trouvez les 81 provinces de Turquie sur la carte, d'Edirne à Hakkari. Touchez-les niveau par niveau, ou tapez leur nom en Difficile. Jeu gratuit.",
      },
      de: {
        title: "Türkei-Provinzen-Quiz: alle 81 auf der Karte",
        description: "Finde alle 81 Provinzen der Türkei auf der Karte, von Edirne bis Hakkâri. Tippe sie Level für Level an oder tippe die Namen auf Schwer. Gratis.",
      },
      it: {
        title: "Quiz province turche: tutte e 81 sulla cartina",
        description: "Trova tutte le 81 province della Turchia sulla cartina, da Edirne a Hakkâri. Toccale livello dopo livello o scrivi i nomi in Difficile. Gioco gratis.",
      },
      pl: {
        title: "Prowincje Turcji quiz: wszystkie 81 na mapie",
        description: "Znajdź na mapie wszystkie 81 prowincji Turcji, od Edirne po Hakkari. Wskazuj je poziom po poziomie albo wpisuj nazwy w trybie Trudnym. Za darmo.",
      },
      nl: {
        title: "Provincies van Turkije quiz: alle 81 op de kaart",
        description: "Zoek alle 81 provincies van Turkije op de kaart, van Edirne tot Hakkari. Tik ze level voor level aan of typ de namen op Moeilijk. Gratis topografiespel.",
      },
      sv: {
        title: "Turkiets provinser quiz: alla 81 på kartan",
        description: "Hitta alla 81 provinser i Turkiet på kartan, från Edirne till Hakkari. Tryck dem nivå för nivå eller skriv namnen på Svår. Ett gratis kartspel.",
      },
      ja: {
        title: "トルコ県クイズ：地図で全81県を探そう",
        description: "エディルネからハッカリまで、トルコの81県を地図で探そう。レベルごとにタップ、むずかしいは県名を入力。無料の地図ゲームです。",
      },
      ko: {
        title: "튀르키예 주 퀴즈: 지도에서 81개 전부",
        description: "에디르네부터 하카리까지 튀르키예 81개 주를 지도에서 찾아보세요. 레벨별로 누르거나 어려움에서 이름을 입력해요. 무료 지도 게임.",
      },
    },
  },
  {
    id: "mapquiz-br-states",
    parent: "mapquiz",
    name: {
      en: "Brazil States Quiz",
      es: "Estados de Brasil: juego",
      pt: "Estados do Brasil: Jogo do Mapa",
      tr: "Brezilya Eyaletleri Oyunu",
      fr: "Quiz des États du Brésil",
      de: "Brasilien-Bundesstaaten-Quiz",
      it: "Quiz degli stati del Brasile",
      pl: "Stany Brazylii quiz",
      nl: "Staten van Brazilië quiz",
      sv: "Brasiliens delstater quiz",
      ja: "ブラジル州クイズ",
      ko: "브라질 주 퀴즈",
    },
    slug: {
      en: "brazil-states-quiz",
      es: "estados-de-brasil-juego",
      pt: "estados-do-brasil-jogo",
      tr: "brezilya-eyaletleri-oyunu",
      fr: "etats-du-bresil-quiz",
      de: "brasilien-bundesstaaten-quiz",
      it: "stati-del-brasile-quiz",
      pl: "stany-brazylii-quiz",
      nl: "staten-brazilie-quiz",
      sv: "brasiliens-delstater-quiz",
      ja: "brazil-shu-quiz",
      ko: "brazil-states-quiz",
    },
    blurb: {
      en: "Tap Brazil's 26 states and the Federal District on the map.",
      es: "Toca los 26 estados de Brasil y el Distrito Federal en el mapa.",
      pt: "Toque nos 26 estados do Brasil e no Distrito Federal no mapa.",
      tr: "Brezilya'nın 26 eyaletini ve Federal Bölge'yi haritada bul.",
      fr: "Touchez les 26 États du Brésil et le District fédéral sur la carte.",
      de: "Tippe die 26 Bundesstaaten Brasiliens und den Bundesdistrikt auf der Karte an.",
      it: "Tocca i 26 stati del Brasile e il Distretto Federale sulla cartina.",
      pl: "Wskaż na mapie 26 stanów Brazylii i Dystrykt Federalny.",
      nl: "Tik de 26 staten van Brazilië en het Federale District aan op de kaart.",
      sv: "Tryck på Brasiliens 26 delstater och Federala distriktet på kartan.",
      ja: "ブラジルの26州と連邦区を地図でタップしよう。",
      ko: "브라질 26개 주와 연방구를 지도에서 눌러요.",
    },
    seo: {
      en: {
        title: "Brazil States Quiz: All 27 on the Map",
        description: "Find Brazil's 26 states and the Federal District on the map, from Amazonas to Rio Grande do Sul. Tap them, or type the names on Hard. Free.",
      },
      es: {
        title: "Estados de Brasil juego: los 27 en el mapa",
        description: "Encuentra los 26 estados de Brasil y el Distrito Federal en el mapa, de Amazonas a Río Grande del Sur. Tócalos o escribe los nombres en Difícil. Gratis.",
      },
      pt: {
        title: "Estados do Brasil Jogo: os 27 no mapa, grátis",
        description: "Estados do Brasil jogo grátis: encontre os 26 estados e o Distrito Federal no mapa, do Amazonas ao Rio Grande do Sul. Toque ou digite os nomes no Difícil.",
      },
      tr: {
        title: "Brezilya Eyaletleri Oyunu: 27'sini Haritada Bul",
        description: "Amazonas'tan Rio Grande do Sul'a, Brezilya'nın 26 eyaletini ve Federal Bölge'yi haritada bul. Dokun ya da Zor modda adlarını yaz. Ücretsiz.",
      },
      fr: {
        title: "Quiz des États du Brésil : les 27 sur la carte",
        description: "Trouvez les 26 États du Brésil et le District fédéral sur la carte, de l'Amazonas au Rio Grande do Sul. Touchez-les ou tapez leur nom en Difficile.",
      },
      de: {
        title: "Brasilien-Bundesstaaten-Quiz: alle 27",
        description: "Finde die 26 Bundesstaaten Brasiliens und den Bundesdistrikt auf der Karte, von Amazonas bis Rio Grande do Sul. Tippe sie an oder tippe die Namen. Gratis.",
      },
      it: {
        title: "Quiz stati del Brasile: tutti e 27 sulla cartina",
        description: "Trova i 26 stati del Brasile e il Distretto Federale sulla cartina, dall’Amazonas al Rio Grande do Sul. Toccali o scrivi i nomi in Difficile. Gratis.",
      },
      pl: {
        title: "Stany Brazylii quiz: wszystkie 27 na mapie",
        description: "Znajdź na mapie 26 stanów Brazylii i Dystrykt Federalny, od Amazonas po Rio Grande do Sul. Wskazuj je albo wpisuj nazwy w trybie Trudnym. Za darmo.",
      },
      nl: {
        title: "Staten van Brazilië quiz: alle 27 op de kaart",
        description: "Zoek de 26 staten van Brazilië en het Federale District op de kaart, van Amazonas tot Rio Grande do Sul. Tik ze aan of typ de namen op Moeilijk. Gratis.",
      },
      sv: {
        title: "Brasiliens delstater quiz: alla 27 på kartan",
        description: "Hitta Brasiliens 26 delstater och Federala distriktet på kartan, från Amazonas till Rio Grande do Sul. Tryck dem eller skriv namnen på Svår. Gratis.",
      },
      ja: {
        title: "ブラジル州クイズ：地図で全27州を探そう",
        description: "アマゾナスからリオグランデ・ド・スルまで、ブラジルの26州と連邦区を地図で探そう。タップで答え、むずかしいは名前を入力。無料です。",
      },
      ko: {
        title: "브라질 주 퀴즈: 지도에서 27개 전부",
        description: "아마조나스부터 히우그란지두술까지 브라질 26개 주와 연방구를 지도에서 찾아보세요. 누르거나 어려움에서 이름을 입력해요. 무료.",
      },
    },
  },
  {
    id: "mapquiz-fr-departments",
    parent: "mapquiz",
    name: {
      en: "France Departments Quiz",
      es: "Departamentos de Francia: juego",
      pt: "Quiz dos Departamentos da França",
      tr: "Fransa Departmanları Oyunu",
      fr: "Quiz des départements de France",
      de: "Frankreich-Départements-Quiz",
      it: "Quiz dei dipartimenti francesi",
      pl: "Departamenty Francji quiz",
      nl: "Departementen van Frankrijk quiz",
      sv: "Frankrikes departement quiz",
      ja: "フランス県クイズ",
      ko: "프랑스 데파르트망 퀴즈",
    },
    slug: {
      en: "france-departments-quiz",
      es: "departamentos-de-francia-juego",
      pt: "departamentos-da-franca-quiz",
      tr: "fransa-departmanlari-oyunu",
      fr: "departements-de-france-quiz",
      de: "frankreich-departements-quiz",
      it: "dipartimenti-francesi-quiz",
      pl: "departamenty-francji-quiz",
      nl: "departementen-frankrijk-quiz",
      sv: "frankrikes-departement-quiz",
      ja: "france-ken-quiz",
      ko: "france-departments-quiz",
    },
    blurb: {
      en: "Tap the 96 departments of mainland France and Corsica.",
      es: "Toca los 96 departamentos de la Francia continental y Córcega.",
      pt: "Toque nos 96 departamentos da França continental e da Córsega.",
      tr: "Anakara Fransa ve Korsika'nın 96 departmanını haritada bul.",
      fr: "Touchez les 96 départements de France métropolitaine et de Corse.",
      de: "Tippe die 96 Départements des französischen Festlands und Korsikas an.",
      it: "Tocca i 96 dipartimenti della Francia metropolitana e della Corsica.",
      pl: "Wskaż 96 departamentów Francji kontynentalnej i Korsyki.",
      nl: "Tik de 96 departementen van het Franse vasteland en Corsica aan.",
      sv: "Tryck på de 96 departementen i Frankrike och på Korsika.",
      ja: "フランス本土とコルシカ島の96県をタップしよう。",
      ko: "프랑스 본토와 코르시카의 96개 데파르트망을 눌러요.",
    },
    seo: {
      en: {
        title: "France Departments Quiz: All 96 on the Map",
        description: "Find the 96 departments of mainland France and Corsica on the map. Tap them level by level, or type the names on Hard. A free map game.",
      },
      es: {
        title: "Departamentos de Francia juego: los 96",
        description: "Encuentra los 96 departamentos de la Francia continental y Córcega en el mapa. Tócalos nivel a nivel o escribe los nombres en Difícil. Gratis.",
      },
      pt: {
        title: "Departamentos da França: quiz com os 96 no mapa",
        description: "Encontre os 96 departamentos da França continental e da Córsega no mapa. Toque neles fase por fase ou digite os nomes no Difícil. Um jogo de mapa grátis.",
      },
      tr: {
        title: "Fransa Departmanları Oyunu: 96'sını Haritada Bul",
        description: "Anakara Fransa ve Korsika'nın 96 departmanını haritada bul. Seviye seviye dokun ya da Zor modda adlarını yaz. Ücretsiz bir harita oyunu.",
      },
      fr: {
        title: "Départements de France quiz : les 96 sur la carte",
        description: "Départements de France quiz gratuit : placez les 96 départements de métropole et de Corse sur la carte, niveau par niveau, ou tapez leur nom en Difficile.",
      },
      de: {
        title: "Frankreich-Départements-Quiz: alle 96",
        description: "Finde die 96 Départements des französischen Festlands und Korsikas auf der Karte. Tippe sie Level für Level an oder tippe die Namen auf Schwer. Gratis.",
      },
      it: {
        title: "Quiz dipartimenti francesi: tutti e 96",
        description: "Trova sulla cartina i 96 dipartimenti della Francia metropolitana e della Corsica. Toccali livello dopo livello o scrivi i nomi in Difficile. Gioco gratis.",
      },
      pl: {
        title: "Departamenty Francji quiz: wszystkie 96 na mapie",
        description: "Znajdź na mapie 96 departamentów Francji kontynentalnej i Korsyki. Wskazuj je poziom po poziomie albo wpisuj nazwy w trybie Trudnym. Za darmo.",
      },
      nl: {
        title: "Departementen Frankrijk: alle 96 op de kaart",
        description: "Zoek de 96 departementen van het Franse vasteland en Corsica op de kaart. Tik ze aan of typ de namen op Moeilijk. Een gratis topografiespel.",
      },
      sv: {
        title: "Frankrikes departement quiz: alla 96 på kartan",
        description: "Hitta de 96 departementen i Frankrike och på Korsika på kartan. Tryck dem nivå för nivå eller skriv namnen på Svår. Ett gratis kartspel.",
      },
      ja: {
        title: "フランス県クイズ：地図で全96県を探そう",
        description: "フランス本土とコルシカ島の96県を地図で探そう。レベルごとにタップ、むずかしいは県名を入力。無料の地図ゲームです。",
      },
      ko: {
        title: "프랑스 데파르트망 퀴즈: 지도에서 96개 전부",
        description: "프랑스 본토와 코르시카의 96개 데파르트망을 지도에서 찾아보세요. 레벨별로 누르거나 어려움에서 이름을 입력해요. 무료 지도 게임.",
      },
    },
  },
  {
    id: "mapquiz-de-states",
    parent: "mapquiz",
    name: {
      en: "Germany States Quiz",
      es: "Estados de Alemania: juego",
      pt: "Quiz dos Estados da Alemanha",
      tr: "Almanya Eyaletleri Oyunu",
      fr: "Quiz des Länder allemands",
      de: "Bundesländer-Quiz",
      it: "Quiz dei Länder tedeschi",
      pl: "Kraje związkowe Niemiec quiz",
      nl: "Deelstaten van Duitsland quiz",
      sv: "Tysklands förbundsländer quiz",
      ja: "ドイツ州クイズ",
      ko: "독일 주 퀴즈",
    },
    slug: {
      en: "germany-states-quiz",
      es: "estados-de-alemania-juego",
      pt: "estados-da-alemanha-quiz",
      tr: "almanya-eyaletleri-oyunu",
      fr: "lander-allemands-quiz",
      de: "bundeslaender-quiz",
      it: "lander-tedeschi-quiz",
      pl: "kraje-zwiazkowe-niemiec-quiz",
      nl: "deelstaten-duitsland-quiz",
      sv: "tysklands-forbundslander-quiz",
      ja: "germany-shu-quiz",
      ko: "germany-states-quiz",
    },
    blurb: {
      en: "Tap Germany's 16 states on the map.",
      es: "Toca los 16 estados federados de Alemania en el mapa.",
      pt: "Toque nos 16 estados da Alemanha no mapa.",
      tr: "Almanya'nın 16 eyaletini haritada bul.",
      fr: "Touchez les 16 Länder d'Allemagne sur la carte.",
      de: "Tippe die 16 Bundesländer Deutschlands auf der Karte an.",
      it: "Tocca i 16 Länder della Germania sulla cartina.",
      pl: "Wskaż na mapie 16 krajów związkowych Niemiec.",
      nl: "Tik de 16 deelstaten van Duitsland aan op de kaart.",
      sv: "Tryck på Tysklands 16 förbundsländer på kartan.",
      ja: "ドイツの16州を地図でタップしよう。",
      ko: "독일 16개 주를 지도에서 눌러요.",
    },
    seo: {
      en: {
        title: "Germany States Quiz: All 16 on the Map",
        description: "Find Germany's 16 states on the map, from Schleswig-Holstein to Bavaria, with the city-states Berlin, Hamburg and Bremen. Tap them or type them.",
      },
      es: {
        title: "Estados de Alemania juego: los 16 en el mapa",
        description: "Encuentra los 16 estados de Alemania en el mapa, de Schleswig-Holstein a Baviera, con las ciudades-estado Berlín, Hamburgo y Bremen. Tócalos o escríbelos.",
      },
      pt: {
        title: "Estados da Alemanha: quiz com os 16 no mapa",
        description: "Encontre os 16 estados da Alemanha no mapa, de Schleswig-Holstein à Baviera, com as cidades-estado Berlim, Hamburgo e Bremen. Toque ou digite os nomes.",
      },
      tr: {
        title: "Almanya Eyaletleri Oyunu: 16'sını Haritada Bul",
        description: "Schleswig-Holstein'dan Bavyera'ya, şehir eyaletleri Berlin, Hamburg ve Bremen dahil Almanya'nın 16 eyaletini haritada bul. Dokun ya da yaz.",
      },
      fr: {
        title: "Quiz des Länder allemands : les 16 sur la carte",
        description: "Trouvez les 16 Länder allemands sur la carte, du Schleswig-Holstein à la Bavière, villes-États comprises. Touchez-les ou tapez leur nom en Difficile.",
      },
      de: {
        title: "Bundesländer-Quiz: alle 16 Länder auf der Karte",
        description: "Das Bundesländer-Quiz: Finde alle 16 Bundesländer Deutschlands auf der Karte, von Schleswig-Holstein bis Bayern. Antippen oder Namen eintippen. Gratis.",
      },
      it: {
        title: "Quiz Länder tedeschi: tutti e 16 sulla cartina",
        description: "Trova i 16 Länder della Germania sulla cartina, dallo Schleswig-Holstein alla Baviera, con le città-stato Berlino, Amburgo e Brema. Toccali o scrivili.",
      },
      pl: {
        title: "Kraje związkowe Niemiec quiz: wszystkie 16",
        description: "Znajdź na mapie 16 krajów związkowych Niemiec, od Szlezwika-Holsztyna po Bawarię, z miastami-krajami Berlinem, Hamburgiem i Bremą. Wskazuj albo wpisuj.",
      },
      nl: {
        title: "Deelstaten Duitsland quiz: alle 16 op de kaart",
        description: "Zoek de 16 deelstaten van Duitsland op de kaart, van Sleeswijk-Holstein tot Beieren, met de stadstaten Berlijn, Hamburg en Bremen. Tik ze aan of typ ze.",
      },
      sv: {
        title: "Tysklands förbundsländer quiz: alla 16 på kartan",
        description: "Hitta Tysklands 16 förbundsländer på kartan, från Schleswig-Holstein till Bayern, med stadsstaterna Berlin, Hamburg och Bremen. Tryck eller skriv.",
      },
      ja: {
        title: "ドイツ州クイズ：地図で全16州を探そう",
        description: "シュレースヴィヒ＝ホルシュタインからバイエルンまで、ベルリン、ハンブルク、ブレーメンの都市州を含むドイツ16州を地図で探そう。入力にも挑戦！",
      },
      ko: {
        title: "독일 주 퀴즈: 지도에서 16개 전부",
        description: "슐레스비히홀슈타인부터 바이에른까지, 도시 주 베를린·함부르크·브레멘을 포함해 독일 16개 주를 지도에서 찾아보세요.",
      },
    },
  },
  {
    id: "mapquiz-it-regions",
    parent: "mapquiz",
    name: {
      en: "Italy Regions Quiz",
      es: "Regiones de Italia: juego",
      pt: "Quiz das Regiões da Itália",
      tr: "İtalya Bölgeleri Oyunu",
      fr: "Quiz des régions d'Italie",
      de: "Italien-Regionen-Quiz",
      it: "Quiz regioni italiane",
      pl: "Regiony Włoch quiz",
      nl: "Regio's van Italië quiz",
      sv: "Italiens regioner quiz",
      ja: "イタリア州クイズ",
      ko: "이탈리아 주 퀴즈",
    },
    slug: {
      en: "italy-regions-quiz",
      es: "regiones-de-italia-juego",
      pt: "regioes-da-italia-quiz",
      tr: "italya-bolgeleri-oyunu",
      fr: "regions-italie-quiz",
      de: "italien-regionen-quiz",
      it: "quiz-regioni-italiane",
      pl: "regiony-wloch-quiz",
      nl: "regios-italie-quiz",
      sv: "italiens-regioner-quiz",
      ja: "italy-shu-quiz",
      ko: "italy-regions-quiz",
    },
    blurb: {
      en: "Tap Italy's 20 regions on the map.",
      es: "Toca las 20 regiones de Italia en el mapa.",
      pt: "Toque nas 20 regiões da Itália no mapa.",
      tr: "İtalya'nın 20 bölgesini haritada bul.",
      fr: "Touchez les 20 régions d'Italie sur la carte.",
      de: "Tippe die 20 Regionen Italiens auf der Karte an.",
      it: "Tocca le 20 regioni italiane sulla cartina.",
      pl: "Wskaż na mapie 20 regionów Włoch.",
      nl: "Tik de 20 regio's van Italië aan op de kaart.",
      sv: "Tryck på Italiens 20 regioner på kartan.",
      ja: "イタリアの20州を地図でタップしよう。",
      ko: "이탈리아 20개 주를 지도에서 눌러요.",
    },
    seo: {
      en: {
        title: "Italy Regions Quiz: All 20 on the Map",
        description: "Find Italy's 20 regions on the map, from Valle d'Aosta to Sicily and Sardinia. Tap them level by level, or type the names on Hard. Free.",
      },
      es: {
        title: "Regiones de Italia juego: las 20 en el mapa",
        description: "Encuentra las 20 regiones de Italia en el mapa, del Valle de Aosta a Sicilia y Cerdeña. Tócalas nivel a nivel o escribe los nombres en Difícil. Gratis.",
      },
      pt: {
        title: "Regiões da Itália: quiz com as 20 no mapa",
        description: "Encontre as 20 regiões da Itália no mapa, do Vale de Aosta à Sicília e à Sardenha. Toque nelas fase por fase ou digite os nomes no Difícil. Grátis.",
      },
      tr: {
        title: "İtalya Bölgeleri Oyunu: 20'sini Haritada Bul",
        description: "Aosta Vadisi'nden Sicilya ve Sardinya'ya, İtalya'nın 20 bölgesini haritada bul. Seviye seviye dokun ya da Zor modda adlarını yaz. Ücretsiz.",
      },
      fr: {
        title: "Quiz des régions d'Italie : les 20 sur la carte",
        description: "Trouvez les 20 régions d'Italie sur la carte, de la Vallée d'Aoste à la Sicile et la Sardaigne. Touchez-les, ou tapez leur nom en Difficile.",
      },
      de: {
        title: "Italien-Regionen-Quiz: alle 20 auf der Karte",
        description: "Finde alle 20 Regionen Italiens auf der Karte, vom Aostatal bis Sizilien und Sardinien. Tippe sie Level für Level an oder tippe die Namen auf Schwer.",
      },
      it: {
        title: "Quiz regioni italiane: tutte e 20 sulla cartina",
        description: "Quiz regioni italiane gratis: trova tutte le 20 regioni sulla cartina, dalla Valle d'Aosta a Sicilia e Sardegna. Toccale o scrivi i nomi in Difficile.",
      },
      pl: {
        title: "Regiony Włoch quiz: wszystkie 20 na mapie",
        description: "Znajdź na mapie 20 regionów Włoch, od Doliny Aosty po Sycylię i Sardynię. Wskazuj je poziom po poziomie albo wpisuj nazwy w trybie Trudnym. Za darmo.",
      },
      nl: {
        title: "Regio's van Italië quiz: alle 20 op de kaart",
        description: "Zoek de 20 regio's van Italië op de kaart, van Valle d'Aosta tot Sicilië en Sardinië. Tik ze level voor level aan of typ de namen op Moeilijk. Gratis.",
      },
      sv: {
        title: "Italiens regioner quiz: alla 20 på kartan",
        description: "Hitta Italiens 20 regioner på kartan, från Aostadalen till Sicilien och Sardinien. Tryck dem nivå för nivå eller skriv namnen på Svår. Gratis.",
      },
      ja: {
        title: "イタリア州クイズ：地図で全20州を探そう",
        description: "ヴァッレ・ダオスタからシチリア、サルデーニャまで、イタリアの20州を地図で探そう。レベルごとにタップ、むずかしいは州名を入力。無料です。",
      },
      ko: {
        title: "이탈리아 주 퀴즈: 지도에서 20개 전부",
        description: "발레다오스타부터 시칠리아와 사르데냐까지 이탈리아 20개 주를 지도에서 찾아보세요. 레벨별로 누르거나 어려움에서 입력해요. 무료.",
      },
    },
  },
  {
    id: "mapquiz-pl-voivodeships",
    parent: "mapquiz",
    name: {
      en: "Poland Voivodeships Quiz",
      es: "Voivodatos de Polonia: juego",
      pt: "Quiz das Voivodias da Polônia",
      tr: "Polonya Voyvodalıkları Oyunu",
      fr: "Quiz des voïvodies de Pologne",
      de: "Polen-Woiwodschaften-Quiz",
      it: "Quiz dei voivodati polacchi",
      pl: "Województwa quiz",
      nl: "Woiwodschappen van Polen quiz",
      sv: "Polens vojvodskap quiz",
      ja: "ポーランド県クイズ",
      ko: "폴란드 주 퀴즈",
    },
    slug: {
      en: "poland-voivodeships-quiz",
      es: "voivodatos-de-polonia-juego",
      pt: "voivodias-da-polonia-quiz",
      tr: "polonya-voyvodaliklari-oyunu",
      fr: "voivodies-pologne-quiz",
      de: "polen-woiwodschaften-quiz",
      it: "voivodati-polacchi-quiz",
      pl: "wojewodztwa-quiz",
      nl: "woiwodschappen-polen-quiz",
      sv: "polens-vojvodskap-quiz",
      ja: "poland-ken-quiz",
      ko: "poland-voivodeships-quiz",
    },
    blurb: {
      en: "Tap Poland's 16 voivodeships on the map.",
      es: "Toca los 16 voivodatos de Polonia en el mapa.",
      pt: "Toque nas 16 voivodias da Polônia no mapa.",
      tr: "Polonya'nın 16 voyvodalığını haritada bul.",
      fr: "Touchez les 16 voïvodies de Pologne sur la carte.",
      de: "Tippe die 16 Woiwodschaften Polens auf der Karte an.",
      it: "Tocca i 16 voivodati della Polonia sulla cartina.",
      pl: "Wskaż na mapie Polski wszystkie 16 województw.",
      nl: "Tik de 16 woiwodschappen van Polen aan op de kaart.",
      sv: "Tryck på Polens 16 vojvodskap på kartan.",
      ja: "ポーランドの16県を地図でタップしよう。",
      ko: "폴란드 16개 주를 지도에서 눌러요.",
    },
    seo: {
      en: {
        title: "Poland Voivodeships Quiz: All 16 on the Map",
        description: "Find Poland's 16 voivodeships on the map, from Pomerania to Lesser Poland. Tap them level by level, or type the names on Hard. A free map game.",
      },
      es: {
        title: "Voivodatos de Polonia juego: los 16 en el mapa",
        description: "Encuentra los 16 voivodatos de Polonia en el mapa, de Pomerania a Pequeña Polonia. Tócalos nivel a nivel o escribe los nombres en Difícil. Gratis.",
      },
      pt: {
        title: "Voivodias da Polônia: quiz com as 16 no mapa",
        description: "Encontre as 16 voivodias da Polônia no mapa, da Pomerânia à Pequena Polônia. Toque nelas fase por fase ou digite os nomes no Difícil. Jogo de mapa grátis.",
      },
      tr: {
        title: "Polonya Voyvodalıkları: 16'sını Haritada Bul",
        description: "Pomeranya'dan Küçük Polonya'ya, Polonya'nın 16 voyvodalığını haritada bul. Seviye seviye dokun ya da Zor modda adlarını yaz. Ücretsiz harita oyunu.",
      },
      fr: {
        title: "Quiz voïvodies de Pologne : les 16 sur la carte",
        description: "Trouvez les 16 voïvodies de Pologne sur la carte, de la Poméranie à la Petite-Pologne. Touchez-les niveau par niveau, ou tapez leur nom en Difficile.",
      },
      de: {
        title: "Polen-Woiwodschaften-Quiz: alle 16",
        description: "Finde die 16 Woiwodschaften Polens auf der Karte, von Pommern bis Kleinpolen. Tippe sie Level für Level an oder tippe die Namen auf Schwer. Gratis.",
      },
      it: {
        title: "Quiz voivodati polacchi: tutti e 16 sulla cartina",
        description: "Trova i 16 voivodati della Polonia sulla cartina, dalla Pomerania alla Piccola Polonia. Toccali livello dopo livello o scrivi i nomi in Difficile. Gratis.",
      },
      pl: {
        title: "Województwa quiz: wszystkie 16 na mapie Polski",
        description: "Województwa quiz za darmo: znajdź na mapie Polski wszystkie 16 województw, od pomorskiego po małopolskie. Wskazuj je albo wpisuj nazwy w trybie Trudnym.",
      },
      nl: {
        title: "Woiwodschappen Polen quiz: alle 16 op de kaart",
        description: "Zoek de 16 woiwodschappen van Polen op de kaart, van Pommeren tot Klein-Polen. Tik ze aan of typ de namen op Moeilijk. Een gratis topografiespel.",
      },
      sv: {
        title: "Polens vojvodskap quiz: alla 16 på kartan",
        description: "Hitta Polens 16 vojvodskap på kartan, från Pommern till Lillpolen. Tryck dem nivå för nivå eller skriv namnen på Svår. Ett gratis kartspel.",
      },
      ja: {
        title: "ポーランド県クイズ：地図で全16県を探そう",
        description: "ポモージェからマウォポルスカまで、ポーランドの16県を地図で探そう。レベルごとにタップ、むずかしいは県名を入力。無料の地図ゲームです。",
      },
      ko: {
        title: "폴란드 주 퀴즈: 지도에서 16개 전부",
        description: "포모제부터 마워폴스카까지 폴란드 16개 주를 지도에서 찾아보세요. 레벨별로 누르거나 어려움에서 입력해요. 무료 지도 게임.",
      },
    },
  },  {
    id: "mapquiz-nl-provinces",
    parent: "mapquiz",
    name: {
      en: "Netherlands Provinces Quiz",
      es: "Provincias de Países Bajos: juego",
      pt: "Quiz das Províncias dos Países Baixos",
      tr: "Hollanda Eyaletleri Oyunu",
      fr: "Quiz des provinces des Pays-Bas",
      de: "Niederlande-Provinzen-Quiz",
      it: "Quiz delle province dei Paesi Bassi",
      pl: "Prowincje Holandii quiz",
      nl: "Provincies Nederland quiz",
      sv: "Nederländernas provinser quiz",
      ja: "オランダ州クイズ",
      ko: "네덜란드 주 퀴즈",
    },
    slug: {
      en: "netherlands-provinces-quiz",
      es: "provincias-paises-bajos-juego",
      pt: "provincias-dos-paises-baixos-quiz",
      tr: "hollanda-eyaletleri-oyunu",
      fr: "provinces-pays-bas-quiz",
      de: "niederlande-provinzen-quiz",
      it: "province-paesi-bassi-quiz",
      pl: "prowincje-holandii-quiz",
      nl: "provincies-nederland",
      sv: "nederlandernas-provinser-quiz",
      ja: "netherlands-shu-quiz",
      ko: "netherlands-provinces-quiz",
    },
    blurb: {
      en: "Tap the Netherlands' 12 provinces on the map.",
      es: "Toca las 12 provincias de los Países Bajos en el mapa.",
      pt: "Toque nas 12 províncias dos Países Baixos no mapa.",
      tr: "Hollanda'nın 12 eyaletini haritada bul.",
      fr: "Touchez les 12 provinces des Pays-Bas sur la carte.",
      de: "Tippe die 12 Provinzen der Niederlande auf der Karte an.",
      it: "Tocca le 12 province dei Paesi Bassi sulla cartina.",
      pl: "Wskaż na mapie Holandii wszystkie 12 prowincji.",
      nl: "Tik de 12 provincies van Nederland aan op de kaart.",
      sv: "Tryck på Nederländernas 12 provinser på kartan.",
      ja: "オランダの12州を地図でタップしよう。",
      ko: "네덜란드 12개 주를 지도에서 눌러요.",
    },
    seo: {
      en: {
        title: "Netherlands Provinces Quiz: All 12 on the Map",
        description: "Find the Netherlands' 12 provinces on the map, from Groningen to Limburg. Tap them level by level, or type the names on Hard. A free map game.",
      },
      es: {
        title: "Provincias de Países Bajos: los 12 en el mapa",
        description: "Encuentra las 12 provincias de los Países Bajos en el mapa, de Groninga a Limburgo. Tócalas nivel a nivel o escribe los nombres en Difícil. Gratis.",
      },
      pt: {
        title: "Províncias dos Países Baixos: as 12 no mapa",
        description: "Encontre as 12 províncias dos Países Baixos no mapa, de Groninga a Limburgo. Toque nelas fase por fase ou digite os nomes no Difícil. Jogo grátis.",
      },
      tr: {
        title: "Hollanda Eyaletleri: 12'sini Haritada Bul",
        description: "Hollanda'nın 12 eyaletini haritada bul: Groningen'den Limburg'a. Seviye seviye dokun ya da Zor modda adlarını yaz. Ücretsiz harita oyunu.",
      },
      fr: {
        title: "Provinces des Pays-Bas : les 12 sur la carte",
        description: "Trouvez les 12 provinces des Pays-Bas sur la carte, de Groningue au Limbourg. Touchez-les niveau par niveau, ou tapez leur nom en Difficile. Gratuit.",
      },
      de: {
        title: "Niederlande-Provinzen-Quiz: alle 12",
        description: "Finde die 12 Provinzen der Niederlande auf der Karte, von Groningen bis Limburg. Tippe sie Level für Level an oder tippe die Namen auf Schwer. Gratis.",
      },
      it: {
        title: "Quiz province dei Paesi Bassi: tutte e 12",
        description: "Trova le 12 province dei Paesi Bassi sulla cartina, da Groninga al Limburgo. Toccale livello dopo livello o scrivi i nomi in Difficile. Gratis.",
      },
      pl: {
        title: "Prowincje Holandii quiz: wszystkie 12 na mapie",
        description: "Prowincje Holandii quiz za darmo: znajdź na mapie wszystkie 12 prowincji, od Groningen po Limburgię. Wskazuj je albo wpisuj nazwy w trybie Trudnym.",
      },
      nl: {
        title: "Provincies Nederland quiz: alle 12 op de kaart",
        description: "Zoek de 12 provincies van Nederland op de kaart, van Groningen tot Limburg. Tik ze aan of typ de namen op Moeilijk. Een gratis topografiespel.",
      },
      sv: {
        title: "Nederländernas provinser: alla 12 på kartan",
        description: "Hitta Nederländernas 12 provinser på kartan, från Groningen till Limburg. Tryck dem nivå för nivå eller skriv namnen på Svår. Ett gratis kartspel.",
      },
      ja: {
        title: "オランダ州クイズ：地図で全12州を探そう",
        description: "フローニンゲンからリンブルフまで、オランダの12州を地図で探そう。レベルごとにタップ、むずかしいは州名を入力。無料の地図ゲームです。",
      },
      ko: {
        title: "네덜란드 주 퀴즈: 지도에서 12개 전부",
        description: "흐로닝언부터 림뷔르흐까지 네덜란드 12개 주를 지도에서 찾아보세요. 레벨별로 누르거나 어려움에서 입력해요. 무료 지도 게임.",
      },
    },
  },
  {
    id: "mapquiz-se-counties",
    parent: "mapquiz",
    name: {
      en: "Sweden Counties Quiz",
      es: "Condados de Suecia: juego",
      pt: "Quiz dos Condados da Suécia",
      tr: "İsveç İlleri Oyunu",
      fr: "Quiz des comtés de Suède",
      de: "Schweden-Provinzen-Quiz",
      it: "Quiz delle contee svedesi",
      pl: "Hrabstwa Szwecji quiz",
      nl: "Zweedse provincies quiz",
      sv: "Sveriges län quiz",
      ja: "スウェーデン県クイズ",
      ko: "스웨덴 주 퀴즈",
    },
    slug: {
      en: "sweden-counties-quiz",
      es: "condados-de-suecia-juego",
      pt: "condados-da-suecia-quiz",
      tr: "isvec-illeri-oyunu",
      fr: "comtes-de-suede-quiz",
      de: "schweden-provinzen-quiz",
      it: "contee-svedesi-quiz",
      pl: "hrabstwa-szwecji-quiz",
      nl: "zweedse-provincies-quiz",
      sv: "sveriges-lan",
      ja: "sweden-ken-quiz",
      ko: "sweden-counties-quiz",
    },
    blurb: {
      en: "Tap Sweden's 21 counties on the map.",
      es: "Toca los 21 condados de Suecia en el mapa.",
      pt: "Toque nos 21 condados da Suécia no mapa.",
      tr: "İsveç'in 21 ilini haritada bul.",
      fr: "Touchez les 21 comtés de Suède sur la carte.",
      de: "Tippe die 21 Län Schwedens auf der Karte an.",
      it: "Tocca le 21 contee della Svezia sulla cartina.",
      pl: "Wskaż na mapie Szwecji wszystkie 21 hrabstw.",
      nl: "Tik de 21 Zweedse provincies aan op de kaart.",
      sv: "Tryck på Sveriges 21 län på kartan.",
      ja: "スウェーデンの21県を地図でタップしよう。",
      ko: "스웨덴 21개 주를 지도에서 눌러요.",
    },
    seo: {
      en: {
        title: "Sweden Counties Quiz: All 21 Län on the Map",
        description: "Find Sweden's 21 counties (län) on the map, from Norrbotten to Skåne, plus Gotland. Tap them level by level, or type the names on Hard. A free map game.",
      },
      es: {
        title: "Condados de Suecia: los 21 län en el mapa",
        description: "Encuentra los 21 condados de Suecia en el mapa, de Norrbotten a Escania, más Gotland. Tócalos nivel a nivel o escribe los nombres en Difícil. Gratis.",
      },
      pt: {
        title: "Condados da Suécia: quiz com os 21 no mapa",
        description: "Encontre os 21 condados da Suécia no mapa, de Norrbotten a Escânia, mais Gotland. Toque neles fase por fase ou digite os nomes no Difícil. Jogo grátis.",
      },
      tr: {
        title: "İsveç İlleri Oyunu: 21 İli Haritada Bul",
        description: "Norrbotten'den Skåne'ye, Gotland dahil İsveç'in 21 ilini (län) haritada bul. Seviye seviye dokun ya da Zor modda adlarını yaz. Ücretsiz harita oyunu.",
      },
      fr: {
        title: "Quiz comtés de Suède : les 21 län sur la carte",
        description: "Trouvez les 21 comtés de Suède sur la carte, de Norrbotten à la Scanie, plus Gotland. Touchez-les niveau par niveau, ou tapez leur nom en Difficile.",
      },
      de: {
        title: "Schweden-Provinzen-Quiz: alle 21 Län",
        description: "Finde die 21 Län Schwedens auf der Karte, von Norrbotten bis Schonen, dazu Gotland. Tippe sie Level für Level an oder tippe die Namen auf Schwer. Gratis.",
      },
      it: {
        title: "Quiz contee svedesi: tutte e 21 sulla cartina",
        description: "Trova le 21 contee della Svezia sulla cartina, dal Norrbotten alla Scania, e Gotland. Toccale livello dopo livello o scrivi i nomi in Difficile. Gratis.",
      },
      pl: {
        title: "Hrabstwa Szwecji quiz: wszystkie 21 na mapie",
        description: "Hrabstwa Szwecji quiz za darmo: znajdź na mapie 21 län, od Norrbotten po Skanię, razem z Gotlandią. Wskazuj je albo wpisuj nazwy w trybie Trudnym.",
      },
      nl: {
        title: "Zweedse provincies quiz: alle 21 op de kaart",
        description: "Zoek de 21 Zweedse provincies (län) op de kaart, van Norrbotten tot Skåne, plus Gotland. Tik ze aan of typ de namen op Moeilijk. Gratis topografiespel.",
      },
      sv: {
        title: "Sveriges län: quiz med alla 21 på kartan",
        description: "Hitta Sveriges 21 län på kartan, från Norrbotten till Skåne, plus Gotland. Tryck dem nivå för nivå eller skriv namnen på Svår. Gratis kartspel.",
      },
      ja: {
        title: "スウェーデン県クイズ：地図で全21県を探そう",
        description: "ノールボッテンからスコーネ、ゴットランドまで、スウェーデンの21県（län）を地図で探そう。レベルごとにタップ、むずかしいは入力。無料です。",
      },
      ko: {
        title: "스웨덴 주 퀴즈: 지도에서 21개 렌 전부",
        description: "노르보텐부터 스코네, 고틀란드까지 스웨덴 21개 주(렌)를 지도에서 찾아보세요. 레벨별로 누르거나 어려움에서 입력해요. 무료.",
      },
    },
  },
  {
    id: "mapquiz-jp-prefectures",
    parent: "mapquiz",
    name: {
      en: "Japan Prefectures Quiz",
      es: "Prefecturas de Japón: juego",
      pt: "Quiz das Províncias do Japão",
      tr: "Japonya Prefektörlükleri Oyunu",
      fr: "Quiz des préfectures du Japon",
      de: "Japan-Präfekturen-Quiz",
      it: "Quiz delle prefetture giapponesi",
      pl: "Prefektury Japonii quiz",
      nl: "Prefecturen van Japan quiz",
      sv: "Japans prefekturer quiz",
      ja: "都道府県クイズ",
      ko: "일본 도도부현 퀴즈",
    },
    slug: {
      en: "japan-prefectures-quiz",
      es: "prefecturas-de-japon-juego",
      pt: "provincias-do-japao-quiz",
      tr: "japonya-prefektorlukleri-oyunu",
      fr: "quiz-prefectures-japon",
      de: "japan-praefekturen-quiz",
      it: "quiz-prefetture-giappone",
      pl: "prefektury-japonii-quiz",
      nl: "prefecturen-japan-quiz",
      sv: "japans-prefekturer-quiz",
      ja: "todofuken-quiz",
      ko: "japan-prefectures-quiz",
    },
    blurb: {
      en: "Tap Japan's 47 prefectures on the map.",
      es: "Toca las 47 prefecturas de Japón en el mapa.",
      pt: "Toque nas 47 províncias do Japão no mapa.",
      tr: "Japonya'nın 47 prefektörlüğünü haritada bul.",
      fr: "Touchez les 47 préfectures du Japon sur la carte.",
      de: "Tippe die 47 Präfekturen Japans auf der Karte an.",
      it: "Tocca le 47 prefetture del Giappone sulla cartina.",
      pl: "Wskaż na mapie wszystkie 47 prefektur Japonii.",
      nl: "Tik de 47 prefecturen van Japan aan op de kaart.",
      sv: "Tryck på Japans 47 prefekturer på kartan.",
      ja: "日本の47都道府県を地図でタップしよう。",
      ko: "일본 47개 도도부현을 지도에서 눌러요.",
    },
    seo: {
      en: {
        title: "Japan Prefectures Quiz: All 47 on the Map",
        description: "Find Japan's 47 prefectures on the map, from Hokkaido to Okinawa. Tap them level by level, or type the names on Hard. A free map game in your browser.",
      },
      es: {
        title: "Prefecturas de Japón: las 47 en el mapa",
        description: "Encuentra las 47 prefecturas de Japón en el mapa, de Hokkaido a Okinawa. Tócalas nivel a nivel o escribe los nombres en Difícil. Juego de mapas gratis.",
      },
      pt: {
        title: "Províncias do Japão: quiz com as 47 no mapa",
        description: "Encontre as 47 províncias do Japão no mapa, de Hokkaido a Okinawa. Toque nelas fase por fase ou digite os nomes no Difícil. Jogo de mapa grátis.",
      },
      tr: {
        title: "Japonya Prefektörlükleri: 47'sini Haritada Bul",
        description: "Hokkaido'dan Okinawa'ya, Japonya'nın 47 prefektörlüğünü haritada bul. Seviye seviye dokun ya da Zor modda adlarını yaz. Ücretsiz harita oyunu.",
      },
      fr: {
        title: "Quiz préfectures du Japon : les 47 sur la carte",
        description: "Trouvez les 47 préfectures du Japon sur la carte, de Hokkaidō à Okinawa. Touchez-les niveau par niveau, ou tapez leur nom en Difficile. Gratuit.",
      },
      de: {
        title: "Japan-Präfekturen-Quiz: alle 47",
        description: "Finde die 47 Präfekturen Japans auf der Karte, von Hokkaidō bis Okinawa. Tippe sie Level für Level an oder tippe die Namen auf Schwer. Gratis.",
      },
      it: {
        title: "Quiz prefetture giapponesi: tutte e 47",
        description: "Trova le 47 prefetture del Giappone sulla cartina, da Hokkaidō a Okinawa. Toccale livello dopo livello o scrivi i nomi in Difficile. Gratis.",
      },
      pl: {
        title: "Prefektury Japonii quiz: wszystkie 47 na mapie",
        description: "Znajdź na mapie wszystkie 47 prefektur Japonii, od Hokkaido po Okinawę. Wskazuj je poziom po poziomie albo wpisuj nazwy w trybie Trudnym. Za darmo.",
      },
      nl: {
        title: "Prefecturen van Japan quiz: alle 47 op de kaart",
        description: "Zoek de 47 prefecturen van Japan op de kaart, van Hokkaido tot Okinawa. Tik ze aan of typ de namen op Moeilijk. Een gratis topografiespel.",
      },
      sv: {
        title: "Japans prefekturer quiz: alla 47 på kartan",
        description: "Hitta Japans 47 prefekturer på kartan, från Hokkaido till Okinawa. Tryck dem nivå för nivå eller skriv namnen på Svår. Ett gratis kartspel.",
      },
      ja: {
        title: "都道府県クイズ｜地図で47都道府県を当てよう",
        description: "北海道から沖縄まで、47都道府県を地図で当てる無料クイズ。レベルごとにタップして覚えよう。むずかしいは都道府県名を入力。スマホでもPCでも遊べます。",
      },
      ko: {
        title: "일본 도도부현 퀴즈: 지도에서 47개 전부",
        description: "홋카이도부터 오키나와까지 일본 47개 도도부현을 지도에서 찾아보세요. 레벨별로 누르거나 어려움에서 입력해요. 브라우저에서 바로 하는 무료 지도 게임.",
      },
    },
  },

  {
    id: "mapquiz-kr-provinces",
    parent: "mapquiz",
    name: {
      en: "South Korea Provinces Quiz",
      es: "Provincias de Corea del Sur: juego",
      pt: "Quiz das Províncias da Coreia do Sul",
      tr: "Güney Kore İlleri Oyunu",
      fr: "Quiz des provinces de Corée du Sud",
      de: "Südkorea-Provinzen-Quiz",
      it: "Quiz delle province della Corea del Sud",
      pl: "Prowincje Korei Południowej quiz",
      nl: "Provincies van Zuid-Korea quiz",
      sv: "Sydkoreas provinser quiz",
      ja: "韓国の道・広域市クイズ",
      ko: "대한민국 지도 퀴즈",
    },
    slug: {
      en: "south-korea-provinces-quiz",
      es: "provincias-de-corea-del-sur-juego",
      pt: "provincias-da-coreia-do-sul-quiz",
      tr: "guney-kore-illeri-oyunu",
      fr: "quiz-provinces-coree-du-sud",
      de: "suedkorea-provinzen-quiz",
      it: "quiz-province-corea-del-sud",
      pl: "prowincje-korei-poludniowej-quiz",
      nl: "provincies-zuid-korea-quiz",
      sv: "sydkoreas-provinser-quiz",
      ja: "kankoku-chizu-quiz",
      ko: "south-korea-provinces-quiz",
    },
    blurb: {
      en: "Tap South Korea's 17 provinces and cities on the map.",
      es: "Toca las 17 provincias y ciudades de Corea del Sur en el mapa.",
      pt: "Toque nas 17 províncias e cidades da Coreia do Sul no mapa.",
      tr: "Güney Kore'nin 17 il ve şehrini haritada bul.",
      fr: "Touchez les 17 provinces et villes de Corée du Sud sur la carte.",
      de: "Tippe die 17 Provinzen und Städte Südkoreas auf der Karte an.",
      it: "Tocca le 17 province e città della Corea del Sud sulla cartina.",
      pl: "Wskaż na mapie 17 prowincji i miast Korei Południowej.",
      nl: "Tik de 17 provincies en steden van Zuid-Korea aan op de kaart.",
      sv: "Tryck på Sydkoreas 17 provinser och städer på kartan.",
      ja: "韓国の17の道と広域市を地図でタップしよう。",
      ko: "대한민국 17개 시·도를 지도에서 눌러요.",
    },
    seo: {
      en: {
        title: "South Korea Provinces Quiz: All 17 on the Map",
        description: "Find South Korea's 17 provinces and cities on the map, from Seoul to Jeju. Tap them level by level, or type the names on Hard. A free map game.",
      },
      es: {
        title: "Provincias de Corea del Sur: las 17 en el mapa",
        description: "Encuentra las 17 provincias y ciudades de Corea del Sur en el mapa, de Seúl a Jeju. Tócalas nivel a nivel o escribe los nombres en Difícil. Gratis.",
      },
      pt: {
        title: "Províncias da Coreia do Sul: as 17 no mapa",
        description: "Encontre as 17 províncias e cidades da Coreia do Sul no mapa, de Seul a Jeju. Toque nelas fase por fase ou digite os nomes no Difícil. Grátis.",
      },
      tr: {
        title: "Güney Kore İlleri: 17'sini Haritada Bul",
        description: "Seul'den Jeju'ya, Güney Kore'nin 17 il ve büyükşehrini haritada bul. Seviye seviye dokun ya da Zor modda adlarını yaz. Ücretsiz harita oyunu.",
      },
      fr: {
        title: "Provinces de Corée du Sud : les 17 sur la carte",
        description: "Trouvez les 17 provinces et grandes villes de Corée du Sud sur la carte, de Séoul à Jeju. Touchez-les niveau par niveau, ou tapez leur nom en Difficile.",
      },
      de: {
        title: "Südkorea-Provinzen-Quiz: alle 17 auf der Karte",
        description: "Finde die 17 Provinzen und Großstädte Südkoreas auf der Karte, von Seoul bis Jeju. Tippe sie Level für Level an oder schreibe die Namen auf Schwer. Gratis.",
      },
      it: {
        title: "Province della Corea del Sud: le 17 sulla cartina",
        description: "Trova le 17 province e città della Corea del Sud sulla cartina, da Seul a Jeju. Toccale livello per livello o scrivi i nomi in Difficile. Gioco gratis.",
      },
      pl: {
        title: "Prowincje Korei Południowej: 17 na mapie",
        description: "Znajdź 17 prowincji i miast Korei Południowej na mapie, od Seulu po Czedżu. Wskazuj je poziom po poziomie albo wpisuj nazwy na poziomie Trudny.",
      },
      nl: {
        title: "Provincies van Zuid-Korea: alle 17 op de kaart",
        description: "Vind de 17 provincies en grote steden van Zuid-Korea op de kaart, van Seoel tot Jeju. Tik ze aan per level of typ de namen op Moeilijk. Gratis.",
      },
      sv: {
        title: "Sydkoreas provinser: alla 17 på kartan",
        description: "Hitta Sydkoreas 17 provinser och storstäder på kartan, från Seoul till Jeju. Tryck på dem nivå för nivå eller skriv namnen på Svår. Gratis kartspel.",
      },
      ja: {
        title: "韓国の地図クイズ：17の道・広域市を地図で",
        description: "ソウルから済州まで、韓国の17の道・広域市を地図で探そう。レベルごとにタップするか、むずかしいでは名前を入力。無料の地図ゲームです。",
      },
      ko: {
        title: "대한민국 지도 퀴즈: 17개 시·도 맞추기",
        description: "서울부터 제주도까지 대한민국 지도에서 17개 시·도를 찾아보세요. 레벨마다 지도를 누르거나, 어려움에서는 이름을 직접 입력해요. 무료 지도 게임이에요.",
      },
    },
  },

  {
    id: "flags-capitals",
    parent: "flags",
    name: {
      en: "World Capitals Quiz",
      es: "Juego de capitales del mundo",
      pt: "Quiz das capitais do mundo",
      tr: "Dünya Başkentleri Oyunu",
      fr: "Quiz capitales du monde",
      de: "Hauptstädte-Quiz der Welt",
      it: "Quiz capitali del mondo",
      pl: "Quiz: stolice świata",
      nl: "Hoofdsteden quiz",
      sv: "Huvudstäder i världen quiz",
      ja: "世界の首都クイズ",
      ko: "세계 수도 퀴즈",
    },
    slug: {
      en: "world-capitals-quiz",
      es: "capitales-del-mundo-juego",
      pt: "capitais-do-mundo-quiz",
      tr: "dunya-baskentleri-oyunu",
      fr: "quiz-capitales",
      de: "hauptstaedte-quiz",
      it: "capitali-del-mondo-quiz",
      pl: "stolice-swiata-quiz",
      nl: "hoofdsteden-van-de-wereld",
      sv: "huvudstader-quiz",
      ja: "sekai-shuto-quiz",
      ko: "world-capitals-quiz",
    },
    blurb: {
      en: "Name the capital of every country: 4 choices or type it, level by level.",
      es: "Adivina la capital de cada país: elige entre 4 o escríbela, nivel a nivel.",
      pt: "Acerte a capital de cada país: escolha entre 4 ou digite, fase por fase.",
      tr: "Her ülkenin başkentini bil: 4 şıktan seç ya da yaz, seviye seviye.",
      fr: "Trouvez la capitale de chaque pays : 4 choix ou saisie, niveau par niveau.",
      de: "Nenne die Hauptstadt jedes Landes: 4 Antworten oder selbst tippen, Level für Level.",
      it: "Indovina la capitale di ogni paese: scegli tra 4 o scrivila, livello dopo livello.",
      pl: "Podaj stolicę każdego kraju: wybierz z 4 albo wpisz, poziom po poziomie.",
      nl: "Noem de hoofdstad van elk land: kies uit 4 opties of typ het zelf, level na level.",
      sv: "Vilken är huvudstaden? Välj bland 4 eller skriv svaret, nivå för nivå.",
      ja: "各国の首都を当てよう。4択または入力で、レベルごとに挑戦。",
      ko: "모든 나라의 수도를 맞혀요: 보기 4개 또는 입력, 레벨별로.",
    },
    seo: {
      en: {
        title: "World Capitals Quiz: Name Every Capital City",
        description: "Name the capital of every country in the world, from Paris to Ouagadougou. Pick from 4 or type it on Hard, level by level. Free, no sign-up.",
      },
      es: {
        title: "Capitales del mundo: juego de preguntas gratis",
        description: "Juego de capitales del mundo: adivina la capital de cada país, de París a Uagadugú. Elige entre 4 o escríbela en Difícil, nivel a nivel. Gratis.",
      },
      pt: {
        title: "Quiz das capitais do mundo: acerte todas",
        description: "Quiz das capitais do mundo: acerte a capital de cada país, de Paris a Uagadugu. Escolha entre 4 ou digite no Difícil, fase por fase. Grátis, sem cadastro.",
      },
      tr: {
        title: "Dünya Başkentleri Oyunu: Her Ülkenin Başkenti",
        description: "Dünya başkentleri oyununda her ülkenin başkentini bil, Paris'ten Vagadugu'ya. 4 şıktan seç ya da Zor'da yaz, seviye seviye. Ücretsiz, üyelik yok.",
      },
      fr: {
        title: "Quiz capitales : toutes les capitales du monde",
        description: "Quiz capitales : trouvez la capitale de chaque pays du monde, de Paris à Ouagadougou. 4 choix ou saisie en Difficile, niveau par niveau. Gratuit.",
      },
      de: {
        title: "Hauptstädte Quiz: alle Hauptstädte der Welt",
        description: "Hauptstädte-Quiz: Nenne die Hauptstadt jedes Landes der Welt, von Paris bis Ouagadougou. 4 Antworten oder auf Schwer tippen, Level für Level. Gratis.",
      },
      it: {
        title: "Capitali del mondo quiz: indovinale tutte",
        description: "Quiz sulle capitali del mondo: indovina la capitale di ogni paese, da Parigi a Ouagadougou. Scegli tra 4 o scrivila in Difficile, livello per livello.",
      },
      pl: {
        title: "Stolice świata quiz: zgadnij każdą stolicę",
        description: "Quiz ze stolic świata: podaj stolicę każdego kraju, od Paryża po Wagadugu. 4 odpowiedzi do wyboru lub wpisywanie w trybie Trudnym. Za darmo.",
      },
      nl: {
        title: "Hoofdsteden van de wereld: gratis quiz",
        description: "Noem de hoofdstad van elk land ter wereld, van Parijs tot Ouagadougou. Kies uit 4 of typ het op Moeilijk, level na level. Gratis, zonder account.",
      },
      sv: {
        title: "Huvudstäder quiz: Kan du alla huvudstäder?",
        description: "Gissa huvudstaden i alla länder, från Paris till Ouagadougou. Välj bland 4 eller skriv svaret på Svår, nivå för nivå. Gratis, ingen registrering.",
      },
      ja: {
        title: "世界の首都クイズ：各国の首都を当てよう",
        description: "パリからワガドゥグーまで、世界の国々の首都を当てよう。レベルごとに4択、むずかしいは入力で挑戦。無料・登録不要です。",
      },
      ko: {
        title: "세계 수도 퀴즈: 모든 수도 맞히기",
        description: "파리부터 와가두구까지 세계 모든 나라의 수도를 맞혀 보세요. 보기 4개 중에서 고르거나 어려움에서 입력, 레벨별로. 무료, 가입 없이.",
      },
    },
  },
  {
    id: "flags-capitals-europe",
    parent: "flags",
    name: {
      en: "Europe Capitals Quiz",
      es: "Juego de capitales de Europa",
      pt: "Quiz das capitais da Europa",
      tr: "Avrupa Başkentleri Oyunu",
      fr: "Quiz capitales d'Europe",
      de: "Hauptstädte-Quiz Europa",
      it: "Quiz capitali europee",
      pl: "Quiz: stolice Europy",
      nl: "Hoofdsteden van Europa",
      sv: "Europas huvudstäder quiz",
      ja: "ヨーロッパ首都クイズ",
      ko: "유럽 수도 퀴즈",
    },
    slug: {
      en: "europe-capitals-quiz",
      es: "capitales-de-europa-juego",
      pt: "capitais-da-europa-quiz",
      tr: "avrupa-baskentleri-oyunu",
      fr: "quiz-capitales-europe",
      de: "hauptstaedte-europa-quiz",
      it: "capitali-europee-quiz",
      pl: "stolice-europy-quiz",
      nl: "hoofdsteden-van-europa",
      sv: "europas-huvudstader-quiz",
      ja: "europe-shuto-quiz",
      ko: "europe-capitals-quiz",
    },
    blurb: {
      en: "Name the capital of every European country, level by level.",
      es: "Adivina la capital de cada país europeo, nivel a nivel.",
      pt: "Acerte a capital de cada país europeu, fase por fase.",
      tr: "Her Avrupa ülkesinin başkentini bil, seviye seviye.",
      fr: "Trouvez la capitale de chaque pays européen, niveau par niveau.",
      de: "Nenne die Hauptstadt jedes europäischen Landes, Level für Level.",
      it: "Indovina la capitale di ogni paese europeo, livello dopo livello.",
      pl: "Podaj stolicę każdego kraju Europy, poziom po poziomie.",
      nl: "Noem de hoofdstad van elk Europees land, level na level.",
      sv: "Vilken är huvudstaden i varje europeiskt land? Nivå för nivå.",
      ja: "ヨーロッパ各国の首都を当てよう。レベルごとに挑戦。",
      ko: "유럽 모든 나라의 수도를 레벨별로 맞혀요.",
    },
    seo: {
      en: {
        title: "Europe Capitals Quiz: All the Capitals of Europe",
        description: "Name the capitals of Europe, from Lisbon to Moscow and from Reykjavík to Valletta. Pick from 4 or type it on Hard, level by level. Free.",
      },
      es: {
        title: "Capitales de Europa: juego de todas las capitales",
        description: "Juego de capitales de Europa: adivínalas todas, de Lisboa a Moscú y de Reikiavik a La Valeta. Elige entre 4 o escríbela en Difícil, nivel a nivel. Gratis.",
      },
      pt: {
        title: "Capitais da Europa: quiz com todas as capitais",
        description: "Acerte as capitais da Europa, de Lisboa a Moscou e de Reykjavík a Valeta. Escolha entre 4 ou digite no Difícil, fase por fase. Grátis.",
      },
      tr: {
        title: "Avrupa Başkentleri Oyunu: Tüm Başkentler",
        description: "Avrupa başkentlerini bil, Lizbon'dan Moskova'ya, Reykjavik'ten Valletta'ya. 4 şıktan seç ya da Zor'da yaz, seviye seviye. Ücretsiz.",
      },
      fr: {
        title: "Quiz capitales d'Europe : toutes les capitales",
        description: "Trouvez les capitales d'Europe, de Lisbonne à Moscou et de Reykjavik à La Valette. 4 choix ou saisie en Difficile, niveau par niveau. Gratuit.",
      },
      de: {
        title: "Hauptstädte Europa Quiz: alle Hauptstädte",
        description: "Nenne die Hauptstädte Europas, von Lissabon bis Moskau und von Reykjavík bis Valletta. 4 Antworten oder auf Schwer tippen, Level für Level. Gratis.",
      },
      it: {
        title: "Quiz capitali europee: tutte le capitali d'Europa",
        description: "Indovina le capitali europee, da Lisbona a Mosca e da Reykjavík a La Valletta. Scegli tra 4 o scrivila in Difficile, livello per livello. Gratis.",
      },
      pl: {
        title: "Stolice Europy quiz: sprawdź, czy znasz wszystkie",
        description: "Podaj stolice Europy, od Lizbony po Moskwę i od Reykjavíku po Vallettę. 4 odpowiedzi do wyboru lub wpisywanie w trybie Trudnym. Za darmo.",
      },
      nl: {
        title: "Hoofdsteden van Europa: gratis quiz",
        description: "Noem de hoofdsteden van Europa, van Lissabon tot Moskou en van Reykjavík tot Valletta. Kies uit 4 of typ het op Moeilijk, level na level. Gratis.",
      },
      sv: {
        title: "Europas huvudstäder quiz: Alla huvudstäder",
        description: "Gissa Europas huvudstäder, från Lissabon till Moskva och från Reykjavík till Valletta. Välj bland 4 eller skriv svaret på Svår, nivå för nivå. Gratis.",
      },
      ja: {
        title: "ヨーロッパ首都クイズ：欧州の首都を当てよう",
        description: "リスボンからモスクワ、レイキャビクからバレッタまで、ヨーロッパの首都を当てよう。レベルごとに4択、むずかしいは入力で挑戦。無料です。",
      },
      ko: {
        title: "유럽 수도 퀴즈: 유럽의 모든 수도",
        description: "리스본부터 모스크바까지, 레이캬비크부터 발레타까지 유럽의 수도를 맞혀 보세요. 보기 4개 또는 어려움에서 입력, 레벨별로. 무료.",
      },
    },
  },
  {
    id: "wordsearch-christmas",
    parent: "wordsearch",
    name: {
      en: "Christmas Word Search",
      es: "Sopa de letras de Navidad",
      pt: "Caça-palavras de Natal",
      tr: "Yılbaşı Kelime Avı",
      fr: "Mots mêlés de Noël",
      de: "Weihnachts-Suchsel",
      it: "Cerca parole di Natale",
      pl: "Wykreślanka świąteczna",
      nl: "Kerst woordzoeker",
      sv: "Julordletare",
      ja: "クリスマスことば探し",
      ko: "크리스마스 단어 찾기",
    },
    slug: {
      en: "christmas-word-search",
      es: "sopa-de-letras-de-navidad",
      pt: "caca-palavras-de-natal",
      tr: "yilbasi-kelime-avi",
      fr: "mots-meles-noel",
      de: "weihnachts-suchsel",
      it: "cerca-parole-natale",
      pl: "wykreslanka-swiateczna",
      nl: "kerst-woordzoeker",
      sv: "julordletare",
      ja: "christmas-kotoba-sagashi",
      ko: "christmas-word-search",
    },
    blurb: {
      en: "Find Santa, the sleigh and the mince pies: Christmas, winter, food and workshop word lists.",
      es: "Encuentra al reno, el turrón y los villancicos: listas de Navidad, invierno, comida y juguetes.",
      pt: "Ache a rena, o panetone e o presépio: listas de Natal, inverno, ceia e brinquedos.",
      tr: "Noel Baba'yı, kızağı ve kestaneyi bul: yılbaşı, kış, sofra ve oyuncak listeleri.",
      fr: "Trouvez le traîneau, la bûche et le sapin : listes de Noël, d'hiver, du réveillon et de jouets.",
      de: "Finde Christkind, Stollen und Schlitten: Wörter zu Weihnachten, Winter, Essen und Wichtelwerkstatt.",
      it: "Trova la slitta, il panettone e il presepe: parole di Natale, inverno, cenone e giocattoli.",
      pl: "Znajdź choinkę, karpia i sanie: słowa o świętach, zimie, Wigilii i zabawkach.",
      nl: "Vind de kerstman, de slee en de kerststol: woordenlijsten over kerst, winter, eten en de werkplaats.",
      sv: "Hitta tomten, släden och pepparkakorna: ordlistor om jul, vinter, julmat och tomteverkstaden.",
      ja: "サンタ、そり、ミンスパイを探そう。クリスマス、冬、食べ物、工房のことばリスト。",
      ko: "산타, 썰매, 크리스마스 음식을 찾아요: 크리스마스, 겨울, 음식, 작업장 단어.",
    },
    seo: {
      en: {
        title: "Christmas Word Search: Free Online Puzzles",
        description: "Free Christmas word search online: find Santa, reindeer, snowmen and Christmas food in Easy, Medium and Hard grids. New puzzle every game. No printing.",
      },
      es: {
        title: "Sopa de letras de Navidad gratis online",
        description: "Sopa de letras de Navidad gratis: encuentra renos, turrones y villancicos en tableros fácil, medio y difícil. Un tablero nuevo cada partida.",
      },
      pt: {
        title: "Caça-palavras de Natal online grátis",
        description: "Caça-palavras de Natal grátis: ache renas, panetones e presépios em grades fácil, médio e difícil. Uma grade nova a cada jogo, sem imprimir.",
      },
      tr: {
        title: "Yılbaşı Kelime Avı: ücretsiz oyna",
        description: "Ücretsiz yılbaşı kelime avı: Noel Baba, kar, kestane ve hediyeleri kolay, orta ve zor tablolarda bul. Her oyunda yeni bir tablo.",
      },
      fr: {
        title: "Mots mêlés de Noël gratuits en ligne",
        description: "Mots mêlés de Noël gratuits : trouvez le traîneau, la bûche et les lutins en grilles facile, moyen et difficile. Une nouvelle grille à chaque partie.",
      },
      de: {
        title: "Weihnachts-Suchsel kostenlos online",
        description: "Kostenloses Weihnachts-Suchsel: Finde Christkind, Lebkuchen und Schlitten in leichten, mittleren und schweren Gittern. Jedes Spiel ein neues Rätsel.",
      },
      it: {
        title: "Cerca parole di Natale gratis online",
        description: "Cerca parole di Natale gratis: trova renne, panettone e presepe in griglie facili, medie e difficili. Una griglia nuova a ogni partita.",
      },
      pl: {
        title: "Wykreślanka świąteczna online za darmo",
        description: "Darmowa wykreślanka świąteczna: znajdź choinkę, karpia i renifera na planszach łatwej, średniej i trudnej. Nowa plansza w każdej grze.",
      },
      nl: {
        title: "Kerst woordzoeker: gratis online puzzels",
        description: "Gratis kerst woordzoeker online: zoek de kerstman, rendieren en sneeuwpoppen. Makkelijk, Gemiddeld of Moeilijk, elke keer nieuw. Zonder printen.",
      },
      sv: {
        title: "Julordletare: Gratis pussel online",
        description: "Gratis julordletare online: hitta tomten, renar, snögubbar och julmat i rutnät på Lätt, Medel och Svår. Nytt pussel varje spel. Ingen utskrift.",
      },
      ja: {
        title: "クリスマスことば探し：無料オンラインパズル",
        description: "無料のクリスマスことば探し。サンタ、トナカイ、雪だるま、クリスマス料理を、かんたん・ふつう・むずかしいのグリッドで探そう。毎回新しいパズルで印刷不要。",
      },
      ko: {
        title: "크리스마스 단어 찾기: 무료 온라인 퍼즐",
        description: "무료 크리스마스 단어 찾기: 쉬움, 보통, 어려움 판에서 산타, 순록, 눈사람, 크리스마스 음식을 찾아보세요. 매번 새 퍼즐. 인쇄 필요 없어요.",
      },
    },
  },
  {
    id: "xmasquiz-movies",
    parent: "xmasquiz",
    name: {
      en: "Christmas Movie Trivia",
      es: "Quiz de películas de Navidad",
      pt: "Quiz de filmes de Natal",
      tr: "Noel Filmleri Yarışması",
      fr: "Quiz films de Noël",
      de: "Weihnachtsfilme-Quiz",
      it: "Quiz film di Natale",
      pl: "Quiz o filmach świątecznych",
      nl: "Kerstfilm quiz",
      sv: "Julfilmsquiz",
      ja: "クリスマス映画クイズ",
      ko: "크리스마스 영화 퀴즈",
    },
    slug: {
      en: "christmas-movie-trivia",
      es: "preguntas-peliculas-de-navidad",
      pt: "quiz-filmes-de-natal",
      tr: "noel-filmleri-yarismasi",
      fr: "quiz-films-de-noel",
      de: "weihnachtsfilme-quiz",
      it: "quiz-film-di-natale",
      pl: "quiz-filmy-swiateczne",
      nl: "kerstfilm-quiz",
      sv: "julfilmsquiz",
      ja: "christmas-eiga-quiz",
      ko: "christmas-movie-trivia",
    },
    blurb: {
      en: "Home Alone, Elf, The Polar Express and more: how well do you know your Christmas films?",
      es: "Solo en casa, Elf, Polar Express y más: ¿cuánto sabes de películas navideñas?",
      pt: "Esqueceram de Mim, O Expresso Polar e mais: quanto você sabe de filmes de Natal?",
      tr: "Evde Tek Başına, Kutup Ekspresi ve fazlası: Noel filmlerini ne kadar biliyorsun?",
      fr: "Maman, j'ai raté l'avion, Le Pôle Express et d'autres : connaissez-vous vos films de Noël ?",
      de: "Kevin, Polarexpress und mehr: Wie gut kennst du deine Weihnachtsfilme?",
      it: "Mamma, ho perso l'aereo, Polar Express e altri: quanto conosci i film di Natale?",
      pl: "Kevin sam w domu, Ekspres polarny i inne: jak dobrze znasz świąteczne filmy?",
      nl: "Home Alone, Elf, The Polar Express en meer: hoe goed ken jij je kerstfilms?",
      sv: "Ensam hemma, Elf, Polarexpressen och mer: hur bra kan du dina julfilmer?",
      ja: "ホーム・アローン、エルフ、ポーラー・エクスプレスなど、クリスマス映画をどれだけ知っていますか？",
      ko: "나 홀로 집에, 엘프, 폴라 익스프레스까지: 크리스마스 영화를 얼마나 알까요?",
    },
    seo: {
      en: {
        title: "Christmas Movie Trivia: Free Online Quiz",
        description: "Christmas movie trivia questions with answers: Home Alone, Elf, The Grinch, Die Hard and more. Play the free quiz solo, with family or online.",
      },
      es: {
        title: "Preguntas de películas de Navidad: quiz",
        description: "Preguntas de películas de Navidad con respuestas: Solo en casa, Elf, El Grinch y más. Juega gratis solo, en familia u online.",
      },
      pt: {
        title: "Quiz de filmes de Natal: perguntas grátis",
        description: "Perguntas sobre filmes de Natal com respostas: Esqueceram de Mim, O Grinch, Duro de Matar e mais. Jogue grátis sozinho, em família ou online.",
      },
      tr: {
        title: "Noel Filmleri Bilgi Yarışması: ücretsiz",
        description: "Noel filmleri soruları ve cevapları: Evde Tek Başına, Grinç, Zor Ölüm ve fazlası. Ücretsiz yarışmayı tek başına, aileyle ya da çevrimiçi oyna.",
      },
      fr: {
        title: "Quiz films de Noël : questions et réponses",
        description: "Quiz sur les films de Noël avec réponses : Maman, j'ai raté l'avion, Le Grinch, Piège de cristal… Gratuit, en solo, en famille ou en ligne.",
      },
      de: {
        title: "Weihnachtsfilme-Quiz: Fragen und Antworten",
        description: "Quiz zu Weihnachtsfilmen mit Antworten: Kevin – Allein zu Haus, Der Grinch, Stirb langsam und mehr. Kostenlos allein, mit Familie oder online.",
      },
      it: {
        title: "Quiz film di Natale: domande e risposte",
        description: "Quiz sui film di Natale con risposte: Mamma, ho perso l'aereo, Il Grinch, Trappola di cristallo e altri. Gratis da solo, in famiglia o online.",
      },
      pl: {
        title: "Quiz o filmach świątecznych: pytania online",
        description: "Quiz o filmach świątecznych z odpowiedziami: Kevin sam w domu, Grinch, Szklana pułapka i inne. Za darmo solo, z rodziną albo online.",
      },
      nl: {
        title: "Kerstfilm quiz: gratis online quiz",
        description: "Kerstfilm quizvragen met antwoorden: Home Alone, Elf, The Grinch, Die Hard en meer. Speel de gratis quiz alleen, met familie of online.",
      },
      sv: {
        title: "Julfilmsquiz: Gratis quiz online",
        description: "Julfilmsquiz med frågor och svar: Ensam hemma, Elf, Grinchen, Die Hard och mer. Spela gratis själv, med familjen eller online.",
      },
      ja: {
        title: "クリスマス映画クイズ：無料オンラインクイズ",
        description: "答え付きのクリスマス映画クイズ。ホーム・アローン、エルフ、グリンチ、ダイ・ハードなど。ひとりでも、家族とでも、オンラインでも無料で遊べます。",
      },
      ko: {
        title: "크리스마스 영화 퀴즈: 무료 온라인",
        description: "답이 있는 크리스마스 영화 퀴즈: 나 홀로 집에, 엘프, 그린치, 다이 하드 등. 혼자, 가족과, 온라인으로 무료로 즐기세요.",
      },
    },
  },
  {
    id: "xmasquiz-riddles",
    parent: "xmasquiz",
    name: {
      en: "Christmas Riddles",
      es: "Adivinanzas de Navidad",
      pt: "Charadas de Natal",
      tr: "Kış Bilmeceleri",
      fr: "Devinettes de Noël",
      de: "Weihnachtsrätsel",
      it: "Indovinelli di Natale",
      pl: "Zagadki świąteczne",
      nl: "Kerstraadsels",
      sv: "Julgåtor",
      ja: "クリスマスなぞなぞ",
      ko: "크리스마스 수수께끼",
    },
    slug: {
      en: "christmas-riddles",
      es: "adivinanzas-de-navidad",
      pt: "charadas-de-natal",
      tr: "kis-bilmeceleri",
      fr: "devinettes-de-noel",
      de: "weihnachtsraetsel",
      it: "indovinelli-di-natale",
      pl: "zagadki-swiateczne",
      nl: "kerstraadsels",
      sv: "julgator",
      ja: "christmas-nazonazo",
      ko: "christmas-riddles",
    },
    blurb: {
      en: "25 'What am I?' Christmas riddles with four answers each, for kids and grown-ups.",
      es: "25 adivinanzas navideñas de «¿Qué soy?» con cuatro respuestas, para niños y mayores.",
      pt: "25 charadas de Natal do tipo «O que sou eu?» com quatro respostas, para crianças e adultos.",
      tr: "Dört cevaplı 25 'Ben neyim?' kış bilmecesi, çocuklar ve büyükler için.",
      fr: "25 devinettes de Noël « Qui suis-je ? » à quatre réponses, pour petits et grands.",
      de: "25 Weihnachtsrätsel „Was bin ich?“ mit je vier Antworten, für Kinder und Erwachsene.",
      it: "25 indovinelli di Natale «Chi sono?» con quattro risposte, per grandi e piccoli.",
      pl: "25 świątecznych zagadek „Kim jestem?” z czterema odpowiedziami, dla dzieci i dorosłych.",
      nl: "25 kerstraadsels in de vorm “Wat ben ik?”, elk met vier antwoorden, voor kinderen en volwassenen.",
      sv: "25 julgåtor av typen ”Vad är jag?” med fyra svarsalternativ var, för barn och vuxna.",
      ja: "「わたしは何でしょう？」形式のクリスマスなぞなぞ25問。どれも4択で、子どもも大人も楽しめます。",
      ko: "보기 네 개가 있는 '나는 누구일까?' 크리스마스 수수께끼 25개, 아이도 어른도.",
    },
    seo: {
      en: {
        title: "Christmas Riddles with Answers: Play Free",
        description: "Christmas riddles with answers for kids and adults: 25 'What am I?' riddles about trees, snowmen and stockings. Play solo, as a family or online.",
      },
      es: {
        title: "Adivinanzas de Navidad con respuesta",
        description: "Adivinanzas de Navidad con respuesta para niños y adultos: 25 «¿Qué soy?» sobre árboles, muñecos de nieve y calcetines. Juega gratis.",
      },
      pt: {
        title: "Charadas de Natal com resposta: jogue grátis",
        description: "Charadas de Natal com resposta para crianças e adultos: 25 «O que sou eu?» sobre árvores, bonecos de neve e meias. Jogue grátis.",
      },
      tr: {
        title: "Kış ve Yılbaşı Bilmeceleri: cevaplı",
        description: "Çocuklar ve büyükler için cevaplı kış ve yılbaşı bilmeceleri: ağaç, kardan adam ve çorap üzerine 25 'Ben neyim?'. Ücretsiz oyna.",
      },
      fr: {
        title: "Devinettes de Noël avec réponses",
        description: "Devinettes de Noël avec réponses pour enfants et adultes : 25 « Qui suis-je ? » sur le sapin, le bonhomme de neige et la chaussette. Gratuit.",
      },
      de: {
        title: "Weihnachtsrätsel mit Lösungen: gratis",
        description: "Weihnachtsrätsel mit Lösungen für Kinder und Erwachsene: 25 „Was bin ich?“ über Tannenbaum, Schneemann und Strumpf. Kostenlos spielen.",
      },
      it: {
        title: "Indovinelli di Natale con risposte",
        description: "Indovinelli di Natale con risposte per bambini e adulti: 25 «Chi sono?» su albero, pupazzo di neve e calza. Gioca gratis da solo o in famiglia.",
      },
      pl: {
        title: "Zagadki świąteczne z odpowiedziami",
        description: "Zagadki świąteczne z odpowiedziami dla dzieci i dorosłych: 25 „Kim jestem?” o choince, bałwanie i skarpecie. Graj za darmo.",
      },
      nl: {
        title: "Kerstraadsels met antwoorden: gratis spelen",
        description: "Kerstraadsels met antwoorden voor kinderen en volwassenen: 25 “Wat ben ik?”-raadsels over kerstbomen, sneeuwpoppen en kerstsokken. Speel gratis.",
      },
      sv: {
        title: "Julgåtor med svar: Spela gratis",
        description: "Julgåtor med svar för barn och vuxna: 25 ”Vad är jag?”-gåtor om granar, snögubbar och julstrumpor. Spela själv, med familjen eller online.",
      },
      ja: {
        title: "クリスマスなぞなぞ：答え付きで無料プレイ",
        description: "子どもから大人まで楽しめる、答え付きのクリスマスなぞなぞ。ツリー、雪だるま、靴下などの「わたしは何でしょう？」が25問。ひとりでも家族でもオンラインでも。",
      },
      ko: {
        title: "크리스마스 수수께끼: 정답과 함께 무료로",
        description: "아이와 어른을 위한 크리스마스 수수께끼: 트리, 눈사람, 양말에 관한 '나는 누구일까?' 25개. 혼자, 가족과, 온라인으로.",
      },
    },
  },
  {
    id: "xmasquiz-emoji",
    parent: "xmasquiz",
    name: {
      en: "Christmas Emoji Quiz",
      es: "Quiz de emojis navideño",
      pt: "Quiz de emojis de Natal",
      tr: "Yılbaşı Emoji Yarışması",
      fr: "Quiz emoji de Noël",
      de: "Weihnachts-Emoji-Quiz",
      it: "Quiz emoji di Natale",
      pl: "Świąteczny quiz emoji",
      nl: "Kerst emoji quiz",
      sv: "Emojiquiz med jultema",
      ja: "クリスマス絵文字クイズ",
      ko: "크리스마스 이모지 퀴즈",
    },
    slug: {
      en: "christmas-emoji-quiz",
      es: "quiz-emojis-navidad",
      pt: "quiz-emoji-natal",
      tr: "yilbasi-emoji-yarismasi",
      fr: "quiz-emoji-noel",
      de: "weihnachts-emoji-quiz",
      it: "quiz-emoji-natale",
      pl: "swiateczny-quiz-emoji",
      nl: "kerst-emoji-quiz",
      sv: "emojiquiz-jul",
      ja: "christmas-emoji-quiz",
      ko: "christmas-emoji-quiz",
    },
    blurb: {
      en: "Guess the Christmas film or song from a few emojis.",
      es: "Adivina la película o canción navideña con unos pocos emojis.",
      pt: "Adivinhe o filme ou a música de Natal por alguns emojis.",
      tr: "Birkaç emojiden Noel filmini ya da şarkısını tahmin et.",
      fr: "Devinez le film ou la chanson de Noël à partir de quelques emojis.",
      de: "Errate den Weihnachtsfilm oder das Lied aus ein paar Emojis.",
      it: "Indovina il film o la canzone di Natale da poche emoji.",
      pl: "Zgadnij świąteczny film lub piosenkę z kilku emoji.",
      nl: "Raad de kerstfilm of het kerstlied aan de hand van een paar emoji.",
      sv: "Gissa julfilmen eller sången utifrån några emojis.",
      ja: "数個の絵文字から、クリスマス映画や曲を当てよう。",
      ko: "이모지 몇 개로 크리스마스 영화나 노래를 맞혀요.",
    },
    seo: {
      en: {
        title: "Christmas Emoji Quiz: Guess the Film or Song",
        description: "Christmas emoji quiz with answers: guess the Christmas movie or song from a few emojis. Free to play solo, with family or online.",
      },
      es: {
        title: "Quiz de emojis de Navidad: adivina el título",
        description: "Quiz de emojis navideño con respuestas: adivina la película o canción de Navidad por sus emojis. Gratis, solo, en familia u online.",
      },
      pt: {
        title: "Quiz de emojis de Natal: adivinhe o título",
        description: "Quiz de emojis de Natal com respostas: adivinhe o filme ou a música de Natal pelos emojis. Grátis, sozinho, em família ou online.",
      },
      tr: {
        title: "Yılbaşı Emoji Yarışması: filmi bul",
        description: "Cevaplı yılbaşı emoji yarışması: Noel filmini ya da şarkısını emojilerden tahmin et. Ücretsiz, tek başına, aileyle ya da çevrimiçi.",
      },
      fr: {
        title: "Quiz emoji de Noël : devinez le titre",
        description: "Quiz emoji de Noël avec réponses : devinez le film ou la chanson de Noël à partir des emojis. Gratuit, en solo, en famille ou en ligne.",
      },
      de: {
        title: "Weihnachts-Emoji-Quiz: Film oder Lied raten",
        description: "Weihnachts-Emoji-Quiz mit Lösungen: Errate den Weihnachtsfilm oder das Lied aus Emojis. Kostenlos allein, mit der Familie oder online.",
      },
      it: {
        title: "Quiz emoji di Natale: indovina il titolo",
        description: "Quiz emoji di Natale con risposte: indovina il film o la canzone di Natale dalle emoji. Gratis da solo, in famiglia o online.",
      },
      pl: {
        title: "Świąteczny quiz emoji: zgadnij tytuł",
        description: "Świąteczny quiz emoji z odpowiedziami: zgadnij film lub piosenkę po emoji. Za darmo solo, z rodziną albo online.",
      },
      nl: {
        title: "Kerst emoji quiz: raad de film of het lied",
        description: "Kerst emoji quiz met antwoorden: raad de kerstfilm of het kerstlied met een paar emoji. Gratis alleen, met familie of online te spelen.",
      },
      sv: {
        title: "Emojiquiz jul: Gissa film eller sång",
        description: "Emojiquiz om jul med svar: gissa julfilmen eller julsången utifrån några emojis. Gratis att spela själv, med familjen eller online.",
      },
      ja: {
        title: "クリスマス絵文字クイズ：映画や曲を当てよう",
        description: "答え付きのクリスマス絵文字クイズ。数個の絵文字からクリスマス映画や曲を当てよう。ひとりでも、家族とでも、オンラインでも無料で遊べます。",
      },
      ko: {
        title: "크리스마스 이모지 퀴즈: 영화나 노래 맞히기",
        description: "답이 있는 크리스마스 이모지 퀴즈: 이모지 몇 개를 보고 크리스마스 영화나 노래를 맞혀 보세요. 혼자, 가족과, 온라인으로 무료.",
      },
    },
  },
  {
    id: "bingo-christmas",
    parent: "bingo",
    name: {
      en: "Christmas Bingo",
      es: "Bingo de Navidad",
      pt: "Bingo de Natal",
      tr: "Yılbaşı Tombalası",
      fr: "Loto de Noël",
      de: "Weihnachtsbingo",
      it: "Tombola di Natale",
      pl: "Bingo świąteczne",
      nl: "Kerstbingo",
      sv: "Julbingo",
      ja: "クリスマスビンゴ",
      ko: "크리스마스 빙고",
    },
    slug: {
      en: "christmas-bingo",
      es: "bingo-de-navidad",
      pt: "bingo-de-natal",
      tr: "yilbasi-tombalasi",
      fr: "loto-de-noel",
      de: "weihnachtsbingo",
      it: "tombola-di-natale",
      pl: "bingo-swiateczne",
      nl: "kerstbingo",
      sv: "julbingo",
      ja: "christmas-bingo",
      ko: "christmas-bingo",
    },
    blurb: {
      en: "Bingo in Christmas colours: play online with family, or call a game at home with printable Christmas bingo cards.",
      es: "Bingo con colores navideños: juega online en familia o canta una partida en casa con cartones navideños para imprimir.",
      pt: "Bingo com cores de Natal: jogue online em família ou faça o sorteio em casa com cartelas de Natal para imprimir.",
      tr: "Yılbaşı renklerinde tombala: aileyle çevrimiçi oyna ya da evde yazdırılabilir kartlarla torbayı çek.",
      fr: "Le loto aux couleurs de Noël : en ligne en famille, ou un tirage à la maison avec des cartons de Noël à imprimer.",
      de: "Bingo in Weihnachtsfarben: online mit der Familie oder zu Hause mit Weihnachtsbingo-Karten zum Ausdrucken.",
      it: "La tombola con i colori del Natale: online con la famiglia o con il tabellone in casa e le cartelle da stampare.",
      pl: "Bingo w świątecznych kolorach: online z rodziną albo losowanie w domu z kartami do druku.",
      nl: "Bingo in kerstkleuren: speel online met familie, of doe thuis de bingo zelf met printbare kerstbingokaarten.",
      sv: "Bingo i julfärger: spela online med familjen, eller kör ett parti hemma med utskrivbara julbingobrickor.",
      ja: "クリスマスカラーのビンゴ。家族とオンラインで遊べるほか、印刷できるビンゴカードで自宅でも楽しめます。",
      ko: "크리스마스 색깔의 빙고: 가족과 온라인으로, 또는 인쇄 카드로 집에서.",
    },
    seo: {
      en: {
        title: "Christmas Bingo: Free Online and Printable",
        description: "Free Christmas bingo: play online with family or friends, or call a game at home with printable Christmas bingo cards. 75 or 90 balls, no sign-up.",
      },
      es: {
        title: "Bingo de Navidad: online y para imprimir",
        description: "Bingo navideño gratis: juega online con la familia o canta en casa con cartones de Navidad para imprimir. 90 o 75 bolas, sin registro.",
      },
      pt: {
        title: "Bingo de Natal: online e para imprimir",
        description: "Bingo de Natal grátis: jogue online com a família ou faça o sorteio em casa com cartelas de Natal para imprimir. 75 ou 90 bolas, sem cadastro.",
      },
      tr: {
        title: "Yılbaşı Tombalası: online ve yazdırılabilir",
        description: "Ücretsiz yılbaşı tombalası: aileyle çevrimiçi oyna ya da evde torbayı çekip tombala kartlarını yazdır. 90 top, üyelik yok.",
      },
      fr: {
        title: "Loto de Noël : en ligne et à imprimer",
        description: "Loto de Noël gratuit : jouez en ligne en famille ou faites le tirage à la maison avec des cartons de Noël à imprimer. 90 ou 75 boules.",
      },
      de: {
        title: "Weihnachtsbingo: online und zum Ausdrucken",
        description: "Kostenloses Weihnachtsbingo: online mit Familie und Freunden spielen oder zu Hause mit Weihnachtsbingo-Karten zum Ausdrucken ziehen.",
      },
      it: {
        title: "Tombola di Natale online e da stampare",
        description: "Tombola di Natale gratis: gioca online con la famiglia o fai il tabellone in casa con le cartelle da stampare. 90 numeri, senza registrazione.",
      },
      pl: {
        title: "Bingo świąteczne online i do druku",
        description: "Darmowe bingo świąteczne: graj online z rodziną albo losuj w domu i wydrukuj świąteczne karty do bingo. 90 lub 75 kul, bez rejestracji.",
      },
      nl: {
        title: "Kerstbingo: gratis online en printbaar",
        description: "Gratis kerstbingo: speel online met familie of vrienden, of trek thuis de nummers met printbare kerstbingokaarten. 75 of 90 ballen, zonder account.",
      },
      sv: {
        title: "Julbingo: Gratis online och utskrivbart",
        description: "Gratis julbingo: spela online med familj eller vänner, eller kör ett parti hemma med utskrivbara bingobrickor. 75 eller 90 kulor, ingen registrering.",
      },
      ja: {
        title: "クリスマスビンゴ：無料オンライン・印刷OK",
        description: "無料のクリスマスビンゴ。家族や友だちとオンラインで遊べるほか、印刷できるビンゴカードで自宅でも楽しめます。75球・90球に対応、登録不要。",
      },
      ko: {
        title: "크리스마스 빙고: 무료 온라인과 인쇄용",
        description: "무료 크리스마스 빙고: 가족이나 친구와 온라인으로, 또는 인쇄용 크리스마스 빙고 카드로 집에서 진행하세요. 75볼이나 90볼, 가입 없이.",
      },
    },
  },
  {
    id: "bingo-caller",
    parent: "bingo",
    name: {
      en: "Bingo Caller",
      es: "Cantor de bingo",
      pt: "Sorteador de bingo",
      tr: "Tombala Torbası",
      fr: "Tirage du loto",
      de: "Bingo-Ziehung",
      it: "Tabellone tombola",
      pl: "Losowanie bingo",
      nl: "Bingo nummergenerator",
      sv: "Bingogenerator",
      ja: "ビンゴ抽選機",
      ko: "빙고 진행기",
    },
    slug: {
      en: "bingo-caller",
      es: "cantor-de-bingo",
      pt: "sorteador-de-bingo",
      tr: "tombala-torbasi",
      fr: "tirage-loto",
      de: "bingo-ziehung",
      it: "tabellone-tombola",
      pl: "losowanie-bingo",
      nl: "bingo-nummer-generator",
      sv: "bingogenerator",
      ja: "bingo-chusenki",
      ko: "bingo-caller",
    },
    blurb: {
      en: "Draw the balls, show the board on a TV, read the numbers aloud and print cards for a game at home.",
      es: "Saca las bolas, muestra el tablero en la tele, lee los números en voz alta e imprime cartones.",
      pt: "Sorteie as bolas, mostre o painel na TV, leia os números em voz alta e imprima cartelas.",
      tr: "Topları çek, tabloyu TV'de göster, sayıları sesli okut ve kartları yazdır.",
      fr: "Tirez les boules, affichez le tableau sur la télé, lisez les numéros et imprimez des cartons.",
      de: "Kugeln ziehen, Tafel auf dem Fernseher zeigen, Zahlen vorlesen und Karten drucken.",
      it: "Estrai i numeri, mostra il tabellone sulla TV, leggili ad alta voce e stampa le cartelle.",
      pl: "Losuj kule, pokaż tablicę na telewizorze, czytaj liczby na głos i drukuj karty.",
      nl: "Trek de ballen, toon het bord op een tv, lees de nummers hardop voor en print kaarten voor een potje thuis.",
      sv: "Dra kulorna, visa brädet på tv:n, läs upp numren och skriv ut brickor för ett parti hemma.",
      ja: "ボールを引いて、番号をテレビに大きく表示。読み上げもでき、カードを印刷して自宅でビンゴができます。",
      ko: "공을 뽑고 TV에 판을 띄우고 숫자를 읽어 주고 집에서 할 카드를 인쇄해요.",
    },
    seo: {
      en: {
        title: "Bingo Caller: Free Online Number Generator",
        description: "Free online bingo caller: draw 75 or 90 balls, show every number on a board, read calls aloud and print bingo cards. For family, class and parties.",
      },
      es: {
        title: "Cantor de bingo online gratis",
        description: "Cantor de bingo gratis: saca 90 o 75 bolas, muestra cada número en el tablero, léelos en voz alta e imprime cartones. Para casa, clase y fiestas.",
      },
      pt: {
        title: "Sorteador de bingo online grátis",
        description: "Sorteador de bingo grátis: sorteie 75 ou 90 bolas, veja os números no painel, ouça em voz alta e imprima cartelas. Para casa, escola e festas.",
      },
      tr: {
        title: "Tombala torbası: online sayı çekme",
        description: "Ücretsiz online tombala torbası: 90 top çek, her sayıyı tabloda göster, sesli okut ve kart yazdır. Ev, sınıf ve yılbaşı partileri için.",
      },
      fr: {
        title: "Tirage du loto en ligne gratuit",
        description: "Tirage de loto gratuit : tirez 90 ou 75 boules, affichez chaque numéro sur le tableau, faites-les lire et imprimez des cartons. Pour la famille.",
      },
      de: {
        title: "Bingo-Ziehung online: Zahlen ziehen",
        description: "Kostenlose Bingo-Ziehung: 90 oder 75 Kugeln ziehen, jede Zahl auf der Tafel zeigen, vorlesen lassen und Karten drucken. Für Familie und Schule.",
      },
      it: {
        title: "Tabellone tombola online gratis",
        description: "Tabellone della tombola gratis: estrai i 90 numeri, vedili sul tabellone, falli leggere ad alta voce e stampa le cartelle. Per Natale in famiglia.",
      },
      pl: {
        title: "Losowanie bingo online za darmo",
        description: "Darmowe losowanie bingo: losuj 90 lub 75 kul, pokaż każdą liczbę na tablicy, czytaj je na głos i drukuj karty. Dla rodziny, klasy i imprez.",
      },
      nl: {
        title: "Bingo nummergenerator: gratis online trekker",
        description: "Gratis online bingo nummergenerator: trek 75 of 90 ballen, toon het bord, laat de nummers voorlezen en print kaarten. Voor thuis, school en feestjes.",
      },
      sv: {
        title: "Bingogenerator: Gratis nummerdragning online",
        description: "Gratis bingogenerator online: dra 75 eller 90 kulor, visa alla nummer på en tavla, läs upp dragningen och skriv ut brickor. För familj, klass och fest.",
      },
      ja: {
        title: "ビンゴ抽選機：無料オンライン番号ジェネレーター",
        description: "無料のオンラインビンゴ抽選機。75球または90球を引いて、番号を一覧表示、読み上げ、ビンゴカードの印刷もできます。家族、教室、パーティーに。",
      },
      ko: {
        title: "빙고 진행기: 무료 온라인 번호 뽑기",
        description: "무료 온라인 빙고 진행기: 75볼이나 90볼을 뽑고 모든 숫자를 판에 보여 주고 소리 내어 읽고 빙고 카드를 인쇄해요. 가족, 교실, 파티용.",
      },
    },
  },
  {
    "id": "scramble-christmas",
    "parent": "scramble",
    "name": {
      "en": "Christmas Word Scramble",
      "es": "Palabras desordenadas de Navidad",
      "pt": "Palavras embaralhadas de Natal",
      "tr": "Yılbaşı Anagramları",
      "fr": "Mots mélangés de Noël",
      "de": "Weihnachts-Buchstabensalat",
      "it": "Parole mescolate di Natale",
      "pl": "Świąteczne anagramy",
      nl: "Kerstanagram",
      sv: "Julanagram",
      ja: "クリスマスアナグラム",
      ko: "크리스마스 단어 퍼즐"
    },
    "slug": {
      "en": "christmas-word-scramble",
      "es": "palabras-desordenadas-de-navidad",
      "pt": "palavras-embaralhadas-de-natal",
      "tr": "yilbasi-anagramlari",
      "fr": "mots-melanges-de-noel",
      "de": "weihnachts-buchstabensalat",
      "it": "parole-mescolate-di-natale",
      "pl": "swiateczne-anagramy",
      nl: "kerst-anagram",
      sv: "julanagram",
      ja: "christmas-anagram",
      ko: "christmas-word-scramble"
    },
    "blurb": {
      "en": "Unscramble SLEIGH, TINSEL and CANDYCANE: Christmas, winter, food and workshop words.",
      "es": "Ordena RENO, TURRON y VILLANCICO: palabras de Navidad, invierno, comida y juguetes.",
      "pt": "Desembaralhe RENA, PANETONE e PRESEPIO: palavras de Natal, inverno, ceia e brinquedos.",
      "tr": "KIZAK, KESTANE ve HEDİYE'yi çöz: yılbaşı, kış, sofra ve oyuncak kelimeleri.",
      "fr": "Remettez en ordre SAPIN, BUCHE et TRAINEAU : mots de Noël, d'hiver, du réveillon et de jouets.",
      "de": "Bring SCHLITTEN, STOLLEN und KRIPPE in Ordnung: Wörter zu Weihnachten, Winter, Essen und Werkstatt.",
      "it": "Riordina SLITTA, PANETTONE e PRESEPE: parole di Natale, inverno, cenone e giocattoli.",
      "pl": "Ułóż SANIE, KARP i CHOINKA: słowa o świętach, zimie, Wigilii i zabawkach.",
      nl: "Zet de letters goed voor ARRENSLEE, SLINGER en SUIKERSTOK: woorden over kerst, winter, eten en de werkplaats.",
      sv: "Reda ut SLÄDE, GLITTER och POLKAGRIS: ord om jul, vinter, mat och tomteverkstaden.",
      ja: "文字を並べ替えて、トナカイ、ツリー、サンタクロースなどを当てよう。クリスマス、冬、食べ物、工房のことば。",
      ko: "썰매, 반짝이, 지팡이 사탕을 맞춰요: 크리스마스, 겨울, 음식, 작업장 단어."
    },
    "seo": {
      "en": {
        "title": "Christmas Word Scramble: Free Online Game",
        "description": "Free Christmas word scramble online: unscramble Santa, sleigh, tinsel and candy cane in Easy, Medium and Hard. New puzzle every game, no printing."
      },
      "es": {
        "title": "Palabras desordenadas de Navidad online",
        "description": "Juego gratis de palabras desordenadas de Navidad: ordena reno, turrón y villancico en fácil, medio y difícil. Un reto nuevo en cada partida."
      },
      "pt": {
        "title": "Palavras embaralhadas de Natal online",
        "description": "Jogo grátis de palavras embaralhadas de Natal: desembaralhe rena, panetone e presépio no fácil, médio e difícil. Um desafio novo a cada jogo."
      },
      "tr": {
        "title": "Yılbaşı Anagramları: ücretsiz kelime oyunu",
        "description": "Ücretsiz yılbaşı anagramları: Noel Baba, kızak, kestane ve hediye kelimelerini kolay, orta ve zor seviyede çöz. Her oyunda yeni bir bulmaca."
      },
      "fr": {
        "title": "Mots mélangés de Noël : jeu gratuit en ligne",
        "description": "Jeu gratuit de mots mélangés de Noël : remettez en ordre sapin, bûche et traîneau en facile, moyen et difficile. Une nouvelle énigme à chaque partie."
      },
      "de": {
        "title": "Weihnachts-Buchstabensalat online spielen",
        "description": "Kostenloser Weihnachts-Buchstabensalat: Bring Schlitten, Stollen und Krippe in leicht, mittel und schwer in Ordnung. Jedes Spiel ein neues Rätsel."
      },
      "it": {
        "title": "Parole mescolate di Natale: gioco online",
        "description": "Gioco gratis di parole mescolate di Natale: riordina slitta, panettone e presepe in facile, medio e difficile. Un gioco nuovo a ogni partita."
      },
      "pl": {
        "title": "Świąteczne anagramy: gra online za darmo",
        "description": "Darmowe świąteczne anagramy: ułóż sanie, karpia i choinkę na poziomie łatwym, średnim i trudnym. Nowa łamigłówka w każdej grze."
      },
      nl: {
        "title": "Kerst anagram: gratis online spel",
        "description": "Gratis kerst anagram online: los de kerstman, arrenslee, slinger en suikerstok op in Makkelijk, Gemiddeld en Moeilijk. Elke keer nieuw, zonder printen."
      },
      sv: {
        "title": "Julanagram: Gratis spel online",
        "description": "Gratis julanagram online: reda ut tomte, släde, glitter och polkagris på Lätt, Medel och Svår. Nytt pussel varje spel, ingen utskrift."
      },
      ja: {
        "title": "クリスマスアナグラム：無料オンラインゲーム",
        "description": "無料のクリスマスアナグラム。サンタ、ソリ、モール、キャンディケインなどを、かんたん・ふつう・むずかしいで並べ替えよう。毎回新しいパズルで印刷不要。"
      },
      ko: {
        "title": "크리스마스 단어 퍼즐: 무료 온라인 게임",
        "description": "무료 크리스마스 단어 퍼즐: 쉬움, 보통, 어려움에서 산타, 썰매, 반짝이, 지팡이 사탕을 맞춰 보세요. 매번 새 퍼즐, 인쇄 필요 없어요."
      }
    }
  },
  {
    "id": "hopsketch-christmas",
    "parent": "hopsketch",
    "name": {
      "en": "Christmas Drawing Game",
      "es": "Juego de dibujar de Navidad",
      "pt": "Jogo de desenhar de Natal",
      "tr": "Yılbaşı Çiz ve Bil",
      "fr": "Jeu de dessin de Noël",
      "de": "Weihnachts-Zeichenspiel",
      "it": "Gioco di disegno di Natale",
      "pl": "Świąteczna gra w rysowanie",
      nl: "Kerst tekenspel",
      sv: "Rita och gissa: Jul",
      ja: "クリスマスお絵かきクイズ",
      ko: "크리스마스 그림 맞추기"
    },
    "slug": {
      "en": "christmas-drawing-game",
      "es": "juego-de-dibujar-navidad",
      "pt": "jogo-de-desenhar-natal",
      "tr": "yilbasi-ciz-ve-bil",
      "fr": "jeu-de-dessin-noel",
      "de": "weihnachts-zeichenspiel",
      "it": "gioco-disegno-natale",
      "pl": "swiateczna-gra-w-rysowanie",
      nl: "kerst-tekenspel",
      sv: "rita-och-gissa-jul",
      ja: "christmas-oekaki-quiz",
      ko: "christmas-drawing-game"
    },
    "blurb": {
      "en": "Draw a reindeer, a snow globe or Santa stuck in the chimney while everyone guesses. 2–8 players.",
      "es": "Dibuja un reno, una bola de nieve o a Papá Noel en la chimenea mientras los demás adivinan. 2–8 jugadores.",
      "pt": "Desenhe uma rena, um globo de neve ou o Papai Noel na chaminé enquanto os outros adivinham. 2–8 jogadores.",
      "tr": "Bir geyik, bir kar küresi ya da bacada sıkışan Noel Baba'yı çiz, diğerleri tahmin etsin. 2–8 oyuncu.",
      "fr": "Dessinez un renne, une boule à neige ou le Père Noël coincé dans la cheminée pendant que les autres devinent. 2 à 8 joueurs.",
      "de": "Zeichne ein Rentier, eine Schneekugel oder den Weihnachtsmann im Kamin, die anderen raten. 2–8 Spieler.",
      "it": "Disegna una renna, una palla di neve o Babbo Natale nel camino mentre gli altri indovinano. 2–8 giocatori.",
      "pl": "Narysuj renifera, śnieżną kulę albo Mikołaja w kominie, a reszta zgaduje. 2–8 graczy.",
      nl: "Teken een rendier, een sneeuwbol of de kerstman die vastzit in de schoorsteen terwijl iedereen raadt. 2–8 spelers.",
      sv: "Rita en ren, en snöglob eller tomten som fastnat i skorstenen medan alla gissar. 2–8 spelare.",
      ja: "トナカイやスノードーム、煙突に詰まったサンタを描いて、みんなで当てよう。2〜8人で遊べます。",
      ko: "순록, 스노볼, 굴뚝에 낀 산타를 그리면 모두가 맞혀요. 2–8인."
    },
    "seo": {
      "en": {
        "title": "Christmas Drawing Game: Draw and Guess Online",
        "description": "Free Christmas drawing game: one draws Christmas words, everyone guesses. Play online with family or pass one phone round. 2 to 8 players."
      },
      "es": {
        "title": "Juego de dibujar de Navidad: dibuja y adivina",
        "description": "Juego gratis de dibujar y adivinar palabras navideñas: uno dibuja y los demás adivinan. Online con la familia o en un solo móvil. De 2 a 8 jugadores."
      },
      "pt": {
        "title": "Jogo de desenhar de Natal: desenhe e adivinhe",
        "description": "Jogo grátis de desenhar e adivinhar palavras de Natal: um desenha e os outros adivinham. Online com a família ou num só celular. De 2 a 8 jogadores."
      },
      "tr": {
        "title": "Yılbaşı Çiz ve Bil: çevrimiçi çizim oyunu",
        "description": "Ücretsiz yılbaşı çizim oyunu: biri yılbaşı kelimelerini çizer, herkes tahmin eder. Aileyle çevrimiçi ya da tek telefonda oynayın. 2–8 oyuncu."
      },
      "fr": {
        "title": "Jeu de dessin de Noël : dessine et devine",
        "description": "Jeu gratuit de dessin de Noël : l'un dessine des mots de Noël, les autres devinent. En ligne en famille ou sur un seul téléphone. De 2 à 8 joueurs."
      },
      "de": {
        "title": "Weihnachts-Zeichenspiel: zeichnen und raten",
        "description": "Kostenloses Weihnachts-Zeichenspiel: Einer zeichnet Weihnachtswörter, alle raten. Online mit der Familie oder an einem Handy. 2 bis 8 Spieler."
      },
      "it": {
        "title": "Gioco di disegno di Natale: disegna e indovina",
        "description": "Gioco gratis di disegno di Natale: uno disegna parole di Natale, gli altri indovinano. Online con la famiglia o su un telefono. Da 2 a 8 giocatori."
      },
      "pl": {
        "title": "Świąteczna gra w rysowanie i zgadywanie",
        "description": "Darmowa świąteczna gra w rysowanie: jedna osoba rysuje świąteczne słowa, reszta zgaduje. Online z rodziną albo na jednym telefonie. 2–8 graczy."
      },
      nl: {
        "title": "Kerst tekenspel: online tekenen en raden",
        "description": "Gratis kerst tekenspel: één speler tekent kerstwoorden, de rest raadt. Speel online met familie of geef één telefoon door. 2 tot 8 spelers."
      },
      sv: {
        "title": "Rita och gissa jul: Spela online",
        "description": "Gratis julritspel: en ritar julord, alla andra gissar. Spela online med familjen eller skicka runt en telefon. 2 till 8 spelare."
      },
      ja: {
        "title": "クリスマスお絵かきクイズ：オンラインで描いて当てる",
        "description": "無料のクリスマスお絵かきクイズ。ひとりがクリスマスのお題を描き、みんなで当てます。家族とオンラインで、または1台のスマホを回して。2〜8人。"
      },
      ko: {
        "title": "크리스마스 그림 맞추기: 온라인 그림 퀴즈",
        "description": "무료 크리스마스 그림 게임: 한 명이 크리스마스 단어를 그리면 모두가 맞혀요. 가족과 온라인으로, 또는 폰 하나를 돌려 가며. 2~8인."
      }
    }
  },
  {
    "id": "solitaire-christmas",
    "parent": "solitaire",
    "name": {
      "en": "Christmas Solitaire",
      "es": "Solitario de Navidad",
      "pt": "Paciência de Natal",
      "tr": "Yılbaşı Solitaire",
      "fr": "Solitaire de Noël",
      "de": "Weihnachts-Solitär",
      "it": "Solitario di Natale",
      "pl": "Pasjans świąteczny",
      nl: "Kerst patience",
      sv: "Julpatiens",
      ja: "クリスマスソリティア",
      ko: "크리스마스 솔리테어"
    },
    "slug": {
      "en": "christmas-solitaire",
      "es": "solitario-de-navidad",
      "pt": "paciencia-de-natal",
      "tr": "yilbasi-solitaire",
      "fr": "solitaire-de-noel",
      "de": "weihnachts-solitaer",
      "it": "solitario-di-natale",
      "pl": "pasjans-swiateczny",
      nl: "kerst-patience",
      sv: "julpatiens",
      ja: "christmas-solitaire",
      ko: "christmas-solitaire"
    },
    "blurb": {
      "en": "Klondike on a snowy pine table with gift-wrapped card backs. Easy, Medium and Hard.",
      "es": "Solitario clásico en una mesa navideña con dorsos envueltos para regalo. Fácil, medio y difícil.",
      "pt": "Paciência clássica numa mesa de Natal com versos embrulhados para presente. Fácil, médio e difícil.",
      "tr": "Karlı yılbaşı masasında, hediye paketi arkalıklı kartlarla klasik Klondike. Kolay, orta ve zor.",
      "fr": "Le Klondike sur une table de Noël, avec des dos de cartes emballés comme des cadeaux. Facile, moyen et difficile.",
      "de": "Klondike auf einem weihnachtlichen Tisch mit Kartenrücken im Geschenkpapier. Leicht, mittel und schwer.",
      "it": "Il solitario Klondike su un tavolo di Natale, con dorsi incartati come regali. Facile, medio e difficile.",
      "pl": "Klasyczny pasjans na świątecznym stole, z rewersami jak zapakowane prezenty. Łatwy, średni i trudny.",
      nl: "Klondike op een besneeuwde dennenhouten tafel met kaartruggen als cadeaupapier. Makkelijk, Gemiddeld en Moeilijk.",
      sv: "Klondike på ett snöigt furubord med inslagna kortbaksidor. Lätt, Medel och Svår.",
      ja: "雪の積もった松のテーブルで遊ぶクロンダイク。カードの裏はプレゼント柄。かんたん・ふつう・むずかしい。",
      ko: "눈 덮인 소나무 테이블과 선물 포장 카드 뒷면의 클론다이크. 쉬움, 보통, 어려움."
    },
    "seo": {
      "en": {
        "title": "Christmas Solitaire: Free Klondike Card Game",
        "description": "Play Christmas Solitaire free online: classic Klondike on a snowy pine table with gift-wrapped card backs. Easy, Medium and Hard, no download."
      },
      "es": {
        "title": "Solitario de Navidad gratis online",
        "description": "Juega gratis al solitario de Navidad: el Klondike de siempre en una mesa navideña con dorsos envueltos para regalo. Fácil, medio y difícil."
      },
      "pt": {
        "title": "Paciência de Natal grátis online",
        "description": "Jogue grátis a Paciência de Natal: a paciência clássica numa mesa natalina com versos embrulhados para presente. Fácil, médio e difícil."
      },
      "tr": {
        "title": "Yılbaşı Solitaire: ücretsiz kart oyunu",
        "description": "Yılbaşı Solitaire'i ücretsiz oyna: karlı bir yılbaşı masasında, hediye paketi arkalıklı kartlarla klasik Klondike. Kolay, orta ve zor."
      },
      "fr": {
        "title": "Solitaire de Noël gratuit en ligne",
        "description": "Jouez gratuitement au Solitaire de Noël : le Klondike classique sur une table de Noël, avec des dos de cartes emballés comme des cadeaux."
      },
      "de": {
        "title": "Weihnachts-Solitär kostenlos spielen",
        "description": "Weihnachts-Solitär kostenlos online: das klassische Klondike auf einem weihnachtlichen Tisch mit Kartenrücken im Geschenkpapier."
      },
      "it": {
        "title": "Solitario di Natale gratis online",
        "description": "Gioca gratis al Solitario di Natale: il Klondike classico su un tavolo natalizio, con i dorsi delle carte incartati come regali. Facile, medio e difficile."
      },
      "pl": {
        "title": "Pasjans świąteczny online za darmo",
        "description": "Zagraj za darmo w pasjans świąteczny: klasyczny Klondike na świątecznym stole, z rewersami kart jak zapakowane prezenty. Trzy poziomy."
      },
      nl: {
        "title": "Kerst patience: gratis Klondike kaartspel",
        "description": "Speel kerst patience gratis online: klassieke Klondike op een besneeuwde tafel met kaartruggen als cadeaupapier. Makkelijk tot Moeilijk, geen download."
      },
      sv: {
        "title": "Julpatiens: Gratis kortspel online",
        "description": "Spela julpatiens gratis online: klassisk patiens på ett snöigt furubord med kortbaksidor som julklappar. Lätt, Medel och Svår, ingen nedladdning."
      },
      ja: {
        "title": "クリスマスソリティア：無料クロンダイク",
        "description": "クリスマスソリティアを無料でオンラインプレイ。雪の松テーブルで遊ぶ定番のクロンダイクです。カードの裏はプレゼント柄。3段階の難易度、ダウンロード不要。"
      },
      ko: {
        "title": "크리스마스 솔리테어: 무료 클론다이크 카드게임",
        "description": "크리스마스 솔리테어를 무료로: 눈 덮인 소나무 테이블과 선물 포장 카드 뒷면의 고전 클론다이크. 쉬움, 보통, 어려움, 설치 없이."
      }
    }
  },
  {
    "id": "mahjong-christmas",
    "parent": "mahjong",
    "name": {
      "en": "Christmas Mahjong",
      "es": "Mahjong de Navidad",
      "pt": "Mahjong de Natal",
      "tr": "Yılbaşı Mahjong",
      "fr": "Mahjong de Noël",
      "de": "Weihnachts-Mahjong",
      "it": "Mahjong di Natale",
      "pl": "Mahjong świąteczny",
      nl: "Kerst mahjong",
      sv: "Julmahjong",
      ja: "クリスマス麻雀ソリティア",
      ko: "크리스마스 마작"
    },
    "slug": {
      "en": "christmas-mahjong",
      "es": "mahjong-de-navidad",
      "pt": "mahjong-de-natal",
      "tr": "yilbasi-mahjong",
      "fr": "mahjong-de-noel",
      "de": "weihnachts-mahjong",
      "it": "mahjong-di-natale",
      "pl": "mahjong-swiateczny",
      nl: "kerst-mahjong",
      sv: "julmahjong",
      ja: "christmas-mahjong-solitaire",
      ko: "christmas-mahjong"
    },
    "blurb": {
      "en": "Mahjong solitaire stacked as a Christmas tree, with a star on top. Clear it pair by pair.",
      "es": "Mahjong solitario apilado en forma de árbol de Navidad, con estrella en la punta.",
      "pt": "Mahjong solitário empilhado em forma de árvore de Natal, com estrela no topo.",
      "tr": "Yılbaşı ağacı gibi dizilmiş, tepesinde yıldızlı mahjong solitaire.",
      "fr": "Le mahjong solitaire empilé en sapin de Noël, avec une étoile au sommet.",
      "de": "Mahjong-Solitär als Weihnachtsbaum gestapelt, mit Stern auf der Spitze.",
      "it": "Mahjong solitario impilato come un albero di Natale, con la stella in cima.",
      "pl": "Mahjong solitaire ułożony w choinkę, z gwiazdą na czubku.",
      nl: "Mahjong solitaire opgestapeld als kerstboom, met een ster erbovenop. Haal het paar voor paar weg.",
      sv: "Mahjong staplad som en julgran med en stjärna överst. Rensa brädet par för par.",
      ja: "クリスマスツリーの形に積まれた麻雀ソリティア。てっぺんには星。ペアを消していこう。",
      ko: "크리스마스트리 모양으로 쌓고 꼭대기에 별을 단 마작 솔리테어. 짝을 지어 비워요."
    },
    "seo": {
      "en": {
        "title": "Christmas Mahjong: Free Christmas Tree Puzzle",
        "description": "Play Christmas Mahjong free online: mahjong solitaire tiles stacked as a Christmas tree with a star on top. Match pairs in Easy, Medium and Hard."
      },
      "es": {
        "title": "Mahjong de Navidad gratis online",
        "description": "Juega gratis al Mahjong de Navidad: fichas de mahjong solitario apiladas como un árbol de Navidad con estrella. Empareja en fácil, medio y difícil."
      },
      "pt": {
        "title": "Mahjong de Natal grátis online",
        "description": "Jogue grátis o Mahjong de Natal: peças de mahjong solitário empilhadas como uma árvore de Natal com estrela. Forme pares no fácil, médio e difícil."
      },
      "tr": {
        "title": "Yılbaşı Mahjong: ücretsiz oyna",
        "description": "Yılbaşı Mahjong'u ücretsiz oyna: tepesinde yıldız olan bir yılbaşı ağacı gibi dizilmiş taşlar. Kolay, orta ve zor seviyede eşleri bul."
      },
      "fr": {
        "title": "Mahjong de Noël gratuit en ligne",
        "description": "Jouez gratuitement au Mahjong de Noël : des tuiles de mahjong solitaire empilées en sapin de Noël avec une étoile. Facile, moyen et difficile."
      },
      "de": {
        "title": "Weihnachts-Mahjong kostenlos spielen",
        "description": "Weihnachts-Mahjong kostenlos online: Mahjong-Steine als Weihnachtsbaum gestapelt, mit Stern auf der Spitze. Paare finden in leicht, mittel, schwer."
      },
      "it": {
        "title": "Mahjong di Natale gratis online",
        "description": "Gioca gratis al Mahjong di Natale: tessere di mahjong solitario impilate come un albero di Natale con la stella. Coppie in facile, medio e difficile."
      },
      "pl": {
        "title": "Mahjong świąteczny online za darmo",
        "description": "Zagraj za darmo w mahjong świąteczny: kamienie ułożone w choinkę z gwiazdą na czubku. Szukaj par na poziomie łatwym, średnim i trudnym."
      },
      nl: {
        "title": "Kerst mahjong: gratis kerstboompuzzel",
        "description": "Speel kerst mahjong gratis online: mahjongstenen opgestapeld als kerstboom met een ster erop. Vind paren in Makkelijk, Gemiddeld en Moeilijk."
      },
      sv: {
        "title": "Julmahjong: Gratis pussel med julgran",
        "description": "Spela julmahjong gratis online: brickor staplade som en julgran med en stjärna i toppen. Para ihop brickor på Lätt, Medel och Svår."
      },
      ja: {
        "title": "クリスマス麻雀ソリティア：無料ツリーパズル",
        "description": "無料のクリスマス麻雀ソリティア。ツリーの形に積まれた牌、てっぺんには星。かんたん・ふつう・むずかしいでペアを合わせよう。"
      },
      ko: {
        "title": "크리스마스 마작: 무료 크리스마스트리 퍼즐",
        "description": "크리스마스 마작을 무료로: 꼭대기에 별을 단 크리스마스트리 모양 마작 솔리테어. 쉬움, 보통, 어려움에서 짝을 맞춰요."
      }
    }
  },
  {
    "id": "jigsaw-christmas",
    "parent": "jigsaw",
    "name": {
      "en": "Christmas Jigsaw Puzzles",
      "es": "Puzzles de Navidad",
      "pt": "Quebra-cabeça de Natal",
      "tr": "Yılbaşı Yapbozu",
      "fr": "Puzzles de Noël",
      "de": "Weihnachtspuzzle",
      "it": "Puzzle di Natale",
      "pl": "Puzzle świąteczne",
      nl: "Kerst legpuzzels",
      sv: "Julpussel",
      ja: "クリスマスジグソーパズル",
      ko: "크리스마스 직소퍼즐"
    },
    "slug": {
      "en": "christmas-jigsaw-puzzles",
      "es": "puzzles-de-navidad",
      "pt": "quebra-cabeca-de-natal",
      "tr": "yilbasi-yapbozu",
      "fr": "puzzles-de-noel",
      "de": "weihnachtspuzzle",
      "it": "puzzle-di-natale",
      "pl": "puzzle-swiateczne",
      nl: "kerst-legpuzzels",
      sv: "julpussel",
      ja: "christmas-jigsaw-puzzle",
      ko: "christmas-jigsaw-puzzles"
    },
    "blurb": {
      "en": "Eight classic Christmas paintings as jigsaws: Bruegel's hunters, a Vienna Christmas market, Silent Night and more.",
      "es": "Ocho cuadros navideños clásicos en puzzle: los cazadores de Bruegel, un mercado navideño en Viena y más.",
      "pt": "Oito pinturas clássicas de Natal em quebra-cabeça: os caçadores de Bruegel, uma feira de Natal em Viena e mais.",
      "tr": "Sekiz klasik yılbaşı tablosu yapboz oldu: Bruegel'in avcıları, Viyana'da bir Noel pazarı ve dahası.",
      "fr": "Huit tableaux de Noël classiques en puzzle : les chasseurs de Bruegel, un marché de Noël à Vienne et plus.",
      "de": "Acht klassische Weihnachtsgemälde als Puzzle: Bruegels Jäger, ein Wiener Christkindlmarkt, Stille Nacht und mehr.",
      "it": "Otto dipinti natalizi classici in puzzle: i cacciatori di Bruegel, un mercatino di Natale a Vienna e altro.",
      "pl": "Osiem klasycznych obrazów świątecznych jako puzzle: myśliwi Bruegla, jarmark w Wiedniu, Cicha noc i inne.",
      nl: "Acht klassieke kerstschilderijen als legpuzzel: Bruegels jagers, een Weense kerstmarkt, Stille Nacht en meer.",
      sv: "Åtta klassiska julmålningar som pussel: Bruegels jägare, en julmarknad i Wien, Stilla natt och mer.",
      ja: "ブリューゲルの狩人、ウィーンのクリスマスマーケット、きよしこの夜など、名画8点をジグソーパズルで。",
      ko: "크리스마스 명화 여덟 점을 직소퍼즐로: 브뤼헐의 사냥꾼, 빈의 크리스마스 시장, 고요한 밤 등."
    },
    "seo": {
      "en": {
        "title": "Christmas Jigsaw Puzzles: Free Online",
        "description": "Free Christmas jigsaw puzzles online: eight classic Christmas and winter paintings, from Bruegel to a Vienna Christmas market. Easy to Hard, no download."
      },
      "es": {
        "title": "Puzzles de Navidad gratis online",
        "description": "Puzzles de Navidad gratis: ocho cuadros clásicos de Navidad e invierno, de Bruegel a un mercado navideño en Viena. De fácil a difícil, sin descargas."
      },
      "pt": {
        "title": "Quebra-cabeça de Natal online grátis",
        "description": "Quebra-cabeça de Natal grátis: oito pinturas clássicas de Natal e inverno, de Bruegel a uma feira de Natal em Viena. Do fácil ao difícil, sem download."
      },
      "tr": {
        "title": "Yılbaşı Yapbozu: ücretsiz online yapboz",
        "description": "Ücretsiz yılbaşı yapbozları: Bruegel'den Viyana'daki bir Noel pazarına sekiz klasik kış ve yılbaşı tablosu. Kolaydan zora, indirme yok."
      },
      "fr": {
        "title": "Puzzles de Noël gratuits en ligne",
        "description": "Puzzles de Noël gratuits en ligne : huit tableaux classiques de Noël et d'hiver, de Bruegel à un marché de Noël à Vienne. Du facile au difficile."
      },
      "de": {
        "title": "Weihnachtspuzzle kostenlos online",
        "description": "Kostenlose Weihnachtspuzzle online: acht klassische Weihnachts- und Wintergemälde, von Bruegel bis zum Wiener Christkindlmarkt. Leicht bis schwer."
      },
      "it": {
        "title": "Puzzle di Natale gratis online",
        "description": "Puzzle di Natale gratis online: otto dipinti classici di Natale e d'inverno, da Bruegel a un mercatino di Natale a Vienna. Da facile a difficile."
      },
      "pl": {
        "title": "Puzzle świąteczne online za darmo",
        "description": "Darmowe puzzle świąteczne online: osiem klasycznych obrazów zimowych i świątecznych, od Bruegla po jarmark w Wiedniu. Od łatwych do trudnych."
      },
      nl: {
        "title": "Kerst legpuzzels: gratis online",
        "description": "Gratis kerst legpuzzels online: acht klassieke kerst- en winterschilderijen, van Bruegel tot een Weense kerstmarkt. Makkelijk tot Moeilijk, geen download."
      },
      sv: {
        "title": "Julpussel: Gratis pussel online",
        "description": "Gratis julpussel online: åtta klassiska jul- och vintermålningar, från Bruegel till en julmarknad i Wien. Från lätt till svårt, ingen nedladdning."
      },
      ja: {
        "title": "クリスマスジグソーパズル：無料オンライン",
        "description": "無料のクリスマスジグソーパズル。ブリューゲルからウィーンのクリスマスマーケットまで、クリスマスと冬の名画8点。かんたんからむずかしいまで、ダウンロード不要。"
      },
      ko: {
        "title": "크리스마스 직소퍼즐: 무료 온라인",
        "description": "무료 크리스마스 직소퍼즐: 브뤼헐부터 빈의 크리스마스 시장까지 크리스마스와 겨울 명화 여덟 점. 쉬움부터 어려움까지, 설치 없이."
      }
    }
  },
  {
    "id": "crossword-christmas",
    "parent": "crossword",
    "name": {
      "en": "Christmas Crossword",
      "es": "Crucigrama de Navidad",
      "pt": "Cruzadinha de Natal",
      "tr": "Yılbaşı Bulmacası",
      "fr": "Mots croisés de Noël",
      "de": "Weihnachts-Kreuzworträtsel",
      "it": "Cruciverba di Natale",
      "pl": "Świąteczna krzyżówka",
      nl: "Kerst kruiswoordpuzzel",
      sv: "Julkorsord",
      ja: "クリスマスクロスワード",
      ko: "크리스마스 십자말풀이"
    },
    "slug": {
      "en": "christmas-crossword",
      "es": "crucigrama-de-navidad",
      "pt": "cruzadinha-de-natal",
      "tr": "yilbasi-bulmacasi",
      "fr": "mots-croises-de-noel",
      "de": "weihnachts-kreuzwortraetsel",
      "it": "cruciverba-di-natale",
      "pl": "swiateczna-krzyzowka",
      nl: "kerst-kruiswoordpuzzel",
      sv: "julkorsord",
      ja: "christmas-crossword",
      ko: "christmas-crossword"
    },
    "blurb": {
      "en": "Free Christmas crosswords: reindeer, carols, mistletoe and more, a new grid every round.",
      "es": "Crucigramas de Navidad gratis: renos, villancicos, turrón y más, con una cuadrícula nueva en cada ronda.",
      "pt": "Cruzadinhas de Natal grátis: renas, presépio, panetone e mais, com uma grade nova a cada rodada.",
      "tr": "Ücretsiz yılbaşı bulmacaları: kızak, hediye, kestane ve dahası, her turda yeni bir bulmaca.",
      "fr": "Mots croisés de Noël gratuits : rennes, crèche, bûche et plus, une nouvelle grille à chaque partie.",
      "de": "Kostenlose Weihnachts-Kreuzworträtsel: Rentier, Krippe, Lebkuchen und mehr, jede Runde ein neues Gitter.",
      "it": "Cruciverba di Natale gratis: renne, presepe, panettone e altro, una griglia nuova a ogni partita.",
      "pl": "Darmowe świąteczne krzyżówki: renifer, opłatek, kolęda i więcej, w każdej rundzie nowa krzyżówka.",
      nl: "Gratis kerst kruiswoordpuzzels: rendieren, kerstliedjes, maretak en meer, elke ronde een nieuw rooster.",
      sv: "Gratis julkorsord: renar, julsånger, mistel och mer, ett nytt rutnät varje runda.",
      ja: "無料のクリスマスクロスワード。トナカイ、キャロル、ヤドリギなど。毎回新しい盤面で遊べます。",
      ko: "무료 크리스마스 십자말풀이: 순록, 캐럴, 겨우살이 등, 라운드마다 새 판."
    },
    "seo": {
      "en": {
        "title": "Christmas Crossword: Free Online Puzzles",
        "description": "Free Christmas crossword puzzles online: Santa, reindeer, carols and mistletoe clues in a new grid every round. Easy to Hard, no sign-up, no download."
      },
      "es": {
        "title": "Crucigrama de Navidad gratis online",
        "description": "Crucigramas de Navidad gratis online: pistas de renos, villancicos, turrón y Reyes Magos en una cuadrícula nueva cada ronda. De fácil a difícil."
      },
      "pt": {
        "title": "Cruzadinha de Natal online grátis",
        "description": "Cruzadinhas de Natal grátis online: dicas de renas, presépio, panetone e ceia numa grade nova a cada rodada. Do fácil ao difícil, sem cadastro."
      },
      "tr": {
        "title": "Yılbaşı Bulmacası: ücretsiz online",
        "description": "Ücretsiz online yılbaşı bulmacaları: kızak, hediye, kestane ve kış ipuçlarıyla her turda yeni bir bulmaca. Kolaydan zora, üyelik yok."
      },
      "fr": {
        "title": "Mots croisés de Noël gratuits en ligne",
        "description": "Mots croisés de Noël gratuits en ligne : rennes, crèche, bûche et chants de Noël dans une nouvelle grille à chaque partie. Du facile au difficile."
      },
      "de": {
        "title": "Weihnachts-Kreuzworträtsel kostenlos",
        "description": "Kostenlose Weihnachts-Kreuzworträtsel online: Rentier, Krippe, Lebkuchen und Glühwein in einem neuen Gitter jede Runde. Leicht bis schwer."
      },
      "it": {
        "title": "Cruciverba di Natale gratis online",
        "description": "Cruciverba di Natale gratis online: renne, presepe, panettone e Befana in una griglia nuova a ogni partita. Da facile a difficile, senza registrazione."
      },
      "pl": {
        "title": "Świąteczna krzyżówka online za darmo",
        "description": "Darmowe świąteczne krzyżówki online: renifer, opłatek, kolęda i Wigilia w nowej krzyżówce w każdej rundzie. Od łatwych do trudnych, bez rejestracji."
      },
      nl: {
        "title": "Kerst kruiswoordpuzzel: gratis online",
        "description": "Gratis kerst kruiswoordpuzzels online: kerstman, rendier, kerstlied en maretak als omschrijving, elke ronde een nieuw rooster. Makkelijk tot Moeilijk."
      },
      sv: {
        "title": "Julkorsord: Gratis pussel online",
        "description": "Gratis julkorsord online: ledtrådar om tomten, renar, julsånger och mistel i ett nytt rutnät varje runda. Lätt till Svår, ingen registrering."
      },
      ja: {
        "title": "クリスマスクロスワード：無料オンラインパズル",
        "description": "無料のクリスマスクロスワード。サンタ、トナカイ、キャロル、ヤドリギのヒントで、毎回新しい盤面に挑戦。かんたんからむずかしいまで、登録・ダウンロード不要。"
      },
      ko: {
        "title": "크리스마스 십자말풀이: 무료 온라인 퍼즐",
        "description": "무료 크리스마스 십자말풀이: 산타, 순록, 캐럴, 겨우살이 힌트로 라운드마다 새 판. 쉬움부터 어려움까지, 가입도 설치도 없이."
      }
    }
  },
  {
    "id": "wordsearch-newyear",
    "parent": "wordsearch",
    "name": {
      "en": "New Year Word Search",
      "es": "Sopa de letras de Año Nuevo",
      "pt": "Caça-palavras de Ano-Novo",
      "tr": "Yeni Yıl Kelime Avı",
      "fr": "Mots mêlés du Nouvel An",
      "de": "Silvester-Suchsel",
      "it": "Cerca parole di Capodanno",
      "pl": "Wykreślanka sylwestrowa",
      nl: "Oud en nieuw woordzoeker",
      sv: "Nyårsordletare",
      ja: "新年ことば探し",
      ko: "새해 단어 찾기"
    },
    "slug": {
      "en": "new-years-word-search",
      "es": "sopa-de-letras-de-ano-nuevo",
      "pt": "caca-palavras-de-ano-novo",
      "tr": "yeni-yil-kelime-avi",
      "fr": "mots-meles-nouvel-an",
      "de": "silvester-suchsel",
      "it": "cerca-parole-capodanno",
      "pl": "wykreslanka-sylwestrowa",
      nl: "oud-en-nieuw-woordzoeker",
      sv: "nyarsordletare",
      ja: "shinnen-kotoba-sagashi",
      ko: "new-years-word-search"
    },
    "blurb": {
      "en": "Find the countdown, the confetti and the fireworks: New Year's Eve, fireworks, wishes and party food.",
      "es": "Encuentra las campanadas, el confeti y los cohetes: Nochevieja, fuegos, deseos y cena de fin de año.",
      "pt": "Ache a virada, o confete e os fogos: Réveillon, fogos de artifício, desejos e ceia.",
      "tr": "Geri sayımı, konfetiyi ve roketleri bul: yılbaşı gecesi, havai fişek, dilekler ve sofra.",
      "fr": "Trouvez minuit, les cotillons et les fusées : réveillon, feu d'artifice, vœux et repas.",
      "de": "Finde Countdown, Konfetti und Raketen: Silvester, Feuerwerk, gute Vorsätze und Buffet.",
      "it": "Trova la mezzanotte, i coriandoli e i razzi: Capodanno, fuochi, auguri e cenone.",
      "pl": "Znajdź odliczanie, konfetti i rakiety: sylwester, fajerwerki, życzenia i stół.",
      nl: "Vind de aftelling, de confetti en het vuurwerk: oudejaarsavond, vuurwerk, wensen en feesthapjes.",
      sv: "Hitta nedräkningen, konfettin och raketerna: nyårsafton, fyrverkerier, önskningar och festmat.",
      ja: "カウントダウン、紙吹雪、花火を探そう。大みそか、花火、願いごと、パーティー料理のことばが並びます。",
      ko: "카운트다운, 색종이, 불꽃놀이를 찾아요: 새해 전야, 불꽃놀이, 소원, 파티 음식."
    },
    "seo": {
      "en": {
        "title": "New Year's Word Search: Free Online Puzzles",
        "description": "Free New Year's word search online: find the countdown, confetti, fireworks and party food in Easy, Medium and Hard grids. New puzzle every game."
      },
      "es": {
        "title": "Sopa de letras de Año Nuevo gratis online",
        "description": "Sopa de letras de Año Nuevo gratis: encuentra las campanadas, el confeti y los fuegos artificiales en tableros de tres niveles. Uno nuevo cada partida."
      },
      "pt": {
        "title": "Caça-palavras de Ano-Novo online grátis",
        "description": "Caça-palavras de Ano-Novo grátis: ache a virada, o confete e os fogos em grades fácil, médio e difícil. Uma grade nova a cada jogo, sem imprimir."
      },
      "tr": {
        "title": "Yeni Yıl Kelime Avı: ücretsiz oyna",
        "description": "Ücretsiz yeni yıl kelime avı: geri sayım, konfeti, havai fişek ve sofrayı kolay, orta ve zor tablolarda bul. Her oyunda yeni bir tablo."
      },
      "fr": {
        "title": "Mots mêlés du Nouvel An gratuits en ligne",
        "description": "Mots mêlés du Nouvel An gratuits : trouvez minuit, les cotillons et le feu d'artifice dans des grilles facile, moyenne et difficile."
      },
      "de": {
        "title": "Silvester-Suchsel: kostenlos online",
        "description": "Kostenloses Silvester-Suchsel: finde Countdown, Konfetti, Raketen und Buffet in leichten, mittleren und schweren Gittern. Jedes Spiel ein neues Rätsel."
      },
      "it": {
        "title": "Cerca parole di Capodanno gratis online",
        "description": "Cerca parole di Capodanno gratis: trova la mezzanotte, i coriandoli e i fuochi d'artificio in griglie facili, medie e difficili. Una nuova ogni partita."
      },
      "pl": {
        "title": "Wykreślanka sylwestrowa online za darmo",
        "description": "Darmowa wykreślanka sylwestrowa: znajdź odliczanie, konfetti, fajerwerki i potrawy w łatwych, średnich i trudnych diagramach. Co grę nowa."
      },
      nl: {
        "title": "Oud en nieuw woordzoeker: gratis online",
        "description": "Gratis oud en nieuw woordzoeker online: vind de aftelling, confetti, vuurwerk en feesthapjes in Makkelijk, Gemiddeld en Moeilijk. Elk spel nieuw."
      },
      sv: {
        "title": "Nyårsordletare: Gratis pussel online",
        "description": "Gratis nyårsordletare online: hitta nedräkningen, konfetti, fyrverkerier och festmat i rutnät på Lätt, Medel och Svår. Nytt pussel varje spel."
      },
      ja: {
        "title": "新年ことば探し：無料オンラインパズル",
        "description": "無料の新年ことば探し。カウントダウン、紙吹雪、花火、パーティー料理を、かんたん・ふつう・むずかしいのグリッドで探そう。毎回新しいパズルです。"
      },
      ko: {
        "title": "새해 단어 찾기: 무료 온라인 퍼즐",
        "description": "무료 새해 단어 찾기: 쉬움, 보통, 어려움 판에서 카운트다운, 색종이, 불꽃놀이, 파티 음식을 찾아보세요. 매번 새 퍼즐."
      }
    }
  },
  {
    "id": "wordsearch-valentine",
    "parent": "wordsearch",
    "name": {
      "en": "Valentine's Word Search",
      "es": "Sopa de letras de San Valentín",
      "pt": "Caça-palavras do Dia dos Namorados",
      "tr": "Sevgililer Günü Kelime Avı",
      "fr": "Mots mêlés de la Saint-Valentin",
      "de": "Valentinstag-Suchsel",
      "it": "Cerca parole di San Valentino",
      "pl": "Wykreślanka walentynkowa",
      nl: "Valentijn woordzoeker",
      sv: "Alla hjärtans dag-ordletare",
      ja: "バレンタインことば探し",
      ko: "밸런타인 단어 찾기"
    },
    "slug": {
      "en": "valentines-word-search",
      "es": "sopa-de-letras-de-san-valentin",
      "pt": "caca-palavras-dia-dos-namorados",
      "tr": "sevgililer-gunu-kelime-avi",
      "fr": "mots-meles-saint-valentin",
      "de": "valentinstag-suchsel",
      "it": "cerca-parole-san-valentino",
      "pl": "wykreslanka-walentynkowa",
      nl: "valentijn-woordzoeker",
      sv: "alla-hjartans-dag-ordletare",
      ja: "valentine-kotoba-sagashi",
      ko: "valentines-word-search"
    },
    "blurb": {
      "en": "Candy hearts in a grid: find sweet nothings, a date night, chocolates and love notes.",
      "es": "Corazones de caramelo en un tablero: busca palabras de amor, una cita, bombones y detalles.",
      "pt": "Corações de bala numa grade: ache palavras de amor, um encontro, docinhos e presentes.",
      "tr": "Şeker kalplerle dolu bir tablo: aşk sözleri, bir akşam yemeği, tatlılar ve hediyeler bul.",
      "fr": "Des cœurs en sucre dans une grille : trouvez des mots doux, un dîner à deux, des douceurs et des cadeaux.",
      "de": "Zuckerherzen im Gitter: finde liebe Worte, ein Date, Pralinen und kleine Geschenke.",
      "it": "Cuori di zucchero in una griglia: trova parole d'amore, una serata a due, dolcetti e regali.",
      "pl": "Cukrowe serduszka w diagramie: znajdź czułe słówka, randkę, słodkości i prezenty.",
      nl: "Snoephartjes in een raster: vind lieve woordjes, een date night, chocolaatjes en liefdesbriefjes.",
      sv: "Hjärtgodis i ett rutnät: hitta kärleksord, dejtkväll, choklad och kärleksbrev.",
      ja: "グリッドに並ぶキャンディハート。甘いことば、デート、チョコレート、ラブレターを探そう。",
      ko: "판 속 사탕 하트: 달콤한 말, 데이트, 초콜릿, 사랑 쪽지를 찾아요."
    },
    "seo": {
      "en": {
        "title": "Valentine's Word Search: Free Online Puzzles",
        "description": "Free Valentine's Day word search online: find love words, date night, chocolates and love notes on candy hearts. Easy to Hard, a new grid every game."
      },
      "es": {
        "title": "Sopa de letras de San Valentín gratis online",
        "description": "Sopa de letras de San Valentín gratis: encuentra palabras de amor, una cita, bombones y detalles en corazones de caramelo. Tres niveles, siempre nuevos."
      },
      "pt": {
        "title": "Caça-palavras do Dia dos Namorados grátis",
        "description": "Caça-palavras do Dia dos Namorados grátis: ache palavras de amor, um encontro, docinhos e presentes em corações de bala. Fácil, médio e difícil."
      },
      "tr": {
        "title": "Sevgililer Günü Kelime Avı: ücretsiz oyna",
        "description": "Ücretsiz Sevgililer Günü kelime avı: aşk sözlerini, akşam yemeğini, tatlıları ve hediyeleri şeker kalplerde bul. Kolay, orta ve zor; her oyunda yeni tablo."
      },
      "fr": {
        "title": "Mots mêlés de la Saint-Valentin gratuits",
        "description": "Mots mêlés de la Saint-Valentin gratuits en ligne : trouvez les mots doux, le dîner à deux, les douceurs et les cadeaux sur des cœurs en sucre."
      },
      "de": {
        "title": "Valentinstag-Suchsel: kostenlos online",
        "description": "Kostenloses Valentinstag-Suchsel: finde liebe Worte, ein Date, Pralinen und Geschenke auf Zuckerherzen. Drei Stufen, jedes Spiel neu."
      },
      "it": {
        "title": "Cerca parole di San Valentino gratis online",
        "description": "Cerca parole di San Valentino gratis: trova parole d'amore, la serata a due, i dolcetti e i regali su cuori di zucchero. Facile, medio e difficile."
      },
      "pl": {
        "title": "Wykreślanka walentynkowa online za darmo",
        "description": "Darmowa wykreślanka walentynkowa: znajdź czułe słówka, randkę, słodkości i prezenty na cukrowych serduszkach. Łatwa, średnia i trudna, co grę nowa."
      },
      nl: {
        "title": "Valentijn woordzoeker: gratis online puzzels",
        "description": "Gratis Valentijn woordzoeker online: vind liefdeswoorden, date night, chocolaatjes en liefdesbriefjes. Makkelijk tot moeilijk, steeds een nieuw raster."
      },
      sv: {
        "title": "Alla hjärtans dag-ordletare: Gratis pussel",
        "description": "Gratis ordletare för alla hjärtans dag online: hitta kärleksord, dejtkväll, choklad och kärleksbrev. Lätt till Svår, nytt rutnät varje spel."
      },
      ja: {
        "title": "バレンタインことば探し：無料オンラインパズル",
        "description": "無料のバレンタインことば探し。愛のことば、デート、チョコレート、ラブレターをキャンディハートの中から探そう。かんたんからむずかしいまで、毎回新しいグリッドです。"
      },
      ko: {
        "title": "밸런타인 단어 찾기: 무료 온라인 퍼즐",
        "description": "무료 밸런타인데이 단어 찾기: 사탕 하트 위에서 사랑의 단어, 데이트, 초콜릿, 사랑 쪽지를 찾아요. 쉬움부터 어려움까지, 매번 새 판."
      }
    }
  },
  {
    "id": "crossword-valentine",
    "parent": "crossword",
    "name": {
      "en": "Valentine's Crossword",
      "es": "Crucigrama de San Valentín",
      "pt": "Cruzadinha do Dia dos Namorados",
      "tr": "Sevgililer Günü Bulmacası",
      "fr": "Mots croisés de la Saint-Valentin",
      "de": "Valentinstag-Kreuzworträtsel",
      "it": "Cruciverba di San Valentino",
      "pl": "Krzyżówka walentynkowa",
      nl: "Valentijn kruiswoordpuzzel",
      sv: "Alla hjärtans dag-korsord",
      ja: "バレンタインクロスワード",
      ko: "밸런타인 십자말풀이"
    },
    "slug": {
      "en": "valentines-crossword",
      "es": "crucigrama-de-san-valentin",
      "pt": "cruzadinha-dia-dos-namorados",
      "tr": "sevgililer-gunu-bulmacasi",
      "fr": "mots-croises-saint-valentin",
      "de": "valentinstag-kreuzwortraetsel",
      "it": "cruciverba-di-san-valentino",
      "pl": "krzyzowka-walentynkowa",
      nl: "valentijn-kruiswoordpuzzel",
      sv: "alla-hjartans-dag-korsord",
      ja: "valentine-crossword",
      ko: "valentines-crossword"
    },
    "blurb": {
      "en": "A love letter of a crossword: Cupid, roses, chocolates and sweet names, a new grid every round.",
      "es": "Un crucigrama como una carta de amor: Cupido, rosas, bombones y palabras tiernas, uno nuevo en cada ronda.",
      "pt": "Uma cruzadinha que é uma carta de amor: Cupido, rosas, brigadeiro e apelidos carinhosos, uma nova a cada rodada.",
      "tr": "Aşk mektubu gibi bir bulmaca: Küpid, güller, çikolata ve tatlı sözler, her turda yeni bir tane.",
      "fr": "Des mots croisés comme une lettre d'amour : Cupidon, roses, chocolats et petits noms, une grille neuve à chaque partie.",
      "de": "Ein Kreuzworträtsel wie ein Liebesbrief: Amor, Rosen, Pralinen und Kosenamen, jede Runde ein neues Gitter.",
      "it": "Un cruciverba come una lettera d'amore: Cupido, rose, cioccolatini e nomi teneri, una griglia nuova a ogni partita.",
      "pl": "Krzyżówka jak list miłosny: Amor, róże, czekoladki i czułe słówka, w każdej rundzie nowa.",
      nl: "Een liefdesbrief als kruiswoordpuzzel: Cupido, rozen, chocolade en koosnaampjes, elke ronde een nieuw raster.",
      sv: "Ett kärleksbrev i korsordsform: Amor, rosor, choklad och smeknamn, nytt rutnät varje runda.",
      ja: "ラブレターのようなクロスワード。キューピッド、バラ、チョコレート、甘い呼び名。毎回新しい盤面です。",
      ko: "연애편지 같은 십자말풀이: 큐피드, 장미, 초콜릿, 달콤한 애칭, 라운드마다 새 판."
    },
    "seo": {
      "en": {
        "title": "Valentine's Crossword: Free Online Puzzles",
        "description": "Free Valentine's Day crossword puzzles online: Cupid, roses, chocolates and love-letter clues in a new grid every round. Easy to Hard, no sign-up."
      },
      "es": {
        "title": "Crucigrama de San Valentín gratis online",
        "description": "Crucigramas de San Valentín gratis: pistas de Cupido, rosas, bombones y cartas de amor en una cuadrícula nueva cada ronda. De fácil a difícil."
      },
      "pt": {
        "title": "Cruzadinha do Dia dos Namorados grátis",
        "description": "Cruzadinhas do Dia dos Namorados grátis online: dicas de Cupido, rosas, brigadeiro e cartas de amor numa grade nova a cada rodada. Do fácil ao difícil."
      },
      "tr": {
        "title": "Sevgililer Günü Bulmacası: ücretsiz",
        "description": "Ücretsiz Sevgililer Günü bulmacası: Küpid, güller, çikolata ve aşk mektubu ipuçlarıyla her turda yeni bir bulmaca. Kolaydan zora, üyelik yok."
      },
      "fr": {
        "title": "Mots croisés de la Saint-Valentin gratuits",
        "description": "Mots croisés de la Saint-Valentin gratuits en ligne : Cupidon, roses, chocolats et lettres d'amour dans une grille neuve à chaque partie."
      },
      "de": {
        "title": "Valentinstag-Kreuzworträtsel kostenlos",
        "description": "Kostenlose Valentinstag-Kreuzworträtsel online: Amor, Rosen, Pralinen und Liebesbriefe in einem neuen Gitter jede Runde. Leicht bis schwer, ohne Anmeldung."
      },
      "it": {
        "title": "Cruciverba di San Valentino gratis online",
        "description": "Cruciverba di San Valentino gratis online: Cupido, rose, cioccolatini e lettere d'amore in una griglia nuova a ogni partita. Da facile a difficile."
      },
      "pl": {
        "title": "Krzyżówka walentynkowa online za darmo",
        "description": "Darmowe krzyżówki walentynkowe online: Amor, róże, czekoladki i listy miłosne w nowej krzyżówce w każdej rundzie. Od łatwych do trudnych."
      },
      nl: {
        "title": "Valentijn kruiswoordpuzzel: gratis online",
        "description": "Gratis Valentijn kruiswoordpuzzel online: Cupido, rozen, chocolade en liefdesbrieven, elke ronde een nieuw raster. Makkelijk tot moeilijk, geen account."
      },
      sv: {
        "title": "Alla hjärtans dag-korsord: Gratis pussel",
        "description": "Gratis korsord för alla hjärtans dag: Amor, rosor, choklad och kärleksbrev i ett nytt rutnät varje runda. Lätt till Svår, ingen registrering."
      },
      ja: {
        "title": "バレンタインクロスワード：無料オンラインパズル",
        "description": "無料のバレンタインクロスワード。キューピッド、バラ、チョコレート、ラブレターのヒントで、毎回新しい盤面に挑戦。かんたんからむずかしいまで、登録不要。"
      },
      ko: {
        "title": "밸런타인 십자말풀이: 무료 온라인 퍼즐",
        "description": "무료 밸런타인데이 십자말풀이: 큐피드, 장미, 초콜릿, 연애편지 힌트로 라운드마다 새 판. 쉬움부터 어려움까지, 가입 없이."
      }
    }
  },
  {
    "id": "bingo-newyear",
    "parent": "bingo",
    "name": {
      "en": "New Year's Eve Bingo",
      "es": "Bingo de Año Nuevo",
      "pt": "Bingo de Ano-Novo",
      "tr": "Yeni Yıl Tombalası",
      "fr": "Loto du Nouvel An",
      "de": "Silvester-Bingo",
      "it": "Tombola di Capodanno",
      "pl": "Bingo sylwestrowe",
      nl: "Oudejaarsbingo",
      sv: "Nyårsbingo",
      ja: "大みそかビンゴ",
      ko: "새해 전야 빙고"
    },
    "slug": {
      "en": "new-years-eve-bingo",
      "es": "bingo-de-ano-nuevo",
      "pt": "bingo-de-ano-novo",
      "tr": "yeni-yil-tombalasi",
      "fr": "loto-nouvel-an",
      "de": "silvester-bingo",
      "it": "tombola-di-capodanno",
      "pl": "bingo-sylwestrowe",
      nl: "oudejaarsbingo",
      sv: "nyarsbingo",
      ja: "omisoka-bingo",
      ko: "new-years-eve-bingo"
    },
    "blurb": {
      "en": "Bingo in gold and midnight blue: play online with friends, or call a game at the party with printable cards.",
      "es": "Bingo en dorado y azul medianoche: juega online con amigos o canta una partida en la fiesta con cartones para imprimir.",
      "pt": "Bingo em dourado e azul-meia-noite: jogue online com amigos ou faça o sorteio na festa com cartelas para imprimir.",
      "tr": "Altın ve gece mavisinde tombala: arkadaşlarla çevrimiçi oyna ya da partide yazdırılabilir kartlarla torbayı çek.",
      "fr": "Le loto en or et bleu nuit : en ligne entre amis, ou un tirage pendant le réveillon avec des cartons à imprimer.",
      "de": "Bingo in Gold und Mitternachtsblau: online mit Freunden oder auf der Silvesterparty mit Karten zum Ausdrucken.",
      "it": "La tombola in oro e blu notte: online con gli amici o al veglione con il tabellone e le cartelle da stampare.",
      "pl": "Bingo w złocie i granacie: online ze znajomymi albo losowanie na imprezie z kartami do druku.",
      nl: "Bingo in goud en middernachtblauw: speel online met vrienden, of trek op het feest de nummers met printbare kaarten.",
      sv: "Bingo i guld och midnattsblått: spela online med vänner, eller kör ett parti på festen med utskrivbara brickor.",
      ja: "金色と真夜中のブルーのビンゴ。友だちとオンラインで、またはパーティーで印刷カードを使って遊べます。",
      ko: "금색과 한밤의 파랑 빙고: 친구와 온라인으로, 또는 파티에서 인쇄 카드로."
    },
    "seo": {
      "en": {
        "title": "New Year's Eve Bingo: Free Online and Printable",
        "description": "Free New Year's Eve bingo: play online with friends, or call a game at the party with printable bingo cards. 75 or 90 balls and a caller for the TV."
      },
      "es": {
        "title": "Bingo de Año Nuevo: online y para imprimir",
        "description": "Bingo de Año Nuevo gratis: juega online con amigos o canta en la fiesta con cartones para imprimir. 90 o 75 bolas, cantor para la tele y sin registro."
      },
      "pt": {
        "title": "Bingo de Ano-Novo: online e para imprimir",
        "description": "Bingo de Ano-Novo grátis: jogue online com amigos ou faça o sorteio na festa com cartelas para imprimir. 75 ou 90 bolas, sorteador para a TV."
      },
      "tr": {
        "title": "Yeni Yıl Tombalası: online ve yazdırılabilir",
        "description": "Ücretsiz yeni yıl tombalası: arkadaşlarla çevrimiçi oyna ya da yılbaşı partisinde torbayı çekip kartları yazdır. 90 top, televizyon için çekiliş."
      },
      "fr": {
        "title": "Loto du Nouvel An : en ligne et à imprimer",
        "description": "Loto du Nouvel An gratuit : jouez en ligne entre amis ou faites un tirage au réveillon avec des cartons à imprimer. 90 ou 75 boules, sans inscription."
      },
      "de": {
        "title": "Silvester-Bingo: kostenlos online und zum Drucken",
        "description": "Kostenloses Silvester-Bingo: online mit Freunden spielen oder auf der Party mit Karten zum Ausdrucken ziehen. 75 oder 90 Kugeln, Ziehung für den Fernseher."
      },
      "it": {
        "title": "Tombola di Capodanno: online e da stampare",
        "description": "Tombola di Capodanno gratis: gioca online con gli amici o al veglione con tabellone e cartelle da stampare. 90 numeri, tabellone per la TV, senza soldi."
      },
      "pl": {
        "title": "Bingo sylwestrowe: online i do druku",
        "description": "Darmowe bingo sylwestrowe: graj online ze znajomymi albo losuj na imprezie z kartami do druku. 75 lub 90 kul, losowanie na telewizor, bez rejestracji."
      },
      nl: {
        "title": "Oudejaarsbingo: gratis online en printbaar",
        "description": "Gratis oudejaarsbingo: speel online met vrienden, of trek op het feest de nummers met printbare bingokaarten. 75 of 90 ballen en een trekker voor de tv."
      },
      sv: {
        "title": "Nyårsbingo: Gratis online och utskrivbart",
        "description": "Gratis nyårsbingo: spela online med vänner, eller kör ett parti på festen med utskrivbara bingobrickor. 75 eller 90 kulor och dragning på tv:n."
      },
      ja: {
        "title": "大みそかビンゴ：無料オンライン・印刷OK",
        "description": "無料の大みそかビンゴ。友だちとオンラインで遊べるほか、印刷できるビンゴカードでパーティーも盛り上がります。75球・90球に対応、テレビ表示の抽選機つき。"
      },
      ko: {
        "title": "새해 전야 빙고: 무료 온라인과 인쇄용",
        "description": "무료 새해 전야 빙고: 친구와 온라인으로, 또는 파티에서 인쇄용 빙고 카드로 진행하세요. 75볼이나 90볼, TV용 진행기까지."
      }
    }
  },
  {
    "id": "xmasquiz-newyear",
    "parent": "xmasquiz",
    "name": {
      "en": "New Year's Eve Quiz",
      "es": "Quiz de Año Nuevo",
      "pt": "Quiz de Ano-Novo",
      "tr": "Yeni Yıl Bilgi Yarışması",
      "fr": "Quiz du Nouvel An",
      "de": "Silvester-Quiz",
      "it": "Quiz di Capodanno",
      "pl": "Quiz sylwestrowy",
      nl: "Oudejaarsquiz",
      sv: "Nyårsquiz",
      ja: "大みそかクイズ",
      ko: "새해 전야 퀴즈"
    },
    "slug": {
      "en": "new-years-eve-quiz",
      "es": "quiz-de-ano-nuevo",
      "pt": "quiz-de-ano-novo",
      "tr": "yeni-yil-bilgi-yarismasi",
      "fr": "quiz-du-nouvel-an",
      "de": "silvester-quiz",
      "it": "quiz-di-capodanno",
      "pl": "quiz-sylwestrowy",
      nl: "oudejaarsquiz",
      sv: "nyarsquiz",
      ja: "omisoka-quiz",
      ko: "new-years-eve-quiz"
    },
    "blurb": {
      "en": "40 questions on New Year traditions, luck and fireworks: play as a party on the TV or with up to 8 friends online.",
      "es": "40 preguntas sobre tradiciones, suerte y fuegos de Año Nuevo: en la tele con toda la fiesta u online hasta con 8 amigos.",
      "pt": "40 perguntas sobre tradições, sorte e fogos de Ano-Novo: na TV com a festa toda ou online com até 8 amigos.",
      "tr": "Yeni yıl gelenekleri, şans ve havai fişekler üzerine 40 soru: televizyonda bütün partiyle ya da 8 arkadaşla çevrimiçi.",
      "fr": "40 questions sur les traditions, la chance et les feux du Nouvel An : sur la télé en soirée ou en ligne jusqu'à 8 amis.",
      "de": "40 Fragen zu Silvesterbräuchen, Glück und Feuerwerk: mit der ganzen Party am Fernseher oder online mit bis zu 8 Freunden.",
      "it": "40 domande su tradizioni, fortuna e fuochi di Capodanno: in TV con tutta la festa o online con fino a 8 amici.",
      "pl": "40 pytań o tradycje, szczęście i fajerwerki: na telewizorze z całą imprezą albo online z maksymalnie 8 znajomymi.",
      nl: "40 vragen over nieuwjaarstradities, geluk en vuurwerk: speel als feestje op de tv of online met maximaal 8 vrienden.",
      sv: "40 frågor om nyårstraditioner, tur och fyrverkerier: spela som sällskapsspel på tv:n eller med upp till 8 vänner online.",
      ja: "大晦日クイズ：お正月の風習、運、花火にまつわる40問。テレビでみんなでパーティーも、最大8人の友だちとオンラインでも遊べます。",
      ko: "새해 풍습, 행운, 불꽃놀이에 관한 40문제: TV로 파티처럼, 또는 최대 8명이 온라인으로."
    },
    "seo": {
      "en": {
        "title": "New Year's Eve Quiz: Free Trivia Game",
        "description": "Free New Year's Eve quiz: 40 trivia questions on traditions, luck and fireworks. Play solo, pass the phone at the party or online with up to 8 friends."
      },
      "es": {
        "title": "Quiz de Año Nuevo: preguntas gratis online",
        "description": "Quiz de Año Nuevo gratis: 40 preguntas sobre tradiciones, suerte y fuegos artificiales. Solo, pasando el móvil en la fiesta u online hasta con 8."
      },
      "pt": {
        "title": "Quiz de Ano-Novo: perguntas grátis online",
        "description": "Quiz de Ano-Novo grátis: 40 perguntas sobre tradições, simpatias e fogos de artifício. Sozinho, passando o celular na festa ou online com até 8."
      },
      "tr": {
        "title": "Yeni Yıl Bilgi Yarışması: ücretsiz oyna",
        "description": "Ücretsiz yeni yıl bilgi yarışması: gelenekler, şans ve havai fişekler üzerine 40 soru. Tek başına, partide telefonla ya da 8 kişiyle çevrimiçi."
      },
      "fr": {
        "title": "Quiz du Nouvel An : questions gratuites",
        "description": "Quiz du Nouvel An gratuit : 40 questions sur les traditions, la chance et les feux d'artifice. En solo, au réveillon ou en ligne jusqu'à 8 amis."
      },
      "de": {
        "title": "Silvester-Quiz: kostenlos online spielen",
        "description": "Kostenloses Silvester-Quiz: 40 Fragen zu Bräuchen, Glücksbringern und Feuerwerk. Allein, reihum auf der Party oder online mit bis zu 8 Freunden."
      },
      "it": {
        "title": "Quiz di Capodanno: domande gratis online",
        "description": "Quiz di Capodanno gratis: 40 domande su tradizioni, portafortuna e fuochi d'artificio. Da solo, al veglione col telefono o online fino a 8 amici."
      },
      "pl": {
        "title": "Quiz sylwestrowy: darmowe pytania online",
        "description": "Darmowy quiz sylwestrowy: 40 pytań o tradycje, przesądy i fajerwerki. Solo, z telefonem podawanym na imprezie albo online z maksymalnie 8 osobami."
      },
      nl: {
        "title": "Oudejaarsquiz: gratis quizspel voor oud en nieuw",
        "description": "Gratis oudejaarsquiz met 40 vragen over tradities, geluk en vuurwerk. Speel solo, geef de telefoon door op het feest of online met max. 8 vrienden."
      },
      sv: {
        "title": "Nyårsquiz: gratis frågesport för nyårsafton",
        "description": "Gratis nyårsquiz med 40 frågor om traditioner, tur och fyrverkerier. Spela själv, skicka mobilen runt på festen eller online med upp till 8 vänner."
      },
      ja: {
        "title": "大晦日クイズ：無料のトリビアゲーム",
        "description": "無料の大晦日クイズ：風習・運・花火にまつわる40問。ひとりでも、パーティーでスマホを回しても、最大8人の友だちとオンラインでも遊べます。"
      },
      ko: {
        "title": "새해 전야 퀴즈: 무료 상식 게임",
        "description": "무료 새해 전야 퀴즈: 풍습, 행운, 불꽃놀이에 관한 상식 40문제. 혼자, 파티에서 폰을 돌려 가며, 또는 최대 8명이 온라인으로."
      }
    }
  },
  {
    id: "klaverjassen-amsterdam",
    parent: "klaverjassen",
    name: { en: "Amsterdam Klaverjassen", es: "Klaverjassen Amsterdam", pt: "Klaverjassen Amsterdam", tr: "Amsterdam Klaverjassen", fr: "Klaverjassen Amsterdam", de: "Klaverjassen Amsterdam", it: "Klaverjassen Amsterdam", pl: "Klaverjassen Amsterdam", nl: "Klaverjassen Amsterdams", sv: "Klaverjassen Amsterdam", ja: "アムステルダム・クラバージャス", ko: "암스테르담 클라버야센" },
    slug: { en: "klaverjassen-amsterdam", es: "klaverjassen-amsterdam", pt: "klaverjassen-amsterdam", tr: "klaverjassen-amsterdam", fr: "klaverjassen-amsterdam", de: "klaverjassen-amsterdam", it: "klaverjassen-amsterdam", pl: "klaverjassen-amsterdam", nl: "klaverjassen-amsterdams", sv: "klaverjassen-amsterdam", ja: "klaverjassen-amsterdam", ko: "klaverjassen-amsterdam" },
    blurb: { en: "Amsterdam rules: no need to trump when your partner is winning the trick.", es: "Reglas de Amsterdam: no hace falta fallar si tu compañero va ganando la baza.", pt: "Regras de Amsterdam: não precisa cortar quando seu parceiro está ganhando a vaza.", tr: "Amsterdam kuralları: ortağın eli alıyorsa koz atmak şart değil.", fr: "Règles d'Amsterdam : inutile de couper quand votre partenaire gagne le pli.", de: "Amsterdam-Regeln: Kein Trumpfzwang, wenn dein Partner den Stich macht.", it: "Regole Amsterdam: non devi tagliare se il tuo compagno sta vincendo la presa.", pl: "Zasady Amsterdam: nie musisz przebijać atutem, gdy lewę bierze partner.", nl: "Amsterdamse regels: gaat je maat, dan hoef je niet te troeven.", sv: "Amsterdamregler: du behöver inte trumfa när din partner tar sticket.", ja: "アムステルダムルール：パートナーが勝っているトリックでは、切り札を出さなくてもOKです。", ko: "암스테르담 규칙: 파트너가 트릭을 이기고 있으면 으뜸패를 안 내도 돼요." },
    seo: { en: {"title": "Amsterdam Klaverjassen: Play Free Online", "description": "Play Amsterdam Klaverjassen free online: no need to trump when your partner wins the trick. Roem, nat and pit, Hops as your partner, Easy to Hard."}, es: {"title": "Klaverjassen Amsterdam: juega gratis online", "description": "Juega gratis a Klaverjassen Amsterdam online: no hace falta fallar si tu compañero gana la baza. Roem, nat y pit, con Hops, de fácil a difícil."}, pt: {"title": "Klaverjassen Amsterdam: jogue grátis online", "description": "Jogue Klaverjassen Amsterdam grátis: sem precisar cortar quando seu parceiro ganha a vaza. Roem, nat e pit, Hops de parceiro, Fácil a Difícil."}, tr: {"title": "Amsterdam Klaverjassen: Ücretsiz Online Oyna", "description": "Amsterdam Klaverjassen'i ücretsiz oyna: ortağın eli alıyorsa koz atmak şart değil. Roem, nat ve pit, ortağın Hops, Kolaydan Zora seviyeler."}, fr: {"title": "Klaverjassen Amsterdam : jeu gratuit en ligne", "description": "Jouez au Klaverjassen Amsterdam gratuitement : pas besoin de couper si votre partenaire gagne le pli. Roem, nat, pit et Hops pour partenaire."}, de: {"title": "Klaverjassen Amsterdam: Kostenlos online spielen", "description": "Klaverjassen nach Amsterdamer Regeln kostenlos online: kein Trumpfzwang, wenn dein Partner den Stich macht. Roem, nat und Pit, Hops an deiner Seite."}, it: {"title": "Klaverjassen Amsterdam: gioca gratis online", "description": "Gioca a Klaverjassen Amsterdam gratis online: non devi tagliare se il compagno vince la presa. Roem, nat e pit con Hops, da facile a difficile."}, pl: {"title": "Klaverjassen Amsterdam – graj online za darmo", "description": "Graj w Klaverjassen Amsterdam online za darmo: nie musisz przebijać, gdy lewę bierze partner. Roem, nat, pit i poziomy od łatwego do trudnego."}, nl: {"title": "Klaverjassen Amsterdams: gratis online", "description": "Gratis Amsterdams klaverjassen online: gaat je maat, dan hoef je niet te troeven. Roem, nat en pit, met Hops als maat. Van Makkelijk tot Moeilijk."}, sv: {"title": "Klaverjassen Amsterdam: spela gratis online", "description": "Spela Klaverjassen med Amsterdamregler gratis online: du behöver inte trumfa när partnern tar sticket. Roem, nat och pit, Hops som partner."}, ja: {"title": "アムステルダム・クラバージャスを無料でプレイ", "description": "アムステルダム・クラバージャスを無料でオンラインプレイ。パートナーが勝つトリックでは切り札不要。ロエム、ナット、ピットにも対応。パートナーはHops、かんたん〜むずかしい。"}, ko: {"title": "암스테르담 클라버야센: 무료 온라인", "description": "암스테르담 클라버야센을 무료로: 파트너가 트릭을 이기면 으뜸패를 안 내도 돼요. 룸, 낫, 핏, 홉스와 파트너로, 쉬움부터 어려움까지."} },
  },
  {
    // Ahrefs JP 21 Nov 2026: 詰将棋 10K KD 4 (+詰将棋 アプリ 1.7K, 詰将棋 とは 1.0K): the Japanese market carries the page
    id: "shogi-tsume",
    parent: "shogi",
    name: { en: "Tsume Shogi", es: "Tsume shogi", pt: "Tsume shogi", tr: "Tsume Shogi", fr: "Tsume shogi", de: "Tsume-Shogi", it: "Tsume shogi", pl: "Tsume shogi", nl: "Tsume shogi", sv: "Tsume shogi", ja: "詰将棋", ko: "쓰메쇼기" },
    slug: { en: "tsume-shogi", es: "tsume-shogi", pt: "tsume-shogi", tr: "tsume-shogi", fr: "tsume-shogi", de: "tsume-shogi", it: "tsume-shogi", pl: "tsume-shogi", nl: "tsume-shogi", sv: "tsume-shogi", ja: "tsume-shogi", ko: "tsume-shogi" },
    blurb: { en: "Shogi mate puzzles in 1, 3 and 5 moves, and a new one every day.", es: "Problemas de mate de shogi en 1, 3 y 5 jugadas, y uno nuevo cada día.", pt: "Problemas de mate de shogi em 1, 3 e 5 lances, e um novo por dia.", tr: "1, 3 ve 5 hamlelik shogi mat problemleri, her gün yenisi.", fr: "Problèmes de mat au shogi en 1, 3 et 5 coups, et un nouveau chaque jour.", de: "Shogi-Mattaufgaben in 1, 3 und 5 Zügen, jeden Tag eine neue.", it: "Problemi di matto di shogi in 1, 3 e 5 mosse, uno nuovo ogni giorno.", pl: "Zadania matowe w shogi w 1, 3 i 5 ruchach, nowe każdego dnia.", nl: "Shogi-matopgaven in 1, 3 en 5 zetten, elke dag een nieuwe.", sv: "Shogi-mattproblem på 1, 3 och 5 drag, ett nytt varje dag.", ja: "1手詰・3手詰・5手詰の詰将棋。毎日1問の「今日の詰将棋」も。", ko: "1수·3수·5수 쇼기 외통 문제, 매일 새 문제도." },
    seo: { en: { title: "Tsume Shogi: Free Shogi Mate Puzzles Online", description: "Solve tsume shogi free online: mate puzzles in 1, 3 and 5 moves with a hint button and a new problem every day. Every move must give check." }, es: { title: "Tsume shogi: problemas de mate gratis", description: "Resuelve tsume shogi gratis: problemas de mate en 1, 3 y 5 jugadas, con pistas y un problema nuevo cada día. Cada jugada debe dar jaque." }, pt: { title: "Tsume shogi: problemas de mate grátis", description: "Resolva tsume shogi grátis: problemas de mate em 1, 3 e 5 lances, com dicas e um problema novo por dia. Todo lance deve dar xeque." }, tr: { title: "Tsume Shogi: Ücretsiz Shogi Mat Problemleri", description: "Tsume shogi'yi ücretsiz çöz: 1, 3 ve 5 hamlede mat problemleri, ipucu ve her gün yeni bir problem. Her hamle şah çekmeli." }, fr: { title: "Tsume shogi : problèmes de mat gratuits", description: "Résolvez des tsume shogi gratuitement : mats en 1, 3 et 5 coups, avec indices et un nouveau problème chaque jour. Chaque coup donne échec." }, de: { title: "Tsume-Shogi: kostenlose Mattaufgaben", description: "Löse Tsume-Shogi kostenlos online: Mattaufgaben in 1, 3 und 5 Zügen, mit Tipps und jeden Tag einer neuen Aufgabe. Jeder Zug gibt Schach." }, it: { title: "Tsume shogi: problemi di matto gratis", description: "Risolvi tsume shogi gratis online: matti in 1, 3 e 5 mosse, con suggerimenti e un problema nuovo ogni giorno. Ogni mossa deve dare scacco." }, pl: { title: "Tsume shogi: darmowe zadania matowe", description: "Rozwiązuj tsume shogi za darmo: maty w 1, 3 i 5 ruchach, z podpowiedziami i nowym zadaniem każdego dnia. Każdy ruch musi dawać szacha." }, nl: { title: "Tsume shogi: gratis shogi-matopgaven", description: "Los gratis tsume shogi op: mat in 1, 3 en 5 zetten, met hints en elke dag een nieuwe opgave. Elke zet moet schaak geven." }, sv: { title: "Tsume shogi: gratis mattproblem i shogi", description: "Lös tsume shogi gratis online: matt på 1, 3 och 5 drag, med tips och ett nytt problem varje dag. Varje drag måste ge schack." }, ja: { title: "詰将棋 無料：1手詰・3手詰・5手詰をオンラインで", description: "詰将棋を無料でオンラインで。1手詰・3手詰・5手詰の問題と、毎日1問の「今日の詰将棋」。王手の連続で玉を詰ませよう。ヒントつきで初心者にもおすすめ。" }, ko: { title: "쓰메쇼기: 무료 쇼기 외통 문제", description: "쓰메쇼기를 무료로 풀어 보세요. 1수·3수·5수 외통 문제와 매일 새 문제, 힌트도 있어요. 매 수 장군을 불러야 해요." } },
  },
  {
    // Ahrefs 21 Nov 2026: JP 間違い探し 難しい 2.9K KD 0 (+ 大人向け 難しい 300), BR jogo dos 7 erros difícil 1.1K (+ nível difícil 100);
    // US spot the difference hard 250. The Japanese and Brazilian markets carry the page.
    id: "spotdiff-hard",
    parent: "spotdiff",
    name: {"en": "Hard Spot the Difference", "es": "Encuentra las diferencias difícil", "pt": "Jogo dos 7 Erros Difícil", "tr": "Zor Farkı Bul", "fr": "Jeu des différences difficile", "de": "Schwere Suchbilder", "it": "Trova le differenze difficile", "pl": "Znajdź różnice: trudne", "nl": "Zoek de verschillen moeilijk", "sv": "Hitta felen: svår", "ja": "難しい間違い探し", "ko": "어려운 틀린그림찾기"},
    slug: {"en": "spot-the-difference-hard", "es": "encuentra-las-diferencias-dificil", "pt": "jogo-dos-7-erros-dificil", "tr": "farki-bul-zor", "fr": "jeu-des-differences-difficile", "de": "suchbilder-schwer", "it": "trova-le-differenze-difficile", "pl": "znajdz-roznice-trudne", "nl": "zoek-de-verschillen-moeilijk", "sv": "hitta-felen-svar", "ja": "machigai-sagashi-muzukashii", "ko": "spot-the-difference-hard"},
    blurb: {"en": "Nine differences a picture, some of them small: a thing a little smaller, a colour one shade off.", "es": "Nueve diferencias por imagen, algunas pequeñas: algo un poco más pequeño, un color casi igual.", "pt": "Nove erros por imagem, alguns pequenos: um objeto um pouco menor, uma cor quase igual.", "tr": "Her resimde dokuz fark, bazıları küçük: biraz küçülmüş bir şey, bir ton farklı bir renk.", "fr": "Neuf différences par image, dont certaines minuscules : un objet un peu plus petit, une teinte voisine.", "de": "Neun Fehler pro Bild, manche winzig: etwas ein bisschen kleiner, eine Farbe nur eine Nuance anders.", "it": "Nove differenze per immagine, alcune piccole: un oggetto un po' più piccolo, un colore appena diverso.", "pl": "Dziewięć różnic na obrazek, niektóre drobne: coś trochę mniejszego, kolor o odcień inny.", "nl": "Negen verschillen per plaatje, sommige klein: iets net kleiner, een kleur net een tint anders.", "sv": "Nio skillnader per bild, några små: något lite mindre, en färg en nyans annorlunda.", "ja": "1枚に違いが9か所。少し小さくなった物、ほんの少し違う色など、見つけにくい違いもあります。", "ko": "그림마다 다른 곳이 9군데. 조금 작아진 물건, 살짝 다른 색처럼 찾기 어려운 것도 있어요."},
    seo: {"en": {"title": "Hard Spot the Difference: Free Online Puzzles", "description": "Play hard spot the difference free online: 9 differences a picture, some tiny, 30 scenes, a clock and stars. A new level every time, no download."}, "es": {"title": "Encuentra las diferencias difícil: gratis online", "description": "Juega gratis a encuentra las diferencias en difícil: 9 diferencias por imagen, algunas diminutas, 30 escenas, reloj y estrellas. Sin descargas."}, "pt": {"title": "Jogo dos 7 Erros Difícil: jogue grátis online", "description": "Jogo dos 7 erros difícil grátis e online: 9 diferenças por imagem, algumas bem pequenas, 30 cenários, relógio e estrelas. Sem baixar nada."}, "tr": {"title": "Zor Farkı Bul: Ücretsiz Online Oyna", "description": "Zor farkı bul oyununu ücretsiz oyna: resim başına 9 fark, bazıları minicik, 30 sahne, süre ve yıldızlar. İndirme yok, her seviye yeni."}, "fr": {"title": "Jeu des différences difficile : gratuit en ligne", "description": "Jeu des différences difficile gratuit en ligne : 9 différences par image, certaines minuscules, 30 décors, chrono et étoiles. Sans téléchargement."}, "de": {"title": "Schwere Suchbilder: kostenlos online spielen", "description": "Schwere Suchbilder kostenlos online: 9 Fehler pro Bild, manche winzig, 30 Szenen, Uhr und Sterne. Jedes Level neu, ohne Download."}, "it": {"title": "Trova le differenze difficile: gratis online", "description": "Trova le differenze difficile gratis online: 9 differenze per immagine, alcune minuscole, 30 scene, cronometro e stelle. Senza download."}, "pl": {"title": "Znajdź różnice trudne – graj online za darmo", "description": "Trudne znajdź różnice za darmo online: 9 różnic na obrazek, niektóre malutkie, 30 scen, zegar i gwiazdki. Bez pobierania, każdy poziom nowy."}, "nl": {"title": "Zoek de verschillen moeilijk: gratis online", "description": "Moeilijke zoek de verschillen gratis online: 9 verschillen per plaatje, sommige piepklein, 30 plekken, een klok en sterren. Zonder downloaden."}, "sv": {"title": "Hitta felen svår: spela gratis online", "description": "Spela svåra hitta felen gratis online: 9 skillnader per bild, några pyttesmå, 30 miljöer, klocka och stjärnor. Ingen nedladdning."}, "ja": {"title": "難しい間違い探し 無料：大人向けの上級問題", "description": "難しい間違い探しを無料でオンラインで。1枚に違いが9か所、少しだけ小さい物や色のわずかな違いも。30の場面、毎回新しい問題、タイムと星つき。大人の脳トレに。"}, "ko": {"title": "어려운 틀린그림찾기: 무료 온라인", "description": "어려운 틀린그림찾기를 무료로: 그림마다 9군데, 아주 작은 차이도 있어요. 30가지 장면, 시계와 별, 매번 새 문제. 다운로드 없이."}},
  },
  {
    // Ahrefs 23 Nov 2026: US math color by number 1.3K KD 0 (+ color by number math 800); FR coloriage magique cp 10K KD 0 (+ ce1 4.8K,
    // ce2 3.5K, addition 1.4K, multiplication 1.3K). The US and French markets carry the page. <ColorByNumber math>.
    id: "colorbynumber-math",
    parent: "colorbynumber",
    name: {"en": "Math Color by Number", "es": "Colorear por números con sumas", "pt": "Pintar por números com contas", "tr": "İşlemli sayılarla boyama", "fr": "Coloriage magique calcul (CP, CE1, CE2)", "de": "Malen nach Zahlen mit Rechnen", "it": "Colora con i numeri e le operazioni", "pl": "Kolorowanka matematyczna", "nl": "Kleuren op nummer met sommen", "sv": "Måla efter nummer med matte", "ja": "計算ぬりえ", "ko": "계산 숫자 색칠하기"},
    slug: {"en": "math-color-by-number", "es": "colorear-por-numeros-sumas", "pt": "pintar-por-numeros-matematica", "tr": "islemli-sayilarla-boyama", "fr": "coloriage-magique-cp", "de": "malen-nach-zahlen-rechnen", "it": "colora-con-i-numeri-operazioni", "pl": "kolorowanka-matematyczna", "nl": "kleuren-op-nummer-sommen", "sv": "mala-efter-nummer-matte", "ja": "keisan-nurie", "ko": "math-color-by-number"},
    blurb: {"en": "Every square has a sum: work it out, and the answer is the colour to paint.", "es": "Cada casilla tiene una operación: resuélvela y el resultado es el color.", "pt": "Cada quadrado tem uma conta: resolva, e o resultado é a cor para pintar.", "tr": "Her karede bir işlem var: çöz, sonuç boyayacağın rengin numarası.", "fr": "Chaque case cache un calcul : le résultat donne la couleur à utiliser.", "de": "In jedem Kästchen steht eine Aufgabe: Das Ergebnis ist die Farbe.", "it": "In ogni casella c'è un'operazione: il risultato è il colore da usare.", "pl": "W każdym kwadracie jest działanie: wynik to kolor, którym malujesz.", "nl": "In elk vakje staat een som: het antwoord is de kleur die je gebruikt.", "sv": "I varje ruta står ett tal: svaret är färgen du ska måla med.", "ja": "マスの計算の答えが色の番号。解いてぬって、絵を完成させよう。", "ko": "칸마다 계산 문제가 있어요. 답이 칠할 색깔 번호예요."},
    seo: {"en": {"title": "Math Color by Number: Free Online Game", "description": "Play math color by number free online: solve addition, subtraction, times and divide sums to find each colour. 25 pictures, 3 sizes, no printing."}, "es": {"title": "Colorear por números con sumas: gratis online", "description": "Colorea por números resolviendo sumas, restas, multiplicaciones y divisiones. 25 dibujos, 3 tamaños, gratis online y sin imprimir."}, "pt": {"title": "Pintar por números com contas: grátis online", "description": "Pinte por números resolvendo contas de adição, subtração, multiplicação e divisão. 25 desenhos, 3 tamanhos, grátis online, sem imprimir."}, "tr": {"title": "İşlemli Sayılarla Boyama: Ücretsiz Online", "description": "Toplama, çıkarma, çarpma ve bölme işlemlerini çöz, rengi bul ve boya. 25 resim, 3 boyut, ücretsiz online, çıktı almadan."}, "fr": {"title": "Coloriage magique CP, CE1, CE2 : en ligne", "description": "Coloriage magique en ligne et gratuit : additions (CP), soustractions (CE1), multiplications et divisions (CE2). 25 dessins, sans impression."}, "de": {"title": "Malen nach Zahlen mit Rechnen: kostenlos", "description": "Malen nach Zahlen mit Rechenaufgaben: Plus, Minus, Mal und Geteilt lösen und die Farbe finden. 25 Bilder, 3 Größen, kostenlos online."}, "it": {"title": "Colora con i numeri e le operazioni: gratis", "description": "Colora con i numeri risolvendo addizioni, sottrazioni, moltiplicazioni e divisioni. 25 disegni, 3 misure, gratis online, senza stampare."}, "pl": {"title": "Kolorowanka matematyczna online za darmo", "description": "Kolorowanka matematyczna online: dodawanie, odejmowanie, mnożenie i dzielenie, a wynik to kolor. 25 obrazków, 3 rozmiary, bez drukowania."}, "nl": {"title": "Kleuren op nummer met sommen: gratis online", "description": "Kleur op nummer met plus-, min-, keer- en deelsommen: het antwoord is de kleur. 25 plaatjes, 3 maten, gratis online, zonder printen."}, "sv": {"title": "Måla efter nummer med matte: gratis online", "description": "Måla efter nummer med plus, minus, gånger och delat: svaret är färgen. 25 bilder, 3 storlekar, gratis online, utan att skriva ut."}, "ja": {"title": "計算ぬりえ 無料：たし算・ひき算・かけ算で色ぬり", "description": "計算ぬりえを無料でオンラインで。たし算、ひき算、かけ算、わり算の答えが色の番号。25の絵と3つの大きさ、印刷いらずで小学生の計算練習に。"}, "ko": {"title": "계산 숫자 색칠하기: 무료 온라인", "description": "덧셈, 뺄셈, 곱셈, 나눗셈 문제를 풀어 색깔을 찾고 칠해요. 그림 25가지, 크기 3가지, 인쇄 없이 무료 온라인."}},
  },
];

const byId = new Map(variants.map((v) => [v.id, v]));

/** Variation pages with their own cover (/covers/<variant id>.webp, drawn in scripts/covers). */
const variantCovers = new Set<string>(["wordsearch-christmas", "bingo-christmas", "scramble-christmas", "hopsketch-christmas", "xmasquiz-emoji", "xmasquiz-movies", "xmasquiz-riddles", "bingo-caller", "solitaire-christmas", "mahjong-christmas", "jigsaw-christmas", "crossword-christmas", "wordsearch-newyear", "bingo-newyear", "xmasquiz-newyear", "wordsearch-valentine", "crossword-valentine"]);
export const variantCoverUrl = (v?: Variant) => (v && variantCovers.has(v.id) ? `/covers/${v.id}.webp` : null);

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
    const seen = new Set<string>();
    // two games on one slug used to build silently, the later one taking the page (pl "kulki", 23 Nov 2026)
    for (const g of games) {
      if (seen.has(g.slug[l])) throw new Error(`game ${g.id}: slug "${g.slug[l]}" (${l}) is already taken by another game`);
      seen.add(g.slug[l]);
    }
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
  "christmas-riddles-with-answers": "xmasquiz-riddles",
  "christmas-party-games": "bingo-christmas",
  "christmas-word-scramble": "scramble-christmas",
  // the country guides rank near page one in pt/es/it/de (Search Console, 23 Nov 2026): their Play goes straight to that region's map
  "central-american-countries": "mapquiz-central-america",
  "south-american-countries": "mapquiz-south-america",
  "countries-of-africa": "mapquiz-africa",
};

export function variantForGuide(source: string): Variant | undefined {
  const id = guidePlays[source];
  return id ? byId.get(id) : undefined;
}
