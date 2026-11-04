import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "freecell-strategy",
  slug: "freecell-strategie",
  game: "freecell",
  title: "FreeCell Strategie: So gewinnst du (fast) jedes Spiel",
  seoTitle: "FreeCell Strategie: Fast jedes Spiel gewinnen | GameLake",
  description:
    "Fast jedes FreeCell-Spiel ist lösbar. Erst planen, Asse freilegen, freie Zellen leer halten, um leere Spalten kämpfen und lange Folgen verschieben.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Fast jedes FreeCell-Spiel lässt sich gewinnen: Von den 32.000 Spielen der ursprünglichen Windows-Version ist nur **#11982** unlösbar. Um zu gewinnen, **planst du, bevor du ziehst**, gräbst zuerst **Asse und niedrige Karten** aus, nutzt **freie Zellen sparsam** und arbeitest auf eine **leere Spalte** hin. Die ist mehr wert als jede freie Zelle, denn sie verdoppelt, wie viele Karten du auf einmal verschieben kannst.",
  sections: [
    {
      heading: "Ist jedes FreeCell-Spiel lösbar?",
      blocks: [
        {
          type: "p",
          text: "Fast. Dafür ist FreeCell berühmt: Mit allen Karten offen und vier freien Zellen hat die klassische Windows-Reihe aus 32.000 nummerierten Spielen **nur ein einziges**, das sich nicht lösen lässt: **Spiel #11982**. Computerstudien mit viel größeren Reihen haben weitere unlösbare Spiele gefunden, aber sie sind extrem selten.",
        },
        {
          type: "p",
          text: "Verlierst du eine Partie FreeCell, liegt es also fast sicher an der Planung, nicht am Pech, und genau das macht es so befriedigend. Auf GameLake kommt jedes Spiel aus den ersten 600 klassischen Nummern, und alle lassen sich gewinnen.",
        },
      ],
    },
    {
      heading: "Die Strategien",
      blocks: [
        {
          type: "h3",
          text: "1. Lies das ganze Spiel vor deinem ersten Zug",
        },
        {
          type: "p",
          text: "Nichts ist verdeckt, die erste Minute ist also die wertvollste. Such die vier Asse und die 2er, zähl, wie viele Karten auf jeder liegen, und halte nach einer kurzen Spalte Ausschau, die du leeren könntest. Plane dann die ersten paar Züge, bevor du eine Karte anfasst.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              { up: ["J♦", "K♦", "2♠", "4♣", "3♠", "6♦", "6♠"] },
              { up: ["2♦", "K♣", "K♠", "5♣", "10♦", "8♠", "9♣"] },
              { up: ["9♥", "9♠", "9♦", "10♠", "4♠", "8♦", "2♥"] },
              { up: ["J♣", "5♠", "Q♦", "Q♥", "10♥", "Q♠", "6♥"] },
              { up: ["5♦", "A♦", "J♠", "4♥", "8♥", "6♣"] },
              { up: ["7♥", "Q♣", "A♠", "A♣", "2♣", "3♦"] },
              { up: ["7♣", "K♥", "A♥", "4♦", "J♥", "8♣"] },
              { up: ["5♥", "3♥", "3♣", "7♠", "7♦", "10♣"] },
            ],
            warn: ["c4.1", "c5.2", "c5.3", "c6.2"],
            numbers: true,
          },
          alt: "FreeCell-Spiel Nummer 1 mit den vier Assen orange umrandet: Karo-Ass in Spalte 5 unter vier Karten, Kreuz-Ass in Spalte 6 unter zwei Karten mit dem Pik-Ass direkt darunter und Herz-Ass in Spalte 7 unter drei Karten.",
          caption:
            "Die Asse in Spiel #1. Spalte 6 ist der naheliegende Start: zwei Asse unter nur zwei Karten.",
        },
        {
          type: "h3",
          text: "2. Leg zuerst Asse und niedrige Karten frei",
        },
        {
          type: "p",
          text: "Tief verschüttete niedrige Karten verlieren Partien: Solange das A♦ nicht abgelegt ist, kann kein Karo nach oben. Richte jeden frühen Zug darauf aus, ein Ass oder eine 2 freizulegen. In Spiel #1 bringen 3♦ und 2♣ aus Spalte 6 in freie Zellen gleich drei Karten auf die Ablagestapel (diese Eröffnung zeigen die [FreeCell Regeln](/de/ratgeber/freecell-regeln/)).",
        },
        {
          type: "h3",
          text: "3. Freie Zellen sind teuer",
        },
        {
          type: "p",
          text: "Eine freie Zelle ist leicht gefüllt und schwer wieder leer: Die Karte darin wartet auf genau den richtigen Platz. Jede belegte Zelle verkleinert außerdem die Folgen, die du verschieben kannst. Nutz eine Zelle, wenn sie dich klar näher an eine niedrige Karte bringt, und sei sehr vorsichtig mit der **letzten**, denn danach kannst du nur noch einzelne Karten ziehen.",
        },
        {
          type: "h3",
          text: "4. Kämpf um eine leere Spalte",
        },
        {
          type: "p",
          text: "Eine leere Spalte nimmt jede Karte oder Folge auf, und sie **verdoppelt** die Länge der Folgen, die du verschieben kannst. Mit vier leeren freien Zellen kannst du 5 Karten verschieben; mit einer leeren Spalte dazu sind es 10. Die kurzen Spalten (5 bis 8 beginnen mit sechs Karten) lohnen sich also früh zum Abräumen, und ist eine Spalte leer, füll sie nicht mit einer einzelnen Karte, außer diese Karte schaltet etwas Großes frei.",
        },
        {
          type: "table",
          head: ["Du hast", "Längste Folge, die du verschieben kannst"],
          rows: [
            ["4 freie Zellen, keine leere Spalte", "5 Karten"],
            ["2 freie Zellen, 1 leere Spalte", "6 Karten"],
            ["4 freie Zellen, 1 leere Spalte", "10 Karten"],
            ["0 freie Zellen, 2 leere Spalten", "4 Karten"],
          ],
          caption: "(leere freie Zellen + 1) × 2 für jede leere Spalte.",
        },
        {
          type: "h3",
          text: "5. Verschieb ganze Folgen auf einmal",
        },
        {
          type: "p",
          text: "Du musst eine Folge nicht Karte für Karte durch die freien Zellen schieben: Wenn du Platz hast, verschieb sie auf einmal und lass das Spiel die Schritte machen. Prüf vorher die Grenze, vor allem, wenn Zellen teilweise belegt sind.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [{ card: "Q♣" }, {}, {}, {}],
            topLabels: [{ from: 0, to: 3, text: "Freie Zellen: 3 leer" }],
            columns: [
              { up: ["4♥", "10♥"] },
              { up: ["K♦", "9♠", "8♥", "7♣", "6♦"] },
            ],
            ring: ["c1.1-"],
            arrows: [["c1.1", "c0+"]],
            note: "4 Karten, 3 leere Zellen: (3 + 1) × 1 = 4. Erlaubt.",
          },
          alt: "Eine freie Zelle hält die Kreuz-Dame, drei sind leer. Eine Folge aus Pik-9, Herz-8, Kreuz-7 und Karo-6 ist umrandet, und ein Pfeil verschiebt sie auf die Herz-10 in der Spalte daneben.",
          caption:
            "Mit drei leeren Zellen (und keiner leeren Spalte) kannst du genau vier Karten verschieben. Eine belegte Zelle mehr, und dieser Zug wäre unmöglich.",
        },
        {
          type: "h3",
          text: "6. Füll leere Spalten mit langen Folgen, am besten ab einem König",
        },
        {
          type: "p",
          text: "Ein König kann nie auf eine andere Karte, ganz hinten in einer Spalte steht er also am perfekten Platz. Wenn du eine leere Spalte füllst, ist eine lange Folge, die mit einem König beginnt, ideal: Sie muss nie wieder ziehen.",
        },
        {
          type: "h3",
          text: "7. Verschütte keine niedrigen Karten",
        },
        {
          type: "p",
          text: "Bevor du Karten auf eine Spalte legst, schau, was darunter liegt. Baust du eine lange Folge auf einer 2 auf, musst du die ganze Folge später nochmal verschieben. Bau lieber auf Spalten, in denen nur hohe Karten liegen.",
        },
        {
          type: "h3",
          text: "8. Leg Karten nicht zu früh ab",
        },
        {
          type: "p",
          text: "Eine rote 6 auf ihrem Ablagestapel kann keine schwarze 5 mehr aufnehmen. GameLake legt Karten nur automatisch ab, wenn sie nicht mehr gebraucht werden können; leg andere nur von Hand ab, wenn es klar hilft. Warst du zu schnell, kannst du die oberste Karte eines Ablagestapels zurück auf eine Spalte ziehen.",
        },
        {
          type: "h3",
          text: "9. Nimm Züge zurück und frag Hops",
        },
        {
          type: "p",
          text: "Weil es kein Glück gibt, ist Zurück ein Lernwerkzeug: Stockt ein Plan, geh zurück zu der Stelle, an der du dich entschieden hast, und probier den anderen Weg. GameLake merkt sich bis zu 60 Züge. Bei **Zeig's mir** markiert Hops einen guten Zug und erklärt ihn, zum Beispiel welche verschüttete niedrige Karte er ausgräbt, und prüft mit einem Solver, dass das Spiel noch zu gewinnen ist.",
        },
      ],
    },
    {
      heading: "Eine kurze Checkliste",
      blocks: [
        {
          type: "ol",
          items: [
            "Leg jedes Ass und jede 2 ab, die du kannst.",
            "Mach einen Zug, der ein Ass oder eine niedrige Karte freilegt, möglichst ohne freie Zelle.",
            "Leere eine kurze Spalte oder komm bis auf eine Karte heran.",
            "Nutz freie Zellen nur für einen klaren Vorteil und halte wenn möglich mindestens eine leer.",
            "Füll eine leere Spalte mit einer langen Folge, am besten einer, die mit einem König beginnt.",
          ],
        },
        {
          type: "p",
          text: "Fang auf Leicht an, um das Planen zu üben, und steig dann auf Mittel, Schwer und Täglich um. Für die Verwandten von FreeCell mit verdeckten Karten lies [Solitär gewinnen: 10 Tricks](/de/ratgeber/solitaer-gewinnen-tricks/) und die [Spider Solitär Strategie](/de/ratgeber/spider-solitaer-strategie/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Ist jedes FreeCell-Spiel lösbar?",
      "Fast. Von den 32.000 klassischen Windows-Spielen lässt sich nur #11982 nicht gewinnen. Auch in größeren Reihen gibt es unlösbare Spiele, aber sie sind extrem selten. Jedes Spiel auf GameLake lässt sich gewinnen.",
    ],
    [
      "Was ist das schwerste FreeCell-Spiel?",
      "Spiel #11982 ist das berühmte, weil es das einzige unlösbare unter den ursprünglichen 32.000 ist. Bei lösbaren Spielen hängt die Schwierigkeit davon ab, wie tief die niedrigen Karten verschüttet sind; auf GameLake wählt die Stufe Schwer die Spiele, die ein Solver am schwersten fand.",
    ],
    [
      "Ist eine leere Spalte besser als eine freie Zelle?",
      "Ja. Eine freie Zelle fasst eine Karte; eine leere Spalte fasst jede Folge und verdoppelt die Zahl der Karten, die du auf einmal verschieben kannst.",
    ],
    [
      "Was sollte man bei FreeCell zuerst tun?",
      "Sich das ganze Spiel ansehen. Such die Asse und 2er, zähl die Karten darauf und plane Züge, die sie freilegen, während die freien Zellen leer bleiben.",
    ],
    [
      "Ist FreeCell Glück oder Können?",
      "Fast nur Können. Jede Karte ist von Anfang an sichtbar und fast jedes Spiel lösbar, das Ergebnis hängt also von der Planung ab.",
    ],
  ],
  related: [
    "how-to-play-freecell",
    "spider-solitaire-strategy",
    "how-to-win-solitaire",
  ],
};

export default article;
