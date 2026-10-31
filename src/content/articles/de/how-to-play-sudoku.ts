import type { TranslatedArticle } from "../types";
import { PUZZLE } from "../en/how-to-play-sudoku";

const cells = (pred: (r: number, c: number) => boolean) => {
  const out: string[] = [];
  for (let r = 0; r < 9; r++)
    for (let c = 0; c < 9; c++) if (pred(r, c)) out.push(`${r},${c}`);
  return out;
};
const empty = (r: number, c: number) => PUZZLE[r * 9 + c] === ".";

const article: TranslatedArticle = {
  source: "how-to-play-sudoku",
  slug: "sudoku-loesen-fuer-anfaenger",
  game: "sudoku",
  title: "Sudoku lösen für Anfänger: Regeln und erste Techniken",
  seoTitle: "Sudoku lösen für Anfänger: Regeln und Tipps | GameLake",
  description:
    "Die Sudoku Regeln in einem Satz, dann die zwei Techniken, mit denen du leichte Rätsel löst: Scannen und Einer. Mit Beispielen und Tipps zum Besserwerden.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Ein Sudoku ist ein 9×9-Gitter, das in neun 3×3-Blöcke aufgeteilt ist. Füll die leeren Felder so aus, dass **jede Zeile, jede Spalte und jeder 3×3-Block die Zahlen 1 bis 9 genau einmal enthält**. Rechnen musst du dabei nicht, und raten auch nicht: Jede Zahl lässt sich aus den vorhandenen ableiten. Fang bei den Zeilen, Spalten und Blöcken an, die am vollsten sind.",
  sections: [
    {
      heading: "Die Sudoku Regeln",
      blocks: [
        {
          type: "p",
          text: "Diese eine Regel ist schon alles. Ein paar Begriffe, die dir in jeder Anleitung begegnen:",
        },
        {
          type: "table",
          head: ["Begriff", "Bedeutung"],
          rows: [
            ["Feld", "Ein Kästchen des Gitters. Es gibt 81 davon."],
            ["Zeile / Spalte", "Eine waagerechte / senkrechte Linie aus 9 Feldern."],
            ["Block", "Einer der neun 3×3-Bereiche, durch dickere Linien abgegrenzt."],
            [
              "Vorgaben",
              "Die Zahlen, die zu Beginn schon dastehen. Du kannst sie nicht ändern.",
            ],
            [
              "Kandidaten (Notizen)",
              "Kleine Bleistiftnotizen für die Zahlen, die in einem Feld noch möglich sind.",
            ],
          ],
        },
        {
          type: "p",
          text: "Ein richtiges Sudoku hat **genau eine Lösung**, deshalb musst du nie raten. Die Zahlen sind nur Symbole: Du könntest genauso mit neun Buchstaben oder Farben spielen, und es würde sich nichts ändern.",
        },
        {
          type: "diagram",
          diagram: { kind: "sudoku", grid: PUZZLE },
          alt: "Ein 9×9-Sudoku mit 30 Vorgaben. Dickere Linien teilen es in neun 3×3-Blöcke.",
          caption:
            "Das Beispielrätsel in diesem Ratgeber. Am Ende muss jede Zeile, Spalte und jeder Block 1 bis 9 je einmal enthalten.",
        },
      ],
    },
    {
      heading: "Technik 1: einen Block nach einer Zahl absuchen",
      blocks: [
        {
          type: "p",
          text: "Mit dieser Technik löst du die meisten leichten Rätsel. Sie heißt **Scannen** oder Kreuzschraffur. Wähle eine Zahl und einen Block, in dem sie noch fehlt. Dann schau entlang der Zeilen und Spalten, die durch den Block laufen: Wo diese Zahl schon steht, scheidet die ganze Linie aus. Bleibt im Block nur ein leeres Feld übrig, gehört die Zahl dorthin.",
        },
        {
          type: "p",
          text: "Nimm den Block oben in der Mitte und die Zahl 7. In Zeile 2 steht eine 7 (ganz links), also kann die 7 nicht in diese Zeile des Blocks. Weiter unten steht eine 7 in der mittleren Spalte und eine weitere unten in der linken Spalte des Blocks. Damit scheidet jedes leere Feld bis auf eines aus.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            shade: cells((r, c) => r < 3 && c >= 3 && c < 6 && empty(r, c)),
            lines: [
              ["1,0", "1,5"],
              ["5,4", "2,4"],
              ["8,3", "2,3"],
            ],
            highlight: ["2,5"],
            answer: { "2,5": "7" },
          },
          alt: "Der Block oben in der Mitte ist eingefärbt. Linien von den 7en in Zeile 2, Spalte 5 und Spalte 4 schließen jedes leere Feld dieses Blocks aus außer dem unten rechts, wo eine grüne 7 eingetragen ist.",
          caption:
            "Scannen nach der 7 im Block oben in der Mitte: Drei vorhandene 7en (gestrichelte Linien) lassen ein Feld übrig, also kommt die 7 dorthin.",
        },
        {
          type: "tip",
          text: "Geh die Zahlen der Reihe nach durch, von 1 bis 9, und scanne jeden Block. Dann fang von vorn an: Jede Zahl, die du einträgst, kann eine weitere freischalten.",
        },
      ],
    },
    {
      heading: "Technik 2: die letzte mögliche Zahl in einem Feld",
      blocks: [
        {
          type: "p",
          text: "Manchmal ist es einfacher, bei einem Feld anzufangen statt bei einer Zahl. Schau dir alles in seiner Zeile, seiner Spalte und seinem Block an. Stehen dort schon acht verschiedene Zahlen, passt nur noch die neunte. Das nennt man einen **nackten Einer**.",
        },
        {
          type: "p",
          text: "Das mittlere Feld des Rätsels ist ein gutes Beispiel. In seiner Zeile stehen 1, 2, 3, 4, 8 und 9. Seine Spalte bringt 6 und 7 dazu. Es fehlt nur die 5, also ist das mittlere Feld eine 5.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            shade: cells(
              (r, c) =>
                r === 4 || c === 4 || (r >= 3 && r < 6 && c >= 3 && c < 6),
            ),
            highlight: ["4,4"],
            answer: { "4,4": "5" },
          },
          alt: "Zeile, Spalte und Block des mittleren Feldes sind eingefärbt. Zusammen enthalten sie jede Zahl außer der 5, also kommt eine grüne 5 in die Mitte.",
          caption:
            "Das mittlere Feld sieht in seiner Zeile, Spalte und seinem Block die 1, 2, 3, 4, 6, 7, 8 und 9. Nur die 5 passt.",
        },
      ],
    },
    {
      heading: "Technik 3: Was fehlt in einer Zeile?",
      blocks: [
        {
          type: "p",
          text: "Hat eine Zeile, Spalte oder ein Block nur noch wenige Lücken, schreib auf, was fehlt, und prüf jede Lücke. In der obersten Zeile des Beispiels fehlen 1, 7, 8 und 9. Notier, was in jedem leeren Feld möglich ist, und du wirst sehen, dass **die 1 nur in eines davon passt**. Sie gehört also dorthin, obwohl dieses Feld auch andere Möglichkeiten hat. Das ist ein **versteckter Einer**.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            window: { r: 0, c: 0, h: 1, w: 9 },
            notes: { "0,2": "89", "0,6": "179", "0,7": "78", "0,8": "789" },
            highlight: ["0,6"],
          },
          alt: "Die oberste Zeile des Rätsels mit eingetragenen Kandidaten: 8 oder 9 im dritten Feld, 1, 7 oder 9 im siebten, 7 oder 8 im achten und 7, 8 oder 9 im letzten. Nur das siebte Feld kann eine 1 aufnehmen.",
          caption:
            "Die oberste Zeile braucht 1, 7, 8 und 9. Nur das markierte Feld kann die 1 aufnehmen.",
        },
      ],
    },
    {
      heading: "Eine Schritt-für-Schritt-Methode für Anfänger",
      blocks: [
        {
          type: "ol",
          items: [
            "**Fang dort an, wo am meisten los ist.** Such die Zeile, Spalte oder den Block mit den meisten Vorgaben. Weniger Lücken heißt weniger Möglichkeiten.",
            "**Scanne die Zahlen 1 bis 9** durch alle neun Blöcke (Technik 1). Trag jede Zahl ein, bei der du dir sicher bist.",
            "**Prüf fast volle Linien.** Bei jeder Zeile, Spalte oder jedem Block mit zwei oder drei Lücken schreib auf, was fehlt (Technik 3).",
            "**Prüf einzelne Felder** in vollen Bereichen (Technik 2).",
            "**Wiederhol das Ganze.** Jede Zahl, die du einträgst, liefert neue Informationen, also geh nochmal rum.",
            "**Wenn nichts mehr geht,** trag Kandidaten ein und such nach Paaren. Dort setzen die [Sudoku Lösungsstrategien](/de/ratgeber/sudoku-loesungsstrategien/) an.",
          ],
        },
      ],
    },
    {
      heading: "So wirst du besser im Sudoku",
      blocks: [
        {
          type: "ul",
          items: [
            "**Rate nie.** Kannst du eine Zahl nicht beweisen, lass das Feld leer. Ein falscher Rateversuch kann den Rest des Gitters verderben, ohne dass du es merkst.",
            "**Nutze Notizen bei schwereren Rätseln,** aber erst, wenn die leichten Zahlen stehen. Jedes Feld zu früh zu notieren ist langsam und versteckt die offensichtlichen Züge.",
            "**Halte deine Notizen ordentlich.** Jedes Mal, wenn du eine Zahl einträgst, streich sie aus den Notizen in ihrer Zeile, Spalte und ihrem Block.",
            "**Spiel jeden Tag ein bisschen.** Ein Tagesrätsel ist eine gute Gewohnheit: Das tägliche Sudoku auf GameLake ist für alle gleich, und deine Serie wächst mit jedem Tag, an dem du es löst.",
            "**Steig eine Stufe auf, wenn Leicht sich schnell anfühlt.** Auf GameLake lässt sich Leicht mit Einern lösen, Mittel braucht Paare, und Schwer verlangt Block-Linien-Techniken. So bringt dir jede Stufe die nächste Idee bei.",
            "**Nutze Tipps zum Lernen, nicht zum Fertigwerden.** Die Tipps auf GameLake erklären den nächsten logischen Schritt, statt einfach eine Zahl einzutragen.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Was sind die Grundregeln von Sudoku?",
      "Füll das 9×9-Gitter so aus, dass jede Zeile, jede Spalte und jeder 3×3-Block die Zahlen 1 bis 9 genau einmal enthält.",
    ],
    [
      "Muss man für Sudoku gut in Mathe sein?",
      "Nein. Sudoku nutzt Zahlen nur als Symbole. Es wird nichts zusammengezählt; es ist reine Logik.",
    ],
    [
      "Wo fängt man als Anfänger bei Sudoku an?",
      "In der vollsten Zeile, Spalte oder dem vollsten Block. Scanne jede Zahl von 1 bis 9 durch die Blöcke und trag jede ein, die nur in ein Feld passt.",
    ],
    [
      "Wie viele Zahlen braucht ein Sudoku für genau eine Lösung?",
      "Mindestens 17 Vorgaben. Eine 2012 abgeschlossene Computersuche hat bewiesen, dass kein Standard-Sudoku mit 16 oder weniger Vorgaben eine eindeutige Lösung hat. Die meisten Rätsel, die dir begegnen, haben deutlich mehr.",
    ],
    [
      "Darf man bei Sudoku raten?",
      "Versuch es zu vermeiden. Ein gut gemachtes Sudoku lässt sich immer logisch lösen, und ein falscher Tipp kann das Gitter verderben. Auf GameLake kostet eine falsche Zahl außerdem eines deiner drei Leben.",
    ],
  ],
  related: [
    "sudoku-when-stuck",
    "how-to-win-minesweeper",
    "how-to-solve-nonograms",
  ],
};

export default article;
