import type { TranslatedArticle } from "../types";

/*
 * The German game uses its own word list (src/games/wordguess/words/de.answers.json,
 * 468 answers; de.valid.json, 4,287 allowed guesses), so every statistic and example
 * here was recomputed on that list with the same method as the English guide
 * (average answers left = sum of squared colour-pattern bucket sizes / answers).
 */
const article: TranslatedArticle = {
  source: "best-starting-words",
  slug: "bestes-startwort",
  game: "wordguess",
  title: "Das beste Startwort für Wortspiele mit 5 Buchstaben",
  seoTitle: "Bestes Startwort für Wortspiele mit 5 Buchstaben | GameLake",
  description:
    "Die besten ersten Wörter, getestet an allen 468 Lösungen von Wörter raten: häufige Buchstaben, zweite Wörter, doppelte Buchstaben und die Farben.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Die besten Startwörter bestehen aus fünf verschiedenen, häufigen Buchstaben. In den 468 Lösungswörtern von Wörter raten sind E, A, R, T, N, L, I und S die häufigsten Buchstaben, und erste Versuche daraus wie **RATEN**, **ALTER**, **RASEN** und **LITER** lassen im Schnitt nur etwa 14 mögliche Lösungen übrig. Nimm im ersten Versuch keine doppelten Buchstaben und probier danach fünf neue, zum Beispiel RATEN und dann KILOS.",
  sections: [
    {
      heading: "Was die Farben bedeuten",
      blocks: [
        {
          type: "p",
          text: "Nach jedem Versuch ändert jedes Feld seine Farbe und verrät dir etwas über diesen Buchstaben. Bei Wörter raten auf GameLake gilt:",
        },
        {
          type: "ul",
          items: [
            "**Grün**: richtiger Buchstabe an der richtigen Stelle.",
            "**Ocker mit kleinem Punkt**: Der Buchstabe ist im Wort, aber an einer anderen Stelle.",
            "**Grau**: Der Buchstabe ist nicht im Wort (oder nicht so oft, wie du ihn getippt hast).",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "wordguess", cafe: true, answer: "STEIN", guesses: ["RATEN"] },
          alt: "Der Versuch RATEN. R ist grau, A ist grau, T ist ocker, E ist ocker und N ist grün.",
          caption:
            "Die Lösung ist STEIN. N steht an der richtigen Stelle (grün), T und E sind im Wort, aber woanders (ocker), R und A kommen nicht vor.",
        },
        {
          type: "p",
          text: "Wenn du beliebte tägliche Wortspiele wie Wordle kennst, funktionieren die Farben genauso: Grün ist die richtige Stelle, Ocker übernimmt die Rolle von Gelb. Der Punkt auf ockerfarbenen Feldern sorgt dafür, dass du dich nie nur auf die Farbe verlassen musst. Ä, Ö und Ü sind in der deutschen Version eigene Buchstaben, und Wörter mit ß kommen nicht vor.",
        },
      ],
    },
    {
      heading: "Welche Buchstaben sind am häufigsten?",
      blocks: [
        {
          type: "p",
          text: "Beim ersten Versuch geht es vor allem darum, Buchstaben zu testen. Deshalb haben wir gezählt, wie viele der **468 Lösungen** in der deutschen Wortliste von Wörter raten jeden Buchstaben mindestens einmal enthalten. Das E steckt in fast zwei Dritteln aller Lösungen, und A, R, T und N jeweils in rund einem Drittel:",
        },
        {
          type: "table",
          head: ["Buchstabe", "Lösungen mit diesem Buchstaben", "Anteil"],
          rows: [
            ["E", "291", "62,2 %"],
            ["A", "165", "35,3 %"],
            ["R", "155", "33,1 %"],
            ["T", "148", "31,6 %"],
            ["N", "148", "31,6 %"],
            ["L", "133", "28,4 %"],
            ["I", "124", "26,5 %"],
            ["S", "124", "26,5 %"],
            ["O", "92", "19,7 %"],
            ["U", "84", "17,9 %"],
          ],
          caption: "Die zehn häufigsten Buchstaben in den Lösungen von Wörter raten.",
        },
        {
          type: "p",
          text: "Am anderen Ende kommen **J, Y, X und Q** jeweils in höchstens 5 Lösungen vor (etwa 1 % oder weniger), sie verschwenden am Anfang also einen Platz. Auch Ä und Ö stecken nur in je 13 Lösungen. Die Position zählt ebenfalls: **S** steht am Anfang von 14 % der Lösungen, **E** am Ende von 28 %, und auch N (13 %) und R (10 %) sind häufige letzte Buchstaben.",
        },
      ],
    },
    {
      heading: "Die besten Startwörter im Test",
      blocks: [
        {
          type: "p",
          text: "Häufige Buchstaben sind eine gute Faustregel, aber der echte Test ist, wie stark ein Wort die Auswahl eingrenzt. Für jedes Startwort haben wir es gegen jede der 468 Lösungen eingefärbt, genau wie das Spiel, und gezählt, wie viele Lösungen danach noch zu diesen Farben passen. Der Durchschnitt zeigt, wie viele Wörter dir nach dem ersten Versuch typischerweise noch bleiben.",
        },
        {
          type: "table",
          head: ["Erster Versuch", "Übrige Lösungen im Schnitt", "Schlimmster Fall"],
          rows: [
            ["**RATEN**", "13,8", "46"],
            ["**ALTER**", "14,3", "37"],
            ["**RASEN**", "14,4", "48"],
            ["**LITER**", "14,6", "41"],
            ["LAUNE", "16,2", "37"],
            ["SAHNE", "16,4", "42"],
            ["STERN", "18,7", "48"],
            ["ADIEU", "27,7", "62"],
            ["AUDIO", "44,0", "86"],
          ],
          caption:
            "Niedriger ist besser. Berechnet mit allen 468 Lösungen der deutschen Wortliste von Wörter raten auf GameLake.",
        },
        {
          type: "p",
          text: "Jedes Wort aus dem oberen Teil der Tabelle ist eine sehr gute Wahl. Unter allen 4.287 erlaubten Wörtern schneiden nur LERNT und RAINE (je 13,5), TALER (13,6) und LASER (13,8) minimal besser ab als RATEN, und keins davon ist jemals die Lösung. RATEN und ALTER liefern dir also fast dieselben Informationen plus eine kleine Chance, im ersten Versuch zu gewinnen.",
        },
        {
          type: "tip",
          text: "**Warum kein Wort voller Vokale?** ADIEU und AUDIO testen vier Vokale, aber U und D sind viel seltener als R, T, N und L, und ein Wort mit fünf Buchstaben hat ohnehin nur wenige Vokale. Die Vokale findest du mit RATEN schnell; es sind die Konsonanten, die die Liste wirklich aufteilen.",
        },
      ],
    },
    {
      heading: "Ein gutes zweites Wort",
      blocks: [
        {
          type: "p",
          text: "Kommt dein erster Versuch fast nur grau zurück, verschwende den zweiten nicht mit denselben Buchstaben. Ein zweites Wort mit **fünf neuen, häufigen Buchstaben** testet zehn Buchstaben in zwei Versuchen, und das richtige Paar lässt im Schnitt nur zwei oder drei Lösungen übrig:",
        },
        {
          type: "table",
          head: ["Erste zwei Versuche", "Übrige Lösungen im Schnitt"],
          rows: [
            ["RATEN, dann KILOS", "2,2"],
            ["ALTER, dann HONIG", "2,3"],
            ["RASEN, dann BLITZ", "2,3"],
          ],
        },
        {
          type: "p",
          text: "Hat dein erster Versuch schon zwei oder drei Felder aufleuchten lassen, ist meist ein Wort besser, das zu diesen Hinweisen passt. Sind aber nur noch eine Handvoll Lösungen übrig, kann ein Wort schneller sein, das die Buchstaben testet, in denen sie sich unterscheiden, auch wenn es selbst nicht die Lösung sein kann:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordguess", cafe: true,
            answer: "KANAL",
            guesses: ["RATEN", "KILOS", "KANAL"],
            blank: 3,
          },
          alt: "Drei Versuche. RATEN: A grün und N ocker, der Rest grau. KILOS: K grün und L ocker, der Rest grau. KANAL: alle fünf Felder grün.",
          caption:
            "RATEN findet das A an Stelle 2 und ein N woanders. Damit bleiben vier Lösungen: HANDY, KANAL, PANIK und SAUNA. Das K an Stelle 1 und das L aus KILOS schließen alle außer KANAL aus.",
        },
      ],
    },
    {
      heading: "Können Buchstaben doppelt vorkommen?",
      blocks: [
        {
          type: "p",
          text: "Ja. **171 der 468 Lösungen (36,5 %)** haben mindestens einen Buchstaben doppelt, etwa IMMER, JETZT, BITTE und STADT. Deshalb ist ein doppelter Buchstabe ein schwacher erster Versuch (er testet nur vier Buchstaben), aber später eine Überlegung wert, wenn deine Hinweise zu einem Wort wie IMMER passen.",
        },
        {
          type: "p",
          text: "Doppelte Buchstaben werden einzeln eingefärbt. Buchstaben an der richtigen Stelle zählen zuerst, und jede weitere Kopie leuchtet nur auf, wenn die Lösung noch eine weitere davon hat:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "wordguess", cafe: true,
                answer: "BITTE",
                guesses: ["EBENE"],
              },
              alt: "Der Versuch EBENE gegen die Lösung BITTE: das erste E grau, B ocker, das zweite E grau, N grau, das letzte E grün.",
              caption:
                "Lösung BITTE: Sie hat ein E, deshalb leuchtet nur das E an der richtigen Stelle auf.",
            },
            {
              diagram: {
                kind: "wordguess", cafe: true,
                answer: "HEUTE",
                guesses: ["SEHEN"],
              },
              alt: "Der Versuch SEHEN gegen die Lösung HEUTE: S grau, das erste E grün, H ocker, das zweite E ocker, N grau.",
              caption: "Lösung HEUTE: Sie hat zwei E, deshalb leuchten beide auf.",
            },
          ],
        },
      ],
    },
    {
      heading: "Ein einfacher Plan für jedes Spiel",
      blocks: [
        {
          type: "ol",
          items: [
            "Fang mit einem starken Wort wie RATEN, ALTER, RASEN oder LITER an und bleib dabei, dann lernst du seine Muster kennen.",
            "Hast du nur eine Farbe oder gar keine bekommen, spiel als Nächstes fünf neue Buchstaben (KILOS, HONIG, BLITZ oder Ähnliches).",
            "Sobald du zwei oder drei Hinweise hast, rate nur noch Wörter, die zu allen passen.",
            "Denk an die Position: S steht gern am Anfang, E, N und R gern am Ende, und an zweiter Stelle stehen am häufigsten A und E.",
            "Du schwankst zwischen ein paar Wörtern? Nimm eins, das auch einen Buchstaben testet, der die anderen ausschließen würde.",
            "Denk an doppelte Buchstaben. Passt nichts, probier ein Wort mit einem doppelten Buchstaben.",
          ],
        },
      ],
    },
    {
      heading: "Tageswort, Schwer und Zeig's mir auf GameLake",
      blocks: [
        {
          type: "p",
          text: "Das **Tageswort** ist für alle gleich, die in derselben Sprache spielen, und wechselt um Mitternacht nach deiner Ortszeit. Es geht die ganze Lösungsliste in einer festen, gemischten Reihenfolge durch, ein Wort kommt also erst wieder, wenn alle 468 dran waren. **Leicht**, **Mittel** und **Schwer** sind Trainingsrunden, die du so oft spielen kannst, wie du willst: Leicht wählt aus dem häufigsten Drittel der Wörter und lässt dich einen Buchstaben aufdecken, und bei Schwer musst du jeden grünen Buchstaben an seiner Stelle lassen und jeden ockerfarbenen wieder verwenden. Auf Schwer ist ein zweiter Versuch mit fünf neuen Buchstaben also nur erlaubt, wenn dein erster Versuch komplett grau war.",
        },
        {
          type: "p",
          text: "Auf Leicht und Mittel sagt dir **Zeig's mir**, was du bisher weißt, und schlägt ein Wort vor, das zu allen Hinweisen passt und dabei die nützlichsten neuen Buchstaben testet. Ohne Hinweise schlägt es RATEN vor, passend zur Tabelle oben. [Jetzt Wörter raten spielen](/de/spiele/woerter-raten/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Was ist das beste Startwort für ein Wortspiel mit 5 Buchstaben?",
      "Ein Wort mit fünf verschiedenen, häufigen Buchstaben. Getestet an den deutschen Lösungen von Wörter raten schneiden RATEN, ALTER, RASEN und LITER am besten ab und lassen im Schnitt etwa 14 von 468 möglichen Lösungen übrig.",
    ],
    [
      "Kann die Lösung denselben Buchstaben zweimal haben?",
      "Ja. Mehr als jede dritte Lösung von Wörter raten hat einen doppelten Buchstaben, etwa IMMER oder BITTE. Ein Buchstabe leuchtet nur so oft auf, wie er in der Lösung vorkommt.",
    ],
    [
      "Was bedeuten die Farben bei Wörter raten?",
      "Grün heißt: richtiger Buchstabe an der richtigen Stelle. Ocker mit kleinem Punkt heißt: Der Buchstabe ist im Wort, aber an einer anderen Stelle. Grau heißt: Er ist nicht im Wort.",
    ],
    [
      "Ist ADIEU ein gutes Startwort?",
      "Nicht das beste. Es findet Vokale, lässt aber im Schnitt etwa 28 Lösungen übrig, gegenüber etwa 14 bei RATEN oder ALTER, weil häufige Konsonanten wie R, T und N die Liste besser aufteilen.",
    ],
    [
      "Sollte ich jeden Tag dasselbe Startwort nehmen?",
      "Das ist eine gute Gewohnheit. Du lernst, was jedes Farbmuster deines Wortes meistens bedeutet, und dein zweiter Versuch wird schneller und besser.",
    ],
    [
      "Wiederholt sich das Tageswort?",
      "Lange nicht. Das Tageswort geht alle 468 Lösungen in einer festen, gemischten Reihenfolge durch, eins pro Tag, bevor irgendein Wort wiederkommt.",
    ],
  ],
  related: [
    "how-to-solve-nonograms",
    "sudoku-when-stuck",
    "how-to-win-minesweeper",
  ],
};

export default article;
