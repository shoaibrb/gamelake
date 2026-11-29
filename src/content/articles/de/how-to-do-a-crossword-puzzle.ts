import type { TranslatedArticle } from "../types";

const mini = ["ROT#", "AMOR", "TAGE", "#SAH"];

const article: TranslatedArticle = {
  source: "how-to-do-a-crossword-puzzle",
  slug: "kreuzwortraetsel-loesen",
  game: "crossword",
  title: "Kreuzworträtsel lösen: Eine Anleitung für Anfänger",
  seoTitle: "Kreuzworträtsel lösen: Anleitung für Anfänger | GameLake",
  description:
    "So löst du ein Kreuzworträtsel: wie das nummerierte Gitter funktioniert, waagerecht und senkrecht, die wichtigsten Fragetypen, eine Methode für Anfänger.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Beim Kreuzworträtsel liest du eine Frage, zählst die Kästchen für die Lösung und schreibst einen Buchstaben pro Kästchen, **waagerecht** (von links nach rechts) oder **senkrecht** (von oben nach unten), ab dem nummerierten Kästchen. Fang mit den Fragen an, bei denen du dir am sichersten bist, vor allem **Lückentexten** und kurzen Wörtern. Mit den Buchstaben, die sie dir liefern, knackst du dann die Fragen, die sie kreuzen.",
  sections: [
    {
      heading: "So funktioniert ein Kreuzworträtsel-Gitter",
      blocks: [
        {
          type: "ul",
          items: [
            "**Weiße Kästchen** nehmen je einen Buchstaben auf. **Schwarze Kästchen** (oder Lücken) trennen die Wörter.",
            "**Zahlen** markieren das erste Kästchen jeder Lösung. Die Fragen sind in **Waagerecht** und **Senkrecht** aufgeteilt, und jede Frage beginnt mit der Zahl ihres ersten Kästchens.",
            "**Waagerechte** Lösungen liest du von links nach rechts, **senkrechte** von oben nach unten. Sie laufen nie rückwärts oder diagonal.",
            "**Die meisten Kästchen gehören zu zwei Lösungen**, einer waagerechten und einer senkrechten. Das ist der Kern des Lösens: Jede Lösung, die du hast, schenkt dir Buchstaben in den Wörtern, die sie kreuzen.",
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "crossword",
                rows: mini.map((r) => r.replace(/[A-Z]/g, ".")),
                blocks: true,
              },
              alt: "Ein leeres Kreuzworträtsel mit 4 mal 4 Kästchen, schwarze Kästchen oben rechts und unten links. In der obersten Reihe sind die Kästchen mit 1, 2 und 3 nummeriert, in der zweiten Reihe mit 4 und 5, am Anfang der dritten Reihe steht die 6 und am Anfang der untersten Reihe die 7.",
              caption: "Das leere Gitter: Eine Zahl zeigt, wo jede Lösung beginnt.",
            },
            {
              diagram: { kind: "crossword", rows: mini, blocks: true },
              alt: "Dasselbe Gitter gelöst. Waagerecht: ROT, AMOR, TAGE, SAH. Senkrecht: RAT, OMAS, TOGA, REH.",
              caption: "Gelöst. Mit Kästchen 1 beginnen sowohl 1 waagerecht als auch 1 senkrecht.",
            },
          ],
        },
        {
          type: "table",
          head: ["Waagerecht", "Senkrecht"],
          rows: [
            ["**1** Farbe von Tomaten und Erdbeeren (3)", "**1** Tipp, Empfehlung (3)"],
            ["**4** Römischer Gott der Liebe (4)", "**2** Großmütter, liebevoll gesagt (4)"],
            ["**6** Eine Woche hat sieben davon (4)", "**3** Gewand der alten Römer (4)"],
            [
              "**7** „Gestern ___ ich einen Regenbogen.“ (3)",
              "**5** Scheues Tier im Wald (3)",
            ],
          ],
          caption:
            "Die Fragen zum Mini-Rätsel oben. Die Zahl in Klammern ist die Länge der Lösung.",
        },
        {
          type: "p",
          text: "Schau dir an, wie die Zahlen funktionieren. Mit Kästchen 1 beginnen eine waagerechte und eine senkrechte Lösung, also bekommt es eine Zahl für beide. Mit Kästchen 5 beginnt nur eine senkrechte Lösung, mit Kästchen 4 nur eine waagerechte. Die Zahlen laufen einfach in Leserichtung, von links nach rechts und von oben nach unten.",
        },
        {
          type: "p",
          text: "In deutschen Zeitschriften ist außerdem das **Schwedenrätsel** sehr verbreitet: Dort stehen die Fragen direkt in Kästchen im Gitter, und ein Pfeil zeigt, in welche Richtung die Lösung läuft. Die Methode unten funktioniert für beide Formen.",
        },
      ],
    },
    {
      heading: "Eine Methode Schritt für Schritt",
      blocks: [
        {
          type: "ol",
          items: [
            "**Lies alle Fragen einmal durch**, ohne anzuhalten. Trag jede Lösung ein, die du sofort weißt.",
            "**Fang mit Lückentexten an.** Fragen wie „Aller guten Dinge sind ___“ sind der leichteste Einstieg.",
            "**Zähl die Kästchen.** Die Länge schließt die meisten falschen Ideen aus. Eine Lösung mit fünf Buchstaben zu „Große gestreifte Katze“ ist TIGER, nicht LÖWE.",
            "**Arbeite mit den Buchstaben, die du hast.** Geh zu den Fragen, die deine ersten Lösungen kreuzen. Ein Wort, bei dem schon zwei oder drei Buchstaben stehen, ist viel leichter.",
            "**Schreib Vermutungen leicht hinein** (auf Papier mit Bleistift). Wenn die kreuzenden Wörter nicht passen, denk eins davon neu.",
            "**Heb dir die schwersten Fragen für den Schluss auf** und komm später zurück. Mit frischem Blick und ein paar Buchstaben mehr sind sie oft plötzlich klar.",
          ],
        },
      ],
    },
    {
      heading: "Die wichtigsten Fragetypen im Kreuzworträtsel",
      blocks: [
        {
          type: "table",
          head: ["Fragetyp", "Beispiel", "Lösung"],
          rows: [
            ["Einfache Umschreibung", "Vogel, der quakt", "ENTE"],
            ["Lückentext", "Aller guten Dinge sind ___", "DREI"],
            ["Abkürzung", "Doktor (Abk.)", "DR"],
            ["Mehrzahl", "Gesteine, aus denen man Metall gewinnt", "ERZE"],
            ["Vergangenheit", "Fuhr sehr schnell", "RASTE"],
            ["Wortspiel (mit ?)", "Hat Zähne, beißt aber nicht?", "KAMM"],
            ["Fremdwort", "Freund, in Paris", "AMI"],
          ],
        },
        {
          type: "p",
          text: "Die goldene Regel: **Die Lösung passt grammatisch zur Frage.** Eine Frage in der Mehrzahl hat eine Lösung in der Mehrzahl, eine Frage in der Vergangenheit eine Lösung in der Vergangenheit, und ist die Frage ein Adjektiv, ist es die Lösung auch. Wenn du die Frage in einem Satz durch die Lösung ersetzen kannst, liegst du wahrscheinlich richtig.",
        },
      ],
    },
    {
      heading: "Signale, die in der Frage stecken",
      blocks: [
        {
          type: "ul",
          items: [
            "**„Abk.“ oder „kurz“** heißt, dass auch die Lösung abgekürzt ist: „Straße (Abk.)“ ist STR.",
            "**Ein Fragezeichen** am Ende warnt vor einem Wortspiel oder einer verspielten Bedeutung. Nimm die Frage nicht wörtlich.",
            "**Anführungszeichen** um eine Frage bedeuten, dass die Lösung etwas ist, das man sagt: „Bis bald!“ kann TSCHÜS sein.",
            "**„in Paris“, „auf Englisch“** und Ähnliches verlangen ein Wort in dieser Sprache.",
            "**„z. B.“** bedeutet, dass die Frage ein Beispiel ist und die Lösung die Gruppe: „Rotkehlchen, z. B.“ ist VOGEL.",
            "**Umlaute und ß:** In vielen Rätselheften schreibt man Ä, Ö und Ü als AE, OE und UE und ß als SS, jeweils in zwei Kästchen. Bei GameLake haben Ä, Ö und Ü ein eigenes Kästchen.",
          ],
        },
      ],
    },
    {
      heading: "Kurze Lösungen, die jeder Rätselfan kennt",
      blocks: [
        {
          type: "p",
          text: "Kurze Wörter mit vielen Vokalen sind für Rätselmacher praktisch, deshalb tauchen sie immer wieder auf. Wenn du diese kennst, fallen die Ecken vieler Gitter von selbst:",
        },
        {
          type: "table",
          head: ["Frage", "Lösung"],
          rows: [
            ["Papageienart", "ARA"],
            ["Fluss in Italien", "PO"],
            ["Altes Längenmaß", "ELLE"],
            ["Edelgas", "NEON oder ARGON"],
            ["Wüste in Asien", "GOBI"],
            ["Fluss durch Bern", "AARE"],
            ["Germanischer Gott", "ODIN oder THOR"],
            ["Japanische Währung", "YEN"],
          ],
        },
      ],
    },
    {
      heading: "Das tägliche Kreuzworträtsel bei GameLake",
      blocks: [
        {
          type: "p",
          text: "Das Kreuzworträtsel von GameLake ist immer ein volles 9×9-Gitter, wie Rätselfreunde es kennen: Jedes weiße Feld gehört zu einem waagerechten und einem senkrechten Wort, und die Fragen sind direkte Umschreibungen oder Lückentexte, ohne Um-die-Ecke-Tricks. So wird gespielt:",
        },
        {
          type: "diagram",
          diagram: { kind: "crossword", rows: ["ABER##RUF", "LIGA##...", "BOOT.#...", "###S.S...", "#ST.....#", "...M.R###", "...#.ETIO", "...##NASS", "GEN##DUTT"], active: ["4,1", "4,2", "4,3", "4,4", "4,5", "4,6", "4,7"], cursor: "4,3", wrong: ["6,5"] },
          alt: "Ein 9×9-Kreuzworträtsel mit schwarzen Feldern, teilweise ausgefüllt. Ein waagerechtes Wort ist gelb markiert, das nächste leere Feld rosa, und ein Buchstabe in einem anderen Wort ist rot mit einer roten Ecke.",
          caption: "Die gelben Felder sind das Wort, in dem du gerade bist, und das rosa Feld ist der Platz für deinen nächsten Buchstaben. Prüfen hat einen Buchstaben als falsch markiert: Er wird rot und bekommt eine rote Ecke.",
        },
        {
          type: "ul",
          items: [
            "**Tippe auf ein Feld und schreib.** Tippe noch einmal auf dasselbe Feld, um zwischen Waagerecht und Senkrecht zu wechseln. Die aktuelle Frage steht über dem Gitter, am Computer daneben.",
            "**Wechsle zwischen den Fragen** mit den Pfeilen neben der Frage oder mit Tab und Enter auf der Tastatur.",
            "**Prüfen** markiert falsche Buchstaben rot, ohne die Lösung zu verraten. Nutze es vor Aufdecken.",
            "**Aufdecken** füllt das Feld aus, auf dem du stehst, und mit **Bleistift** schreibst du Buchstaben grau, solange du unsicher bist.",
            "**Stufen:** Leicht, Mittel und Schwer nutzen dasselbe volle 9×9-Gitter; auf den schwereren Stufen sind nur die Wörter seltener und die Fragen kniffliger. Das **Tägliche** ist ein Gitter auf Mittel, für alle gleich, und wechselt um Mitternacht.",
            "**Sterne:** drei, wenn du ohne Aufdecken in der Richtzeit löst (5:00 auf Leicht, 8:00 auf Mittel, 12:00 auf Schwer); zwei für höchstens zweimal Aufdecken in der doppelten Richtzeit.",
            "**Mit einem Freund:** Mit Freund spielen gibt dir einen Raumcode. Im Duell löst ihr um die Wette dasselbe Gitter, bei Zusammen füllt ihr ein Gitter gemeinsam.",
          ],
        },
        {
          type: "p",
          text: "Die Fragen sind für jede der zwölf Sprachen von GameLake eigens geschrieben. Das deutsche Kreuzworträtsel ist also ein eigenes Rätsel und keine Übersetzung.",
        },
      ],
    },
    {
      heading: "Woher das Kreuzworträtsel kommt",
      blocks: [
        {
          type: "p",
          text: "Als erstes Kreuzworträtsel gilt meist das rautenförmige „Word-Cross“ von **Arthur Wynne**, das am **21. Dezember 1913** in der New Yorker Zeitung New York World erschien. In den 1920er-Jahren verbreiteten sich Kreuzworträtsel rasch über die Zeitungen, Mitte des Jahrzehnts auch in Deutschland, und seitdem sind sie für Millionen Menschen ein tägliches Ritual.",
        },
        {
          type: "p",
          text: "Du magst Worträtsel? Dann probier als Nächstes unsere [Tipps für die Wortsuche](/de/ratgeber/suchsel-woerter-finden/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie liest man ein Kreuzworträtsel?",
      "Jede Frage hat eine Zahl, die zu einem nummerierten Kästchen im Gitter passt. Waagerechte Lösungen laufen von dort nach rechts, senkrechte nach unten.",
    ],
    [
      "Wo fange ich als Anfänger beim Kreuzworträtsel an?",
      "Bei Lückentexten und kurzen Lösungen, bei denen du dir sicher bist. Ihre Buchstaben helfen dir dann bei den Fragen, die sie kreuzen.",
    ],
    [
      "Was bedeutet ein Fragezeichen am Ende einer Frage?",
      "Dass die Frage verspielt ist: ein Wortspiel oder eine unerwartete Bedeutung. Nimm sie nicht wörtlich.",
    ],
    [
      "Was bedeutet „Abk.“ im Kreuzworträtsel?",
      "Abkürzung: Die Lösung ist eine verkürzte Form, etwa STR für Straße. „Kurz“ bedeutet dasselbe.",
    ],
    [
      "Gibt es bei GameLake ein kostenloses tägliches Kreuzworträtsel?",
      "Ja. Das tägliche Kreuzworträtsel ist kostenlos, wechselt um Mitternacht und ist für alle gleich. Außerdem kannst du so viele Gitter in Leicht, Mittel und Schwer spielen, wie du willst.",
    ],
  ],
  related: [
    "how-to-find-words-in-a-word-search",
    "best-starting-words",
    "how-to-play-sudoku",
  ],
};

export default article;
