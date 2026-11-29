import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-checkers",
  slug: "dame-spielregeln",
  game: "checkers",
  title: "Dame Spielregeln: Aufbau, Züge und Damen",
  seoTitle: "Dame Spielregeln: Aufbau, Züge, Schlagen | GameLake",
  description:
    "Dame in 5 Minuten lernen: das Brett mit je 12 Steinen aufbauen, wie Steine ziehen und springen, wie Damen funktionieren und wie man gewinnt. Mit Bildern.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Dame wird zu zweit auf einem 8×8-Brett mit **je 12 Steinen** gespielt, die auf den dunklen Feldern der drei Reihen vor jedem Spieler stehen. Steine ziehen **ein Feld schräg nach vorn**, und du schlägst, indem du **über** einen gegnerischen Stein auf das leere Feld dahinter **springst**. Wenn du schlagen kannst, musst du. Erreichst du die andere Seite, wird dein Stein zur **Dame**, die auch rückwärts ziehen darf. Du gewinnst, wenn dein Gegner keine Steine mehr hat oder nicht mehr ziehen kann.",
  sections: [
    {
      heading: "Was du brauchst",
      blocks: [
        {
          type: "p",
          text: "Dame (auf Englisch checkers oder draughts) nutzt dasselbe Brett wie Schach: 64 Felder in 8 Reihen zu je 8, abwechselnd dunkel und hell. Gespielt wird nur auf den **32 dunklen Feldern**. Jeder Spieler hat 12 flache, runde Steine in seiner Farbe, zusammen also **24 Steine**. Klassische Sets sind oft schwarz und weiß oder rot und schwarz; auf GameLake spielst du die schwarzen Steine und Hops, die Schildkröte, die elfenbeinfarbenen, und die Steine stehen auf den dunklen pflaumenfarbenen Feldern.",
        },
        {
          type: "p",
          text: "Ein normaler Stein heißt einfach **Stein** (manchmal auch „Mann“). Ein Stein, der die gegenüberliegende Seite erreicht, wird zur **Dame**.",
        },
      ],
    },
    {
      heading: "So baust du das Damebrett auf",
      blocks: [
        {
          type: "ol",
          items: [
            "**Dreh das Brett richtig herum.** Jeder Spieler muss **unten links ein dunkles Feld** haben (und unten rechts ein helles).",
            "**Stell deine 12 Steine** auf die dunklen Felder der drei Reihen, die dir am nächsten sind: 4 Steine pro Reihe.",
            "**Dein Gegner macht dasselbe** auf seiner Seite.",
            "**Lass die zwei mittleren Reihen frei.** Dort finden die ersten Züge statt.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              ".w.w.w.w",
              "w.w.w.w.",
              ".w.w.w.w",
              "........",
              "........",
              "g.g.g.g.",
              ".g.g.g.g",
              "g.g.g.g.",
            ],
            sides: true,
          },
          alt: "Ein Damebrett zu Beginn einer Partie. Zwölf Elfenbeinsteine stehen auf den dunklen Feldern der oberen drei Reihen und zwölf schwarze Steine auf den dunklen Feldern der unteren drei Reihen. Die zwei mittleren Reihen sind leer, und das Eckfeld unten links ist dunkel.",
          caption:
            "Die Startaufstellung: je 12 Steine auf den dunklen Feldern, zwei leere Reihen in der Mitte und ein dunkles Feld in der linken unteren Ecke jedes Spielers.",
        },
        {
          type: "tip",
          text: "Schnelle Kontrolle: Ist das Eckfeld rechts von dir dunkel, liegt das Brett falsch herum. Merke dir: Rechts unten ist das Feld hell.",
        },
        {
          type: "h3",
          text: "Wer fängt an?",
        },
        {
          type: "p",
          text: "Nach den offiziellen amerikanischen Regeln **zieht der Spieler mit den dunkleren Steinen zuerst**. In lockeren Runden wählen viele Familien einfach eine Farbe oder werfen eine Münze und ziehen dann abwechselnd. Auf GameLake fängt immer Schwarz an, und gegen einen Freund kannst du so oft Revanche spielen, wie du willst.",
        },
      ],
    },
    {
      heading: "Wie die Steine ziehen",
      blocks: [
        {
          type: "p",
          text: "Die Spieler ziehen abwechselnd mit einem Stein. Ein Stein zieht **ein Feld schräg nach vorn** auf ein leeres dunkles Feld. Er darf nicht gerade nach vorn, zur Seite oder (bevor er Dame ist) rückwärts ziehen, und er darf nicht auf einem anderen Stein landen.",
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
                  "...w....",
                  "........",
                  "........",
                  "..g.....",
                  "........",
                  "........",
                ],
                highlight: ["5,2"],
                dots: ["4,1", "4,3"],
              },
              alt: "Ein schwarzer Stein mit zwei grünen Punkten auf den beiden dunklen Feldern schräg vor ihm.",
              caption:
                "Ein Stein hat höchstens zwei Züge: ein Feld schräg nach vorn, links oder rechts.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "........",
                  "...w....",
                  "..g.....",
                  "........",
                  "........",
                ],
                paths: [["5,2", "3,4"]],
                captures: ["4,3"],
              },
              alt: "Ein schwarzer Stein springt schräg über einen Elfenbeinstein direkt vor ihm und landet auf dem leeren Feld dahinter. Der Elfenbeinstein ist orange umkreist.",
              caption:
                "Schlagen: Spring über den gegnerischen Stein auf das leere Feld direkt dahinter. Der übersprungene Stein wird entfernt.",
            },
          ],
        },
      ],
    },
    {
      heading: "So wird geschlagen (springen)",
      blocks: [
        {
          type: "p",
          text: "Steht ein gegnerischer Stein schräg neben deinem und ist das Feld **direkt dahinter** frei, kannst du über ihn springen und ihn vom Brett nehmen. Drei Regeln machen Dame zu dem, was es ist:",
        },
        {
          type: "ul",
          items: [
            "**Es herrscht Schlagpflicht.** Wenn du schlagen kannst, musst du, selbst wenn es eine Falle ist. Hast du mehrere Möglichkeiten, darfst du wählen.",
            "**Spring weiter, solange es geht.** Kann der Stein, der gerade gesprungen ist, von seinem neuen Feld aus noch einmal springen, muss er weitermachen. Das ist ein Doppelsprung (oder ein Dreifachsprung oder mehr).",
            "**Steine springen nur vorwärts.** Nur Damen dürfen rückwärts schlagen.",
          ],
        },
        {
          type: "p",
          text: "Diese Regeln sorgen bei Anfängern für die meisten Überraschungen, deshalb erklären wir jede einzeln mit Bildern in [Dame Regeln: Schlagpflicht, Damen und Rückwärtsziehen](/de/ratgeber/dame-regeln-schlagpflicht/).",
        },
      ],
    },
    {
      heading: "Damen",
      blocks: [
        {
          type: "p",
          text: "Erreicht einer deiner Steine die gegenüberliegende Grundreihe, wird er **zur Dame gekrönt**: Bei einem echten Brett legt dein Gegner einen deiner geschlagenen Steine obendrauf, auf GameLake bekommt er eine kleine goldene Krone. Mit der Krönung endet der Zug, auch wenn der Stein mitten in einer Sprungfolge ankommt.",
        },
        {
          type: "p",
          text: "Eine Dame zieht und schlägt **schräg vorwärts oder rückwärts**, aber weiterhin immer nur ein Feld weit (bei dieser klassischen 8×8-Dame gleitet sie nicht wie ein Läufer im Schach über das Brett, wie es die in Deutschland verbreitete „fliegende Dame“ tut). Diese Freiheit macht eine Dame viel wertvoller als einen Stein.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "..g.....",
                  "........",
                  "........",
                  "........",
                  "........",
                  "........",
                  "........",
                ],
                paths: [["1,2", "0,1"]],
              },
              alt: "Ein schwarzer Stein eine Reihe vor der gegenüberliegenden Seite zieht schräg in die oberste Reihe.",
              caption: "Erreich die letzte Reihe, und dein Stein wird zur Dame.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "........",
                  "...G....",
                  "........",
                  "........",
                  "........",
                ],
                dots: ["3,2", "3,4", "5,2", "5,4"],
              },
              alt: "Eine schwarze Dame in der Mitte des Bretts mit grünen Punkten auf allen vier schrägen Nachbarfeldern.",
              caption:
                "Eine Dame zieht ein Feld in jede der vier schrägen Richtungen.",
            },
          ],
        },
      ],
    },
    {
      heading: "Wie man gewinnt (und wann es Remis ist)",
      blocks: [
        {
          type: "p",
          text: "Du gewinnst, wenn dein Gegner **keinen Zug mehr machen kann**, wenn er dran ist. Das passiert entweder, weil du alle seine Steine geschlagen hast, oder weil jeder Stein, den er noch hat, blockiert ist.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              "........",
              "......w.",
              ".....g.g",
              "....g...",
              "........",
              "........",
              ".g......",
              "........",
            ],
            highlight: ["1,6"],
          },
          alt: "Elfenbein hat oben rechts nur noch einen Stein. Beide Felder vor ihm sind mit schwarzen Steinen besetzt, und auch das Feld, auf das er springen müsste, ist belegt, er kann also nicht ziehen.",
          caption:
            "Elfenbein ist am Zug, aber sein letzter Stein ist blockiert: Beide Felder davor sind besetzt, und springen kann er auch nicht. Schwarz gewinnt.",
        },
        {
          type: "p",
          text: "Eine Partie kann auch **Remis** (unentschieden) enden: wenn beide Spieler sich einigen oder wenn keine Seite mehr vorankommt. Turnierregeln begrenzen, wie lange eine Partie ohne Schlagen weitergehen darf. Auf GameLake endet die Partie mit Remis, wenn 40 Züge pro Seite ohne Schlagen und ohne Zug eines Steins vergehen oder wenn dieselbe Stellung dreimal vorkommt.",
        },
      ],
    },
    {
      heading: "Dame für Anfänger und Kinder: die Regeln in sechs Zeilen",
      blocks: [
        {
          type: "ol",
          items: [
            "Je 12 Steine auf den dunklen Feldern deiner ersten drei Reihen.",
            "Zieh ein Feld schräg nach vorn auf ein leeres Feld.",
            "Spring über einen gegnerischen Stein, um ihn zu schlagen, und spring weiter, wenn es geht.",
            "Wenn du schlagen kannst, musst du.",
            "Erreich die andere Seite, um eine Dame zu bekommen, die auch rückwärts ziehen darf.",
            "Schlag alle Steine deines Gegners oder lass ihn festsitzen, um zu gewinnen.",
          ],
        },
        {
          type: "p",
          text: "Am schnellsten lernst du es, wenn du ein paar Partien spielst. Auf GameLake macht Hops auf **Leicht** absichtlich Fehler, das Spiel zeigt dir jeden erlaubten Zug, sobald du einen Stein anfasst, Steine, die schlagen müssen, bekommen einen gestrichelten orangen Ring, und **Zeig's mir** markiert einen guten Zug und erklärt in einfachen Worten, warum. Wenn du anfangen willst zu gewinnen, lies [Dame gewinnen: Strategie und Tipps](/de/ratgeber/dame-strategie/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie viele Steine hat ein Damespiel?",
      "Insgesamt 24: 12 für jeden Spieler. Sie stehen zu Beginn auf den dunklen Feldern der drei Reihen, die jedem Spieler am nächsten sind.",
    ],
    [
      "Wie baut man ein Damebrett auf?",
      "Dreh das Brett so, dass jeder Spieler unten links ein dunkles Feld hat. Stell deine 12 Steine auf die dunklen Felder deiner ersten drei Reihen und lass die zwei mittleren Reihen frei.",
    ],
    [
      "Welche Farbe fängt bei Dame an?",
      "Nach den offiziellen Regeln ziehen die dunkleren Steine (meist Schwarz) zuerst. In lockeren Runden einigt man sich oft einfach oder wirft eine Münze. Auf GameLake fängt Schwarz an.",
    ],
    [
      "Dürfen Steine bei Dame rückwärts ziehen?",
      "Nur Damen. Ein normaler Stein darf nur schräg vorwärts ziehen und springen. Sobald er zur Dame gekrönt ist, darf er in beide Richtungen.",
    ],
    [
      "Was passiert, wenn ein Stein die andere Seite erreicht?",
      "Er wird zur Dame gekrönt und sein Zug endet dort. Eine Dame zieht und springt schräg vorwärts und rückwärts.",
    ],
    [
      "Ist Dame dasselbe wie Checkers oder Draughts?",
      "Ja. Checkers ist der amerikanische und Draughts der britische Name für dasselbe 8×8-Spiel, das auch englische Dame heißt. Die in Deutschland oft gespielte Variante mit fliegender Dame ist ein naher Verwandter.",
    ],
  ],
  related: [
    "checkers-rules-jumps-kings",
    "how-to-win-checkers",
    "how-to-play-ludo",
    "how-to-play-dominoes",
  ],
};

export default article;
