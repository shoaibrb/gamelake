import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "cribbage-scoring",
  slug: "cribbage-punkte-zaehlen",
  game: "cribbage",
  title: "Cribbage Punkte zählen: so zählt man eine Hand (mit Tabelle)",
  seoTitle: "Cribbage Punkte zählen: Tabelle | GameLake",
  description: "So zählst du eine Cribbage-Hand: Fünfzehner, Paare, Folgen, Flush und Nobs, die komplette Punktetabelle, Punkte beim Legen und Beispiele zum Nachrechnen.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Um eine Cribbage-Hand zu zählen, nimm deine **vier Karten plus die Startkarte** und zähle zusammen: **2 Punkte für jede Kombination mit der Summe 15**, **2 für jedes Paar**, **1 pro Karte in jeder Folge** von drei oder mehr, **4 für einen Flush aus vier Karten** (5, wenn die Startkarte passt) und **1 für den Buben in der Farbe der Startkarte** (His Nobs). Zähl in dieser Reihenfolge und laut: „Fünfzehn zwei, fünfzehn vier, und ein Paar macht sechs.“",
  sections: [
    {
      heading: "Cribbage Punktetabelle",
      blocks: [
        {
          type: "table",
          head: ["Kombination", "Punkte", "Wann"],
          rows: [
            ["Fünfzehner (Karten mit der Summe 15)", "je 2", "Legen und Zählen"],
            ["Paar", "2", "Legen und Zählen"],
            ["Drilling", "6", "Legen und Zählen"],
            ["Vierling", "12", "Legen und Zählen"],
            ["Folge aus 3, 4 oder 5 Karten", "1 pro Karte", "Legen und Zählen"],
            ["Flush: 4 Karten einer Farbe auf der Hand", "4 (5 mit der Startkarte)", "Zählen (nur Hand)"],
            ["Flush in der Krippe (alle 5 Karten)", "5", "Zählen (Krippe)"],
            ["His Nobs: Bube in der Farbe der Startkarte", "1", "Zählen"],
            ["His Heels: die Startkarte ist ein Bube", "2 für den Geber", "Abheben"],
            ["Genau 31", "2", "Legen"],
            ["Go oder letzte Karte", "1", "Legen"],
          ],
          caption: "Kartenwerte: Ass = 1, 2 bis 10 wie die Zahl, J, Q und K = 10.",
        },
      ],
    },
    {
      heading: "Eine Hand zählen, Schritt für Schritt",
      blocks: [
        { type: "p", text: "Zählen ist leicht, wenn du immer dieselbe Reihenfolge nimmst. Schau dir alle fünf Karten an (deine vier plus die Startkarte) und geh diese Liste durch:" },
        {
          type: "ol",
          items: [
            "**Fünfzehner.** Finde jede andere Gruppe von Karten mit der Summe 15: zwei, drei, vier oder alle fünf Karten. Jede Gruppe bringt 2.",
            "**Paare.** Jedes Paar gleicher Karten bringt 2. Ein Drilling enthält drei Paare (6), ein Vierling sechs Paare (12).",
            "**Folgen.** Eine Folge sind drei oder mehr Karten in Reihe, die Farbe ist egal. 1 Punkt pro Karte. Gibt es eine Karte doppelt, zählt die Folge zweimal: 4-5-5-6 sind zwei Dreierfolgen.",
            "**Flush.** Vier Handkarten einer Farbe: 4. Ist die Startkarte auch in der Farbe: 5.",
            "**Nobs.** Ein Bube auf der Hand in der Farbe der Startkarte: 1.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["4♥"] }, { up: ["5♣"] }, { up: ["6♦"] }, { up: ["J♠"] }, { up: ["5♠"] }], ring: ["c4"], note: "Vier Handkarten + Startkarte (markiert)" },
          alt: "Eine Cribbage-Hand: Herz 4, Kreuz 5, Karo 6 und Pik-Bube, dazu die Pik 5 als markierte Startkarte.",
          caption: "Beispiel: 4♥ 5♣ 6♦ J♠ mit der Startkarte 5♠ bringt 17.",
        },
        { type: "p", text: "Das Beispiel gezählt: **Fünfzehner** 4+5+6 zweimal (einmal mit jeder 5) und 5+J zweimal: vier Fünfzehner, **8**. **Paar** aus Fünfen: **2** (bisher 10). **Folgen** 4-5-6 zweimal, eine mit jeder 5: **6** (16). **Nobs**: Der Pik-Bube passt zur Startkarte Pik 5: **1**. Zusammen **17**. Laut gezählt: „Fünfzehn zwei, vier, sechs, acht, ein Paar zehn, eine Doppelfolge sechzehn und Nobs siebzehn.“" },
      ],
    },
    {
      heading: "Abkürzungen für Folgen",
      blocks: [
        {
          type: "table",
          head: ["Karten", "Name", "Punkte für Folgen und Paare"],
          rows: [
            ["4-5-5-6", "Doppelte Dreierfolge", "8 (zwei Dreierfolgen + ein Paar)"],
            ["4-5-5-6-7", "Doppelte Viererfolge", "10 (zwei Viererfolgen + ein Paar)"],
            ["4-5-5-5-6", "Dreifache Folge", "15 (drei Dreierfolgen + ein Drilling)"],
            ["4-4-5-5-6", "Doppelt doppelte Folge", "16 (vier Dreierfolgen + zwei Paare)"],
          ],
          caption: "Fünfzehner und Nobs kommen noch dazu.",
        },
      ],
    },
    {
      heading: "Die Krippe zählen",
      blocks: [{ type: "p", text: "Die Krippe wird genau wie eine Hand gezählt, vom Geber, nach seiner eigenen Hand. Einziger Unterschied: **Ein Flush in der Krippe braucht alle fünf Karten** (die vier Krippenkarten und die Startkarte) in einer Farbe. Vier Karten einer Farbe in der Krippe bringen nichts." }],
    },
    {
      heading: "Punktzahlen, die es nicht gibt",
      blocks: [
        { type: "p", text: "Keine Hand kann **19, 25, 26 oder 27** Punkte bringen. Deshalb sprechen Spieler scherzhaft von einer „Neunzehner-Hand“, wenn sie gar nichts haben. Die bestmögliche Hand bringt 29; siehe [die beste Cribbage-Hand](/de/ratgeber/cribbage-beste-hand-und-strategie/)." },
        { type: "tip", text: "Im [GameLake Cribbage](/de/spiele/cribbage/) wird jede Hand laut gezählt, und jede punktende Gruppe leuchtet der Reihe nach auf, so kannst du deine eigene Zählung vergleichen." },
      ],
    },
  ],
  faq: [
    ["Wie zählt man Fünfzehner beim Cribbage?", "Finde jede andere Kombination von Karten (zwei oder mehr) mit der Summe 15, wobei J, Q und K als 10 zählen. Jede Kombination bringt 2 Punkte. Dieselbe Karte kann zu mehreren Fünfzehnern gehören."],
    ["Wie viele Punkte bringt eine Folge beim Cribbage?", "1 Punkt pro Karte: eine Dreierfolge 3, eine Viererfolge 4, eine Fünferfolge 5. Eine doppelte Karte ergibt eine Doppelfolge, die zweimal zählt."],
    ["Zählt ein Flush in der Krippe?", "Nur wenn alle fünf Karten, die vier Krippenkarten und die Startkarte, dieselbe Farbe haben. Dann bringt er 5 Punkte."],
    ["Wie viel ist His Nobs wert?", "1 Punkt: ein Bube auf der Hand oder in der Krippe in der Farbe der Startkarte."],
    ["Wie viel bringt eine durchschnittliche Cribbage-Hand?", "Im Schnitt knapp 5 Punkte, ohne Krippe. Die meisten Hände bringen 2 bis 10 Punkte; 8 ist eine gute Hand, 12 oder mehr eine sehr gute."],
    ["Kann man beim Cribbage 19 Punkte haben?", "Nein. 19, 25, 26 und 27 sind unmöglich, deshalb steht „19“ für eine Hand, die nichts wert ist."],
  ],
  related: ["how-to-play-cribbage", "best-cribbage-hand-and-strategy"],
};

export default article;
