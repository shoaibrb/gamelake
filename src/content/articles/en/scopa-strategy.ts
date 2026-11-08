import type { Article } from "../types";

const article: Article = {
  "slug": "scopa-strategy",
  "game": "scopa",
  "title": "How to Win at Scopa: Strategy Tips",
  "seoTitle": "How to Win at Scopa: 6 Strategy Tips | GameLake",
  "description": "How to win at Scopa: take the 7 of coins, avoid leaving easy scope, count the sevens and coins, and choose captures that win the primiera and the cards point.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**To win at Scopa, take the 7 of coins and the sevens, collect coins, and never leave a table that one card can sweep.** Keep the total on the table above 10, lay down low non-coin cards, and prefer captures with sevens and coins over captures with more cards. Count what has been played, especially sevens and coins, to win the primiera and the coins point.",
  "sections": [
    {
      "heading": "1. Take the settebello",
      "blocks": [
        {
          "type": "p",
          "text": "The **7 of coins** is a point on its own and a 21 for the primiera. If you can take it, do. If it's your card, don't lay it down: keep it for a capture."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "7d",
                "ring": "lime",
                "tag": "settebello"
              }
            ],
            "note": "The 7 of coins is worth a point on its own"
          },
          "alt": "The 7 of coins, the settebello.",
          "caption": "The most valuable card in the deck."
        }
      ]
    },
    {
      "heading": "2. Don't leave an easy scopa",
      "blocks": [
        {
          "type": "p",
          "text": "If the cards left on the table add up to **10 or less**, a single card of that value sweeps them. Try to leave a total **above 10**, or at least a total your opponent is unlikely to hold."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "4c",
                "tag": "table"
              },
              {
                "code": "3b",
                "tag": "table"
              },
              {
                "code": "7s",
                "tag": "7 sweeps it"
              }
            ],
            "note": "Leaving 4 + 3 on the table (7 or less) lets a 7 clear it for a scopa"
          },
          "alt": "A 4 and a 3 on the table, with a 7 that would sweep them.",
          "caption": "Leaving 4 + 3 on the table lets any 7 clear it."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "briscola",
            "cards": [
              {
                "code": "4c",
                "tag": "table"
              },
              {
                "code": "9s",
                "tag": "table"
              },
              {
                "code": "10b",
                "tag": "lay a King"
              }
            ],
            "note": "Leave more than 10 on the table and no single card can sweep it"
          },
          "alt": "A 4 of cups and a 9 of swords on the table, with a King of clubs to be laid down.",
          "caption": "With more than 10 on the table, no single card can sweep it."
        }
      ]
    },
    {
      "heading": "3. Lay down cheap cards",
      "blocks": [
        {
          "type": "p",
          "text": "When you can't take, put down a **low card that isn't a coin or a 7**. A 10 or a figure is often best, because few combinations take it. Never leave a 7 or a coin lying around."
        }
      ]
    },
    {
      "heading": "4. Take for coins and sevens, not for numbers",
      "blocks": [
        {
          "type": "p",
          "text": "When you can capture in several ways, choose the set with **more coins and sevens**, even if it has fewer cards. The cards point is **one** point, but the coins, the settebello and the primiera are **three** more."
        }
      ]
    },
    {
      "heading": "5. Count what has been played",
      "blocks": [
        {
          "type": "p",
          "text": "The **4 sevens**, the **4 sixes** and the **10 coins** decide most deals. Watching which have gone tells you what the other hand holds, especially near the end, when the last capture takes the table."
        }
      ]
    },
    {
      "heading": "6. Think about the last cards",
      "blocks": [
        {
          "type": "p",
          "text": "Whoever **takes last** gets the cards still on the table, so in the last turns try to be the one who captures. Count the remaining cards, and don't go for a scopa that doesn't count: it isn't scored with the last card."
        },
        {
          "type": "p",
          "text": "Practise in [Scopa](/games/scopa/) with **Teach me**, and review the [rules](/guides/scopa-rules/) or [how to play](/guides/how-to-play-scopa/) first."
        }
      ]
    }
  ],
  "faq": [
    [
      "How do I win at Scopa?",
      "Take the 7 of coins and the sevens, collect coins, avoid leaving 10 or less on the table, and count the cards that have been played."
    ],
    [
      "What's the best card to lay down?",
      "A low card that isn't a coin or a 7: a figure or a 10 are often best, because few combinations take them."
    ],
    [
      "How do I stop the opponent from scoring a scopa?",
      "Leave more than 10 in total on the table, or leave a total whose card you know is already played."
    ],
    [
      "Is it better to take many cards or the right cards?",
      "The right cards: the settebello, the sevens and the coins give more points than a few extra cards."
    ],
    [
      "Can I count cards in Scopa?",
      "Yes, and you should: there are only a few cards that matter, the sevens, sixes and coins."
    ]
  ],
  "related": [
    "how-to-play-scopa",
    "scopa-rules"
  ]
};

export default article;
