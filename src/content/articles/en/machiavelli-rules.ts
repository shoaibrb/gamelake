import type { Article } from "../types";

const article: Article = {
  "slug": "machiavelli-rules",
  "game": "machiavelli",
  "title": "Machiavelli Rules: Melds, Rearranging the Table and Winning",
  "seoTitle": "Machiavelli Rules: How the Card Game Works | GameLake",
  "description": "The rules of Machiavelli (Italian rummy): 108 cards, 13 each, shared melds you can rebuild, jokers, drawing when you can't play and how to win.",
  "published": "2026-11-08",
  "updated": "2026-11-08",
  "answer": "**Machiavelli is an Italian rummy for 2–4 players with two decks and four jokers (108 cards) where all melds lie on one shared table.** Everyone gets 13 cards. On your turn you may take the table apart and rebuild it any way you like, as long as **every meld is valid at the end and you add at least one card from your hand**. If you can't play, you draw one card. **The first player to empty their hand wins.**",
  "sections": [
    {
      "heading": "The cards and the deal",
      "blocks": [
        {
          "type": "p",
          "text": "Use two 52-card decks and four jokers (**108 cards**). Deal **13 cards to each player**; the rest is the deck. The table starts empty. There are no scores or opening points: Machiavelli is a single race to empty your hand."
        }
      ]
    },
    {
      "heading": "Valid melds",
      "blocks": [
        {
          "type": "p",
          "text": "A meld has at least 3 cards. A **set** is 3 or 4 cards of the same rank in different suits; a **run** is 3 or more consecutive cards of the same suit."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "7♠",
                  "7♥",
                  "7♦"
                ]
              }
            ]
          },
          "alt": "Three sevens of different suits: a set.",
          "caption": "A set: same rank, different suits."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "5♦",
                  "6♦",
                  "7♦",
                  "8♦"
                ]
              }
            ]
          },
          "alt": "Five to eight of diamonds: a run.",
          "caption": "A run: consecutive cards of one suit."
        },
        {
          "type": "p",
          "text": "The Ace is **low or high, never both**: A-2-3 and Q-K-A are valid, K-A-2 is not. A meld can hold **only one joker**."
        }
      ]
    },
    {
      "heading": "A turn",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "**Rearrange** the table if you want: split runs, join melds, move cards between melds, take a joker out by putting the real card in its place.",
            "**Add** at least one card from your hand to the table, in a new meld or an existing one.",
            "**Check**: every meld on the table must be valid and no table card may disappear. Then the turn passes.",
            "If you can't or don't want to play, **draw one card** and your turn ends."
          ]
        }
      ]
    },
    {
      "heading": "What you can do with the table",
      "blocks": [
        {
          "type": "p",
          "text": "Because the table is shared, you can free cards that others have laid. A run of seven can be split into two runs of three with a middle card left over for your own set."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "cards",
            "columns": [
              {
                "up": [
                  "3♣",
                  "4♣",
                  "5♣",
                  "6♣",
                  "7♣",
                  "8♣",
                  "9♣"
                ]
              }
            ]
          },
          "alt": "A run of seven clubs from three to nine.",
          "caption": "Seven in a row: cut it in two and the 6♣ is free for another meld."
        },
        {
          "type": "ul",
          "items": [
            "Take the end card of a run of 4 or more, or a card from a set of 4, and use it in a new meld.",
            "Cut a run of 7+ in two to take the middle card.",
            "Replace a joker with the card it stands for and use the joker elsewhere."
          ]
        }
      ]
    },
    {
      "heading": "Winning and stuck games",
      "blocks": [
        {
          "type": "p",
          "text": "The **first player with an empty hand wins**. If the deck runs out and nobody can play for a full round, the game ends and the player with the **fewest points in hand** wins (Ace 11, 10 and face cards 10, joker 25, others face value). Equal points are a draw."
        },
        {
          "type": "p",
          "text": "Try it in [Machiavelli against Hops](/games/machiavelli/) and press **Teach me**, or read [how to play Machiavelli](/guides/how-to-play-machiavelli/) and the [strategy guide](/guides/machiavelli-strategy/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "How many cards are in Machiavelli?",
      "108: two standard decks plus four jokers. Each player gets 13 cards."
    ],
    [
      "Can you take cards from the melds on the table?",
      "Yes. You can rearrange the whole table, as long as every meld is valid when your turn ends and you add at least one card from your hand."
    ],
    [
      "What happens if you can't play?",
      "You draw one card from the deck and your turn ends."
    ],
    [
      "How do you win Machiavelli?",
      "The first player to empty their hand wins. If nobody can play and the deck is empty, the fewest points in hand win."
    ],
    [
      "How many jokers can a meld have?",
      "Only one. You can replace it with the real card and use the joker elsewhere."
    ]
  ],
  "related": [
    "how-to-play-machiavelli",
    "machiavelli-strategy"
  ]
};

export default article;
