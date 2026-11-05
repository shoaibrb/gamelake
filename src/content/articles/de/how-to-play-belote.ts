import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-belote",
  slug: "belote-regeln",
  game: "belote",
  title: "Belote Regeln: So spielst du das französische Kartenspiel",
  seoTitle: "Belote Regeln: Anleitung für Anfänger | GameLake",
  description:
    "Belote Regeln einfach erklärt: 32 Karten, Geben, Trumpf nehmen, Kartenwerte, Bedienen und Trumpfen, Belote-Rebelote, dedans und Capot.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Belote ist ein französisches Kartenspiel für **vier Spieler in zwei Teams**, die Partner sitzen sich gegenüber. Gespielt wird mit **32 Karten** (7 bis Ass). Nach dem Geben wird eine Karte aufgedeckt, und die Spieler entscheiden, wer **ihre Farbe als Trumpf nimmt**. Dann folgen **8 Stiche**: Farbe bedienen, trumpfen, wenn du nicht bedienen kannst, und einen Gegner übertrumpfen, wenn möglich. Die Karten zählen Punkte (**Trumpf-Bube 20, Trumpf-Neun 14**), 162 pro Spiel. Das Team, das genommen hat, muss **mehr Punkte als die Verteidiger** machen, sonst ist es **dedans** (französisch „drin“) und die Verteidiger bekommen alles.",
  sections: [
    {
      heading: "Spieler und Karten",
      blocks: [
        {
          type: "p",
          text: "Belote wird mit **32 Karten** gespielt: 7, 8, 9, 10, Bube, Dame, König und Ass in jeder Farbe. Vier Spieler bilden **zwei Teams**, die Partner sitzen sich gegenüber. Gespielt wird nach **rechts** (gegen den Uhrzeigersinn), wie in Frankreich.",
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "belote", tags: ["", "", "Partner", ""] },
          alt: "Ein runder grüner Kartentisch von oben. Du unten, Shelly links, Hops oben als dein Partner markiert und Pip rechts.",
          caption: "Du und Hops gegen Shelly und Pip, wie bei Belote auf GameLake.",
        },
      ],
    },
    {
      heading: "Geben und die aufgedeckte Karte",
      blocks: [
        {
          type: "p",
          text: "Der Geber teilt jedem **5 Karten** aus (3, dann 2) und legt die nächste Karte **offen** in die Mitte. Diese Karte schlägt eine Trumpffarbe vor.",
        },
      ],
    },
    {
      heading: "Trumpf nehmen (das Reizen)",
      blocks: [
        {
          type: "ol",
          items: [
            "**Erste Runde:** Beginnend beim Spieler rechts vom Geber **nimmt** jeder (die Farbe der aufgedeckten Karte wird Trumpf) oder **passt**.",
            "**Zweite Runde:** Haben alle gepasst, darf jeder **eine andere Farbe** als Trumpf wählen oder wieder passen.",
            "Passen alle vier zweimal, werden die Karten eingesammelt und der nächste Spieler gibt.",
          ],
        },
        {
          type: "p",
          text: "Wer nimmt, bekommt die **aufgedeckte Karte und 2 weitere**, alle anderen **3 weitere**. Jetzt hat jeder 8 Karten. Das Team des Nehmers sind die **Nehmer**, das andere Team die **Verteidiger**.",
        },
      ],
    },
    {
      heading: "Rangfolge und Punkte der Karten",
      blocks: [
        {
          type: "table",
          head: ["Karte", "In Trumpf", "In anderen Farben"],
          rows: [
            ["Bube", "20 (höchste)", "2"],
            ["9", "14", "0"],
            ["Ass", "11", "11 (höchste)"],
            ["10", "10", "10"],
            ["König", "4", "4"],
            ["Dame", "3", "3"],
            ["8", "0", "0"],
            ["7", "0", "0"],
          ],
          caption: "Trumpf: J, 9, A, 10, K, Q, 8, 7. Andere Farben: A, 10, K, Q, J, 9, 8, 7.",
        },
        {
          type: "p",
          text: "Alle Karten zusammen sind **152 Punkte** wert, und der letzte Stich bringt **10 mehr** (dix de der, „zehn vom Letzten“): **162 Punkte** in jedem Spiel.",
        },
      ],
    },
    {
      heading: "Die Stiche spielen",
      blocks: [
        {
          type: "p",
          text: "Der Spieler rechts vom Geber spielt zum ersten Stich aus. Die Regeln:",
        },
        {
          type: "ul",
          items: [
            "**Farbe bedienen**, wenn du kannst.",
            "Wird **Trumpf ausgespielt**, musst du einen **höheren Trumpf** als den besten auf dem Tisch legen, wenn du kannst.",
            "**Kannst du nicht bedienen?** Dann musst du **trumpfen**, außer dein **Partner liegt vorn** (dann darfst du jede Karte spielen).",
            "Hat ein Gegner schon getrumpft, musst du **übertrumpfen**, wenn du kannst; wenn nicht, musst du trotzdem Trumpf spielen (**untertrumpfen**).",
            "Ohne die Farbe und ohne Trumpf spielst du eine beliebige Karte.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "belote", trick: ["9s", "7s", "10h", "Kh"], lead: 2, winner: 0, ring: ["9s"], warn: ["7s"] },
          alt: "Ein Stich mit Pik als Trumpf. Hops oben hat die Herz-10 ausgespielt, Shelly links hat mit der Pik-7 getrumpft (orange umrandet), du hast mit der Pik-9 übertrumpft (hellgrün umrandet) und Pip rechts hat den Herz-König gespielt. Ein Pfeil zeigt auf dich.",
          caption: "Pik ist Trumpf. Hops spielt die Herz-10 aus, Shelly trumpft mit der 7. Du hast auch kein Herz, also musst du übertrumpfen: Deine Pik-9 macht den Stich.",
        },
        {
          type: "p",
          text: "Den Stich gewinnt der **höchste Trumpf** oder, wenn keiner gespielt wurde, die **höchste Karte der ausgespielten Farbe**.",
        },
      ],
    },
    {
      heading: "Belote und Rebelote",
      blocks: [
        {
          type: "p",
          text: "Hast du **König und Dame in Trumpf**, bekommst du **20 Punkte**. Sag „Belote“, wenn du die erste der beiden spielst, und „Rebelote“ bei der zweiten. Auf GameLake wird das für dich angesagt.",
        },
      ],
    },
    {
      heading: "Ein Spiel werten: geschafft, dedans oder Capot",
      blocks: [
        {
          type: "ul",
          items: [
            "**Die Nehmer schaffen es**, wenn sie **mehr** Punkte machen als die Verteidiger (Belote mitgezählt). Dann schreibt jedes Team seine eigenen Punkte.",
            "**Dedans** („drin“): Machen die Nehmer weniger, bekommen die Verteidiger **alle 162 Punkte** und alle Meldungen (Belote-Rebelote bleibt bei dem Team, das sie hatte).",
            "**Litige** („Streitfall“): Gleichstand. Die Verteidiger schreiben ihre Punkte, die Punkte der Nehmer gehen an die Gewinner des nächsten Spiels.",
            "**Capot:** Ein Team, das **alle 8 Stiche** macht, bekommt **252** statt 162.",
          ],
        },
        {
          type: "p",
          text: "Das erste Team mit **1000 Punkten** am Ende eines Spiels gewinnt die Partie (GameLake bietet auch 500 und 1500). Wie man zählt, steht Schritt für Schritt in [Punkte zählen bei Belote](/de/ratgeber/belote-punkte-zaehlen/).",
        },
      ],
    },
    {
      heading: "Meldungen (optional)",
      blocks: [
        {
          type: "p",
          text: "Viele Runden spielen mit **Meldungen** (französisch annonces): Bonuspunkte für Folgen und vier Gleiche auf der Hand, angesagt mit deiner ersten Karte. Eine Terz (tierce, 3 Karten in Folge) zählt 20, ein Fünfziger (cinquante, 4) 50, ein Hunderter (cent, 5) 100; vier Buben 200, vier Neunen 150 und vier Asse, Zehnen, Könige oder Damen 100. Nur das Team mit der besten Meldung schreibt seine Meldungen. Auf GameLake sind sie standardmäßig aus, wie in den meisten Online-Räumen.",
        },
        {
          type: "p",
          text: "Bereit? [Belote auf GameLake](/de/spiele/belote/) macht Hops, die Schildkröte, zu deinem Partner, und **Zeig's mir** sagt dir, ob du nehmen sollst und welche Karte du spielen kannst.",
        },
      ],
    },
  ],
  faq: [
    [
      "Mit wie vielen Karten spielt man Belote?",
      "Mit 32: 7, 8, 9, 10, Bube, Dame, König und Ass jeder Farbe. Jeder Spieler bekommt 8.",
    ],
    [
      "Was ist die höchste Karte bei Belote?",
      "Der Trumpf-Bube (20 Punkte), dann die Trumpf-Neun (14). In den anderen Farben ist das Ass die höchste Karte.",
    ],
    [
      "Wie viele Punkte gibt es in einem Belote-Spiel?",
      "162: 152 in den Karten und 10 für den letzten Stich. Ein Capot (alle 8 Stiche) zählt 252.",
    ],
    [
      "Was bedeutet dedans bei Belote?",
      "Das Team, das genommen hat, hat weniger Punkte gemacht als die Verteidiger. Die Verteidiger schreiben dann alle 162 Punkte des Spiels.",
    ],
    [
      "Muss man bei Belote trumpfen?",
      "Ja, wenn du nicht bedienen kannst, außer dein Partner liegt im Stich schon vorn.",
    ],
    [
      "Was ist Belote-Rebelote?",
      "König und Dame in Trumpf auf der Hand. Das zählt 20 Punkte und wird beim Spielen jeder der beiden Karten angesagt.",
    ],
  ],
  related: ["belote-scoring", "how-to-play-spades", "how-to-play-hearts", "spades-strategy"],
};

export default article;
