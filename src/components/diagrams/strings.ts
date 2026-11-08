import type { Locale } from "@/lib/i18n";
import type { PinballPart } from "@/content/articles/types";

/**
 * Words drawn inside guide diagrams that don't come from the article data.
 * Any new diagram kind that draws fixed text must add its words here (in all
 * six languages) rather than hard-coding English in Diagram.tsx.
 * Card ranks and suits (A, K, Q, J, ♠ …) are game content and stay as they are.
 */
export type DiagramStrings = {
  solitaire: {
    stock: string;
    waste: string;
    foundations: string;
    tableau: string;
    buildDown: string;
    empty: string;
    kingOnly: string;
  };
  checkers: { top: string; bottom: string };
  /** Mancala store labels (yours on the right, Hops' on the left). */
  mancala: { you: string; foe: string };
  jigsaw: {
    corner: string;
    cornerSub: string;
    edge: string;
    edgeSub: string;
    middle: string;
    middleSub: string;
  };
  /** 2048 swipe label. `{dir}` is replaced by the matching word in `dirs` (leave it out if the arrow is enough). */
  g2048: {
    swipe: string;
    after: string;
    dirs: { up: string; down: string; left: string; right: string };
  };
  /** Pinball table parts. */
  pinball: Record<PinballPart, string>;
  /** Hearts table: the bottom seat's name (the others are Hop, Pip and Shelly). */
  hearts: { you: string };
  /** Okey: labels under the face-up indicator tile and the okey (wild) tile. */
  okey: { indicator: string; okey: string };
};

export const diagramStrings: Record<Locale, DiagramStrings> = {
  en: {
    solitaire: {
      stock: "Stock (24)",
      waste: "Waste",
      foundations: "Foundations (build A → K)",
      tableau: "Tableau: 7 columns, 28 cards",
      buildDown: "Down one rank, opposite colour",
      empty: "empty",
      kingOnly: "Only a King (or a run from a King)",
    },
    mancala: { you: "Your store", foe: "Hops' store" },
    checkers: {
      top: "Ivory (Hops) moves down the board",
      bottom: "Teal (you) moves up and goes first",
    },
    jigsaw: {
      corner: "Corner",
      cornerSub: "2 straight sides",
      edge: "Edge",
      edgeSub: "1 straight side",
      middle: "Middle",
      middleSub: "no straight side",
    },
    g2048: {
      swipe: "Swipe {dir}",
      after: "After swiping {dir}",
      dirs: { up: "up", down: "down", left: "left", right: "right" },
    },
    hearts: { you: "You" },
    okey: { indicator: "Indicator", okey: "Okey" },
    pinball: {
      lanes: "L-A-K-E lanes",
      bumpers: "Lantern bumpers",
      moon: "M-O-O-N targets",
      drops: "Drop targets",
      whirlpool: "Whirlpool",
      bay: "Reed Bay",
      light: "Lighthouse lane",
      scoops: "Scoops",
      orbits: "Orbit",
      slings: "Slingshot",
      inlanes: "Inlane",
      outlanes: "Outlane",
      flippers: "Flipper",
      plunger: "Plunger",
      drain: "Drain",
      mult: "Multiplier",
      kickbacks: "Kickback",
    },
  },
  es: {
    solitaire: {
      stock: "Mazo (24)",
      waste: "Descarte",
      foundations: "Fundaciones (de A a K)",
      tableau: "Mesa: 7 columnas, 28 cartas",
      buildDown: "Un número menos, color contrario",
      empty: "vacía",
      kingOnly: "Solo un rey (o serie desde un rey)",
    },
    mancala: { you: "Tu almacén", foe: "Almacén de Hops" },
    checkers: {
      top: "Marfil (Hops) baja por el tablero",
      bottom: "Turquesa (tú) sube y sale primero",
    },
    jigsaw: {
      corner: "Esquina",
      cornerSub: "2 lados rectos",
      edge: "Borde",
      edgeSub: "1 lado recto",
      middle: "Centro",
      middleSub: "ningún lado recto",
    },
    g2048: {
      swipe: "Desliza",
      after: "Tras deslizar",
      dirs: { up: "arriba", down: "abajo", left: "izquierda", right: "derecha" },
    },
    hearts: { you: "Tú" },
    okey: { indicator: "Indicador", okey: "Okey" },
    pinball: {
      lanes: "Carriles L-A-K-E",
      bumpers: "Bumpers farol",
      moon: "Dianas M-O-O-N",
      drops: "Dianas abatibles",
      whirlpool: "Remolino",
      bay: "Bahía de Juncos",
      light: "Carril del faro",
      scoops: "Hoyos lanzadores",
      orbits: "Órbita",
      slings: "Goma",
      inlanes: "Carril interior",
      outlanes: "Carril exterior",
      flippers: "Flipper",
      plunger: "Lanzador",
      drain: "Desagüe",
      mult: "Multiplicador",
      kickbacks: "Rebote",
    },
  },
  pt: {
    solitaire: {
      stock: "Monte (24)",
      waste: "Descarte",
      foundations: "Fundações (de A a K)",
      tableau: "Mesa: 7 colunas, 28 cartas",
      buildDown: "Um valor abaixo, cor oposta",
      empty: "vazia",
      kingOnly: "Só um Rei (ou sequência do Rei)",
    },
    mancala: { you: "Seu depósito", foe: "Depósito do Hops" },
    checkers: {
      top: "Marfim (Hops) desce o tabuleiro",
      bottom: "Turquesa (você) sobe e começa",
    },
    jigsaw: {
      corner: "Canto",
      cornerSub: "2 lados retos",
      edge: "Borda",
      edgeSub: "1 lado reto",
      middle: "Meio",
      middleSub: "nenhum lado reto",
    },
    g2048: {
      swipe: "Deslize",
      after: "Depois de deslizar",
      dirs: { up: "cima", down: "baixo", left: "esquerda", right: "direita" },
    },
    hearts: { you: "Você" },
    okey: { indicator: "Indicador", okey: "Okey" },
    pinball: {
      lanes: "Pistas L-A-K-E",
      bumpers: "Bumpers lanterna",
      moon: "Alvos M-O-O-N",
      drops: "Alvos que caem",
      whirlpool: "Redemoinho",
      bay: "Baía dos Juncos",
      light: "Pista do farol",
      scoops: "Buracos lançadores",
      orbits: "Órbita",
      slings: "Estilingue",
      inlanes: "Pista interna",
      outlanes: "Pista externa",
      flippers: "Flipper",
      plunger: "Lançador",
      drain: "Ralo",
      mult: "Multiplicador",
      kickbacks: "Rebote",
    },
  },
  tr: {
    solitaire: {
      stock: "Deste (24)",
      waste: "Açık kartlar",
      foundations: "Temeller (A'dan K'ya)",
      tableau: "Masa: 7 sütun, 28 kart",
      buildDown: "Bir küçük, zıt renk",
      empty: "boş",
      kingOnly: "Yalnızca Papaz (veya Papazlı dizi)",
    },
    mancala: { you: "Senin hazinen", foe: "Hops'un hazinesi" },
    checkers: {
      top: "Fildişi (Hops) aşağı doğru ilerler",
      bottom: "Turkuaz (sen) yukarı çıkar, önce oynar",
    },
    jigsaw: {
      corner: "Köşe",
      cornerSub: "2 düz kenar",
      edge: "Kenar",
      edgeSub: "1 düz kenar",
      middle: "Orta",
      middleSub: "düz kenar yok",
    },
    g2048: {
      swipe: "Kaydır",
      after: "Kaydırdıktan sonra",
      dirs: { up: "yukarı", down: "aşağı", left: "sola", right: "sağa" },
    },
    hearts: { you: "Sen" },
    okey: { indicator: "Gösterge", okey: "Okey" },
    pinball: {
      lanes: "L-A-K-E şeritleri",
      bumpers: "Fener tamponları",
      moon: "M-O-O-N hedefleri",
      drops: "Düşen hedefler",
      whirlpool: "Girdap",
      bay: "Sazlık Koyu",
      light: "Fener şeridi",
      scoops: "Fırlatma delikleri",
      orbits: "Yörünge",
      slings: "Sapan",
      inlanes: "İç şerit",
      outlanes: "Dış şerit",
      flippers: "Palet",
      plunger: "Fırlatıcı",
      drain: "Çıkış",
      mult: "Çarpan",
      kickbacks: "Geri tepme",
    },
  },
  fr: {
    solitaire: {
      stock: "Talon (24)",
      waste: "Défausse",
      foundations: "Fondations (de A à K)",
      tableau: "Tableau : 7 colonnes, 28 cartes",
      buildDown: "Un rang de moins, autre couleur",
      empty: "vide",
      kingOnly: "Un Roi seulement (ou sa suite)",
    },
    mancala: { you: "Votre grenier", foe: "Grenier de Hops" },
    checkers: {
      top: "Ivoire (Hops) descend le plateau",
      bottom: "Turquoise (vous) monte et commence",
    },
    jigsaw: {
      corner: "Coin",
      cornerSub: "2 côtés droits",
      edge: "Bord",
      edgeSub: "1 côté droit",
      middle: "Milieu",
      middleSub: "aucun côté droit",
    },
    g2048: {
      swipe: "Glissez",
      after: "Après le glissement",
      dirs: { up: "haut", down: "bas", left: "gauche", right: "droite" },
    },
    hearts: { you: "Vous" },
    okey: { indicator: "Indicateur", okey: "Okey" },
    pinball: {
      lanes: "Couloirs L-A-K-E",
      bumpers: "Bumpers lanternes",
      moon: "Cibles M-O-O-N",
      drops: "Cibles tombantes",
      whirlpool: "Tourbillon",
      bay: "Baie des Roseaux",
      light: "Couloir du phare",
      scoops: "Trous éjecteurs",
      orbits: "Orbite",
      slings: "Slingshot",
      inlanes: "Couloir intérieur",
      outlanes: "Couloir extérieur",
      flippers: "Flip",
      plunger: "Lanceur",
      drain: "Trou",
      mult: "Multiplicateur",
      kickbacks: "Kickback",
    },
  },
  de: {
    solitaire: {
      stock: "Talon (24)",
      waste: "Ablage",
      foundations: "Ablagestapel (A bis K)",
      tableau: "Spielfeld: 7 Reihen, 28 Karten",
      buildDown: "Einen Wert tiefer, andere Farbe",
      empty: "leer",
      kingOnly: "Nur König (oder Folge ab König)",
    },
    mancala: { you: "Dein Speicher", foe: "Hops' Speicher" },
    checkers: {
      top: "Elfenbein (Hops) zieht nach unten",
      bottom: "Türkis (du) zieht nach oben und beginnt",
    },
    jigsaw: {
      corner: "Ecke",
      cornerSub: "2 gerade Seiten",
      edge: "Rand",
      edgeSub: "1 gerade Seite",
      middle: "Mitte",
      middleSub: "keine gerade Seite",
    },
    g2048: {
      swipe: "Wischen",
      after: "Nach dem Wischen",
      dirs: { up: "hoch", down: "runter", left: "links", right: "rechts" },
    },
    hearts: { you: "Du" },
    okey: { indicator: "Anzeiger", okey: "Okey" },
    pinball: {
      lanes: "L-A-K-E-Bahnen",
      bumpers: "Laternen-Bumper",
      moon: "M-O-O-N-Ziele",
      drops: "Fallziele",
      whirlpool: "Strudel",
      bay: "Schilfbucht",
      light: "Leuchtturm-Bahn",
      scoops: "Auswurflöcher",
      orbits: "Orbit",
      slings: "Schleuder",
      inlanes: "Innenbahn",
      outlanes: "Außenbahn",
      flippers: "Flipper",
      plunger: "Abzug",
      drain: "Aus",
      mult: "Multiplikator",
      kickbacks: "Kickback",
    },
  },
  it: {
    solitaire: {
      stock: "Mazzo (24)",
      waste: "Scarti",
      foundations: "Pile base (dall'A al K)",
      tableau: "Tableau: 7 colonne, 28 carte",
      buildDown: "Un valore in meno, colore opposto",
      empty: "vuota",
      kingOnly: "Solo un Re (o una sequenza che parte da un Re)",
    },
    mancala: { you: "Il tuo deposito", foe: "Il deposito di Hops" },
    checkers: {
      top: "Avorio (Hops) scende lungo la scacchiera",
      bottom: "Verde acqua (tu) sale e muove per primo",
    },
    jigsaw: {
      corner: "Angolo",
      cornerSub: "2 lati dritti",
      edge: "Bordo",
      edgeSub: "1 lato dritto",
      middle: "Centro",
      middleSub: "nessun lato dritto",
    },
    g2048: {
      swipe: "Scorri {dir}",
      after: "Dopo aver scorso {dir}",
      dirs: { up: "in alto", down: "in basso", left: "a sinistra", right: "a destra" },
    },
    hearts: { you: "Tu" },
    okey: { indicator: "Indicatore", okey: "Okey" },
    pinball: {
      lanes: "Corsie L-A-K-E",
      bumpers: "Bumper lanterna",
      moon: "Bersagli M-O-O-N",
      drops: "Bersagli a caduta",
      whirlpool: "Vortice",
      bay: "Baia dei Giunchi",
      light: "Corsia del faro",
      scoops: "Buche",
      orbits: "Orbita",
      slings: "Fionda",
      inlanes: "Corsia interna",
      outlanes: "Corsia esterna",
      flippers: "Flipper",
      plunger: "Lanciapalla",
      drain: "Buca finale",
      mult: "Moltiplicatore",
      kickbacks: "Rilancio",
    },
  },
  pl: {
    solitaire: {
      stock: "Talia (24)",
      waste: "Stos odrzuconych",
      foundations: "Stosy końcowe (budujesz A → K)",
      tableau: "Układ: 7 kolumn, 28 kart",
      buildDown: "O jeden niżej, przeciwny kolor",
      empty: "puste",
      kingOnly: "Tylko król (lub ciąg zaczynający się od króla)",
    },
    mancala: { you: "Twój magazyn", foe: "Magazyn Hopsa" },
    checkers: {
      top: "Kremowe (Hops) idą w dół planszy",
      bottom: "Turkusowe (ty) idą w górę i ruszają pierwsze",
    },
    jigsaw: {
      corner: "Róg",
      cornerSub: "2 proste boki",
      edge: "Brzeg",
      edgeSub: "1 prosty bok",
      middle: "Środek",
      middleSub: "bez prostego boku",
    },
    g2048: {
      swipe: "Przesuń {dir}",
      after: "Po przesunięciu {dir}",
      dirs: { up: "w górę", down: "w dół", left: "w lewo", right: "w prawo" },
    },
    hearts: { you: "Ty" },
    okey: { indicator: "Wskaźnik", okey: "Okey" },
    pinball: {
      lanes: "Tory L-A-K-E",
      bumpers: "Latarniowe bumpery",
      moon: "Cele M-O-O-N",
      drops: "Cele opadające",
      whirlpool: "Wir",
      bay: "Trzcinowa zatoka",
      light: "Tor latarni",
      scoops: "Zagłębienia",
      orbits: "Orbita",
      slings: "Proca",
      inlanes: "Tor wewnętrzny",
      outlanes: "Tor zewnętrzny",
      flippers: "Łapka",
      plunger: "Wyrzutnia",
      drain: "Odpływ",
      mult: "Mnożnik",
      kickbacks: "Kickback",
    },
  },
};
