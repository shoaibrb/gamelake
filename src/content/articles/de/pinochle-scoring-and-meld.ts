import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "pinochle-scoring-and-meld",
  slug: "pinochle-punkte-und-meldungen",
  game: "pinochle",
  title: "Pinochle Punkte und Tabelle der Meldungen",
  seoTitle: "Pinochle Punkte und Meldungen | GameLake",
  description: "Pinochle Punkte erklärt: die Tabelle der Meldungen mit Doppelten, wie die Stiche zählen, wann das Reizteam durchfällt und ein durchgerechnetes Beispiel.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Beim Pinochle zählt jedes Spiel **Meldungen + Stichpunkte**. Die Meldungen zählt man mit den Karten auf der Hand, sobald Trumpf feststeht (eine Familie A-10-K-D-B in Trumpf bringt **150**, ein Pinochle **40**, vier Asse **100**). Die Stiche bringen Punkte: Jedes gewonnene **Ass, jede Zehn und jeder König zählt 10**, dazu **10 für den letzten Stich**, insgesamt 250. Das Reizteam muss seinen Reizwert schaffen, sonst **verliert es ihn**.",
  sections: [
    {
      heading: "Die Tabelle der Meldungen",
      blocks: [
        {
          type: "table",
          head: ["Gruppe", "Meldung", "Einfach", "Doppelt"],
          rows: [
            ["Trumpf", "Familie (A 10 K D B in Trumpf)", "150", "1.500"],
            ["Trumpf", "Trumpfpaar (K D in Trumpf)", "40", "80"],
            ["Trumpf", "Dix (9 in Trumpf)", "je 10", "20"],
            ["Vierer", "Vier Asse", "100", "1.000"],
            ["Vierer", "Vier Könige", "80", "800"],
            ["Vierer", "Vier Damen", "60", "600"],
            ["Vierer", "Vier Buben", "40", "400"],
            ["Pinochle", "Pik-Dame + Karo-Bube", "40", "300"],
            ["Paar", "K D einer Nicht-Trumpffarbe", "20", "40"],
          ],
          caption: "Übliche US-Werte. Eine Karte darf in verschiedenen Gruppen zählen, aber nicht zweimal in derselben.",
        },
        {
          type: "diagram",
          diagram: { kind: "cards", columns: [{ up: ["A♥", "10♥", "K♥", "Q♥", "J♥"] }] },
          alt: "Ass, Zehn, König, Dame und Bube in Herz.",
          caption: "Eine Herz-Familie, wenn Herz Trumpf ist: 150. König und Dame zählen nicht zusätzlich als Trumpfpaar.",
        },
      ],
    },
    {
      heading: "Die Stichpunkte",
      blocks: [{ type: "p", text: "Nach den Stichen zählst du **10 Punkte für jedes Ass, jede Zehn und jeden König**, die dein Team gewonnen hat. Es gibt 24 solcher Karten (240) plus **10 für den letzten Stich**, also teilen sich die beiden Teams 250 Punkte pro Spiel." }],
    },
    {
      heading: "Reizwert geschafft oder durchgefallen",
      blocks: [
        {
          type: "table",
          head: ["Lage", "Reizteam", "Anderes Team"],
          rows: [
            ["Meldungen + Stiche ≥ Reizwert", "Schreibt Meldungen + Stiche", "Schreibt seine Meldungen + Stiche"],
            ["Meldungen + Stiche < Reizwert", "Fällt durch (−Reizwert)", "Schreibt seine Meldungen + Stiche"],
            ["Ein Team macht keinen Stich", "Verliert auch die Meldungen", "—"],
          ],
        },
      ],
    },
    {
      heading: "Ein durchgerechnetes Beispiel",
      blocks: [
        { type: "p", text: "Dein Team reizt **300** mit Herz als Trumpf. Du meldest eine Familie (150), deine Partnerin ein Pinochle (40): **190 Meldepunkte**. In den Stichen holt ihr 13 Zählkarten plus den letzten Stich: **140**. Zusammen 330 ≥ 300, also schreibt ihr 330. Mit nur 100 Stichpunkten (290 zusammen) wärt ihr durchgefallen und hättet **−300** geschrieben." },
        { type: "tip", text: "Zähle vor dem Reizen deine Meldungen und rechne mit 20 bis 40 mehr von deinem Partner. Zwischen gleich starken Teams teilen sich die Stichpunkte meist ungefähr 125 zu 125." },
      ],
    },
  ],
  faq: [
    ["Wie viel ist eine Familie beim Pinochle wert?", "150 Punkte: Ass, Zehn, König, Dame und Bube in Trumpf. Zwei Familien (Doppelfamilie) bringen 1.500."],
    ["Was ist ein Pinochle wert?", "Pik-Dame mit Karo-Bube bringt 40; ein Doppel-Pinochle 300."],
    ["Was heißt durchfallen?", "Das Reizteam hat seinen Reizwert nicht erreicht. Es verliert den Wert und bekommt in diesem Spiel nichts weiter."],
    ["Wie viele Zählkarten gibt es?", "Vierundzwanzig Asse, Zehnen und Könige zu je 10, plus 10 für den letzten Stich: 250 pro Spiel."],
  ],
  related: ["how-to-play-pinochle", "pinochle-bidding-strategy", "spades-scoring"],
};

export default article;
