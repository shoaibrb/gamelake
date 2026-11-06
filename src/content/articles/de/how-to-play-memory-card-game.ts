import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-memory-card-game",
  slug: "paare-finden-regeln",
  game: "memory",
  title: "Paare finden: Regeln für das Gedächtnisspiel",
  seoTitle: "Paare finden: Regeln fürs Gedächtnisspiel | GameLake",
  description: "Regeln für Paare finden einfach erklärt: Karten auslegen, immer zwei aufdecken, Paare behalten, allein oder zu mehreren spielen und wie man gewinnt.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Beim Paare finden **legst du alle Karten verdeckt** in Reihen aus. In deinem Zug **deckst du zwei Karten auf**. **Passen sie zusammen, behältst du das Paar und bist noch einmal dran**; wenn nicht, drehst du sie wieder um, und der Nächste ist dran. **Merk dir, wo welches Bild lag.** Sind alle Paare gefunden, **gewinnt, wer die meisten hat**, oder du versuchst allein, mit möglichst wenigen Zügen fertig zu werden.",
  sections: [
    {
      heading: "Was du brauchst",
      blocks: [{ type: "p", text: "Bildkarten in Paaren (oder normale Spielkarten, gepaart nach Wert und Farbe) und einen Tisch. Kleine Kinder kommen mit **6 bis 10 Paaren** gut zurecht, Erwachsene schaffen 18 Paare und mehr. Das Spiel kennen viele auch unter dem Markennamen Memory; auf Englisch heißt es Concentration. [Spiel Paare finden online](/de/spiele/paare-finden/): Die Karten werden für dich gemischt und ausgelegt." }],
    },
    {
      heading: "Die Regeln",
      blocks: [
        {
          type: "ol",
          items: [
            "Misch die Karten und leg sie **verdeckt** in Reihen aus.",
            "Der jüngste Spieler fängt an (eine verbreitete Hausregel).",
            "Deck **zwei beliebige Karten** nacheinander auf, sodass alle sie sehen.",
            "**Ein Paar?** Nimm es und **deck zwei weitere auf**.",
            "**Kein Paar?** Dreh beide an derselben Stelle wieder um. Dein Zug ist vorbei.",
            "Spielt, bis alle Paare gefunden sind. **Die meisten Paare gewinnen.**",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "memory", cells: [["?", "17", "?", "-"], ["0", "?", "?", "-"], ["?", "?", "17", "?"]], ring: ["0,1", "2,2"] },
          alt: "Ein Spielfeld mit 12 Plätzen. Zwei Eulenkarten liegen offen und sind hellgrün als Paar markiert, eine Marienkäferkarte liegt offen, zwei Plätze sind leer, weil dort schon ein Paar genommen wurde, die übrigen Karten liegen verdeckt.",
          caption: "Zwei Eulen: ein Paar! Nimm sie und deck zwei weitere auf. Der Zwilling des Marienkäfers ist noch versteckt.",
        },
      ],
    },
    {
      heading: "Allein spielen",
      blocks: [{ type: "p", text: "Allein ist Paare finden ein tolles Gehirntraining. Zähl deine **Züge** (je zwei Karten) und versuch, deinen Rekord zu schlagen. Mit 12 Paaren sind weniger als 20 Züge sehr gut. Weniger Züge als Paare sind unmöglich, und so wenige schafft man nur mit sehr viel Glück." }],
    },
    {
      heading: "Einfache Varianten",
      blocks: [
        {
          type: "ul",
          items: [
            "**Für die Kleinen:** mit 6 Paaren spielen, Übungsrunden mit offenen Karten machen oder jede Karte etwas länger zeigen.",
            "**Für Erwachsene:** 18 Paare oder mehr nehmen oder Spielkarten nur nach Wert paaren.",
            "**Teams:** Zwei Teams spielen abwechselnd; jeder im Team darf beim Merken helfen.",
            "**Tagesaufgabe:** Bei GameLake ist das Tagesspielfeld für alle gleich, so kannst du deine Züge mit Freunden vergleichen.",
          ],
        },
        { type: "tip", text: "Beim [Paare finden von GameLake](/de/spiele/paare-finden/) wählst du 6 bis 18 Paare, spielst Allein um Sterne, gegen Hops oder online mit Freunden. Willst du besser werden? Lies unsere [Tipps fürs Paare finden](/de/ratgeber/paare-finden-tipps/)." },
      ],
    },
  ],
  faq: [
    ["Wie spielt man Paare finden?", "Alle Karten werden verdeckt ausgelegt. Reihum deckt jeder zwei Karten auf. Passen sie, behält man sie und ist noch einmal dran; sonst werden sie wieder umgedreht. Sind alle Paare gefunden, gewinnt, wer die meisten hat."],
    ["Ist man nach einem gefundenen Paar noch einmal dran?", "Ja, nach den meisten Regeln bringt ein Paar einen weiteren Zug. Deshalb lohnt es sich, Karten von Anfang an zu merken."],
    ["Wie viele Karten braucht man für Paare finden?", "Eine beliebige gerade Zahl in Paaren. 12 bis 24 Karten (6 bis 12 Paare) passen für kleine Kinder, 36 Karten (18 Paare) sind eine gute Herausforderung für Erwachsene."],
    ["Wie heißt das Spiel noch?", "Gedächtnisspiel, Paarspiel, auf Englisch Concentration oder Pairs, in Tschechien Pexeso und in Japan Shinkei-suijaku. Die Regeln sind dieselben."],
    ["Kann man Paare finden mit normalen Spielkarten spielen?", "Ja. Paare bilden Karten mit gleichem Wert und gleicher Farbe (zwei rote Siebenen, zwei schwarze Damen). Ein ganzes Blatt ergibt 26 Paare, nimm für eine kürzere Partie nur einen Teil."],
  ],
  related: ["memory-game-tips", "how-to-play-hangman", "how-to-play-word-ladder"],
};

export default article;
