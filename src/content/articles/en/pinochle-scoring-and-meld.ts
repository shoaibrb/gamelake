import type { Article } from "../types";

const article: Article = {
  "slug": "pinochle-scoring-and-meld",
  "game": "pinochle",
  "title": "Pinochle Scoring and Meld Chart",
  "seoTitle": "Pinochle Scoring and Meld Chart | GameLake",
  "description": "Pinochle scoring explained: the full meld chart with doubles, how counters work, when the bidder goes set, and worked examples of a hand.",
  "published": "2026-11-06",
  "updated": "2026-11-06",
  "answer": "In Pinochle each hand scores **meld + counters**. Meld is scored from the cards in your hand once trumps are named (a run of A-10-K-Q-J of trumps is **150**, a pinochle **40**, aces around **100**). Counters come from tricks: every **ace, ten and king you take is 10**, plus **10 for the last trick**, 250 in total. The bidding team must make its bid or **loses the bid amount**.",
  "sections": [
    {
      "heading": "The meld chart",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Class",
            "Meld",
            "Single",
            "Double"
          ],
          "rows": [
            [
              "Trump",
              "Run (A 10 K Q J of trumps)",
              "150",
              "1,500"
            ],
            [
              "Trump",
              "Royal marriage (K Q trumps)",
              "40",
              "80"
            ],
            [
              "Trump",
              "Dix (9 of trumps)",
              "10 each",
              "20"
            ],
            [
              "Arounds",
              "Aces around",
              "100",
              "1,000"
            ],
            [
              "Arounds",
              "Kings around",
              "80",
              "800"
            ],
            [
              "Arounds",
              "Queens around",
              "60",
              "600"
            ],
            [
              "Arounds",
              "Jacks around",
              "40",
              "400"
            ],
            [
              "Pinochle",
              "Q♠ + J♦",
              "40",
              "300"
            ],
            [
              "Marriage",
              "K Q of a non-trump suit",
              "20",
              "40"
            ]
          ],
          "caption": "Common US values. A card may score in different classes but not twice in the same class."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "A♥",
                  "10♥",
                  "K♥",
                  "Q♥",
                  "J♥"
                ]
              }
            ]
          },
          "alt": "Ace, ten, king, queen and jack of hearts.",
          "caption": "A run in hearts when hearts are trumps: 150. Its king and queen don't also count as a royal marriage."
        }
      ]
    },
    {
      "heading": "Counters",
      "blocks": [
        {
          "type": "p",
          "text": "After the tricks, count **10 points for each ace, ten and king** your team took. There are 24 counter cards (240) plus **10 for the last trick**, so the two teams share 250 each hand."
        }
      ]
    },
    {
      "heading": "Making or losing the bid",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Situation",
            "Bidding team",
            "Other team"
          ],
          "rows": [
            [
              "Meld + counters ≥ bid",
              "Scores meld + counters",
              "Scores its meld + counters"
            ],
            [
              "Meld + counters < bid",
              "Loses the bid (−bid)",
              "Scores its meld + counters"
            ],
            [
              "A team takes no trick",
              "Loses its meld too",
              "—"
            ]
          ]
        }
      ]
    },
    {
      "heading": "A worked example",
      "blocks": [
        {
          "type": "p",
          "text": "Your team bids **300** with hearts as trumps. You meld a run (150) and your partner a pinochle (40): **190 meld**. In the tricks you take 13 counters plus the last trick: **140**. Total 330 ≥ 300, so you score 330. If you'd taken only 100 in counters (290 total), you'd have gone set and scored **−300**."
        },
        {
          "type": "tip",
          "text": "Before bidding, add up your meld and assume your partner brings about 20 to 40 more. Counters usually split roughly 125–125 between evenly matched teams."
        }
      ]
    }
  ],
  "faq": [
    [
      "How much is a run in Pinochle?",
      "150 points: ace, ten, king, queen and jack of trumps. Two runs (a double run) are 1,500."
    ],
    [
      "What is a pinochle worth?",
      "The queen of spades with the jack of diamonds is 40; a double pinochle is 300."
    ],
    [
      "What does going set mean?",
      "The bidding team didn't reach its bid, so it loses the bid amount and scores nothing else that hand."
    ],
    [
      "How many counters are there?",
      "Twenty-four aces, tens and kings worth 10 each, plus 10 for the last trick: 250 per hand."
    ]
  ],
  "related": [
    "how-to-play-pinochle",
    "pinochle-bidding-strategy",
    "spades-scoring"
  ]
};

export default article;
