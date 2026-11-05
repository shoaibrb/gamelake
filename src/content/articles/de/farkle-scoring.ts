import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "farkle-scoring",
  slug: "farkle-punkte",
  game: "farkle",
  title: "Farkle-Punkte: Was jeder Wurf wert ist (Punktetabelle)",
  seoTitle: "Farkle-Punkte: Tabelle für jeden Wurf | GameLake",
  description:
    "Die Farkle-Punktetabelle: 1er und 5er, Drilling, vier bis sechs gleiche, Straße, drei Paare und zwei Drillinge, mit Beispielen und gängigen Varianten.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Bei Farkle zählt **jede 1 100 Punkte** und **jede 5 50 Punkte**. Ein **Drilling** zählt die Augenzahl × 100 (drei 4er = 400), nur **drei 1er zählen 1.000**. Vier, fünf und sechs gleiche zählen **1.000, 2.000 und 3.000**. Eine **Straße (1–6)**, **drei Paare** oder ein **Vierling mit Paar** zählen je **1.500**, **zwei Drillinge** zählen **2.500**. 2er, 3er, 4er und 6er bringen allein nichts.",
  sections: [
    {
      heading: "Die komplette Farkle-Punktetabelle",
      blocks: [
        {
          type: "table",
          head: ["Kombination", "Beispiel", "Punkte"],
          rows: [
            ["Einzelne 1", "1", "100"],
            ["Einzelne 5", "5", "50"],
            ["Drei 1er", "1 1 1", "1.000"],
            ["Drei 2er", "2 2 2", "200"],
            ["Drei 3er", "3 3 3", "300"],
            ["Drei 4er", "4 4 4", "400"],
            ["Drei 5er", "5 5 5", "500"],
            ["Drei 6er", "6 6 6", "600"],
            ["Vierling", "4 4 4 4", "1.000"],
            ["Fünf gleiche", "6 6 6 6 6", "2.000"],
            ["Sechs gleiche", "2 2 2 2 2 2", "3.000"],
            ["Straße", "1 2 3 4 5 6", "1.500"],
            ["Drei Paare", "2 2 4 4 6 6", "1.500"],
            ["Vierling + Paar", "3 3 3 3 5 5", "1.500"],
            ["Zwei Drillinge", "2 2 2 5 5 5", "2.500"],
          ],
          caption: "Moderne Farkle-Wertung, wie sie GameLake nutzt. Kombinationen müssen aus einem Wurf stammen.",
        },
      ],
    },
    {
      heading: "Einzelne Würfel: 1er und 5er",
      blocks: [
        {
          type: "p",
          text: "1er und 5er sind die einzigen Würfel, die allein punkten. Darum sind sie so wichtig: Fast jeder Wurf, der kein Farkle ist, enthält eine 1 oder eine 5. Ein Wurf 1, 5, 5, 3, 4, 6 bringt **200**, wenn du alle drei behältst (100 + 50 + 50), aber du musst nicht alle behalten.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Alle", dice: [1, 5, 5, 3, 4, 6], keep: [0, 1, 2], pts: "200" },
              { label: "Nur die 1", dice: [1, 5, 5, 3, 4, 6], keep: [0], pts: "100" },
            ],
          },
          alt: "Zwei Reihen mit demselben Wurf: 1, 5, 5, 3, 4, 6. In der ersten Reihe sind die 1 und beide 5er eingekreist, 200 Punkte. In der zweiten ist nur die 1 eingekreist, 100 Punkte.",
          caption: "Behalte alles für 200 und wirf drei Würfel, oder behalte nur die 1 für 100 und wirf fünf.",
        },
      ],
    },
    {
      heading: "Drilling und mehr",
      blocks: [
        {
          type: "p",
          text: "Ein Drilling zählt die Augenzahl × 100, drei 6er sind also 600 und drei 2er 200. Drei 1er tanzen aus der Reihe und zählen **1.000**. Vier, fünf und sechs gleiche zählen nach den gängigen modernen Regeln pauschal **1.000, 2.000 und 3.000**, egal welche Augenzahl.",
        },
        {
          type: "p",
          text: "Eine Kombination und einzelne Würfel zählen im selben Wurf zusammen: 4, 4, 4, 1, 5, 2 ergibt 400 + 100 + 50 = **550**, und ein Würfel (die 2) bleibt zum Weiterwürfeln.",
        },
      ],
    },
    {
      heading: "Die Kombinationen aus sechs Würfeln",
      blocks: [
        {
          type: "p",
          text: "Vier Kombinationen brauchen alle sechs Würfel in einem einzigen Wurf, und sie sind viel wert:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Straße", dice: [1, 2, 3, 4, 5, 6], keep: [0, 1, 2, 3, 4, 5], pts: "1.500" },
              { label: "Drei Paare", dice: [2, 2, 4, 4, 6, 6], keep: [0, 1, 2, 3, 4, 5], pts: "1.500" },
              { label: "4 + Paar", dice: [3, 3, 3, 3, 5, 5], keep: [0, 1, 2, 3, 4, 5], pts: "1.500" },
              { label: "2 Drillinge", dice: [2, 2, 2, 5, 5, 5], keep: [0, 1, 2, 3, 4, 5], pts: "2.500" },
            ],
          },
          alt: "Vier Reihen mit je sechs eingekreisten Würfeln: eine Straße von 1 bis 6 für 1.500, drei Paare 2-2-4-4-6-6 für 1.500, vier 3er und zwei 5er für 1.500 und zwei Drillinge 2-2-2-5-5-5 für 2.500.",
          caption: "Kombinationen aus sechs Würfeln. Weil alle sechs punkten, bringt jede davon auch heiße Würfel: Wirf alle sechs nochmal.",
        },
      ],
    },
    {
      heading: "Rechenbeispiele",
      blocks: [
        {
          type: "table",
          head: ["Wurf", "Bester Wert", "So geht's"],
          rows: [
            ["1 1 1 5 2 3", "1.050", "Drei 1er (1.000) + eine 5 (50)"],
            ["5 5 5 5 2 6", "1.000", "Vierling"],
            ["2 3 4 6 6 2", "0", "Farkle: nichts punktet"],
            ["1 1 5 5 3 3", "1.500", "Drei Paare (besser als 300 für die 1er und 5er)"],
            ["6 6 6 1 1 1", "2.500", "Zwei Drillinge (besser als 600 + 1.000)"],
            ["2 2 2 2 1", "1.100", "Vierling (1.000) + eine 1 (100)"],
          ],
          caption: "Such immer zuerst die größte Kombination.",
        },
        {
          type: "tip",
          text: "Auf GameLake tippst du einen Würfel eines Drillings an, und die ganze Kombination wird für dich gewählt. Das ? neben der Zugsumme öffnet die komplette Punkteliste.",
        },
      ],
    },
    {
      heading: "Punkteregeln, die oft falsch gemacht werden",
      blocks: [
        {
          type: "ul",
          items: [
            "**Kombinationen wachsen nicht über mehrere Würfe.** Zwei 4er jetzt und eine 4 im nächsten Wurf sind kein Drilling.",
            "**Jeder behaltene Würfel muss punkten.** Du darfst keine 3 beiseitelegen, nur um weniger Würfel zu werfen.",
            "**Ein Farkle löscht den Zug**, nicht deinen gesicherten Punktestand.",
            "**Heiße Würfel behalten die Punkte.** Haben alle sechs Würfel gepunktet, wirfst du wieder sechs, zusätzlich zu dem, was du schon hast.",
          ],
        },
      ],
    },
    {
      heading: "Varianten bei der Wertung",
      blocks: [
        {
          type: "p",
          text: "Die Farkle-Wertung ändert sich von Familie zu Familie ein wenig. Häufige Unterschiede: drei Paare zählen 750, ein Vierling das Doppelte des Drillings (vier 4er = 800), fünf und sechs gleiche verdoppeln noch einmal, und drei Farkles hintereinander kosten 1.000 Punkte Strafe. Was auch immer ihr wählt, legt es vor dem ersten Wurf fest.",
        },
        {
          type: "p",
          text: "Jetzt, wo du weißt, was punktet, lies, [wann du würfeln und wann du sichern solltest](/de/ratgeber/farkle-strategie/), schau dir die [Farkle-Regeln](/de/ratgeber/farkle-regeln/) an oder [spiel Farkle](/de/spiele/farkle/), wo die Punkte für dich gezählt werden.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie viel zählt ein Drilling bei Farkle?",
      "Die Augenzahl × 100: drei 2er sind 200, drei 6er sind 600. Drei 1er sind die Ausnahme und zählen 1.000.",
    ],
    [
      "Wie viel zählt eine Straße bei Farkle?",
      "1.500 Punkte für 1-2-3-4-5-6 in einem Wurf. Eine Straße aus fünf Würfeln zählt nach den gängigen Regeln nichts.",
    ],
    [
      "Wie viel sind drei Paare bei Farkle wert?",
      "1.500 nach den gängigen modernen Regeln, in manchen Familien aber nur 750.",
    ],
    [
      "Punkten 2er, 3er, 4er und 6er bei Farkle?",
      "Allein nicht. Sie zählen nur als Teil eines Drillings oder einer größeren Kombination oder in einer Kombination aus sechs Würfeln.",
    ],
    [
      "Was ist die höchste Punktzahl mit einem Farkle-Wurf?",
      "Sechs gleiche für 3.000, danach zwei Drillinge für 2.500. Mit heißen Würfeln kannst du weiterwürfeln und in einem Zug noch mehr holen.",
    ],
  ],
  related: ["farkle-rules", "farkle-strategy", "how-to-keep-score-in-dominoes"],
};

export default article;
