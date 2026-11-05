import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "farkle-strategy",
  slug: "farkle-strategie",
  game: "farkle",
  title: "Farkle-Strategie: Wann würfeln, wann sichern?",
  seoTitle: "Farkle-Strategie: Wann würfeln, wann sichern? | GameLake",
  description:
    "Farkle-Strategie mit echten Zahlen: wie oft ein Farkle mit 1 bis 6 Würfeln kommt, welche Würfel du behältst, wann du sicherst und die letzte Runde.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Der Kern jeder Farkle-Strategie sind die Wahrscheinlichkeiten: Mit **6 Würfeln kommt ein Farkle nur in etwa 2 %** der Würfe, mit 5 Würfeln in etwa 8 %, mit 4 in etwa 16 %, mit 3 in etwa 28 %, mit **2 Würfeln in 44 %** und mit **1 Würfel in 67 %**. Also: **Würfle weiter, solange du 4 oder mehr Würfel hast**, und mit 2 oder weniger **sicherst** du, außer deine Zugsumme ist noch klein. Behalte nicht jeden punktenden Würfel: Wer weniger beiseitelegt (nur eine 1 statt einer 1 und einer 5), hat mehr Würfel zum Werfen und sicherere Züge.",
  sections: [
    {
      heading: "Wie wahrscheinlich ist ein Farkle?",
      blocks: [
        {
          type: "table",
          head: ["Würfel im Wurf", "Farkle-Risiko", "Anders gesagt"],
          rows: [
            ["6", "2,3 %", "Etwa 1 Wurf von 43"],
            ["5", "7,7 %", "Etwa 1 von 13"],
            ["4", "15,7 %", "Etwa 1 von 6"],
            ["3", "27,8 %", "Mehr als 1 von 4"],
            ["2", "44,4 %", "Fast die Hälfte"],
            ["1", "66,7 %", "2 von 3"],
          ],
          caption: "Die Chance, dass ein Wurf keinen punktenden Würfel hat, nach der gängigen modernen Wertung.",
        },
        {
          type: "p",
          text: "Alles andere ergibt sich aus dieser Tabelle. Sechs oder fünf Würfel zu werfen kostet fast nichts, vier sind ein faires Risiko, und zwei oder einer sind ein Münzwurf, den du meistens verlierst. Hab die Zahlen bei jeder Entscheidung im Kopf.",
        },
      ],
    },
    {
      heading: "Weniger behalten, mehr würfeln",
      blocks: [
        {
          type: "p",
          text: "Du musst bei jedem Wurf mindestens einen punktenden Würfel beiseitelegen, aber nicht alle. Oft ist es am besten, **nur einen** zu behalten: den wertvollsten einzelnen Würfel, meistens eine 1. So bleiben mehr Würfel für den nächsten Wurf, also ein kleineres Farkle-Risiko und eine bessere Chance auf eine große Kombination.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Gierig", dice: [1, 5, 2, 3, 6, 6], keep: [0, 1], pts: "150 · 4 übrig" },
              { label: "Besser", dice: [1, 5, 2, 3, 6, 6], keep: [0], dim: [1], pts: "100 · 5 übrig" },
            ],
          },
          alt: "Zweimal derselbe Wurf: 1, 5, 2, 3, 6, 6. In der Reihe Gierig sind die 1 und die 5 eingekreist, 150 Punkte mit 4 übrigen Würfeln. In der Reihe Besser ist nur die 1 eingekreist und die 5 abgeblendet, 100 Punkte mit 5 übrigen Würfeln.",
          caption: "Die 5 zu behalten bringt jetzt 50, aber dann wirfst du 4 Würfel (16 % Farkle) statt 5 (8 %).",
        },
        {
          type: "p",
          text: "Die Ausnahme: Wenn dir alles zu behalten **heiße Würfel** bringt, weil alle sechs Würfel punkten, leg alle beiseite und wirf wieder sechs.",
        },
      ],
    },
    {
      heading: "Wann du sichern solltest",
      blocks: [
        {
          type: "p",
          text: "Eine einfache Regel, die für die meisten Spieler gut funktioniert:",
        },
        {
          type: "table",
          head: ["Würfel zum Werfen", "Sichern ab einer Zugsumme von…"],
          rows: [
            ["6", "Nie: immer würfeln"],
            ["5", "etwa 2.000"],
            ["4", "etwa 1.000"],
            ["3", "etwa 400"],
            ["2", "etwa 300"],
            ["1", "etwa 300"],
          ],
          caption: "Grobe Grenzen zum Sichern in der Mitte einer Partie.",
        },
        {
          type: "p",
          text: "Das sind Richtwerte, keine Gesetze. Je größer deine Zugsumme, desto mehr hast du zu verlieren, und desto vorsichtiger solltest du sein. Und der Spielstand zählt noch mehr, wie die nächsten Abschnitte zeigen.",
        },
      ],
    },
    {
      heading: "Spiel auf den Spielstand",
      blocks: [
        {
          type: "ul",
          items: [
            "**Hinten?** Geh mehr Risiko. Sichere 300 holen keinen Spieler ein, der 3.000 vorn liegt; du brauchst große Züge.",
            "**Vorn?** Sichere kleinere Züge und lass die anderen das Risiko eingehen, um dich einzuholen.",
            "**Kurz vor 10.000?** Sichere sofort, wenn du als Erster darüber bist; dann müssen dich alle anderen in einem einzigen Zug schlagen.",
          ],
        },
      ],
    },
    {
      heading: "Die letzte Runde",
      blocks: [
        {
          type: "p",
          text: "Sobald jemand 10.000 erreicht, haben alle anderen noch einen Zug. In diesem Zug spielen die Grenzen oben überhaupt keine Rolle: **Du musst am Führenden vorbei**, also würfle weiter, bis du es bist. 800 zu sichern, wenn du 1.200 gebraucht hättest, ist genau dasselbe wie ein Farkle.",
        },
        {
          type: "p",
          text: "Bist du der Führende, kannst du nur noch zuschauen. Darum kann es sich gegen Ende lohnen, vor dem Sichern ein gutes Stück über 10.000 zu würfeln.",
        },
      ],
    },
    {
      heading: "Auf heiße Würfel spielen",
      blocks: [
        {
          type: "p",
          text: "Mit zwei übrigen Würfeln steht das Farkle-Risiko schlecht, aber punkten beide, bekommst du alle sechs zurück. Mit einem übrigen Würfel schafft das eine 1 oder 5 (eine Chance von drei). Früh im Zug, mit kleiner Summe, kann sich das Wagnis lohnen. Spät im Zug, mit 1.500 auf dem Spiel, fast nie.",
        },
      ],
    },
    {
      heading: "Üben mit Zeig's mir",
      blocks: [
        {
          type: "p",
          text: "Schalte **Zeig's mir** in [Farkle auf GameLake](/de/spiele/farkle/) ein, und Hops sagt dir, welche Würfel du behalten und ob du würfeln oder sichern solltest, jedes Mal mit dem Farkle-Risiko. Auf **Schwer** spielt Hops auf Sieg: Er behält weniger Würfel, um mehr zu werfen, und passt sein Sichern an die übrigen Würfel und alle Punktestände an. Ein guter Gegner zum Lernen. Die Grundlagen findest du in den [Farkle-Regeln](/de/ratgeber/farkle-regeln/) und der [Punktetabelle](/de/ratgeber/farkle-punkte/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Wie hoch ist die Wahrscheinlichkeit für einen Farkle?",
      "Etwa 2,3 % mit 6 Würfeln, 7,7 % mit 5, 15,7 % mit 4, 27,8 % mit 3, 44,4 % mit 2 und 66,7 % mit 1.",
    ],
    [
      "Wann sollte man bei Farkle aufhören zu würfeln?",
      "Meistens, wenn du nur noch 2 oder 3 Würfel hast und ein paar Hundert Punkte oder mehr im Zug. Mit 4 oder mehr Würfeln würfelst du weiter, außer dein Zug ist schon sehr groß.",
    ],
    [
      "Sollte man immer jeden punktenden Würfel behalten?",
      "Nein. Wer nur seinen besten Würfel behält, etwa eine einzelne 1, hat mehr Würfel zum Werfen und ein kleineres Farkle-Risiko.",
    ],
    [
      "Was ist die beste Strategie am Ende einer Farkle-Partie?",
      "Hat jemand 10.000 erreicht, würfle weiter, bis du an ihm vorbei bist: Alles darunter verliert. Bist du kurz davor, als Erster 10.000 zu erreichen, versuch mit etwas Abstand darüberzukommen.",
    ],
  ],
  related: ["farkle-rules", "farkle-scoring", "ludo-strategy", "dominoes-strategy"],
};

export default article;
