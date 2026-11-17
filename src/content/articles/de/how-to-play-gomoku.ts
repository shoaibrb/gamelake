import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  "source": "how-to-play-gomoku",
  "slug": "gomoku-regeln",
  "game": "gomoku",
  "title": "Gomoku-Regeln: So spielst du Fünf in einer Reihe",
  "seoTitle": "Gomoku-Regeln für Anfänger | GameLake",
  "description": "Gomoku-Regeln für Anfänger: das 15×15-Brett, wer anfängt, Steine setzen, was als fünf in einer Reihe zählt, Unentschieden und Varianten.",
  "published": "2026-11-17",
  "updated": "2026-11-17",
  "answer": "Beim Gomoku setzen zwei Spieler abwechselnd Steine auf die Punkte eines **15×15-Bretts**; Schwarz fängt an. Steine werden nie bewegt und nie geschlagen. Wer zuerst **fünf Steine ohne Lücke in einer Reihe** hat, waagerecht, senkrecht oder diagonal, gewinnt. Ist das Brett voll ohne Fünferreihe, endet das Spiel unentschieden.",
  "sections": [
    {
      "heading": "Brett und Steine",
      "blocks": [
        {
          "type": "p",
          "text": "Gomoku (五目並べ, gomoku narabe, japanisch für „fünf Steine in einer Reihe“) wird wie Go auf den **Punkten gespielt, an denen sich die Linien kreuzen**, nicht in den Feldern. Das übliche Brett hat 15 mal 15 Linien, also 225 Punkte. Ein Spieler hat schwarze Steine, der andere weiße; auf GameLake sind die weißen Steine zinnoberrot."
        },
        {
          "type": "ul",
          "items": [
            "Zwei Spieler: Schwarz und Weiß.",
            "**Schwarz fängt an.** Gegen Hops wechseln die Farben nach jedem Spiel, so habt ihr abwechselnd den ersten Zug.",
            "[Spiel Gomoku online](/de/spiele/gomoku/) gegen Hops, gegen Freunde am selben Gerät oder gegen jemanden online."
          ]
        }
      ]
    },
    {
      "heading": "So läuft ein Zug",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Setz in deinem Zug **einen Stein** deiner Farbe auf einen beliebigen freien Punkt.",
            "Steine bleiben bis zum Ende liegen: kein Ziehen, kein Springen, kein Schlagen.",
            "Dann ist der andere Spieler dran. Aussetzen ist nicht erlaubt."
          ]
        },
        {
          "type": "tip",
          "text": "Am Handy zeigt GameLake deinen Stein beim ersten Tippen und setzt ihn beim zweiten, damit ein verrutschter Finger nie einen Stein an die falsche Stelle setzt."
        }
      ]
    },
    {
      "heading": "Gewinnen: fünf in einer Reihe",
      "blocks": [
        {
          "type": "p",
          "text": "Du gewinnst, sobald du **fünf eigene Steine ohne Lücke in einer Linie** hast, in einer der vier Richtungen: waagerecht, senkrecht oder auf einer der beiden Diagonalen. Eine Lücke unterbricht die Linie: vier Steine, ein freier Punkt und noch ein Stein sind keine fünf."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "gomoku",
            "rows": [
              ".......",
              ".X.....",
              "..XO...",
              "..OX...",
              "...OX..",
              "...O.X.",
              "......."
            ],
            "line": [
              "1,1",
              "5,5"
            ]
          },
          "alt": "Ausschnitt eines Gomoku-Bretts: fünf schwarze Steine auf einer Diagonale von oben links, verbunden durch eine rote gepunktete Linie, mit einigen roten Steinen drumherum.",
          "caption": "Fünf schwarze Steine auf der Diagonale: Schwarz gewinnt."
        },
        {
          "type": "p",
          "text": "GameLake spielt **freies** Gomoku: Sechs oder mehr in einer Reihe (eine „Überlänge“) gewinnen auch. Manche Turniere spielen Standard-Gomoku, bei dem nur genau fünf zählen."
        }
      ]
    },
    {
      "heading": "Unentschieden",
      "blocks": [
        {
          "type": "p",
          "text": "Sind alle 225 Punkte besetzt und niemand hat fünf in einer Reihe, endet das Spiel unentschieden. Unter Anfängern passiert das fast nie: Meist schafft jemand eine Fünf lange bevor das Brett voll ist."
        }
      ]
    },
    {
      "heading": "Gomoku-Varianten",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Variante",
            "Was sich ändert"
          ],
          "rows": [
            [
              "Frei (GameLake)",
              "Fünf oder mehr in einer Reihe gewinnen. Keine Einschränkungen."
            ],
            [
              "Standard-Gomoku",
              "Nur genau fünf gewinnen; sechs in einer Reihe zählen nicht."
            ],
            [
              "Renju",
              "Schwarz darf keine Doppeldrei, keine Doppelvier und keine Überlänge bilden, um den Vorteil des ersten Zugs auszugleichen."
            ],
            [
              "Tausch-Eröffnungen (Swap2)",
              "Ein Spieler setzt die ersten Steine, der andere wählt seine Farbe. Wird in Turnieren gespielt."
            ],
            [
              "Fünf gewinnt auf Papier",
              "Mit X und O auf Karopapier ohne Rand gespielt; auch Gobang genannt."
            ]
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "Wer fängt bei Gomoku an?",
      "Schwarz fängt immer an. Beim freien Gomoku hat der erste Spieler einen echten Vorteil, deshalb wechselt GameLake nach jedem Spiel die Farben."
    ],
    [
      "Spielt man auf den Feldern oder auf den Linien?",
      "Auf den Punkten, an denen sich die Linien kreuzen, wie beim Go. Ein 15×15-Brett hat 225 Punkte."
    ],
    [
      "Gewinnen sechs in einer Reihe bei Gomoku?",
      "Beim freien Gomoku, wie auf GameLake, ja. Beim Standard-Gomoku gewinnen nur genau fünf, und beim Renju darf Schwarz keine sechs in einer Reihe bilden."
    ],
    [
      "Kann man bei Gomoku Steine schlagen?",
      "Nein. Ein gesetzter Stein bleibt bis zum Ende des Spiels liegen."
    ]
  ],
  "related": [
    "how-to-win-gomoku",
    "how-to-win-connect-4",
    "how-to-play-nine-mens-morris"
  ]
};

export default article;
