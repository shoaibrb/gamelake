import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "hard-hangman-words",
  slug: "schwere-woerter-galgenmaennchen",
  game: "hangman",
  title: "Schwere Wörter für Galgenmännchen (und warum sie funktionieren)",
  seoTitle: "Schwere Wörter für Galgenmännchen | GameLake",
  description: "Die schwersten Wörter beim Galgenmännchen: kurze Wörter mit seltenen Buchstaben wie Q, J, X oder Y, Wörter ohne E, Umlaut-Fallen und warum sie verwirren.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Die schwersten Wörter beim Galgenmännchen sind **kurz, haben seltene Buchstaben und kein E**, etwa **QUIZ, JUX, UHU, KIWI und JUDO**. Lange Wörter sind leichter, weil jeder Treffer viele Lücken füllt. Nimm Wörter mit **Q, J, X, Y, V oder Z**, Wörter **ohne E** (den Buchstaben, mit dem fast jeder anfängt) oder Wörter mit **Umlauten**, die ein U oder O nicht aufdeckt (MÜSLI, KÜRBIS), und deinem Gegenüber gehen schnell die Versuche aus.",
  sections: [
    {
      heading: "Warum manche Wörter so schwer sind",
      blocks: [
        { type: "p", text: "Auf Deutsch beginnen fast alle mit den häufigsten Buchstaben: E, N, I, R, S, dann A, T, H. Ein schweres Wort gibt bei diesen Versuchen nichts her. Drei Dinge machen ein Wort zäh:" },
        {
          type: "ul",
          items: [
            "**Es ist kurz.** Ein Wort mit 3 oder 4 Buchstaben hat wenige Lücken: Jeder Fehler wiegt schwer, und das Muster verrät wenig.",
            "**Es hat seltene Buchstaben.** Q, J, X, Y, V und Z werden spät geraten, wenn sich die Fehler schon häufen.",
            "**Es hat kein E.** UHU, KIWI und JUDO weichen dem Buchstaben aus, den fast jeder zuerst nennt.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "letters", tiles: "ENISRA", used: [0, 1, 2, 3, 4, 5], slots: "____", theme: "Gesuchtes Wort: JUDO" },
          alt: "Sechs ausgegraute Buchstaben, E N I S R A, alle falsch, über vier leeren Feldern.",
          caption: "Bei JUDO gehen die sechs beliebtesten Buchstaben alle daneben. Auf Schwer ist das Spiel damit schon verloren.",
        },
      ],
    },
    {
      heading: "Kurze Wörter mit seltenen Buchstaben",
      blocks: [
        { type: "p", text: "Das sind die härtesten. Keins davon ist ungewöhnlich: Jeder kennt sie, aber sie meiden die Buchstaben, die man zuerst rät." },
        {
          type: "table",
          head: ["3–4 Buchstaben", "5 Buchstaben", "6 und mehr"],
          rows: [
            ["QUIZ", "LUXUS", "JOGHURT"],
            ["JUX", "FJORD", "XYLOFON"],
            ["ZOO", "PIZZA", "SPHINX"],
            ["KIWI", "KAJAK", "JAGUAR"],
            ["UHU", "WODKA", "KUCKUCK"],
            ["GNU", "MÜTZE", "ZICKZACK"],
            ["JUDO", "BLITZ", "JUKEBOX"],
            ["BÄR", "QUARK", "QUALLE"],
          ],
        },
      ],
    },
    {
      heading: "Wörter ohne E",
      blocks: [
        {
          type: "table",
          head: ["Kurz", "Länger"],
          rows: [
            ["KIWI", "JOGHURT"],
            ["JUDO", "KUCKUCK"],
            ["QUIZ", "XYLOFON"],
            ["ZOO", "LUXUS"],
            ["UHU", "KÜRBIS"],
            ["GNU", "MÜSLI"],
            ["MOPS", "SCHMUTZ"],
            ["WURM", "STRUMPF"],
          ],
          caption: "Der erste Versuch geht daneben. Nur wer früh U, O oder I probiert, hat noch Chancen.",
        },
      ],
    },
    {
      heading: "Fallen: Umlaute, ß und doppelte Buchstaben",
      blocks: [
        { type: "p", text: "Die Eigenheiten des Deutschen brechen die Muster, die alle erwarten:" },
        {
          type: "ul",
          items: [
            "**Umlaute sind eigene Buchstaben:** KÜRBIS, MÜTZE, LÖWE, MÖWE, BÄR, KÄSE. Ein U, O oder A deckt sie nicht auf.",
            "**ß wird zu SS:** STRASSE, FUSS, GRUSS. Wer nach einem ß sucht, findet es nicht.",
            "**Seltene Doppel:** PIZZA, ZICKZACK, KUCKUCK, QUALLE, JAZZ.",
          ],
        },
        { type: "tip", text: "Spielst du mit Freunden? Nimm ein Wort, das alle kennen. Ein sehr seltenes Wort gewinnt, macht aber keinen Spaß. QUIZ, UHU und KIWI sind fair und trotzdem gemein." },
      ],
    },
    {
      heading: "So rätst du ein schweres Wort",
      blocks: [
        {
          type: "ol",
          items: [
            "Ist das Wort **kurz und das E daneben gegangen**, probier als Nächstes **U, O und I**.",
            "Fehlen U, O und A, denk an die **Umlaute** Ü, Ö und Ä.",
            "Nutze die **Kategorie**, falls es eine gibt: Weißt du, dass es ein Tier ist, fallen dir UHU, GNU und MOPS schnell ein.",
          ],
        },
        { type: "p", text: "Mehr Tipps in [Galgenmännchen Regeln und wie du gewinnst](/de/ratgeber/galgenmaennchen-regeln/). Lieber leichtere Wörter für Kinder oder eine Party? Siehe [Wörter und Sprüche für Galgenmännchen](/de/ratgeber/woerter-fuer-galgenmaennchen/)." },
        { type: "tip", text: "Beim [Galgenmännchen von GameLake](/de/spiele/galgenmaennchen/) tippt im Modus 2 Spieler einer ein geheimes Wort für den anderen, und an Online-Tischen spielen 2 bis 6 Freunde. Probier eins davon an ihnen aus." },
      ],
    },
  ],
  faq: [
    ["Was ist das schwerste Wort beim Galgenmännchen?", "Auf Deutsch meist kurze Wörter ohne E mit seltenen Buchstaben, wie QUIZ, JUX, UHU oder JUDO: Sie weichen den Buchstaben aus, die fast jeder zuerst rät."],
    ["Sind lange Wörter beim Galgenmännchen schwer?", "Meist nicht. Sie haben viele Lücken, also deckt fast jeder Treffer mehrere Buchstaben auf, und die Form des Wortes zeigt sich schnell. Kurze Wörter mit seltenen Buchstaben sind schwerer."],
    ["Welche schweren Wörter eignen sich für Freunde?", "Kurze, bekannte Wörter mit seltenen Buchstaben: QUIZ, KIWI, UHU, JUDO, LUXUS, PIZZA, JOGHURT und ZICKZACK. Jeder kennt sie, aber sie entgehen den üblichen Versuchen."],
    ["Welchen Buchstaben rate ich, wenn kein E vorkommt?", "U, O oder I, danach die Umlaute. Wörter wie KIWI, JUDO, UHU, MÜSLI oder JOGHURT haben kein einziges E."],
    ["Was ist ein schweres Wort mit 5 Buchstaben?", "LUXUS, FJORD, PIZZA, KAJAK, MÜTZE und QUARK sind gute schwere Wörter mit 5 Buchstaben."],
  ],
  related: ["good-hangman-words", "how-to-play-hangman", "how-to-play-word-ladder"],
};

export default article;
