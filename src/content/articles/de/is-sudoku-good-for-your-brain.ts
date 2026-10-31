import type { TranslatedArticle } from "../types";
import { PUZZLE } from "../en/how-to-play-sudoku";

const cells = (pred: (r: number, c: number) => boolean) => {
  const out: string[] = [];
  for (let r = 0; r < 9; r++)
    for (let c = 0; c < 9; c++) if (pred(r, c)) out.push(`${r},${c}`);
  return out;
};

const article: TranslatedArticle = {
  source: "is-sudoku-good-for-your-brain",
  slug: "ist-sudoku-gut-fuers-gehirn",
  game: "sudoku",
  title: "Ist Sudoku gut fürs Gehirn? Was die Forschung sagt",
  seoTitle: "Ist Sudoku gut fürs Gehirn? Die Forschung | GameLake",
  description:
    "Was Studien wirklich über Sudoku und das Gehirn zeigen: Rätselfans schneiden in Denktests besser ab, doch Belege gegen das Altern sind dünn.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Sudoku ist ein gutes Training für Arbeitsgedächtnis, Aufmerksamkeit und logisches Denken, und große Studien zeigen, dass Menschen, die oft Zahlenrätsel lösen, in Denktests besser abschneiden. Diese Studien zeigen aber einen **Zusammenhang, keinen Beweis**: Niemand hat gezeigt, dass Sudoku selbst den Kopf schärft oder Demenz verhindert. Spiel es, weil es dir Spaß macht und dich fordert, und kombinier es mit Bewegung und einem aktiven Sozialleben.",
  sections: [
    {
      heading: "Was dein Gehirn bei einem Sudoku tut",
      blocks: [
        {
          type: "p",
          text: "Ein Sudoku enthält keine Mathematik, verlangt aber einigen geistigen Fähigkeiten gleichzeitig viel ab. Du hältst mehrere Fakten im Kopf, während du ein Feld prüfst (**Arbeitsgedächtnis**), suchst Zeilen, Spalten und Blöcke nach dem ab, was fehlt (**Aufmerksamkeit**), und schließt Möglichkeiten Schritt für Schritt aus (**logisches Schließen**). Schwerere Rätsel bringen Planung dazu: Kandidaten im Blick behalten und Muster darin erkennen.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            shade: cells(
              (r, c) =>
                r === 4 || c === 4 || (r >= 3 && r < 6 && c >= 3 && c < 6),
            ),
            highlight: ["4,4"],
            answer: { "4,4": "5" },
          },
          alt: "Ein Sudoku-Gitter, in dem Zeile, Spalte und Block des mittleren Felds eingefärbt sind. Zusammen enthalten sie jede Zahl außer der 5, also kommt eine grüne 5 in die Mitte.",
          caption:
            "Um diese 5 einzutragen, musst du acht andere Zahlen aus drei Richtungen gleichzeitig im Kopf behalten: Das ist Arbeitsgedächtnis bei der Arbeit.",
        },
        {
          type: "p",
          text: "Deshalb fühlt sich Sudoku auf gute Art anstrengend an. Die Frage, die Forscher stellen, ist, ob das Training dieser Fähigkeiten in einem Rätsel sie auch im Alltag stärker macht.",
        },
      ],
    },
    {
      heading: "Was die Forschung sagt",
      blocks: [
        {
          type: "h3",
          text: "Rätselfans schneiden in Denktests besser ab",
        },
        {
          type: "p",
          text: "Die größte Studie zu Zahlenrätseln stammt aus der britischen Online-Studie PROTECT. Brooker und Kollegen (2019, International Journal of Geriatric Psychiatry) fragten 19.078 gesunde Erwachsene zwischen 50 und 93 Jahren, wie oft sie Zahlenrätsel wie Sudoku lösen, und ließen sie dann eine Reihe kognitiver Tests machen. Je öfter jemand Rätsel löste, desto besser schnitt er tendenziell bei Aufmerksamkeit, Schlussfolgern und Gedächtnis ab.",
        },
        {
          type: "p",
          text: "Eine kleinere Studie weist in dieselbe Richtung. Cutting, Copeland und McNab (2023, Heliyon) testeten das Arbeitsgedächtnis von 181 Erwachsenen zwischen 60 und 81 Jahren und fragten, welche digitalen Spiele sie spielten. Wer vor allem Rätselspiele spielte, darunter Sudoku, Wortsuchrätsel und Kreuzworträtsel, konnte Informationen etwa so gut im Kopf behalten und Ablenkungen ignorieren wie die jüngeren Erwachsenen in der Studie.",
        },
        {
          type: "h3",
          text: "Aber ein Zusammenhang ist kein Beweis",
        },
        {
          type: "p",
          text: "Beide Studien sind **korrelativ**: Sie vergleichen Menschen, die schon Rätsel lösen, mit Menschen, die es nicht tun. Daraus lässt sich nicht ablesen, in welche Richtung der Effekt geht. Wer geistig fit bleibt, mag Rätsel vielleicht einfach lieber, und Rätselfans unterscheiden sich womöglich in Bildung, Gesundheit oder Lebensstil. Das sagen die Forscher selbst, und die Rätselgewohnheiten wurden von den Teilnehmern selbst angegeben.",
        },
        {
          type: "h3",
          text: "Bremst es das Altern?",
        },
        {
          type: "p",
          text: "Studien, die dieselben Menschen über Jahre begleiten, liefern eine gemischtere Antwort. Staff, Hogan, Williams und Whalley (2018, BMJ) begleiteten 498 Menschen aus Aberdeen, geboren 1936, bis zu 15 Jahre lang. Wer mehr geistige Beschäftigung angab, auch Problemlösen, hatte **höhere** Werte in Denktests, aber diese Werte **sanken genauso schnell** wie bei allen anderen. Mit den Worten der Autoren: Es verschaffte ihnen einen höheren Ausgangspunkt, keinen Schutz vor dem Abbau.",
        },
        {
          type: "p",
          text: "Altschul und Deary (2019, The Journals of Gerontology: Series B) begleiteten 1.091 Menschen der Lothian Birth Cohort 1936 vom 70. bis zum 79. Lebensjahr. Wer mehr spielte (die Frage umfasste Karten, Schach, Bingo und Kreuzworträtsel), zeigte weniger geistigen Abbau, vor allem beim Gedächtnis. Ein ermutigendes Ergebnis, aber wieder eine Beobachtungsstudie, und Sudoku wurde nicht für sich betrachtet.",
        },
        {
          type: "h3",
          text: "Überträgt sich das Üben auf den Alltag?",
        },
        {
          type: "p",
          text: "Hier sind die Belege am schwächsten. Ein großer Überblick über die Forschung zu kommerziellem Gehirntraining von Simons und Kollegen (2016, Psychological Science in the Public Interest) fand, dass Menschen zuverlässig besser in den Aufgaben werden, die sie üben, aber kaum Belege dafür, dass sich die Fortschritte auf andere Aufgaben oder den Alltag übertragen. Es gibt keinen Grund anzunehmen, dass Sudoku eine Ausnahme ist: Wer viel Sudoku spielt, wird ganz sicher besser in Sudoku.",
        },
      ],
    },
    {
      heading: "Ist Sudoku also gut fürs Gehirn?",
      blocks: [
        {
          type: "table",
          head: ["Behauptung", "Was die Belege sagen"],
          rows: [
            [
              "Sudoku trainiert Gedächtnis, Aufmerksamkeit und Logik",
              "Ja. Genau das gehört zum Lösen dazu.",
            ],
            [
              "Rätselfans denken schärfer",
              "Im Durchschnitt ja, in großen Studien mit älteren Erwachsenen.",
            ],
            [
              "Sudoku verursacht dieses schärfere Denken",
              "Nicht gezeigt. Die Studien können Ursache und Wirkung nicht trennen.",
            ],
            [
              "Sudoku bremst das geistige Altern",
              "Gemischt. Manche Langzeitstudien sehen weniger Abbau, andere nicht.",
            ],
            [
              "Sudoku verhindert Demenz",
              "Keine Belege. Forscher hüten sich davor, das zu behaupten.",
            ],
          ],
        },
        {
          type: "p",
          text: "Gesundheitsorganisationen sind ebenso vorsichtig. Die Leitlinien der Weltgesundheitsorganisation von 2019 zur Senkung des Risikos für geistigen Abbau sagen, kognitives Training **kann** älteren Erwachsenen **angeboten werden**, eine bewusst zurückhaltende Empfehlung, während körperliche Aktivität **empfohlen werden sollte**. Wenn du deinem Gehirn etwas Gutes tun willst, ist ein täglicher Spaziergang besser belegt als ein tägliches Rätsel. Die gute Nachricht: Du musst dich nicht entscheiden.",
        },
      ],
    },
    {
      heading: "So holst du das Meiste aus Sudoku heraus",
      blocks: [
        {
          type: "ul",
          items: [
            "**Bleib gefordert.** Ein Rätsel, das du auf Autopilot schaffst, bringt dich nicht weiter. Fühlt sich Leicht schnell an, steig eine Stufe auf.",
            "**Lern neue Techniken**, statt immer dieselbe zu wiederholen. Auf GameLake braucht Leicht Einer, Mittel Paare und Schwer Block-Linien-Techniken; die [Sudoku Lösungsstrategien](/de/ratgeber/sudoku-loesungsstrategien/) erklären sie.",
            "**Nutz Tipps zum Lernen, nicht zum Fertigwerden.** **Zeig's mir** auf GameLake kreist die Zahlen ein, auf die es ankommt, und erklärt den Schritt in einfachen Worten, so lernst du die Denkweise.",
            "**Sorg für Abwechslung.** Vielfalt heißt neue Arten zu denken: Probier [Nonogramme](/de/ratgeber/nonogramm-loesen/), Minesweeper oder ein Kreuzworträtsel neben Sudoku.",
            "**Mach daraus eine Gewohnheit, die dir Spaß macht.** Ein kurzes tägliches Rätsel lässt sich leicht durchhalten. Das tägliche Sudoku ist für alle gleich und baut eine Serie auf.",
            "**Hör dort nicht auf.** Bewegung, guter Schlaf und Zeit mit anderen Menschen zählen alle für ein gesundes Gehirn.",
          ],
        },
        {
          type: "p",
          text: "Neu im Spiel? Fang mit [Sudoku lösen für Anfänger](/de/ratgeber/sudoku-loesen-fuer-anfaenger/) an und spiel dann ein Rätsel auf der Stufe, die dich zum Nachdenken bringt.",
        },
      ],
    },
  ],
  faq: [
    [
      "Ist Sudoku gut fürs Gehirn?",
      "Es trainiert Arbeitsgedächtnis, Aufmerksamkeit und Schlussfolgern, und wer Zahlenrätsel löst, schneidet in Denktests oft besser ab. Die Studien zeigen aber einen Zusammenhang, keinen Beweis, dass Sudoku besseres Denken bewirkt.",
    ],
    [
      "Verhindert Sudoku Demenz?",
      "Dafür gibt es keine guten Belege. Studien mit Rätselspielern sind Beobachtungsstudien, und Forscher hüten sich davor zu behaupten, dass Rätsel das Demenzrisiko senken.",
    ],
    [
      "Verbessert Sudoku das Gedächtnis?",
      "Ältere Erwachsene, die Rätselspiele spielen, haben tendenziell ein besseres Arbeitsgedächtnis, aber keine Studie hat gezeigt, dass Sudoku die Verbesserung bewirkt. Besser in Sudoku selbst wirst du aber ganz sicher.",
    ],
    [
      "Ist Sudoku besser fürs Gehirn als Kreuzworträtsel?",
      "Dafür gibt es keine guten Belege, weder so noch so. Sie nutzen verschiedene Fähigkeiten (Logik und Zahlen gegenüber Wörtern und Wissen), beides zu machen bringt also Abwechslung.",
    ],
    [
      "Wie oft sollte ich Sudoku spielen?",
      "So oft, wie es dir Spaß macht. Ein tägliches Rätsel auf einer Stufe, die dich fordert, ist eine gute Gewohnheit, neben Bewegung und sozialen Aktivitäten.",
    ],
  ],
  related: ["how-to-play-sudoku", "sudoku-when-stuck", "nonogram-techniques"],
};

export default article;
