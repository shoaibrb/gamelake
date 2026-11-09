import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "slug": "vier-woerter-raten-anleitung",
  "source": "how-to-play-word-guess-quad",
  "game": "wordquad",
  "title": "4 Wörter raten: Regeln und erste Züge",
  "seoTitle": "4 Wörter raten: So geht das Spiel (4 Wörter auf einmal) | GameLake",
  "description": "So spielst du ein Ratespiel mit 4 Wörtern: ein Versuch auf vier Feldern, 9 Versuche, was Farben und Tastatur-Kästchen bedeuten, und der Modus mit 8 Wörtern.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Beim Raten von 4 Wörtern suchst du vier versteckte Wörter mit 5 Buchstaben gleichzeitig und hast 9 Versuche.** Jedes Wort, das du tippst, landet auf allen vier Feldern, und **jedes Feld färbt es für sein eigenes Lösungswort**: Orange für die richtige Stelle, Türkis für woanders in diesem Wort, Dunkel für nicht in diesem Wort. Ein Feld stoppt, wenn du es gelöst hast; **löse alle vier in 9 Versuchen, um zu gewinnen** (bei 8 Wörtern hast du 13 Versuche).",
  "sections": [
    {
      "heading": "Die Idee",
      "blocks": [
        {
          "type": "p",
          "text": "Vier Wörter raten ist ein Wortspiel mit 5 Buchstaben, das du auf **vier Feldern gleichzeitig** mit einer Tastatur spielst. Wenn du schon einmal ein Wortratespiel mit fünf Buchstaben gespielt hast, funktionieren die Farben genauso; der Clou ist, dass jeder Versuch auf jedem Feld zählt. Das bekannteste Spiel dieser Art ist Quordle; auf GameLake ist es kostenlos, auf Deutsch und in 8 Sprachen und hat ein Tagesrätsel."
        },
        {
          "type": "p",
          "text": "Hier kannst du spielen: [Vier Wörter raten](/de/spiele/vier-woerter-raten/)."
        }
      ]
    },
    {
      "heading": "Ein Versuch, vier Lösungen",
      "blocks": [
        {
          "type": "p",
          "text": "Angenommen, die vier versteckten Wörter sind ANKER, WOLKE, KUNST und HEBEN, und dein erster Versuch ist HERAN. Jedes Feld färbt HERAN für sein eigenes Wort:"
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordguess",
            "answer": "ANKER",
            "guesses": [
              "HERAN"
            ]
          },
          "alt": "Feld 1: HERAN gegen ANKER. E, R, A und N sind türkis, H ist dunkel.",
          "caption": "Bei ANKER sind E, R, A und N im Wort, aber an anderen Stellen."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordguess",
            "answer": "HEBEN",
            "guesses": [
              "HERAN"
            ]
          },
          "alt": "Feld 4: HERAN gegen HEBEN. H, E und N sind orange, R und A dunkel.",
          "caption": "Bei HEBEN stehen H, E und N schon an der richtigen Stelle."
        },
        {
          "type": "p",
          "text": "Das ist der ganze Trick: Ein Wort liefert dir vier Sätze von Hinweisen, deshalb ist auch ein Versuch nützlich, der überall falsch ist."
        }
      ]
    },
    {
      "heading": "Regeln",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Tippe ein echtes Wort mit 5 Buchstaben und drück Enter. Es wird mit der Wortliste abgeglichen und landet dann auf jedem offenen Feld.",
            "**Orange**: richtiger Buchstabe, richtige Stelle. **Türkis mit Punkt**: Der Buchstabe steckt im Wort dieses Felds, aber an einer anderen Stelle. **Dunkel**: nicht im Wort dieses Felds (oder nicht so oft, wie du ihn getippt hast).",
            "Wenn du das Wort eines Felds tippst, ist dieses Feld gelöst und stoppt; die anderen laufen weiter.",
            "Du hast **9 Versuche** für vier Felder. Löse alle vier, um zu gewinnen.",
            "Im Modus **8 Wörter** hast du 13 Versuche für acht Felder."
          ]
        }
      ]
    },
    {
      "heading": "Die Tastatur lesen",
      "blocks": [
        {
          "type": "p",
          "text": "Jede Taste trägt **ein kleines Kästchen pro Feld**: oben links ist Feld 1, oben rechts Feld 2, unten links Feld 3 und unten rechts Feld 4 (acht Kästchen im Modus mit 8 Wörtern). Das Kästchen zeigt, was der Buchstabe auf diesem Feld bewirkt hat – ein kurzer Blick auf das E verrät dir also, ob es auf einem Feld orange, auf einem anderen türkis und auf den übrigen dunkel ist. Die Kästchen werden leer, sobald ein Feld gelöst ist."
        }
      ]
    },
    {
      "heading": "Das Tagesrätsel",
      "blocks": [
        {
          "type": "p",
          "text": "Das **Tagesrätsel** hat vier Wörter, an jedem Tag dieselben für alle, die in deiner Sprache spielen. Löse es, um deine tägliche Serie zu halten, und spiel danach so viele Übungsrunden mit 4 oder 8 Wörtern, wie du willst."
        }
      ]
    }
  ],
  "faq": [
    [
      "Wie viele Versuche hat man beim Raten von 4 Wörtern?",
      "9 Versuche für vier Wörter. Im Modus mit 8 Wörtern hast du 13 Versuche für acht Wörter."
    ],
    [
      "Zählt jeder Versuch auf jedem Feld?",
      "Ja, auf jedem Feld, das noch offen ist. Sobald du ein Feld gelöst hast, nimmt es keine Versuche mehr an."
    ],
    [
      "Was bedeuten Orange und Türkis?",
      "Orange bedeutet: richtiger Buchstabe an der richtigen Stelle für das Wort dieses Felds; Türkis (mit Punkt) bedeutet: Der Buchstabe steckt in diesem Wort, aber an einer anderen Stelle."
    ],
    [
      "Können die vier Wörter gleiche Buchstaben haben?",
      "Ja. Die Wörter werden unabhängig voneinander ausgewählt, deshalb kann derselbe Buchstabe auf einem Feld orange und auf einem anderen dunkel sein."
    ],
    [
      "Gibt es jeden Tag ein neues Rätsel?",
      "Ja: Das Tagesrätsel hat vier Wörter, jeden Tag dieselben für alle, die in deiner Sprache spielen."
    ]
  ],
  "related": [
    "word-guess-quad-strategy",
    "8-word-guess-tips"
  ]
};

export default article;
