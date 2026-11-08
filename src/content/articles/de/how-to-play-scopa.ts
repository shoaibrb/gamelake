import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "scopa-spielen",
  "source": "how-to-play-scopa",
  "game": "scopa",
  "title": "Scopa spielen: Karten, Ablauf und die ersten Runden",
  "seoTitle": "Scopa spielen: Karten & erste Runden | GameLake",
  "description": "Scopa Schritt für Schritt: wie viele Karten du bekommst, wie du Karten vom Tisch nimmst, was eine Scopa ist und wie du online oder mit Partner spielst.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Bei Scopa bekommst du 3 Karten aus einem 40-Karten-Blatt, und 4 Karten werden offen auf den Tisch gelegt.** Pro Zug spielst du eine Karte: Hat eine Tischkarte denselben Wert, musst du sie nehmen, sonst nimmst du Tischkarten, die zusammen ihren Wert ergeben, und sonst bleibt deine Karte auf dem Tisch. **Räum den Tisch für eine Scopa ab und sammle Punkte für die meisten Karten, die meisten Münzen, die 7 der Münzen und die beste Primiera.**",
  "sections": [
    {
      "heading": "Wie viele Karten bekommt man?",
      "blocks": [
        {
          "type": "p",
          "text": "**Je 3** aus einem italienischen 40-Karten-Blatt, dazu **4 offene** Karten auf dem Tisch. Sind die Hände leer, bekommt jeder wieder 3, bis der Stapel aufgebraucht ist. Zu viert spielt ihr 2 gegen 2 und sitzt eurem Partner gegenüber."
        }
      ]
    },
    {
      "heading": "Deine ersten Züge",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Sieh dir den Tisch an und rechne nach, was du nehmen kannst.",
            "Passt eine Karte in deiner Hand zu einer Tischkarte, nimm sie: Das ist die **einfachste Aufnahme** (und sie ist Pflicht).",
            "Wenn nicht, such nach **Summen**: Eine 7 nimmt eine 3 und eine 4.",
            "Geht nichts, **leg die Karte ab**, die dem Gegner am wenigsten hilft: eine niedrige Karte, die keine Münze und keine 7 ist."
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
          "alt": "Eine 7 der Schwerter nimmt die 3 der Stäbe und die 4 der Kelche.",
          "caption": "3 + 4 = 7: eine Aufnahme per Summe."
        }
      ]
    },
    {
      "heading": "Karten nehmen",
      "blocks": [
        {
          "type": "p",
          "text": "Du nimmst immer mit der Karte, die du gespielt hast, und deine Karte samt den genommenen Karten wandert **verdeckt** auf deinen Stapel. Die Bildkarten zählen als 8, 9 und 10, also kann ein **König (10) eine 3 und eine 7 nehmen**, einen Buben und eine 2 oder auch einen anderen König."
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
          "alt": "Eine 7 der Schwerter muss die 7 der Kelche nehmen statt der 3 und der 4.",
          "caption": "Gibt es eine gleiche Karte, musst du sie nehmen."
        }
      ]
    },
    {
      "heading": "Was ist eine Scopa?",
      "blocks": [
        {
          "type": "p",
          "text": "Nimmst du **alles vom Tisch**, hast du eine **Scopa** gemacht und bekommst 1 Punkt. Sie zählt nicht, wenn du die allerletzte Karte einer Runde spielst. Pass auf den Gegner auf: Bleiben nur wenige Karten auf dem Tisch, gibst du ihm die Chance dazu."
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
          "alt": "Eine 7 der Münzen nimmt die 3 und die 4, die letzten Karten auf dem Tisch.",
          "caption": "Eine Scopa."
        }
      ]
    },
    {
      "heading": "Scopa online spielen",
      "blocks": [
        {
          "type": "p",
          "text": "In [Scopa auf GameLake](/de/spiele/scopa/) kannst du gegen Hops auf Leicht, Mittel oder Schwer spielen oder einen **Online-Tisch** für einen Freund (2 Spieler) oder für 4 mit Partner eröffnen: Teile den Einladungslink, und Hops besetzt freie Plätze. Tippe auf eine Karte, um sie zu spielen; kann sie auf mehrere Arten nehmen, tippe die Tischkarten an, die du willst. Drück auf **Zeig mir den Zug**, um den besten Zug samt Begründung zu sehen. Die Details findest du in den [Regeln](/de/ratgeber/scopa-regeln/)."
        }
      ]
    },
    {
      "heading": "Häufige Fehler",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "10 oder weniger auf dem Tisch liegen lassen, was zu einer Scopa einlädt.",
            "Eine 7 oder eine Münze ablegen, die der Gegner dann nimmt.",
            "Vergessen, dass eine Karte mit gleichem Wert genommen werden muss."
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Wie viele Karten werden bei Scopa gegeben?",
      "3 an jeden Spieler und 4 offen auf den Tisch, aus einem 40-Karten-Blatt. Sind die Hände leer, gibt es wieder je 3 Karten."
    ],
    [
      "Wer fängt bei Scopa an?",
      "Gegen Hops beginnst du die erste Runde, und in den folgenden Runden wechselt der erste Zug."
    ],
    [
      "Kann ich Scopa kostenlos online spielen?",
      "Ja. Auf GameLake kannst du Scopa gegen Hops oder an einem Online-Tisch mit einem Freund spielen."
    ],
    [
      "Wie viele Spieler können Scopa spielen?",
      "Zwei Spieler oder vier in zwei Teams zu je zwei."
    ],
    [
      "Muss man bei Scopa eine Karte nehmen?",
      "Ja: Kann deine Karte etwas nehmen, musst du nehmen; du darfst sie nicht stattdessen ablegen. Gibt es mehrere Möglichkeiten, wählst du, aber eine Karte mit gleichem Wert muss zuerst genommen werden."
    ]
  ],
  "related": [
    "scopa-rules",
    "scopa-strategy"
  ]
};

export default article;
