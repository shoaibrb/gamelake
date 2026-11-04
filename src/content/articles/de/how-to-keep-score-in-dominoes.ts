import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-keep-score-in-dominoes",
  slug: "domino-punkte-zaehlen",
  game: "dominoes",
  title: "Domino Punkte zählen: So wird abgerechnet",
  seoTitle: "Domino Punkte zählen: einfach erklärt | GameLake",
  description:
    "So zählst du beim Domino: Augen auf der Hand zusammenrechnen, wer bei Blockade punktet, auf Fünfer runden, All Fives und die üblichen Ziele 100 oder 61.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Beim klassischen Domino mit Ziehen und beim Block-Domino punktet nur der Sieger der Runde: Er bekommt die Summe der **Augen, die die anderen noch auf der Hand haben**. Ist die Runde blockiert, gewinnt die **leichteste Hand** und bekommt die anderen Hände (oder, nach manchen Regeln, die Differenz). Führ für jeden Spieler eine laufende Summe; wer zuerst das Ziel erreicht, meist **100** bei zwei Spielern oder **61** bei drei oder vier, gewinnt das Match.",
  sections: [
    {
      heading: "Schritt 1: Augen zählen",
      blocks: [
        {
          type: "p",
          text: "Jeder Stein ist so viel wert wie die Augen auf beiden Hälften zusammen. Eine leere Hälfte zählt 0, die 6-0 ist also 6 wert und der leere Pasch gar nichts. Endet eine Runde, dreht jeder Spieler, der noch Steine hat, sie um und zählt sie zusammen.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            hand: [
              [6, 4],
              [5, 5],
              [2, 0],
            ],
            handLabel: "10 + 10 + 2 = 22 Augen",
          },
          alt: "Drei Domino-Steine, die noch auf einer Hand liegen: 6-4, 5-5 und 2-0, zusammen 22 Augen.",
          caption:
            "Wer mit 6-4, 5-5 und 2-0 erwischt wird, hat 22 Augen. Pasch-Steine zählen beide Hälften: Die 5-5 ist 10 wert.",
        },
        {
          type: "tip",
          text: "Zähl in Zehnern. Such dir Steine, die zusammen 10 ergeben, wie die 6-4 allein oder die 3-2 mit der 4-1, und rechne dann den Rest dazu. So ist selbst eine große Hand schnell gezählt.",
        },
      ],
    },
    {
      heading: "Schritt 2: Die Runde abrechnen",
      blocks: [
        {
          type: "h3",
          text: "Wenn jemand Domino macht",
        },
        {
          type: "p",
          text: "Wer seinen letzten Stein legt (und „Domino!“ ruft), gewinnt die Runde und bekommt die Augen auf **jeder** anderen Hand. Zu zweit ist das eine Hand. Zu dritt oder zu viert zählst du alle verlorenen Hände zusammen. Partner in einem Teamspiel zu viert teilen sich einen Punktestand.",
        },
        {
          type: "h3",
          text: "Wenn die Runde blockiert ist",
        },
        {
          type: "p",
          text: "Eine Runde ist blockiert, wenn keiner mehr legen kann und, beim Domino mit Ziehen, auch der Talon nicht mehr hilft. Alle zählen ihre Hand, und die **niedrigste Summe gewinnt**. Was der Sieger bekommt, hängt von den Regeln ab:",
        },
        {
          type: "table",
          head: ["Regel", "Die leichteste Hand bekommt …", "Beispiel: du 8, Hops 19"],
          rows: [
            [
              "**Alle anderen Hände**",
              "die Summe aller anderen Hände",
              "Du bekommst 19",
            ],
            [
              "**Die Differenz**",
              "die anderen Hände minus die eigenen Augen",
              "Du bekommst 11",
            ],
          ],
          caption:
            "Beide Regeln sind verbreitet. Entscheidet euch vor dem Spiel für eine. Sind die niedrigsten Summen gleich, punktet meist niemand.",
        },
        {
          type: "p",
          text: "Manche Regelwerke wenden die Differenz in jeder Runde an, auch wenn jemand Domino macht. Dann ändert sich nichts, denn wer Domino gemacht hat, hat 0 Augen.",
        },
      ],
    },
    {
      heading: "Schritt 3: Eine laufende Summe führen",
      blocks: [
        {
          type: "p",
          text: "Schreib die Namen aller Spieler oben auf einen Zettel und trag die Punkte jeder Runde unter dem richtigen Namen ein. In einer Runde ändert sich nur die Spalte des Siegers. Hier ein kurzes Match bis 50 Punkte, das Ziel auf Leicht bei GameLake, mit der Regel „alle anderen Hände“:",
        },
        {
          type: "table",
          head: ["Runde", "Was passierte", "Du", "Hops"],
          rows: [
            ["1", "Du machst Domino; Hops hat 14", "14", "0"],
            ["2", "Hops macht Domino; du hast 9", "14", "9"],
            ["3", "Blockiert: du 12, Hops 21", "35", "9"],
            ["4", "Hops macht Domino; du hast 23", "35", "32"],
            ["5", "Du machst Domino; Hops hat 17", "**52**", "32"],
          ],
          caption:
            "Laufende Summen nach jeder Runde. In Runde 5 kommst du über 50 und gewinnst das Match.",
        },
      ],
    },
    {
      heading: "Bis wie viele Punkte spielt man?",
      blocks: [
        {
          type: "ul",
          items: [
            "**100 Punkte** sind das übliche Ziel für zwei Spieler und für Teamspiele.",
            "**61 Punkte** sind bei drei oder vier Spielern verbreitet. Das ist einmal rund um ein Cribbage-Brett, das sich praktisch als Zählbrett mit Steckern eignet.",
            "**Kürzere Spiele**: 50 Punkte passen gut für Kinder oder eine schnelle Partie, und so spielt GameLake auf Leicht.",
          ],
        },
        {
          type: "p",
          text: "Wie lange dauert das? In unseren Simulationen zweier ordentlicher Spieler dauerte ein Match bis 100 beim Domino mit Ziehen etwa **10 Runden** und beim Block-Domino etwa **17**, weil blockierte Runden und kleinere Punktzahlen dort häufiger sind.",
        },
      ],
    },
    {
      heading: "Auf Fünfer runden",
      blocks: [
        {
          type: "p",
          text: "Manche Runden zählen nur in Fünferschritten. Das hält das Rechnen einfach und passt zu einem Cribbage-Brett (ein Steckloch pro fünf Punkte). Üblich ist das Runden auf den nächsten Fünfer:",
        },
        {
          type: "table",
          head: ["Gezählte Augen", "Punkte"],
          rows: [
            ["0–2", "0"],
            ["3–7", "5"],
            ["8–12", "10"],
            ["13–17", "15"],
            ["… und so weiter", "nächstes Vielfaches von 5"],
          ],
        },
        {
          type: "p",
          text: "Eine Hand mit 22 bringt also 20 und eine mit 23 bringt 25. Bei den „Fünfer“-Spielen unten ist das Runden Standard; beim normalen Domino mit Ziehen oder Block-Domino ist es eine Hausregel, also sprecht es vorher ab.",
        },
      ],
    },
    {
      heading: "All Fives kurz erklärt",
      blocks: [
        {
          type: "p",
          text: "All Fives (auch Muggins oder Fives genannt) bringt Punkte schon **während** des Spiels. Ergeben die offenen Enden nach deinem Stein zusammen ein Vielfaches von fünf, bekommst du diese Summe sofort: 5, 10, 15 und so weiter. Nach den meisten Regeln zählt ein quer liegender Pasch am Ende mit beiden Hälften.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            line: [
              [4, 2],
              [2, 6],
            ],
            ends: true,
          },
          alt: "Zwei Domino-Steine in einer Kette: 4-2, dann 2-6. Die offenen Enden sind mit 4 und 6 beschriftet.",
          caption:
            "Die 2-6 lässt die Enden 4 und 6. Zusammen sind das 10, bei All Fives bringt dieser Zug also 10 Punkte.",
        },
        {
          type: "p",
          text: "Am Ende der Runde bekommt wer Domino macht zusätzlich die anderen Hände, auf den nächsten Fünfer gerundet. Weil die Punkte schnell zusammenkommen, wird All Fives meist bis 200 gespielt (manche Runden spielen bis 150 oder 250). GameLake spielt kein All Fives: Dort gibt es das klassische Domino mit Ziehen und Block-Domino, gezählt nach den Augen auf der Hand.",
        },
      ],
    },
    {
      heading: "So zählt GameLake",
      blocks: [
        {
          type: "p",
          text: "[Domino auf GameLake](/de/spiele/domino-spiel/) übernimmt das Zählen für dich, nach den Regeln oben:",
        },
        {
          type: "ul",
          items: [
            "Machst du zuerst Domino, bekommst du die Augen auf Hops' Hand.",
            "In einer blockierten Runde gewinnt die leichtere Hand und bekommt **alle** Augen der anderen Hand. Bei Gleichstand gibt es keine Punkte.",
            "Kein Runden: Jedes Auge zählt.",
            "Auf Mittel und Schwer geht das Match bis **100**, auf Leicht bis **50**. Die Anzeige zeigt beide Stände und das Ziel.",
          ],
        },
        {
          type: "p",
          text: "Du willst, dass die Punkte bei dir landen? Unsere [Domino Strategie](/de/ratgeber/domino-strategie/) zeigt, wie du deine Hand leicht hältst und Hops auf den schweren Steinen sitzen lässt.",
        },
      ],
    },
    {
      heading: "Bei Mexican Train wird andersherum gezählt",
      blocks: [
        {
          type: "p",
          text: "Bei Mexican Train schreibst du dir **deine eigenen** übrigen Augen als Strafpunkte auf, wer Domino macht, bekommt 0, und die **niedrigste** Summe nach allen Runden gewinnt. Nach manchen Regeln zählt der leere Pasch dort sogar 50. Die vollständigen Regeln findest du in [Mexican Train Regeln](/de/ratgeber/mexican-train-regeln/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie zählt man beim Domino die Punkte?",
      "Zähl die Augen auf beiden Hälften jedes Steins zusammen, der noch auf einer Hand liegt. Wer Domino macht, oder in einer blockierten Runde die leichteste Hand, bekommt die Summen der anderen Spieler.",
    ],
    [
      "Wer punktet, wenn ein Domino-Spiel blockiert ist?",
      "Wer die wenigsten Augen auf der Hand hat, gewinnt die Runde. Je nach Regeln bekommt er alle anderen Hände oder die anderen Hände minus die eigene. Sind die niedrigsten Hände gleich, punktet meist niemand.",
    ],
    [
      "Zählen leere Hälften beim Domino?",
      "Eine leere Hälfte ist 0 wert, der leere Pasch zählt in den klassischen Spielen also nichts. Bei manchen Mexican-Train-Regeln zählt er dagegen 50 Strafpunkte.",
    ],
    [
      "Bis wie viele Punkte spielt man Domino?",
      "Meist bis 100 Punkte bei zwei Spielern oder Teams und bis 61 bei drei oder vier Spielern. All Fives wird oft bis 200 gespielt. Auf GameLake bis 100, auf Leicht bis 50.",
    ],
    [
      "Rundet man beim Domino die Punkte?",
      "Nur wenn eure Regeln es sagen. Bei All Fives werden Hände auf den nächsten Fünfer gerundet (3–7 ergibt 5, 8–12 ergibt 10). Beim klassischen Domino mit Ziehen oder Block-Domino zählt meist jedes Auge.",
    ],
  ],
  related: [
    "how-to-play-dominoes",
    "dominoes-strategy",
    "how-to-play-mexican-train-dominoes",
  ],
};

export default article;
