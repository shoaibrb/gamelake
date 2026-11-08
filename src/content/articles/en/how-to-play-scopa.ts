import type { Article } from "../types";

const article: Article = {
  "slug": "how-to-play-scopa",
  "game": "scopa",
  "title": "How to Play Scopa: Cards Dealt and Your First Hands",
  "seoTitle": "How to Play Scopa: Cards Dealt & First Hands | GameLake",
  "description": "How to play Scopa step by step: how many cards you get, how to take cards from the table, what a scopa is and how to play online or with a partner.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**In Scopa you get 3 cards from a 40-card deck and 4 cards are laid face up on the table.** On your turn you play one card: if a table card has the same value you must take it, otherwise you take table cards that add up to it, otherwise your card stays on the table. **Clear the table for a scopa, and score points for the most cards, the most coins, the 7 of coins and the best primiera.**",
  "sections": [
    {
      "heading": "How many cards do you get?",
      "blocks": [
        {
          "type": "p",
          "text": "**3 each**, from a 40-card Italian deck, plus **4 face up** on the table. When hands run out, everyone gets 3 more, until the deck is gone. With 4 players you play 2 against 2 and sit across from your partner."
        }
      ]
    },
    {
      "heading": "Your first turns",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Look at the table and add up what you can take.",
            "If a card in your hand matches a table card, take it: that's the **simplest capture** (and it is forced).",
            "If not, look for **sums**: a 7 takes a 3 and a 4.",
            "If nothing works, **lay down the card** that helps the opponent least: a low card that isn't a coin or a 7."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7s",
                "tag": "your hand"
              },
              {
                "code": "3b",
                "ring": "lime",
                "tag": "3"
              },
              {
                "code": "4c",
                "ring": "lime",
                "tag": "+ 4"
              },
              {
                "code": "10d"
              }
            ],
            "note": "3 + 4 = 7: take both with the 7"
          },
          "alt": "A 7 of swords takes the 3 of clubs and the 4 of cups.",
          "caption": "3 + 4 = 7: a sum capture."
        }
      ]
    },
    {
      "heading": "Taking cards",
      "blocks": [
        {
          "type": "p",
          "text": "You always take with the card you played, and your card and the cards you took go to your pile **face down**. The faces add up as 8, 9 and 10, so a **King (10) can take a 3 and a 7**, or a Knave and a 2, as well as another King."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7s",
                "tag": "your hand"
              },
              {
                "code": "7c",
                "ring": "lime",
                "tag": "must take"
              },
              {
                "code": "3b"
              },
              {
                "code": "4d"
              }
            ],
            "note": "A same-value card must be taken: not the 3 + 4"
          },
          "alt": "A 7 of swords must take the 7 of cups rather than the 3 and the 4.",
          "caption": "If there's a match, you must take it."
        }
      ]
    },
    {
      "heading": "What is a scopa?",
      "blocks": [
        {
          "type": "p",
          "text": "If you take **everything on the table**, you made a **scopa** and score 1 point. It doesn't count when you play the very last card of a deal. Watch out for the opponent: leaving only a few cards on the table gives them the chance."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7d",
                "tag": "your hand"
              },
              {
                "code": "3b",
                "ring": "lime"
              },
              {
                "code": "4c",
                "ring": "lime"
              }
            ],
            "note": "Only the 3 and the 4 are left: the 7 takes both and clears the table. Scopa!"
          },
          "alt": "A 7 of coins takes the 3 and the 4, the last cards on the table.",
          "caption": "A scopa."
        }
      ]
    },
    {
      "heading": "Playing Scopa online",
      "blocks": [
        {
          "type": "p",
          "text": "In [Scopa on GameLake](/games/scopa/) you can play against Hops on Easy, Medium or Hard, or open an **online table** for a friend (2 players) or for 4 in partners: share the invite link and Hops fills empty seats. Tap a card to play it; if it can take in more than one way, tap the table cards you want. Press **Teach me** to see the best move and why. See the [rules](/guides/scopa-rules/) for the details."
        }
      ]
    },
    {
      "heading": "Common mistakes",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Leaving 10 or less on the table, which invites a scopa.",
            "Laying down a 7 or a coin, which the opponent takes.",
            "Forgetting that a card with the same value must be taken."
          ]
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
