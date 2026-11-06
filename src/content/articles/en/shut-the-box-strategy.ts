import type { Article } from "../types";

const article: Article = {
  "slug": "shut-the-box-strategy",
  "game": "shutthebox",
  "title": "Shut the Box Strategy: Which Tiles to Shut",
  "seoTitle": "Shut the Box Strategy: Which Tiles to Shut | GameLake",
  "description": "Shut the Box strategy with real odds: why you shut the highest tile, when to roll one die, and how often the box can be shut with perfect play.",
  "published": "2026-11-06",
  "updated": "2026-11-06",
  "answer": "The best Shut the Box strategy is simple: **shut the single highest tile you can** (roll 9, shut the 9, not 5 + 4), and **switch to one die** once the open tiles add up to 6 or less. Big tiles are the hardest to shut later, and keeping many small tiles open gives you more ways to use every roll. With perfect play you shut the box in about **9.8% of games**.",
  "sections": [
    {
      "heading": "Shut the big tiles first",
      "blocks": [
        {
          "type": "p",
          "text": "Only a few rolls can ever shut a 9 (a 9 itself, or a sum that includes it), and once the 7, 8 and 9 are gone everything gets easier. So when your roll matches an open tile, **take that one tile** rather than splitting it into small ones."
        },
        {
          "type": "table",
          "head": [
            "You roll",
            "Best move",
            "Chance to shut the box after",
            "Next best"
          ],
          "rows": [
            [
              "9",
              "shut 9",
              "14.5%",
              "1 + 8: 6.5%"
            ],
            [
              "8",
              "shut 8",
              "11.9%",
              "3 + 5: 5.8%"
            ],
            [
              "7",
              "shut 7",
              "9.8%",
              "2 + 5: 4.8%"
            ],
            [
              "6",
              "shut 6",
              "9.0%",
              "1 + 5: 4.3%"
            ],
            [
              "10",
              "1 + 9",
              "8.7%",
              "2 + 8: 7.4%"
            ],
            [
              "12",
              "3 + 9",
              "10.7%",
              "4 + 8: 9.7%"
            ]
          ],
          "caption": "First roll, full box, perfect play afterwards (worked out exactly)."
        },
        {
          "type": "tip",
          "text": "Splitting a 6 into 1 + 2 + 3 throws away your best small tiles: your chance drops from 9.0% to 1.5%."
        }
      ]
    },
    {
      "heading": "When the roll is 10 or more",
      "blocks": [
        {
          "type": "p",
          "text": "No single tile matches, so use the **9 (or the highest tile you have) plus the small tile that makes up the rest**: 10 = 9 + 1, 11 = 9 + 2, 12 = 9 + 3. Clearing a big tile is still worth more than keeping a 1 or a 2."
        }
      ]
    },
    {
      "heading": "One die or two?",
      "blocks": [
        {
          "type": "p",
          "text": "Once 7, 8 and 9 are shut you may roll one die. Two dice can never roll a 1 and roll a 2 only 1 time in 36, so with **small tiles left, one die wins**."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "dice",
            "rows": [
              {
                "label": "Two dice",
                "dice": [
                  1,
                  2
                ],
                "pts": "6% to finish"
              },
              {
                "label": "One die",
                "dice": [
                  1
                ],
                "pts": "22% to finish"
              }
            ]
          },
          "alt": "Left open: tiles 1 and 2. Rolling two dice finishes the box 6% of the time, one die 22%.",
          "caption": "With only the 1 and 2 open, one die is almost four times better."
        },
        {
          "type": "table",
          "head": [
            "Tiles still open",
            "Two dice",
            "One die"
          ],
          "rows": [
            [
              "1, 2",
              "6%",
              "22%"
            ],
            [
              "1, 2, 3",
              "19%",
              "33%"
            ],
            [
              "1, 5",
              "16%",
              "22%"
            ],
            [
              "1, 2, 4",
              "24%",
              "19%"
            ],
            [
              "3, 4",
              "19%",
              "6%"
            ]
          ],
          "caption": "Chance to shut the box from there, perfect play. One die is better unless the tiles add up to 7 or more."
        },
        {
          "type": "p",
          "text": "The rule of thumb: **one die when the open tiles total 6 or less**, two dice when they total 7 or more."
        }
      ]
    },
    {
      "heading": "How often can you shut the box?",
      "blocks": [
        {
          "type": "p",
          "text": "With perfect choices every roll, about **1 game in 10** (9.8%). Most games end with a few small tiles open, so the real contest is keeping your score low: a finish with only the 1 and 2 open (3 points) beats almost everyone."
        },
        {
          "type": "p",
          "text": "Practise against Hops in [Shut the Box](/games/shut-the-box/): press **Teach me** and he shows the best tiles for your roll and explains why."
        }
      ]
    }
  ],
  "faq": [
    [
      "What is the best first move in Shut the Box?",
      "Shut the tile that matches your roll exactly. For a 10, 11 or 12, shut the 9 plus the small tile that makes up the difference."
    ],
    [
      "Should I roll one die or two?",
      "One die when the open tiles add up to 6 or less, two dice when they add up to 7 or more."
    ],
    [
      "What are the odds of shutting the box?",
      "About 9.8% with perfect play and the one-die rule. Without the one-die option it's lower."
    ],
    [
      "Is Shut the Box all luck?",
      "The dice are luck, but your choices change your chances a lot: always splitting rolls into small tiles can cut your odds of shutting the box by more than half."
    ]
  ],
  "related": [
    "how-to-play-shut-the-box",
    "farkle-strategy",
    "farkle-scoring"
  ]
};

export default article;
