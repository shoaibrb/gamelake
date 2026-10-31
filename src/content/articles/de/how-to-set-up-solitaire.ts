import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-set-up-solitaire",
  slug: "solitaer-regeln",
  game: "solitaire",
  title: "Solitär Regeln: So legst du Solitär mit echten Karten aus",
  seoTitle: "Solitär Regeln und Aufbau (Klondike) | GameLake",
  description:
    "Klassisches Solitär mit echten Karten auslegen: 7 Spalten, 28 Karten, oberste Karte offen, 24 im Talon. Schritt für Schritt, mit Bild und allen Regeln.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Misch ein normales Kartenspiel mit 52 Karten und leg von links nach rechts **sieben Spalten** aus: 1 Karte in die erste, 2 in die zweite, bis 7 in die letzte, insgesamt **28 Karten**. Nur die oberste Karte jeder Spalte liegt offen. Die übrigen **24 Karten** kommen verdeckt als Talon (Nachziehstapel) zur Seite, und über den Spalten lässt du Platz für vier Ablagestapel.",
  sections: [
    {
      heading: "Was du brauchst",
      blocks: [
        {
          type: "p",
          text: "Das Spiel, das meist einfach Solitär heißt, ist **Klondike**, die Version, die die meisten vom Computer kennen. Du brauchst ein normales Kartenspiel mit 52 Karten ohne Joker und einen Tisch mit Platz für eine Reihe aus sieben Karten und eine Reihe darüber. Das ist alles.",
        },
      ],
    },
    {
      heading: "Solitär auslegen, Schritt für Schritt",
      blocks: [
        {
          type: "ol",
          items: [
            "**Misch** die Karten gut. Nach einer fertigen Partie sind sie nach Farben sortiert, also misch sie mehrmals gründlich.",
            "**Erster Durchgang:** Leg eine Karte **offen** als Anfang der ersten Spalte ganz links. Dann leg je eine Karte **verdeckt** auf jeden der sechs Plätze rechts davon. Jetzt hast du sieben Spalten mit je einer Karte.",
            "**Zweiter Durchgang:** Überspring die erste Spalte. Leg eine Karte **offen** auf die zweite Spalte, dann je eine **verdeckt** auf die Spalten drei bis sieben.",
            "**Mach so weiter:** Jeder Durchgang beginnt eine Spalte weiter rechts, mit der ersten Karte offen und den übrigen verdeckt. Im siebten Durchgang legst du nur noch eine offene Karte auf die siebte Spalte.",
            "**Kontrolle:** Die Spalten sollten 1, 2, 3, 4, 5, 6 und 7 Karten haben, jede mit genau einer offenen Karte obendrauf. Das sind 28 Karten.",
            "**Talon:** Leg die übrigen 24 Karten verdeckt über die erste Spalte. Lass daneben Platz für die Ablage (die Karten, die du aufdeckst).",
            "**Ablagestapel:** Lass über den rechten Spalten vier Plätze frei, einen für jede Farbe. Am Anfang sind sie leer.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "solitaire", layout: "setup" },
          alt: "Die Solitär-Auslage. Oben: der Talon mit 24 verdeckten Karten, eine leere Ablage und vier leere Plätze für die Ablagestapel. Darunter sieben Spalten mit 1 bis 7 Karten von links nach rechts, bei jeder ist nur die oberste Karte offen.",
          caption:
            "Frisch ausgelegt: sieben Spalten mit 1 bis 7 Karten (nur die oberste offen), der Talon mit 24 Karten oben links und vier leere Ablagestapel oben rechts.",
        },
        {
          type: "tip",
          text: "Pro Durchgang eine Karte pro Spalte auszulegen ist die traditionelle Methode. Wenn du lieber jede Spalte auf einmal auslegst, geht das bei gut gemischten Karten auch: Leg die Karten verdeckt aus und dreh am Ende die oberste um.",
        },
      ],
    },
    {
      heading: "Wie die einzelnen Bereiche heißen",
      blocks: [
        {
          type: "table",
          head: ["Bereich", "Wo", "Wofür"],
          rows: [
            [
              "Spielfeld",
              "Die sieben Spalten",
              "Hier passiert das meiste. Du legst absteigend in abwechselnden Farben an.",
            ],
            [
              "Talon",
              "Verdeckter Stapel oben links",
              "Die 24 nicht ausgeteilten Karten. Du deckst sie auf, wenn dir die Züge ausgehen.",
            ],
            [
              "Ablage",
              "Neben dem Talon",
              "Die aufgedeckten Karten vom Talon. Die oberste davon kannst du spielen.",
            ],
            [
              "Ablagestapel",
              "Vier Plätze oben rechts",
              "Einer pro Farbe, aufsteigend vom Ass bis zum König. Fülle alle vier, um zu gewinnen.",
            ],
          ],
        },
        {
          type: "p",
          text: "Wenn also jemand fragt, **wie viele Reihen Solitär hat**, lautet die Antwort: **sieben Spalten** im Spielfeld (manche nennen sie Reihen oder Stapel), dazu Talon, Ablage und vier Ablagestapel darüber.",
        },
      ],
    },
    {
      heading: "So wird gespielt, wenn alles liegt",
      blocks: [
        {
          type: "ul",
          items: [
            "**Ziel:** Bring alle 52 Karten auf die vier Ablagestapel, jede Farbe vom Ass bis zum König.",
            "**Anlegen im Spielfeld:** Leg eine Karte auf eine offene Karte, die einen Wert höher ist und die **andere Farbe** hat. Eine rote 9 kommt auf eine schwarze 10, eine schwarze 6 auf eine rote 7.",
            "**Reihen verschieben:** Du kannst eine ganze Reihe offener Karten zusammen verschieben, solange ihre unterste Karte an die neue Stelle passt.",
            "**Karten umdrehen:** Verschiebst du die letzte offene Karte einer Spalte, dreh die verdeckte Karte darunter um.",
            "**Leere Spalten:** Nur ein König oder eine Reihe, die mit einem König beginnt, darf in eine leere Spalte.",
            "**Der Talon:** Deck Karten vom Talon auf die Ablage auf. Die oberste Karte der Ablage darf ins Spielfeld oder auf einen Ablagestapel. Ist der Talon leer, dreh die Ablage um, und sie wird zum neuen Talon.",
          ],
        },
        {
          type: "h3",
          text: "1 Karte oder 3 Karten ziehen?",
        },
        {
          type: "p",
          text: "Beim **Ziehen von 1 Karte** deckst du immer eine Karte vom Talon auf, und bei jedem Durchgang kommt jede Karte einmal dran. Beim **Ziehen von 3 Karten** deckst du drei auf einmal auf und kannst nur die oberste spielen, deshalb bleiben manche Karten verborgen, bis sich die Reihenfolge verschiebt. 1 Karte ist leichter und die bessere Wahl, solange du lernst. Manche Hausregeln und Zählweisen wie Vegas begrenzen außerdem, wie oft du durch den Talon gehen darfst.",
        },
      ],
    },
    {
      heading: "Häufige Fehler beim Auslegen",
      blocks: [
        {
          type: "ul",
          items: [
            "**Zu viele offene Karten.** Nur die oberste Karte jeder Spalte liegt am Anfang offen.",
            "**Falsch gezählt.** Hat der Talon nicht 24 Karten, stimmt eine Spalte nicht. Zähl nach: 1 bis 7.",
            "**Spalten falsch herum.** Die Spalte mit einer Karte liegt links und die mit sieben rechts (gespiegelt ändert sich am Spiel nichts, aber so beschreibt es jeder).",
            "**Joker drin gelassen.** Klassisches Solitär wird mit 52 Karten gespielt.",
          ],
        },
        {
          type: "p",
          text: "Keine Lust zu mischen? GameLake teilt für dich aus, mit 1 Karte ziehen bei Leicht und Täglich, 3 Karten ziehen bei Mittel und Schwer, und jede Verteilung wird von einem Solver geprüft, damit sie lösbar ist. Wenn du bereit für Strategie bist, lies [Solitär gewinnen: 10 Tricks](/de/ratgeber/solitaer-gewinnen-tricks/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie viele Karten legt man bei Solitär aus?",
      "28 Karten in sieben Spalten (1, 2, 3, 4, 5, 6 und 7 Karten), wobei die oberste Karte jeder Spalte offen liegt. Die anderen 24 Karten bilden den Talon.",
    ],
    [
      "Wie viele Reihen hat Solitär?",
      "Sieben Spalten im Spielfeld, manchmal auch Reihen oder Stapel genannt. Darüber liegen Talon, Ablage und vier Plätze für die Ablagestapel.",
    ],
    [
      "Welche Karten liegen bei Solitär offen?",
      "Am Anfang nur die oberste Karte jeder der sieben Spalten. Die nächste Karte drehst du um, sobald die offenen Karten einer Spalte weggezogen werden.",
    ],
    [
      "Wie viele Karten hat der Talon?",
      "24. Ein Spiel mit 52 Karten minus die 28, die ins Spielfeld ausgelegt werden.",
    ],
    [
      "Kann man Solitär mit zwei Kartenspielen spielen?",
      "Klassisches Klondike nutzt ein Kartenspiel. [Spider Solitär](/de/spiele/spider-solitaer/) ist das beliebte Spiel mit zwei Kartenspielen und zehn Spalten.",
    ],
  ],
  related: [
    "how-to-play-solitaire",
    "how-to-win-solitaire",
    "how-to-play-sudoku",
    "how-to-win-minesweeper",
  ],
};

export default article;
