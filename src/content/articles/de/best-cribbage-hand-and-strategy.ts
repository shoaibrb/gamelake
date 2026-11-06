import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "best-cribbage-hand-and-strategy",
  slug: "cribbage-beste-hand-und-strategie",
  game: "cribbage",
  title: "Die beste Cribbage-Hand und Strategie für mehr Punkte",
  seoTitle: "Beste Cribbage-Hand (29) und Strategie | GameLake",
  description: "Die höchsten Cribbage-Hände (29, 28, 24), was in die Krippe gehört, welche Karten du behältst und Tipps fürs Legen, die knappe Partien gewinnen.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Die beste Hand beim Cribbage bringt **29**: drei Fünfen und der Bube auf der Hand, dazu die **vierte 5 als Startkarte in der Farbe des Buben**. Sie hat acht Fünfzehner (16), einen Vierling (12) und His Nobs (1). Um in jeder Runde gut zu punkten, **behalte Fünfen, Zehnerkarten, Paare und Folgen**, wirf deine besten Reste in **deine eigene Krippe** und die schlechtesten in die des Gegners, und leg so, dass **die Summe nie auf 5 oder 21 stehen bleibt**.",
  sections: [
    {
      heading: "Die höchsten Cribbage-Hände",
      blocks: [
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["5♥"] }, { up: ["5♣"] }, { up: ["5♦"] }, { up: ["J♠"] }, { up: ["5♠"] }], ring: ["c3", "c4"], note: "Die 29er-Hand: J♠ passt zur Startkarte 5♠" },
          alt: "Die 29er-Hand: Herz 5, Kreuz 5, Karo 5 und Pik-Bube, dazu die Pik 5 als Startkarte. Bube und Startkarte sind markiert.",
          caption: "29: Der Bube ergibt mit jeder der vier Fünfen 15, die Fünfen ergeben zu dritt auf vier Arten 15, der Vierling bringt 12 und His Nobs 1.",
        },
        {
          type: "table",
          head: ["Hand + Startkarte", "Punkte", "Warum"],
          rows: [
            ["5-5-5-J + 5 (Bube in der Farbe der Startkarte)", "29", "8 Fünfzehner, Vierling, His Nobs"],
            ["5-5-5-5 + eine 10, J, Q oder K", "28", "8 Fünfzehner, Vierling"],
            ["5-5-5-J + 5 (Bube in anderer Farbe)", "28", "dasselbe, ohne His Nobs"],
            ["4-4-5-5 + 6 oder 4-5-5-6 + 4", "24", "4 Fünfzehner, 2 Paare, 4 Dreierfolgen"],
            ["3-3-3-3 + 9", "24", "6 Fünfzehner, Vierling"],
          ],
          caption: "Eine 29 kommt etwa einmal in 216.000 Händen vor. Die meisten Spieler sehen nie eine.",
        },
      ],
    },
    {
      heading: "Was in die Krippe gehört",
      blocks: [
        { type: "p", text: "Das Abwerfen ist die wichtigste Entscheidung beim Cribbage. Du behältst vier Karten, wählst aber eigentlich **eine Hand und eine Krippe** gleichzeitig:" },
        {
          type: "ul",
          items: [
            "**Deine Krippe (du hast gegeben):** Wirf Karten ab, die zusammen punkten: eine 5, ein Paar, zwei Karten mit der Summe 15 (7-8, 6-9, 5-10) oder Nachbarkarten (6-7). Jeder Punkt dort gehört dir.",
            "**Die Krippe des Gegners:** Wirf weit auseinanderliegende Karten ab, die zusammen keine 15 ergeben, etwa König und 9 oder Dame und 2. **Wirf nie eine 5** in seine Krippe, wenn es sich vermeiden lässt: Bei so vielen Zehnerkarten im Blatt ist die 5 die beste Krippenkarte überhaupt.",
            "**Behalte Kombinationen, die die Startkarte verbessern kann:** 6-7-8 mit einer 9 kann mit einer 5, 6, 7, 8, 9 oder 10 als Startkarte längere Folgen bekommen.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["4♦"] }, { up: ["5♣"] }, { up: ["6♥"] }, { up: ["6♠"] }, { up: ["K♦"] }, { up: ["9♣"] }], ring: ["c0", "c1", "c2", "c3"], warn: ["c4", "c5"], note: "Hops hat gegeben: K und 9 kommen in seine Krippe" },
          alt: "Sechs Karten: Karo 4, Kreuz 5, Herz 6, Pik 6, Karo-König und Kreuz 9. Die ersten vier sind hellgrün als die Karten zum Behalten markiert, König und 9 orange als Abwurf.",
          caption: "Behalte 4-5-6-6 (Doppelfolge und 2 Fünfzehner: 12 vor der Startkarte). König und 9 bringen in Hops' Krippe zusammen nichts.",
        },
      ],
    },
    {
      heading: "Strategie beim Legen",
      blocks: [
        {
          type: "ol",
          items: [
            "**Spiel eine Karte unter 5 aus** (Ass bis 4). Nichts, was dein Gegner danach legt, ergibt 15. Die 4 ist das klassische Ausspiel.",
            "**Lass die Summe nicht auf 5 oder 21 stehen.** Sechzehn Zehnerkarten würden deinem Gegner 15 oder 31 und 2 Punkte bringen.",
            "**Überleg, bevor du ein Paar legst.** Ein Paar zu seiner Karte bringt dir 2, aber hat er die dritte, bekommt er 6.",
            "**Vorsicht bei Folgen.** Legt er eine 7 auf deine 6, bringt ihm danach eine 5 oder 8 eine Dreierfolge.",
            "**Heb eine niedrige Karte fürs Ende auf.** Ein Ass oder eine 2 holt oft die 31 oder den Punkt für die letzte Karte.",
          ],
        },
      ],
    },
    {
      heading: "Nach dem Spielstand spielen",
      blocks: [
        { type: "p", text: "Gegen Ende entscheidet der Spielstand, wie du spielst. Ein Spieler holt im Schnitt etwa 26 Punkte in zwei Runden (Legen, Hand und Krippe). Schau also, wie weit du und dein Gegner noch von 121 entfernt seid:" },
        {
          type: "ul",
          items: [
            "**Du führst:** Spiel sicher. Wirf defensiv ab, vermeide riskante Paare und Folgen und halte die Legepunkte deines Gegners niedrig.",
            "**Du liegst hinten:** Geh ins Risiko. Behalte die Hand mit der höchstmöglichen Punktzahl und spiel auf große Züge.",
            "**Zuerst zählen ist wichtig.** Der Nicht-Geber zählt zuerst. Sind beide nah dran, kann er gewinnen, bevor die Hand des Gebers gezählt wird.",
          ],
        },
        { type: "tip", text: "Übe das im [GameLake Cribbage](/de/spiele/cribbage/): Zeig's mir zeigt die zwei besten Karten zum Abwerfen und die beste Karte zum Legen, samt Grund, und Hops auf Schwer rechnet jede mögliche Startkarte durch. Neu beim Zählen? Fang mit [Cribbage Punkte zählen](/de/ratgeber/cribbage-punkte-zaehlen/) an." },
      ],
    },
  ],
  faq: [
    ["Was ist die beste Hand beim Cribbage?", "29: 5-5-5 und ein Bube auf der Hand, dazu die vierte 5 als Startkarte in der Farbe des Buben. Sie bringt 16 für Fünfzehner, 12 für den Vierling und 1 für His Nobs."],
    ["Was ist die zweitbeste Hand beim Cribbage?", "28: vier Fünfen mit einer beliebigen Zehnerkarte als Startkarte oder 5-5-5-J mit einer 5 als Startkarte in einer anderen Farbe als der Bube."],
    ["Wie selten ist eine 29er-Hand?", "Etwa 1 in 216.000 Händen. Viele langjährige Spieler bekommen nie eine."],
    ["Sollte man eine 5 in die Krippe des Gegners werfen?", "Fast nie. Eine 5 ergibt mit jeder 10, jedem Buben, jeder Dame und jedem König 15, sie ist also die beste Karte, die eine Krippe bekommen kann."],
    ["Was ist die beste Karte zum Ausspielen beim Cribbage?", "Eine 4 oder niedriger, damit dein Gegner mit seiner Antwort keine 15 machen kann. Die 4 ist das klassische Ausspiel: Sie hebt deine niedrigen Karten für später auf."],
    ["Ist Cribbage Glück oder Können?", "Beides. Einzelne Runden entscheiden die Karten, aber über viele Partien gewinnen gutes Abwerfen und sorgfältiges Legen deutlich öfter."],
  ],
  related: ["how-to-play-cribbage", "cribbage-scoring", "pinochle-bidding-strategy"],
};

export default article;
