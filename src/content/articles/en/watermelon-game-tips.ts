import type { Article } from "../types";

const article: Article = {
  "slug": "watermelon-game-tips",
  "game": "fruitmerge",
  "title": "Watermelon Game Tips: How to Get the Watermelon",
  "seoTitle": "Watermelon Game Tips: How to Get the Watermelon | GameLake",
  "description": "Tips for the watermelon game: keep the biggest fruit in a corner, build a chain from big to small, never bury small fruit and plan for the next fruit.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "To get the watermelon, **keep your biggest fruit in a bottom corner**, line the others up **from big to small** next to it, and **never drop a small fruit where a big one will cover it**. Watch the **Next** fruit and drop each one **on its twin** or in the lowest gap, so merges happen along your chain instead of at the top of the crate.",
  "sections": [
    {
      "heading": "How the watermelon game works",
      "blocks": [
        {
          "type": "p",
          "text": "You drop fruit into a crate. When two of the same fruit touch, they merge into the next size up, and that one can merge again. The aim is the biggest fruit, the **watermelon**. The game ends when fruit stays above the red line for 2 seconds."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "chain"
          },
          "alt": "Eleven fruits in a row from smallest to biggest: cherry, strawberry, grape, lemon, orange, apple, pear, peach, pineapple, melon, watermelon.",
          "caption": "The 11 fruits, smallest to biggest. Two alike make the next one."
        },
        {
          "type": "p",
          "text": "You only ever drop the five smallest fruits (cherry to orange), so a watermelon takes many merges: it's worth **1,024 cherries**."
        }
      ]
    },
    {
      "heading": "1. Big fruit in a corner, then big to small",
      "blocks": [
        {
          "type": "p",
          "text": "Pick one bottom corner for your biggest fruit and keep it there. Next to it, line up the next sizes going down, like a staircase. Then each merge moves toward the corner: two peaches make a pineapple right next to your pineapple."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "crate",
            "fruits": [
              [
                8,
                16,
                116
              ],
              [
                7,
                45.7,
                118.2
              ],
              [
                6,
                71.7,
                119.8
              ],
              [
                5,
                89.4,
                105.5
              ],
              [
                4,
                91.2,
                86.2
              ],
              [
                2,
                60.7,
                105
              ],
              [
                1,
                33.2,
                104.4
              ],
              [
                0,
                3.6,
                100.8
              ]
            ]
          },
          "alt": "A crate with a pineapple in the bottom left, then a peach, a pear and an apple along the bottom, getting smaller to the right, with small fruit above.",
          "caption": "A good crate: biggest fruit in the corner, the rest getting smaller along the bottom."
        },
        {
          "type": "tip",
          "text": "This is the same idea as keeping your biggest tile in a corner in [2048](/guides/how-to-win-2048/)."
        }
      ]
    },
    {
      "heading": "2. Never bury small fruit",
      "blocks": [
        {
          "type": "p",
          "text": "A cherry under a pear is stuck there until the pear merges away, and it fills space all game. Drop small fruit **on top of the pile or on a twin**, never into a gap a big fruit will fall on."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "fruitmerge",
            "view": "crate",
            "fruits": [
              [
                1,
                50,
                127.2
              ],
              [
                6,
                22,
                119.8
              ],
              [
                7,
                74,
                118.2
              ],
              [
                0,
                50,
                118.9
              ],
              [
                5,
                50,
                104.7
              ]
            ],
            "ring": [
              0,
              3
            ]
          },
          "alt": "A crate where a small strawberry and a cherry are trapped at the bottom between a pear and a peach, under an apple; the trapped fruit are ringed in red.",
          "caption": "Bad: the strawberry and cherry are trapped under the apple."
        }
      ]
    },
    {
      "heading": "3. Use the Next fruit",
      "blocks": [
        {
          "type": "p",
          "text": "The **Next** box shows what comes after this drop. If it's a twin of something on top, leave that spot open for it. If it's a cherry, plan a cherry pair, not a lonely cherry in the middle."
        }
      ]
    },
    {
      "heading": "4. Small tricks that help",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Drop a fruit **beside** its twin, not on top of a different fruit in between: they roll together.",
            "A merge can **bump** fruit next to it, so check the chain reaction before you drop.",
            "Keep the **middle** clear: an apple sitting in the middle splits the crate in two.",
            "Don't rush: there's a short wait between drops, but no time limit."
          ]
        }
      ]
    },
    {
      "heading": "Practise for free",
      "blocks": [
        {
          "type": "p",
          "text": "[Fruit Merge](/games/fruit-merge/) is GameLake's free watermelon game: **Teach me** shows Hops' best drop (a merge, the lowest gap, or the edge) and why. The **Daily crate** gives everyone the same fruit for one try."
        }
      ]
    }
  ],
  "faq": [
    [
      "How do you get a watermelon in the watermelon game?",
      "Merge two melons. To get there, keep your biggest fruit in a corner and build a chain from big to small so each merge feeds the next."
    ],
    [
      "What is the order of fruits in the watermelon game?",
      "In Fruit Merge: cherry, strawberry, grape, lemon, orange, apple, pear, peach, pineapple, melon, watermelon. See the full [fruit order](/guides/fruit-merge-fruit-order/)."
    ],
    [
      "What happens when two watermelons touch?",
      "They pop and leave the crate, scoring 66 points and freeing a lot of space."
    ],
    [
      "When does the game end?",
      "When fruit stays above the red line for 2 seconds."
    ]
  ],
  "related": [
    "fruit-merge-fruit-order",
    "how-to-win-2048",
    "block-puzzle-tips"
  ]
};

export default article;
