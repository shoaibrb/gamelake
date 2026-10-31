import type { TranslatedArticle } from "../types";

/** A real Hard puzzle from GameLake's generator (German theme: Am See). */
const grid = [
  "HRKLFEEOFCBH",
  "CCRLCKMFLEGC",
  "STSELSLRIOHS",
  "OWAGBIEIEODI",
  "RHEPHILETTBF",
  "FRFCTRBSRKTI",
  "LCSNSEECIOGO",
  "AKNBAHIHEPSE",
  "ALEHRINWECRE",
  "BRRCCESAELLE",
  "KREAYRENCGNL",
  "ETÖRKSLNHSWE",
];

const article: TranslatedArticle = {
  source: "how-to-find-words-in-a-word-search",
  slug: "suchsel-woerter-finden",
  game: "wordsearch",
  title: "Wortsuche: So findest du Wörter im Suchsel schneller",
  seoTitle: "Wortsuche: Wörter im Suchsel schnell finden | GameLake",
  description:
    "Tipps für Wortsuche und Suchsel: seltene Buchstaben zuerst, Doppelbuchstaben suchen, Zeile für Zeile scannen, lange Wörter zuerst, alle acht Richtungen.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Um Wörter im Suchsel schnell zu finden, liest du das Gitter nicht für jedes Wort Buchstabe für Buchstabe durch. Nimm den **seltensten Buchstaben** des Wortes (etwa Ö, Ü, Y, K oder W) oder ein **auffälliges Paar** wie einen Doppelbuchstaben, such das Gitter danach ab und prüfe dann die **acht Richtungen** rund um jeden Treffer. Lange Wörter zuerst, und streich jedes gefundene Wort sofort ab.",
  sections: [
    {
      heading: "Zuerst: In welche Richtungen Wörter laufen können",
      blocks: [
        {
          type: "p",
          text: "Ein verstecktes Wort ist immer eine gerade Linie aus Buchstaben, die sich berühren. Diese Linie kann aber in acht Richtungen zeigen: waagerecht, senkrecht, zwei Diagonalen und alle vier davon auch rückwärts. Wie viele davon ein Rätsel nutzt, bestimmt, wie schwer es ist. Schau also vor dem Start nach.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch",
            rows: ["HRKLF", "CCRLC", "STSEL", "OWAGB", "RHEPH"],
            compass: "2,2",
          },
          alt: "Ein Block aus 5 mal 5 Buchstaben mit acht Pfeilen, die vom mittleren Buchstaben ausgehen: nach oben, unten, links, rechts und in die vier Diagonalen.",
          caption: "Von jedem Buchstaben aus kann ein Wort in bis zu acht Richtungen laufen.",
        },
        {
          type: "table",
          head: ["Stufe bei GameLake", "Gitter", "Wörter", "Richtungen"],
          rows: [
            ["Leicht", "8×8", "6", "Nach rechts und nach unten"],
            [
              "Mittel (und das Tagesrätsel)",
              "10×10",
              "8",
              "Nach rechts, nach unten und diagonal nach rechts unten und rechts oben",
            ],
            ["Schwer", "12×12", "11", "Alle acht, auch rückwärts"],
          ],
        },
      ],
    },
    {
      heading: "Trick 1: Fang mit dem seltensten Buchstaben an",
      blocks: [
        {
          type: "p",
          text: "Nach dem ersten Buchstaben zu suchen ist mühsam, wenn er häufig ist wie E, R oder S, denn der steht überall. Such stattdessen nach dem **seltensten Buchstaben im Wort**. Buchstaben wie J, Q, X, Y, V, Ä, Ö und Ü, aber auch K und W, kommen viel seltener vor. Dann gibt es nur wenige Stellen, die du prüfen musst.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch",
            rows: grid,
            focus: ["11,2"],
            found: [["11,4", "11,0"]],
          },
          alt: "Eine Wortsuche mit 12 mal 12 Buchstaben. Im ganzen Gitter gibt es nur ein Ö, es ist hellgrün eingekreist. Das Wort KRÖTE ist markiert und läuft in der untersten Zeile von rechts nach links.",
          caption:
            "Du suchst KRÖTE? Im ganzen Gitter gibt es nur ein Ö, also muss KRÖTE dort durchlaufen. Das Wort steht rückwärts in der untersten Zeile.",
        },
        {
          type: "p",
          text: "Hast du den seltenen Buchstaben gefunden, schau dir seine acht Nachbarn an: Wo steht der Buchstabe, der im Wort danach (oder davor) kommt? Dann folgst du dieser Linie. Zwei passende Buchstaben nebeneinander verraten dir die Richtung, der Rest ist nur noch Nachprüfen.",
        },
      ],
    },
    {
      heading: "Trick 2: Such nach Buchstabenpaaren und Doppelbuchstaben",
      blocks: [
        {
          type: "p",
          text: "Hat ein Wort keinen seltenen Buchstaben, such stattdessen nach einem Paar. **Doppelbuchstaben** springen ins Auge: das TT in OTTER, das EE in SEEROSE, das LL in WELLE. Ungewöhnliche Paare helfen auch, etwa CK, PF oder QU. Zwei Buchstaben zusammen findet dein Auge viel schneller als einen Buchstaben unter 144.",
        },
        {
          type: "p",
          text: "Ein Haken bei deutschen Wörtern: Häufige Gruppen wie SCH, CH oder EI sind keine gute Spur. In diesem Gitter stecken FROSCH, SCHWAN, FISCH und SCHILF, also gibt es SCH an vielen Stellen.",
        },
        {
          type: "tip",
          text: "Vorsicht vor falschen Fährten. Die Füllbuchstaben sind zufällig, deshalb kann ein Paar auch zufällig auftauchen (dieses Gitter hat oben in der ersten Zeile ein einsames EE, das zu keinem Wort gehört). Prüf immer das ganze Wort, bevor du es markierst.",
        },
      ],
    },
    {
      heading: "Trick 3: Scanne das Gitter der Reihe nach",
      blocks: [
        {
          type: "p",
          text: "Wenn dein Blick wahllos herumspringt, landest du immer wieder an denselben Stellen. Scanne stattdessen: Fahr mit den Augen (oder einem Finger) jede Zeile von links nach rechts ab, von oben nach unten, und such dabei nur einen Zielbuchstaben oder ein Paar. Danach gehst du die Spalten von oben nach unten durch, um die senkrechten Wörter zu erwischen. Das fühlt sich langsamer an, aber du übersiehst keine Stelle.",
        },
        {
          type: "p",
          text: "Eine schnellere Variante für Geübte: Behalte die **ganze Wortliste** im Kopf, während du scannst, und halt an, sobald du den seltenen Buchstaben irgendeines Wortes auf der Liste siehst.",
        },
      ],
    },
    {
      heading: "Trick 4: Finde zuerst die langen Wörter",
      blocks: [
        {
          type: "p",
          text: "Ein langes Wort passt an viel weniger Stellen ins Gitter und hat meistens mindestens einen auffälligen Buchstaben. Es früh zu finden, hilft auch später: Seine Buchstaben teilt es oft mit kürzeren Wörtern, die es kreuzen, und wenn die langen Wörter markiert sind, wirkt das Gitter weniger voll. Wörter mit vier oder fünf Buchstaben hebst du dir für den Schluss auf.",
        },
      ],
    },
    {
      heading: "Trick 5: Lies rückwärts laufende Wörter umgekehrt",
      blocks: [
        {
          type: "p",
          text: "Bei Schwer können Wörter von rechts nach links und von unten nach oben laufen. Dein Gehirn ist darauf trainiert, von links nach rechts zu lesen, deshalb übersiehst du ein rückwärts laufendes Wort leicht. Zwei Tricks helfen:",
        },
        {
          type: "ul",
          items: [
            "Buchstabiere das Wort im Kopf rückwärts (aus KRÖTE wird ETÖRK) und such in den Zeilen danach.",
            "Nimm den **letzten** Buchstaben als Startpunkt: Endet ein Wort mit einem seltenen Buchstaben, such ihn und lies von dort aus rückwärts.",
          ],
        },
      ],
    },
    {
      heading: "Trick 6: Streich gefundene Wörter sofort ab",
      blocks: [
        {
          type: "p",
          text: "Markiere jedes gefundene Wort im Gitter und auf der Liste, damit du nie zweimal danach suchst. Bei GameLake werden gefundene Wörter mit dem Textmarker eingekreist und automatisch auf der Liste abgehakt. Die Markierungen zeigen dir auch, welche Buchstaben schon vergeben sind, und so erkennst du die Lücken, in denen sich die letzten Wörter verstecken.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch",
            rows: grid,
            found: [
              ["2,5", "8,11"],
              ["5,7", "10,7"],
              ["6,2", "1,7"],
              ["5,0", "0,0"],
              ["10,5", "5,5"],
              ["6,11", "2,7"],
              ["5,6", "1,2"],
              ["11,4", "11,0"],
              ["10,0", "6,4"],
              ["4,11", "0,11"],
              ["7,6", "11,6"],
            ],
          },
          alt: "Dasselbe 12 mal 12 Gitter, alle 11 Wörter in verschiedenen Farben markiert: SEEROSE, SCHWAN, SCHILF, FROSCH, REIHER, OTTER, BIBER, KRÖTE, KREBS, FISCH und INSEL, waagerecht, senkrecht, diagonal und rückwärts.",
          caption:
            "Gelöst: SEEROSE, SCHWAN, SCHILF, FROSCH, REIHER, OTTER, BIBER, KRÖTE, KREBS, FISCH und INSEL. Sechs davon laufen rückwärts.",
        },
      ],
    },
    {
      heading: "Wenn du nicht weiterkommst",
      blocks: [
        {
          type: "ul",
          items: [
            "**Wechsle den Trick.** Klappt es mit dem ersten Buchstaben nicht, nimm den seltensten Buchstaben oder ein Paar.",
            "**Prüf die Richtungen, die du bisher ignoriert hast**, meistens die rückwärts laufenden und die Diagonalen.",
            "**Schau kurz weg.** Mit frischem Blick findest du oft ein Wort, über das du hundertmal hinweggesehen hast.",
            "**Nimm einen Tipp.** Bei GameLake hast du drei pro Rätsel. Jeder zeigt dir den ersten Buchstaben eines Wortes, das du noch nicht gefunden hast.",
          ],
        },
        {
          type: "p",
          text: "Für Sterne zählt das Tempo. Drei Sterne bekommst du, wenn du **ohne Tipps** innerhalb der Richtzeit fertig wirst (1½ Minuten bei Leicht, 3 bei Mittel, 5 bei Schwer), zwei Sterne, wenn du höchstens doppelt so lange brauchst.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie löst man ein Suchsel am schnellsten?",
      "Such bei jedem Wort nach dem seltensten Buchstaben oder einem Doppelbuchstaben statt nach dem ersten Buchstaben, prüf die acht Richtungen rund um jeden Treffer und finde zuerst die langen Wörter.",
    ],
    [
      "In welche Richtungen können Wörter in einer Wortsuche laufen?",
      "Waagerecht, senkrecht und diagonal, bei schwereren Rätseln auch rückwärts in jede dieser Richtungen: insgesamt acht. Bei GameLake nutzt Leicht nur rechts und unten, bei Mittel kommen zwei Diagonalen dazu, und Schwer nutzt alle acht.",
    ],
    [
      "Soll ich nach dem ersten Buchstaben eines Wortes suchen?",
      "Nur, wenn er selten ist. Häufige Buchstaben wie E, R oder S stehen überall im Gitter, ein seltener Buchstabe oder ein Buchstabenpaar ist schneller gefunden.",
    ],
    [
      "Können sich Wörter in einem Suchsel überschneiden?",
      "Ja. Zwei Wörter können sich an einer Kreuzung einen Buchstaben teilen, deshalb kann ein schon markierter Buchstabe trotzdem zu einem anderen Wort gehören.",
    ],
    [
      "Wie funktionieren die Tipps in der Wortsuche von GameLake?",
      "Du hast drei Tipps pro Rätsel. Jeder kreist den ersten Buchstaben eines Wortes ein, das du noch nicht gefunden hast. Für drei Sterne musst du ohne Tipps fertig werden.",
    ],
  ],
  related: [
    "word-search-for-kids",
    "how-to-do-a-crossword-puzzle",
    "best-starting-words",
  ],
};

export default article;
