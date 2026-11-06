import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-play-shut-the-box",
  "slug": "klappenspiel-regeln",
  "game": "shutthebox",
  "title": "Klappenspiel (Shut the Box): Regeln für Anfänger",
  "seoTitle": "Klappenspiel Regeln: Shut the Box erklärt | GameLake",
  "description": "Klappenspiel-Regeln einfach erklärt: zwei Würfel werfen, Klappen mit der passenden Summe schließen, wann ein Würfel reicht, Wertung und Sieg.",
  "answer": "Beim Klappenspiel (Shut the Box) **wirfst du zwei Würfel und schließt offene Klappen, die zusammen die Augensumme ergeben**: Eine 8 kann die 8 schließen, oder 6 und 2, oder 5, 2 und 1. Du würfelst weiter, bis keine offenen Klappen mehr zur Summe passen; dein Ergebnis ist die **Summe der offenen Klappen**, und das niedrigste gewinnt. **Schließt du alle Klappen, gewinnst du sofort.** Sind 7, 8 und 9 zu, darfst du mit einem Würfel werfen.",
  "sections": [
    {
      "heading": "Was du brauchst",
      "blocks": [
        {
          "type": "p",
          "text": "Eine Kiste mit neun Klappen (1 bis 9) und zwei Würfel. [Spiel das Klappenspiel online](/de/spiele/klappenspiel/): Kiste, Würfel und Wertung erledigt das Spiel."
        },
        {
          "type": "ul",
          "items": [
            "Beliebig viele Spieler, jeder spielt eine Runde.",
            "Zu Beginn sind alle Klappen offen.",
            "Jeder spielt, bis nichts mehr passt; dann werden die offenen Klappen gezählt."
          ]
        }
      ]
    },
    {
      "heading": "Ein Zug, Schritt für Schritt",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Wirf beide Würfel und zähle zusammen.",
            "Schließe **beliebige offene Klappen, deren Summe genau passt**: eine, zwei, drei oder vier.",
            "Wirf erneut und wiederhole.",
            "Ergibt **keine Kombination offener Klappen** deinen Wurf, ist dein Zug vorbei."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "dice",
            "rows": [
              {
                "label": "",
                "dice": [
                  5,
                  3
                ],
                "pts": "= 8"
              }
            ]
          },
          "alt": "Zwei Würfel mit 5 und 3, zusammen 8.",
          "caption": "Eine 8: Du kannst die 8 schließen, oder 7 + 1, 6 + 2, 5 + 3, oder 5 + 2 + 1."
        }
      ]
    },
    {
      "heading": "Mit einem Würfel werfen",
      "blocks": [
        {
          "type": "p",
          "text": "Sobald **7, 8 und 9 geschlossen** sind, darfst du **mit einem Würfel** werfen. Mit nur noch kleinen Klappen ist das meist besser, denn zwei Würfel ergeben nie eine 1 und selten eine 2 oder 3."
        }
      ]
    },
    {
      "heading": "Wertung und Sieg",
      "blocks": [
        {
          "type": "p",
          "text": "Am Ende deines Zugs zählst du die offenen Klappen zusammen: Sind 1, 2 und 4 offen, hast du 7 Punkte. **Das niedrigste Ergebnis gewinnt.**"
        },
        {
          "type": "p",
          "text": "Schließt du **alle Klappen**, hast du die Kiste zugemacht: Du gewinnst sofort mit 0 Punkten."
        },
        {
          "type": "table",
          "head": [
            "Regel",
            "GameLake"
          ],
          "rows": [
            [
              "Klappen",
              "1 bis 9"
            ],
            [
              "Würfel",
              "Zwei; einer, sobald 7, 8 und 9 zu sind"
            ],
            [
              "Pro Wurf",
              "Beliebige offene Klappen mit genau der Summe"
            ],
            [
              "Zugende",
              "Keine Klappen passen zum Wurf"
            ],
            [
              "Wertung",
              "Summe der offenen Klappen, niedrigste gewinnt"
            ],
            [
              "Kiste zu",
              "Alle Klappen geschlossen: sofortiger Sieg"
            ]
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Was passiert, wenn man alle Klappen schließt?",
      "Du gewinnst sofort mit 0 Punkten. Bei gutem Spiel klappt das in etwa jedem zehnten Spiel."
    ],
    [
      "Darf man mehr als zwei Klappen auf einmal schließen?",
      "Ja, solange die Summe genau stimmt: eine 10 kann 4 + 3 + 2 + 1 sein."
    ],
    [
      "Wann darf man mit einem Würfel werfen?",
      "Wenn 7, 8 und 9 geschlossen sind. Du darfst aber auch weiter mit zwei Würfeln werfen."
    ],
    [
      "Wie viele können mitspielen?",
      "Beliebig viele nacheinander. Auf GameLake allein, gegen Hops, mit Freunden an einem Gerät oder mit bis zu vier Leuten online."
    ]
  ],
  "related": [
    "shut-the-box-strategy",
    "farkle-rules",
    "farkle-strategy"
  ],
  "published": "2026-11-06",
  "updated": "2026-11-06"
};

export default article;
