import type { Article } from "../types";

const article: Article = {
  "slug": "tressette-rules",
  "game": "tressette",
  "title": "Tressette Rules: Card Order, Points and Following Suit",
  "seoTitle": "Tressette Rules: Card Order, Points and Winning | GameLake",
  "description": "The rules of Tressette: the 40-card Italian deck, why the Three beats the Ace, how many points each card is worth, following suit, and how to win.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**Tressette is an Italian trick-taking game for two players (or four in partners) with a 40-card deck and no trumps.** Each player holds 10 cards. The highest card of the suit led wins the trick, in the order **3, 2, Ace, King, Knight, Knave, 7, 6, 5, 4**. **Aces are worth 1 point, 3s, 2s and the faces ⅓ each, and the last trick 1 point; the first side to 21 points wins.**",
  "sections": [
    {
      "heading": "The deck and the card order",
      "blocks": [
        {
          "type": "p",
          "text": "Tressette uses the **40-card Italian deck** with four suits: **coins, cups, swords and clubs**. Each suit has an Ace, the numbers 2 to 7 and three faces: the **Knave, the Knight and the King**."
        },
        {
          "type": "p",
          "text": "Inside a suit the order of strength is unusual: the **3 is the highest card, then the 2, the Ace**, the King, the Knight, the Knave and the 7, 6, 5 and 4. There are **no trumps**, so a card of another suit never wins a trick."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "3s",
                "tag": "strongest"
              },
              {
                "code": "2s"
              },
              {
                "code": "1s"
              },
              {
                "code": "10s"
              },
              {
                "code": "9s"
              },
              {
                "code": "8s"
              },
              {
                "code": "7s"
              },
              {
                "code": "6s"
              },
              {
                "code": "5s"
              },
              {
                "code": "4s",
                "tag": "weakest"
              }
            ],
            "note": "Order inside a suit: 3, 2, Ace, King, Knight, Knave, 7, 6, 5, 4"
          },
          "alt": "The ten swords in order of strength: 3, 2, Ace, King, Knight, Knave, 7, 6, 5, 4.",
          "caption": "The Three is the strongest card in every suit; the Ace is only third."
        },
        {
          "type": "p",
          "text": "You can play it on GameLake: [Tressette](/games/tressette/)."
        }
      ]
    },
    {
      "heading": "The deal",
      "blocks": [
        {
          "type": "p",
          "text": "Each player gets **10 cards**. With **two players** the remaining 20 cards form the deck. With **four players** you play in partners (2 against 2) and the whole deck is dealt out, so there is no deck at all."
        },
        {
          "type": "p",
          "text": "The player who leads the first trick changes every deal."
        }
      ]
    },
    {
      "heading": "Playing a trick",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "The leader plays any card.",
            "The next player plays a card, then the next, until everyone has played one.",
            "The **highest card of the suit led** wins the trick. A card of another suit can never win.",
            "The winner takes the cards and leads the next trick. With two players, the winner also **draws first** from the deck and the other player draws after."
          ]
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
          "alt": "A trick: the Ace of swords is led, a King and the Three of swords follow and the Three wins; a card of another suit does not win.",
          "caption": "The Three beats the Ace and the King."
        }
      ]
    },
    {
      "heading": "Do you have to follow suit?",
      "blocks": [
        {
          "type": "p",
          "text": "It depends on whether there is still a deck. **While the deck lasts (two players), you may play any card.** **Once the deck is gone, and always with four players, you must follow suit** if you have a card of the suit led. If you don't, you may play any card."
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
          "alt": "A cup is led. With no deck left you must play a cup if you have one.",
          "caption": "Without a deck, you must follow suit."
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
                "code": "2d",
                "ring": "lime",
                "tag": "allowed"
              },
              {
                "code": "9c"
              },
              {
                "code": "8b"
              }
            ],
            "note": "While the deck lasts (two players) you may play any card"
          },
          "alt": "A cup is led but while the deck lasts you may play any card.",
          "caption": "With a deck, any card is allowed."
        }
      ]
    },
    {
      "heading": "Points",
      "blocks": [
        {
          "type": "p",
          "text": "Points are counted in **thirds of a point**. Each **Ace is worth 1 point**; each **3, 2, King, Knight and Knave is worth ⅓**; the 7, 6, 5 and 4 are worth nothing. The player who wins the **last trick** scores **1 point**."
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
          "alt": "The Ace of swords worth 1 point and the 3, 2, King, Knight and Knave worth a third of a point each.",
          "caption": "The points are in the Aces and the top cards."
        },
        {
          "type": "p",
          "text": "At the end of each deal every side **drops its fraction**: 10⅔ counts as 10, for example. In total the cards and the last trick make 11⅔ points, so a deal gives out 11 points between the sides."
        }
      ]
    },
    {
      "heading": "How to win",
      "blocks": [
        {
          "type": "p",
          "text": "Deals are played until one side reaches **21 points**. On GameLake you can also play a **short game to 11**. If both sides reach the target in the same deal with the same total, another deal is played."
        },
        {
          "type": "p",
          "text": "Variants exist: some tables also score **napoletana** (the Ace, 2 and 3 of the same suit in one hand) as extra points, and four-player tables use signals between partners (busso, striscio, volo). GameLake plays the standard rules above, without those extras."
        }
      ]
    }
  ],
  "faq": [
    [
      "What is the order of the cards in Tressette?",
      "3, 2, Ace, King, Knight, Knave, 7, 6, 5, 4. The Three is the strongest card in every suit."
    ],
    [
      "How many points is each card worth in Tressette?",
      "The Ace is worth 1 point; the 3, 2, King, Knight and Knave are worth ⅓ each; the 7, 6, 5 and 4 are worth nothing. The last trick is worth 1 point."
    ],
    [
      "Is there a trump suit in Tressette?",
      "No. Only the suit led can win the trick, so a card of another suit never takes it."
    ],
    [
      "When do you have to follow suit in Tressette?",
      "Once the deck is gone, and always when four people play. While the deck lasts in a two-player game you may play any card."
    ],
    [
      "How do you win a game of Tressette?",
      "By being the first side to reach 21 points over as many deals as it takes (11 in the short game). Each deal's fractions are dropped."
    ]
  ],
  "related": ["how-to-play-tressette", "tressette-strategy"]
};

export default article;
