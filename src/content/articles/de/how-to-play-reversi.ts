import type { TranslatedArticle } from "../types";

const before = [
  "........",
  "........",
  "..GGG...",
  "...PP...",
  "..PPPG..",
  "...GP...",
  "....P...",
  "........",
];

const after = [
  "........",
  "........",
  "..GGG...",
  "...GP...",
  "..PPGG..",
  "...GGG..",
  "....P...",
  "........",
];

const pass = [
  "..PPP...",
  ".G.P....",
  "..GG....",
  "...GG...",
  "...GG...",
  "....G...",
  "........",
  "........",
];

const article: TranslatedArticle = {
  source: "how-to-play-reversi",
  slug: "reversi-spielregeln",
  game: "reversi",
  title: "Reversi Spielregeln: Anleitung für Anfänger",
  seoTitle: "Reversi Spielregeln: Anleitung für Anfänger | GameLake",
  description:
    "Die Reversi Regeln einfach erklärt: die vier Startsteine, einschließen und umdrehen, passen, wie das Spiel endet und wer gewinnt. Mit klaren Bildern.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Reversi wird auf einem 8×8-Brett gespielt, das mit **vier Steinen in der Mitte** beginnt, zwei von jeder Farbe. Die Spieler setzen abwechselnd einen Stein so, dass er **eine gerade Reihe** gegnerischer Steine zwischen dem neuen und einem eigenen Stein **einschließt**; jeder eingeschlossene Stein dreht sich auf ihre Farbe. Kannst du nichts einschließen, passt du. Kann keiner mehr ziehen, gewinnt, wer **mehr Steine** hat.",
  sections: [
    {
      heading: "Das Brett und der Start",
      blocks: [
        {
          type: "p",
          text: "Du brauchst ein 8×8-Brett (64 Felder) und 64 Steine, die auf jeder Seite eine andere Farbe haben. Die Spalten heißen a bis h und die Reihen 1 bis 8, jedes Feld hat also einen Namen wie d3.",
        },
        {
          type: "p",
          text: "Das Spiel beginnt mit vier Steinen auf den vier mittleren Feldern, diagonal angeordnet: Die zwei Steine jedes Spielers berühren sich nur an einer Ecke. Die dunklere Farbe fängt an. Bei [Reversi auf GameLake](/de/spiele/reversi/) spielst du die grünen Seerosenblätter und fängst an, und Hops, die Schildkröte, spielt die rosa Lotusblüten.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "reversi",
            rows: [
              "........",
              "........",
              "........",
              "...PG...",
              "...GP...",
              "........",
              "........",
              "........",
            ],
            dots: ["d3", "c4", "f5", "e6"],
          },
          alt: "Die Startstellung bei Reversi: rosa Steine auf d4 und e5, grüne Steine auf e4 und d5. Punkte markieren die vier erlaubten ersten Züge von Grün: d3, c4, f5 und e6.",
          caption:
            "Die Startstellung. Die vier möglichen ersten Züge von Grün sind mit Punkten markiert, und jeder dreht einen rosa Stein um.",
        },
      ],
    },
    {
      heading: "So funktioniert ein Zug",
      blocks: [
        {
          type: "p",
          text: "Wenn du dran bist, setzt du einen Stein auf ein leeres Feld. Der Zug ist nur erlaubt, wenn er mindestens einen gegnerischen Stein **einschließt**:",
        },
        {
          type: "ul",
          items: [
            "Schau vom neuen Stein aus in die acht Richtungen: links, rechts, oben, unten und die vier Diagonalen.",
            "Eine Reihe ist eingeschlossen, wenn ein oder mehrere gegnerische Steine lückenlos zwischen deinem neuen Stein und einem anderen deiner Steine liegen.",
            "Keine Lücken: Ein leeres Feld dazwischen unterbricht die Reihe.",
          ],
        },
        {
          type: "p",
          text: "Jeder eingeschlossene Stein dreht sich auf deine Farbe, und zwar **in allen Richtungen gleichzeitig**. Du darfst nicht nur einige davon umdrehen.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "reversi",
                rows: before,
                dots: ["b4", "f4", "b5", "b6", "d7", "e8", "f8"],
                good: ["f6"],
              },
              alt: "Eine Reversi-Stellung im Mittelspiel, Grün ist am Zug. Punkte markieren die erlaubten Züge von Grün; f6 ist grün umrandet.",
              caption:
                "Grün ist am Zug. Die Punkte sind alle erlaubten Züge; wir spielen f6 (umrandet).",
            },
            {
              diagram: {
                kind: "reversi",
                rows: after,
                flips: ["d4", "e5", "e6"],
              },
              alt: "Dieselbe Stellung, nachdem Grün f6 gespielt hat. Drei Steine, die gerade auf Grün umgedreht wurden, sind umrandet: d4 und e5 auf der Diagonale und e6 neben dem neuen Stein.",
              caption:
                "f6 schließt zwei Reihen ein: e5 und d4 auf der Diagonale bis c3 und e6 in der Reihe bis d6. Alle drei drehen sich um.",
            },
          ],
        },
        {
          type: "p",
          text: "Es gibt keine Kettenreaktion. Nur Reihen, die vom gerade gesetzten Stein ausgehen, zählen. Ein umgedrehter Stein schließt also nichts weiter ein, auch wenn er jetzt selbst eine Reihe einrahmt.",
        },
      ],
    },
    {
      heading: "Wenn du nicht ziehen kannst: passen",
      blocks: [
        {
          type: "p",
          text: "Lässt dich kein leeres Feld einen Stein einschließen, **passt** du, und dein Gegner ist nochmal dran. Passen ist keine freie Wahl: Hast du einen erlaubten Zug, musst du ihn spielen. Auf GameLake zeigen die Punkte deine erlaubten Züge, und gibt es keine, passt das Spiel für dich.",
        },
        {
          type: "diagram",
          diagram: { kind: "reversi", rows: pass, dots: ["a3", "b4", "d6"] },
          alt: "Eine Reversi-Stellung mit acht grünen und vier rosa Steinen. Punkte markieren drei Felder, a3, b4 und d6, die erlaubten Züge von Rosa.",
          caption:
            "Grün hat doppelt so viele Steine, aber keinen erlaubten Zug, weil kein leeres Feld einen rosa Stein einschließt. Grün passt, und Rosa spielt eins der Felder mit Punkt.",
        },
        {
          type: "p",
          text: "Diese Stellung ist schon für sich eine gute Lektion: Mehr Steine zu haben heißt nicht, dass du gewinnst. Es zählt, **Züge** zu haben. Darauf baut unsere [Reversi Strategie](/de/ratgeber/reversi-strategie/) auf.",
        },
      ],
    },
    {
      heading: "Wie das Spiel endet und wer gewinnt",
      blocks: [
        {
          type: "p",
          text: "Das Spiel ist vorbei, wenn **keiner der beiden mehr ziehen kann**. Meistens sind dann alle 64 Felder voll, es kann aber auch früher passieren, zum Beispiel wenn ein Spieler gar keine Steine mehr hat.",
        },
        {
          type: "p",
          text: "Zählt die Steine jeder Farbe. Wer mehr hat, gewinnt, und 32 zu 32 ist unentschieden. Im Turnier werden leere Felder am Ende dem Sieger zugezählt. GameLake zählt einfach die Steine auf dem Brett.",
        },
      ],
    },
    {
      heading: "Die Regeln auf einen Blick",
      blocks: [
        {
          type: "table",
          head: ["Regel", "Was sie bedeutet"],
          rows: [
            [
              "Start",
              "Vier Steine in der Mitte, diagonal angeordnet. Die dunklere Farbe (auf GameLake Grün) fängt an.",
            ],
            [
              "Erlaubter Zug",
              "Muss mindestens eine gerade Reihe gegnerischer Steine einschließen.",
            ],
            [
              "Umdrehen",
              "Jeder eingeschlossene Stein in jeder Richtung dreht sich um. Keine Auswahl, keine Kettenreaktionen.",
            ],
            [
              "Passen",
              "Nur wenn du keinen erlaubten Zug hast. Dann ist dein Gegner nochmal dran.",
            ],
            ["Ende", "Wenn keiner mehr ziehen kann, meist mit vollem Brett."],
            ["Sieger", "Die meisten Steine. Gleichstand ist unentschieden."],
          ],
        },
      ],
    },
    {
      heading: "Reversi früher und heute",
      blocks: [
        {
          type: "p",
          text: "Reversi stammt aus dem viktorianischen England, wo zwei Männer, Lewis Waterman und John W. Mollett, in den 1880er-Jahren beide behaupteten, es erfunden zu haben. In frühen Versionen begann das Brett leer, und die Spieler setzten ihre ersten Steine selbst auf die vier mittleren Felder. Der feste diagonale Start, der heute üblich ist, kommt von der Version, die in den 1970er-Jahren in Japan unter dem Markennamen Othello erschien. Auf GameLake gelten die heutigen Standardregeln.",
        },
      ],
    },
    {
      heading: "Reversi spielen auf GameLake",
      blocks: [
        {
          type: "ul",
          items: [
            "**Tippe auf einen Punkt**, um dein Seerosenblatt zu setzen. Die Punkte zeigen immer alle erlaubten Züge.",
            "**Leicht, Mittel oder Schwer.** Auf Leicht macht Hops viele Fehler und verschenkt oft Ecken, auf Mittel schaut er zwei Züge voraus, und auf Schwer schaut er fünf Züge voraus und spielt die letzten zehn Felder perfekt.",
            "**2 Spieler.** Gebt das Gerät nach jedem Zug weiter, um gegen einen Freund zu spielen.",
            "**Zeig's mir.** Tippe darauf für einen Tipp: Hops markiert einen guten Zug und erklärt in einfachen Worten, warum.",
          ],
        },
      ],
    },
    {
      heading: "Drei Tipps für deine ersten Partien",
      blocks: [
        {
          type: "ol",
          items: [
            "**Nimm die Ecken.** Ein Stein in der Ecke kann nie mehr umgedreht werden.",
            "**Halte dich von den Feldern neben einer leeren Ecke fern**, vor allem vom diagonalen. Sie schenken deinem Gegner oft die Ecke.",
            "**Dreh nicht so viele Steine um, wie du kannst.** Große Züge am Anfang geben deinem Gegner meist mehr Möglichkeiten. Halte seine Auswahl lieber klein.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Wie spielt man Reversi?",
      "Ihr beginnt mit vier Steinen in der Mitte. Setzt abwechselnd einen Stein, der eine gerade Reihe gegnerischer Steine gegen einen eigenen einschließt; die eingeschlossenen Steine wechseln auf deine Farbe. Kann keiner mehr ziehen, gewinnt, wer mehr Steine hat.",
    ],
    [
      "Wer fängt bei Reversi an?",
      "Die dunklere Farbe, traditionell Schwarz. Auf GameLake fangen die grünen Seerosenblätter an.",
    ],
    [
      "Darf man bei Reversi passen?",
      "Nur wenn du keinen erlaubten Zug hast. Schließt irgendein Zug einen Stein ein, musst du spielen.",
    ],
    [
      "Muss man jeden eingeschlossenen Stein umdrehen?",
      "Ja. Jeder eingeschlossene Stein in jeder Richtung wird umgedreht. Du darfst nicht auswählen.",
    ],
    [
      "Was passiert, wenn keiner mehr ziehen kann?",
      "Das Spiel endet, auch wenn noch Felder leer sind. Zählt die Steine; wer mehr hat, gewinnt.",
    ],
    [
      "Hat Reversi immer mit vier Steinen in der Mitte begonnen?",
      "Nein. In den frühesten Versionen war das Brett am Anfang leer, und die Spieler setzten ihre ersten Steine selbst auf die vier mittleren Felder. Der feste diagonale Start kam später und ist heute Standard, auch auf GameLake.",
    ],
  ],
  related: [
    "how-to-win-at-reversi",
    "how-to-play-four-in-a-row",
    "tic-tac-toe-strategy",
  ],
};

export default article;
