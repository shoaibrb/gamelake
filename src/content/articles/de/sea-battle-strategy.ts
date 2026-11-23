import type { TranslatedArticle } from "../types";

const EMPTY = Array.from({ length: 10 }, () => "..........");

/** Every square where row + column is even: the checkerboard every boat must touch. */
const CHECKER = Array.from({ length: 10 }, (_, r) =>
  Array.from({ length: 10 }, (_, c) => ((r + c) % 2 === 0 ? "+" : ".")).join(
    "",
  ),
);

/** Every third diagonal: enough once the smallest boat left is 3 long. */
const EVERY_THIRD = Array.from({ length: 10 }, (_, r) =>
  Array.from({ length: 10 }, (_, c) => ((r + c) % 3 === 0 ? "+" : ".")).join(
    "",
  ),
);

/** Rows with some squares replaced: [row, col, char]. */
function mark(marks: [number, number, string][]) {
  const rows = EMPTY.map((r) => r.split(""));
  for (const [r, c, ch] of marks) rows[r][c] = ch;
  return rows.map((r) => r.join(""));
}

const article: TranslatedArticle = {
  source: "sea-battle-strategy",
  slug: "schiffe-versenken-strategie",
  game: "battleship",
  title: "Schiffe versenken Strategie: Wohin schießen, wo verstecken?",
  seoTitle: "Schiffe versenken Strategie und Tipps | GameLake",
  description:
    "Öfter Schiffe versenken gewinnen: im Schachbrettmuster suchen, auf die Mitte zielen, Boote schnell versenken. Und wo du deine Flotte versteckst.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Um bei Schiffe versenken zu gewinnen, **suchst du im Schachbrettmuster**: Jedes Boot ist mindestens zwei Felder lang, also reicht es, auf jedes zweite Feld zu schießen, um alle zu finden. Fang nahe der **Mitte** an, wo sich die meisten möglichen Bootspositionen überschneiden. Schieß nach einem Treffer auf die vier Felder drumherum und **folg dann der Linie**. Auf GameLake berühren sich Boote nie, lass also die Felder rund um ein versenktes Boot aus.",
  sections: [
    {
      heading: "Die Regeln, die die Strategie bestimmen",
      blocks: [
        {
          type: "p",
          text: "Schiffe versenken ist das klassische Ratespiel zur See. Auf GameLake versteckt ihr, du und Hops, je fünf Boote auf einer 10×10-Seekarte, Reihen A bis J und Spalten 1 bis 10:",
        },
        {
          type: "table",
          head: ["Boot", "Länge"],
          rows: [
            ["Fähre", "5"],
            ["Schlepper", "4"],
            ["Segelboot", "3"],
            ["Ruderboot", "3"],
            ["Kanu", "2"],
          ],
          caption: "17 Bootsfelder von 100.",
        },
        {
          type: "p",
          text: "Zwei Regeln zählen für die Strategie am meisten. **Boote berühren sich nie**, auch nicht Ecke an Ecke, um jedes liegt also ein Ring aus freiem Wasser. Und **ein Treffer oder ein Versenken bringt einen weiteren Schuss**, wer ein Boot schnell versenkt, bleibt also am Zug.",
        },
      ],
    },
    {
      heading: "Suchen: im Schachbrettmuster schießen",
      blocks: [
        {
          type: "p",
          text: "Stell dir die Seekarte als Schachbrett vor. Ein Boot aus zwei oder mehr Feldern, waagerecht oder senkrecht, liegt immer auf mindestens einem dunklen **und** einem hellen Feld. Schießt du also nur auf die dunklen Felder, triffst du garantiert jedes Boot mindestens einmal, mit höchstens **50 statt 100 Schüssen**.",
        },
        {
          type: "diagram",
          diagram: { kind: "seagrid", rows: CHECKER },
          alt: "Ein 10×10-Feld, auf dem jedes zweite Feld im Schachbrettmuster türkis eingefärbt ist, insgesamt 50 Felder.",
          caption:
            "Die 50 türkisen Felder: Jedes Boot auf der Karte muss mindestens eines davon berühren.",
        },
        {
          type: "p",
          text: "Ist das Kanu versenkt, ist das kleinste übrige Boot drei Felder lang, und du kannst noch weiter auseinander schießen: Jede **dritte** Diagonale reicht, das sind nur 34 Felder.",
        },
        {
          type: "diagram",
          diagram: { kind: "seagrid", rows: EVERY_THIRD },
          alt: "Ein 10×10-Feld mit diagonalen Linien aus türkisen Feldern, jede dritte Diagonale, insgesamt 34 Felder.",
          caption:
            "Sind nur noch Boote ab 3 Feldern übrig, reichen diese 34 Felder, um alle zu finden.",
        },
      ],
    },
    {
      heading: "Ziel zuerst auf die Mitte",
      blocks: [
        {
          type: "p",
          text: "Nicht jedes Feld hat dieselbe Chance, ein Boot zu verstecken. Zähl, auf wie viele Arten jedes Boot über einem Feld liegen kann, und die Mitte gewinnt klar: Ein Eckfeld können die fünf Boote nur auf 10 Arten abdecken, ein Feld in der Mitte auf 34. Die Ränder sind einfach deshalb unwahrscheinlicher, weil Boote dort weniger Möglichkeiten haben hineinzupassen.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "seagrid",
            rows: EMPTY,
            heat: true,
            numbers: true,
          },
          alt: "Eine Wärmekarte der leeren 10×10-Seekarte. Jedes Feld zeigt, auf wie viele Arten die fünf Boote es abdecken könnten: 10 in den Ecken, bis 34 in den vier Feldern in der Mitte.",
          caption:
            "Auf einer leeren Seekarte: auf wie viele Arten die fünf Boote über jedem Feld liegen könnten. Dunkleres Orange heißt wahrscheinlicher.",
        },
        {
          type: "p",
          text: "Fang dein Schachbrettmuster also in der Mitte an und arbeite dich nach außen. Häufen sich die Fehlschüsse, zähl im Kopf neu: Ein Feld, das von Fehlschüssen eingeschlossen ist, kann die Fähre nicht mehr aufnehmen, offene Wasserflächen werden also zu den besten Zielen. Genau so spielt Hops auf **Schwer**.",
        },
      ],
    },
    {
      heading: "Zielen: nach einem Treffer",
      blocks: [
        {
          type: "p",
          text: "Ein Treffer sagt dir, dass dort ein Boot liegt, aber nicht, in welche Richtung. Schieß auf die **vier Nachbarn** (oben, unten, links, rechts), nie diagonal: Boote knicken nicht ab. Zeigt ein zweiter Treffer die Richtung, mach entlang dieser Linie weiter, bis du Wasser triffst, und probier dann das andere Ende.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "seagrid",
                rows: mark([
                  [4, 4, "x"],
                  [3, 4, "*"],
                  [5, 4, "*"],
                  [4, 3, "*"],
                  [4, 5, "*"],
                ]),
              },
              alt: "Ein Treffer auf E5, mit hellgrünen Zielringen auf den vier Feldern daneben: D5, F5, E4 und E6.",
              caption: "Ein Treffer auf E5: Probier die vier Felder drumherum.",
            },
            {
              diagram: {
                kind: "seagrid",
                rows: mark([
                  [4, 4, "x"],
                  [4, 5, "x"],
                  [3, 4, "o"],
                  [4, 3, "*"],
                  [4, 6, "*"],
                ]),
              },
              alt: "Treffer auf E5 und E6 und Wasser auf D5. Hellgrüne Zielringe markieren E4 und E7, die beiden Enden der Linie.",
              caption:
                "Ein zweiter Treffer auf E6: Das Boot liegt waagerecht, schieß also auf die Enden, E4 und E7.",
            },
          ],
        },
        {
          type: "tip",
          text: "Weil ein Treffer dir einen weiteren Schuss bringt, kann eine gut gespielte Zielphase ein ganzes Boot in einem Zug versenken.",
        },
      ],
    },
    {
      heading: "Nutz die Abstandsregel",
      blocks: [
        {
          type: "p",
          text: "Ist ein Boot versenkt, muss jedes Feld, das es berührt, auch an den Ecken, leeres Wasser sein. Streich diese Felder und verschwende keinen einzigen Schuss darauf. Rund um eine versenkte Fähre im offenen Wasser sind das bis zu 16 Felder, auf die du nie schießen musst.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "seagrid",
            rows: mark([
              [2, 3, "x"],
              [2, 4, "x"],
              [2, 5, "x"],
              [1, 2, "-"],
              [1, 3, "-"],
              [1, 4, "-"],
              [1, 5, "-"],
              [1, 6, "-"],
              [2, 2, "-"],
              [2, 6, "-"],
              [3, 2, "-"],
              [3, 3, "-"],
              [3, 4, "-"],
              [3, 5, "-"],
              [3, 6, "-"],
            ]),
            boats: [{ r: 2, c: 3, len: 3 }],
          },
          alt: "Ein versenktes Boot aus drei Feldern auf C4 bis C6 mit Treffern auf jedem Feld. Die zwölf Felder drumherum, von B3 bis D7, sind als leeres Wasser durchgestrichen.",
          caption:
            "Ein versenktes Segelboot auf C4–C6: Auf den 12 durchgestrichenen Feldern drumherum kann kein Boot liegen.",
        },
        {
          type: "p",
          text: "Dieselbe Regel hilft auch beim Suchen. Ein Feld, das zwischen dem Ring eines versenkten Boots und dem Rand eingeklemmt ist, ist vielleicht zu klein für jedes Boot, das noch schwimmt, dann kannst du es ebenfalls auslassen.",
        },
      ],
    },
    {
      heading: "Wo du deine Schiffe versteckst",
      blocks: [
        {
          type: "p",
          text: "Auf GameLake ziehst du keine Boote herum: Du tippst auf **Boote mischen**, bis dir die Aufstellung gefällt, und jede Aufstellung hält sich an die Abstandsregel. Die Frage ist also, welche Mischung du behältst.",
        },
        {
          type: "ul",
          items: [
            "**Gegen Hops auf Schwer: bevorzuge die Ränder.** Schwer zielt dorthin, wo Boote am wahrscheinlichsten passen, und das ist die Mitte. In 3.000 Testpartien, die wir mit dem Code des Spiels laufen ließen, hielten Flotten mit mindestens der Hälfte ihrer Felder am Rand gegen Schwer etwa vier Schüsse länger durch als Flotten mit weniger als einem Fünftel dort.",
            "**Auf Leicht und Mittel ist es fast egal.** Leicht schießt zufällig und Mittel sucht im Schachbrettmuster, keine Aufstellung ist also viel sicherer als eine andere. In unseren Testpartien lag der Unterschied bei etwa einem Schuss.",
            "**Gegen Menschen: meide Muster.** Alle fünf Boote in einer Reihe oder jedes Mal dieselbe Aufstellung fallen auf. Misch Ränder und offenes Wasser, waagerecht und senkrecht.",
            "**Versteck das Kanu gut.** Mit zwei Feldern ist es das am schwersten zu findende Boot: Gegen Schwer war es in mehr als der Hälfte unserer Testpartien das letzte Boot, das noch schwamm, und ein Boot, das noch schwimmt, heißt, dass das Spiel noch nicht verloren ist.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seagrid",
            rows: EMPTY,
            boats: [
              { r: 9, c: 2, len: 5 },
              { r: 1, c: 9, len: 4, vertical: true },
              { r: 0, c: 1, len: 3 },
              { r: 4, c: 0, len: 3, vertical: true },
              { r: 5, c: 5, len: 2, vertical: true },
            ],
          },
          alt: "Eine Flotte, die größtenteils an den Rändern liegt: die Fähre auf J3 bis J7, der Schlepper senkrecht von B10 bis E10, ein Dreierboot auf A2 bis A4, ein weiteres senkrecht von E1 bis G1 und das Kanu im offenen Wasser auf F6 und G6.",
          caption:
            "Eine Aufstellung, die gegen Schwer passt: vier Boote an den Rändern, keins berührt ein anderes, und das Kanu im offenen Wasser, damit das Muster nicht zu offensichtlich ist.",
        },
      ],
    },
    {
      heading: "So spielt Hops",
      blocks: [
        {
          type: "table",
          head: ["Stufe", "Wie Hops sucht", "Nach einem Treffer"],
          rows: [
            ["Leicht", "Zufällige Felder", "Versenkt das Boot"],
            [
              "Mittel",
              "Zufällige Felder im Schachbrettmuster, ohne das Wasser rund um versenkte Boote",
              "Versenkt das Boot",
            ],
            [
              "Schwer",
              "Das Feld, über das die meisten Bootspositionen passen, nach jedem Schuss neu gezählt",
              "Versenkt das Boot",
            ],
          ],
        },
        {
          type: "p",
          text: "Um Schwer zu schlagen, musst du mindestens so gut suchen wie er, also Schachbrettmuster, Mitte zuerst und Abstandsregel zusammen. Wenn dir Logik- und Wahrscheinlichkeitsspiele Spaß machen, nutzen die [Minesweeper Tricks](/de/ratgeber/minesweeper-tricks/) dieselbe Art zu denken, und [Dame gewinnen](/de/ratgeber/dame-strategie/) und [Vier in einer Reihe gewinnen](/de/ratgeber/vier-in-einer-reihe-strategie/) sind gute nächste Herausforderungen gegen Hops.",
        },
      ],
    },
  ],
  faq: [
    [
      "Was ist die beste Strategie bei Schiffe versenken?",
      "Such im Schachbrettmuster, von der Mitte aus, schieß nach einem Treffer auf die vier Nachbarn und folg der Linie, und lass jedes Feld aus, das ein versenktes Boot berührt.",
    ],
    [
      "Wo stellt man seine Schiffe am besten auf?",
      "Kein Feld ist immer sicher, aber gegen einen Gegner, der mit Wahrscheinlichkeiten rechnet, wie Hops auf Schwer, halten Boote am Rand etwas länger, weil die Mitte zuerst abgesucht wird. Gegen Menschen meide vorhersehbare Muster.",
    ],
    [
      "Was ist der beste erste Schuss?",
      "Eines der vier Felder in der Mitte (E5, E6, F5 oder F6). Sie können von mehr Bootspositionen abgedeckt werden als jedes andere Feld.",
    ],
    [
      "Dürfen sich Schiffe bei Schiffe versenken berühren?",
      "Auf GameLake nicht: Boote berühren sich nie, auch nicht an den Ecken. Manche Tischregeln erlauben es, einigt euch also vorher, wenn ihr mit Freunden spielt.",
    ],
    [
      "Darf man nach einem Treffer nochmal schießen?",
      "Auf GameLake ja: Ein Treffer oder ein Versenken lässt dich nochmal schießen. Nach Wasser ist der andere dran.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "how-to-win-connect-4",
    "how-to-win-checkers",
  ],
};

export default article;
