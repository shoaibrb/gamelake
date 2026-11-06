import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "yatzy-strategy",
  slug: "yatzy-strategie",
  game: "yatzy",
  title: "Yatzy Strategie: welche Würfel behalten, wo eintragen",
  seoTitle: "Yatzy Strategie: welche Würfel behalten | GameLake",
  description: "Yatzy Strategie, die funktioniert: so holst du den Bonus ab 63 Punkten, welche Würfel du behältst, wann Straßen und Yatzy sich lohnen und was du opferst.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Die beste Yatzy Strategie ist, **zuerst den Bonus oben zu holen**: Wirf bei Einser bis Sechser von jeder Zahl drei oder mehr, denn diese 35 Punkte entscheiden oft die Partie. **Behalte Paare und Drillinge hoher Zahlen**, geh auf Straßen nur ab **vier in Folge, an beiden Enden offen** (2-3-4-5), heb die **Chance** für einen schlechten Wurf am Ende auf, und wenn du eine 0 eintragen musst, **opfere die Einser oder, spät im Spiel, das Yatzy**.",
  sections: [
    {
      heading: "1. Zuerst der Bonus oben",
      blocks: [
        { type: "p", text: "Der Bonus von 35 Punkten für 63 oder mehr bei Einser bis Sechser ist mehr wert als ein Full House. **63 sind genau drei von jeder Zahl**, also sieh jedes obere Feld als „Dreierpasch oder besser“. Vier gleiche einer Zahl sind ein Guthaben für ein schwächeres Feld: Vier Sechsen (24) liegen 6 über dem Soll, genug, um eine 0 bei den Einsern auszugleichen." },
        {
          type: "table",
          head: ["Feld", "Soll (drei Würfel)", "Vier Würfel bringen"],
          rows: [
            ["Einser", "3", "+1"],
            ["Zweier", "6", "+2"],
            ["Dreier", "9", "+3"],
            ["Vierer", "12", "+4"],
            ["Fünfer", "15", "+5"],
            ["Sechser", "18", "+6"],
          ],
          caption: "Führ im Kopf mit, ob du „über oder unter Soll“ bist: Liegst du beim vollen oberen Teil im Soll oder darüber, gehört dir der Bonus.",
        },
      ],
    },
    {
      heading: "2. Was du nach dem ersten Wurf behältst",
      blocks: [
        {
          type: "ol",
          items: [
            "**Drei oder vier gleiche:** behalten. Geh auf mehr davon; das Ergebnis passt in ein oberes Feld, in Dreier- oder Viererpasch oder ins Yatzy.",
            "**Vier in Folge, an beiden Enden offen** (2-3-4-5): behalten. Eine 1 oder 6 macht die große Straße, etwa 56 % in zwei Würfen.",
            "**Zwei Paare:** für das Full House behalten, etwa 56 % in zwei Würfen.",
            "**Ein Paar:** das Paar behalten (lieber ein hohes) und drei Würfel neu werfen.",
            "**Nichts:** den höchsten Würfel oder eine kurze Folge behalten und den Rest werfen, oder spät im Spiel die Chance eintragen.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dice",
            rows: [
              { label: "Folge", dice: [2, 3, 4, 5, 5], keep: [0, 1, 2, 3], dim: [4], pts: "1 oder 6" },
              { label: "Paar", dice: [6, 6, 1, 3, 4], keep: [0, 1], dim: [2, 3, 4], pts: "Sechser" },
            ],
          },
          alt: "Zwei Beispielwürfe. Erstens: 2, 3, 4, 5, 5, 2-3-4-5 behalten und eine 5 neu werfen, in der Hoffnung auf eine 1 oder 6. Zweitens: 6, 6, 1, 3, 4, die zwei Sechsen behalten.",
          caption: "Oben: vier in Folge, offen, behalten. Unten: ein Paar und eine kurze Folge; am Anfang der Partie sind die Sechsen mehr wert.",
        },
      ],
    },
    {
      heading: "3. Straßen: geh auf die offenen",
      blocks: [
        { type: "p", text: "Eine Folge, die **an beiden Enden offen** ist (2-3-4-5), lässt sich auf zwei Arten vollenden. Eine geschlossene (1-2-3-4 oder 3-4-5-6) nur auf eine, etwa 31 % in zwei Würfen. Brich am Anfang der Partie nie ein Sechserpaar für drei Würfel in Folge auf." },
        { type: "tip", text: "Kleine und große Straße bringen dasselbe, egal welche Zahlen: Trag sie ein, sobald du sie hast." },
      ],
    },
    {
      heading: "4. Auf Yatzy gehen",
      blocks: [{ type: "p", text: "Wenn du in jedem Wurf die häufigste Zahl behältst, schaffst du in **etwa 4,6 % der Züge** ein Yatzy, also ungefähr einmal in 22 Versuchen. Über eine ganze Partie stehen die Chancen auf mindestens eins besser, als man denkt, weil Dreier- und Viererpasch-Würfe zusätzliche Gelegenheiten bringen. Beim klassischen Yatzy bringt jedes weitere Yatzy +100, also lohnt sich das Feld, wenn dein oberer Teil sicher ist." }],
    },
    {
      heading: "5. Wo du eine Null einträgst",
      blocks: [
        {
          type: "ul",
          items: [
            "**Zuerst bei den Einsern.** Sie bringen im Soll nur 3, eine 0 dort schadet dem Bonus kaum.",
            "**Beim Yatzy, spät im Spiel.** Bei zwei oder drei verbleibenden Zügen ist die Chance auf ein weiteres Yatzy klein.",
            "**Nicht bei der Chance.** Die Chance ist dein Sicherheitsnetz für einen hohen Wurf, der nirgends passt; sie früh für 14 Punkte zu nutzen, verschenkt sie.",
            "**Die kleine Straße vor der großen** beim skandinavischen Yatzy, wo sie nur 15 und 20 bringen.",
          ],
        },
        { type: "tip", text: "Übe im [GameLake Yatzy](/de/spiele/yatzy/): Zeig's mir sagt dir, welche Würfel du behalten oder welches Feld du nehmen solltest, samt Grund. Hops auf Schwer spielt nach Erwartungswert; wenn du ihn schlägst, spielst du gut. Neu dabei? Fang mit den [Yatzy Regeln](/de/ratgeber/yatzy-regeln/) an." },
      ],
    },
  ],
  faq: [
    ["Was ist die beste Strategie bei Yatzy?", "Den Bonus oben holen, indem du bei Einser bis Sechser mindestens drei von jeder Zahl einträgst, hohe Paare und Drillinge behalten, nur offene Straßen verfolgen, die Chance für Notfälle aufheben und Nullen bei den Einsern oder spät beim Yatzy eintragen."],
    ["Was ist ein guter Punktestand bei Yatzy?", "Beim klassischen Yatzy sind 200 eine solide Partie und 250 eine sehr gute. Perfektes Spiel bringt im Schnitt etwas über 250 Punkte."],
    ["Wie wahrscheinlich ist ein Yatzy?", "Etwa 1 zu 1.296 bei einem einzelnen Wurf mit fünf Würfeln und etwa 4,6 % über einen ganzen Zug mit drei Würfen, wenn du die häufigste Zahl behältst."],
    ["Lieber auf Straße oder auf Paar gehen?", "Am Anfang der Partie lieber ein hohes Paar als drei Würfel in Folge behalten. Vier in Folge behältst du, wenn sie an beiden Enden offen sind (wie 2-3-4-5): Sie werden in zwei Würfen in etwa 56 % der Fälle fertig."],
    ["Wann nutzt man die Chance bei Yatzy?", "Spät in der Partie, bei einem hohen Wurf (20 oder mehr), der in kein freies Feld passt. Sie früh mit einer kleinen Summe zu nutzen, verschenkt dein Sicherheitsnetz."],
  ],
  related: ["how-to-play-yatzy", "farkle-strategy", "shut-the-box-strategy"],
};

export default article;
