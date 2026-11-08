import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "briscola-regeln",
  "source": "briscola-rules",
  "game": "briscola",
  "title": "Briscola-Regeln: Karten, Punkte und wie du gewinnst",
  "seoTitle": "Briscola-Regeln: Karten, Punkte & Sieg | GameLake",
  "description": "Die Briscola-Regeln: italienisches 40-Karten-Blatt, je 3 Karten, Trumpffarbe, Kartenwerte (Ass 11, Drei 10) und wie du 61 Punkte erreichst.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Briscola ist ein italienisches Stichspiel für zwei Spieler (oder vier mit Partner) mit einem 40-Karten-Blatt.** Jeder hält 3 Karten, und eine aufgedeckte Karte bestimmt die Trumpffarbe (die „Briscola“). Pro Zug spielst du eine Karte; die höchste Karte der ausgespielten Farbe sticht, außer es wird Trumpf gespielt. **Der Gewinner nimmt die Karten, zieht zuerst nach und spielt aus. Asse (11 Punkte) und Dreier (10) sind am meisten wert, und du brauchst 61 der 120 Punkte zum Sieg.**",
  "sections": [
    {
      "heading": "Das italienische Blatt",
      "blocks": [
        {
          "type": "p",
          "text": "Briscola wird mit einem **italienischen 40-Karten-Blatt** gespielt, das vier Farben hat: **Münzen, Kelche, Schwerter und Stäbe**. Jede Farbe hat ein Ass, die Zahlen 2 bis 7 und drei Bildkarten: den **Buben (8), den Reiter (9) und den König (10)**. Du kannst es auf GameLake spielen: [Briscola](/de/spiele/briscola/)."
        }
      ]
    },
    {
      "heading": "Das Geben und der Trumpf",
      "blocks": [
        {
          "type": "p",
          "text": "Jeder bekommt **3 Karten**. Die nächste Karte wird aufgedeckt und quer unter den Stapel geschoben: Ihre Farbe ist **Trumpf (Briscola)**. Diese Karte bleibt dort bis zum Schluss und geht an den, der zuletzt zieht."
        }
      ]
    },
    {
      "heading": "Was die Karten wert sind",
      "blocks": [
        {
          "type": "p",
          "text": "Nur fünf Ränge zählen Punkte. Zusammen ergeben sie **120 Punkte** im ganzen Blatt."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1d",
                "pts": true
              },
              {
                "code": "3d",
                "pts": true
              },
              {
                "code": "10d",
                "pts": true
              },
              {
                "code": "9d",
                "pts": true
              },
              {
                "code": "8d",
                "pts": true
              },
              {
                "code": "7d",
                "pts": true
              }
            ],
            "note": "Ass 11 · Drei 10 · König 4 · Reiter 3 · Bube 2 · der Rest 0"
          },
          "alt": "Das Ass der Münzen, die Drei, der König, der Reiter, der Bube und die 7 der Münzen mit ihren Punkten.",
          "caption": "Ass 11, Drei 10, König 4, Reiter 3, Bube 2, der Rest 0."
        },
        {
          "type": "p",
          "text": "Die Rangfolge unterscheidet sich von den Punkten: **Ass, 3, König, Reiter, Bube, 7, 6, 5, 4, 2**. Die Drei sticht also den König, und die 7 sticht die 6."
        }
      ]
    },
    {
      "heading": "So läuft ein Stich",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Wer ausspielt, legt eine beliebige Karte.",
            "Die anderen spielen jeweils eine beliebige Karte: **Du musst keine Farbe bedienen**.",
            "Wird kein Trumpf gespielt, gewinnt die **höchste Karte der ausgespielten Farbe**. Wird Trumpf gespielt, gewinnt der **höchste Trumpf**.",
            "Der Gewinner nimmt alle Karten, **zieht zuerst nach** (die anderen der Reihe nach) und spielt den nächsten Stich aus."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1c",
                "tag": "spielt aus"
              },
              {
                "code": "2d",
                "ring": "lime",
                "tag": "sticht"
              }
            ],
            "trump": "7d",
            "note": "Ein kleiner Trumpf sticht das Ass einer anderen Farbe"
          },
          "alt": "Das Ass der Kelche wird ausgespielt, und eine 2 der Münzen, der Trumpffarbe, nimmt den Stich.",
          "caption": "Ein Trumpf sticht jede Karte einer anderen Farbe, sogar ein Ass."
        }
      ]
    },
    {
      "heading": "Das Spielende",
      "blocks": [
        {
          "type": "p",
          "text": "Ist der Stapel leer, zieht niemand mehr nach: Ihr spielt die letzten drei Stiche mit den Karten auf der Hand aus. Danach zählt jeder die Punkte in den Karten, die er genommen hat. Mit **61 oder mehr gewinnst du**; bei 60 zu 60 gibt es ein Unentschieden. Beim 2-gegen-2-Spiel teilen sich Partner ihre Punkte."
        },
        {
          "type": "p",
          "text": "Probier es in [Briscola gegen Hops](/de/spiele/briscola/) aus und drück auf **Zeig mir den Zug**, oder lies [Briscola spielen](/de/ratgeber/briscola-spielen/) und den [Strategie-Ratgeber](/de/ratgeber/briscola-strategie/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Wie viele Karten hat Briscola?",
      "40: das italienische Blatt mit vier Farben (Münzen, Kelche, Schwerter, Stäbe), jeweils mit Ass, 2 bis 7, Bube, Reiter und König."
    ],
    [
      "Wie ist die Rangfolge der Karten bei Briscola?",
      "Von hoch nach niedrig: Ass, 3, König, Reiter, Bube, 7, 6, 5, 4, 2."
    ],
    [
      "Wie viele Punkte braucht man zum Sieg bei Briscola?",
      "61 der 120 Punkte. Bei 60 zu 60 gibt es ein Unentschieden."
    ],
    [
      "Muss man bei Briscola Farbe bedienen?",
      "Nein. Du darfst jede Karte spielen, aber eine Karte einer anderen Farbe, die kein Trumpf ist, gewinnt den Stich nie."
    ],
    [
      "Wer zieht bei Briscola zuerst nach?",
      "Der Gewinner des Stichs zieht zuerst, danach die anderen der Reihe nach. Die letzte Karte des Stapels ist der aufgedeckte Trumpf."
    ]
  ],
  "related": [
    "how-to-play-briscola",
    "briscola-strategy"
  ]
};

export default article;
