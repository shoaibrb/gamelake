import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "fruit-merge-fruit-order",
  "slug": "wassermelonen-spiel-reihenfolge",
  "game": "fruitmerge",
  "title": "Wassermelonen-Spiel Reihenfolge: alle 11 Früchte",
  "seoTitle": "Wassermelonen-Spiel: Reihenfolge der Früchte | GameLake",
  "description": "Die Reihenfolge der Früchte im Wassermelonen-Spiel von der Kirsche bis zur Wassermelone, mit den Punkten pro Verschmelzung.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "Die Reihenfolge im Wassermelonen-Spiel von GameLake, von klein nach groß: **Kirsche, Erdbeere, Traube, Zitrone, Orange, Apfel, Birne, Pfirsich, Ananas, Melone, Wassermelone**. Zwei gleiche Früchte verschmelzen zur nächsten. Fallen lassen kannst du nur die ersten fünf (Kirsche bis Orange); alles Größere entsteht durch Verschmelzen.",
  "sections": [
    {
      "heading": "Alle 11 Früchte der Reihe nach",
      "blocks": [
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "chain"
          },
          "alt": "Die elf Früchte in einer Reihe, von 1 bis 11 nummeriert, von der Kirsche bis zur Wassermelone.",
          "caption": "1 Kirsche → 11 Wassermelone."
        },
        {
          "type": "table",
          "head": [
            "#",
            "Frucht",
            "Punkte, wenn sie entsteht"
          ],
          "rows": [
            [
              "1",
              "Kirsche",
              "1 (fällt)"
            ],
            [
              "2",
              "Erdbeere",
              "3"
            ],
            [
              "3",
              "Traube",
              "6"
            ],
            [
              "4",
              "Zitrone",
              "10"
            ],
            [
              "5",
              "Orange",
              "15"
            ],
            [
              "6",
              "Apfel",
              "21"
            ],
            [
              "7",
              "Birne",
              "28"
            ],
            [
              "8",
              "Pfirsich",
              "36"
            ],
            [
              "9",
              "Ananas",
              "45"
            ],
            [
              "10",
              "Melone",
              "55"
            ],
            [
              "11",
              "Wassermelone",
              "66"
            ]
          ]
        }
      ]
    },
    {
      "heading": "Welche Früchte in die Kiste fallen",
      "blocks": [
        {
          "type": "p",
          "text": "Die Frucht, die du fallen lässt, ist immer eine der **fünf kleinsten**: Kirsche, Erdbeere, Traube, Zitrone oder Orange (kleine kommen öfter). Der Apfel und alles darüber entsteht nur durch Verschmelzen."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "chain",
            "from": 0,
            "to": 4
          },
          "alt": "Die fünf Früchte, die du fallen lassen kannst: Kirsche, Erdbeere, Traube, Zitrone und Orange.",
          "caption": "Die fünf Früchte, die fallen können."
        }
      ]
    },
    {
      "heading": "Wie viele Verschmelzungen sind eine Wassermelone?",
      "blocks": [
        {
          "type": "p",
          "text": "Jede Frucht sind zwei der vorigen, also ist eine Wassermelone **2 Melonen**, 4 Ananas, 8 Pfirsiche … **1.024 Kirschen**. Darum drehen sich die [Tipps für die Wassermelone](/de/ratgeber/wassermelonen-spiel-tipps/) alle um eine ordentliche Kette."
        }
      ]
    },
    {
      "heading": "Andere Versionen, andere Früchte",
      "blocks": [
        {
          "type": "p",
          "text": "Die Idee stammt aus einem chinesischen Browserspiel und wurde als japanisches **Suika Game** berühmt; dort stehen eine Dekopon (eine Zitrusfrucht) und eine Kaki, wo GameLake Zitrone und Orange hat. Die Regel ist überall gleich: Zwei gleiche ergeben die nächste. Spiel GameLakes kostenlose Version, das [Wassermelonen-Spiel](/de/spiele/wassermelonen-spiel/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Was kommt nach dem Pfirsich?",
      "Die Ananas, dann die Melone, dann die Wassermelone."
    ],
    [
      "Was ist die größte Frucht im Wassermelonen-Spiel?",
      "Die Wassermelone, Nummer 11. Zwei Wassermelonen, die sich berühren, platzen und verschwinden aus der Kiste, statt zu wachsen."
    ],
    [
      "Welche Früchte kann man fallen lassen?",
      "Nur Kirsche, Erdbeere, Traube, Zitrone und Orange."
    ]
  ],
  "related": [
    "watermelon-game-tips",
    "how-to-win-2048",
    "block-puzzle-tips"
  ]
};

export default article;
