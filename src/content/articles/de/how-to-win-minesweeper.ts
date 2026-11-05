import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-minesweeper",
  slug: "minesweeper-tricks",
  game: "minesweeper",
  title: "Minesweeper Tricks: Muster, Flaggen und Chording",
  seoTitle: "Minesweeper Tricks: Muster und Tipps | GameLake",
  description:
    "Zahlen lesen, die Muster 1-1, 1-2, 1-2-1 und 1-2-2-1 lernen, mit Flaggen und Chording schneller werden und erkennen, wann Raten wirklich nötig ist.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Minesweeper ist vor allem Logik. Jede Zahl sagt dir, wie viele Minen an dieses Feld grenzen. Vergleich also benachbarte Zahlen, um Felder zu finden, die **sicher** Minen sind oder **sicher** frei. Lern die häufigen Muster (1-1, 1-2, 1-2-1, 1-2-2-1), markier Minen, bei denen du dir sicher bist, mit einer Flagge, und nutze **Chording** (Klick auf eine erfüllte Zahl), um sichere Felder schnell aufzudecken.",
  sections: [
    {
      heading: "Die Zahlen lesen",
      blocks: [
        {
          type: "p",
          text: "Eine Zahl zählt die Minen in den **acht Feldern um sie herum**, diagonal mitgezählt. Jede Schlussfolgerung bei Minesweeper beruht auf zwei einfachen Fragen an eine Zahl:",
        },
        {
          type: "ul",
          items: [
            "**Hat sie genau so viele geschlossene Nachbarn, wie ihr Wert angibt?** Dann ist jeder davon eine Mine. Eine 1 mit nur einem geschlossenen Feld daneben hat ihre Mine gefunden.",
            "**Hat sie schon so viele Flaggen, wie ihr Wert angibt?** Dann sind alle anderen geschlossenen Nachbarn sicher.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["M1.", "11.", "..."],
            focus: ["0,1"],
          },
          alt: "Eine 3×3-Ecke des Spielfelds. Das Feld oben links ist geschlossen, alle anderen sind offen. Die 1 daneben hat nur dieses eine geschlossene Nachbarfeld, also ist es eine Mine.",
          caption:
            "Die umrandete 1 grenzt nur an ein geschlossenes Feld, also ist dieses Feld eine Mine.",
        },
        {
          type: "p",
          text: "Muster sind nur Abkürzungen für diese zwei Fragen, angewendet auf zwei oder drei Zahlen nebeneinander. In den Diagrammen sind orange Stachelmarker bewiesene Minen und grüne Haken bewiesen sichere Felder.",
        },
      ],
    },
    {
      heading: "Muster 1-1: von der Wand aus",
      blocks: [
        {
          type: "p",
          text: "Läuft eine Reihe von Zahlen an einer Linie geschlossener Felder entlang und liegt die erste Zahl am **Rand des Spielfelds**, schau dir die ersten beiden Zahlen an. Sind beide 1en, liegt die Mine der ersten 1 in einem ihrer zwei Felder, und beide grenzen auch an die zweite 1. Damit ist die zweite 1 erfüllt, und das **dritte Feld der Reihe ist sicher**.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mines",
                rows: ["####", "1111", "...."],
                focus: ["1,0", "1,1"],
              },
              alt: "Eine Reihe aus vier geschlossenen Feldern über vier 1en, darunter offenes Wasser, zwischen dem linken und rechten Rand des Spielfelds.",
              caption: "Eine Reihe 1en zwischen zwei Wänden.",
            },
            {
              diagram: {
                kind: "mines",
                rows: ["MSSM", "1111", "...."],
                focus: ["1,0", "1,1"],
              },
              alt: "Dieselbe Reihe gelöst: Von der linken Wand aus ist das dritte geschlossene Feld sicher, von der rechten Wand aus das zweite; also liegen die Minen in den beiden äußeren Feldern.",
              caption:
                "1-1 von jeder Wand aus: Die mittleren zwei sind sicher, also sind die äußeren Minen.",
            },
          ],
        },
      ],
    },
    {
      heading: "Muster 1-2: Das ferne Feld der 2 ist eine Mine",
      blocks: [
        {
          type: "p",
          text: "Liegen eine 1 und eine 2 nebeneinander an einer Linie geschlossener Felder, grenzt die 2 an ein Feld, das die 1 nicht berührt (auf der abgewandten Seite). Die 1 erlaubt höchstens eine Mine in den gemeinsamen Feldern, also braucht die 2 ihre zweite Mine in diesem **fernen Feld**.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["###M#", "11211", "....."],
            focus: ["1,1", "1,2"],
          },
          alt: "Geschlossene Felder über den Zahlen 1, 1, 2, 1, 1. Das umrandete Paar ist die zweite 1 und die 2. Das geschlossene Feld rechts oberhalb der 2, das die 1 nicht berührt, ist als Mine markiert.",
          caption:
            "Lies die umrandete 1-2: Die 1 teilt sich zwei Felder mit der 2, also ist das dritte Feld der 2 eine Mine.",
        },
      ],
    },
    {
      heading: "Muster 1-2-1: Minen an den 1en",
      blocks: [
        {
          type: "p",
          text: "Das ist das berühmteste Muster. Entlang einer geraden Linie geschlossener Felder bedeutet 1-2-1 immer: **Minen an den 1en, sicher an der 2.** Du kannst es mit der 1-2-Regel von beiden Seiten prüfen: Jedes 1-2-Paar erzwingt eine Mine auf der abgewandten Seite der 2.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mines",
                rows: ["#####", "11211", "....."],
                focus: ["1,1", "1,2", "1,3"],
              },
              alt: "Fünf geschlossene Felder über den Zahlen 1, 1, 2, 1, 1. Das mittlere 1-2-1 ist umrandet.",
              caption: "Ein 1-2-1 entlang einer Wand aus Seerosenblättern.",
            },
            {
              diagram: {
                kind: "mines",
                rows: ["SMSMS", "11211", "....."],
                focus: ["1,1", "1,2", "1,3"],
              },
              alt: "Gelöst: Die Felder über den beiden 1en des 1-2-1 sind Minen, das Feld über der 2 ist sicher, und die äußeren Felder sind ebenfalls sicher.",
              caption:
                "Gelöst: Minen über den 1en, das Feld über der 2 ist sicher.",
            },
          ],
        },
      ],
    },
    {
      heading: "Muster 1-2-2-1: Minen an den 2en",
      blocks: [
        {
          type: "p",
          text: "Mach es eins länger, und die Antwort dreht sich um: Entlang einer geraden Linie **legt 1-2-2-1 die beiden Minen an die 2en**, und die Felder an den 1en sind sicher. Auch hier sind es zwei 1-2-Lesungen, eine von jedem Ende.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mines",
                rows: ["########", "11122111", "........"],
                focus: ["1,2", "1,3", "1,4", "1,5"],
              },
              alt: "Eine Reihe aus acht geschlossenen Feldern über den Zahlen 1, 1, 1, 2, 2, 1, 1, 1, das mittlere 1-2-2-1 ist umrandet.",
              caption: "Ein 1-2-2-1 in der Mitte einer längeren Reihe.",
            },
            {
              diagram: {
                kind: "mines",
                rows: ["##SMMS##", "11122111", "........"],
                focus: ["1,2", "1,3", "1,4", "1,5"],
              },
              alt: "Gelöst: Die zwei Felder über den 2en sind Minen, und die Felder über den 1en links und rechts davon sind sicher.",
              caption: "Gelöst: Minen über den 2en, sicher über den 1en.",
            },
          ],
        },
      ],
    },
    {
      heading: "Flaggen und Chording",
      blocks: [
        {
          type: "p",
          text: "Mit einer **Flagge** markierst du ein Feld, von dem du sicher weißt, dass es eine Mine ist. Am Computer geht das meist mit einem Rechtsklick; auf GameLake kannst du auch lange auf ein Seerosenblatt drücken oder den Modus-Button auf Flagge stellen. Flaggen sind freiwillig (du gewinnst, indem du jedes sichere Feld aufdeckst, nicht indem du jede Mine markierst), aber sie machen den nächsten Schritt möglich.",
        },
        {
          type: "p",
          text: "**Chording** (auch Akkordklick genannt) deckt alle übrigen Nachbarn einer Zahl auf einmal auf. Hat eine Zahl schon so viele Flaggen um sich, wie ihr Wert angibt, klick sie an (oder tippe auf GameLake darauf), und jedes andere geschlossene Feld drumherum öffnet sich. So räumen schnelle Spieler ihre Felder, aber es vertraut deinen Flaggen blind: Eine falsche Flagge, und das Chording deckt eine Mine auf.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["FSF", "S2S", "SSS"],
            focus: ["1,1"],
          },
          alt: "Eine 2, umgeben von acht geschlossenen Feldern, zwei davon mit Flagge. Weil die 2 schon zwei Flaggen hat, sind die anderen sechs Felder sicher und mit Haken markiert.",
          caption:
            "Die 2 hat ihre zwei Flaggen, also öffnet ein Tipp darauf die sechs anderen Felder auf einmal.",
        },
      ],
    },
    {
      heading: "Ist Minesweeper Glück? Wann Raten wirklich nötig ist",
      blocks: [
        {
          type: "p",
          text: "Beim klassischen Minesweeper meistens nicht, aber manchmal schon. Das Spielfeld wird zufällig erzeugt, und gelegentlich können dir die Zahlen nicht verraten, wo eine Mine liegt. Der klassische Fall sind zwei geschlossene Felder, die an genau dieselben Zahlen grenzen, mit einer Mine zwischen ihnen: echte 50:50. Keine Logik der Welt kann sie unterscheiden.",
        },
        {
          type: "p",
          text: "Bevor du dich aufs Raten einlässt, stell sicher, dass es wirklich nötig ist:",
        },
        {
          type: "ol",
          items: [
            "Prüf jede Zahl am Rand, nicht nur die, auf die du gerade starrst. Eine Schlussfolgerung an anderer Stelle wirkt oft bis hierher.",
            "Nutze den **Minenzähler**. Gegen Ende kann die Zahl der übrigen Minen einen Bereich klären, den die Zahlen allein nicht lösen.",
            "Wenn du raten musst, dann lieber früh als spät, und wähle das Feld, das die meisten Informationen aufdeckt, falls es sicher ist.",
          ],
        },
        {
          type: "p",
          text: "Auf GameLake musst du nie raten. Jedes Spielfeld wird so erzeugt, dass es sich ab deinem ersten Tipp logisch lösen lässt. Wenn du feststeckst, gibt es also immer eine Schlussfolgerung zu finden. Tippe auf **Zeig's mir**, und Hops, die Schildkröte, markiert die Zahlen, auf die es ankommt, und die Felder, die sie bestimmen, und erklärt in einfachen Worten, warum. Außerdem hast du einen Rettungsring, der dich einmal pro Spiel rettet.",
        },
      ],
    },
    {
      heading: "Eine Routine für jedes Spielfeld",
      blocks: [
        {
          type: "ol",
          items: [
            "Fang in der Mitte des Spielfelds an; auf GameLake ist der erste Tipp immer sicher und öffnet meist einen ganzen Bereich.",
            "Arbeite dich an den Rändern des offenen Wassers entlang und such nach 1en mit nur einem geschlossenen Nachbarn.",
            "Markier, was sicher ist, und nutze dann Chording auf Zahlen, die erfüllt sind.",
            "Such an geraden Rändern nach 1-1, 1-2, 1-2-1 und 1-2-2-1.",
            "Immer noch fest? Vergleich zwei benachbarte Zahlen und frag dich, welche Felder nur eine von beiden berührt. Genau das steckt hinter jedem Muster.",
          ],
        },
        {
          type: "p",
          text: "Du willst die vollständigen Regeln und die Geschichte des Spiels kennen? Lies [Minesweeper Regeln und Geschichte](/de/ratgeber/minesweeper-regeln/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Ist Minesweeper Glückssache?",
      "Vor allem Logik. Klassische Zufallsfelder erzwingen manchmal ein 50:50-Raten, aber der Großteil des Spiels ist Schlussfolgern. Spielfelder auf GameLake erfordern nie Raten.",
    ],
    [
      "Wie setzt man bei Minesweeper eine Flagge?",
      "Am Computer per Rechtsklick auf ein Feld. Auf GameLake kannst du auch lange auf ein Seerosenblatt drücken oder den Modus-Button auf Flagge stellen und tippen.",
    ],
    [
      "Was bedeutet 1-2-1 bei Minesweeper?",
      "Entlang einer geraden Linie geschlossener Felder liegen die Minen an den beiden 1en, und das Feld an der 2 ist sicher.",
    ],
    [
      "Was ist Chording bei Minesweeper?",
      "Ein Klick auf eine Zahl, die schon die richtige Anzahl Flaggen um sich hat. Dadurch öffnen sich alle anderen Nachbarfelder auf einmal.",
    ],
    [
      "Muss man jede Mine markieren, um zu gewinnen?",
      "Nein. Du gewinnst, indem du jedes Feld aufdeckst, das keine Mine ist. Flaggen helfen dir nur beim Überblick und ermöglichen Chording.",
    ],
  ],
  related: [
    "minesweeper-patterns",
    "minesweeper-rules-and-history",
    "sudoku-when-stuck",
  ],
};

export default article;
