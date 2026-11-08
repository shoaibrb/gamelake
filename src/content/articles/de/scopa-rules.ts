import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "scopa-regeln",
  "source": "scopa-rules",
  "game": "scopa",
  "title": "Scopa-Regeln: Nehmen, Punkte und wie du gewinnst",
  "seoTitle": "Scopa Regeln: Nehmen, Punkte & Sieg | GameLake",
  "description": "Die Scopa-Regeln: das italienische 40-Karten-Blatt, wie man Karten nimmt, was eine Scopa ist, die Punkte für Karten, Münzen, Settebello und Primiera.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Scopa ist ein italienisches Fangspiel für zwei Spieler (oder vier mit Partner) mit einem 40-Karten-Blatt.** Jeder hält 3 Karten, und 4 liegen offen auf dem Tisch. Du spielst eine Karte und nimmst eine Tischkarte mit demselben Wert oder Tischkarten, die zusammen ihren Wert ergeben; geht das nicht, bleibt sie auf dem Tisch. **Den Tisch leer zu räumen ist eine Scopa (Besen). Jede Runde zählt die meisten Karten, die meisten Münzen, die 7 der Münzen, die beste Primiera und jede Scopa; wer zuerst 11 Punkte hat, gewinnt.**",
  "sections": [
    {
      "heading": "Das italienische Blatt und die Kartenwerte",
      "blocks": [
        {
          "type": "p",
          "text": "Scopa wird mit einem **italienischen 40-Karten-Blatt** gespielt, das vier Farben hat: **Münzen, Kelche, Schwerter und Stäbe**. Jede Farbe hat ein Ass, die Zahlen 2 bis 7 und drei Bildkarten. Beim Addieren zählt das Ass **1**, die Zahlen zählen, was draufsteht, und die Bildkarten sind **der Bube 8, der Reiter 9 und der König 10**."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "8d",
                "tag": "Bube = 8"
              },
              {
                "code": "9d",
                "tag": "Reiter = 9"
              },
              {
                "code": "10d",
                "tag": "König = 10"
              },
              {
                "code": "1d",
                "tag": "Ass = 1"
              }
            ],
            "note": "Die Bildkarten zählen beim Addieren 8, 9 und 10"
          },
          "alt": "Der Bube, der Reiter und der König der Münzen und das Ass mit ihren Werten 8, 9, 10 und 1.",
          "caption": "Die Bildkarten sind beim Addieren 8, 9 und 10 wert."
        },
        {
          "type": "p",
          "text": "Du kannst es auf GameLake spielen: [Scopa](/de/spiele/scopa/)."
        }
      ]
    },
    {
      "heading": "Das Geben",
      "blocks": [
        {
          "type": "p",
          "text": "Jeder bekommt **3 Karten**, und **4 Karten werden offen** auf den Tisch gelegt. Haben alle ihre 3 Karten gespielt, gibt es wieder je 3, und so weiter, bis der Stapel aufgebraucht ist: Zu zweit sind das 6 Hände. Liegen zu Beginn drei Könige offen, wird neu gemischt und gegeben."
        }
      ]
    },
    {
      "heading": "So nimmst du Karten",
      "blocks": [
        {
          "type": "p",
          "text": "Du spielst pro Zug eine Karte aus der Hand. Es gibt drei Möglichkeiten."
        },
        {
          "type": "ol",
          "items": [
            "Liegt auf dem Tisch eine Karte mit dem **gleichen Wert**, musst du sie nehmen. Sind es zwei, wählst du eine.",
            "Sonst musst du **Tischkarten nehmen, die zusammen deine Karte ergeben** (du wählst, welche): Eine 7 kann eine 3 und eine 4 nehmen, eine 2 und eine 5 oder ein Ass und eine 6.",
            "Kannst du nichts nehmen, wird die Karte **auf den Tisch gelegt** und bleibt dort liegen."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7s",
                "tag": "deine Hand"
              },
              {
                "code": "7c",
                "ring": "lime",
                "tag": "nimmt sie"
              },
              {
                "code": "2b"
              },
              {
                "code": "9d"
              }
            ],
            "note": "Eine Karte nimmt eine Tischkarte mit gleichem Wert"
          },
          "alt": "Eine 7 der Schwerter in der Hand nimmt die 7 der Kelche auf dem Tisch.",
          "caption": "Eine Karte nimmt eine Tischkarte mit gleichem Wert."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7s",
                "tag": "deine Hand"
              },
              {
                "code": "3b",
                "ring": "lime",
                "tag": "3"
              },
              {
                "code": "4c",
                "ring": "lime",
                "tag": "+ 4"
              },
              {
                "code": "10d"
              }
            ],
            "note": "3 + 4 = 7: Nimm beide mit der 7"
          },
          "alt": "Eine 7 der Schwerter nimmt die 3 der Stäbe und die 4 der Kelche, die zusammen 7 ergeben.",
          "caption": "3 + 4 = 7: Nimm beide mit der 7."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7s",
                "tag": "deine Hand"
              },
              {
                "code": "7c",
                "ring": "lime",
                "tag": "Pflicht"
              },
              {
                "code": "3b"
              },
              {
                "code": "4d"
              }
            ],
            "note": "Eine Karte mit gleichem Wert muss genommen werden: nicht die 3 + 4"
          },
          "alt": "Mit einer 7 der Schwerter in der Hand und einer 7 der Kelche, einer 3 und einer 4 auf dem Tisch muss die 7 der Kelche genommen werden.",
          "caption": "Liegt eine Karte mit gleichem Wert auf dem Tisch, musst du genau diese nehmen, keine Summe."
        }
      ]
    },
    {
      "heading": "Scopa: den Tisch leer fegen",
      "blocks": [
        {
          "type": "p",
          "text": "Nimmst du mit deinem Zug **alle Karten vom Tisch**, ist das eine **Scopa** (italienisch für Besen) und bringt **1 Punkt**. Mit der **letzten Karte einer Runde** zählt keine Scopa."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7d",
                "tag": "deine Hand"
              },
              {
                "code": "3b",
                "ring": "lime"
              },
              {
                "code": "4c",
                "ring": "lime"
              }
            ],
            "note": "Es liegen nur noch die 3 und die 4: Die 7 nimmt beide und räumt den Tisch ab. Scopa!"
          },
          "alt": "Eine 7 der Münzen nimmt die letzten beiden Karten auf dem Tisch, eine 3 und eine 4: eine Scopa.",
          "caption": "Eine Scopa: Auf dem Tisch bleibt nichts liegen."
        }
      ]
    },
    {
      "heading": "Was in einer Runde zählt",
      "blocks": [
        {
          "type": "p",
          "text": "Sind die letzten Karten gespielt, bekommt, wer **zuletzt genommen hat**, die Karten, die noch auf dem Tisch liegen. Dann wird gezählt, und jedes dieser Dinge bringt **1 Punkt**:"
        },
        {
          "type": "ul",
          "items": [
            "Die **meisten Karten** (das Team mit den meisten genommenen Karten; bei Gleichstand bekommt niemand den Punkt).",
            "Die **meisten Münzen** (sechs oder mehr der zehn Münzen).",
            "Die **7 der Münzen** (der Settebello, wörtlich „Schöne Sieben“).",
            "Die **beste Primiera**: die jeweils beste Karte jeder Farbe, die du hast, zusammengezählt. 7 = 21, 6 = 18, Ass = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12 und Bildkarten = 10. Du brauchst eine Karte jeder Farbe.",
            "Jede **Scopa**, die du gemacht hast."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7d",
                "tag": "21"
              },
              {
                "code": "6d",
                "tag": "18"
              },
              {
                "code": "1d",
                "tag": "16"
              },
              {
                "code": "5d",
                "tag": "15"
              },
              {
                "code": "4d",
                "tag": "14"
              },
              {
                "code": "3d",
                "tag": "13"
              },
              {
                "code": "2d",
                "tag": "12"
              },
              {
                "code": "10d",
                "tag": "10"
              }
            ],
            "note": "Primiera-Werte: 7 = 21, 6 = 18, Ass = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, Bildkarten = 10"
          },
          "alt": "Die Münzen 7, 6, Ass, 5, 4, 3, 2 und König mit ihren Primiera-Werten 21, 18, 16, 15, 14, 13, 12 und 10.",
          "caption": "Primiera-Werte: 7 = 21, 6 = 18, Ass = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, Bildkarten = 10."
        }
      ]
    },
    {
      "heading": "Das Spiel gewinnen",
      "blocks": [
        {
          "type": "p",
          "text": "Ihr spielt Runde um Runde, bis ein Spieler **11 Punkte** erreicht; kommen beide in derselben Runde über 11 und steht es unentschieden, entscheidet eine weitere Runde. Beim 2-gegen-2-Spiel legen Partner ihre Karten, Scope und Punkte zusammen."
        },
        {
          "type": "p",
          "text": "Probier es in [Scopa gegen Hops](/de/spiele/scopa/) aus und drück auf **Zeig mir den Zug**, oder lies [Scopa spielen](/de/ratgeber/scopa-spielen/) und den [Strategie-Ratgeber](/de/ratgeber/scopa-strategie/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Wie viele Karten hat Scopa?",
      "40: das italienische Blatt mit vier Farben (Münzen, Kelche, Schwerter, Stäbe), jeweils mit Ass, 2 bis 7, Bube, Reiter und König."
    ],
    [
      "Welche Kartenwerte gelten bei Scopa?",
      "Das Ass ist 1, die Zahlen 2 bis 7 sind so viel wert wie ihre Zahl, und der Bube ist 8, der Reiter 9 und der König 10."
    ],
    [
      "Was bedeutet Scopa?",
      "Es heißt Besen. Eine Scopa ist, wenn du alle Karten vom Tisch in einem Zug nimmst; sie bringt 1 Punkt."
    ],
    [
      "Was ist der Settebello bei Scopa?",
      "Die 7 der Münzen. Wer sie nimmt, bekommt 1 Punkt."
    ],
    [
      "Bis wie viele Punkte spielt man bei Scopa?",
      "Bis 11 Punkte in dem Spiel, wie es auf GameLake gespielt wird; manche Runden spielen bis 21."
    ]
  ],
  "related": [
    "how-to-play-scopa",
    "scopa-strategy"
  ]
};

export default article;
