import type { Article } from "../types";

const PYRAMID = [
  ["Kh"],
  ["4c", "9s"],
  ["Qd", "7c", "2h"],
  ["5s", "Jd", "8h", "3c"],
  ["10s", "6d", "Ac", "9h", "Ks"],
  ["2s", "7h", "4d", "Qc", "10h", "6c"],
  ["8d", "5c", "Jh", "3d", "9c", "Ah", "Qs"],
];

const article: Article = {
  slug: "how-to-play-pyramid-solitaire",
  game: "pyramid",
  title: "How to Play Pyramid Solitaire: Rules and Setup",
  seoTitle: "How to Play Pyramid Solitaire: Rules and Setup | GameLake",
  description:
    "Pyramid Solitaire rules in plain words: the 28-card setup, pairing cards that add up to 13, Kings, the stock and waste pile, redeals and how to win.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "In Pyramid Solitaire you deal **28 cards face up in a pyramid of seven rows** and try to clear it by removing **pairs of uncovered cards that add up to 13**. Aces count 1, Jacks 11 and Queens 12, so the pairs are A+Q, 2+J, 3+10, 4+9, 5+8 and 6+7, and a **King (13) is removed on its own**. The other 24 cards form a stock you turn over one at a time for new partners. Clear all 28 pyramid cards to win.",
  sections: [
    {
      heading: "The setup",
      blocks: [
        {
          type: "p",
          text: "Use one 52-card deck. Deal **one card in the top row, two in the next, then three**, and so on down to **seven in the bottom row**: 28 cards in all, all face up. Each row overlaps the one above it, so every card is half covered by the two cards below it. Put the remaining **24 cards face down** as the stock.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: PYRAMID,
            stock: 24,
            labels: ["Stock", "Waste"],
          },
          alt: "A Pyramid Solitaire deal: seven rows of face-up cards from one King at the top to seven cards at the bottom, with the covered cards dimmed. Below the pyramid, a face-down stock and an empty waste pile.",
          caption: "The deal: 28 cards in seven rows. Only the bottom row is uncovered at the start (bright); the dimmed cards are covered.",
        },
      ],
    },
    {
      heading: "Card values and the pairs that make 13",
      blocks: [
        {
          type: "table",
          head: ["Card", "Value", "Pairs with"],
          rows: [
            ["Ace", "1", "Queen"],
            ["2", "2", "Jack"],
            ["3", "3", "10"],
            ["4", "4", "9"],
            ["5", "5", "8"],
            ["6", "6", "7"],
            ["King", "13", "Removed on its own"],
          ],
          caption: "Suits don't matter: any 5 pairs with any 8.",
        },
        {
          type: "tip",
          text: "An easy way to remember it: the pair of any card is 13 minus its value. And a King needs nothing at all.",
        },
      ],
    },
    {
      heading: "Which cards can you use?",
      blocks: [
        {
          type: "p",
          text: "A pyramid card is **uncovered** (free to play) when no card lies on top of it, meaning both cards below it in the next row have been removed. At the start, only the seven cards in the bottom row are uncovered. Each pair you remove may free a card or two above it.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: PYRAMID,
            stock: 23,
            waste: "2c",
            labels: ["Stock", "Waste"],
            ring: ["8d", "5c", "Ah", "Qs", "Jh", "2c"],
            pairs: [
              ["8d", "5c"],
              ["Ah", "Qs"],
              ["Jh", "2c"],
            ],
          },
          alt: "The same pyramid with three pairs joined by dashed lime lines: the 8 and 5 at the bottom left, the Ace and Queen at the bottom right, and the Jack of hearts in the bottom row with the 2 of clubs on the waste pile.",
          caption: "Three pairs ready: 8 + 5, Ace + Queen, and the Jack with the 2 just turned onto the waste.",
        },
      ],
    },
    {
      heading: "The stock and the waste pile",
      blocks: [
        {
          type: "p",
          text: "When you need a new card, turn the top card of the stock face up onto the **waste pile**. The top card of the waste is always available: pair it with an uncovered pyramid card, or remove it alone if it's a King.",
        },
        {
          type: "p",
          text: "When the stock runs out, you may turn the waste pile over to make a new stock and go through it again. How many times depends on the rules: classic Pyramid often allows just one or two passes. On GameLake, **Easy** lets you go through as often as you like, **Medium** and the **Daily** allow two more passes, and **Hard** one more.",
        },
      ],
    },
    {
      heading: "How to win",
      blocks: [
        {
          type: "p",
          text: "You win when **all 28 pyramid cards are gone**. Cards left in the stock or waste don't matter. If you run out of passes through the stock with pyramid cards still standing, the game is lost.",
        },
        {
          type: "p",
          text: "Plenty of random Pyramid deals can't be won at all, which is why the game has a reputation for being hard. Every deal on GameLake has been **checked by a solver** under its level's rules, so each one can be cleared with the right moves.",
        },
      ],
    },
    {
      heading: "A first game, step by step",
      blocks: [
        {
          type: "ol",
          items: [
            "Remove any **Kings** that are uncovered. They cost nothing.",
            "Look along the bottom row for **pairs inside the pyramid**: these are the most valuable moves.",
            "Turn a card from the stock. If it pairs with an uncovered card, take it; if not, keep turning.",
            "After each pair, check what it **uncovered**: a new card may pair with something already free.",
            "When the stock is empty, turn the waste over and go again, as long as your passes allow.",
          ],
        },
        {
          type: "p",
          text: "Ready for tactics? Our [Pyramid Solitaire strategy guide](/guides/pyramid-solitaire-strategy/) covers which pair to take first and how to avoid locking yourself out. Or [play Pyramid Solitaire](/games/pyramid-solitaire/) now and press **Teach me** whenever you're stuck.",
        },
      ],
    },
  ],
  faq: [
    [
      "What adds up to 13 in Pyramid Solitaire?",
      "Ace + Queen, 2 + Jack, 3 + 10, 4 + 9, 5 + 8 and 6 + 7. A King is worth 13 on its own and is removed by itself.",
    ],
    [
      "How many cards are in the pyramid?",
      "28, in seven rows from one card at the top to seven at the bottom. The other 24 cards are the stock.",
    ],
    [
      "Can you pair a card with one it covers?",
      "No. Both cards must be uncovered at the same time, and a card is only uncovered when both cards below it have gone.",
    ],
    [
      "How many times can you go through the deck in Pyramid Solitaire?",
      "It depends on the rules. Classic games allow one to three passes. On GameLake, Easy is unlimited, Medium and the Daily allow two more passes, and Hard one.",
    ],
    [
      "Is Pyramid Solitaire hard to win?",
      "With random deals, most games can't be won. GameLake only deals games a solver has proved can be cleared, so every game is winnable.",
    ],
  ],
  related: ["pyramid-solitaire-strategy", "how-to-play-solitaire", "how-to-win-solitaire", "how-to-play-freecell"],
};

export default article;
