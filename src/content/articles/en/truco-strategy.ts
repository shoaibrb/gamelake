import type { Article } from "../types";

const article: Article = {
  "slug": "truco-strategy",
  "game": "truco",
  "title": "Truco Strategy: Envido, Truco and When to Bluff",
  "seoTitle": "Truco Strategy: Envido, Truco and Bluffing | GameLake",
  "description": "Truco strategy: when to call and accept Envido by your count, when to call Truco, which card to lead first, and how to bluff without going broke.",
  "published": "2026-11-06",
  "updated": "2026-11-06",
  "answer": "Good Truco strategy starts with the numbers: **call Envido with 27 or more and accept with 28 or more** (with less, a No quiero costs only 1). **Call Truco when you hold two of the top cards** (the aces of swords or clubs, the 7s of swords or coins, or 3s). Lead the first trick with a **middle card**, save your best for the second, and bluff now and then so your calls stay believable.",
  "sections": [
    {
      "heading": "Envido by the numbers",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Your envido",
            "Call it?",
            "Accept it?"
          ],
          "rows": [
            [
              "31–33",
              "Yes, consider Real envido",
              "Always"
            ],
            [
              "28–30",
              "Yes",
              "Yes"
            ],
            [
              "26–27",
              "Sometimes, as the mano",
              "Risky"
            ],
            [
              "25 or less",
              "Only as a bluff",
              "No quiero"
            ]
          ],
          "caption": "The mano wins ties, so the mano can play a point lower."
        },
        {
          "type": "tip",
          "text": "Count your envido the moment the cards land. You can only call it before you play your first card."
        }
      ]
    },
    {
      "heading": "When to call Truco",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**Two top cards** (ace of swords, ace of clubs, 7 of swords, 7 of coins, or 3s): call Truco early.",
            "**One top card and a trick won**: call after the first trick.",
            "**Nothing above a 2**: don't call; refuse their Truco unless you've already won a trick."
          ]
        }
      ]
    },
    {
      "heading": "Which card to lead",
      "blocks": [
        {
          "type": "p",
          "text": "Lead the first trick with a **middle card** (a 2 or a 3 if you have a better card). If it wins, you're one trick from the hand; if it loses, you still hold your best card for the second trick. Throwing your ace of swords first wins one trick but leaves you weak for the next two."
        }
      ]
    },
    {
      "heading": "Bluffing",
      "blocks": [
        {
          "type": "p",
          "text": "Truco is a bluffing game. If you only ever call with strong cards, a good player simply refuses. Call a Truco with a weak hand **once in a while**, especially after winning the first trick, when it looks natural. Refusing costs your opponent just 1 point, so bluffs are cheap when the hand is worth little."
        },
        {
          "type": "p",
          "text": "Practise against Hops on Hard in [Truco](/games/truco/): he bluffs a little too. Press **Teach me** for a suggested card or call and the reason."
        }
      ]
    }
  ],
  "faq": [
    [
      "What envido is good enough to accept?",
      "28 or more is a safe Quiero; with 25 or less, No quiero costs only a point."
    ],
    [
      "When should I call Truco?",
      "With two top cards, or after winning the first trick with a strong card still in hand."
    ],
    [
      "Should I play my best card first?",
      "Usually not. Lead a middle card and keep your best for the second trick."
    ],
    [
      "Does bluffing work in Truco?",
      "Yes, if you do it rarely. A call that might be a bluff makes your real calls get accepted more often."
    ]
  ],
  "related": [
    "how-to-play-truco",
    "pinochle-bidding-strategy",
    "hearts-strategy"
  ]
};

export default article;
