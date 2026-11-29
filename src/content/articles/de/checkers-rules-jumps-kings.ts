import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "checkers-rules-jumps-kings",
  slug: "dame-regeln-schlagpflicht",
  game: "checkers",
  title: "Dame Regeln erklärt: Schlagpflicht, Damen und Rückwärtsziehen",
  seoTitle: "Dame Regeln: Schlagpflicht, Mehrfachsprung | GameLake",
  description:
    "Darf man bei Dame mehrfach springen? Muss man schlagen? Darf man rückwärts ziehen? Offizielle Regeln, Hausregeln und andere Varianten erklärt.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Bei der klassischen 8×8-Dame (amerikanische Regeln) gilt: **Ja, du darfst doppelt springen**, auch dreifach, solange derselbe Stein weitere Steine zum Überspringen findet. **Ja, es herrscht Schlagpflicht**, wenn ein Schlag möglich ist, aber du darfst wählen, welchen. **Nein, ein normaler Stein darf nicht rückwärts ziehen oder schlagen**; das darf nur eine Dame. Ein Stein, der die letzte Reihe erreicht, wird zur Dame gekrönt, und sein Zug endet dort.",
  sections: [
    {
      heading: "Darf man bei Dame doppelt springen?",
      blocks: [
        {
          type: "p",
          text: "Ja. Kann derselbe Stein nach einem Sprung von dem Feld, auf dem er gelandet ist, einen weiteren gegnerischen Stein überspringen, **muss er im selben Zug weitermachen**. Es gibt keine Grenze: Ein Doppel-, Dreifach- oder noch längerer Sprung ist ein einziger Zug, und der Stein darf zwischen den Sprüngen die schräge Richtung wechseln. Jeder übersprungene Stein wird entfernt.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              ".w...w..",
              "....w...",
              "........",
              "....w...",
              "........",
              "..w.....",
              ".g...g..",
              "g...g...",
            ],
            paths: [["6,1", "4,3", "2,5", "0,3"]],
            captures: ["5,2", "3,4", "1,4"],
          },
          alt: "Ein schwarzer Stein unten links überspringt drei Elfenbeinsteine nacheinander: zweimal nach rechts oben, dann nach links oben in die oberste Reihe, wo er zur Dame gekrönt wird.",
          caption:
            "Ein Dreifachsprung. Schwarz überspringt drei Elfenbeinsteine in einem Zug, wechselt beim letzten Sprung die Richtung und landet auf der letzten Reihe, wo er Dame wird.",
        },
        {
          type: "h3",
          text: "Darf man bei Dame dreifach springen?",
        },
        {
          type: "p",
          text: "Ja, und die Regeln behandeln das genau wie einen Doppelsprung: ein Stein, ein Zug, so viele Sprünge wie möglich. Ein **Stein** darf während der Sprungfolge nur vorwärts springen, eine **Dame** vorwärts und rückwärts. Denselben gegnerischen Stein darf man in einem Zug nicht zweimal überspringen.",
        },
      ],
    },
    {
      heading: "Muss man bei Dame schlagen?",
      blocks: [
        {
          type: "p",
          text: "Ja. Bei der klassischen Dame herrscht **Schlagpflicht**: Kann einer deiner Steine springen, musst du schlagen, statt einen normalen Zug zu machen. Genau diese Schlagpflicht macht Dame so taktisch, denn dein Gegner kann dir einen Stein anbieten und weiß, dass du ihn nehmen musst.",
        },
        {
          type: "ul",
          items: [
            "**Du wählst, welchen Schlag.** Können zwei verschiedene Steine springen oder ein Stein in zwei Richtungen, nimm den, der dir lieber ist.",
            "**Du musst nicht die meisten Steine schlagen.** Nach amerikanischen Regeln darfst du einen einfachen Sprung wählen, auch wenn anderswo ein Doppelsprung möglich wäre.",
            "**Du musst die begonnene Sprungfolge beenden.** Mitten in einem Mehrfachsprung aufhören geht nicht.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              ".....w.w",
              "w.w.....",
              "........",
              "........",
              ".w...w..",
              "..g...g.",
              "...g....",
              "........",
            ],
            must: ["5,2", "5,6"],
            paths: [
              ["5,2", "3,0"],
              ["5,6", "3,4"],
            ],
            crosses: ["5,4"],
          },
          alt: "Zwei schwarze Steine haben jeweils einen Elfenbeinstein schräg vor sich mit einem leeren Feld dahinter, beide können also springen. Ein dritter schwarzer Stein dahinter hat einen normalen Zug, der mit einem Kreuz markiert ist, weil er nicht erlaubt ist.",
          caption:
            "Schwarz kann mit jedem der umrandeten Steine schlagen und wählt selbst. Ein normaler Zug wie der durchgekreuzte ist nicht erlaubt, solange ein Sprung möglich ist.",
        },
        {
          type: "h3",
          text: "Was ist Pusten?",
        },
        {
          type: "p",
          text: "In älteren und lockeren Partien durfte dein Gegner dich „pusten“, wenn du einen Sprung übersehen hast: Er nahm den Stein vom Brett, der hätte springen müssen. Das Pusten gehört nicht mehr zu den offiziellen Regeln. Heute wird ein übersehener Schlag einfach zurückgenommen und stattdessen ausgeführt. Auf GameLake lässt dich das Spiel keinen normalen Zug machen, wenn ein Schlag möglich ist, du kannst also keinen aus Versehen übersehen.",
        },
      ],
    },
    {
      heading: "Darf man bei Dame rückwärts ziehen?",
      blocks: [
        {
          type: "p",
          text: "**Nicht mit einem normalen Stein.** Bei der amerikanischen Dame zieht und schlägt ein Stein **nur schräg vorwärts**, in Richtung der gegnerischen Seite. Er darf nicht zurückziehen und auch keinen gegnerischen Stein überspringen, der hinter ihm steht, selbst wenn das Feld dahinter frei ist.",
        },
        {
          type: "p",
          text: "**Eine Dame darf es.** Sobald ein Stein gekrönt ist, zieht und schlägt er schräg in alle vier Richtungen, jeweils ein Feld weit. Deshalb ist die erste Dame oft der Wendepunkt einer Partie.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "....g...",
                  "...w....",
                  "........",
                  "........",
                  "........",
                ],
                highlight: ["3,4"],
                dots: ["2,3", "2,5"],
                crosses: ["5,2"],
              },
              alt: "Ein schwarzer Stein mit einem Elfenbeinstein schräg hinter sich. Der Stein kann auf die zwei Felder vor ihm ziehen, aber das Feld für den Rückwärtssprung ist durchgekreuzt.",
              caption:
                "Ein Stein darf nicht rückwärts schlagen: Nur die zwei Züge nach vorn sind erlaubt.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "....G...",
                  "...w....",
                  "........",
                  "........",
                  "........",
                ],
                paths: [["3,4", "5,2"]],
                captures: ["4,3"],
              },
              alt: "Dieselbe Stellung mit einer schwarzen Dame statt eines Steins. Die Dame springt rückwärts über den Elfenbeinstein und schlägt ihn.",
              caption:
                "Eine Dame darf es: gleiche Stellung, aber jetzt ist der Sprung rückwärts ein Schlag (und Pflicht).",
            },
          ],
        },
      ],
    },
    {
      heading: "Damen und Krönung im Detail",
      blocks: [
        {
          type: "ul",
          items: [
            "**Wann:** Ein Stein wird zur Dame gekrönt, sobald er auf der letzten Reihe landet, egal ob mit einem normalen Zug oder einem Sprung.",
            "**Die Krönung beendet den Zug.** Erreicht ein Stein die letzte Reihe mitten in einem Mehrfachsprung, hält er dort an, auch wenn er als Dame weiterspringen könnte. Springen darf er im nächsten Zug.",
            "**Wie weit Damen ziehen:** ein Feld schräg pro Schritt, vorwärts oder rückwärts. Bei der amerikanischen Dame fliegen Damen nicht über das Brett.",
            "**Wie viele Damen:** Es gibt keine Grenze. Bei einem echten Brett krönst du einen Stein, indem du einen geschlagenen Stein derselben Farbe obendrauf legst.",
          ],
        },
      ],
    },
    {
      heading: "Beliebte Hausregeln",
      blocks: [
        {
          type: "p",
          text: "Viele lernen Dame zu Hause mit Regeln, die sich über die Jahre verändert haben. Für eine freundschaftliche Partie ist keine davon falsch, aber sie sind nicht die Standardregeln, und sie verändern die Strategie stark.",
        },
        {
          type: "table",
          head: ["Regel", "Amerikanische Standard-Dame", "Beliebte Hausregel"],
          rows: [
            [
              "Schlagen",
              "Pflicht",
              "Freiwillig, oder „Pusten“ eines Steins, der einen Sprung übersehen hat",
            ],
            ["Steine schlagen rückwärts", "Nicht erlaubt", "Manchmal erlaubt"],
            [
              "Züge der Dame",
              "Immer ein Feld",
              "Beliebig weit entlang einer Diagonale",
            ],
            [
              "Letzte Reihe mitten im Sprung",
              "Zug endet",
              "Die neue Dame springt weiter",
            ],
            ["Wer fängt an", "Die dunkleren Steine", "Wie ihr euch einigt"],
          ],
          caption:
            "Die Standardregeln im Vergleich zu Regeln, nach denen viele Familien zu Hause spielen.",
        },
        {
          type: "p",
          text: "GameLake folgt den amerikanischen Standardregeln, dieselben Gewohnheiten helfen dir also gegen Hops und in jeder Partie nach Turnierregeln.",
        },
      ],
    },
    {
      heading: "Internationale Dame und andere Varianten",
      blocks: [
        {
          type: "p",
          text: "Die klassische 8×8-Dame gehört zu einer großen Familie von Damespielen, und genau bei einigen der Regeln oben unterscheiden sich die Varianten. Wenn du woanders gespielt hast und dir die Regeln anders vorkamen, liegt es wahrscheinlich daran.",
        },
        {
          type: "table",
          head: [
            "Variante",
            "Brett und Steine",
            "Steine schlagen rückwärts?",
            "Damen",
          ],
          rows: [
            [
              "Amerikanische / englische Dame",
              "8×8, je 12",
              "Nein",
              "Immer ein Feld",
            ],
            [
              "Internationale Dame",
              "10×10, je 20",
              "Ja",
              "Beliebig weit („fliegend“)",
            ],
            ["Russische Dame", "8×8, je 12", "Ja", "Beliebig weit"],
            ["Brasilianische Dame", "8×8, je 12", "Ja", "Beliebig weit"],
          ],
          caption:
            "Wie sich die wichtigsten Varianten bei den Regeln unterscheiden, nach denen am häufigsten gefragt wird.",
        },
        {
          type: "p",
          text: "Bei der internationalen Dame gibt es außerdem eine **Mehrheitsregel**: Hast du die Wahl zwischen mehreren Schlägen, musst du die Folge nehmen, die die meisten Steine schlägt, und Weiß fängt an. Bei der russischen Dame wird ein Stein, der mitten im Schlagen die letzte Reihe erreicht, sofort zur Dame und springt als Dame weiter. Die in Deutschland verbreitete Dame ähnelt in den wichtigsten Punkten der russischen: Steine schlagen auch rückwärts, und Damen ziehen beliebig weit.",
        },
      ],
    },
  ],
  faq: [
    [
      "Darf man bei Dame doppelt springen?",
      "Ja. Kann ein Stein nach einem Schlag nochmal springen, muss er im selben Zug weiterspringen. Doppel-, Dreifach- und längere Sprünge sind alle erlaubt.",
    ],
    [
      "Darf man bei Dame rückwärts ziehen?",
      "Nur mit einer Dame. Normale Steine ziehen und schlagen nur schräg vorwärts. Sobald ein Stein gekrönt ist, darf er auch rückwärts ziehen und schlagen.",
    ],
    [
      "Herrscht bei Dame Schlagpflicht?",
      "Ja, nach den Standardregeln. Wenn du schlagen kannst, musst du, aber gibt es mehrere Möglichkeiten, darfst du wählen, welchen Schlag du machst.",
    ],
    [
      "Darf man bei Dame dreifach springen?",
      "Ja. Ein Stein springt weiter, solange es gegnerische Steine mit freien Feldern dahinter gibt, also sind Dreifachsprünge und längere erlaubt.",
    ],
    [
      "Darf eine Dame rückwärts schlagen?",
      "Ja. Eine Dame kann in alle vier schrägen Richtungen springen und in einem Mehrfachsprung Vorwärts- und Rückwärtssprünge mischen.",
    ],
    [
      "Endet der Zug, wenn ein Stein zur Dame wird?",
      "Ja. Bei der amerikanischen Dame wird ein Stein, der die letzte Reihe erreicht, gekrönt und hält an, selbst mitten in einer Sprungfolge.",
    ],
  ],
  related: [
    "how-to-play-checkers",
    "how-to-win-checkers",
    "castling-en-passant-stalemate",
  ],
};

export default article;
