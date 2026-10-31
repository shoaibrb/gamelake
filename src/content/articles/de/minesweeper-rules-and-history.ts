import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "minesweeper-rules-and-history",
  slug: "minesweeper-regeln",
  game: "minesweeper",
  title: "Minesweeper Regeln und Geschichte: Wer hat es erfunden?",
  seoTitle: "Minesweeper Regeln einfach erklärt | GameLake",
  description:
    "Die Minesweeper Regeln einfach erklärt, die klassischen Spielfeldgrößen und die echte Geschichte: Mined-Out, Mines und die Microsoft-Version von 1990.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Bei Minesweeper deckst du Felder auf einem Gitter auf und vermeidest dabei versteckte Minen. Jedes aufgedeckte Feld zeigt, wie viele Minen daran grenzen, und du gewinnst, wenn du jedes Feld aufgedeckt hast, das keine Mine ist. Die bekannteste Version, **Microsoft Minesweeper**, stammt von **Curt Johnson und Robert Donner** und erschien **1990** im Microsoft Entertainment Pack; 1992 kam sie fest in Windows 3.1.",
  sections: [
    {
      heading: "Die Regeln von Minesweeper",
      blocks: [
        {
          type: "ol",
          items: [
            "**Das Spielfeld** ist ein Gitter aus geschlossenen Feldern. Unter einigen davon ist eine feste Zahl von Minen versteckt.",
            "**Deck ein Feld auf**, indem du es anklickst oder antippst. Ist es eine Mine, ist das Spiel vorbei.",
            "**Lies die Zahl.** Ein sicheres Feld zeigt, wie viele Minen in den acht Feldern um es herum liegen (oben, unten, links, rechts und die vier Diagonalen).",
            "**Leere Felder** haben keine Minen um sich herum, deshalb öffnet das Spiel automatisch alle ihre Nachbarn. Darum kann ein einziger Klick einen großen Bereich freilegen.",
            "**Markier** Felder, unter denen du Minen vermutest, mit einer **Flagge** (meist per Rechtsklick; auf dem Handy durch langes Drücken oder einen Flaggen-Modus). Markierte Felder können nicht aus Versehen geöffnet werden.",
            "**Gewonnen** hast du, wenn jedes Feld aufgedeckt ist, das keine Mine ist. Die Minen musst du nicht markieren.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#F##", "1221", "....", "...."],
            focus: ["1,1"],
          },
          alt: "Ein kleines Minesweeper-Spielfeld. Die oberste Reihe ist geschlossen, auf dem zweiten Feld steht eine Flagge. Darunter die Zahlen 1, 2, 2, 1, dann offene leere Felder. Die umrandete 2 grenzt an zwei Minen unter den geschlossenen Feldern darüber.",
          caption:
            "Zahlen zählen die Minen in den acht umliegenden Feldern. Die umrandete 2 grenzt an die markierte Mine und eine weitere.",
        },
        {
          type: "p",
          text: "Die meisten Versionen haben außerdem einen **Minenzähler** (Minen minus gesetzte Flaggen) und eine **Uhr**. Bei vielen ist der erste Klick sicher, und manche erlauben **Chording**: Ein Klick auf eine Zahl, deren Minen schon markiert sind, öffnet ihre übrigen Nachbarn.",
        },
      ],
    },
    {
      heading: "Spielfeldgrößen und Schwierigkeitsstufen",
      blocks: [
        {
          type: "p",
          text: "Die klassischen Windows-Stufen wurden zum Standard, den die meisten Versionen übernehmen:",
        },
        {
          type: "table",
          head: ["Stufe", "Spielfeld", "Minen"],
          rows: [
            ["Anfänger", "8×8 oder 9×9", "10"],
            ["Fortgeschrittene", "16×16", "40"],
            ["Profis", "30×16", "99"],
          ],
        },
        {
          type: "p",
          text: "Die Stufen auf GameLake sind für Handybildschirme gemacht: **Leicht** hat 9×9 Felder mit 10 Kugelfischen (der Version des Sees von Minen), **Mittel** 14×10 mit 21 und **Schwer** 18×12 mit 36. Außerdem gibt es ein Tagesrätsel, das für alle Spieler gleich ist.",
        },
      ],
    },
    {
      heading: "Wer hat Minesweeper erfunden?",
      blocks: [
        {
          type: "p",
          text: "Den einen Erfinder gibt es nicht. Die Idee, ein Gitter aufzudecken und dabei versteckte Minen zu meiden, tauchte schon vor der berühmten Version in mehreren Spielen auf:",
        },
        {
          type: "ul",
          items: [
            "**Mined-Out** (1983), ein Spiel für den Heimcomputer ZX Spectrum von Ian Andrew, herausgegeben von Quicksilva, ließ Spieler ein Minenfeld durchqueren, wobei das Spiel anzeigte, wie viele Minen neben ihnen lagen, aber nicht wo.",
            "**Mines** (1987) von Tom Anderson für Unix-Workstations ist ein weiteres frühes Minensuchspiel.",
          ],
        },
        {
          type: "p",
          text: "Weltberühmt wurde das Spiel durch **Microsoft Minesweeper**. Entwickelt haben es **Curt Johnson** und **Robert Donner**, damals beide Mitarbeiter von Microsoft. Johnson schrieb es ursprünglich für IBMs OS/2, und Donner brachte es auf Windows. Johnson hat gesagt, das Spielprinzip sei von einem anderen Spiel übernommen (allerdings nicht, so sagte er, von Mined-Out), und von welchem, ist bis heute nicht geklärt. Sei also skeptisch bei jeder Quelle, die einen einzigen „Erfinder“ nennt.",
        },
      ],
    },
    {
      heading: "Wann wurde Minesweeper entwickelt?",
      blocks: [
        {
          type: "table",
          head: ["Jahr", "Was passierte"],
          rows: [
            ["1983", "Mined-Out erscheint für den ZX Spectrum."],
            ["1987", "Mines, ein Minensuchspiel für Unix, erscheint."],
            [
              "1990",
              "Microsoft Minesweeper erscheint zum ersten Mal, im Microsoft Entertainment Pack für Windows.",
            ],
            [
              "1992",
              "Minesweeper wird Teil der Standardinstallation von Windows 3.1 und ersetzt Reversi.",
            ],
            [
              "2000",
              "Eine mathematische Arbeit zeigt, dass die Frage, ob eine Minesweeper-Stellung widerspruchsfrei ist, NP-vollständig ist, also zu den schweren Problemen der Informatik gehört.",
            ],
            [
              "2007",
              "Die Neugestaltung in Windows Vista bringt ein Design „Blumenbeet“ mit Blumen statt Minen.",
            ],
            [
              "2012",
              "Windows 8 enthält Minesweeper nicht mehr; Microsoft veröffentlicht es stattdessen als kostenlose App in seinem Store.",
            ],
          ],
        },
        {
          type: "p",
          text: "Minesweeper verbreitete sich so stark, weil es zwei Jahrzehnte lang kostenlos mit Windows kam. Oft heißt es, es habe auch einen nützlichen Nebeneffekt gehabt: So wie Solitär die Leute ans Ziehen mit der Maus gewöhnte, brachte Minesweeper neuen Computernutzern präzise Links- und Rechtsklicks bei.",
        },
      ],
    },
    {
      heading: "Warum es sich immer noch lohnt",
      blocks: [
        {
          type: "p",
          text: "Unter den Minen ist Minesweeper ein Logikrätsel, näher an Sudoku als an einem Glücksspiel. Sobald du lernst, die Zahlen zusammen zu lesen, springen dir Muster wie 1-2-1 ins Auge, und du kannst ganze Spielfelder ohne einen einzigen riskanten Klick räumen. Unser Ratgeber [Minesweeper Tricks](/de/ratgeber/minesweeper-tricks/) erklärt diese Muster mit Bildern.",
        },
        {
          type: "p",
          text: "Das Minesweeper auf GameLake ist für Touchscreens gemacht, und jedes Spielfeld lässt sich rein logisch lösen, du musst also nie raten. Wenn du feststeckst, zeigt dir **Zeig's mir**, welche Zahlen du lesen musst, und erklärt den nächsten Zug.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie lauten die Regeln von Minesweeper?",
      "Deck jedes Feld auf, das keine Mine ist. Jedes aufgedeckte Feld zeigt, wie viele Minen daran grenzen, diagonal mitgezählt. Nutze diese Zahlen, um herauszufinden, wo Minen liegen, markier sie mit Flaggen und deck sie nicht auf.",
    ],
    [
      "Wer hat Minesweeper erfunden?",
      "Keine einzelne Person. Frühere Minensuchspiele sind Mined-Out (1983) und Mines (1987). Microsoft Minesweeper, die berühmte Version, stammt von Curt Johnson und Robert Donner.",
    ],
    [
      "Wann wurde Minesweeper entwickelt?",
      "Microsoft Minesweeper erschien 1990 im Microsoft Entertainment Pack und wurde 1992 Teil von Windows 3.1. Ähnliche Spiele gab es schon ab 1983.",
    ],
    [
      "Was bedeuten die Zahlen bei Minesweeper?",
      "Wie viele Minen in den acht Feldern um diese Zahl liegen. Ein leeres Feld bedeutet null.",
    ],
    [
      "Gibt es Minesweeper noch auf Windows?",
      "Seit Windows 8 im Jahr 2012 ist es nicht mehr dabei. Microsoft bietet eine kostenlose Minesweeper-App in seinem Store an, und du kannst es in jedem Browser spielen, zum Beispiel auf GameLake.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "how-to-play-sudoku",
    "how-to-set-up-solitaire",
  ],
};

export default article;
