import type { TranslatedArticle } from "../types";

const DEAL = [
  ["Qh"],
  ["3s", "8c"],
  ["Kd", "6h", "Jc"],
  ["2d", "10c", "5h", "Ah"],
  ["7s", "4h", "Qs", "9d", "3c"],
  ["Jd", "6c", "9s", "8h", "2c", "10d"],
  ["Kc", "5d", "4s", "7d", "Ad", "Js", "6s"],
];

const article: TranslatedArticle = {
  source: "pyramid-solitaire-strategy",
  slug: "solitaer-pyramide-strategie",
  game: "pyramid",
  title: "Solitär-Pyramide-Strategie: 8 Tipps für mehr Siege",
  seoTitle: "Solitär-Pyramide-Strategie: 8 Tipps | GameLake",
  description:
    "Gewinne öfter bei Solitär Pyramide: Paare in der Pyramide bilden, unten zuerst abräumen, Paare klug wählen, Blockaden erkennen und Durchgänge sparen.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Der Schlüssel zum Sieg bei Solitär Pyramide ist, **Pyramidenkarten miteinander zu paaren, bevor du den Stapel benutzt**: Karten auf der Ablage kommen im nächsten Durchgang wieder, Pyramidenkarten verschwinden nur, wenn du sie paarst. Räum **zuerst die unteren Reihen** ab, denn jede untere Karte verdeckt zwei darüber. Schau vor jedem Paar, **was es freilegt**, und achte auf **Blockaden**, etwa eine 4 auf der einzigen 9, die sie entfernen könnte.",
  sections: [
    {
      heading: "1. Paare zuerst Pyramidenkarten",
      blocks: [
        {
          type: "p",
          text: "Jede Karte im Stapel kommt im nächsten Durchgang wieder (solange du Durchgänge hast), aber eine Pyramidenkarte geht nur weg, wenn du sie paarst. Kann eine freie Pyramidenkarte mit **einer anderen Pyramidenkarte** ein Paar bilden, ist das deshalb meist der beste Zug. Heb dir den Stapel für Karten auf, die in der Pyramide keinen Partner haben.",
        },
      ],
    },
    {
      heading: "2. Arbeite von unten nach oben",
      blocks: [
        {
          type: "p",
          text: "Jede Pyramidenkarte wird von zwei Karten der Reihe darunter verdeckt. Die unterste Reihe abzuräumen legt mehr neue Karten frei, eine Karte nahe der Spitze wegzunehmen legt nichts frei. Hast du die Wahl zwischen zwei gleichwertigen Paaren, nimm das weiter unten.",
        },
      ],
    },
    {
      heading: "3. Schau, was ein Paar freilegt",
      blocks: [
        {
          type: "p",
          text: "Bevor du ein Paar wegnimmst, sieh nach, welche Karten es freigibt. Die besten Paare **legen neue Paare** für Karten frei, die du schon zur Hand hast.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: DEAL,
            stock: 20,
            waste: "Qc",
            labels: ["Stapel", "Ablage"],
            ring: ["7d", "6s", "Ad", "Qc", "8h", "5d"],
            pairs: [
              ["7d", "6s"],
              ["Ad", "Qc"],
            ],
          },
          alt: "Eine Pyramiden-Auslage mit der Kreuz-Dame auf der Ablage. Karo-7 und Pik-6 der untersten Reihe sind durch eine grüne gestrichelte Linie verbunden, ebenso das Karo-Ass und die Kreuz-Dame der Ablage. Die Herz-8 darüber und die Karo-5 der untersten Reihe haben einen grünen Ring.",
          caption: "Nimm 7 + 6 und Ass + Dame weg: Zusammen legen sie die Herz-8 frei, die mit der schon freien 5 ein Paar bildet.",
        },
        {
          type: "tip",
          text: "Ein Paar, das nichts freilegt, ist in Ordnung, wenn es nichts Besseres gibt, aber ein Paar, das eine sofort spielbare Karte freilegt, ist zwei Züge wert.",
        },
      ],
    },
    {
      heading: "4. Erkenne Blockaden früh",
      blocks: [
        {
          type: "p",
          text: "Der häufigste Grund zu verlieren: Eine Karte liegt auf der Karte, mit der sie ein Paar bilden würde. Eine 4, die eine 9 verdeckt, kann nie mit dieser 9 gepaart werden, denn die 9 wird erst frei, wenn die 4 weg ist. Beide brauchen einen **anderen** Partner, also musst du ihnen die anderen 4er und 9er aufheben.",
        },
        {
          type: "diagram",
          diagram: { kind: "pyramid", rows: DEAL, warn: ["4s", "9s"], note: "Die Pik-4 verdeckt die Pik-9" },
          alt: "Die Pyramiden-Auslage mit der Pik-4 der untersten Reihe und der Pik-9 direkt darüber, beide mit orangem Ring markiert.",
          caption: "Die Pik-4 verdeckt die Pik-9. Heb eine andere 9 für die 4 und eine andere 4 für die 9 auf.",
        },
        {
          type: "p",
          text: "Bei Königen gibt es das nicht: Sie gehen allein und blockieren nie etwas, Pyramidenkönige sind also nie ein Problem. Aber eine Dame auf einem Ass, ein Bube auf einer 2 und Ähnliches verdienen schon beim ersten Blick Aufmerksamkeit.",
        },
      ],
    },
    {
      heading: "5. Zähl die übrigen Paare",
      blocks: [
        {
          type: "p",
          text: "Von jedem Wert gibt es vier Karten. Sind schon drei 9er weg und liegen noch zwei 4er in der Pyramide, wird eine dieser 4er nie verschwinden, und das Spiel ist nicht mehr zu gewinnen. Wenn du die Paare grob mitzählst (vor allem 6–7, 5–8 und 4–9, die man leicht im Stapel verbraucht), weißt du, wann du ein Ablage-Paar **nicht** nehmen solltest.",
        },
      ],
    },
    {
      heading: "6. Nutz die Ablage, wenn nur noch wenige Durchgänge bleiben",
      blocks: [
        {
          type: "p",
          text: "Mit unbegrenzten Durchgängen (Stufe Leicht auf GameLake) gibt es keine Eile: Lass eine Ablagekarte ruhig vorbeigehen, wenn die Pyramide sie später brauchen könnte. Auf **Mittel und Schwer** zählt jeder Durchgang, also solltest du eine passende Ablagekarte meist nutzen, vor allem im letzten Durchgang, wenn sie nicht mehr wiederkommt.",
        },
      ],
    },
    {
      heading: "7. Verschwende keine Karte, die die Pyramide braucht",
      blocks: [
        {
          type: "p",
          text: "Eine Ablagekarte mit einer anderen aus Ablage oder Stapel zu paaren, nimmt sie weg, aber auch einen Partner, den die Pyramide vielleicht gebraucht hätte. Liegen noch viele 6er und 7er in der Pyramide, überleg zweimal, bevor du eine 6 und eine 7 aus dem Stapel zusammen wegnimmst.",
        },
      ],
    },
    {
      heading: "8. Steckst du fest, nimm Züge zurück und schau neu hin",
      blocks: [
        {
          type: "p",
          text: "Die meisten verlorenen Spiele kommen von einem Paar, das ein paar Züge zu früh weggenommen wurde. Auf GameLake kannst du Züge zurücknehmen, und **Zeig's mir** fragt den Löser nach einem Zug, der die Auslage lösbar hält: Hops hebt ihn hervor und sagt dir, warum. Gibt es keinen Weg zum Sieg mehr, schlägt er vor, ein paar Züge zurückzunehmen.",
        },
        {
          type: "p",
          text: "Neu dabei? Fang mit den [Regeln von Solitär Pyramide](/de/ratgeber/solitaer-pyramide-regeln/) an und [probier dann eine Auslage](/de/spiele/solitaer-pyramide/). Jede ist lösbar.",
        },
      ],
    },
  ],
  faq: [
    [
      "Was ist die beste Strategie für Solitär Pyramide?",
      "Pyramidenkarten miteinander paaren, bevor du den Stapel nutzt, zuerst die unteren Reihen abräumen und vor jedem Paar schauen, was es freilegt.",
    ],
    [
      "Warum gewinne ich bei Solitär Pyramide nie?",
      "Oft, weil eine Karte auf ihrem einzigen Partner liegt oder Paare im Stapel verbraucht wurden. Außerdem sind viele zufällige Auslagen nicht lösbar; GameLake gibt nur lösbare Spiele aus.",
    ],
    [
      "Wie viel Prozent der Solitär-Pyramide-Spiele kann man gewinnen?",
      "Bei zufälligen Auslagen und begrenzten Durchgängen nur eine Minderheit. Mehr Durchgänge durch den Stapel erhöhen die Chancen stark.",
    ],
    [
      "Sollte man Könige sofort entfernen?",
      "Ja. Ein König geht allein und braucht nie einen Partner, ihn wegzunehmen, sobald er frei ist, kostet nichts.",
    ],
  ],
  related: ["how-to-play-pyramid-solitaire", "how-to-win-solitaire", "freecell-strategy", "spider-solitaire-strategy"],
};

export default article;
