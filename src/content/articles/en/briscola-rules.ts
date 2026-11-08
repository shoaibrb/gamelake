import type { Article } from "../types";

const article: Article = {
  "slug": "briscola-rules",
  "game": "briscola",
  "title": "Briscola Rules: Cards, Points and How to Win",
  "seoTitle": "Briscola Rules: Cards, Points & Winning | GameLake",
  "description": "The rules of Briscola: the 40-card Italian deck, 3 cards each, the trump suit, what every card is worth (Ace 11, Three 10) and how to reach 61 points.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Briscola is an Italian trick-taking game for two players (or four in partners) with a 40-card deck.** Each player holds 3 cards and one card is turned up to name the trump suit (the “briscola”). You play one card per turn; the highest card of the led suit wins, unless a trump is played. **The winner takes the cards, draws first and leads. Aces (11 points) and Threes (10) are worth the most, and you need 61 of the 120 points to win.**",
  "sections": [
    {
      "heading": "The Italian deck",
      "blocks": [
        {
          "type": "p",
          "text": "Briscola uses a **40-card Italian deck** with four suits: **coins, cups, swords and clubs**. Each suit has an Ace, the numbers 2 to 7, and three face cards: the **Knave (8), the Knight (9) and the King (10)**. You can play it on GameLake: [Briscola](/games/briscola/)."
        }
      ]
    },
    {
      "heading": "The deal and the trump",
      "blocks": [
        {
          "type": "p",
          "text": "Each player gets **3 cards**. The next card is turned face up and slid under the deck: its suit is the **trump (briscola)**. That card stays there until the end and goes to whoever draws last."
        }
      ]
    },
    {
      "heading": "What the cards are worth",
      "blocks": [
        {
          "type": "p",
          "text": "Only five ranks score. They add up to **120 points** in the whole deck."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1d",
                "pts": true
              },
              {
                "code": "3d",
                "pts": true
              },
              {
                "code": "10d",
                "pts": true
              },
              {
                "code": "9d",
                "pts": true
              },
              {
                "code": "8d",
                "pts": true
              },
              {
                "code": "7d",
                "pts": true
              }
            ],
            "note": "Ace 11 · Three 10 · King 4 · Knight 3 · Knave 2 · the rest 0"
          },
          "alt": "The Ace of coins, the Three, King, Knight, Knave and the 7 of coins with their points.",
          "caption": "Ace 11, Three 10, King 4, Knight 3, Knave 2, the rest 0."
        },
        {
          "type": "p",
          "text": "The order of strength is different from the points: **Ace, 3, King, Knight, Knave, 7, 6, 5, 4, 2**. So the Three beats the King, and the 7 beats the 6."
        }
      ]
    },
    {
      "heading": "How a trick works",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "The player who leads plays any card.",
            "The others each play any card: **you do not have to follow suit**.",
            "If nobody plays a trump, the **highest card of the led suit** wins. If trumps are played, the **highest trump** wins.",
            "The winner takes all the cards, **draws first** (the others follow in turn) and leads the next trick."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1c",
                "tag": "leads"
              },
              {
                "code": "2d",
                "ring": "lime",
                "tag": "takes it"
              }
            ],
            "trump": "7d",
            "note": "A small trump beats the Ace of another suit"
          },
          "alt": "The Ace of cups leads and a 2 of coins, the trump suit, takes the trick.",
          "caption": "A trump beats any card of another suit, even an Ace."
        }
      ]
    },
    {
      "heading": "The end of the game",
      "blocks": [
        {
          "type": "p",
          "text": "When the deck is gone, nobody draws: you play out the last three tricks with the cards in your hands. Everyone then counts the points in the cards they took. With **61 or more you win**; 60 each is a draw. In the 2 vs 2 game partners share their points."
        },
        {
          "type": "p",
          "text": "Try it in [Briscola against Hops](/games/briscola/) and press **Teach me**, or read [how to play Briscola](/guides/how-to-play-briscola/) and the [strategy guide](/guides/briscola-strategy/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "How many cards are in Briscola?",
      "40: the Italian deck with four suits (coins, cups, swords, clubs), each with Ace, 2 to 7, Knave, Knight and King."
    ],
    [
      "What is the order of the cards in Briscola?",
      "From high to low: Ace, 3, King, Knight, Knave, 7, 6, 5, 4, 2."
    ],
    [
      "How many points do you need to win Briscola?",
      "61 of the 120 points. 60–60 is a draw."
    ],
    [
      "Do you have to follow suit in Briscola?",
      "No. You may play any card, but a card of another suit that is not a trump never wins the trick."
    ],
    [
      "Who draws first in Briscola?",
      "The winner of the trick draws first, then the others in order. The last card of the deck is the turned-up trump."
    ]
  ],
  "related": [
    "how-to-play-briscola",
    "briscola-strategy"
  ]
};

export default article;
