import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "burraco-scoring",
  slug: "burraco-punkte-zaehlen",
  game: "burraco",
  title: "Burraco-Punkte zählen: Kartenwerte, Boni und Abzüge",
  seoTitle: "Burraco-Punkte zählen: Kartenwerte und Boni | GameLake",
  description:
    "So zählst du beim Burraco: Kartenwerte, +200 sauberer und +100 unsauberer Burraco, +100 fürs Rausgehen, −100 ohne Pozzetto und die Rundensumme.",
  published: "2026-11-08",
  updated: "2026-11-08",
  answer:
    "**Beim Burraco zählst du den Wert aller Karten in deinen Reihen plus Boni, minus die Karten, die noch auf deiner Hand sind.** Die Karten sind **Ass 15, 2 20, Joker 30, 8 bis König 10 und 3 bis 7 fünf** wert. Ein sauberer Burraco bringt **200**, ein unsauberer **100**, das Rausgehen **100**, und du verlierst **100, wenn du dein Pozzetto nie genommen hast**. Wer zuerst 2005 (im Schnellspiel 1005) erreicht, gewinnt.",
  sections: [
    {
      heading: "Kartenwerte",
      blocks: [
        {
          type: "table",
          head: ["Karte", "Punkte"],
          rows: [
            ["Joker", "30"],
            ["2", "20"],
            ["Ass", "15"],
            ["König, Dame, Bube, 10, 9, 8", "10"],
            ["7, 6, 5, 4, 3", "5"],
          ],
          caption:
            "Dieselben Werte zählen für dich in einer Reihe und gegen dich auf der Hand.",
        },
      ],
    },
    {
      heading: "Boni und Abzüge",
      blocks: [
        {
          type: "table",
          head: ["Ereignis", "Punkte"],
          rows: [
            ["Sauberer Burraco (7+ Karten, keine wilde)", "+200"],
            ["Unsauberer Burraco (7+ Karten mit einer wilden)", "+100"],
            ["Rausgehen (die Runde beenden)", "+100"],
            ["Pozzetto nie genommen", "−100"],
            ["Jede Karte auf der Hand", "− ihr Wert"],
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              {
                up: ["4♥", "5♥", "6♥", "7♥", "8♥", "9♥", "10♥"],
              },
            ],
          },
          alt: "Eine Folge aus sieben Herz-Karten von der Vier bis zur Zehn.",
          caption:
            "Ein sauberer Burraco: 5+5+5+5+10+10+10 = 50 für die Karten, plus 200 = 250.",
        },
      ],
    },
    {
      heading: "Eine Runde durchgerechnet",
      blocks: [
        {
          type: "p",
          text: "Angenommen, du gehst raus mit einem sauberen Burraco (250 wie oben), einem Satz aus drei Königen (30) und einer weiteren Reihe 8♠ 9♠ 10♠ (30). Außerdem hast du dein Pozzetto genommen und keine Karten mehr auf der Hand.",
        },
        {
          type: "ul",
          items: [
            "Karten in Reihen: 50 + 30 + 30 = **110**",
            "Bonus sauberer Burraco: **+200**",
            "Rausgehen: **+100**",
            "Summe: **410**",
          ],
        },
        {
          type: "p",
          text: "Dein Gegner addiert seine eigenen Reihen und Boni und zieht dann jede Karte ab, die noch auf seiner Hand ist. Eine große Hand voller Bildkarten und Joker kann ihn viel kosten.",
        },
      ],
    },
    {
      heading: "Das Spiel gewinnen",
      blocks: [
        {
          type: "p",
          text: "Die Punkte werden von Runde zu Runde mitgenommen. Das Spiel endet, wenn jemand **2005** (oder **1005** im Schnellspiel) erreicht, und die höhere Punktzahl gewinnt. Spiel es in [Burraco](/de/spiele/burraco/) und lies [So gewinnst du beim Burraco](/de/ratgeber/burraco-strategie/), um schneller Punkte aufzubauen.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie viel ist ein Burraco wert?",
      "Ein sauberer Burraco bringt +200, ein unsauberer +100, zusätzlich zum Wert seiner Karten.",
    ],
    [
      "Wie viel ist ein Joker beim Burraco wert?",
      "30 Punkte, die wertvollste Karte. Eine 2 ist 20 wert und ein Ass 15.",
    ],
    [
      "Was passiert, wenn ich das Pozzetto nie nehme?",
      "Du verlierst am Ende der Runde 100 Punkte.",
    ],
    [
      "Zählen Karten auf meiner Hand gegen mich?",
      "Ja, mit ihrem Kartenwert. Deshalb solltest du hohe Karten auslegen, bevor die Runde endet.",
    ],
    [
      "Bis zu welcher Punktzahl wird gespielt?",
      "Bis 2005 im vollen Spiel oder bis 1005 im Schnellspiel.",
    ],
  ],
  related: ["how-to-play-burraco", "burraco-rules", "burraco-strategy"],
};

export default article;
