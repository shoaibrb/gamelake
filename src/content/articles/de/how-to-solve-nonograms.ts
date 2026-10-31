import type { TranslatedArticle } from "../types";

const heartRows = ["1 1", "5", "5", "3", "1"];
const heartCols = ["2", "4", "4", "4", "2"];

const article: TranslatedArticle = {
  source: "how-to-solve-nonograms",
  slug: "nonogramm-loesen",
  game: "nonograms",
  title: "Nonogramme lösen: Anleitung für Anfänger",
  seoTitle: "Nonogramm lösen: Anleitung mit Bildern | GameLake",
  description:
    "Nonogramme Schritt für Schritt lösen: wie die Zahlen funktionieren, der Überlappungstrick, volle Linien, unerreichbare Felder, Ränder und fertige Linien.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Um ein Nonogramm zu lösen, arbeitest du immer eine Zeile oder Spalte ab und markierst nur Felder, die du beweisen kannst. Fang mit Linien an, deren Zahlen die ganze Linie füllen, und nutze dann die **Überlappung**: Schieb jeden Block so weit nach links und so weit nach rechts wie möglich und füll die Felder, die er beide Male abdeckt. Kreuz Felder an, die kein Block erreichen kann, und wechsle zwischen Zeilen und Spalten, bis das Bild erscheint.",
  sections: [
    {
      heading: "So funktionieren die Zahlen im Nonogramm",
      blocks: [
        {
          type: "p",
          text: "Ein Nonogramm ist ein Gitter mit Zahlen neben jeder Zeile und über jeder Spalte. Jede Zahl ist ein **Block** gefüllter Felder in dieser Linie, der Reihe nach. „3 1“ heißt: ein Block aus 3, dann mindestens ein leeres Feld, dann ein Block aus 1. Eine 0 bedeutet, dass die ganze Linie leer ist. Füll jede Linie passend zu ihren Zahlen, und ein Pixelbild erscheint.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: [".#.#.", "#####", "#####", ".###.", "..#.."],
            rowClues: heartRows,
            colClues: heartCols,
          },
          alt: "Ein gelöstes 5×5-Nonogramm, das ein Herz zeigt. Zeilenzahlen von oben: 1 1, 5, 5, 3, 1. Spaltenzahlen von links: 2, 4, 4, 4, 2.",
          caption:
            "Ein gelöstes 5×5-Nonogramm: Die Zahlen beschreiben ein Herz. Am Ende lösen wir es Schritt für Schritt.",
        },
        {
          type: "p",
          text: "Die Rätsel wurden Ende der 1980er-Jahre in Japan erfunden, von Non Ishida und unabhängig davon vom Rätselautor Tetsuya Nishio. Der Name Nonogramm setzt sich aus „Non“ und „Diagramm“ zusammen, und du findest sie auch unter Namen wie Griddler, Hanjie, Logical, Malen nach Zahlen oder Picross.",
        },
      ],
    },
    {
      heading: "Technik 1: Linien, die genau aufgehen",
      blocks: [
        {
          type: "p",
          text: "Zähl die Zahlen zusammen, plus eine Lücke zwischen je zwei Blöcken. Entspricht die Summe der Länge der Linie, gibt es nur eine Möglichkeit, und du kannst die ganze Linie auf einmal füllen. Eine Zahl, die der Länge der Linie entspricht (wie eine 5 in einer Zeile mit 5 Feldern), ist der einfachste Fall.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["++++*+++++"],
            rowClues: ["4 5"],
          },
          alt: "Eine Zeile mit 10 Feldern und den Zahlen 4 5: Die ersten vier Felder sind gefüllt, das fünfte ist angekreuzt und die letzten fünf sind gefüllt.",
          caption:
            "4 + 1 Lücke + 5 = 10, also steht diese Zeile mit 10 Feldern sofort fest.",
        },
      ],
    },
    {
      heading: "Technik 2: Die Überlappung",
      blocks: [
        {
          type: "p",
          text: "Das ist der nützlichste Trick bei Nonogrammen. Schieb einen Block so weit wie möglich an ein Ende, dann so weit wie möglich ans andere. Jedes Feld, das er **beide Male** abdeckt, muss gefüllt sein, egal wo der Block wirklich liegt.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["aaaaaaa...", "...aaaaaaa", "...++++..."],
            rowClues: ["links", "rechts", "7"],
          },
          alt: "Drei Zeilen mit je 10 Feldern. Die erste zeigt einen Block aus 7 ganz nach links geschoben, die zweite denselben Block ganz nach rechts, und in der dritten sind die mittleren 4 Felder gefüllt, die beide Male abgedeckt werden.",
          caption:
            "Eine 7 in einer Zeile mit 10 Feldern: Ob links oder rechts, sie deckt immer die mittleren 4 Felder ab.",
        },
        {
          type: "p",
          text: "So rechnest du es schnell aus: Die Überlappung ist die Zahl minus der übrigen freien Felder. Hier sind es 10 − 7 = 3 freie Felder, also stehen 7 − 3 = 4 Felder sicher fest. Jeder Block, der größer ist als die halbe Linie, bringt dir schon auf einer leeren Linie etwas.",
        },
        {
          type: "p",
          text: "Das klappt auch mit mehreren Blöcken. Schieb sie alle nach links, mit je einer Lücke dazwischen, dann alle nach rechts, und vergleich jeden Block mit sich selbst:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["aaa.aaaa..", "..aaa.aaaa", "..+...++.."],
            rowClues: ["links", "rechts", "3 4"],
          },
          alt: "Drei Zeilen mit je 10 Feldern. Blöcke aus 3 und 4, erst nach links geschoben, dann nach rechts. Im Ergebnis sind Feld 3 (beide Male von der 3 abgedeckt) und die Felder 7 und 8 (beide Male von der 4 abgedeckt) gefüllt.",
          caption:
            "Zahlen 3 4 in einer Zeile mit 10 Feldern: Die 3 deckt immer Feld 3 ab, die 4 immer die Felder 7 und 8.",
        },
        {
          type: "tip",
          text: "Vergleich einen Block nur mit **sich selbst**. Wo die nach rechts geschobene 3 die nach links geschobene 4 überlappt, ist nichts bewiesen, denn das sind verschiedene Blöcke.",
        },
      ],
    },
    {
      heading: "Technik 3: Felder ankreuzen, die kein Block erreicht",
      blocks: [
        {
          type: "p",
          text: "Sobald eine Linie ein paar gefüllte Felder hat, können die Blöcke nicht mehr so frei rutschen. Überleg, wie weit jeder Block noch reicht; jedes Feld außerhalb der Reichweite aller Blöcke muss leer sein, also kreuz es an.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["*...#...**"],
            rowClues: ["4"],
          },
          alt: "Eine Zeile mit 10 Feldern und der Zahl 4. Feld 5 ist schon gefüllt. Feld 1 und die Felder 9 und 10 sind angekreuzt; die vier Felder links und rechts von Feld 5 sind noch offen.",
          caption:
            "Die einzelne 4 muss das gefüllte Feld enthalten, reicht also höchstens 3 Felder zu jeder Seite. Die Felder 1, 9 und 10 fallen weg.",
        },
      ],
    },
    {
      heading: "Technik 4: Vom Rand aus festlegen",
      blocks: [
        {
          type: "p",
          text: "Ein gefülltes Feld am Rand des Gitters (oder direkt neben einem angekreuzten Feld) kann nur der **Anfang des ersten Blocks** sein. Damit steht der ganze Block fest, und das Feld danach muss leer sein.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["#++*......"],
            rowClues: ["3 2"],
          },
          alt: "Eine Zeile mit 10 Feldern und den Zahlen 3 2. Das erste Feld ist gefüllt, also werden die Felder 2 und 3 gefüllt, um die 3 zu vervollständigen, und Feld 4 wird angekreuzt.",
          caption:
            "Das erste Feld ist gefüllt, also muss die 3 dort beginnen: zwei weitere füllen und das nächste Feld ankreuzen.",
        },
        {
          type: "p",
          text: "Ein gefülltes Feld nahe am Rand funktioniert ähnlich. In einer Zeile, deren erste Zahl eine 3 ist, bedeutet ein gefülltes zweites Feld, dass die 3 auch das dritte Feld abdecken muss, weil der Block nicht weiter links als am Rand beginnen kann.",
        },
      ],
    },
    {
      heading: "Technik 5: Fertige Blöcke und fertige Linien",
      blocks: [
        {
          type: "ul",
          items: [
            "**Ein fertiger Block bekommt auf jeder Seite ein Kreuz.** Ist ein Block schon so lang wie seine Zahl, müssen die Felder direkt davor und danach leer sein.",
            "**Eine fertige Linie wird angekreuzt.** Sind alle Blöcke einer Linie gezeichnet, ist jedes andere Feld darin leer. Auf GameLake schaltest du **Auto-✕** ein, und das Spiel kreuzt sie für dich an.",
            "**Eine 0 leert die ganze Linie.** Kreuz jedes Feld an.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["**#**##***"],
            rowClues: ["1 2"],
          },
          alt: "Eine Zeile mit 10 Feldern und den Zahlen 1 2. Die 1 und die 2 sind schon gefüllt, deshalb ist jedes andere Feld angekreuzt.",
          caption:
            "Die 1 und die 2 sind beide gezeichnet, also ist der Rest der Zeile leer.",
        },
        {
          type: "p",
          text: "Kreuze sind genauso wichtig wie gefüllte Felder. Jedes Kreuz verkürzt den Platz, in dem ein Block rutschen kann, und das fließt direkt in die Überlappungs- und Reichweitentechniken für die Linien ein, die es kreuzen.",
        },
      ],
    },
    {
      heading: "Alles zusammen: ein 5×5-Herz lösen",
      blocks: [
        {
          type: "p",
          text: "Hier ist das Herz von oben, gelöst nur mit den Techniken von oben und im Wechsel zwischen Zeilen und Spalten:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "nonogram",
                rows: [".....", "+++++", "+++++", "..+..", "....."],
                rowClues: heartRows,
                colClues: heartCols,
                focusRows: [1, 2, 3],
              },
              alt: "Schritt 1: Die Zeilen 2 und 3 sind ganz gefüllt, und das mittlere Feld von Zeile 4 ist gefüllt.",
              caption:
                "1. Zeilen: Die zwei 5en füllen ihre Zeilen, und die Überlappung der 3 liefert das mittlere Feld von Zeile 4.",
            },
            {
              diagram: {
                kind: "nonogram",
                rows: ["*...*", "#####", "#####", "*+#+*", "*...*"],
                rowClues: heartRows,
                colClues: heartCols,
                focusCols: [0, 1, 3, 4],
              },
              alt: "Schritt 2: Die äußeren Spalten sind fertig, also werden ihre übrigen Felder angekreuzt. Die 4en in Spalte 2 und 4 füllen Zeile 4.",
              caption:
                "2. Spalten: Die äußeren 2en sind fertig, also kreuz den Rest an. Die 4en in Spalte 2 und 4 müssen Zeile 4 abdecken.",
            },
            {
              diagram: {
                kind: "nonogram",
                rows: ["x+*+x", "#####", "#####", "x###x", "x...x"],
                rowClues: heartRows,
                colClues: heartCols,
                focusRows: [0],
              },
              alt: "Schritt 3: In der obersten Zeile sind beide Enden angekreuzt, also muss 1 1 in die Felder 2 und 4 mit einer Lücke in der Mitte.",
              caption:
                "3. Zeilen: In der obersten Zeile bleiben nur drei Felder für 1 1, also: gefüllt, Lücke, gefüllt.",
            },
            {
              diagram: {
                kind: "nonogram",
                rows: ["x#x#x", "#####", "#####", "x###x", "x*+*x"],
                rowClues: heartRows,
                colClues: heartCols,
                focusCols: [1, 2, 3],
              },
              alt: "Schritt 4: Die 4 der mittleren Spalte muss bis in die unterste Zeile reichen, und die unteren Felder der Spalten 2 und 4 werden angekreuzt. Das Herz ist fertig.",
              caption:
                "4. Spalten: Die mittlere 4 muss bis in die unterste Zeile reichen; Spalte 2 und 4 sind fertig. Gelöst!",
            },
          ],
        },
      ],
    },
    {
      heading: "Nonogramme lösen auf GameLake",
      blocks: [
        {
          type: "p",
          text: "Jedes Nonogramm auf GameLake wurde von einem Lösungsprogramm geprüft: Es hat eine einzige Lösung, die du **Linie für Linie** erreichst, nur mit Überlegungen wie in diesem Ratgeber, du musst also nie raten. Wähle **Leicht** (5×5 bis 8×8), **Mittel** (10×10), **Schwer** (15×15) oder das **Tagesbild**, ein 10×10.",
        },
        {
          type: "ul",
          items: [
            "Tippe auf ein Feld, um es zu füllen, oder wische über eine Linie, um mehrere zu füllen. Wechsle zu ✕ oder halte gedrückt, um Felder anzukreuzen.",
            "Leicht, Mittel und das Tagesbild zeigen ein falsches Feld sofort an; Mittel und das Tagesbild geben dir drei Leben. Schwer prüft nichts, bis das Bild stimmt, also nutze Kreuze, um den Überblick zu behalten.",
            "Du steckst fest? **Zeig's mir** markiert die nächsten Felder, die du herausfinden kannst, und sagt dir warum, mit denselben Begriffen wie oben: eine Linie, die genau aufgeht, die Überlappung (bei einer 7 in einer Zeile mit 10 Feldern: „Egal wo sie beginnt, die mittleren 4 müssen gefüllt sein“), Felder, die kein Block erreicht, ein Block, der nur an eine Stelle passt, oder eine fertige Linie zum Ankreuzen.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Wie löst man ein Nonogramm?",
      "Arbeite immer eine Linie ab. Füll Linien, deren Zahlen die ganze Länge ausfüllen, nutze bei großen Zahlen den Überlappungstrick, kreuz Felder an, die kein Block erreicht, und wechsle ständig zwischen Zeilen und Spalten.",
    ],
    [
      "Wo fängt man bei einem Nonogramm an?",
      "Bei den größten Zahlen und den Linien, die genau aufgehen, etwa eine 5 in einer Zeile mit 5 Feldern oder 4 5 in einer Zeile mit 10. Sie liefern dir Felder auf einem leeren Gitter.",
    ],
    [
      "Muss man bei Nonogrammen raten?",
      "Bei einem gut gemachten Rätsel nicht. Jedes Nonogramm auf GameLake lässt sich Linie für Linie logisch lösen und hat eine einzige Lösung.",
    ],
    [
      "Was bedeutet eine 0 im Nonogramm?",
      "Diese Linie hat überhaupt keine gefüllten Felder, du kannst also jedes Feld darin ankreuzen.",
    ],
    [
      "Wie heißen Nonogramme noch?",
      "Griddler, Hanjie, Logical und Malen nach Zahlen sind andere Namen für dieselbe Art von Bilderlogikrätsel.",
    ],
    [
      "Wer hat Nonogramme erfunden?",
      "Non Ishida und Tetsuya Nishio, unabhängig voneinander, Ende der 1980er-Jahre in Japan. Der Name kommt von „Non“ und „Diagramm“.",
    ],
  ],
  related: [
    "nonogram-techniques",
    "how-to-play-sudoku",
    "how-to-win-minesweeper",
  ],
};

export default article;
