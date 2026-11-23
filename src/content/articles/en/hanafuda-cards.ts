import type { Article } from "../types";

// Ahrefs US 21 Nov 2026: hanafuda cards 5.3K, KD 1 (the game page targets hanafuda 18K and koi koi). Cards as in koikoi/engine.ts.
const MONTHS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((m) => [m * 4, m * 4 + 1, m * 4 + 2, m * 4 + 3]);

const article: Article = {
  slug: "hanafuda-cards",
  game: "koikoi",
  title: "Hanafuda Cards: All 48 Cards by Month, Explained",
  seoTitle: "Hanafuda Cards: All 48 Cards by Month | GameLake",
  description: "A hanafuda deck has 48 cards: 12 months of flowers, 4 cards each. See every month, the brights, animals, ribbons and plains, and how they score.",
  published: "2026-11-21",
  updated: "2026-11-21",
  answer:
    "A hanafuda deck has **48 cards**: **12 months**, each shown by a flower or plant, with **4 cards per month**. Every card is one of four kinds: **5 brights** (the most valuable), **9 animals**, **10 ribbons** and **24 plains**. There are no numbers or suits: you match cards by their month.",
  sections: [
    {
      heading: "The 12 months at a glance",
      blocks: [
        {
          type: "p",
          text: "Each month has its own flower, and its four cards share that picture. The month's best card is usually drawn first below: a bright or an animal, then a ribbon if the month has one, then the plain cards.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "hanafuda",
            rows: MONTHS,
            labels: ["1 Pine", "2 Plum", "3 Cherry", "4 Wisteria", "5 Iris", "6 Peony", "7 Bush clover", "8 Pampas", "9 Chrysanthemum", "10 Maple", "11 Willow", "12 Paulownia"],
          },
          alt: "All 48 hanafuda cards in 12 rows, one row per month from pine in January to paulownia in December.",
          caption: "The whole deck, month by month (GameLake's own card drawings).",
        },
        {
          type: "table",
          head: ["Month", "Flower", "Special cards"],
          rows: [
            ["1 January", "Pine", "Crane and sun (bright), red poem ribbon"],
            ["2 February", "Plum", "Bush warbler (animal), red poem ribbon"],
            ["3 March", "Cherry", "Curtain (bright), red poem ribbon"],
            ["4 April", "Wisteria", "Cuckoo (animal), red ribbon"],
            ["5 May", "Iris", "Eight-plank bridge (animal), red ribbon"],
            ["6 June", "Peony", "Butterflies (animal), blue ribbon"],
            ["7 July", "Bush clover", "Animal card, red ribbon"],
            ["8 August", "Pampas grass", "Full moon (bright), geese (animal)"],
            ["9 September", "Chrysanthemum", "Sake cup (animal), blue ribbon"],
            ["10 October", "Maple", "Deer (animal), blue ribbon"],
            ["11 November", "Willow", "Rain man (bright), swallow (animal), red ribbon"],
            ["12 December", "Paulownia", "Phoenix (bright)"],
          ],
          caption: "The special cards of each month.",
        },
        {
          type: "tip",
          text: "July's animal card is drawn as a bush-clover spray here. Traditional decks show a boar on it, which is why the set it belongs to is usually called inoshikachō (boar, deer, butterflies); on GameLake that set is called Clover, Deer & Butterflies.",
        },
      ],
    },
    {
      heading: "The four kinds of card",
      blocks: [
        {
          type: "ul",
          items: [
            "**Brights (5 cards):** crane, curtain, full moon, rain man and phoenix. They make the biggest sets.",
            "**Animals (9 cards):** warbler, cuckoo, bridge, butterflies, July's animal card, geese, sake cup, deer and swallow.",
            "**Ribbons (10 cards):** three red poem ribbons (January to March), three blue ribbons (June, September, October) and four plain red ribbons.",
            "**Plains (24 cards):** the everyday cards of each month. December has three of them, November only one.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "hanafuda", rows: [[0, 8, 28, 40, 44]], ring: [0, 8, 28, 40, 44] },
          alt: "The five bright cards: crane, curtain, full moon, rain man and phoenix.",
          caption: "The five brights. The rain man (November) counts for less in some sets.",
        },
        {
          type: "diagram",
          diagram: { kind: "hanafuda", rows: [[1, 5, 9], [21, 33, 37]] },
          alt: "Top row: the three red poem ribbons. Bottom row: the three blue ribbons.",
          caption: "Red poem ribbons (top) and blue ribbons (bottom): each row of three is a set.",
        },
      ],
    },
    {
      heading: "How the cards are used",
      blocks: [
        {
          type: "p",
          text: "In the most popular game, **Koi-Koi**, you play a card from your hand and take a table card of the **same month**. The cards you take build scoring sets called yaku, such as all three red poem ribbons or three brights. You can [play Koi-Koi free](/games/koi-koi/) against Hops to learn the deck as you go.",
        },
      ],
    },
  ],
  faq: [
    ["How many cards are in a hanafuda deck?", "48 cards: 12 months with 4 cards each. Some decks add a spare or a blank card, which isn't used in play."],
    ["What do the hanafuda months mean?", "Each month is shown by a plant of that season in Japan: pine for January, cherry blossom for March, maple for October, paulownia for December."],
    ["Which hanafuda cards are worth the most?", "The five brights (crane, curtain, moon, rain man, phoenix), then the animals and the ribbon sets. Plain cards are worth the least but add up."],
    ["Do hanafuda cards have numbers?", "No. Cards are matched by their month, which you tell from the flower. GameLake's cards show a small month number in the corner to help you learn."],
  ],
  related: ["hanafuda-rules", "hanafuda-yaku"],
};

export default article;
