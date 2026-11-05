import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-four-in-a-row",
  slug: "vier-in-einer-reihe-regeln",
  game: "connect4",
  title: "Vier in einer Reihe: Spielregeln für Anfänger",
  seoTitle: "Vier in einer Reihe: Spielregeln einfach erklärt | GameLake",
  description:
    "Die Regeln von Vier in einer Reihe einfach erklärt: das 7×6-Gitter, Steine einwerfen, vier Gewinnrichtungen, wer anfängt, Unentschieden, häufige Fragen.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Vier in einer Reihe wird auf einem aufrechten Gitter mit **7 Spalten und 6 Reihen** gespielt. Zwei Spieler werfen abwechselnd einen Stein in eine Spalte, die noch nicht voll ist, und der Stein fällt auf den **untersten freien Platz**. Wer zuerst **vier Steine in einer Linie** hat, waagerecht, senkrecht oder diagonal, gewinnt. Sind alle 42 Plätze voll, ohne dass jemand vier in einer Reihe hat, endet das Spiel unentschieden.",
  sections: [
    {
      heading: "Was du brauchst",
      blocks: [
        {
          type: "p",
          text: "Ein stehendes Gitter mit 7 Spalten und 6 Reihen (42 Plätze) und je 21 Steine in zwei Farben. Das reicht genau für jeden Platz, die Steine gehen also nie aus. Das Spiel wurde unter vielen Namen verkauft; am bekanntesten ist in Deutschland „Vier gewinnt“, die Version, die Milton Bradley 1974 herausbrachte. Die Regeln unten sind die Standardregeln, die alle Versionen gemeinsam haben.",
        },
        {
          type: "p",
          text: "Zum Lernen brauchst du gar kein Brett: [Vier in einer Reihe auf GameLake](/de/spiele/vier-in-einer-reihe/) nutzt dasselbe 7×6-Gitter, mit grünen Steinen für dich und orangen für Hops, die Schildkröte, oder einen Freund.",
        },
      ],
    },
    {
      heading: "Die Regeln Schritt für Schritt",
      blocks: [
        {
          type: "ol",
          items: [
            "Jeder Spieler wählt eine Farbe. Legt fest, wer anfängt (siehe unten).",
            "Wenn du dran bist, wirf **einen Stein** oben in eine Spalte, die noch Platz hat.",
            "Der Stein fällt gerade nach unten auf den untersten freien Platz dieser Spalte. Du kannst ihn nicht weiter oben oder mitten ins Brett setzen.",
            "Ihr seid abwechselnd dran. Du darfst keinen Zug auslassen, keinen gelegten Stein verschieben und nicht zwei auf einmal werfen.",
            "Wer zuerst **vier eigene Steine in einer geraden Linie** hat, gewinnt sofort.",
            "Ist das Gitter voll und hat niemand vier in einer Reihe, endet das Spiel **unentschieden**.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "connect4",
            rows: [
              ".......",
              ".......",
              ".......",
              ".......",
              "...O...",
              "..GGO..",
            ],
            arrows: [3],
            highlight: ["3,3"],
          },
          alt: "Ein Vier-in-einer-Reihe-Gitter mit fünf Steinen unten. Ein Pfeil zeigt nach unten in die mittlere Spalte, und ein Ring markiert den freien Platz direkt über dem orangen Stein in dieser Spalte.",
          caption:
            "Grün wirft einen Stein in die mittlere Spalte. Er fällt an den freien Plätzen vorbei und bleibt auf dem orangen Stein liegen (umrandet).",
        },
        {
          type: "p",
          text: "Diese Schwerkraft-Regel macht das Spiel aus. Du kannst immer nur oben auf das setzen, was schon da ist, und jeder Stein, den du einwirfst, öffnet auch den Platz darüber, für dich oder für deinen Gegner.",
        },
      ],
    },
    {
      heading: "Die vier Arten zu gewinnen",
      blocks: [
        {
          type: "p",
          text: "Eine Viererreihe kann in vier Richtungen laufen: **waagerecht** in einer Reihe, **senkrecht** in einer Spalte oder entlang einer der beiden **Diagonalen**. Alle zählen gleich. Fünf oder mehr in einer Reihe gewinnen auch, weil darin eine Viererreihe steckt.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "connect4",
                rows: [
                  ".......",
                  ".......",
                  ".......",
                  ".......",
                  ".OOO...",
                  ".GGGG..",
                ],
                highlight: ["5,1", "5,2", "5,3", "5,4"],
              },
              alt: "Vier grüne Steine nebeneinander in der untersten Reihe, umrandet, mit drei orangen Steinen darauf.",
              caption: "Waagerecht in einer Reihe.",
            },
            {
              diagram: {
                kind: "connect4",
                rows: [
                  ".......",
                  ".......",
                  "..G....",
                  "..GO...",
                  "..GO...",
                  "..GO...",
                ],
                highlight: ["2,2", "3,2", "4,2", "5,2"],
              },
              alt: "Vier grüne Steine übereinander in einer Spalte, umrandet, neben drei orangen Steinen in der Spalte daneben.",
              caption: "Senkrecht in einer Spalte.",
            },
            {
              diagram: {
                kind: "connect4",
                rows: [
                  ".......",
                  ".......",
                  "....G..",
                  "...GO..",
                  "..GGO..",
                  ".GOOGO.",
                ],
                highlight: ["5,1", "4,2", "3,3", "2,4"],
              },
              alt: "Vier grüne Steine, die diagonal von unten links nach oben rechts steigen, umrandet, auf anderen Steinen liegend.",
              caption: "Diagonal, nach rechts ansteigend.",
            },
            {
              diagram: {
                kind: "connect4",
                rows: [
                  ".......",
                  ".......",
                  "..G....",
                  "..OG...",
                  "..OGG..",
                  ".OGOOG.",
                ],
                highlight: ["2,2", "3,3", "4,4", "5,5"],
              },
              alt: "Vier grüne Steine, die diagonal von oben links nach unten rechts verlaufen, umrandet, auf anderen Steinen liegend.",
              caption: "Diagonal, nach rechts abfallend.",
            },
          ],
        },
        {
          type: "p",
          text: "Zählt man alle Positionen im Gitter, gibt es **69 mögliche Viererreihen**: 24 waagerechte, 21 senkrechte und 24 diagonale. Diagonalen übersehen Anfänger am häufigsten, beim Angriff wie bei der Verteidigung, also prüf sie in jedem Zug.",
        },
      ],
    },
    {
      heading: "Wer fängt an?",
      blocks: [
        {
          type: "p",
          text: "Die Regeln legen das nicht fest, also einigt euch vorher: eine Münze werfen, den jüngeren Spieler anfangen lassen oder den Verlierer der letzten Partie. Wechselt euch ab, denn anzufangen ist ein echter Vorteil. Eine Computeranalyse von 1988 hat gezeigt, dass der erste Spieler bei perfektem Spiel immer gewinnen kann, wenn er in der mittleren Spalte beginnt.",
        },
        {
          type: "p",
          text: "Perfekt spielt aber niemand, deshalb gewinnt der zweite Spieler in der Praxis viele Partien. Auf GameLake wechselt der erste Zug nach jedem Spiel, so übst du beide Seiten.",
        },
      ],
    },
    {
      heading: "Wie eine Partie endet",
      blocks: [
        {
          type: "ul",
          items: [
            "**Ein Sieg.** Das Spiel endet in dem Moment, in dem jemand vier in einer Reihe vollendet, auch wenn der Zug gleichzeitig den anderen blockt. Der schnellstmögliche Sieg ist der 4. Stein des ersten Spielers, der 7. Stein der Partie.",
            "**Ein Unentschieden.** Alle 42 Plätze sind voll, und keiner hat vier in einer Reihe. Unter Anfängern ist das selten, weil meist irgendwo eine Reihe offen bleibt, aber es kommt öfter vor, je besser beide ums Blocken wissen.",
          ],
        },
      ],
    },
    {
      heading: "Regelfragen, die Anfänger stellen",
      blocks: [
        {
          type: "table",
          head: ["Frage", "Antwort"],
          rows: [
            [
              "Darf ich einen Stein irgendwohin setzen?",
              "Nein. Er fällt immer auf den untersten freien Platz der gewählten Spalte.",
            ],
            [
              "Darf ich in eine volle Spalte spielen?",
              "Nein. Hat eine Spalte 6 Steine, ist sie für den Rest der Partie zu.",
            ],
            ["Zählen Diagonalen?", "Ja, in beide Richtungen."],
            [
              "Gewinnen fünf in einer Reihe?",
              "Ja. Jede Linie, die vier deiner Steine nebeneinander enthält, gewinnt.",
            ],
            [
              "Muss ich meinen Gegner blocken?",
              "Keine Regel schreibt das vor, aber hat er drei in einer Reihe mit einem spielbaren vierten Platz, gewinnt er im nächsten Zug, wenn du nicht blockst.",
            ],
            ["Darf ich aussetzen?", "Nein. Du musst in jedem Zug einen Stein einwerfen."],
          ],
        },
      ],
    },
    {
      heading: "Spielen auf GameLake",
      blocks: [
        {
          type: "p",
          text: "Tippe (oder klicke) auf eine Spalte, um deinen grünen Stein einzuwerfen. Spiel gegen **Hops, die Schildkröte**, auf Leicht, Mittel oder Schwer: Auf Leicht schaut er ein paar Züge voraus, auf Mittel vier und auf Schwer sechs, Schwer ist also eine echte Prüfung. Wähle **2 Spieler**, um am selben Handy oder Computer gegen einen Freund zu spielen und das Gerät nach jedem Zug weiterzugeben. Es ist kostenlos, läuft im Browser und braucht keinen Download.",
        },
      ],
    },
    {
      heading: "Drei Tipps für deine ersten Partien",
      blocks: [
        {
          type: "ol",
          items: [
            "**Fang in der mittleren Spalte an.** Zentrale Plätze liegen auf mehr möglichen Reihen als Randplätze und geben dir mehr Wege zu vier.",
            "**Prüf vor jedem Zug die Drohungen.** Such nach einer Dreierreihe deines Gegners mit einem vierten Platz, den du nicht ignorieren darfst, und blocke sie.",
            "**Wirf keinen Stein direkt unter einen Platz, den dein Gegner braucht.** Sonst setzt er darauf und gewinnt.",
          ],
        },
        {
          type: "p",
          text: "Wenn du bereit für mehr bist, erklärt unsere [Strategie für Vier in einer Reihe](/de/ratgeber/vier-in-einer-reihe-strategie/) Doppeldrohungen und die Idee mit geraden und ungeraden Reihen, die starke Spieler nutzen.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie spielt man Vier in einer Reihe?",
      "Die Spieler werfen abwechselnd einen Stein in eine Spalte eines aufrechten 7×6-Gitters. Jeder Stein fällt auf den untersten freien Platz. Wer zuerst vier eigene Steine in einer Linie hat, waagerecht, senkrecht oder diagonal, gewinnt.",
    ],
    [
      "Wie viele Steine bekommt jeder Spieler?",
      "Je 21. Das Gitter hat 42 Plätze, zusammen können die beiden Spieler es also genau füllen.",
    ],
    [
      "Zählen diagonale Reihen bei Vier in einer Reihe?",
      "Ja. Vier diagonal in einer Reihe, in beide Richtungen, gewinnen genau wie eine Reihe oder Spalte.",
    ],
    [
      "Was passiert, wenn das Brett voll ist?",
      "Sind alle 42 Plätze voll und hat niemand vier in einer Reihe, endet das Spiel unentschieden.",
    ],
    [
      "Wer sollte anfangen?",
      "Einigt euch vorher und wechselt euch zwischen den Partien ab. Der erste Spieler hat einen Vorteil: Bei perfektem Spiel gewinnt er immer, wenn er in der mittleren Spalte beginnt.",
    ],
    [
      "Kann man Vier in einer Reihe allein spielen?",
      "Ja. Auf GameLake spielst du gegen Hops, die Schildkröte, auf Leicht, Mittel oder Schwer, oder du wählst 2 Spieler für eine Partie mit einem Freund an einem Gerät.",
    ],
  ],
  related: [
    "how-to-win-connect-4",
    "tic-tac-toe-strategy",
    "how-to-play-reversi",
  ],
};

export default article;
