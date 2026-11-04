import type { TranslatedArticle } from "../types";

/*
 * Diagrams copied verbatim from the English guide (each checked there by brute force).
 */

const article: TranslatedArticle = {
  source: "minesweeper-patterns",
  slug: "minesweeper-muster",
  game: "minesweeper",
  title: "Minesweeper Muster: 1-2-1, 1-2-2-1 und mehr",
  seoTitle: "Minesweeper Muster: 1-2-1, 1-2-2-1 und mehr | GameLake",
  description:
    "Ein Spickzettel der Minesweeper Muster mit Bildern: 1-2, 1-2-1, 1-2-2-1, 1-1 von der Wand, Flaggen abziehen für versteckte Muster und die Falle 1-2-2-2-1.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Minesweeper Muster sind Abkürzungen, um benachbarte Zahlen entlang einer geraden Linie geschlossener Felder zu lesen. **1-2-1** heißt: Minen an beiden 1en und ein sicheres Feld an der 2; **1-2-2-1** heißt: Minen an beiden 2en und sichere Felder an den 1en. Zieh zuerst markierte Minen von einer Zahl ab, dann wird aus vielen kniffligen Rändern eines dieser Muster.",
  sections: [
    {
      heading: "So nutzt du diesen Spickzettel",
      blocks: [
        {
          type: "p",
          text: "Muster liest man entlang eines **Rands**: einer geraden Reihe von Zahlen mit einer geraden Linie geschlossener Felder daneben. In jedem Bild unten sind die umrandeten Zahlen die, die das Ergebnis beweisen, ein oranger Stachelmarker ist ein Feld, das eine Mine sein **muss**, und ein grüner Haken ein Feld, das sicher sein **muss**. Wenn eine Bildunterschrift nichts anderes sagt, zeigt das Bild einen kurzen Ausschnitt eines längeren Rands, das Spielfeld geht also an beiden Enden weiter.",
        },
        {
          type: "p",
          text: "Bist du neu beim Zahlenlesen, Markieren und Chording, fang mit den [Minesweeper Tricks](/de/ratgeber/minesweeper-tricks/) an. Diese Seite ist der Spickzettel, den du neben dem Spielfeld offen hast.",
        },
        {
          type: "table",
          head: ["Muster", "Was es dir sagt"],
          rows: [
            [
              "1-2",
              "Das Feld, das nur die 2 berührt, ist eine Mine; das Feld, das nur die 1 berührt, ist sicher.",
            ],
            [
              "1-2-1",
              "Minen an beiden 1en, das Feld an der 2 ist sicher.",
            ],
            [
              "1-2-2-1",
              "Minen an beiden 2en, die Felder an den 1en sind sicher.",
            ],
            [
              "1-1 von der Wand",
              "Vom Rand des Spielfelds aus ist das dritte Feld sicher.",
            ],
            [
              "Erst die Flaggen",
              "Zieh markierte Minen ab: Ein 2-3-2 neben einer Flagge kann ein verkleidetes 1-2-1 sein.",
            ],
            [
              "1-2-2-2-1",
              "Nur das mittlere Feld steht fest (eine Mine); der Rest braucht andere Zahlen.",
            ],
          ],
          caption:
            "Jedes Muster funktioniert auch gedreht oder auf dem Kopf, solange der Rand gerade ist.",
        },
      ],
    },
    {
      heading: "1-2: die Regel hinter jedem Muster",
      blocks: [
        {
          type: "p",
          text: "Nimm eine 1 und eine 2 nebeneinander am Rand. Jede berührt drei geschlossene Felder, und **zwei davon teilen sie sich**. Die 1 erlaubt höchstens eine Mine in diesen gemeinsamen Feldern, also muss die 2 ihre zweite Mine in dem Feld finden, das nur sie berührt. Dieselbe 1 hat ihre einzige Mine irgendwo im gemeinsamen Paar, also ist das Feld, das nur die 1 berührt, sicher.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["##S##M#", "1111211", "......."],
            focus: ["1,3", "1,4"],
          },
          alt: "Ein Rand aus geschlossenen Feldern über den Zahlen 1, 1, 1, 1, 2, 1, 1. Die umrandete 1 und 2 teilen sich zwei geschlossene Felder. Das Feld rechts oberhalb der 2 ist als Mine markiert und das Feld links oberhalb der 1 als sicher.",
          caption:
            "Lies die umrandete 1-2: Das ferne Feld der 2 ist eine Mine, das ferne Feld der 1 ist sicher.",
        },
        {
          type: "p",
          text: "Jedes andere Muster auf dieser Seite ist dieser Vergleich zweimal, einmal von jedem Ende. Triffst du auf eine Form, die auf keiner Liste steht, mach dasselbe: Nimm zwei benachbarte Zahlen, such die Felder, die nur eine von beiden berührt, und frag dich, wie viele Minen jedes enthalten muss.",
        },
      ],
    },
    {
      heading: "1-2-1: Minen neben den 1en",
      blocks: [
        {
          type: "p",
          text: "Lies die 1-2-Regel von links und dann von rechts. Jedes 1-2-Paar setzt eine Mine auf die abgewandte Seite der 2, die Minen landen also neben den beiden 1en. Die 2 hat jetzt beide Minen, deshalb ist das Feld direkt an ihr sicher, und jede 1 ist erfüllt, also sind auch die äußeren Felder sicher.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#SMSMS#", "1112111", "......."],
            focus: ["1,2", "1,3", "1,4"],
          },
          alt: "Ein Rand aus geschlossenen Feldern über den Zahlen 1, 1, 1, 2, 1, 1, 1. Um das umrandete 1-2-1 sind die Felder an jeder 1 Minen, und die Felder an der 2 und direkt außerhalb des Musters sind sicher.",
          caption:
            "1-2-1 gelöst: zwei Minen, drei sichere Felder, aus drei Zahlen.",
        },
      ],
    },
    {
      heading: "1-2-2-1: Minen neben den 2en",
      blocks: [
        {
          type: "p",
          text: "Nimm eine 2 dazu, und die Antwort dreht sich um. Das linke 1-2-Paar setzt eine Mine an die zweite 2; das rechte Paar eine an die erste 2. **Beide Minen liegen also an den 2en**, und die 1en, die schon erfüllt sind, machen die Felder neben sich sicher.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#SSMMSS#", "11122111", "........"],
            focus: ["1,2", "1,3", "1,4", "1,5"],
          },
          alt: "Ein Rand aus geschlossenen Feldern über den Zahlen 1, 1, 1, 2, 2, 1, 1, 1. Um das umrandete 1-2-2-1 sind die zwei Felder an den 2en Minen, und die zwei Felder auf jeder Seite sind sicher.",
          caption:
            "1-2-2-1 gelöst: Minen an den 2en, vier sichere Felder drumherum.",
        },
        {
          type: "tip",
          text: "Eine einfache Eselsbrücke für beide: Bei 1-2-1 liegen die Minen unter den **1en**, bei 1-2-2-1 unter den **2en**.",
        },
      ],
    },
    {
      heading: "1-1 von der Wand",
      blocks: [
        {
          type: "p",
          text: "Eine Zahl am Rand des Spielfelds berührt weniger Felder, und das macht sie stark. Eine 1 ganz am Ende berührt nur zwei geschlossene Felder. Die 1 daneben berührt dieselben zwei plus eins mehr. Ihre Mine liegt schon in den ersten beiden, also ist **das dritte Feld sicher**. Deck es auf, und die neue Zahl klärt meist die ganze Ecke.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["##S###", "111111", "......"],
            focus: ["1,0", "1,1"],
          },
          alt: "Der linke Rand des Spielfelds. Oben laufen geschlossene Felder über einer Reihe aus 1en. Die ersten beiden 1en sind umrandet, und das dritte geschlossene Feld vom Rand aus ist als sicher markiert.",
          caption:
            "Die linke Seite dieses Bildes ist der Rand des Spielfelds: Das 1-1 daran macht das dritte Feld sicher.",
        },
        {
          type: "p",
          text: "Dasselbe passiert neben jedem aufgedeckten Feld, nicht nur am Rand des Spielfelds: Entscheidend ist, dass die erste Zahl nur zwei geschlossene Felder berührt.",
        },
      ],
    },
    {
      heading: "Erst die Flaggen: verkleidete Muster",
      blocks: [
        {
          type: "p",
          text: "Echte Spielfelder sind unordentlicher als Spickzettel. Zahlen an einem Rand berühren oft auch eine Mine, die du auf der anderen Seite schon gefunden hast. Bevor du nach einem Muster suchst, **zieh die Flaggen ab**: Eine 3, die eine Flagge berührt, ist für die übrigen Felder eigentlich eine 2. Das nennt man oft **Reduktion**, und so tauchen ständig versteckte Muster auf.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["##SMSMS##", "111232111", "...1F1..."],
            focus: ["1,3", "1,4", "1,5"],
          },
          alt: "Ein Rand aus geschlossenen Feldern über den Zahlen 1, 1, 1, 2, 3, 2, 1, 1, 1, mit einer markierten Mine direkt unter der 3. Das umrandete 2-3-2 berührt jeweils die Flagge; zieht man sie ab, liest es sich als 1-2-1, also sind die Felder über den 2en Minen und die Felder über der 3 und daneben sicher.",
          caption:
            "Das umrandete 2-3-2 berührt jeweils die Flagge darunter. Zieh sie ab, und es liest sich als 1-2-1.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#SSMMSS#", "11233111", "..1F1..."],
            focus: ["1,2", "1,3", "1,4", "1,5"],
          },
          alt: "Ein Rand über den Zahlen 1, 1, 2, 3, 3, 1, 1, 1, mit einer markierten Mine unter der ersten 3. Das umrandete 2-3-3-1: Die ersten drei berühren jeweils die Flagge, lesen sich also als 1-2-2-1, und das setzt die Minen an die 3en.",
          caption:
            "Hier berührt die Flagge die 2 und beide 3en, aber nicht die letzte 1: Aus 2-3-3-1 wird 1-2-2-1.",
        },
        {
          type: "p",
          text: "Prüf, welche Zahlen die Flagge wirklich berührt. Im zweiten Bild liegt die letzte 1 zu weit weg, sie behält also ihren Wert; nur die ersten drei Zahlen sinken um eins.",
        },
      ],
    },
    {
      heading: "1-2-2-2-1: das Muster, das nur halb aufgeht",
      blocks: [
        {
          type: "p",
          text: "Nicht jede Form liefert eine vollständige Antwort. Ein 1-2-2-2-1 an einem geraden Rand hat genau zwei Möglichkeiten, seine Minen zu verteilen, und die stimmen nur bei drei Feldern überein: Das Feld an der **mittleren 2 ist immer eine Mine**, und die Felder hinter beiden Enden des Musters sind immer sicher. Die anderen vier Felder gehören paarweise zusammen: Entweder sind das zweite und fünfte Minen oder das dritte und sechste.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["S##M##S", "1122211", "......."],
            focus: ["1,1", "1,2", "1,3", "1,4", "1,5"],
          },
          alt: "Ein Rand aus geschlossenen Feldern über den Zahlen 1, 1, 2, 2, 2, 1, 1. Um das umrandete 1-2-2-2-1 ist das Feld an der mittleren 2 eine Mine, die zwei Felder direkt außerhalb des Musters sind sicher, und die vier Felder dazwischen bleiben geschlossen, weil sie noch nicht entschieden werden können.",
          caption:
            "Nur die mittlere Mine und die zwei äußeren sicheren Felder stehen fest. Die vier geschlossenen Felder brauchen Hilfe von woanders.",
        },
        {
          type: "p",
          text: "Nimm also, was sicher ist (markier die mittlere Mine, deck die zwei sicheren Felder auf), und lass die neuen Zahlen den Rest entscheiden. Die Lehre geht über diese eine Form hinaus: Ein Muster ist nur dann ein Muster, wenn es eine Antwort erzwingt. Sieht eine Form vertraut aus, du kannst aber zwei verschiedene Minenverteilungen zeichnen, die beide passen, such woanders weiter.",
        },
      ],
    },
    {
      heading: "Übe die Muster",
      blocks: [
        {
          type: "p",
          text: "Auf GameLake wird jedes Spielfeld so erzeugt, dass es sich ab deinem ersten Tipp logisch lösen lässt, und das macht es zum guten Ort, diese Formen zu üben: Wenn du feststeckst, gibt es immer eine Schlussfolgerung. Tippe auf **Zeig's mir**, und Hops umrandet die Zahlen, auf die es ankommt, und die Felder, die sie bestimmen, und erklärt in einfachen Worten, warum, genau wie die Bilder auf dieser Seite.",
        },
        {
          type: "ol",
          items: [
            "Spiel **Leicht** (9×9, 10 Minen), bis du 1-2-1 und 1-2-2-1 ohne Zählen erkennst.",
            "Wechsle zu **Mittel** (14×10, 21 Minen) und mach das Abziehen von Flaggen vor jeder Musterprüfung zur Gewohnheit.",
            "Such auf **Schwer** (18×12, 36 Minen) zuerst nach 1-2-Paaren: Sie sind am häufigsten und schalten den Rest frei.",
          ],
        },
        {
          type: "p",
          text: "Die vollständigen Regeln und die Geschichte des Spiels findest du in [Minesweeper Regeln und Geschichte](/de/ratgeber/minesweeper-regeln/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Was bedeutet 1-2-1 bei Minesweeper?",
      "Entlang einer geraden Linie geschlossener Felder liegen die Minen an beiden 1en, und das Feld an der 2 ist sicher.",
    ],
    [
      "Was bedeutet 1-2-2-1 bei Minesweeper?",
      "Entlang einer geraden Linie geschlossener Felder liegen die zwei Minen an den 2en, und die Felder an den 1en sind sicher.",
    ],
    [
      "Was ist Reduktion bei Minesweeper?",
      "Das Abziehen von Minen, die du schon kennst, von jeder Zahl. Eine 3, die eine Flagge berührt, verhält sich für ihre anderen Felder wie eine 2, und das enthüllt oft ein bekanntes Muster.",
    ],
    [
      "Funktionieren Minesweeper Muster auch senkrecht?",
      "Ja. Muster funktionieren in jeder Richtung entlang eines geraden Rands: in Reihen, in Spalten und am Rand des Spielfelds.",
    ],
    [
      "Geht jedes Muster vollständig auf?",
      "Nein. Ein 1-2-2-2-1 zum Beispiel beweist nur die mittlere Mine und die Felder hinter seinen Enden. Die anderen Felder brauchen Informationen von anderen Zahlen.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "minesweeper-rules-and-history",
    "nonogram-techniques",
  ],
};

export default article;
