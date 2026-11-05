import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-okey",
  slug: "okey-regeln",
  game: "okey",
  title: "Okey Regeln: So spielst du das türkische Steinspiel",
  seoTitle: "Okey Regeln: Spielanleitung, Okey und Punkte | GameLake",
  description:
    "Okey Regeln für Anfänger: die 106 Steine, Anzeiger und Okey als Joker, das Austeilen, Ziehen und Abwerfen, Reihen, Gruppen, sieben Paare und die Punkte.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Okey ist ein türkisches Steinspiel für **vier Spieler** mit **106 Steinen**: die Zahlen 1 bis 13 in vier Farben, jede zweimal, dazu zwei falsche Joker. Jeder bekommt 14 Steine (wer beginnt, 15). Wenn du dran bist, **nimmst du einen Stein** aus der Mitte oder den, den der Spieler links von dir gerade abgeworfen hat, und **wirfst einen ab**. Wer als Erster seine **14 Steine in Reihen und Gruppen** oder in **sieben Paare** ordnet, gewinnt die Runde. Der **Okey**, der Stein eins über dem offenen Anzeiger, ist ein Joker.",
  sections: [
    {
      heading: "Die Steine",
      blocks: [
        {
          type: "p",
          text: "Ein Okey-Spiel hat **106 Steine**: die Zahlen **1 bis 13** in **vier Farben** (Rot, Gelb, Blau und Schwarz), **jede zweimal**, also 104, dazu **zwei falsche Joker** (auf Türkisch sahte okey). Die Spieler sitzen um einen Tisch, jeder mit seiner Steinbank (ıstaka).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            rows: [
              { label: "Rot", tiles: ["r1", "r2", "r3", "r4", "r5", "r6", "r7"] },
              { label: "Gelb", tiles: ["y1", "y2", "y3", "y4", "y5", "y6", "y7"] },
              { label: "Blau", tiles: ["b1", "b2", "b3", "b4", "b5", "b6", "b7"] },
              { label: "Schwarz", tiles: ["k1", "k2", "k3", "k4", "k5", "k6", "k7"] },
              { label: "Falsche Joker", tiles: ["J", "J"] },
            ],
          },
          alt: "Okey-Steine von 1 bis 7 in allen vier Farben: Rot mit einem Punkt, Gelb mit einem Dreieck, Blau mit einem Quadrat und Schwarz mit einer Raute, darunter zwei falsche Joker mit einem grünen Stern.",
          caption: "Vier Farben von 1 bis 13 (hier 1 bis 7), jeder Stein zweimal und zwei falsche Joker.",
        },
      ],
    },
    {
      heading: "Der Anzeiger und der Okey",
      blocks: [
        {
          type: "p",
          text: "Nach dem Austeilen wird ein Stein offen hingelegt: der **Anzeiger** (gösterge). Der Stein **eins höher in derselben Farbe** ist der **Okey** dieser Runde, und beide Exemplare sind **Joker**: Sie zählen als jeder Stein, den du brauchst. Nach der 13 kommt die 1. Ist der Anzeiger also eine schwarze 13, ist der Okey die schwarze 1.",
        },
        {
          type: "diagram",
          diagram: { kind: "okey", indicator: "y7", okey: "y8", rows: [{ tiles: ["b4", "b5", "y8", "b7"], sets: [[0, 3]] }], wild: ["0,2"] },
          alt: "Der Anzeiger, eine gelbe 7, mit einem Pfeil zum Okey, einer gelben 8 mit goldenem Rand. Darunter eine Reihe aus blauer 4, blauer 5, der gelben 8 als blaue 6 und blauer 7, hellgrün unterstrichen.",
          caption: "Anzeiger gelbe 7, also ist die gelbe 8 der Okey. Hier ersetzt sie die fehlende blaue 6.",
        },
        {
          type: "p",
          text: "Die zwei **falschen Joker** sind keine Joker: Jeder zählt als **Zahl und Farbe des Okeys selbst**. Ist die gelbe 8 der Okey, ist ein falscher Joker einfach eine gelbe 8.",
        },
      ],
    },
    {
      heading: "Das Austeilen",
      blocks: [
        {
          type: "p",
          text: "Alle Steine werden verdeckt gemischt und zu Stapeln aufgebaut. Wer beginnt, bekommt **15 Steine**, alle anderen **14**. Die übrigen Steine bilden den Stapel in der Mitte. Wer beginnt, eröffnet das Spiel, indem er einen Stein **abwirft**, und hat damit ebenfalls 14.",
        },
      ],
    },
    {
      heading: "Ein Zug: einen nehmen, einen abwerfen",
      blocks: [
        {
          type: "ol",
          items: [
            "**Nimm einen Stein**: entweder den obersten Stein vom Stapel in der Mitte oder den Stein, den der Spieler **links** von dir gerade abgeworfen hat.",
            "**Sortiere deine Steinbank.** Ordne deine Steine nach und nach zu Kombinationen.",
            "**Wirf einen Stein** offen nach rechts ab. Der nächste Spieler darf ihn nehmen.",
          ],
        },
        {
          type: "p",
          text: "Gespielt wird nach **rechts** (gegen den Uhrzeigersinn), wie es in der Türkei üblich ist. Du beendest deinen Zug immer mit 14 Steinen.",
        },
      ],
    },
    {
      heading: "Reihen, Gruppen und Paare",
      blocks: [
        {
          type: "ul",
          items: [
            "**Reihe (seri):** 3 oder mehr Steine **einer Farbe in Folge**, etwa Rot 4-5-6. Die 1 darf auf die 13 folgen (12-13-1), aber eine Reihe darf nicht rundherum laufen (13-1-2 ist nicht erlaubt).",
            "**Gruppe (per):** 3 oder 4 Steine mit **derselben Zahl in verschiedenen Farben**, etwa rote 9, blaue 9, schwarze 9. Zwei Steine derselben Farbe dürfen nicht in einer Gruppe liegen.",
            "**Sieben Paare (çift):** Statt Reihen und Gruppen darfst du auch mit **sieben Paaren** gleicher Steine beenden.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            rows: [
              { label: "Reihe", tiles: ["r4", "r5", "r6", "r7"], sets: [[0, 3]] },
              { label: "Reihe (13-1)", tiles: ["b12", "b13", "b1"], sets: [[0, 2]] },
              { label: "Gruppe", tiles: ["r9", "b9", "k9"], sets: [[0, 2]] },
              { label: "Keine Gruppe", tiles: ["y3", "y3", "k3"] },
            ],
            warn: ["3,0", "3,1"],
          },
          alt: "Vier Zeilen. Eine Reihe aus roter 4, 5, 6, 7. Eine Reihe aus blauer 12, 13, 1. Eine Gruppe aus roter, blauer und schwarzer 9. Und gelbe 3, gelbe 3, schwarze 3, wobei die beiden gelben 3er orange umrandet sind.",
          caption: "Reihen sind eine Farbe in Folge, Gruppen eine Zahl in verschiedenen Farben. Zwei gelbe 3er passen nicht in eine Gruppe.",
        },
      ],
    },
    {
      heading: "Die Runde beenden",
      blocks: [
        {
          type: "p",
          text: "Passen nach dem Nehmen eines Steins **alle 14 Steine in Kombinationen** (oder sieben Paare), legst du deinen 15. Stein verdeckt auf den Stapel in der Mitte und zeigst deine Steinbank: Du hast **beendet** (bitirmek) und die Runde gewonnen.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            indicator: "k10",
            okey: "k11",
            rows: [
              { tiles: ["r3", "r4", "r5", "", "y7", "b7", "k7", "r7"], sets: [[0, 2], [4, 7]] },
              { tiles: ["b10", "k11", "b12", "b13", "", "k1", "k2", "k3"], sets: [[0, 3], [5, 7]], note: "✓" },
            ],
            wild: ["1,1"],
          },
          alt: "Eine fertige Steinbank mit dem Anzeiger schwarze 10 und dem Okey schwarze 11. Obere Zeile: Rot 3-4-5 und vier 7er in vier Farben. Untere Zeile: blaue 10, die schwarze 11 als Okey anstelle einer blauen 11, blaue 12, blaue 13, dann Schwarz 1-2-3. Jede Kombination ist unterstrichen.",
          caption: "Vierzehn Steine in vier Kombinationen, und der Okey füllt die Lücke in der blauen Reihe. Zeit zu beenden.",
        },
        {
          type: "p",
          text: "Ist der Stapel in der Mitte leer, bevor jemand beendet, endet die Runde unentschieden und niemand verliert Punkte.",
        },
      ],
    },
    {
      heading: "Punkte zählen",
      blocks: [
        {
          type: "p",
          text: "Okey wird in jedem Teehaus ein bisschen anders gezählt. Das verbreitete Punktespiel, das auch GameLake nutzt, geht so:",
        },
        {
          type: "table",
          head: ["Was passiert ist", "Jeder andere Spieler verliert"],
          rows: [
            ["Normal beendet", "2 Punkte"],
            ["Mit dem Okey als letztem Stein beendet", "4 Punkte"],
            ["Mit sieben Paaren beendet", "4 Punkte"],
            ["Sieben Paare und den Okey abgeworfen", "8 Punkte"],
            ["Im ersten Zug den Zwilling des Anzeigers gezeigt", "1 Punkt"],
          ],
          caption: "Alle beginnen mit 20 Punkten (10 im kurzen Spiel).",
        },
        {
          type: "p",
          text: "Das Spiel endet, wenn jemand **0** erreicht, und der Spieler mit dem **höchsten Stand** gewinnt.",
        },
      ],
    },
    {
      heading: "Den Anzeiger zeigen",
      blocks: [
        {
          type: "p",
          text: "Hast du das **zweite Exemplar des Anzeigers**, darfst du es in deinem **ersten Zug** zeigen, und jeder andere Spieler verliert 1 Punkt. Nach deinem ersten Zug ist es zu spät.",
        },
      ],
    },
    {
      heading: "Okey online spielen",
      blocks: [
        {
          type: "p",
          text: "[Okey auf GameLake](/de/spiele/okey/) setzt dich mit Hops, der Schildkröte, und seinen Teichfreunden Pip und Shelly an einen Tisch, in drei Stufen. Tippe auf **Reihen**, **Gruppen** oder **Paare**, um deine Steinbank zu sortieren, zieh Steine an ihren Platz und drück auf **Zeig's mir**, damit Hops dir den Stein zum Nehmen oder Abwerfen zeigt. Du kannst auch bis zu drei Freunde online einladen. Unser [Okey-Strategie-Ratgeber](/de/ratgeber/okey-strategie/) zeigt, wie du mehr Runden gewinnst.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie viele Steine hat Okey?",
      "106: die Zahlen 1 bis 13 in vier Farben, jede zweimal (104), dazu zwei falsche Joker.",
    ],
    [
      "Wie findet man den Okey?",
      "Schau auf den offenen Anzeiger. Der Okey ist der Stein eins höher in derselben Farbe; nach der 13 kommt die 1. Beide Exemplare des Okeys sind Joker.",
    ],
    [
      "Was ist der falsche Joker bei Okey?",
      "Ein Stein mit einem Stern oder Kleeblatt, der als Zahl und Farbe des Okeys selbst zählt. Er ist kein Joker.",
    ],
    [
      "Dürfen 13 und 1 in derselben Reihe liegen?",
      "Ja, 12-13-1 ist eine Reihe. Rundherum geht es aber nicht: 13-1-2 ist nicht erlaubt.",
    ],
    [
      "Wie viele Steine braucht man zum Beenden bei Okey?",
      "Vierzehn Steine in Reihen und Gruppen (oder sieben Paare), dazu einen fünfzehnten Stein, den du zum Beenden in die Mitte legst.",
    ],
    [
      "Ist Okey dasselbe wie 101 Okey?",
      "Nein. Bei 101 Okey legst du Kombinationen auf den Tisch, sobald sie zusammen 101 Punkte ergeben. Normales Okey gewinnt man, indem man die ganze Steinbank vervollständigt.",
    ],
  ],
  related: ["okey-strategy", "how-to-play-dominoes", "how-to-play-mahjong-solitaire"],
};

export default article;
