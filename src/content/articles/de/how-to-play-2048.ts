import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-2048",
  slug: "2048-spielen-anleitung",
  game: "2048",
  title: "2048 spielen: Regeln und Anleitung für Anfänger",
  seoTitle: "2048 spielen: Regeln für Anfänger | GameLake",
  description:
    "Die Regeln von 2048 einfach erklärt: wie Kacheln rutschen und verschmelzen, wie Punkte zählen, wann das Spiel endet, ein Plan für den ersten Sieg.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "2048 wird auf einem 4×4-Gitter mit Zahlenkacheln gespielt. Wisch (oder drück eine Pfeiltaste), und **jede Kachel rutscht** so weit wie möglich in diese Richtung; zwei Kacheln mit **derselben Zahl**, die aufeinandertreffen, verschmelzen zu einer Kachel mit ihrer Summe. Nach jedem Zug erscheint eine neue 2 oder 4. Bau eine **2048-Kachel**, um zu gewinnen; das Spiel endet, wenn das Feld voll ist und nichts mehr verschmelzen kann.",
  sections: [
    {
      heading: "Die Regeln von 2048 Schritt für Schritt",
      blocks: [
        {
          type: "ol",
          items: [
            "**Das Spielfeld** beginnt mit zwei Kacheln, jeweils eine 2 oder 4, auf einem 4×4-Gitter.",
            "**Wisch** nach oben, unten, links oder rechts. Jede Kachel auf dem Feld rutscht in diese Richtung, bis sie den Rand oder eine andere Kachel erreicht.",
            "**Verschmelzen:** Treffen zwei Kacheln mit derselben Zahl aufeinander, werden sie zu einer Kachel mit doppeltem Wert. 2 und 2 ergeben 4, 4 und 4 ergeben 8 und so weiter bis 2048.",
            "**Eine neue Kachel** (eine 2, ab und zu eine 4) erscheint nach jedem Zug, der das Feld verändert, auf einem zufälligen freien Feld. Ein Wischen, das nichts bewegt, zählt nicht.",
            "**Du gewinnst**, wenn du eine 2048-Kachel baust. Du kannst weiterspielen, für eine größere Kachel und mehr Punkte.",
            "**Du verlierst**, wenn jedes Feld voll ist und keine zwei benachbarten Kacheln gleich sind, sodass kein Wischen mehr etwas verändert.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "g2048",
            rows: [
              [2, 0, 0, 2],
              [0, 0, 0, 0],
              [0, 4, 0, 0],
              [0, 0, 0, 4],
            ],
            good: ["0,0", "0,3"],
          },
          alt: "Ein 4×4-Feld mit einer 2 in jeder oberen Ecke und zwei 4en weiter unten. Die zwei 2en sind umrandet.",
          caption:
            "Wischst du hier nach links oder rechts, rutschen die zwei 2en zusammen und verschmelzen zu einer 4.",
        },
      ],
    },
    {
      heading: "Wie Kacheln rutschen und verschmelzen",
      blocks: [
        {
          type: "p",
          text: "Die Grundidee verstehen die meisten sofort. Diese drei Details bringen viele aber durcheinander:",
        },
        {
          type: "ul",
          items: [
            "**Eine Kachel verschmilzt nur einmal pro Zug.** Vier 2en in einer Reihe werden zu zwei 4en, nicht zu einer 8. Die zwei neuen 4en können beim nächsten Wischen verschmelzen.",
            "**Kacheln, die der Wand am nächsten sind, zu der du wischst, verschmelzen zuerst.** Wischst du eine Reihe aus drei 8en nach links, verschmelzen die zwei linken 8en, und die dritte rutscht daneben.",
            "**Eine verschmolzene Kachel verschmilzt im selben Zug nicht nochmal,** auch wenn sie neben einer gleichen Kachel landet. 2, 2, 4 nach links gewischt ergibt 4, 4, nicht 8.",
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [2, 2, 2, 2],
                  [4, 0, 4, 8],
                  [2, 2, 4, 0],
                  [0, 8, 8, 8],
                ],
                swipe: "left",
              },
              alt: "Vor dem Wischen. Reihe eins: 2, 2, 2, 2. Reihe zwei: 4, leer, 4, 8. Reihe drei: 2, 2, 4, leer. Reihe vier: leer, 8, 8, 8.",
              caption: "Vier Reihen, bevor nach links gewischt wird …",
            },
            {
              diagram: {
                kind: "g2048",
                rows: [
                  [4, 4, 0, 0],
                  [8, 8, 0, 0],
                  [4, 4, 0, 0],
                  [16, 8, 0, 0],
                ],
              },
              alt: "Nach dem Wischen. Reihe eins: 4, 4. Reihe zwei: 8, 8. Reihe drei: 4, 4. Reihe vier: 16, 8.",
              caption:
                "… und danach (bevor die neue Kachel erscheint). Jede Kachel ist höchstens einmal verschmolzen.",
            },
          ],
        },
      ],
    },
    {
      heading: "Wie die Punkte zählen",
      blocks: [
        {
          type: "p",
          text: "Jedes Verschmelzen bringt dir den Wert der neuen Kachel als Punkte. Zwei 2en verschmelzen bringt 4, zwei 64er bringen 128, und das letzte Paar 1024er bringt 2048. Rutschen ohne Verschmelzen bringt nichts. Weil jede große Kachel aus vielen kleineren Verschmelzungen entsteht, hat dir eine 2048-Kachel aus lauter 2en unterwegs rund 20.000 Punkte gebracht.",
        },
        {
          type: "p",
          text: "GameLake speichert deinen **Rekord** für jeden Modus, so siehst du, ob du besser wirst.",
        },
      ],
    },
    {
      heading: "Wann ist das Spiel vorbei?",
      blocks: [
        {
          type: "p",
          text: "Das Spiel ist nicht schon vorbei, nur weil das Feld voll ist. Solange zwei Kacheln, die sich berühren (nebeneinander oder übereinander), dieselbe Zahl haben, kann ein Wischen sie verschmelzen und ein Feld freimachen. Es endet erst, wenn das Feld voll ist **und** keine Nachbarn gleich sind.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "g2048",
            rows: [
              [2, 4, 2, 4],
              [4, 2, 4, 2],
              [2, 4, 2, 4],
              [4, 2, 4, 2],
            ],
          },
          alt: "Ein volles Feld, auf dem sich 2en und 4en wie ein Schachbrett abwechseln, sodass keine zwei sich berührenden Kacheln gleich sind.",
          caption:
            "Spiel vorbei: Jedes Feld ist voll, und keine zwei sich berührenden Kacheln sind gleich, also kann sich nichts bewegen.",
        },
      ],
    },
    {
      heading: "Ein einfacher Plan für deinen ersten Sieg",
      blocks: [
        {
          type: "p",
          text: "Wer wahllos wischt, kommt meist nur bis zu einer 128 oder 256 als größter Kachel. Dieser Anfängerplan bringt die meisten viel weiter:",
        },
        {
          type: "ol",
          items: [
            "**Such dir eine Ecke aus** (zum Beispiel unten links) und versuch, deine größte Kachel die ganze Partie dort zu halten.",
            "**Wisch meistens in zwei Richtungen**, für diese Ecke nach unten und nach links. Nimm rechts, wenn du feststeckst, und oben nur, wenn sich sonst nichts bewegt.",
            "**Halte die untere Reihe voll**, damit deine großen Kacheln nicht aus ihrer Position rutschen können.",
            "**Reih die Kacheln von der Ecke aus der Größe nach auf**: 256, 128, 64, 32 … So kann ein einziges Verschmelzen am Ende eine Kettenreaktion auslösen.",
          ],
        },
        {
          type: "p",
          text: "Das ist die Ecken-Strategie in Kurzform. Unsere ausführlichen [2048 Tipps](/de/ratgeber/2048-tipps/) zeigen die Schlangenkette, die Züge, die du meiden solltest, und wie du dich erholst, wenn deine große Kachel aus der Ecke gezogen wird.",
        },
      ],
    },
    {
      heading: "Typische Anfängerfehler",
      blocks: [
        {
          type: "ul",
          items: [
            "**Alles verschmelzen, was man sieht.** Ein Verschmelzen in der Mitte des Felds fühlt sich gut an, verstreut aber oft deine Kacheln. Frag dich, ob es deiner Ecke hilft.",
            "**Alle vier Richtungen gleich oft nutzen.** Dadurch wandert deine größte Kachel übers Feld, und neue Kacheln landen eingesperrt dahinter.",
            "**Vergessen, dass neue Kacheln Lücken füllen.** Jedes Wischen bringt eine Kachel, ein Zug, der neben deiner großen Kachel eine Lücke öffnet, lädt also eine 2 ein, genau dort zu landen.",
            "**Hetzen.** Das Feld kann ruhig aussehen und sich dann in ein paar Zügen füllen. Werd langsamer, sobald mehr als die Hälfte der Felder belegt ist.",
          ],
        },
      ],
    },
    {
      heading: "2048 spielen auf GameLake",
      blocks: [
        {
          type: "table",
          head: ["Modus", "Spielfeld", "Zurück"],
          rows: [
            ["Leicht", "5×5", "Ja, dein letzter Zug"],
            ["Mittel", "4×4 (die klassische Größe)", "Ja, dein letzter Zug"],
            ["Schwer", "4×4", "Nein"],
            ["Täglich", "4×4", "Nein"],
          ],
        },
        {
          type: "ul",
          items: [
            "**Steuerung:** Auf Handy oder Tablet wischen; am Computer die Pfeiltasten oder W, A, S, D.",
            "**Täglich:** Alle bekommen dieselben neuen Kacheln an denselben Stellen, die Tageswertung ist also ein faires Rennen. Sie wechselt um Mitternacht.",
            "**Weiterspielen:** Hast du 2048 gebaut, mach weiter bis 4096 oder fang ein neues Spiel an.",
            "**Klassischer Look:** wechselt zu den beigen Kacheln des ursprünglichen Webspiels.",
          ],
        },
      ],
    },
    {
      heading: "Woher 2048 kommt",
      blocks: [
        {
          type: "p",
          text: "2048 wurde vom italienischen Webentwickler **Gabriele Cirulli** geschrieben und im **März 2014** kostenlos im Web veröffentlicht. Es war eine Variante älterer Schiebe-Zahlenrätsel, und weil der Code Open Source war, folgten viele weitere Versionen. Das 4×4-Gitter, die 2en und 4en und das Ziel 2048 stammen alle aus diesem Original.",
        },
      ],
    },
  ],
  faq: [
    [
      "Was ist das Ziel von 2048?",
      "Gleiche Kacheln zu schieben und zu verschmelzen, bis du eine Kachel mit dem Wert 2048 hast. Danach kannst du für mehr Punkte weiterspielen.",
    ],
    [
      "Wie verschmelzen Kacheln bei 2048?",
      "Treffen zwei Kacheln mit derselben Zahl beim Wischen aufeinander, werden sie zu einer Kachel mit ihrer Summe. Jede Kachel kann pro Zug nur einmal verschmelzen.",
    ],
    [
      "Warum ist eine 4 statt einer 2 erschienen?",
      "Neue Kacheln sind meist 2en, aber ab und zu erscheint eine 4. Auf GameLake ist das etwa jede zehnte neue Kachel.",
    ],
    [
      "Wann ist 2048 vorbei?",
      "Wenn jedes Feld voll ist und keine zwei sich berührenden Kacheln dieselbe Zahl haben, sodass kein Wischen das Feld verändert.",
    ],
    [
      "Ist 2048 Glück oder Können?",
      "Beides. Wo neue Kacheln erscheinen, ist Zufall, aber wie du das Feld ordnest, entscheidet die meisten Partien. Eine beständige Ecken-Strategie gewinnt viel öfter als wahlloses Wischen.",
    ],
  ],
  related: ["how-to-win-2048", "block-puzzle-tips", "water-sort-puzzle-tips"],
};

export default article;
