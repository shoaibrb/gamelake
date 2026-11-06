import type { TranslatedArticle } from "../types";

/** MUND across, MAST and DAME down, STAM_ waiting for its M. */
const grid = ["MUND#", "A##A#", "STAM.", "T##E#"];

const article: TranslatedArticle = {
  source: "crossword-tips",
  slug: "kreuzwortraetsel-tipps",
  game: "crossword",
  title: "Kreuzworträtsel Tipps: schneller lösen und nicht hängen bleiben",
  seoTitle: "Kreuzworträtsel Tipps zum schnellen Lösen | GameLake",
  description: "Praktische Kreuzworträtsel Tipps: wo man anfängt, was hilft, wenn man feststeckt, Mehrzahl, Zeitform, Lückentexte und tägliche Mini-Rätsel.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Die besten Kreuzworträtsel Tipps: **Fang mit den Lückentext-Fragen an**, **trag sichere Endungen ein** (ein -EN bei einer Frage in der Mehrzahl, ein -TE bei der Vergangenheit), **arbeite dich von jeder Antwort über die kreuzenden Wörter vor** und **geh schnell weiter, wenn du feststeckst**, statt auf eine einzige Frage zu starren. Ein **tägliches Mini-Rätsel** bringt dich am schnellsten voran: Ein paar Minuten am Tag lehren dich den Rätselwortschatz.",
  sections: [
    {
      heading: "Wo du anfängst",
      blocks: [
        {
          type: "ol",
          items: [
            "**Zuerst die Lückentexte.** „Morgenstund hat Gold im ___“ (MUND) ist meist die leichteste Frage im Gitter.",
            "**Dann die kurzen Antworten.** Wörter mit drei und vier Buchstaben haben wenige Möglichkeiten und liefern Buchstaben für die langen.",
            "**Lies jede Frage einmal**, bevor du an einer hängen bleibst. Unten in der Ecke ist vielleicht etwas ganz leicht.",
            "**Bau auf dem auf, was du hast.** Jede neue Antwort liefert Buchstaben für die Wörter, die sie kreuzen.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "crossword", rows: grid, blocks: true, active: ["2,0", "2,1", "2,2", "2,3", "2,4"], cursor: "2,4" },
          alt: "Ein kleines Kreuzworträtsel. MUND steht waagerecht oben, MAST und DAME laufen senkrecht nach unten, und die dritte Zeile waagerecht lautet STAM mit einem leeren Feld am Ende, hervorgehoben und mit dem Cursor darauf.",
          caption: "Fang mit MUND an, dann kommen MAST und DAME schnell. Jetzt fehlt STAM_ nur noch ein Buchstabe.",
        },
      ],
    },
    {
      heading: "Signale in der Frage",
      blocks: [
        {
          type: "ul",
          items: [
            "**Frage in der Mehrzahl, Antwort in der Mehrzahl:** „Laubbäume“ endet oft auf -EN (EICHEN, BIRKEN).",
            "**Die Zeitform passt:** Steht die Frage in der Vergangenheit („eilte“), steht die Antwort auch dort (RANNTE, nicht RENNT).",
            "**Abkürzungen:** „Abk.“ oder eine Kurzform in der Frage („Doktor, Abk.“) bedeutet eine abgekürzte Antwort (DR).",
            "**Fragezeichen:** Hier steckt ein Wortspiel. „Hat Zähne, beißt aber nicht?“ kann KAMM sein.",
            "**Fremdsprachen:** „französisch“ oder „englisch“ heißt, dass auch die Antwort in dieser Sprache ist („Freund, französisch“ = AMI).",
          ],
        },
      ],
    },
    {
      heading: "Wenn du feststeckst",
      blocks: [
        {
          type: "ol",
          items: [
            "**Lass es liegen und komm zurück.** Dein Kopf arbeitet weiter; die meisten harten Fragen fallen beim zweiten Blick.",
            "**Probier eine andere Bedeutung.** „Bank“ kann eine Sitzbank oder ein Geldinstitut sein.",
            "**Lies die Frage laut.** So hörst du Wortspiele und Doppeldeutigkeiten.",
            "**Trag einen sicheren Buchstaben ein** (oft den letzten) und schau, ob ein kreuzendes Wort passt.",
            "**Nutze Prüfen vor Aufdecken.** Einen falschen Buchstaben zu finden ist besser, als die ganze Antwort zu bekommen.",
          ],
        },
      ],
    },
    {
      heading: "Tipps für Mini-Rätsel",
      blocks: [
        {
          type: "ul",
          items: [
            "**Jedes Feld wird gekreuzt**: Jeder Buchstabe gehört zu einem waagerechten und einem senkrechten Wort, eine Antwort hilft also immer einer anderen.",
            "**Tempo kommt vom Nicht-Anhalten.** Spring zur nächsten Frage, sobald du zögerst.",
            "**Schreib die ganze Zeile**, wenn du dir ziemlich sicher bist: Die kreuzenden Wörter bestätigen es.",
            "**Achte auf die Form.** In einem 5 × 5-Mini enden Antworten am rechten und unteren Rand oft auf E, N, R oder T.",
          ],
        },
      ],
    },
    {
      heading: "So wirst du besser im Kreuzworträtsel",
      blocks: [
        { type: "p", text: "Löse jeden Tag ein kleines Rätsel. Kreuzworträtsel verwenden immer wieder dieselben praktischen Wörter (AAL, EGEL, IGEL, OASE, ARIE, UHU), und die tägliche Gewohnheit bringt sie dir schnell bei. Lies die Lösungen der Fragen, die du nicht wusstest: Nächste Woche fallen sie dir sofort ein. Unsere [Schritt-für-Schritt-Anleitung zum Kreuzworträtsel](/de/ratgeber/kreuzwortraetsel-loesen/) listet die kurzen Wörter, die jeder Rätselfreund lernt." },
        { type: "tip", text: "Das [tägliche Kreuzworträtsel von GameLake](/de/spiele/kreuzwortraetsel/) bringt jeden Tag ein neues Rätsel, für alle dasselbe. Prüfen markiert falsche Buchstaben, Aufdecken trägt einen ein (drei pro Rätsel), und weniger Aufdecken und eine kürzere Zeit bringen mehr Sterne." },
      ],
    },
  ],
  faq: [
    ["Wie wird man besser im Kreuzworträtsel?", "Löse täglich ein kleines Rätsel, fang mit den Lückentexten an, lerne die kurzen Wörter, die immer wiederkommen (wie AAL, EGEL und OASE), und lies die Lösungen der Fragen, die du nicht wusstest."],
    ["Womit fängt man beim Kreuzworträtsel an?", "Mit dem Lesen der Fragen und dem Ausfüllen der Lückentexte und kurzen Antworten. Danach arbeitest du dich von diesen Buchstaben über die kreuzenden Wörter vor."],
    ["Was bedeutet ein Fragezeichen in einer Rätselfrage?", "Ein Wortspiel: Die Frage ist nicht wörtlich gemeint. Denk an Doppeldeutigkeiten und Redewendungen."],
    ["Ist Nachschlagen beim Kreuzworträtsel Schummeln?", "Es ist dein Rätsel. Nachschlagen lehrt neue Wörter, aber probier zuerst Prüfen, das nur falsche Buchstaben markiert, damit mehr vom Spaß bleibt."],
    ["Wie lange dauert ein Mini-Kreuzworträtsel?", "Anfänger brauchen oft 3 bis 5 Minuten; geübte Rätsler lösen ein 5 × 5-Mini in etwa einer Minute."],
  ],
  related: ["how-to-do-a-crossword-puzzle", "hard-hangman-words", "word-ladder-tips"],
};

export default article;
