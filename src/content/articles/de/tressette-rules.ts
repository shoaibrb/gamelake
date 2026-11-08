import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "tressette-regeln",
  "source": "tressette-rules",
  "game": "tressette",
  "title": "Tressette-Regeln: Kartenrang, Punkte und Farbe bedienen",
  "seoTitle": "Tressette-Regeln: Kartenrang, Punkte & Sieg | GameLake",
  "description": "Die Tressette-Regeln: das italienische 40-Karten-Blatt, warum die Drei das Ass schlägt, was jede Karte zählt, Farbe bedienen und wie du gewinnst.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Tressette ist ein italienisches Stichspiel für zwei Spieler (oder vier mit Partner) mit einem 40-Karten-Blatt und ohne Trumpf.** Jeder hält 10 Karten. Die höchste Karte der ausgespielten Farbe sticht, in der Reihenfolge **3, 2, Ass, König, Reiter, Bube, 7, 6, 5, 4**. **Asse zählen 1 Punkt, Dreier, Zweier und die Bilder je ⅓, der letzte Stich 1 Punkt; wer zuerst 21 Punkte hat, gewinnt.**",
  "sections": [
    {
      "heading": "Das Blatt und der Kartenrang",
      "blocks": [
        {
          "type": "p",
          "text": "Tressette wird mit dem **italienischen 40-Karten-Blatt** gespielt, das vier Farben hat: **Münzen, Kelche, Schwerter und Stäbe**. Jede Farbe hat ein Ass, die Zahlen 2 bis 7 und drei Bildkarten: den **Buben, den Reiter und den König**."
        },
        {
          "type": "p",
          "text": "Innerhalb einer Farbe ist die Rangfolge ungewöhnlich: Die **3 ist die höchste Karte, dann kommen die 2 und das Ass**, danach der König, der Reiter, der Bube und die 7, 6, 5 und 4. Es gibt **keinen Trumpf**, eine Karte einer anderen Farbe sticht also nie."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "3s",
                "tag": "stärkste"
              },
              {
                "code": "2s"
              },
              {
                "code": "1s"
              },
              {
                "code": "10s"
              },
              {
                "code": "9s"
              },
              {
                "code": "8s"
              },
              {
                "code": "7s"
              },
              {
                "code": "6s"
              },
              {
                "code": "5s"
              },
              {
                "code": "4s",
                "tag": "schwächste"
              }
            ],
            "note": "Rangfolge in einer Farbe: 3, 2, Ass, König, Reiter, Bube, 7, 6, 5, 4"
          },
          "alt": "Die zehn Schwerter in der Reihenfolge ihrer Stärke: 3, 2, Ass, König, Reiter, Bube, 7, 6, 5, 4.",
          "caption": "Die Drei ist in jeder Farbe die stärkste Karte; das Ass ist nur die dritte."
        },
        {
          "type": "p",
          "text": "Du kannst es auf GameLake spielen: [Tressette](/de/spiele/tressette/)."
        }
      ]
    },
    {
      "heading": "Das Geben",
      "blocks": [
        {
          "type": "p",
          "text": "Jeder bekommt **10 Karten**. Zu zweit bilden die übrigen 20 Karten den Stapel. Zu viert spielt ihr mit Partner (2 gegen 2) und das ganze Blatt wird ausgegeben, es gibt also gar keinen Stapel."
        },
        {
          "type": "p",
          "text": "Wer den ersten Stich ausspielt, wechselt in jeder Runde."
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
            "Der Nächste spielt eine Karte, dann der Nächste, bis alle eine gespielt haben.",
            "Die **höchste Karte der ausgespielten Farbe** gewinnt den Stich. Eine Karte einer anderen Farbe kann nie gewinnen.",
            "Der Gewinner nimmt die Karten und spielt den nächsten Stich aus. Zu zweit **zieht** er außerdem **zuerst nach**, danach der andere."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1s",
                "tag": "spielt aus"
              },
              {
                "code": "10s",
                "tag": "König"
              },
              {
                "code": "3s",
                "ring": "lime",
                "tag": "3 sticht"
              },
              {
                "code": "7d",
                "tag": "andere Farbe"
              }
            ],
            "note": "Die 3 schlägt das Ass und den König; eine Karte einer anderen Farbe sticht nie"
          },
          "alt": "Ein Stich: Das Ass der Schwerter wird ausgespielt, ein König und die Drei der Schwerter folgen und die Drei sticht; eine Karte einer anderen Farbe gewinnt nicht.",
          "caption": "Die Drei schlägt das Ass und den König."
        }
      ]
    },
    {
      "heading": "Muss man Farbe bedienen?",
      "blocks": [
        {
          "type": "p",
          "text": "Das hängt davon ab, ob es noch einen Stapel gibt. **Solange der Stapel reicht (zu zweit), darfst du jede Karte spielen.** **Ist er leer, und zu viert immer, musst du Farbe bedienen**, wenn du eine Karte der ausgespielten Farbe hast. Hast du keine, darfst du jede Karte spielen."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "6c",
                "tag": "spielt aus"
              },
              {
                "code": "9c",
                "ring": "lime",
                "tag": "muss bedienen"
              },
              {
                "code": "2d"
              },
              {
                "code": "8b"
              }
            ],
            "note": "Ist der Stapel leer, musst du bei ausgespielten Kelchen einen Kelch legen, wenn du einen hast"
          },
          "alt": "Ein Kelch wird ausgespielt. Ohne Stapel musst du einen Kelch legen, wenn du einen hast.",
          "caption": "Ohne Stapel musst du Farbe bedienen."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "6c",
                "tag": "spielt aus"
              },
              {
                "code": "2d",
                "ring": "lime",
                "tag": "erlaubt"
              },
              {
                "code": "9c"
              },
              {
                "code": "8b"
              }
            ],
            "note": "Solange der Stapel reicht (zu zweit), darfst du jede Karte spielen"
          },
          "alt": "Ein Kelch wird ausgespielt, aber solange der Stapel reicht, darfst du jede Karte spielen.",
          "caption": "Mit Stapel ist jede Karte erlaubt."
        }
      ]
    },
    {
      "heading": "Punkte",
      "blocks": [
        {
          "type": "p",
          "text": "Die Punkte werden in **Dritteln** gezählt. Jedes **Ass zählt 1 Punkt**; jede **3, 2, jeder König, Reiter und Bube zählt ⅓**; die 7, 6, 5 und 4 zählen nichts. Wer den **letzten Stich** gewinnt, bekommt **1 Punkt**."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1s",
                "tag": "1 Punkt"
              },
              {
                "code": "3s",
                "tag": "⅓"
              },
              {
                "code": "2s",
                "tag": "⅓"
              },
              {
                "code": "10s",
                "tag": "⅓"
              },
              {
                "code": "9s",
                "tag": "⅓"
              },
              {
                "code": "8s",
                "tag": "⅓"
              }
            ],
            "note": "Ass = 1 Punkt; 3, 2, König, Reiter und Bube = je ⅓; 7 bis 4 = 0"
          },
          "alt": "Das Ass der Schwerter mit 1 Punkt und die 3, 2, König, Reiter und Bube mit je einem Drittel Punkt.",
          "caption": "Die Punkte stecken in den Assen und den hohen Karten."
        },
        {
          "type": "p",
          "text": "Am Ende jeder Runde **lässt jede Seite ihren Bruch weg**: 10⅔ zählt zum Beispiel als 10. Zusammen ergeben die Karten und der letzte Stich 11⅔ Punkte, sodass eine Runde 11 Punkte unter den Seiten verteilt."
        }
      ]
    },
    {
      "heading": "So gewinnst du",
      "blocks": [
        {
          "type": "p",
          "text": "Es wird Runde um Runde gespielt, bis eine Seite **21 Punkte** erreicht. Auf GameLake kannst du auch ein **kurzes Spiel bis 11** spielen. Erreichen beide Seiten das Ziel in derselben Runde mit gleicher Summe, wird noch eine Runde gespielt."
        },
        {
          "type": "p",
          "text": "Es gibt Varianten: An manchen Tischen zählt auch die **Napoletana** (Ass, 2 und 3 derselben Farbe auf einer Hand) als Extrapunkte, und zu viert verwenden Partner Zeichen (busso, striscio, volo). GameLake spielt die Standardregeln von oben, ohne diese Extras."
        }
      ]
    }
  ],
  "faq": [
    [
      "Wie ist der Kartenrang bei Tressette?",
      "3, 2, Ass, König, Reiter, Bube, 7, 6, 5, 4. Die Drei ist in jeder Farbe die stärkste Karte."
    ],
    [
      "Wie viele Punkte zählt jede Karte bei Tressette?",
      "Das Ass zählt 1 Punkt; die 3, 2, der König, Reiter und Bube zählen je ⅓; die 7, 6, 5 und 4 zählen nichts. Der letzte Stich ist 1 Punkt wert."
    ],
    [
      "Gibt es bei Tressette eine Trumpffarbe?",
      "Nein. Nur die ausgespielte Farbe kann den Stich gewinnen, eine Karte einer anderen Farbe nimmt ihn nie."
    ],
    [
      "Wann muss man bei Tressette Farbe bedienen?",
      "Sobald der Stapel leer ist, und immer, wenn zu viert gespielt wird. Solange zu zweit noch ein Stapel da ist, darfst du jede Karte spielen."
    ],
    [
      "Wie gewinnt man eine Partie Tressette?",
      "Indem man als Erster 21 Punkte erreicht, über so viele Runden wie nötig (11 im kurzen Spiel). Die Brüche jeder Runde fallen weg."
    ]
  ],
  "related": [
    "how-to-play-tressette",
    "tressette-strategy"
  ]
};

export default article;
