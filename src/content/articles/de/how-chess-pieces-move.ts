import type { TranslatedArticle } from "../types";

const rook = [
  "d1",
  "d2",
  "d3",
  "d5",
  "d6",
  "d7",
  "d8",
  "a4",
  "b4",
  "c4",
  "e4",
  "f4",
  "g4",
  "h4",
];
const bishop = [
  "a1",
  "b2",
  "c3",
  "e5",
  "f6",
  "g7",
  "h8",
  "a7",
  "b6",
  "c5",
  "e3",
  "f2",
  "g1",
];

const article: TranslatedArticle = {
  source: "how-chess-pieces-move",
  slug: "schachfiguren-zuege",
  game: "chess",
  title: "Schachfiguren und ihre Züge: Anleitung für Anfänger",
  seoTitle: "Schachfiguren Züge: Jede Figur erklärt | GameLake",
  description:
    "Wie König, Dame, Turm, Läufer, Springer und Bauer ziehen und schlagen, mit Bild für jede Figur. Plus: wie viele Figuren es gibt und was sie wert sind.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Jede Schachfigur zieht auf ihre eigene Art. Der **Turm** zieht gerade, der **Läufer** diagonal, die **Dame** gerade oder diagonal und der **König** ein Feld in jede Richtung. Der **Springer** springt im L über andere Figuren hinweg, und der **Bauer** zieht ein Feld nach vorn (beim ersten Zug zwei), schlägt aber schräg.",
  sections: [
    {
      heading: "Die Grundregeln für alle Figuren",
      blocks: [
        {
          type: "ul",
          items: [
            "Du ziehst pro Zug mit einer Figur. Weiß beginnt.",
            "Keine Figur außer dem Springer darf über andere springen. Steht etwas im Weg, endet die Linie dort.",
            "Du **schlägst**, indem du auf ein Feld ziehst, auf dem eine gegnerische Figur steht; sie wird vom Brett genommen. Auf einer eigenen Figur darfst du nie landen.",
            "Jede Figur außer dem Bauern schlägt genau so, wie sie zieht.",
            "Du darfst nie einen Zug machen, nach dem dein eigener König im Schach steht.",
          ],
        },
        {
          type: "p",
          text: "Jeder Spieler beginnt mit **16 Figuren** (32 insgesamt): 1 König, 1 Dame, 2 Türme, 2 Läufer, 2 Springer und 8 Bauern. Falls du das Brett noch nicht aufgebaut hast, lies [Schachfiguren aufstellen](/de/ratgeber/schachfiguren-aufstellen/).",
        },
        {
          type: "p",
          text: "In den Diagrammen zeigen grüne Punkte, wohin die Figur von ihrem Feld aus ziehen kann.",
        },
      ],
    },
    {
      heading: "Der Turm",
      blocks: [
        {
          type: "p",
          text: "Der Turm zieht beliebig viele Felder gerade: vorwärts, rückwärts, nach links oder rechts. Diagonal darf er nicht ziehen. Türme sind am stärksten auf offenen Linien ohne Bauern im Weg, und zwei Türme, die auf derselben Reihe oder Linie zusammenarbeiten, sind ein starkes Team.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Rd4"],
            dots: rook,
            highlight: ["d4"],
          },
          alt: "Ein Turm auf d4 kann jedes Feld der d-Linie und der vierten Reihe erreichen: 14 Felder.",
          caption: "Ein Turm auf d4 erreicht 14 Felder entlang seiner Reihe und Linie.",
        },
      ],
    },
    {
      heading: "Der Läufer",
      blocks: [
        {
          type: "p",
          text: "Der Läufer zieht beliebig viele Felder diagonal. Weil er nur diagonal zieht, bleibt ein Läufer die ganze Partie auf derselben Farbe: Jede Seite hat einen weißfeldrigen und einen schwarzfeldrigen Läufer.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Bd4"],
            dots: bishop,
            highlight: ["d4"],
          },
          alt: "Ein Läufer auf d4 kann entlang beider Diagonalen durch d4 ziehen, von a1 bis h8 und von a7 bis g1: 13 Felder.",
          caption:
            "Ein Läufer auf d4 deckt beide Diagonalen ab, 13 Felder, alle dunkel wie sein eigenes.",
        },
      ],
    },
    {
      heading: "Die Dame",
      blocks: [
        {
          type: "p",
          text: "Die Dame vereint Turm und Läufer: Sie zieht beliebig viele Felder gerade oder diagonal. Damit ist sie die stärkste Figur auf dem Brett. Anfänger bringen die Dame oft früh ins Spiel, aber sie lässt sich leicht herumjagen. Meist lohnt es sich, zuerst Springer und Läufer zu entwickeln.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Qd4"],
            dots: [...rook, ...bishop],
            highlight: ["d4"],
          },
          alt: "Eine Dame auf d4 kann entlang der d-Linie, der vierten Reihe und beider Diagonalen ziehen: 27 Felder.",
          caption: "Eine Dame im Zentrum kontrolliert 27 Felder.",
        },
      ],
    },
    {
      heading: "Der König",
      blocks: [
        {
          type: "p",
          text: "Der König zieht ein Feld in jede Richtung. Er ist die wichtigste Figur: Steht dein König im Schach und kann nicht entkommen, ist das **Schachmatt** und die Partie ist vorbei. Ein König darf nie auf ein Feld ziehen, das von einer gegnerischen Figur angegriffen wird, deshalb können die beiden Könige nie nebeneinander stehen.",
        },
        {
          type: "p",
          text: "Einmal pro Partie darf der König außerdem **rochieren**: Er zieht zwei Felder in Richtung eines Turms, und der Turm springt über ihn hinweg. Die Bedingungen erklären wir in [Rochade, en passant und Patt](/de/ratgeber/rochade-en-passant-patt/).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Ke4"],
            dots: ["d3", "d4", "d5", "e3", "e5", "f3", "f4", "f5"],
            highlight: ["e4"],
          },
          alt: "Ein König auf e4 kann auf jedes der acht Felder um ihn herum ziehen: d3, d4, d5, e3, e5, f3, f4 und f5.",
          caption:
            "Der König zieht ein Feld in jede Richtung: acht Felder aus der Brettmitte.",
        },
      ],
    },
    {
      heading: "Der Springer",
      blocks: [
        {
          type: "p",
          text: "Der Springer zieht in **L-Form**: zwei Felder geradeaus und dann ein Feld zur Seite (oder eins und dann zwei). Er ist die einzige Figur, die **über** andere Figuren **springen** kann. Es ist also egal, was dazwischen steht; nur auf dem Zielfeld darf keine eigene Figur stehen.",
        },
        {
          type: "p",
          text: "Ein praktisches Muster: Ein Springer landet immer auf einem Feld der anderen Farbe als dem, von dem er gestartet ist. Am stärksten sind Springer in der Brettmitte, wo sie acht Felder erreichen; in einer Ecke erreichen sie nur zwei.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Nd4", "Pc3", "Pd3", "Pe3", "pc5", "pd5", "pe5"],
            dots: ["b3", "b5", "c2", "c6", "e2", "e6", "f3", "f5"],
            highlight: ["d4"],
          },
          alt: "Ein Springer auf d4, umgeben von Bauern auf c3, d3, e3, c5, d5 und e5, kann trotzdem nach b3, b5, c2, c6, e2, e6, f3 und f5 springen.",
          caption:
            "Figuren rund um den Springer halten ihn nicht auf: Von d4 springt er auf jedes von acht Feldern.",
        },
      ],
    },
    {
      heading: "Der Bauer",
      blocks: [
        {
          type: "p",
          text: "Der Bauer ist die einfachste Figur mit den meisten Sonderregeln:",
        },
        {
          type: "ul",
          items: [
            "Er zieht **ein Feld geradeaus nach vorn**, nie rückwärts oder zur Seite.",
            "**Nur bei seinem ersten Zug** darf er stattdessen zwei Felder nach vorn ziehen.",
            "Er **schlägt schräg**, ein Feld nach vorn links oder rechts. Geradeaus kann er nicht schlagen, ein Bauer mit einer Figur direkt vor sich steckt also fest.",
            "Erreicht ein Bauer das andere Ende des Bretts, wird er **umgewandelt**: Du tauschst ihn gegen eine Dame, einen Turm, Läufer oder Springer deiner Farbe (fast immer eine Dame). Das geht auch, wenn du deine ursprüngliche Dame noch hast.",
            "Es gibt noch einen besonderen Schlag, **en passant**, den wir in [Rochade, en passant und Patt](/de/ratgeber/rochade-en-passant-patt/) erklären.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Pe2", "Pc4", "pc5", "pd5"],
            dots: ["e3", "e4"],
            captures: ["d5"],
            highlight: ["e2", "c4"],
          },
          alt: "Ein weißer Bauer auf e2 kann nach e3 oder e4 ziehen. Ein weißer Bauer auf c4 wird von einem schwarzen Bauern auf c5 blockiert, kann aber den schwarzen Bauern auf d5 schräg schlagen.",
          caption:
            "Der Bauer auf e2 kann ein oder zwei Felder ziehen. Der Bauer auf c4 ist geradeaus blockiert, kann aber auf d5 schlagen.",
        },
      ],
    },
    {
      heading: "Was jede Figur wert ist",
      blocks: [
        {
          type: "p",
          text: "Um Tausche zu bewerten, nutzen Spieler eine grobe Punkteskala. Sie ist eher ein Richtwert als eine Regel (ein gut stehender Springer kann mehr wert sein als ein eingemauerter Turm), aber sie verhindert, dass du aus Versehen einen Turm für einen Läufer hergibst.",
        },
        {
          type: "table",
          head: ["Figur", "Zug", "Üblicher Wert"],
          rows: [
            [
              "Bauer",
              "1 nach vorn (beim ersten Zug 2), schlägt schräg",
              "1",
            ],
            ["Springer", "L-Form, springt über Figuren", "3"],
            ["Läufer", "Beliebig weit diagonal", "3"],
            ["Turm", "Beliebig weit gerade", "5"],
            ["Dame", "Beliebig weit, gerade oder diagonal", "9"],
            [
              "König",
              "Ein Feld in jede Richtung",
              "Nicht tauschbar: Wer ihn verliert, verliert die Partie",
            ],
          ],
        },
      ],
    },
    {
      heading: "Schach, Schachmatt und wie man gewinnt",
      blocks: [
        {
          type: "p",
          text: "Greift eine Figur den gegnerischen König an, steht der König **im Schach**, und der Spieler muss das Schach im nächsten Zug aufheben: indem er den König wegzieht, den Angriff blockiert oder den Angreifer schlägt. Gibt es keinen Ausweg, ist es **Schachmatt** und der Angreifer gewinnt. Könige werden nie wirklich geschlagen.",
        },
        {
          type: "p",
          text: "Bereit zum Ausprobieren? Auf GameLake tippst du eine Figur an und ihre erlaubten Züge leuchten auf. So lernst du die Züge ganz schnell am echten Brett. Ein schnelles Schachmatt in Aktion siehst du in [Schachmatt in 4 Zügen](/de/ratgeber/schaefermatt-in-4-zuegen/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie viele Figuren gibt es beim Schach?",
      "Insgesamt 32. Jeder Spieler hat 16: 8 Bauern, 2 Türme, 2 Springer, 2 Läufer, 1 Dame und 1 König.",
    ],
    [
      "Welche Schachfigur ist die stärkste?",
      "Die Dame, weil sie beliebig weit gerade oder diagonal ziehen kann. Die wichtigste Figur ist der König, denn wer ihn verliert, verliert die Partie.",
    ],
    [
      "Kann der Springer über Figuren springen?",
      "Ja. Der Springer ist die einzige Figur, die über andere Figuren springen kann, egal welcher Farbe.",
    ],
    [
      "Kann ein Bauer rückwärts ziehen?",
      "Nein. Bauern ziehen nur vorwärts. Sie schlagen schräg nach vorn, und wenn sie die letzte Reihe erreichen, werden sie in eine andere Figur umgewandelt.",
    ],
    [
      "Kann der König schlagen?",
      "Ja, der König kann eine gegnerische Figur auf jedem Nachbarfeld schlagen, solange diese Figur nicht gedeckt ist, denn der König darf nie ins Schach ziehen.",
    ],
  ],
  related: [
    "how-to-set-up-a-chess-board",
    "castling-en-passant-stalemate",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
