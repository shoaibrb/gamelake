import type { Article } from "../types";

const article: Article = {
  "slug": "mau-mau-rules",
  "game": "crazyeights",
  "title": "Mau Mau Rules: How to Play the German Card Game",
  "seoTitle": "Mau Mau Rules: How to Play | GameLake",
  "description": "Mau Mau rules: match suit or rank, 7 makes the next player draw 2, 8 skips, the Jack wishes for a suit, and say \"Mau\" on your last card. With tips to win.",
  "published": "2026-11-13",
  "updated": "2026-11-13",
  "answer": "**Mau Mau** is the German member of the Crazy Eights family. Players get 5 or 6 cards and play one card that **matches the top card by suit or by rank**. A **7** makes the next player draw 2 (they can pass it on with another 7), an **8** makes them skip a turn, and the **Jack** is wild: you **wish for a suit**. Say **\"Mau!\"** when you're down to one card, and the first to empty their hand wins.",
  "sections": [
    {
      "heading": "1. The basics",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Cards:** a 32-card German or French deck is traditional; a full 52-card deck works the same way. GameLake uses 52 cards.",
            "**The deal:** 5 or 6 cards each (GameLake deals 6). The rest is the draw pile; its top card starts the discard pile.",
            "**Your turn:** play one card of the same suit or the same rank as the top card. If you can't, draw one card; if it fits you may play it, otherwise play passes on."
          ]
        }
      ]
    },
    {
      "heading": "2. The special cards",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Card",
            "What it does"
          ],
          "rows": [
            [
              "7",
              "The next player draws 2. They may answer with another 7, and then the next one draws 4, and so on."
            ],
            [
              "8",
              "The next player misses their turn (\"aussetzen\")."
            ],
            [
              "Jack (Bube)",
              "Wild: play it on any card except another Jack and wish for a suit."
            ]
          ],
          "caption": "The special cards in standard Mau Mau. Many families add their own, such as the Ace for a skip or the 9 to reverse."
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
                "card": "J♠"
              }
            ],
            "columns": [
              {
                "up": [
                  "5♥"
                ]
              },
              {
                "up": [
                  "10♥"
                ]
              },
              {
                "up": [
                  "5♠"
                ]
              },
              {
                "up": [
                  "J♦"
                ]
              }
            ],
            "ring": [
              "c0",
              "c1"
            ],
            "warn": [
              "c2",
              "c3"
            ],
            "note": "After J♠ with hearts wished: play a heart"
          },
          "alt": "A jack of spades on the discard pile and a hand of four cards. The five and ten of hearts are ringed in lime; the five of spades and the jack of diamonds in orange.",
          "caption": "The Jack's player wished for hearts: only a heart fits now. No Jack on a Jack."
        }
      ]
    },
    {
      "heading": "3. \"Mau\" and \"Mau Mau\"",
      "blocks": [
        {
          "type": "p",
          "text": "When you have **one card left**, say **\"Mau!\"**. Forget it and you draw a penalty card (GameLake: 2 cards). In some families the winner also says **\"Mau Mau!\"** with the last card, and finishing on a Jack is worth extra points."
        }
      ]
    },
    {
      "heading": "4. Scoring a longer game",
      "blocks": [
        {
          "type": "p",
          "text": "To play several rounds, the others add up the cards left in their hands (picture cards 10 or their own count, Jacks often 20) and the lowest total after an agreed number of rounds wins. In GameLake's version each round is a single game: first out wins."
        }
      ]
    },
    {
      "heading": "5. Tips to win at Mau Mau",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Keep a 7 for defence.** When a 7 comes your way, you pass the penalty on instead of drawing.",
            "**Wish for your longest suit** with the Jack, and save the Jack for when you're stuck.",
            "**Use the 8 on a player who is about to go out.** A missed turn can be the difference.",
            "**Say \"Mau\" every time.** It's the easiest penalty to avoid."
          ]
        },
        {
          "type": "p",
          "text": "Mau Mau is one of the rule sets in [GameLake's Crazy Eights](/games/crazy-eights/): pick **Mau Mau** under the table and play Hops, or friends online. The wider family is explained in the [Crazy Eights rules](/guides/crazy-eights-rules/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "How many cards do you get in Mau Mau?",
      "Usually 5 or 6 each. GameLake deals 6."
    ],
    [
      "What does the 7 do in Mau Mau?",
      "The next player draws 2 cards, unless they play another 7; then the player after them draws 4, and so on."
    ],
    [
      "What does the Jack do in Mau Mau?",
      "It's wild: you may play it on any card except another Jack and wish for the suit the next player has to play."
    ],
    [
      "What happens if you forget to say Mau?",
      "You draw a penalty card. On GameLake you draw 2."
    ],
    [
      "Is Mau Mau the same as Crazy Eights?",
      "They're the same family: in Crazy Eights the 8 is wild, in Mau Mau the Jack is wild, and the 7 and 8 have their own powers."
    ]
  ],
  "related": [
    "crazy-eights-rules",
    "makao-rules",
    "hearts-strategy"
  ]
};

export default article;
