import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-pinochle",
  slug: "pinochle-regeln",
  game: "pinochle",
  title: "Pinochle Regeln für Anfänger",
  seoTitle: "Pinochle Regeln für Anfänger | GameLake",
  description: "Pinochle zu viert in Teams: das Blatt mit 48 Karten, Reizen, Trumpfwahl, Meldungen, Stichregeln und die Abrechnung, Schritt für Schritt.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Pinochle (vier Spieler in zwei Teams) spielt man mit einem **Blatt aus 48 Karten** (je zwei 9, B, D, K, 10 und A pro Farbe); jeder bekommt 12 Karten. Die Spieler **reizen**, wie viele Punkte ihr Team macht; wer am höchsten reizt, **bestimmt Trumpf**, alle legen ihre **Meldungen** (punktende Kartengruppen) aus, dann werden 12 **Stiche** gespielt, und jedes gewonnene **Ass, jede Zehn und jeder König zählt 10**. Das Team mit dem Reizwert muss ihn erreichen, sonst verliert es ihn. Das erste Team mit 1.500 Punkten gewinnt.",
  sections: [
    {
      heading: "Spieler, Teams und Karten",
      blocks: [
        {
          type: "ul",
          items: [
            "Vier Spieler in zwei Teams; Partner sitzen sich gegenüber.",
            "48 Karten: je zwei 9, B, D, K, 10 und A in jeder Farbe.",
            "Rangfolge in einer Farbe, von hoch nach niedrig: **A, 10, K, D, B, 9**. Achtung: Die 10 steht über dem König.",
            "Von zwei gleichen Karten gewinnt die zuerst gespielte den Stich.",
          ],
        },
        { type: "p", text: "[Spiel Pinochle online](/de/spiele/pinochle/) mit Shelly als Partnerin gegen Hops und Pip." },
      ],
    },
    {
      heading: "1. Das Reizen",
      blocks: [{ type: "p", text: "Links vom Geber beginnend sagen die Spieler, wie viele Punkte ihr Team machen wird (Meldungen plus Stiche). Das Minimum ist meist **250**, erhöht wird in Zehnerschritten. Wer passt, ist raus. Wer als Letzter übrig bleibt, gewinnt das Reizen und bestimmt Trumpf." }],
    },
    {
      heading: "2. Die Meldungen",
      blocks: [
        { type: "p", text: "Alle legen ihre Meldungen aus: Kartengruppen, die für das Team punkten." },
        {
          type: "table",
          head: ["Meldung", "Karten", "Punkte"],
          rows: [
            ["Familie", "A, 10, K, D, B in Trumpf", "150"],
            ["Trumpfpaar", "K, D in Trumpf", "40"],
            ["Paar", "K, D einer anderen Farbe", "20"],
            ["Pinochle", "Pik-Dame und Karo-Bube", "40"],
            ["Dix", "9 in Trumpf", "10"],
            ["Vier Asse", "Ein Ass jeder Farbe", "100"],
            ["Vier Könige", "Ein König jeder Farbe", "80"],
            ["Vier Damen", "Eine Dame jeder Farbe", "60"],
            ["Vier Buben", "Ein Bube jeder Farbe", "40"],
          ],
          caption: "Die üblichen US-Werte. Doppelte Meldungen zählen viel mehr (eine Doppelfamilie bringt 1.500).",
        },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["Q♠", "J♦"] }] },
          alt: "Pik-Dame und Karo-Bube nebeneinander.",
          caption: "Ein Pinochle: Pik-Dame mit Karo-Bube, 40 Punkte.",
        },
      ],
    },
    {
      heading: "3. Die Stiche spielen",
      blocks: [
        {
          type: "ol",
          items: [
            "Wer das Reizen gewonnen hat, spielt zum ersten Stich aus; wer einen Stich gewinnt, spielt zum nächsten aus.",
            "Man muss **Farbe bedienen** und, wenn möglich, eine Karte spielen, die die bisher höchste **übertrifft**.",
            "Kannst du nicht bedienen, musst du **trumpfen** und einen schon gespielten Trumpf übertrumpfen, wenn es geht.",
            "Nur wenn du weder bedienen noch trumpfen kannst, darfst du eine beliebige Karte abwerfen.",
          ],
        },
      ],
    },
    {
      heading: "4. Die Abrechnung",
      blocks: [
        { type: "p", text: "Jedes Team schreibt **10 für jedes Ass, jede Zehn und jeden König**, die es gewonnen hat, plus 10 für den letzten Stich (insgesamt 250). Ein Team behält seine Meldungen nur, wenn es mindestens einen Stich gemacht hat. Erreichen Meldungen plus Stiche des Reizteams den Reizwert, schreibt es alles; sonst **fällt es durch** (minus Reizwert) und bekommt in diesem Spiel nichts weiter. Das andere Team schreibt immer, was es gemacht hat." },
        { type: "p", text: "Durchgerechnete Beispiele findest du bei [Pinochle Punkte und Meldungen](/de/ratgeber/pinochle-punkte-und-meldungen/)." },
      ],
    },
  ],
  faq: [
    ["Wie viele Karten hat ein Pinochle-Blatt?", "48: je zwei 9, B, D, K, 10 und A in jeder der vier Farben."],
    ["Schlägt die 10 den König bei Pinochle?", "Ja. Innerhalb einer Farbe gilt A, 10, K, D, B, 9."],
    ["Was ist das Mindestgebot?", "Meist 250 beim Pinochle in Teams; passen alle anderen, muss der Geber das Spiel zu 250 nehmen."],
    ["Wie viele Punkte gewinnen das Spiel?", "1.500 ist das häufigste Ziel; GameLake bietet auch eine kürzere Partie bis 1.000."],
  ],
  related: ["pinochle-scoring-and-meld", "pinochle-bidding-strategy", "how-to-play-spades"],
};

export default article;
