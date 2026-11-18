import type { Article } from "../types";

const article: Article = {
  "slug": "fruit-merge-fruit-order",
  "game": "fruitmerge",
  "title": "Watermelon Game Fruit Order: All 11 Fruits in Order",
  "seoTitle": "Watermelon Game Fruit Order: All 11 Fruits | GameLake",
  "description": "The fruit order in the watermelon game, from cherry to watermelon, with the points for each merge and which fruits you can drop.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "The fruit order in GameLake's watermelon game, smallest to biggest, is: **cherry, strawberry, grape, lemon, orange, apple, pear, peach, pineapple, melon, watermelon**. Two of the same fruit merge into the next one. You only drop the first five (cherry to orange); everything bigger comes from merging.",
  "sections": [
    {
      "heading": "All 11 fruits in order",
      "blocks": [
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "chain"
          },
          "alt": "The eleven fruits in a row, numbered 1 to 11 from cherry to watermelon.",
          "caption": "1 cherry → 11 watermelon."
        },
        {
          "type": "table",
          "head": [
            "#",
            "Fruit",
            "Points for making it"
          ],
          "rows": [
            [
              "1",
              "Cherry",
              "1 (dropped)"
            ],
            [
              "2",
              "Strawberry",
              "3"
            ],
            [
              "3",
              "Grape",
              "6"
            ],
            [
              "4",
              "Lemon",
              "10"
            ],
            [
              "5",
              "Orange",
              "15"
            ],
            [
              "6",
              "Apple",
              "21"
            ],
            [
              "7",
              "Pear",
              "28"
            ],
            [
              "8",
              "Peach",
              "36"
            ],
            [
              "9",
              "Pineapple",
              "45"
            ],
            [
              "10",
              "Melon",
              "55"
            ],
            [
              "11",
              "Watermelon",
              "66"
            ]
          ]
        }
      ]
    },
    {
      "heading": "Which fruits drop into the crate",
      "blocks": [
        {
          "type": "p",
          "text": "The fruit you drop is always one of the **five smallest**: cherry, strawberry, grape, lemon or orange (small ones come more often). Apples and everything above appear only by merging."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "chain",
            "from": 0,
            "to": 4
          },
          "alt": "The five fruits you can drop: cherry, strawberry, grape, lemon and orange.",
          "caption": "The five fruits that can drop."
        }
      ]
    },
    {
      "heading": "How many merges is a watermelon?",
      "blocks": [
        {
          "type": "p",
          "text": "Each fruit is two of the one before, so a watermelon is **2 melons**, 4 pineapples, 8 peaches … **1,024 cherries**. That's why the tips in [how to get the watermelon](/guides/watermelon-game-tips/) are all about keeping a tidy chain."
        }
      ]
    },
    {
      "heading": "Different versions, different fruit",
      "blocks": [
        {
          "type": "p",
          "text": "The idea comes from a Chinese browser game and became famous as the Japanese **Suika Game**, whose order has a dekopon (a citrus) and a persimmon where GameLake has the lemon and orange. The rule is the same in every version: two alike make the next one up. Play GameLake's free version, [Fruit Merge](/games/fruit-merge/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "What comes after the peach?",
      "The pineapple, then the melon, then the watermelon."
    ],
    [
      "What is the biggest fruit in the watermelon game?",
      "The watermelon, number 11. Two watermelons that touch pop and leave the crate instead of growing."
    ],
    [
      "Which fruit can you drop?",
      "Only cherry, strawberry, grape, lemon and orange."
    ]
  ],
  "related": [
    "watermelon-game-tips",
    "how-to-win-2048",
    "block-puzzle-tips"
  ]
};

export default article;
