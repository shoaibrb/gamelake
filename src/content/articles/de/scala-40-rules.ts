import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "scala-40-regeln",
  "source": "scala-40-rules",
  "game": "scala40",
  "title": "Scala 40 Regeln: Sätze, Reihen, Eröffnen mit 40 und Rausgehen",
  "seoTitle": "Scala 40 Regeln: Eröffnen mit 40 Punkten | GameLake",
  "description": "Die kompletten Regeln von Scala 40 (italienisches Rommé): 108 Karten, je 13, Sätze und Reihen, 40-Punkte-Eröffnung, Joker, Abwurf und Rausgehen.",
  "published": "2026-11-08",
  "updated": "2026-11-08",
  "answer": "**Scala 40 ist ein italienisches Rommé für 2–4 Spieler mit zwei Kartendecks und vier Jokern (108 Karten).** Jeder bekommt 13 Karten. Wenn du dran bist, ziehst du eine Karte (oder nimmst die oberste Karte vom Ablagestapel, wenn du sie sofort verwenden kannst), legst Kombinationen aus und wirfst eine Karte ab. **Dein erstes Auslegen muss mindestens 40 Punkte ergeben**; danach darfst du Karten an jede Kombination auf dem Tisch anlegen. Du gewinnst die Runde, indem du alle Karten loswirst, und die anderen bekommen Strafpunkte. Wer 101 erreicht, scheidet aus.",
  "sections": [
    {
      "heading": "Das Austeilen und das Ziel",
      "blocks": [
        {
          "type": "p",
          "text": "Mische zwei Decks mit je 52 Karten und vier Joker (**108 Karten**). Teile **jedem Spieler 13 Karten** aus, decke eine Karte auf, um den Ablagestapel zu beginnen, und lege den Rest als Stapel bereit. Das Ziel ist, **deine Hand zu leeren**: mit Kombinationen und einem letzten Abwurf. Wer rausgeht, bekommt 0 Punkte für die Runde; alle anderen bekommen Strafpunkte, und wer **101** erreicht, scheidet aus dem Spiel aus. Wer als Letzter übrig bleibt, gewinnt."
        }
      ]
    },
    {
      "heading": "Ein Spielzug",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "**Ziehe** die oberste Karte vom Stapel oder **nimm die oberste Karte vom Ablagestapel**, wenn du sie sofort verwenden kannst (siehe unten).",
            "**Auslegen**: Lege Sätze und Reihen aus und füge Karten an Kombinationen an, die bereits auf dem Tisch liegen.",
            "**Wirf** eine Karte offen **ab**. Ist deine Hand nach dem Auslegen oder Abwerfen leer, gehst du raus."
          ]
        }
      ]
    },
    {
      "heading": "Sätze und Reihen",
      "blocks": [
        {
          "type": "p",
          "text": "Eine Kombination besteht aus mindestens 3 Karten. Ein **Satz** sind 3 oder 4 Karten desselben Werts in verschiedenen Farben; eine **Reihe** (eine *Scala*) sind 3 oder mehr aufeinanderfolgende Karten derselben Farbe."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "7♠",
                  "7♥",
                  "7♦"
                ]
              }
            ]
          },
          "alt": "Drei Siebenen in verschiedenen Farben: ein Satz.",
          "caption": "Ein Satz: gleicher Wert, verschiedene Farben."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "5♦",
                  "6♦",
                  "7♦",
                  "8♦"
                ]
              }
            ]
          },
          "alt": "Karo Fünf bis Acht: eine Reihe.",
          "caption": "Eine Reihe: aufeinanderfolgende Karten einer Farbe."
        },
        {
          "type": "p",
          "text": "Das Ass ist **niedrig oder hoch, nie beides**: A-2-3 und Q-K-A sind gültig, K-A-2 nicht."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "Q♠",
                  "K♠",
                  "A♠"
                ]
              }
            ]
          },
          "alt": "Pik Dame, König und Ass: eine gültige Reihe.",
          "caption": "Q-K-A funktioniert, K-A-2 nicht."
        }
      ]
    },
    {
      "heading": "Joker",
      "blocks": [
        {
          "type": "p",
          "text": "Ein **Joker ist wild** und steht für jede beliebige Karte, aber eine Kombination darf **nur einen Joker** enthalten. Die 2en sind ganz normale Karten. Du kannst einen Joker aus einer Kombination austauschen, indem du die echte Karte, für die er steht, an seine Stelle legst; den Joker nimmst du dir und musst ihn in diesem Zug in einer Kombination verwenden."
        }
      ]
    },
    {
      "heading": "Eröffnen: die 40-Punkte-Regel",
      "blocks": [
        {
          "type": "p",
          "text": "Bevor du etwas an den Tisch anlegen darfst, musst du mit Kombinationen im Wert von **mindestens 40 Punkten in einem einzigen Zug** eröffnen. So zählen die Karten: Ass **11** (oder **1** in A-2-3), 2–9 ihren Augenwert, 10, B, D, K je **10**; ein Joker zählt wie die Karte, die er ersetzt."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "K♣",
                  "K♥",
                  "K♦"
                ]
              },
              {
                "up": [
                  "Q♠",
                  "Q♥",
                  "Q♦"
                ]
              },
              {
                "up": [
                  "A♣",
                  "A♥",
                  "A♦",
                  "A♠"
                ]
              }
            ]
          },
          "alt": "Drei Könige, drei Damen und vier Asse: drei Sätze.",
          "caption": "30 + 30 + 44: mehr als genug zum Eröffnen."
        },
        {
          "type": "tip",
          "text": "Die Karten, die du im Eröffnungszug auslegst, müssen nicht eine einzige Kombination sein: Drei Sätze aus Zehnern und Assen sind ein schneller Weg zu 40."
        }
      ]
    },
    {
      "heading": "Nach dem Eröffnen",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Lege Karten an **jede Kombination auf dem Tisch** an, an deine eigenen oder an die deiner Gegner.",
            "Lege neue Kombinationen aus.",
            "Tausche einen Joker gegen die echte Karte aus.",
            "Du darfst nicht rausgehen, bevor du eröffnet hast."
          ]
        }
      ]
    },
    {
      "heading": "Die Karte vom Ablagestapel nehmen",
      "blocks": [
        {
          "type": "p",
          "text": "Du darfst die oberste Karte vom Ablagestapel statt einer Karte vom Stapel **nur nehmen, wenn du sie sofort verwenden kannst**: zum Eröffnen (sie muss Teil deiner Eröffnung sein) oder, sobald du eröffnet hast, um eine Kombination zu bilden, sie an eine Kombination auf dem Tisch anzulegen oder einen Joker auszutauschen. Du musst sie verwenden, bevor du abwirfst."
        }
      ]
    },
    {
      "heading": "Strafpunkte und das Spielende",
      "blocks": [
        {
          "type": "p",
          "text": "Wenn jemand rausgeht, zählen alle anderen Spieler die Karten zusammen, die noch auf ihrer Hand sind: Ass 11, 10/B/D/K je 10, die übrigen ihren Augenwert, **Joker 25**. Wer **nie eröffnet hat**, bekommt pauschal **100**. Die Summen werden von Runde zu Runde addiert; bei **101 oder mehr** scheidest du aus. Wer als Letzter übrig bleibt, gewinnt. Wenn der Stapel aufgebraucht ist, werden die abgeworfenen Karten neu gemischt und bilden den neuen Stapel."
        },
        {
          "type": "p",
          "text": "Bereit zum Ausprobieren? Spiele [Scala 40 gegen Hops](/de/spiele/scala-40/) und drücke auf **Erklär's mir**, oder lies [wie man Scala 40 spielt](/de/ratgeber/scala-40-spielen/) und den [Strategie-Ratgeber](/de/ratgeber/scala-40-strategie/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Wie viele Karten hat Scala 40?",
      "108: zwei normale Kartendecks plus vier Joker. Jeder Spieler bekommt 13 Karten."
    ],
    [
      "Wie viele Punkte braucht man zum Eröffnen bei Scala 40?",
      "Du musst in einem Zug mit Kombinationen im Wert von mindestens 40 Punkten eröffnen. Asse zählen 11 (oder 1 in A-2-3), Bildkarten und Zehner zählen 10."
    ],
    [
      "Kann man an die Kombinationen eines Gegners anlegen?",
      "Ja, sobald du eröffnet hast, kannst du Karten an jede Kombination auf dem Tisch anlegen."
    ],
    [
      "Wie viele Joker darf eine Kombination enthalten?",
      "Nur einen. Ein Joker kann gegen die echte Karte ausgetauscht werden, die er ersetzt."
    ],
    [
      "Wie gewinnt man Scala 40?",
      "Leere deine Hand, um eine Runde mit 0 Punkten zu beenden; wer 101 Strafpunkte erreicht, scheidet aus, und der letzte verbleibende Spieler gewinnt."
    ]
  ],
  "related": [
    "how-to-play-scala-40",
    "scala-40-strategy"
  ]
};

export default article;
