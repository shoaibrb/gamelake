import type { Article } from "../types";

// Source for the Japanese guide only (noEn): Ahrefs JP 21 Nov 2026 花札 役一覧 6.3K KD 0 (+花札 役 3.2K, 役一覧 点数 1.1K).
// Points as in koikoi/engine.ts yakuOf.
const article: Article = {
  slug: "hanafuda-yaku",
  game: "koikoi",
  noEn: true,
  title: "Hanafuda Yaku List: Every Koi-Koi Set and Its Points",
  seoTitle: "Hanafuda Yaku List and Points | GameLake",
  description: "Every Koi-Koi scoring set with the cards it needs and its points: brights, animals, ribbons, plains, flower and moon viewing, plus doubling.",
  published: "2026-11-21",
  updated: "2026-11-21",
  answer:
    "The best Koi-Koi set is **Five Brights (10 points)**, then **Four Brights (8)**, **Rainy Four Brights (7)** and **Three Brights (5)**. The red poem ribbons, the blue ribbons, Clover-Deer-Butterflies, Flower Viewing and Moon Viewing are **5 points** each. **5 animals**, **5 ribbons** or **10 plains** score **1 point**, plus 1 for every extra card. A total of **7 or more counts double**.",
  sections: [
    {
      heading: "Brights",
      blocks: [
        {
          type: "table",
          head: ["Set", "Cards", "Points"],
          rows: [
            ["Five Brights", "All 5 brights", "10"],
            ["Four Brights", "4 brights without the rain man", "8"],
            ["Rainy Four Brights", "4 brights with the rain man", "7"],
            ["Three Brights", "3 brights without the rain man", "5"],
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "hanafuda", rows: [[0, 8, 28, 40, 44]], ring: [0, 8, 28, 44] },
          alt: "The five bright cards; the crane, curtain, moon and phoenix are ringed.",
          caption: "Four Brights without the rain man (ringed): 8 points.",
        },
      ],
    },
    {
      heading: "Animals",
      blocks: [
        {
          type: "table",
          head: ["Set", "Cards", "Points"],
          rows: [
            ["Clover, Deer & Butterflies", "July's animal card, the deer and the butterflies", "5 (+1 per extra animal)"],
            ["Animals", "Any 5 animal cards", "1 (+1 per extra)"],
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "hanafuda", rows: [[24, 36, 20]], ring: [24, 36, 20] },
          alt: "July's animal card, the October deer and the June butterflies.",
          caption: "Clover, Deer & Butterflies: 5 points.",
        },
        {
          type: "tip",
          text: "Traditional decks show a boar on July's animal card, so this set is usually called inoshikachō (boar, deer, butterflies). GameLake draws that card as bush clover; the set and its points are the same.",
        },
      ],
    },
    {
      heading: "Ribbons",
      blocks: [
        {
          type: "table",
          head: ["Set", "Cards", "Points"],
          rows: [
            ["Red poem ribbons", "The 3 red ribbons with writing (Jan, Feb, Mar)", "5 (+1 per extra ribbon)"],
            ["Blue ribbons", "The 3 blue ribbons (Jun, Sep, Oct)", "5 (+1 per extra ribbon)"],
            ["Red and blue ribbons", "Both sets above", "10 (+1 per extra ribbon)"],
            ["Ribbons", "Any 5 ribbons", "1 (+1 per extra)"],
          ],
        },
      ],
    },
    {
      heading: "Viewing sets and plains",
      blocks: [
        {
          type: "table",
          head: ["Set", "Cards", "Points"],
          rows: [
            ["Flower Viewing", "Cherry curtain + sake cup", "5"],
            ["Moon Viewing", "Full moon + sake cup", "5"],
            ["Plains", "Any 10 plain cards (the sake cup counts as one)", "1 (+1 per extra)"],
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "hanafuda", rows: [[8, 32], [28, 32]], labels: ["Flower", "Moon"] },
          alt: "Top: the cherry curtain with the sake cup. Bottom: the full moon with the sake cup.",
          caption: "Flower Viewing and Moon Viewing: 5 points each.",
        },
      ],
    },
    {
      heading: "Doubling",
      blocks: [
        {
          type: "ul",
          items: [
            "A month's total of **7 points or more** is doubled.",
            "If you win a month after the **other player called koi-koi**, your score doubles again.",
            "Sets add up: Three Brights plus the red poem ribbons is 10 points, doubled to 20.",
          ],
        },
        {
          type: "p",
          text: "House rules vary: some tables don't allow the viewing sets, or don't double at 7. [Play Koi-Koi](/games/koi-koi/) with the rules above against Hops; the plate beside the table shows how close you are to each set.",
        },
      ],
    },
  ],
  faq: [
    ["What is the highest yaku in hanafuda?", "Five Brights, worth 10 points: the crane, curtain, moon, rain man and phoenix."],
    ["How many points is Three Brights?", "5 points, as long as the rain man isn't one of the three."],
    ["Does the sake cup count as a plain card?", "In GameLake's rules, yes: it counts towards both the viewing sets and the 10 plains."],
    ["When is a score doubled?", "At 7 points or more, and again if the other player had called koi-koi."],
  ],
  related: ["hanafuda-rules", "hanafuda-cards"],
};

export default article;
