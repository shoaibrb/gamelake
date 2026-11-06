import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "pinochle-bidding-strategy",
  slug: "pinochle-reiz-strategie",
  game: "pinochle",
  title: "Pinochle Reizen: Wie hoch soll ich gehen?",
  seoTitle: "Pinochle Reizen: Strategie und Tipps | GameLake",
  description: "Reiz-Strategie für Pinochle in Teams: Meldungen zählen, Trumpflänge bewerten, die Gebote des Partners lesen und das Durchfallen vermeiden.",
  published: "2026-11-06",
  updated: "2026-11-06",
  answer: "Ein gutes Gebot beim Pinochle ist **deine Meldung + etwa 20–40 von deinem Partner + die erwarteten Stichpunkte** (etwa 100–130 mit einer normalen Hand, mehr mit langem Trumpf und Assen). Reize um das Spiel nur, wenn du **eine Trumpffarbe mit 5 oder mehr Karten** hast; mit kurzen Farben passe und lass deine Meldungen kostenlos zählen. Durchfallen kostet den ganzen Reizwert, also **reize, was du schaffst, nicht was du dir erhoffst**.",
  sections: [
    {
      heading: "Erst zählen, dann reizen",
      blocks: [
        {
          type: "ol",
          items: [
            "Wähle die Farbe, die du zu Trumpf machen würdest: die längste, am besten mit Ass und Zehn.",
            "Zähle deine Meldungen mit dieser Farbe als Trumpf.",
            "Rechne 20–40 für die Meldungen deines Partners dazu.",
            "Rechne die erwarteten Stichpunkte dazu: meist 100–130, mit 6 Trümpfen und zwei Assen 150 und mehr.",
          ],
        },
      ],
    },
    {
      heading: "Die Trumpflänge zählt am meisten",
      blocks: [
        {
          type: "table",
          head: ["Trümpfe auf der Hand", "Was das heißt", "Reizen?"],
          rows: [
            ["4 oder weniger", "Du wirst übertrumpft", "Passen, außer bei riesigen Meldungen"],
            ["5", "Spielbares Spiel", "Reizen, wenn die Meldungen ordentlich sind"],
            ["6+", "Du hast das Spiel in der Hand", "Mit Zuversicht reizen"],
          ],
        },
        { type: "tip", text: "Asse gewinnen Stiche und bringen Punkte. Zwei Asse in deiner Trumpffarbe sind mehr wert als ein zusätzliches Paar." },
      ],
    },
    {
      heading: "Den Partner lesen",
      blocks: [{ type: "p", text: "Das erste Gebot deines Partners verrät etwas. Ein Sprung (zum Beispiel von 250 direkt auf 300) bedeutet meist starke Meldungen oder eine lange Farbe; ein Mindestgebot kann nur ein Zeichen sein, das Reizen offen zu halten. Reizt dein Partner stark und du hast Unterstützung (Asse, ein Paar in seiner Farbe), dann reize weiter." }],
    },
    {
      heading: "Durchfallen vermeiden",
      blocks: [
        {
          type: "ul",
          items: [
            "Denk an den Preis: Bei 350 durchzufallen verschiebt den Spielstand um 350 plus das, was du mit Passen gemacht hättest.",
            "Wenn es knapp ist, **passe**: Deine Meldungen zählen trotzdem, sobald dein Team einen Stich macht.",
            "Gegen Ende reize nur mutiger, wenn ein Durchfallen dich die Partie nicht kosten kann.",
          ],
        },
        { type: "p", text: "Probier es bei [Pinochle](/de/spiele/pinochle/): Auf Leicht und Mittel schlägt **Zeig's mir** ein Gebot vor und zeigt die Meldungen, die es zählt." },
      ],
    },
  ],
  faq: [
    ["Was ist ein gutes Eröffnungsgebot beim Pinochle?", "Mit durchschnittlichen Meldungen und fünf Trümpfen eröffne mit dem Minimum (250) und lass dir vom Reizen mehr verraten."],
    ["Mit wie vielen Stichpunkten kann ich rechnen?", "Etwa 100–130 mit einer normalen Hand; mehr mit langem Trumpf und mehreren Assen."],
    ["Soll ich mit langer Farbe, aber wenig Meldungen reizen?", "Oft ja: 6 oder mehr Trümpfe mit Assen können den Großteil der 250 Stichpunkte allein holen."],
    ["Was passiert, wenn ich das Spiel bekomme und es nicht schaffe?", "Dein Team fällt durch und verliert den Reizwert von seinem Punktestand."],
  ],
  related: ["how-to-play-pinochle", "pinochle-scoring-and-meld", "spades-strategy"],
};

export default article;
