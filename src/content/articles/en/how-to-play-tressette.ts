import type { Article } from "../types";

const article: Article = {
  "slug": "how-to-play-tressette",
  "game": "tressette",
  "title": "How to Play Tressette: A Step-by-Step Guide",
  "seoTitle": "How to Play Tressette: Step-by-Step for Beginners | GameLake",
  "description": "How to play Tressette step by step: the deal, playing and winning tricks, drawing from the deck, following suit, counting points and playing in partners.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**To play Tressette, deal 10 cards to each player, lead any card and win each trick with the highest card of the suit led.** The order is 3, 2, Ace, King, Knight, Knave, 7, 6, 5, 4 and there are no trumps. With two players the winner draws first from the deck. **Follow suit once the deck is gone, win the Aces and the last trick, and be first to 21 points.**",
  "sections": [
    {
      "heading": "1. Set up the game",
      "blocks": [
        {
          "type": "p",
          "text": "Take the **40-card Italian deck** and give each player **10 cards**. Two players put the other 20 cards in the middle as the deck; **four players** form two teams, partners sitting opposite, and play with the whole deck dealt out."
        },
        {
          "type": "p",
          "text": "Choose Easy, Medium or Hard on GameLake and press Deal: [Tressette](/games/tressette/)."
        }
      ]
    },
    {
      "heading": "2. Play your first trick",
      "blocks": [
        {
          "type": "p",
          "text": "The first player leads any card, then each player in turn plays one. **The highest card of the suit led wins**: a Three beats an Ace, which beats a King. A card of another suit can never win the trick."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1s",
                "tag": "led"
              },
              {
                "code": "10s",
                "tag": "King"
              },
              {
                "code": "3s",
                "ring": "lime",
                "tag": "3 wins"
              },
              {
                "code": "7d",
                "tag": "other suit"
              }
            ],
            "note": "The 3 beats the Ace and the King; a card of another suit never wins"
          },
          "alt": "The Ace of swords led, then a King, the Three of swords and a card of another suit. The Three of swords wins.",
          "caption": "The highest card of the suit led wins."
        }
      ]
    },
    {
      "heading": "3. Draw and keep playing",
      "blocks": [
        {
          "type": "p",
          "text": "With **two players**, after every trick the winner draws a card first and the other player draws after, so you always hold 10 cards until the deck is gone. The winner leads the next trick."
        },
        {
          "type": "p",
          "text": "While there are cards in the deck you may play **any** card, even one of a different suit. This is the time to throw away weak cards and keep your best ones."
        }
      ]
    },
    {
      "heading": "4. Follow suit when the deck is gone",
      "blocks": [
        {
          "type": "p",
          "text": "Once the deck is empty, you **must follow suit**: if the card led is a cup and you have a cup, you have to play one. If you have none, you may play any card. With four players there is no deck, so this rule applies from the very first trick."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "6c",
                "tag": "led"
              },
              {
                "code": "9c",
                "ring": "lime",
                "tag": "must follow"
              },
              {
                "code": "2d"
              },
              {
                "code": "8b"
              }
            ],
            "note": "Once the deck is gone, with a cup led you must play a cup if you have one"
          },
          "alt": "A cup is led and the only legal answers are the cups in your hand.",
          "caption": "With no deck left, you must follow suit."
        }
      ]
    },
    {
      "heading": "5. Count the points",
      "blocks": [
        {
          "type": "p",
          "text": "An **Ace is 1 point**; **3, 2, King, Knight and Knave are ⅓ each**; the **last trick is 1 point**. At the end of the deal each side drops its fraction, and a deal gives out 11 points in total."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1s",
                "tag": "1 point"
              },
              {
                "code": "3s",
                "tag": "⅓"
              },
              {
                "code": "2s",
                "tag": "⅓"
              },
              {
                "code": "10s",
                "tag": "⅓"
              },
              {
                "code": "9s",
                "tag": "⅓"
              },
              {
                "code": "8s",
                "tag": "⅓"
              }
            ],
            "note": "Ace = 1 point; 3, 2, King, Knight and Knave = ⅓ each; 7 to 4 = 0"
          },
          "alt": "The Ace worth 1 point and the five cards worth a third each.",
          "caption": "Count thirds, then drop the fraction."
        },
        {
          "type": "p",
          "text": "Play deal after deal until one side reaches **21 points** (or 11 in a short game)."
        }
      ]
    },
    {
      "heading": "6. Playing in partners",
      "blocks": [
        {
          "type": "p",
          "text": "With four players, you and your partner win and lose together. When your partner is winning a trick, you can **add a card with points** to it. Your points are added together at the end of the deal."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "1c",
                "tag": "partner leads"
              },
              {
                "code": "5c",
                "tag": "opponent"
              },
              {
                "code": "10c",
                "ring": "lime",
                "tag": "add points"
              },
              {
                "code": "2d"
              }
            ],
            "note": "Your partner is winning: put a point card in their trick"
          },
          "alt": "Your partner leads the Ace of cups and is winning; you add the King of cups to their trick.",
          "caption": "Feed points to your partner's winning tricks."
        }
      ]
    }
  ],
  "faq": [
    [
      "How do you start a game of Tressette?",
      "Deal 10 cards to each player from the 40-card Italian deck. The first player leads any card and the others follow in turn; the highest card of the suit led wins the trick."
    ],
    [
      "Who leads the next trick in Tressette?",
      "The winner of the previous trick. With two players the winner also draws first from the deck."
    ],
    [
      "What happens when the deck runs out in Tressette?",
      "You must follow suit if you can. Until then, with two players, any card is allowed."
    ],
    [
      "How many players can play Tressette?",
      "Two, or four in partners (2 against 2). There are no three-player rules on GameLake."
    ],
    [
      "How long does a game of Tressette last?",
      "A deal is over in a few minutes. A game to 21 usually takes about four deals; the short game to 11 usually takes two."
    ]
  ],
  "related": ["tressette-rules", "tressette-strategy"]
};

export default article;
