import type { TranslatedArticle } from "../types";

const PYRAMID = [
  ["Kh"],
  ["4c", "9s"],
  ["Qd", "7c", "2h"],
  ["5s", "Jd", "8h", "3c"],
  ["10s", "6d", "Ac", "9h", "Ks"],
  ["2s", "7h", "4d", "Qc", "10h", "6c"],
  ["8d", "5c", "Jh", "3d", "9c", "Ah", "Qs"],
];

const article: TranslatedArticle = {
  source: "how-to-play-pyramid-solitaire",
  slug: "solitaer-pyramide-regeln",
  game: "pyramid",
  title: "Solitär Pyramide: Regeln und Aufbau",
  seoTitle: "Solitär Pyramide: Regeln und Aufbau | GameLake",
  description:
    "Die Regeln von Solitär Pyramide: die 28 Karten, Paare mit der Summe 13, die Könige, Stapel und Ablage, wie oft du durchgehen darfst und wie du gewinnst.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Bei Solitär Pyramide liegen **28 Karten offen in einer Pyramide aus sieben Reihen**, und du räumst sie ab, indem du **Paare freier Karten mit der Summe 13** entfernst. Das Ass zählt 1, der Bube 11 und die Dame 12, die Paare sind also A+D, 2+B, 3+10, 4+9, 5+8 und 6+7, und **der König (13) geht allein**. Die übrigen 24 Karten bilden einen Stapel, den du einzeln aufdeckst, um Paare zu finden. Räum alle 28 Karten der Pyramide ab, um zu gewinnen.",
  sections: [
    {
      heading: "Der Aufbau",
      blocks: [
        {
          type: "p",
          text: "Gespielt wird mit einem Blatt aus 52 Karten. Leg **eine Karte in die oberste Reihe, zwei in die nächste, dann drei** und so weiter bis **sieben in der untersten Reihe**: 28 Karten insgesamt, alle offen. Jede Reihe überlappt die darüber, sodass jede Karte halb von den zwei Karten darunter verdeckt ist. Die **restlichen 24 Karten** liegen verdeckt als Stapel.",
        },
        {
          type: "diagram",
          diagram: { kind: "pyramid", rows: PYRAMID, stock: 24, labels: ["Stapel", "Ablage"] },
          alt: "Eine Solitär-Pyramide-Auslage: sieben Reihen offener Karten, von einem König oben bis zu sieben Karten unten, verdeckte Karten dunkler. Darunter ein verdeckter Stapel und eine leere Ablage.",
          caption: "Die Auslage: 28 Karten in sieben Reihen. Am Anfang ist nur die unterste Reihe frei (hell); die dunklen Karten sind verdeckt.",
        },
      ],
    },
    {
      heading: "Kartenwerte und Paare mit 13",
      blocks: [
        {
          type: "table",
          head: ["Karte", "Wert", "Partner"],
          rows: [
            ["Ass", "1", "Dame"],
            ["2", "2", "Bube"],
            ["3", "3", "10"],
            ["4", "4", "9"],
            ["5", "5", "8"],
            ["6", "6", "7"],
            ["König", "13", "Geht allein"],
          ],
          caption: "Die Farbe spielt keine Rolle: Jede 5 passt zu jeder 8.",
        },
        {
          type: "tip",
          text: "Eine einfache Eselsbrücke: Der Partner einer Karte ist 13 minus ihr Wert. Und der König braucht gar nichts.",
        },
      ],
    },
    {
      heading: "Welche Karten darf man spielen?",
      blocks: [
        {
          type: "p",
          text: "Eine Pyramidenkarte ist **frei** (spielbar), wenn keine Karte mehr auf ihr liegt, also wenn die beiden Karten direkt darunter in der nächsten Reihe weg sind. Am Anfang sind nur die sieben Karten der untersten Reihe frei. Jedes entfernte Paar kann eine oder zwei Karten darüber freilegen.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: PYRAMID,
            stock: 23,
            waste: "2c",
            labels: ["Stapel", "Ablage"],
            ring: ["8d", "5c", "Ah", "Qs", "Jh", "2c"],
            pairs: [
              ["8d", "5c"],
              ["Ah", "Qs"],
              ["Jh", "2c"],
            ],
          },
          alt: "Dieselbe Pyramide mit drei Paaren, verbunden durch grüne gestrichelte Linien: die 8 und die 5 unten links, das Ass und die Dame unten rechts, und der Herz-Bube der untersten Reihe mit der Kreuz-2 auf der Ablage.",
          caption: "Drei fertige Paare: 8 + 5, Ass + Dame und der Bube mit der 2, die gerade auf die Ablage kam.",
        },
      ],
    },
    {
      heading: "Stapel und Ablage",
      blocks: [
        {
          type: "p",
          text: "Brauchst du eine neue Karte, deckst du die oberste Karte des Stapels auf die **Ablage** auf. Die oberste Karte der Ablage ist immer spielbar: Bilde mit ihr ein Paar mit einer freien Pyramidenkarte, oder entferne sie allein, wenn es ein König ist.",
        },
        {
          type: "p",
          text: "Ist der Stapel leer, kannst du die Ablage umdrehen, daraus einen neuen Stapel machen und ihn noch einmal durchgehen. Wie oft, hängt von den Regeln ab: Bei der klassischen Pyramide sind meist ein oder zwei Durchgänge erlaubt. Auf GameLake darfst du auf **Leicht** so oft du willst, auf **Mittel** und beim **Tagesspiel** zwei weitere Male und auf **Schwer** ein weiteres Mal.",
        },
      ],
    },
    {
      heading: "So gewinnst du",
      blocks: [
        {
          type: "p",
          text: "Du gewinnst, wenn **alle 28 Karten der Pyramide weg sind**. Karten, die im Stapel oder auf der Ablage bleiben, zählen nicht. Hast du keine Durchgänge mehr und liegen noch Karten in der Pyramide, ist das Spiel verloren.",
        },
        {
          type: "p",
          text: "Viele zufällige Pyramide-Auslagen lassen sich überhaupt nicht lösen, deshalb gilt das Spiel als schwer. Jede Auslage auf GameLake wurde **von einem Löser mit den Regeln ihrer Stufe geprüft**: Mit den richtigen Zügen lässt sich jede abräumen.",
        },
      ],
    },
    {
      heading: "Ein erstes Spiel, Schritt für Schritt",
      blocks: [
        {
          type: "ol",
          items: [
            "Entferne freie **Könige**. Sie kosten nichts.",
            "Such in der untersten Reihe nach **Paaren innerhalb der Pyramide**: Das sind die wertvollsten Züge.",
            "Deck eine Karte vom Stapel auf. Passt sie zu einer freien Karte, nimm beide weg; sonst deck weiter auf.",
            "Schau nach jedem Paar, was du **freigelegt** hast: Eine neue Karte passt vielleicht zu einer, die schon frei ist.",
            "Ist der Stapel leer, dreh die Ablage um und spiel weiter, solange du Durchgänge hast.",
          ],
        },
        {
          type: "p",
          text: "Bereit für Taktik? Unser [Ratgeber zur Solitär-Pyramide-Strategie](/de/ratgeber/solitaer-pyramide-strategie/) erklärt, welches Paar zuerst weg sollte und wie du nicht stecken bleibst. Oder [spiel Solitär Pyramide](/de/spiele/solitaer-pyramide/) jetzt und tipp auf **Zeig's mir**, wenn du nicht weiterkommst.",
        },
      ],
    },
  ],
  faq: [
    [
      "Welche Karten ergeben bei Solitär Pyramide 13?",
      "Ass + Dame, 2 + Bube, 3 + 10, 4 + 9, 5 + 8 und 6 + 7. Der König zählt allein 13 und geht allein weg.",
    ],
    [
      "Wie viele Karten hat die Pyramide?",
      "28, in sieben Reihen, von einer Karte oben bis sieben unten. Die anderen 24 Karten bilden den Stapel.",
    ],
    [
      "Darf man eine Karte mit der Karte paaren, die sie verdeckt?",
      "Nein. Beide Karten müssen gleichzeitig frei sein, und eine Karte ist erst frei, wenn die beiden darunter weg sind.",
    ],
    [
      "Wie oft darf man bei Solitär Pyramide durch den Stapel gehen?",
      "Das hängt von den Regeln ab. Klassische Spiele erlauben ein bis drei Durchgänge. Auf GameLake ist Leicht unbegrenzt, Mittel und das Tagesspiel erlauben zwei weitere, Schwer einen weiteren.",
    ],
    [
      "Ist Solitär Pyramide schwer zu gewinnen?",
      "Bei zufälligen Auslagen sind die meisten Spiele nicht lösbar. GameLake gibt nur Spiele aus, die ein Löser als lösbar bewiesen hat, also kann man jedes gewinnen.",
    ],
  ],
  related: ["pyramid-solitaire-strategy", "how-to-play-solitaire", "how-to-win-solitaire", "how-to-play-freecell"],
};

export default article;
