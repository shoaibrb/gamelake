import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "word-search-for-kids",
  slug: "suchsel-fuer-kinder",
  game: "wordsearch",
  title: "Suchsel für Kinder: Tipps für Eltern und Lehrkräfte",
  seoTitle: "Suchsel für Kinder: Tipps für Eltern & Schule | GameLake",
  description:
    "Wortsuche mit Kindern: was sie dabei üben, welche Stufe zu welchem Leser passt, wie du hilfst, ohne die Lösung zu verraten, und Ideen für den Unterricht.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Ein Suchsel lässt Kinder ganz ohne Druck üben: **Buchstaben erkennen**, darauf achten, wie Wörter **geschrieben** werden, **genau hinschauen** und dranbleiben. Wähl das Rätsel passend zum Kind: Fang mit kleinen Gittern an, in denen Wörter nur nach rechts und nach unten laufen, und nimm Diagonalen und rückwärts laufende Wörter dazu, wenn es sicherer wird. Sprecht auch über die Wörter, dann übt das Rätsel nicht nur das Vergleichen von Buchstaben, sondern auch den Wortschatz.",
  sections: [
    {
      heading: "Was Kinder bei einer Wortsuche üben",
      blocks: [
        {
          type: "ul",
          items: [
            "**Buchstaben erkennen.** Wer in einem Gitter ein G sucht, muss es immer wieder von C, O und Q unterscheiden, und ein Ö vom O.",
            "**Rechtschreibmuster.** Um ein Wort zu finden, muss ein Kind seine Buchstaben in der richtigen Reihenfolge im Kopf behalten und einzeln prüfen. Wer das oft macht, dem werden typische Muster wie IE, SCH oder ein Doppelbuchstabe vertrauter.",
            "**Genau hinschauen.** Ein Gitter Zeile für Zeile abzusuchen ist Übung darin, geordnet zu suchen statt nur herumzuschauen.",
            "**Durchhalten.** Das letzte Wort ist immer das schwerste. Es nach ein paar Minuten Suchen doch zu finden, ist ein kleiner, echter Erfolg.",
            "**Wortschatz,** wenn ihr darüber redet. Eine Liste zu einem Thema (Tiere, Wetter, Obst) ist ein natürlicher Anlass, darüber zu sprechen, was jedes Wort bedeutet.",
          ],
        },
        {
          type: "p",
          text: "Man sollte die Grenzen ehrlich sehen. Ein Kind kann ein Wort finden, indem es Buchstabenformen vergleicht, ohne es lesen zu können oder zu wissen, was es bedeutet. Ein Suchsel unterstützt Lese- und Rechtschreibübungen, es ersetzt aber weder gemeinsames Lesen noch Lautübungen oder Schreiben. In den Ideen unten geht es darum, aus jedem Rätsel mehr Lernen herauszuholen.",
        },
      ],
    },
    {
      heading: "Die richtige Stufe wählen",
      blocks: [
        {
          type: "p",
          text: "Wähl die Stufe nach dem, was das Kind kann, nicht nur nach dem Alter. Ein zu schweres Rätsel wird nach ein paar Minuten zum Frust, ein etwas zu leichtes macht Mut.",
        },
        {
          type: "table",
          head: ["Das Kind…", "Probier", "Warum"],
          rows: [
            [
              "lernt noch die Buchstaben",
              "Leicht, gemeinsam",
              "Kleines 8×8-Gitter, 6 Wörter, nur nach rechts und nach unten. Lies jedes Wort vorher laut vor.",
            ],
            [
              "liest kurze Wörter",
              "Leicht, allein",
              "Die Wörter laufen in Leserichtung (von links nach rechts, von oben nach unten).",
            ],
            [
              "liest sicher",
              "Mittel",
              "10×10-Gitter mit 8 Wörtern und Diagonalen. Ein guter nächster Schritt.",
            ],
            [
              "will eine echte Herausforderung",
              "Schwer",
              "12×12-Gitter mit 11 Wörtern in alle acht Richtungen, auch rückwärts.",
            ],
          ],
          caption: "Die drei Stufen bei GameLake.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch",
            rows: [
              "SNFOCTHR",
              "GGLNEHOS",
              "DILKOALA",
              "KRPANDAG",
              "AAKHASEU",
              "MFDELFIN",
              "EFIEIARR",
              "LETUSNAE",
            ],
            found: [
              ["2,3", "2,7"],
              ["3,2", "3,6"],
              ["5,2", "5,7"],
            ],
          },
          alt: "Eine Wortsuche der Stufe Leicht mit 8 mal 8 Buchstaben zum Thema Tiere. KOALA, PANDA und DELFIN sind markiert und laufen von links nach rechts. GIRAFFE und KAMEL laufen nach unten, HASE nach rechts, sie sind noch versteckt.",
          caption:
            "Ein leichtes Tiere-Rätsel: KOALA, PANDA und DELFIN gefunden, GIRAFFE, KAMEL und HASE fehlen noch. Bei Leicht laufen Wörter nur nach rechts oder nach unten.",
        },
      ],
    },
    {
      heading: "Helfen, ohne die Lösung zu verraten",
      blocks: [
        {
          type: "p",
          text: "Das Ziel ist, dass das Kind selbst findet. Gib den kleinsten Schubs, der es wieder in Gang bringt:",
        },
        {
          type: "ol",
          items: [
            "**Sag das Wort und buchstabiert es gemeinsam.** „Giraffe: G, I, R, A, F, F, E.“ Viele Kinder hängen fest, weil sie nach den falschen Buchstaben suchen.",
            "**Zeig auf eine Besonderheit im Wort.** „Giraffe hat zwei F direkt hintereinander. Findest du zwei F zusammen?“",
            "**Grenz den Bereich ein.** „Es ist irgendwo in der linken Hälfte.“ Dann: „Es ist in dieser Spalte.“",
            "**Zeig den ersten Buchstaben** als letzten Schritt. Bei GameLake macht der Knopf **Tipp** genau das: Er kreist den ersten Buchstaben eines Wortes ein, das noch nicht gefunden ist. Pro Rätsel gibt es drei.",
          ],
        },
        {
          type: "tip",
          text: "Zeig jüngeren Kindern auf dem Touchscreen die Tipp-Methode: erst auf den ersten Buchstaben tippen, dann auf den letzten. Das ist für kleine Finger leichter, als über das ganze Wort zu ziehen.",
        },
      ],
    },
    {
      heading: "Ideen für den Unterricht",
      blocks: [
        {
          type: "ul",
          items: [
            "**Zum Einstieg oder für alle, die früher fertig sind.** Ein Rätsel dauert ein paar Minuten, braucht nach dem ersten Mal keine Erklärung und ist leise.",
            "**Erst die Liste lesen.** Lest vor dem Suchen alle Wörter gemeinsam laut vor und sprecht über die, die neu sind.",
            "**Schriftlich weiterarbeiten.** Lass die Kinder einen Satz mit drei gefundenen Wörtern schreiben oder die Wörter nach Buchstaben- oder Silbenzahl sortieren.",
            "**Zu zweit.** Ein Kind sucht, das andere prüft die Schreibweise Buchstabe für Buchstabe, dann wird getauscht.",
            "**Selbst eins bauen.** Lass die Kinder auf Karopapier ein Rätsel für ein anderes Kind bauen, mit den Lernwörtern der Woche. Die Wörter ins Gitter zu schreiben, ist schon für sich gute Rechtschreibübung.",
            "**Sprachenlernen.** Die Wortsuche von GameLake gibt es auf Deutsch, Englisch, Spanisch, Portugiesisch, Türkisch und Französisch, jeweils mit eigenen Wortlisten. Dieselbe Übung funktioniert also auch im Fremdsprachenunterricht.",
          ],
        },
      ],
    },
    {
      heading: "Ideen für zu Hause",
      blocks: [
        {
          type: "ul",
          items: [
            "**Macht das erste Rätsel zusammen,** abwechselnd findet jeder ein Wort, dann darf das Kind eins allein probieren.",
            "**Mach daraus eine kleine tägliche Gewohnheit.** GameLake hat ein Tagesrätsel, das für alle gleich ist und um Mitternacht wechselt. So kann man es mit Geschwistern oder Großeltern teilen.",
            "**Sprecht über das Thema.** Frag nach einem Tiere-Rätsel, welches Tier das Kind am liebsten sehen würde oder welches das größte ist.",
            "**Lob die Mühe, nicht das Tempo.** „Du hast weitergesucht, bis du das letzte gefunden hast“ bedeutet einem kleinen Kind mehr als eine Zeit.",
          ],
        },
      ],
    },
    {
      heading: "Kurz und bildschirmfreundlich",
      blocks: [
        {
          type: "p",
          text: "Ein leichtes Rätsel dauert meist nur ein paar Minuten, das passt gut zu kurzen Einheiten. Die Wortsuche von GameLake läuft im Browser, ohne Download und ohne Konto. Die Themen sind Am See, Tiere, Obst, Wetter, Sport und Zu Hause, und jedes Rätsel wird neu erstellt, es gibt also immer ein frisches.",
        },
        {
          type: "p",
          text: "Für ältere Kinder, die schneller werden wollen, gibt es unseren Ratgeber, [wie du Wörter im Suchsel schneller findest](/de/ratgeber/suchsel-woerter-finden/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Sind Suchsel gut für Kinder?",
      "Sie sind eine nützliche Übung ohne Druck für Buchstabenerkennung, Rechtschreibmuster, genaues Hinschauen und Ausdauer. Am besten wirken sie zusammen mit Lesen und Gesprächen über die Wörter, nicht stattdessen.",
    ],
    [
      "Ab welchem Alter sind Suchsel geeignet?",
      "Das hängt mehr davon ab, wie gut das Kind liest, als vom Alter. Kinder, die ihre Buchstaben kennen, schaffen mit Hilfe ein leichtes Rätsel nach rechts und nach unten. Wer sicher liest, kann zu Diagonalen und rückwärts laufenden Wörtern übergehen.",
    ],
    [
      "Helfen Suchsel bei der Rechtschreibung?",
      "Sie üben, die Buchstaben eines Wortes in der richtigen Reihenfolge im Kopf zu behalten und einzeln zu prüfen. Das kann Rechtschreibmuster vertrauter machen. Wenn die Kinder die Wörter danach aufschreiben, verstärkt das den Effekt.",
    ],
    [
      "Wie mache ich ein Suchsel für ein Kind leichter?",
      "Wähl ein kleines Gitter, in dem Wörter nur nach rechts und nach unten laufen, lies die Wörter vorher laut vor und gib kleine Hilfen wie den Bereich oder den ersten Buchstaben.",
    ],
    [
      "Ist die Wortsuche von GameLake kostenlos?",
      "Ja. Sie ist kostenlos im Browser, ohne Download oder Konto, in sechs Sprachen und mit einem neuen Tagesrätsel jeden Tag.",
    ],
  ],
  related: [
    "how-to-find-words-in-a-word-search",
    "how-to-do-a-crossword-puzzle",
    "how-to-do-a-jigsaw-puzzle-faster",
  ],
};

export default article;
