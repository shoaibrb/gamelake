import type { TranslatedArticle } from "../types";

/*
 * Diagrams copied verbatim from the English guide (checked there with the game engine).
 */

const article: TranslatedArticle = {
  source: "how-to-play-block-puzzle",
  slug: "block-puzzle-anleitung",
  game: "blockpuzzle",
  title: "Block Puzzle Regeln: Anleitung für Anfänger",
  seoTitle: "Block Puzzle Regeln: Anleitung für Anfänger | GameLake",
  description:
    "Block Puzzle Regeln für Anfänger: Teile legen, Reihen, Spalten und 3×3-Felder abräumen, wie Punkte und Serien funktionieren und wann das Spiel endet.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Bei Block Puzzle ziehst du Teile auf ein 9×9-Brett. Füllst du eine ganze **Reihe**, **Spalte** oder ein ganzes **3×3-Feld**, verschwindet sie und macht Platz. Du bekommst immer drei Teile, sie lassen sich nicht drehen, und das Spiel endet, wenn **keins der Teile in deiner Leiste mehr irgendwo passt**. Mehrere Linien auf einmal abzuräumen oder Zug um Zug abzuräumen, bringt die meisten Punkte.",
  sections: [
    {
      heading: "Das Brett und die Teile",
      blocks: [
        {
          type: "p",
          text: "Das Brett ist ein 9×9-Gitter, durch dickere Linien in neun 3×3-Felder geteilt, wie ein Sudoku. Darunter liegt eine Leiste mit **drei Teilen**. Jedes Teil ist eine feste Form aus 1 bis 5 Blöcken: einzelne Blöcke, kurze und lange Balken, kleine und große Ecken, Quadrate, T-, L-, P-, S- und Plus-Formen, ein U und sogar zwei Blöcke, die sich nur an den Ecken berühren.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
            ],
            tray: [["###"], ["##", "##"], ["#..", "#..", "###"]],
          },
          alt: "Ein leeres 9×9-Brett von Block Puzzle, in neun 3×3-Felder geteilt. Darunter liegen in der Leiste drei Teile: ein Balken aus drei Blöcken, ein 2×2-Quadrat und eine große L-förmige Ecke.",
          caption: "Ein neues Spiel: ein leeres Brett und drei Teile in der Leiste.",
        },
        {
          type: "p",
          text: "Teile lassen sich **nicht drehen oder spiegeln**. Ein liegender Balken bleibt liegend, deshalb siehst du dieselbe Form in verschiedenen Ausrichtungen als eigene Teile. Genau das macht einen großen Teil der Herausforderung aus: Du musst für jedes Teil Platz finden, so wie es kommt.",
        },
      ],
    },
    {
      heading: "So legst du ein Teil",
      blocks: [
        {
          type: "ol",
          items: [
            "**Zieh** ein Teil aus der Leiste aufs Brett. Ein Schatten zeigt, wo es landet.",
            "**Lass los**, wo der Schatten passt. Ist ein Feld darunter schon belegt, rutscht das Teil zurück in die Leiste.",
            "**Leg alle drei** Teile, in beliebiger Reihenfolge, dann kommen drei neue.",
          ],
        },
        {
          type: "p",
          text: "Du kannst ein Teil auch antippen, um es aufzunehmen, und dann aufs Brett tippen, wo es hin soll. Am Computer drückst du 1, 2 oder 3, um ein Teil zu wählen, bewegst es mit den Pfeiltasten und legst es mit Enter ab.",
        },
      ],
    },
    {
      heading: "Linien abräumen",
      blocks: [
        {
          type: "p",
          text: "Eine **Linie** ist eine volle Reihe, eine volle Spalte oder ein volles 3×3-Feld. Sobald ein Teil eine vervollständigt, verschwindet jeder Block darin. Die Teile fallen danach nicht nach unten: Der Rest des Bretts bleibt genau, wo er war.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              ".........",
              ".........",
              "...2.....",
              ".........",
              ".........",
              "....3....",
              "...33....",
              "1.......2",
              "ccccccppp",
            ],
          },
          alt: "Ein fast leeres Brett. Ein Balken aus drei Blöcken, in Hellgrün, hat gerade die letzten drei Felder der untersten Reihe gefüllt, und die ganze unterste Reihe ist hervorgehoben, weil sie gleich verschwindet.",
          caption:
            "Ein Balken aus drei Blöcken (hellgrün) vervollständigt die unterste Reihe, die verschwindet: 3 Punkte für die Blöcke plus 20 für die Linie.",
        },
        {
          type: "p",
          text: "Reihen, Spalten und 3×3-Felder können zusammen verschwinden. Vervollständigst du mit einem Teil mehr als eine, hast du eine **Kombo** gemacht, und die ist viel mehr wert als dieselben Linien einzeln abgeräumt.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              ".........",
              ".......4.",
              ".......44",
              ".........",
              "....5....",
              "...555...",
              "ccc......",
              "ccp..4...",
              "ccpcccccc",
            ],
          },
          alt: "Ein Brett, auf dem ein senkrechter Balken aus zwei Blöcken, in Hellgrün, die letzten Lücken der untersten Reihe und des 3×3-Felds unten links füllt. Beide sind hervorgehoben, weil sie zusammen verschwinden.",
          caption:
            "Ein kleiner Balken vervollständigt die unterste Reihe und das Feld unten links: zwei Linien, 50 Punkte plus 2 für die Blöcke.",
        },
      ],
    },
    {
      heading: "Punkte und Serien",
      blocks: [
        {
          type: "p",
          text: "Jeder gelegte Block bringt 1 Punkt. Linien abzuräumen bringt viel mehr, und noch mehr, wenn sie zusammen verschwinden:",
        },
        {
          type: "table",
          head: ["Von einem Teil abgeräumte Linien", "Punkte"],
          rows: [
            ["1", "20"],
            ["2", "50"],
            ["3", "90"],
            ["4", "140"],
          ],
        },
        {
          type: "p",
          text: "Räumst du mehrere Züge hintereinander ab, baust du eine **Serie** auf. Dein zweiter abräumender Zug zählt ×1,5, der dritte ×2, und es steigt jedes Mal um die Hälfte weiter, bis ×4. Die Serie verzeiht ein bisschen: Du darfst zwischen zwei Abräumzügen bis zu **zwei Teile legen, die nichts abräumen**, aber das dritte beendet sie.",
        },
      ],
    },
    {
      heading: "Wann das Spiel endet",
      blocks: [
        {
          type: "p",
          text: "Es gibt keine Uhr und keine Zuggrenze. Das Spiel endet erst, wenn **keins der Teile in deiner Leiste mehr irgendwo** aufs Brett passt. Schon ein passendes Teil hält dich im Spiel, ein einziges leeres Feld kann dich also retten, wenn ein 1er-Block wartet.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "234.51.46",
              ".44646..5",
              "1.164..26",
              "16.6..6..",
              "...11..35",
              ".4434.4..",
              "..55..54.",
              "3..2.6.41",
              "66.231..4",
            ],
            tray: [["#####"], ["##", "##"], [".#.", "###", ".#."]],
          },
          alt: "Ein zugestelltes Brett mit überall verstreuten Blöcken und nur kleinen Lücken dazwischen. In der Leiste liegen ein Balken aus fünf Blöcken, ein 2×2-Quadrat und eine Plus-Form, und keins davon passt in eine Lücke.",
          caption:
            "Spiel vorbei: viele leere Felder, aber keine gerade Strecke aus fünf, kein freies 2×2 und kein Platz für das Plus.",
        },
        {
          type: "p",
          text: "Deshalb sind verstreute Blöcke gefährlich. Dieses Brett ist nur etwas mehr als halb voll, und trotzdem passt nichts. Hast du auf Leicht dein Zurück noch, hält das Spiel an und lässt dich deinen letzten Zug zurücknehmen, bevor es endet.",
        },
      ],
    },
    {
      heading: "Dein erstes Spiel: ein einfacher Plan",
      blocks: [
        {
          type: "ol",
          items: [
            "**Schau dir alle drei Teile an, bevor du ziehst.** Frag dich, wohin jedes kommt, nicht nur das erste.",
            "**Fang in einer Ecke oder am Rand an.** Teile an der Wand lassen die freie Mitte für große Formen später.",
            "**Leg große Teile zuerst,** solange noch Platz für sie ist, und heb dir kleine zum Lückenfüllen auf.",
            "**Zieh auf Linien, die du bald fertig hast.** Eine Reihe oder ein 3×3-Feld mit ein oder zwei Lücken ist ein Abräumen, das nur darauf wartet.",
            "**Vermeide einzelne eingemauerte Löcher.** Ein Feld mit Blöcken auf allen vier Seiten kann nur ein 1er-Block füllen.",
          ],
        },
        {
          type: "p",
          text: "Blöcke zusammen an den Rändern zu halten und die Mitte frei zu lassen, ist der Kern jeder guten Strategie. Wenn du bereit für Kombos, Serien und Highscores bist, lies die [Block Puzzle Tipps](/de/ratgeber/block-puzzle-tipps/).",
        },
      ],
    },
    {
      heading: "Die Modi auf GameLake",
      blocks: [
        {
          type: "table",
          head: ["Modus", "Teile", "Hilfe", "Ziel"],
          rows: [
            [
              "Leicht",
              "Meist klein; das Spiel versucht, Leisten zu geben, die alle passen",
              "Einmal Zurück",
              "1.000",
            ],
            [
              "Mittel",
              "Größer; das Spiel versucht, dass mindestens eins passt",
              "Keine",
              "1.500",
            ],
            ["Schwer", "Mehr sperrige Formen, mindestens eins passt", "Keine", "1.200"],
            ["Täglich", "Dieselben Teile für alle", "Keine", "1.200"],
          ],
          caption:
            "Erreich das Ziel, um zu gewinnen; das Doppelte bringt zwei Sterne, das Dreifache drei. Zeig's mir funktioniert in jedem Modus.",
        },
        {
          type: "p",
          text: "Die Idee kennst du, wenn du Block Blast oder andere Blockspiele gespielt hast: Formen legen, Linien füllen, Platz schaffen. Die Version auf GameLake nutzt ein 9×9-Brett, auf dem auch die 3×3-Felder als Linien zählen. Bist du dir unsicher, wohin, tippe auf **Zeig's mir**: Hops markiert eine Stelle und erklärt, warum sie gut ist, ob sie eine Linie abräumt, eine fast vollmacht oder ein großes Teil unterbringt, solange noch Platz ist.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie spielt man Block Puzzle?",
      "Zieh die drei Teile aus deiner Leiste auf das 9×9-Brett. Füll eine Reihe, eine Spalte oder ein 3×3-Feld, um es abzuräumen. Das Spiel endet, wenn keins deiner Teile mehr passt.",
    ],
    [
      "Kann man bei Block Puzzle Teile drehen?",
      "Nein. Teile behalten die Form und Ausrichtung, mit der sie kommen, du musst also einen Platz finden, an dem sie so passen.",
    ],
    [
      "Fallen Blöcke nach unten, wenn eine Linie verschwindet?",
      "Nein. Nur die abgeräumte Linie verschwindet; jeder andere Block bleibt, wo er war.",
    ],
    [
      "Wie funktionieren die Punkte bei Block Puzzle?",
      "1 Punkt pro gelegtem Block, 20 Punkte für eine Linie, 50 für zwei auf einmal, 90 für drei und 140 für vier, multipliziert mit deinem Serienbonus.",
    ],
    [
      "Wann endet ein Block-Puzzle-Spiel?",
      "Wenn keins der Teile in deiner Leiste mehr irgendwo aufs Brett passt. Es gibt keine Uhr.",
    ],
    [
      "Was zählt als Linie?",
      "Eine volle Reihe, eine volle Spalte oder ein volles 3×3-Feld. Alle drei verschwinden auf dieselbe Weise.",
    ],
  ],
  related: [
    "block-puzzle-tips",
    "how-to-play-water-sort-puzzle",
    "how-to-play-sudoku",
  ],
};

export default article;
