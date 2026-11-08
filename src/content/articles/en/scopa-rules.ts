import type { Article } from "../types";

const article: Article = {
  "slug": "scopa-rules",
  "game": "scopa",
  "title": "Scopa Rules: Captures, Scoring and How to Win",
  "seoTitle": "Scopa Rules: Captures, Scoring & Winning | GameLake",
  "description": "The rules of Scopa: the 40-card Italian deck, how to capture, what a scopa is, the points for cards, coins, the 7 of coins and primiera, and how to win.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Scopa is an Italian capture game for two players (or four in partners) with a 40-card deck.** Each player holds 3 cards and 4 lie face up on the table. You play a card and take a table card of the same value, or table cards that add up to it; if you can't, it stays on the table. **Clearing the table is a scopa. Each deal scores the most cards, the most coins, the 7 of coins, the best primiera and every scopa; first to 11 points wins.**",
  "sections": [
    {
      "heading": "The Italian deck and card values",
      "blocks": [
        {
          "type": "p",
          "text": "Scopa uses a **40-card Italian deck** with four suits: **coins, cups, swords and clubs**. Each suit has an Ace, the numbers 2 to 7 and three face cards. When you add cards up, the Ace is **1**, the numbers count as they read, and the faces are the **Knave 8, the Knight 9 and the King 10**."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "8d",
                "tag": "Knave = 8"
              },
              {
                "code": "9d",
                "tag": "Knight = 9"
              },
              {
                "code": "10d",
                "tag": "King = 10"
              },
              {
                "code": "1d",
                "tag": "Ace = 1"
              }
            ],
            "note": "Faces are worth 8, 9 and 10 when adding up"
          },
          "alt": "The Knave, Knight and King of coins and the Ace, with their values 8, 9, 10 and 1.",
          "caption": "The face cards are worth 8, 9 and 10 when you add up."
        },
        {
          "type": "p",
          "text": "You can play it on GameLake: [Scopa](/games/scopa/)."
        }
      ]
    },
    {
      "heading": "The deal",
      "blocks": [
        {
          "type": "p",
          "text": "Each player gets **3 cards** and **4 cards are laid face up** on the table. When everyone has played their 3 cards, you deal 3 more each, and so on until the deck is gone: with two players that is 6 hands. If three Kings are turned up at the start, the deal is shuffled again."
        }
      ]
    },
    {
      "heading": "How to capture",
      "blocks": [
        {
          "type": "p",
          "text": "On your turn you play one card from your hand. There are three outcomes."
        },
        {
          "type": "ol",
          "items": [
            "If a table card has the **same value**, you must take it. If there are two of them, you choose one.",
            "If not, you must take **a set of table cards that add up to your card** (you choose which): a 7 can take a 3 and a 4, or a 2 and a 5, or an Ace and a 6.",
            "If you can't take anything, the card is **laid on the table** and stays there."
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
                "code": "7c",
                "ring": "lime",
                "tag": "takes it"
              },
              {
                "code": "2b"
              },
              {
                "code": "9d"
              }
            ],
            "note": "A card takes a table card of the same value"
          },
          "alt": "A 7 of swords in hand takes the 7 of cups on the table.",
          "caption": "A card takes a table card with the same value."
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
          "alt": "A 7 of swords takes the 3 of clubs and the 4 of cups, which add up to 7.",
          "caption": "3 + 4 = 7: take both with the 7."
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
          "alt": "With a 7 of swords in hand and a 7 of cups, a 3 and a 4 on the table, the 7 of cups must be taken.",
          "caption": "If a card of the same value is on the table, you must take that one, not a sum."
        }
      ]
    },
    {
      "heading": "Scopa: sweeping the table",
      "blocks": [
        {
          "type": "p",
          "text": "If your capture **takes every card on the table**, that's a **scopa** (Italian for broom) and it scores **1 point**. A scopa doesn't count with the **last card of a deal**."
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
          "alt": "A 7 of coins takes the last two cards on the table, a 3 and a 4: a scopa.",
          "caption": "A scopa: nothing is left on the table."
        }
      ]
    },
    {
      "heading": "What scores in a deal",
      "blocks": [
        {
          "type": "p",
          "text": "When the last cards are played, whoever **took last** gets the cards still on the table. Then you count, and each of these gives **1 point**:"
        },
        {
          "type": "ul",
          "items": [
            "**Most cards** (the team with the most cards taken; a tie scores nobody).",
            "**Most coins** (six or more of the ten coins).",
            "The **7 of coins** (the settebello).",
            "The **best primiera**: the best card you hold of each suit, added up. 7 = 21, 6 = 18, Ace = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12 and faces = 10. You need a card of every suit.",
            "Each **scopa** you made."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7d",
                "tag": "21"
              },
              {
                "code": "6d",
                "tag": "18"
              },
              {
                "code": "1d",
                "tag": "16"
              },
              {
                "code": "5d",
                "tag": "15"
              },
              {
                "code": "4d",
                "tag": "14"
              },
              {
                "code": "3d",
                "tag": "13"
              },
              {
                "code": "2d",
                "tag": "12"
              },
              {
                "code": "10d",
                "tag": "10"
              }
            ],
            "note": "Primiera values: 7 = 21, 6 = 18, Ace = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, faces = 10"
          },
          "alt": "The coins 7, 6, Ace, 5, 4, 3, 2 and King with their primiera values 21, 18, 16, 15, 14, 13, 12 and 10.",
          "caption": "Primiera values: 7 = 21, 6 = 18, Ace = 16, 5 = 15, 4 = 14, 3 = 13, 2 = 12, faces = 10."
        }
      ]
    },
    {
      "heading": "Winning the game",
      "blocks": [
        {
          "type": "p",
          "text": "You play deal after deal until a player reaches **11 points**; if both pass 11 on the same deal and it's a tie, one more deal decides. In the 2 vs 2 game partners pool their cards, scope and points."
        },
        {
          "type": "p",
          "text": "Try it in [Scopa against Hops](/games/scopa/) and press **Teach me**, or read [how to play Scopa](/guides/how-to-play-scopa/) and the [strategy guide](/guides/scopa-strategy/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "How many cards are in Scopa?",
      "40: the Italian deck with four suits (coins, cups, swords, clubs), each with Ace, 2 to 7, Knave, Knight and King."
    ],
    [
      "What are the card values in Scopa?",
      "The Ace is 1, the numbers 2 to 7 are worth their number, and the Knave is 8, the Knight 9 and the King 10."
    ],
    [
      "What does scopa mean?",
      "It means broom. A scopa is when you take all the cards on the table in one move; it scores 1 point."
    ],
    [
      "What is the settebello in Scopa?",
      "The 7 of coins. Whoever takes it scores 1 point."
    ],
    [
      "How many points do you play to in Scopa?",
      "11 points in the game as played on GameLake; some groups play to 21."
    ]
  ],
  "related": [
    "how-to-play-scopa",
    "scopa-strategy"
  ]
};

export default article;
