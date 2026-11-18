import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "mahjong-solitaire-strategy",
  slug: "mahjong-strategie",
  game: "mahjong",
  title: "Mahjong Strategie: So räumst du das Spielfeld ab",
  seoTitle: "Mahjong Strategie: Spielfeld komplett abräumen | GameLake",
  description:
    "Räum mehr Mahjong-Felder ab: hohe Stapel und lange Reihen zuerst, von drei die richtigen zwei nehmen, keinen Zwilling einsperren und Mischen aufheben.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Um ein Mahjong-Solitaire-Spielfeld abzuräumen, wählst du Paare danach, **was sie freigeben**, nicht nur danach, was zusammenpasst. Nimm zuerst Steine, die **oben auf Stapeln** und an den **Enden langer Reihen** liegen. Sind drei gleiche Steine frei, nimm die zwei, die am meisten freigeben, und nimm immer einen Stein, der **auf seinem eigenen Zwilling** liegt. Merk dir, was schon weg ist, und heb dir Mischen auf, bis du wirklich feststeckst.",
  sections: [
    {
      heading: "Warum Spielfelder festsitzen",
      blocks: [
        {
          type: "p",
          text: "Das erste Paar zu nehmen, das du siehst, fühlt sich produktiv an, aber genau so enden die meisten Spielfelder ohne Züge. Ein Spielfeld sitzt fest, wenn alle Steine, die du brauchst, **unter oder neben** Steinen liegen, die du nicht abräumen kannst. Jedes Paar öffnet entweder neue Steine oder nicht, und die Kunst beim Mahjong Solitaire besteht vor allem darin, das zu unterscheiden. (Neu im Spiel? Fang mit den [Mahjong Regeln](/de/ratgeber/mahjong-regeln/) an.)",
        },
      ],
    },
    {
      heading: "Die Strategien",
      blocks: [
        {
          type: "h3",
          text: "1. Schau dir vor jedem Paar das ganze Spielfeld an",
        },
        {
          type: "p",
          text: "Nimm dir eine Sekunde, um **jedes** freie Paar zu finden, nicht nur das erste. Oft gibt es drei oder vier Möglichkeiten, und sie sind nicht gleich gut. Die Zeit fürs Hinschauen holst du leicht wieder rein, weil du nicht feststeckst.",
        },
        {
          type: "h3",
          text: "2. Gib zuerst hohe Stapel und lange Reihen frei",
        },
        {
          type: "p",
          text: "Steine in der Mitte einer langen Reihe bleiben blockiert, bis die Reihe von einem Ende her abgetragen ist, und Steine unten in einem Stapel warten, bis alles darüber weg ist. Ein Stein oben auf einem Stapel oder am Ende einer langen Reihe **hält** also mehr Steine **zurück** als einer am Ende einer kurzen Reihe. Räum diese zuerst ab.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mahjong",
            layers: [
              ["L1 K1 K2 K3 K4 K5 F2", "F4 L9 . . . . ."],
              ["F1 . . . . . .", ". . . . . . ."],
            ],
            pick: ["0,0,1", "6,0,0"],
            warn: ["0,1,0"],
          },
          alt: "Eine lange Reihe aus sieben Steinen mit einem Blumenstein auf ihrem ersten Stein, einer Blume an ihrem rechten Ende und einer kurzen Reihe darunter, die mit einer dritten Blume beginnt. Die obere Blume und die Blume am Ende der langen Reihe sind hellgrün umrandet; die Blume in der kurzen Reihe ist orange umrandet.",
          caption:
            "Drei Blumen sind frei. Das hellgrüne Paar gibt zwei Steine frei (die Zeichen-1 unter der oberen Blume und die Bambus-5 am Ende der Reihe). Die orange gibt nichts frei, heb sie also für die vierte Blume auf.",
        },
        {
          type: "h3",
          text: "3. Von dreien die richtigen zwei nehmen",
        },
        {
          type: "p",
          text: "Sind drei Steine einer Art frei, liegt der vierte noch irgendwo verschüttet. Nimm die zwei, deren Entfernen am meisten freigibt, und lass den dritten auf seinen letzten Zwilling warten. Sind **alle vier** frei, ist es egal: Nimm beide Paare.",
        },
        {
          type: "h3",
          text: "4. Lass nie einen Stein auf seinem Zwilling liegen",
        },
        {
          type: "p",
          text: "Das ist die klassische Falle. Liegt ein Stein auf seinem eigenen Zwilling, wird der untere erst frei, wenn der obere weg ist. Bilde mit dem oberen **jetzt** ein Paar, solange es noch einen anderen freien Zwilling dafür gibt. Paarst du zuerst die anderen beiden, können sich die letzten zwei nie treffen.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mahjong",
                layers: [
                  ["K5 L2 K5", "L2 P4 K5"],
                  [". . K5", ". . ."],
                ],
                warn: ["0,0,0", "2,1,0"],
              },
              alt: "Sechs Steine in zwei Reihen, rechts in der oberen Reihe liegt eine Bambus-5 auf einer anderen Bambus-5. Zwei weitere freie Bambus-5, am linken Ende der oberen Reihe und am rechten Ende der unteren Reihe, sind orange umrandet.",
              caption:
                "Falle: Paarst du diese zwei, bleibt die obere Bambus-5 auf ihrem einzigen Zwilling liegen.",
            },
            {
              diagram: {
                kind: "mahjong",
                layers: [
                  ["K5 L2 K5", "L2 P4 K5"],
                  [". . K5", ". . ."],
                ],
                pick: ["2,0,1", "0,0,0"],
              },
              alt: "Dieselben Steine, die Bambus-5 oben auf dem Stapel und die Bambus-5 am linken Ende der oberen Reihe sind hellgrün umrandet.",
              caption:
                "Richtig: Nimm die obere Bambus-5 jetzt. Die darunter wird für den letzten Zwilling frei.",
            },
          ],
        },
        {
          type: "h3",
          text: "5. Merk dir, was schon weg ist",
        },
        {
          type: "p",
          text: "Auf Schwer gibt es jeden Stein genau viermal. Sind zwei Zeichen-7er weg, sind die anderen zwei ein sicheres Paar, sobald beide frei sind, und du kannst sie jederzeit nehmen. Dasselbe gilt für jede Art, bei der alle übrigen Steine frei sind: Diese zu paaren schadet nie. Auf Leicht und Mittel wird nur ein Teil des Sets genutzt, eine Art kann also nur zwei Steine haben.",
        },
        {
          type: "h3",
          text: "6. Nimm die leichten Paare am Rand nicht zu früh",
        },
        {
          type: "p",
          text: "Zwei freie Steine an den Enden kurzer Reihen sind später immer noch frei. Öffnen sie nichts, sind sie nicht dringend. Sie früh zu nehmen kann sie sogar verschwenden, denn einer davon war vielleicht der einzige Partner für einen Stein, den du gleich ausgräbst.",
        },
        {
          type: "h3",
          text: "7. Heb dir Mischen auf und nutze Zurück",
        },
        {
          type: "p",
          text: "Gibt es kein freies Paar mehr, verteilt Mischen die übrigen Steine zu einem Spielfeld, das sich noch abräumen lässt. Auf GameLake kostet das 50 Punkte und das Ergebnis mit drei Sternen, probier also vor dem Mischen **Zurück** (bis zu 40 Paare, je 10 Punkte): Oft vermeidet eine andere Wahl ein paar Paare vorher die Sackgasse ganz.",
        },
        {
          type: "h3",
          text: "8. Tempo kommt zuletzt",
        },
        {
          type: "p",
          text: "Paare innerhalb von vier Sekunden nacheinander bauen eine Kombo auf, die bis zum Fünffachen der Punkte wert ist. Aber ein schnelles falsches Paar kostet mehr als ein langsames richtiges. Plane ein paar Paare voraus und spiel sie dann zügig hintereinander.",
        },
      ],
    },
    {
      heading: "Eine Checkliste für jedes Paar",
      blocks: [
        {
          type: "ol",
          items: [
            "Liegt ein Stein auf seinem eigenen Zwilling, nimm ihn mit einem anderen freien Zwilling.",
            "Sonst nimm das Paar, das die meisten neuen Steine freigibt.",
            "Gibt nichts einen Stein frei, nimm das Paar, das am meisten zurückhält (oben auf Stapeln, an den Enden langer Reihen).",
            "Sind drei einer Art frei, behalte den, der am wenigsten freigibt.",
            "Gar keine Paare? Nimm zuerst ein paar Schritte zurück; misch nur, wenn das nicht hilft.",
          ],
        },
        {
          type: "p",
          text: "So wählt auch **Zeig's mir** auf GameLake: Hops markiert das Paar, das die meisten Steine freigibt, erklärt warum, warnt dich vor einem Zwilling, der darunter eingesperrt ist, und prüft mit einer kurzen Suche, dass seine Wahl das Spielfeld nie festsitzen lässt. Für weitere Rätsel, bei denen Vorausdenken belohnt wird, lies die [Water Sort Tipps](/de/ratgeber/water-sort-tipps/) und die [Minesweeper Tricks](/de/ratgeber/minesweeper-tricks/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Was ist die beste Strategie für Mahjong Solitaire?",
      "Wähle Paare danach, was sie freigeben: Steine oben auf Stapeln und an den Enden langer Reihen zuerst. Nimm einen Stein, der auf seinem eigenen Zwilling liegt, vor allem anderen, und behalte bei drei freien Steinen einer Art den, der am wenigsten freigibt.",
    ],
    [
      "Welche Steine sollte man bei Mahjong zuerst entfernen?",
      "Steine oben auf den höchsten Stapeln und an den Enden der längsten Reihen, weil sie die meisten anderen Steine blockieren.",
    ],
    [
      "Was tun, wenn drei gleiche Steine frei sind?",
      "Nimm die zwei, die die meisten Steine freigeben, und behalte den dritten für den vierten Stein. Liegt einer der drei auf dem vierten, muss er einer der beiden sein, die du nimmst.",
    ],
    [
      "Ist Mischen bei Mahjong schlecht?",
      "Es ist der letzte Ausweg. Mischen bringt dich wieder in Bewegung, kostet auf GameLake aber 50 Punkte und das Ergebnis mit drei Sternen, probier also zuerst Zurück.",
    ],
    [
      "Lässt sich jedes Mahjong-Spielfeld abräumen?",
      "Zufällige Spielfelder manchmal nicht. Jedes Spielfeld auf GameLake entsteht, indem eine Partie rückwärts gespielt wird, es lässt sich also immer abräumen, und Mischen ändert daran nichts.",
    ],
  ],
  related: [
    "how-to-play-mahjong-solitaire",
    "water-sort-puzzle-tips",
    "how-to-win-minesweeper",
  ],
};

export default article;
