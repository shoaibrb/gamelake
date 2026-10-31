import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-win-solitaire",
  slug: "solitaer-gewinnen-tricks",
  game: "solitaire",
  title: "Solitär gewinnen: 10 Tricks, die wirklich funktionieren",
  seoTitle: "Solitär gewinnen: 10 Tricks für Klondike | GameLake",
  description:
    "Erst verdeckte Karten aufdecken, leere Spalten für Könige freihalten, Karten nicht zu früh ablegen: zehn Klondike-Tricks, mit denen du öfter gewinnst.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Um öfter Solitär zu gewinnen, konzentrier dich darauf, **verdeckte Karten aufzudecken**, vor allem in den längsten Spalten. Spiel lieber in den Spalten als vom Nachziehstapel, mach eine Spalte nur leer, wenn ein **König** bereitsteht, und leg Karten nicht zu früh auf die Ablagestapel, solange du sie noch zum Anlegen brauchst.",
  sections: [
    {
      heading: "Warum manche Partien schon vor dem Start verloren sind",
      blocks: [
        {
          type: "p",
          text: "Nicht jede Klondike-Verteilung lässt sich gewinnen. Manchmal liegen die Karten, die du brauchst, so übereinander, dass keine Zugfolge sie entwirren kann, selbst bei perfektem Spiel. Miss dich also nicht an jeder einzelnen Partie, sondern daran, wie viele lösbare Partien du schaffst.",
        },
        {
          type: "p",
          text: "Auf GameLake gibt es dieses Problem nicht: Jede Verteilung wurde von einem Computer-Solver geprüft, bevor du sie siehst, es gibt also immer einen Weg zum Sieg. Wenn du feststeckst, liegt es an der Strategie, nicht an den Karten.",
        },
        {
          type: "p",
          text: "Der Aufbau ist neu für dich? Fang mit den [Solitär Regeln](/de/ratgeber/solitaer-regeln/) an.",
        },
      ],
    },
    {
      heading: "Die 10 Tricks",
      blocks: [
        {
          type: "h3",
          text: "1. Deck zuerst verdeckte Karten auf",
        },
        {
          type: "p",
          text: "Die 21 verdeckten Karten in den Spalten machen Solitär schwer. Jeder Zug, der eine davon umdreht, bringt dir neue Informationen und neue Möglichkeiten. Hast du die Wahl zwischen zwei Zügen, nimm den, der eine verdeckte Karte aufdeckt.",
        },
        {
          type: "h3",
          text: "2. Arbeite an den größten Spalten",
        },
        {
          type: "p",
          text: "Die Spalten ganz rechts starten mit bis zu sechs verdeckten Karten. Sie früh freizulegen ist wichtiger, als die kurzen Spalten links abzuräumen, denn in diesen tiefen Stapeln stecken am ehesten die Karten, die du brauchst.",
        },
        {
          type: "h3",
          text: "3. Spiel in den Spalten, bevor du nachziehst",
        },
        {
          type: "p",
          text: "Bevor du eine Karte vom Nachziehstapel aufdeckst, mach jeden sinnvollen Zug in den Spalten. Der Nachziehstapel läuft dir nicht weg; eine Chance, die Spalten umzubauen, kann aber verschwinden, sobald du eine Karte aus der Ablage genau auf den Platz gelegt hast, den du gebraucht hättest.",
        },
        {
          type: "h3",
          text: "4. Mach keine Spalte leer ohne König",
        },
        {
          type: "p",
          text: "Auf eine leere Spalte darf nur ein König. Ein leerer Platz ohne verfügbaren König ist verschenkt. Plane es andersherum: Taucht ein König auf, räum eine Spalte für ihn frei.",
        },
        {
          type: "diagram",
          diagram: { kind: "solitaire", layout: "kingSpace" },
          alt: "Links eine leere Spalte und rechts ein Herz-König mit einer Kreuz-Dame darauf. Ein Pfeil zeigt, wie der König mit seiner Reihe in die leere Spalte zieht.",
          caption:
            "Eine leere Spalte nimmt nur einen König auf oder eine Reihe, die mit einem König beginnt.",
        },
        {
          type: "h3",
          text: "5. Wähl den richtigen König",
        },
        {
          type: "p",
          text: "Hast du für eine leere Spalte mehrere Könige zur Auswahl, schau, was wartet. Liegt eine rote Dame bereit, gibt ihr ein schwarzer König ein Zuhause; brauchst du Platz für schwarze Damen, nimm einen roten König.",
        },
        {
          type: "h3",
          text: "6. Leg Karten nicht zu früh ab",
        },
        {
          type: "p",
          text: "Asse und 2en gehören sofort auf die Ablagestapel. Darüber hinaus solltest du nachdenken, bevor du eine Karte ablegst: Eine rote 5 in den Spalten ist vielleicht der einzige Platz für eine schwarze 4, die eine verdeckte Karte blockiert. Eine sichere Faustregel: Leg eine Karte ab, wenn beide Karten der anderen Farbe, die einen Wert niedriger sind, schon auf den Ablagestapeln liegen. Dann muss nie wieder etwas auf sie gelegt werden.",
        },
        {
          type: "h3",
          text: "7. Bau Reihen, die bei den Farben flexibel bleiben",
        },
        {
          type: "p",
          text: "Kannst du eine Karte auf eine von zwei passenden Karten legen (etwa eine schwarze 9 auf die Herz-10 oder die Karo-10), wähl die, deren Zug etwas freischaltet, meistens die 10, die auf verdeckten Karten liegt.",
        },
        {
          type: "diagram",
          diagram: { kind: "solitaire", layout: "build" },
          alt: "Eine Spalte mit zwei verdeckten Karten und einer Reihe aus Pik-König, Herz-Dame, Kreuz-Bube und Karo-10. Eine Pik-9 daneben wird auf die Karo-10 gelegt.",
          caption:
            "Absteigend in abwechselnden Farben anlegen: Die schwarze 9 kommt auf die rote 10.",
        },
        {
          type: "h3",
          text: "8. Verschieb Teilreihen, wenn es hilft",
        },
        {
          type: "p",
          text: "Du musst nicht immer eine ganze Reihe verschieben. Teilst du eine, verschiebst zum Beispiel nur die 9 und die 8 aus einer langen Reihe auf eine andere 10, kann die Karte darunter frei werden, für einen Ablagestapel oder eine andere Spalte.",
        },
        {
          type: "h3",
          text: "9. Achte beim 3-Karten-Ziehen auf die Reihenfolge",
        },
        {
          type: "p",
          text: "Wenn du drei Karten ziehst, verschiebt jede gespielte Karte aus der Ablage, welche Karten beim nächsten Durchgang oben liegen. Steckt eine Karte, die du brauchst, mitten in einer Dreiergruppe, ändert eine jetzt gespielte Ablagekarte die Reihenfolge und kann sie beim nächsten Mal nach oben bringen.",
        },
        {
          type: "h3",
          text: "10. Nutze Zurück und Zeig's mir zum Lernen",
        },
        {
          type: "p",
          text: "Auf GameLake stehen dir Zurück und Zeig's mir immer zur Verfügung. Das ist kein Schummeln, wenn du damit lernst: Probier einen Weg aus, und wenn er nirgendwohin führt, geh zurück und vergleiche. Bald erkennst du die wichtigen Züge auch ohne Hilfe.",
        },
      ],
    },
    {
      heading: "Eine Checkliste für jeden Zug",
      blocks: [
        {
          type: "p",
          text: "Wenn du nicht weißt, was du tun sollst, geh diese Liste durch und spiel das Erste, was passt:",
        },
        {
          type: "ol",
          items: [
            "Leg jedes Ass und jede 2 auf die Ablagestapel.",
            "Mach einen Zug in den Spalten, der eine verdeckte Karte aufdeckt (größte Spalte zuerst).",
            "Leg einen König in eine leere Spalte, wenn das etwas freilegt.",
            "Mach einen Zug in den Spalten, der im nächsten Zug einen der Punkte oben vorbereitet.",
            "Spiel eine Karte aus der Ablage in die Spalten oder auf die Ablagestapel, wenn es hilft.",
            "Erst dann deck die nächste Karte vom Nachziehstapel auf.",
          ],
        },
      ],
    },
    {
      heading: "Häufige Fehler",
      blocks: [
        {
          type: "ul",
          items: [
            "**Nachziehen auf Autopilot.** Karten vom Nachziehstapel aufzudecken, bevor man die Spalten geprüft hat, ist der häufigste Grund, einen Gewinnzug zu verpassen.",
            "**Eine Spalte für nichts leer räumen.** Eine leere Spalte ohne König, der sie füllt, hilft nicht.",
            "**Alles auf die Ablagestapel schicken.** Karten auf den Ablagestapeln helfen dir beim Anlegen nicht mehr.",
            "**Die rechten Spalten ignorieren.** Dort liegen die meisten verdeckten Karten.",
          ],
        },
        {
          type: "p",
          text: "Fang auf Leicht an (1 Karte ziehen), um diese Ideen zu üben, und probier dann Mittel und Schwer (3 Karten ziehen) oder das Spiel im Modus Täglich, das an diesem Tag für alle gleich ist und eine eigene Bestenliste hat.",
        },
      ],
    },
  ],
  faq: [
    [
      "Kann man jedes Solitär-Spiel gewinnen?",
      "Nein. Manche zufälligen Klondike-Verteilungen lassen sich selbst mit perfektem Spiel nicht gewinnen. Auf GameLake wird jede Verteilung vorher von einem Solver geprüft, jede Partie, die du bekommst, ist also lösbar.",
    ],
    [
      "Ist Solitär Glück oder Können?",
      "Beides. Die Verteilung entscheidet, ob eine Partie lösbar ist, aber mit guten Entscheidungen gewinnst du viel mehr der lösbaren Partien als mit zufälligem Spiel.",
    ],
    [
      "Sollte man Karten immer auf die Ablagestapel legen?",
      "Asse und 2en ja. Höhere Karten nur, wenn du sie in den Spalten nicht mehr brauchst, um eine niedrigere Karte der anderen Farbe anzulegen.",
    ],
    [
      "Ist 1 Karte oder 3 Karten ziehen leichter?",
      "1 Karte. Dann siehst du bei jedem Durchgang jede Karte des Nachziehstapels. Beim Ziehen von 3 Karten siehst du nur jede dritte, außer du spielst einige davon.",
    ],
    [
      "Was ist der wichtigste Solitär-Tipp?",
      "Deck verdeckte Karten auf, wann immer du kannst, angefangen bei den größten Spalten. Verdeckte Karten blockieren die meisten Partien.",
    ],
  ],
  related: [
    "how-to-play-solitaire",
    "how-to-set-up-solitaire",
    "how-to-win-minesweeper",
    "sudoku-when-stuck",
  ],
};

export default article;
