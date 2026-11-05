import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-chinese-checkers",
  slug: "sternhalma-regeln",
  game: "chinesecheckers",
  title: "Sternhalma Regeln: Aufbau, Ziehen und Springen",
  seoTitle: "Sternhalma Regeln: So spielt man Halma | GameLake",
  description:
    "Die Sternhalma-Regeln für 2 bis 6 Spieler: Aufbau auf dem Stern, Schritte und Sprünge, Sprungketten, das Zieldreieck, blockierte Ziele und wer gewinnt.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Sternhalma wird auf einem **sechszackigen Stern** von **2, 3, 4 oder 6 Spielern** gespielt, jeder mit **10 Murmeln** in einer Spitze des Sterns. Wer dran ist, zieht eine Murmel: entweder **einen Schritt** in ein freies Nachbarloch oder einen **Sprung** über eine einzelne Murmel (egal welcher Farbe) in das freie Loch direkt dahinter, und Sprünge darf man **beliebig verketten**. Geschlagen wird nicht. Wer zuerst das **gegenüberliegende Dreieck füllt**, gewinnt.",
  sections: [
    {
      heading: "Spielbrett und Aufbau",
      blocks: [
        {
          type: "p",
          text: "Das Brett ist ein Stern mit **121 Löchern**: ein Sechseck in der Mitte und an jeder seiner sechs Seiten ein Dreieck mit 10 Löchern. Jeder wählt eine Farbe und füllt ein Dreieck mit seinen **10 Murmeln**. Ziel ist das Dreieck **genau gegenüber**.",
        },
        {
          type: "table",
          head: ["Spieler", "Startdreiecke"],
          rows: [
            ["2", "Zwei gegenüberliegende Spitzen"],
            ["3", "Jede zweite Spitze, so startet niemand einem anderen gegenüber"],
            ["4", "Zwei Paare gegenüberliegender Spitzen"],
            ["6", "Alle sechs Spitzen"],
          ],
          caption: "Zu fünft geht es nicht fair: einer hätte niemanden gegenüber.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "star",
            camps: [
              { camp: 0, color: 0 },
              { camp: 3, color: 1 },
            ],
            tint: [
              { camp: 3, color: 0 },
              { camp: 0, color: 1 },
            ],
          },
          alt: "Ein sechszackiges Sternbrett mit zehn rosa Murmeln in der unteren Spitze und zehn hellgrünen in der oberen. Die Zielspitze jedes Spielers ist in seiner Farbe getönt: Rosa oben, Hellgrün unten.",
          caption: "Ein Spiel zu zweit: Rosa startet unten und will nach oben, Hellgrün umgekehrt.",
        },
      ],
    },
    {
      heading: "Ziehen: Schritte und Sprünge",
      blocks: [
        {
          type: "p",
          text: "Man zieht abwechselnd **eine Murmel** pro Zug. Ein Zug ist entweder:",
        },
        {
          type: "ul",
          items: [
            "**Ein Schritt:** in eines der sechs Nachbarlöcher, wenn es frei ist.",
            "**Ein Sprung:** über **eine** benachbarte Murmel, eigene oder fremde, in das freie Loch direkt dahinter.",
          ],
        },
        {
          type: "p",
          text: "Nach einem Sprung darfst du vom Landeplatz aus **weiterspringen**, in jede Richtung und so oft es geht. Diese Sprungketten sind das Herz des Spiels: Eine gute Kette überquert in einem Zug das halbe Brett. Schritte und Sprünge lassen sich nicht mischen: Nach einem Schritt ist der Zug vorbei.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "star",
            camps: [
              { camp: 0, color: 0 },
              { camp: 3, color: 1 },
            ],
            marbles: ["-3,4:0", "-2,2:1"],
            path: ["-3,5", "-3,3", "-1,1"],
          },
          alt: "Das Sternbrett. Eine rosa Murmel aus der vordersten Reihe der unteren Spitze springt über eine rosa Murmel direkt vor ihr und dann über eine hellgrüne; eine gestrichelte Linie endet in einem hellgrünen Ring.",
          caption: "Zwei Sprünge in einem Zug: über die eigene Murmel, dann über eine fremde. Geschlagen wird nichts, beide bleiben liegen.",
        },
      ],
    },
    {
      heading: "Geschlagen wird nicht",
      blocks: [
        {
          type: "p",
          text: "Anders als bei Dame **bleiben übersprungene Murmeln liegen**. Fremde Murmeln sind einfach Trittsteine, die eigenen auch. Deshalb wird es in der Mitte des Bretts bei mehr Spielern voll und lebhaft.",
        },
      ],
    },
    {
      heading: "Das Zieldreieck erreichen",
      blocks: [
        {
          type: "p",
          text: "Hat eine Murmel dein Zieldreieck erreicht, darf sie sich darin noch bewegen, aber nicht mehr hinaus. Wer zuerst **alle 10 Löcher** seines Ziels füllt, gewinnt.",
        },
        {
          type: "p",
          text: "**Blockade-Regel:** Ein Gegner könnte eine Murmel in deinem Ziel stehen lassen, um dich aufzuhalten. Nach der üblichen modernen Regel, die auch GameLake nutzt, gewinnst du, sobald **alle Löcher deines Ziels besetzt** sind und **mindestens eine** dieser Murmeln dir gehört. Es lohnt sich also nie, in fremden Dreiecken zu parken.",
        },
      ],
    },
    {
      heading: "Sternhalma auf GameLake",
      blocks: [
        {
          type: "ul",
          items: [
            "Spiel [Sternhalma](/de/spiele/sternhalma/) gegen Hops, die Schildkröte, auf **Leicht, Mittel oder Schwer**, an größeren Tischen mit seinen Teichfreunden.",
            "Wähle **Freunde**, um ein Gerät herumzureichen, oder **Online** und schick einen Link: 2, 3, 4 oder 6 Spieler.",
            "Tippe eine Murmel an (oder zieh sie), dann ein leuchtendes Loch: Ein kleiner Punkt ist ein Schritt, ein Ring ein Sprung.",
            "Keine Idee? **Zeig's mir** zeigt einen guten Zug und sagt, warum.",
          ],
        },
        {
          type: "p",
          text: "Taktiken wie Leitern und das Vermeiden von Nachzüglern findest du in unserem [Sternhalma-Strategie-Ratgeber](/de/ratgeber/sternhalma-strategie/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie viele Murmeln hat jeder Spieler bei Sternhalma?",
      "Zehn, sie füllen eine Spitze des Sterns.",
    ],
    [
      "Darf man bei Sternhalma über eigene Murmeln springen?",
      "Ja. Du darfst über jede einzelne Murmel springen, eigene oder fremde, solange das Loch direkt dahinter frei ist.",
    ],
    [
      "Darf man mehrmals hintereinander springen?",
      "Ja. Nach einem Sprung darfst du vom Landeplatz aus weiterspringen, in jede Richtung, solange jeder Sprung erlaubt ist.",
    ],
    [
      "Kann man Sternhalma zu fünft spielen?",
      "Nicht fair: Einer hätte niemanden gegenüber. Gespielt wird zu zweit, dritt, viert oder sechst.",
    ],
    [
      "Was, wenn jemand Murmeln in meinem Dreieck stehen lässt?",
      "Nach der modernen Regel gewinnst du, sobald alle Löcher deines Ziels besetzt sind und mindestens eine Murmel dort dir gehört.",
    ],
    [
      "Kommt Sternhalma aus China?",
      "Nein. Es wurde 1892 in Deutschland als Stern-Halma erfunden. Den Namen Chinese Checkers gaben ihm amerikanische Händler Ende der 1920er Jahre.",
    ],
  ],
  related: ["chinese-checkers-strategy", "how-to-play-checkers", "checkers-rules-jumps-kings", "how-to-play-reversi"],
};

export default article;
