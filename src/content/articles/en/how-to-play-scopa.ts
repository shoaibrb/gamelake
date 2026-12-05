import type { Article } from "../types";

const article: Article = {
  "slug": "how-to-play-scopa",
  "game": "scopa",
  "title": "How to Play Scopa: Your First Game, Turn by Turn",
  "seoTitle": "How to Play Scopa: A First Game, Turn by Turn | GameLake",
  "description": "Learn Scopa by playing one game: the deal, your first captures, a sum capture, a scopa and what you've scored by the end. Every turn shown with the cards.",
  "published": "2026-11-09",
  "updated": "2026-12-05",
  "answer": "**The quickest way to learn Scopa is to play one deal.** You and your opponent each get 3 cards from a 40-card Italian deck, and 4 go face up on the table. On your turn you play one card: if a table card has the same value you take it, if some table cards add up to it you take those, and if nothing fits your card stays on the table. Taking every card on the table is a **scopa**, worth a point. The walkthrough below plays the first turns of a real game.",
  "sections": [
    {
      "heading": "The deal",
      "blocks": [
        {
          "type": "p",
          "text": "Two players, a 40-card Italian deck (Ace to 7, then the Knave as 8, the Horse as 9 and the King as 10, in four suits: coins, cups, swords and clubs). Each of you gets **3 cards**, and **4 go face up** on the table. In this game the table shows a 2 of cups, a 5 of clubs, a 6 of swords and the King of coins."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "2c"
              },
              {
                "code": "5b"
              },
              {
                "code": "6s"
              },
              {
                "code": "10d"
              }
            ],
            "note": "The table at the start"
          },
          "alt": "The opening table: 2 of cups, 5 of clubs, 6 of swords, King of coins.",
          "caption": "Four cards face up to start."
        },
        {
          "type": "p",
          "text": "Your hand is the **7 of coins**, the 4 of cups and the 8 of swords. The 7 of coins has a name of its own, the *settebello*, and whoever ends the deal with it scores a point. That makes it the card to play first if it can take something."
        }
      ]
    },
    {
      "heading": "Turn 1: a sum capture",
      "blocks": [
        {
          "type": "p",
          "text": "Nothing on the table is a 7, so look for cards that **add up** to 7: the 2 and the 5 do. Play the 7 of coins and take both. Your 7 and the two cards you took go face down in your pile, and the settebello is yours for good."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7d",
                "tag": "you play"
              },
              {
                "code": "2c",
                "ring": "lime",
                "tag": "2"
              },
              {
                "code": "5b",
                "ring": "lime",
                "tag": "+ 5"
              }
            ],
            "note": "2 + 5 = 7: the 7 of coins takes both"
          },
          "alt": "The 7 of coins takes the 2 of cups and the 5 of clubs.",
          "caption": "Your first capture, and the settebello is safe."
        },
        {
          "type": "p",
          "text": "Your opponent has a 6 and takes the 6 of swords. A card of the same value always has to be taken that way, so they couldn't have used it for a sum. Only the King of coins is left."
        }
      ]
    },
    {
      "heading": "Turn 2: when nothing fits",
      "blocks": [
        {
          "type": "p",
          "text": "Your 4 and your 8 can't take a King, so one of them has to go on the table. Before you lay a card, add up what the table would show: the King and your 4 make 14, the King and your 8 make 18. No single card is worth more than 10, so **neither total can be swept**. Lay the 4 of cups: it's low and it isn't a coin, so it gives away the least."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "10d"
              },
              {
                "code": "4c",
                "ring": "orange",
                "tag": "you lay"
              }
            ],
            "note": "10 + 4 = 14: too much for one card"
          },
          "alt": "The King of coins with the 4 of cups laid beside it.",
          "caption": "A safe card to leave on the table."
        },
        {
          "type": "p",
          "text": "Your opponent plays a 4 and takes your 4 of cups. The King of coins is still there."
        }
      ]
    },
    {
      "heading": "Turn 3: losing a coin",
      "blocks": [
        {
          "type": "p",
          "text": "You only have the 8 of swords left, so you lay it. Your opponent answers with a King and takes the King of coins: a coin for their pile. Coins matter because whoever ends the deal with **more coins** scores a point. Your 8 is now alone on the table and both hands are empty, so each of you gets **3 new cards**."
        }
      ]
    },
    {
      "heading": "Turn 4: your first scopa",
      "blocks": [
        {
          "type": "p",
          "text": "Your new hand is the 8 of cups, the 3 of coins and the Ace of swords. The table holds a single card, your old 8 of swords. Play the 8 of cups: it takes the 8 and leaves **nothing on the table**. That's a **scopa**, and it's worth a point at the end of the deal. You mark it by keeping the capturing card face up in your pile."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "8c",
                "tag": "you play"
              },
              {
                "code": "8s",
                "ring": "lime",
                "tag": "takes it"
              }
            ],
            "note": "The table is empty: scopa!"
          },
          "alt": "The 8 of cups takes the 8 of swords, the only card on the table.",
          "caption": "Clearing the table is a scopa."
        },
        {
          "type": "p",
          "text": "Now your opponent has to lay a card on the empty table. They put down a 5 of cups."
        }
      ]
    },
    {
      "heading": "Turn 5: keep the coin",
      "blocks": [
        {
          "type": "p",
          "text": "Your 3 and your Ace can't take a 5. Whatever you lay, the table will add up to 10 or less (5 + 3 = 8, or 5 + 1 = 6), so your opponent could sweep it with the right card. When every choice leaves a small total, keep the card that scores: lay the **Ace of swords** and hold on to the 3 of coins."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "5c"
              },
              {
                "code": "1s",
                "ring": "orange",
                "tag": "you lay"
              }
            ],
            "note": "5 + 1 = 6: a risk, but the coin stays in your hand"
          },
          "alt": "The 5 of cups with the Ace of swords laid beside it.",
          "caption": "Every choice was a risk here, so keep the coin."
        }
      ]
    },
    {
      "heading": "How the deal is scored",
      "blocks": [
        {
          "type": "p",
          "text": "Play goes on in threes until the deck runs out. Whoever made the last capture takes any cards still on the table. Then each side counts up to four points, plus one for every scopa:"
        },
        {
          "type": "ul",
          "items": [
            "**Most cards** in your pile: 1 point.",
            "**Most coins:** 1 point.",
            "**The settebello** (7 of coins): 1 point.",
            "**Primiera:** 1 point for the best set of one card from each suit, counted on special values where 7s are worth the most."
          ]
        },
        {
          "type": "p",
          "text": "After five turns you already hold the settebello and one scopa, so two points are banked. Games usually go to 11 points over several deals. The [Scopa rules](/guides/scopa-rules/) cover the primiera values and ties in full."
        }
      ]
    },
    {
      "heading": "Every turn in four questions",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Does a table card match mine? Then I must take it.",
            "Do some table cards add up to my card? I can take those.",
            "Can I take the whole table? That's a scopa.",
            "If I can't take anything, what total am I leaving, and which card costs me least to lay?"
          ]
        }
      ]
    },
    {
      "heading": "Play your first game",
      "blocks": [
        {
          "type": "p",
          "text": "In [Scopa on GameLake](/games/scopa/) you can play against Hops on Easy, Medium or Hard, or open an **online table** for a friend (2 players) or for 4 in partners. Tap a card to play it, and if it can take more than one way, tap the table cards you want. Press **Teach me** whenever you're unsure and Hops shows the best move and why. When you know the basics, the [Scopa strategy guide](/guides/scopa-strategy/) explains how to count cards and set up scopas."
        }
      ]
    }
  ],
  "faq": [
    [
      "How many cards do you deal in Scopa?",
      "3 to each player, plus 4 face up on the table, from a 40-card deck. When hands run out you deal 3 more each."
    ],
    [
      "Who goes first in Scopa?",
      "Against Hops you start the first deal, and the first move alternates on later deals."
    ],
    [
      "Can I play Scopa online for free?",
      "Yes. You can play Scopa on GameLake against Hops or at an online table with a friend."
    ],
    [
      "How many can play Scopa?",
      "Two players, or four in two teams of two."
    ],
    [
      "Do you have to take a card in Scopa?",
      "Yes: if your card can take something, you must take; you can't lay it down instead. When several captures are possible you choose, but a card of the same value must be taken first."
    ]
  ],
  "related": [
    "scopa-rules",
    "scopa-strategy"
  ]
};

export default article;
