import type { Article } from "../types";

const article: Article = {
  "slug": "how-to-play-pinochle",
  "game": "pinochle",
  "title": "How to Play Pinochle: Rules for Beginners",
  "seoTitle": "How to Play Pinochle: Rules for Beginners | GameLake",
  "description": "Learn partnership Pinochle: the 48-card deck, bidding, naming trumps, meld, the rules for playing tricks, counters and scoring, step by step.",
  "published": "2026-11-06",
  "updated": "2026-11-06",
  "answer": "To play Pinochle (partnership, 4 players), deal the **48-card deck** (two each of 9, J, Q, K, 10, A in every suit) 12 cards each. Players **bid** what their team will score; the highest bidder **names trumps**, everyone shows their **meld** (scoring card combinations), then you play 12 **tricks**, where every **ace, ten and king taken is worth 10**. The bidding team must reach its bid or loses it. First team to 1,500 wins.",
  "sections": [
    {
      "heading": "Players, teams and the deck",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Four players in two teams; partners sit opposite.",
            "48 cards: two copies of 9, J, Q, K, 10 and A in each suit.",
            "Card order within a suit, high to low: **A, 10, K, Q, J, 9**. Note the 10 ranks above the king.",
            "Of two identical cards, the one played first wins the trick."
          ]
        },
        {
          "type": "p",
          "text": "[Play Pinochle online](/games/pinochle/) with Shelly as your partner against Hops and Pip."
        }
      ]
    },
    {
      "heading": "1. The bidding",
      "blocks": [
        {
          "type": "p",
          "text": "Starting left of the dealer, players bid how many points their team will make (meld plus tricks). The minimum is usually **250**, raised in steps of 10. Once you pass you're out of the bidding. The last bidder left wins and names trumps."
        }
      ]
    },
    {
      "heading": "2. Meld",
      "blocks": [
        {
          "type": "p",
          "text": "Everyone lays down their meld: combinations that score for the team."
        },
        {
          "type": "table",
          "head": [
            "Meld",
            "Cards",
            "Points"
          ],
          "rows": [
            [
              "Run",
              "A, 10, K, Q, J of trumps",
              "150"
            ],
            [
              "Royal marriage",
              "K, Q of trumps",
              "40"
            ],
            [
              "Marriage",
              "K, Q of another suit",
              "20"
            ],
            [
              "Pinochle",
              "Q♠ and J♦",
              "40"
            ],
            [
              "Dix",
              "9 of trumps",
              "10"
            ],
            [
              "Aces around",
              "One ace of each suit",
              "100"
            ],
            [
              "Kings around",
              "One king of each suit",
              "80"
            ],
            [
              "Queens around",
              "One queen of each suit",
              "60"
            ],
            [
              "Jacks around",
              "One jack of each suit",
              "40"
            ]
          ],
          "caption": "The common US meld values. Doubled melds score much more (a double run is 1,500)."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "Q♠",
                  "J♦"
                ]
              }
            ]
          },
          "alt": "The queen of spades and the jack of diamonds side by side.",
          "caption": "A pinochle: Q♠ with J♦, worth 40."
        }
      ]
    },
    {
      "heading": "3. Playing the tricks",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "The bidder leads the first trick; the winner of each trick leads the next.",
            "You must **follow suit**, and play a card that **beats** the best card so far if you can.",
            "If you can't follow suit you must **trump**, beating any trump already played if you can.",
            "Only when you can't follow or trump may you throw any card."
          ]
        }
      ]
    },
    {
      "heading": "4. Counting the hand",
      "blocks": [
        {
          "type": "p",
          "text": "Each team scores **10 for every ace, ten and king** it took, plus 10 for the last trick (250 in all). A team keeps its meld only if it took at least one trick. If the bidding team's meld + counters reach the bid, it scores them all; if not, it **loses the bid** (minus the bid) and scores nothing else that hand. The other team always scores what it made."
        },
        {
          "type": "p",
          "text": "See [Pinochle scoring and meld](/guides/pinochle-scoring-and-meld/) for worked examples."
        }
      ]
    }
  ],
  "faq": [
    [
      "How many cards are in a Pinochle deck?",
      "48: two copies of 9, J, Q, K, 10 and A in each of the four suits."
    ],
    [
      "Does a 10 beat a king in Pinochle?",
      "Yes. Within a suit the order is A, 10, K, Q, J, 9."
    ],
    [
      "What is the minimum bid?",
      "Usually 250 in partnership Pinochle; if everyone else passes, the dealer must take it at 250."
    ],
    [
      "How many points win a game?",
      "1,500 is the most common target; GameLake also offers a shorter game to 1,000."
    ]
  ],
  "related": [
    "pinochle-scoring-and-meld",
    "pinochle-bidding-strategy",
    "how-to-play-spades"
  ]
};

export default article;
