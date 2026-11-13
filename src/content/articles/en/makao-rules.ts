import type { Article } from "../types";

const article: Article = {
  "slug": "makao-rules",
  "game": "crazyeights",
  "title": "Makao Rules: How to Play the Polish Card Game",
  "seoTitle": "Makao Rules: How to Play Makao | GameLake",
  "description": "Makao rules: battle cards 2, 3 and the Kings of hearts and spades, 4 to wait a turn, the Jack's demand, the Ace's suit change and the \"Makao!\" call.",
  "published": "2026-11-13",
  "updated": "2026-11-13",
  "answer": "**Makao** is the Polish version of Crazy Eights. Everyone gets **5 cards** and plays one card of the **same suit or rank** as the top card. **2 and 3** make the next player draw 2 or 3, the **King of hearts** makes the next player draw 5 and the **King of spades** the player before; you defend with another battle card. A **4** makes the next player wait a turn, the **Jack** demands a rank and the **Ace** changes the suit. Say **\"Makao!\"** on your last card.",
  "sections": [
    {
      "heading": "1. The basics",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Cards:** one 52-card deck (some groups add jokers as wild cards; GameLake plays without).",
            "**The deal:** 5 cards each; the rest is the draw pile and its top card starts the discard pile.",
            "**Your turn:** play one card of the same suit or rank as the top card. If you can't, draw a card; if it fits you may play it."
          ]
        }
      ]
    },
    {
      "heading": "2. Battle cards",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Card",
            "What it does"
          ],
          "rows": [
            [
              "2",
              "The next player draws 2"
            ],
            [
              "3",
              "The next player draws 3"
            ],
            [
              "King of hearts",
              "The next player draws 5"
            ],
            [
              "King of spades",
              "The player before draws 5"
            ]
          ],
          "caption": "Battle cards in Makao. The other Kings are ordinary cards."
        },
        {
          "type": "p",
          "text": "You **defend** by playing another battle card of the **same suit or the same rank**: the penalties add up and pass on. If you can't, you draw the whole total."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "top": [
              {
                "backs": 3
              },
              {
                "card": "3♥"
              }
            ],
            "columns": [
              {
                "up": [
                  "2♥"
                ]
              },
              {
                "up": [
                  "3♣"
                ]
              },
              {
                "up": [
                  "K♥"
                ]
              },
              {
                "up": [
                  "K♣"
                ]
              },
              {
                "up": [
                  "4♥"
                ]
              }
            ],
            "ring": [
              "c0",
              "c1",
              "c2"
            ],
            "warn": [
              "c3",
              "c4"
            ],
            "note": "On a 3♥: defend with 2♥, 3♣ or K♥"
          },
          "alt": "A three of hearts on the discard pile and a hand of five cards. The two of hearts, three of clubs and king of hearts are ringed in lime; the king of clubs and four of hearts in orange.",
          "caption": "Same suit (2♥, K♥) or same rank (3♣) defends. The K♣ isn't a battle card and the 4♥ doesn't count here."
        }
      ]
    },
    {
      "heading": "3. Fours, Jacks and Aces",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Card",
            "What it does"
          ],
          "rows": [
            [
              "4",
              "The next player waits a turn. They can pass it on with another 4, and the waits add up."
            ],
            [
              "Jack",
              "Demand a rank from 5 to 10. Everyone must play that rank (or another Jack) or draw a card, until it comes back to you."
            ],
            [
              "Ace",
              "Change the suit. It must be played on its own suit or on another Ace."
            ]
          ],
          "caption": "The other special cards in Makao."
        }
      ]
    },
    {
      "heading": "4. \"Makao!\" and \"po Makale\"",
      "blocks": [
        {
          "type": "p",
          "text": "When you're down to **one card**, say **\"Makao!\"**. If you forget, you draw **5 penalty cards**. Many groups also say \"po makale\" when they play their last card. On GameLake, tap the **Makao!** button before you play your second-to-last card."
        }
      ]
    },
    {
      "heading": "5. Tips to win at Makao",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Keep battle cards to defend.** A 2 or 3 in hand turns an attack into the next player's problem.",
            "**Demand only a rank you hold two of,** or you may get stuck with your own demand.",
            "**Change to your longest suit with the Ace.**",
            "**Attack the player who is about to go out** with a King or a 4."
          ]
        },
        {
          "type": "p",
          "text": "Makao is one of the rule sets in [GameLake's Crazy Eights](/games/crazy-eights/): pick **Makao** under the table and play Hops, or friends online. See the whole family in the [Crazy Eights rules](/guides/crazy-eights-rules/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "How many cards do you deal in Makao?",
      "Five cards to each player."
    ],
    [
      "What do the Kings do in Makao?",
      "The King of hearts makes the next player draw 5 and the King of spades makes the player before draw 5. The other two Kings are ordinary cards."
    ],
    [
      "How do you defend against a battle card?",
      "Play another battle card (2, 3, King of hearts or King of spades) of the same suit or rank. The penalty adds up and passes on; if you can't defend, you draw the total."
    ],
    [
      "What does the Jack demand in Makao?",
      "A rank from 5 to 10. Everyone has to play that rank, or a Jack that changes the demand, or draw a card, until the turn comes back to whoever asked."
    ],
    [
      "What if you forget to say Makao?",
      "You draw 5 penalty cards."
    ]
  ],
  "related": [
    "crazy-eights-rules",
    "mau-mau-rules",
    "hearts-strategy"
  ]
};

export default article;
