import type { TranslatedArticle } from "../types";

/*
 * Localized, not translated: every number, family and example was recomputed on the German
 * word list (src/games/wordguess/words/de.answers.json, 468 answers; de.valid.json, 4,287
 * allowed words) with the same greedy solver as the English guide (opener RATEN, each step
 * picks the guess with the smallest expected number of answers left).
 */
const article: TranslatedArticle = {
  source: "5-letter-word-game-strategy",
  slug: "woerter-raten-strategie",
  game: "wordguess",
  title: "Strategie für Wortspiele mit 5 Buchstaben: in 3 Versuchen lösen",
  seoTitle: "Wortspiel mit 5 Buchstaben: Strategie | GameLake",
  description:
    "Wortspiele mit 5 Buchstaben in 3 Versuchen lösen: wann du den Hinweisen folgst, wann du teilst, Wortfamilien wie _AUER, doppelte Buchstaben und Schwer.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Um ein Wortspiel mit 5 Buchstaben in 3 Versuchen zu lösen, nutzt du deinen zweiten Versuch, um **die übrigen Wörter aufzuteilen**, nicht nur, um zu den Hinweisen zu passen. Unterscheiden sich mehrere Lösungen nur in einem Buchstaben, wie BAUER, MAUER und SAUER, opfere einen Versuch für ein Wort, das diese Buchstaben zusammen testet. Und lies doppelte Buchstaben genau: Ein Buchstabe, der einmal aufleuchtet und einmal dunkel bleibt, kommt genau einmal vor. Getestet an allen 468 Lösungen der deutschen Wortliste von Wörter raten löst dieser Ansatz **rund 87 % der Spiele in 3 Versuchen** und braucht nie mehr als 4.",
  sections: [
    {
      heading: "Warum die Versuche 2 bis 4 das Spiel entscheiden",
      blocks: [
        {
          type: "p",
          text: "Ein starkes erstes Wort wie RATEN oder ALTER lässt im Schnitt etwa 14 mögliche Lösungen übrig (den vollständigen Test findest du in [Das beste Startwort](/de/ratgeber/bestes-startwort/)). Alles danach dreht sich darum, diese 14 Wörter so schnell wie möglich auf eins zu bringen. Diese Ideen funktionieren für Wordle und jedes andere Spiel mit denselben Farbhinweisen; die Zahlen stammen aus der deutschen Wortliste von Wörter raten auf GameLake.",
        },
        {
          type: "p",
          text: "Um zu sehen, wie viel die mittleren Versuche ausmachen, haben wir einen einfachen Computer-Löser jede der 468 Lösungen spielen lassen, immer mit RATEN als Eröffnung, unter drei verschiedenen Regeln dafür, was er danach raten darf:",
        },
        {
          type: "table",
          head: [
            "Nach RATEN darf der Löser raten …",
            "In 3 oder weniger gelöst",
            "Schlechtestes Spiel",
          ],
          rows: [
            ["**Jedes erlaubte Wort** (4.287 Stück)", "87 %", "4 Versuche"],
            ["Jedes Wort, das im **Modus Schwer** erlaubt ist", "82 %", "5 Versuche"],
            [
              "**Nur Wörter, die die Lösung sein können**",
              "80 %",
              "6 Versuche (knapp gewonnen)",
            ],
          ],
          caption:
            "Der Löser wählte jedes Mal den Versuch, der im Schnitt die wenigsten Lösungen übrig ließ. Berechnet mit der deutschen Lösungsliste von GameLake.",
        },
        {
          type: "p",
          text: "Der ganze Unterschied steckt in den schweren Fällen. Darf der Löser ein Wort raten, das nicht die Lösung sein kann, testet er mehrere Buchstaben auf einmal und bleibt nie hängen. Darf er nur mögliche Lösungen raten, muss er sie manchmal eine nach der anderen ausprobieren.",
        },
      ],
    },
    {
      heading: "Passen oder teilen? Der zweite Versuch",
      blocks: [
        {
          type: "p",
          text: "Zähl nach deinem ersten Versuch grob, wie viele Wörter noch passen. Dann entscheide:",
        },
        {
          type: "ul",
          items: [
            "**Ein oder zwei Wörter passen**: Rate eins davon. Vielleicht gewinnst du jetzt, und im nächsten Zug kennst du die Lösung sicher.",
            "**Eine Handvoll passt, und sie unterscheiden sich an mehreren Stellen**: Ein Wort, das zu den Hinweisen passt, teilt sie meist auch gut auf. Rate eins.",
            "**Viele passen, oder sie unterscheiden sich nur an einer Stelle**: Rate ein Wort, das die Buchstaben testet, die sie **nicht** gemeinsam haben, auch wenn es selbst nicht die Lösung sein kann.",
          ],
        },
        {
          type: "p",
          text: "Ein gutes Teilungswort nutzt möglichst wenige bekannte Buchstaben und steckt voller Buchstaben, die die Kandidaten unterscheiden würden. Es kann auch zwei Aufgaben auf einmal erledigen, wie in diesem Spiel:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordguess",
            answer: "LESEN",
            guesses: ["RATEN", "LEVEL", "LESEN"],
            blank: 3,
          },
          alt: "Drei Versuche gegen die Lösung LESEN. RATEN: E und N orange, der Rest dunkel. LEVEL: das erste L und beide E orange, V und das zweite L dunkel. LESEN: alles orange.",
          caption:
            "RATEN lässt 23 Wörter auf -EN übrig. LEVEL testet L und E je zweimal: Das Wort hat genau ein L, am Anfang, und mindestens zwei E. Nur LEBEN, LESEN und LEGEN bleiben.",
        },
      ],
    },
    {
      heading: "Vorsicht vor Wortfamilien",
      blocks: [
        {
          type: "p",
          text: "Der klassische Weg zu verlieren: Im zweiten oder dritten Versuch vier Buchstaben finden und dann beim fünften die Versuche aufbrauchen. Das passiert bei **Wortfamilien**: Lösungen, die vier Buchstaben an denselben Stellen teilen. Das sind die größten in der deutschen Lösungsliste von GameLake:",
        },
        {
          type: "table",
          head: ["Muster", "Lösungen", "Anzahl"],
          rows: [
            ["_EGEN", "GEGEN, LEGEN, REGEN, SEGEN", "4"],
            ["_EBEN", "LEBEN, GEBEN, NEBEN, HEBEN", "4"],
            ["_AUER", "DAUER, BAUER, MAUER, SAUER", "4"],
            ["STA_T", "STADT, STATT, STAAT, START", "4"],
          ],
          caption:
            "Alle Familien aus vier oder mehr Lösungen, die sich an einer Stelle unterscheiden, unter den 468 deutschen Lösungen. Größere gibt es nicht.",
        },
        {
          type: "p",
          text: "Die Regel: **Passen mehr Wörter, als du Versuche übrig hast, hör auf, sie einzeln zu raten.** Such ein Wort, das möglichst viele der fehlenden Buchstaben enthält. GRILL teilt die _EGEN-Familie auf einen Schlag, NAGEL die _EBEN-Familie, und DRAMA sortiert STADT, STATT, STAAT und START.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordguess",
            answer: "SAUER",
            guesses: ["RATEN", "DAUER", "MÖBEL", "SAUER"],
            blank: 2,
          },
          alt: "Vier Versuche gegen die Lösung SAUER. RATEN: R türkis, A und E orange, T und N dunkel. DAUER: D dunkel, A, U, E und R orange. MÖBEL: E orange, der Rest dunkel. SAUER: alles orange.",
          caption:
            "DAUER lässt BAUER, MAUER und SAUER übrig. Sie nacheinander zu raten, könnte bis Versuch 5 dauern. MÖBEL passt nicht zu den Hinweisen, testet aber M und B gleichzeitig, und weil beide dunkel bleiben, steht SAUER fest.",
        },
      ],
    },
    {
      heading: "Doppelte Buchstaben lesen",
      blocks: [
        {
          type: "p",
          text: "Mehr als jede dritte Lösung wiederholt einen Buchstaben, und doppelte Buchstaben sorgen für mehr Verwirrung als alles andere. Zwei Regeln decken jeden Fall ab, weil jede Kopie eines Buchstabens einzeln eingefärbt wird:",
        },
        {
          type: "ul",
          items: [
            "**Jede Kopie leuchtet auf** (orange oder türkis): Das Wort hat **mindestens** so viele. Im LESEN-Spiel oben leuchteten beide E auf, es gibt also mindestens zwei.",
            "**Eine Kopie leuchtet, eine andere bleibt dunkel**: Das Wort hat **genau** so viele. Ein L war orange und eins dunkel, LESEN hat also genau ein L.",
          ],
        },
        {
          type: "p",
          text: "Welche Buchstaben kommen am häufigsten doppelt vor? In den deutschen Lösungen ist **E** in 73 Wörtern doppelt, dann T (27), A und L (je 13) und S (11). In 54 Lösungen stehen die beiden Kopien direkt nebeneinander, wie das TT in BITTE oder das MM in IMMER, und fünf Lösungen nutzen einen Buchstaben dreimal: STATT, INNEN, SEELE, EBENE und PUPPE.",
        },
        {
          type: "tip",
          text: "Denk an einen doppelten Buchstaben, wenn deine Hinweise keinen Sinn mehr ergeben: Du hast drei oder vier Buchstaben platziert, der Rest des Alphabets ist großteils dunkel, und kein Wort scheint zu passen. Probier, einen Buchstaben zu verdoppeln, den du schon hast, vor allem E, T, L oder S.",
        },
      ],
    },
    {
      heading: "Modus Schwer: einen Versuch weiter planen",
      blocks: [
        {
          type: "p",
          text: "Im Modus **Schwer** auf GameLake muss jeder orange Buchstabe an seiner Stelle bleiben und jeder türkise Buchstabe wieder verwendet werden. Dunkle Buchstaben sind nicht verboten, aber sie verschwenden Platz. Damit fällt der Teilungsversuch weg, sobald du ein paar Buchstaben gefunden hast, und deshalb braucht der Löser im Modus Schwer im schlechtesten Fall 5 Versuche (zum Beispiel bei SAUER und KUGEL) statt 4.",
        },
        {
          type: "ul",
          items: [
            "**Pack den zweiten Versuch mit neuen Buchstaben voll.** Was der erste Versuch gefunden hat, musst du wieder verwenden, aber füll jede andere Stelle mit neuen, häufigen Buchstaben. Jeder spätere Versuch hat weniger freie Stellen.",
            "**Nutz die freien Stellen.** Stehen nur drei Stellen fest, füll die anderen zwei mit Buchstaben, die die übrigen Wörter unterscheiden, nicht mit Buchstaben, die du schon ausgeschlossen hast.",
            "**Verschieb türkise Buchstaben.** Der Modus Schwer prüft nur, ob ein türkiser Buchstabe verwendet wird. Setz ihn jedes Mal an eine neue Stelle, sonst lernst du nichts Neues über ihn.",
            "**Komm Familien zuvor.** Steht _AUER oder STA_T erst einmal fest, lässt dich der Modus Schwer die Wörter einzeln raten. Typische Familienbuchstaben wie B, D, G, M und S in deinen ersten beiden Versuchen machen das unwahrscheinlicher.",
          ],
        },
      ],
    },
    {
      heading: "Ein Plan für 3 Versuche",
      blocks: [
        {
          type: "ol",
          items: [
            "Eröffne mit einem starken Wort aus fünf häufigen Buchstaben, etwa RATEN, ALTER oder RASEN.",
            "Zähl, was übrig ist. Passen viele Wörter, rate fünf neue Buchstaben oder ein Teilungswort. Passen wenige, rate eins, das passt.",
            "Such vor dem dritten Versuch nach einer Familie. Passen mehr Wörter, als Versuche übrig sind, spiel ein Wort, das ihre Unterschiede testet.",
            "Prüf doppelte Buchstaben: eine leuchtende plus eine dunkle Kopie heißt genau eine.",
            "Setz auf Leicht auf Alltagswörter: Die Lösung kommt immer aus dem häufigsten Drittel der Liste. Auf Mittel, Schwer und beim Tageswort kann jede der 468 Lösungen drankommen.",
          ],
        },
      ],
    },
    {
      heading: "Prüf dein Denken mit Zeig's mir",
      blocks: [
        {
          type: "p",
          text: "Tippe bei [Wörter raten](/de/spiele/woerter-raten/) auf Leicht oder Mittel auf **Zeig's mir**, und Hops fasst zusammen, was du weißt, und schlägt ein Wort vor, das zu allen Hinweisen passt und dabei die nützlichsten neuen Buchstaben testet (oder sagt dir, wenn nur noch ein Wort passt). Er schlägt immer eine mögliche Lösung vor, das ist also die Wahl „passen“. Fallen dir mehrere andere Wörter ein, die passen und sich an einer Stelle unterscheiden, ist das dein Zeichen, lieber über ein Teilungswort nachzudenken. Auf Leicht kannst du außerdem einen Buchstaben aufdecken. Das **Tageswort** ist für alle gleich und wechselt um Mitternacht nach deiner Ortszeit.",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie löst man ein Worträtsel mit 5 Buchstaben in 3 Versuchen?",
      "Eröffne mit fünf häufigen Buchstaben und nutz dann den zweiten Versuch, um die übrigen Wörter aufzuteilen. Teilen sich mehrere Lösungen vier Buchstaben, rate ein Wort, das die fünften Buchstaben zusammen testet, statt sie einzeln auszuprobieren.",
    ],
    [
      "Soll mein zweiter Versuch neue Buchstaben nutzen oder zu den Hinweisen passen?",
      "Passen noch viele Wörter, verraten dir fünf neue Buchstaben oder ein Teilungswort meist mehr. Passen nur wenige, die sich an mehreren Stellen unterscheiden, rate eins, das passt.",
    ],
    [
      "Was bedeutet es, wenn eine Kopie eines Buchstabens gefärbt und die andere dunkel ist?",
      "Das Wort enthält genau so viele Kopien, wie aufgeleuchtet haben. Ist ein E türkis und ein anderes dunkel, hat das Wort genau ein E.",
    ],
    [
      "Welche Wörter mit 5 Buchstaben sind am schwersten zu erraten?",
      "Mitglieder von Wortfamilien wie _AUER (DAUER, BAUER, MAUER, SAUER) oder STA_T (STADT, STATT, STAAT, START), denn auch mit vier gefundenen Buchstaben bleiben mehrere Möglichkeiten.",
    ],
    [
      "Ist der Modus Schwer wirklich schwerer?",
      "Ja. Du musst orange Buchstaben an ihrer Stelle lassen und türkise wieder verwenden, kannst also keinen Versuch mehr zum Testen neuer Buchstaben nutzen, sobald du einige gefunden hast. Unser Test-Löser brauchte normal nie mehr als 4 Versuche, im Modus Schwer aber bis zu 5.",
    ],
    [
      "Wie viele Lösungen haben doppelte Buchstaben?",
      "In der deutschen Liste von GameLake wiederholen 171 der 468 Lösungen (gut jede dritte) einen Buchstaben. E ist der häufigste doppelte Buchstabe.",
    ],
  ],
  related: [
    "best-starting-words",
    "how-to-solve-nonograms",
    "sudoku-when-stuck",
  ],
};

export default article;
