import type { Article } from "../types";

const article: Article = {
  "slug": "how-to-play-nine-mens-morris",
  "game": "morris",
  "title": "How to Play Nine Men's Morris: Rules and Board",
  "seoTitle": "How to Play Nine Men's Morris: Rules | GameLake",
  "description": "Nine Men's Morris rules for beginners: the board, placing and moving pieces, mills, taking pieces, flying with three, and how to win.",
  "published": "2026-11-06",
  "updated": "2026-11-06",
  "answer": "In Nine Men's Morris each player has **9 pieces**. First you take turns **placing** them on the 24 points of the board, then you **slide** them along the lines to a neighbouring empty point. Three of your pieces in a row along a line make a **mill**, which lets you **take one of your opponent's pieces**. You win when your opponent is down to **two pieces** or **can't move**.",
  "sections": [
    {
      "heading": "The board",
      "blocks": [
        {
          "type": "p",
          "text": "The board is three nested squares joined by four lines through the middles of their sides: **24 points** where pieces stand. Points at the middles of the sides join up to four neighbours; corners join only two."
        },
        {
          "type": "ul",
          "items": [
            "Two players: White and Black, 9 pieces each.",
            "White moves first.",
            "[Play Nine Men's Morris online](/games/nine-mens-morris/) against Hops or a friend."
          ]
        }
      ]
    },
    {
      "heading": "Phase 1: placing",
      "blocks": [
        {
          "type": "p",
          "text": "Take turns putting one piece on any empty point until all 18 pieces are on the board. Even while placing, three in a row makes a mill."
        }
      ]
    },
    {
      "heading": "Phase 2: moving",
      "blocks": [
        {
          "type": "p",
          "text": "Now take turns sliding one of your pieces along a line to a **neighbouring empty point**. You can't jump over pieces. If you have no legal move on your turn, you lose."
        }
      ]
    },
    {
      "heading": "Mills and taking pieces",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "A **mill** is three of your pieces in a row along one line (across or down, not diagonally).",
            "When you **close** a mill, take one of your opponent's pieces off the board.",
            "You may not take a piece that is **in a mill**, unless all of their pieces are in mills.",
            "Opening a mill and closing it again on a later move counts as a new mill."
          ]
        }
      ]
    },
    {
      "heading": "Flying",
      "blocks": [
        {
          "type": "p",
          "text": "When a player is down to **three pieces**, they may **fly**: move a piece to any empty point, not just a neighbouring one. Flying makes an endgame much harder to win, so it's a common house rule to play without it (GameLake has a No flying switch)."
        }
      ]
    },
    {
      "heading": "How the game ends",
      "blocks": [
        {
          "type": "table",
          "head": [
            "Ending",
            "Result"
          ],
          "rows": [
            [
              "Opponent has 2 pieces",
              "You win"
            ],
            [
              "Opponent has no legal move",
              "You win"
            ],
            [
              "The same position three times",
              "Draw"
            ],
            [
              "50 moves without a mill",
              "Draw"
            ]
          ]
        }
      ]
    }
  ],
  "faq": [
    [
      "How many pieces does each player get?",
      "Nine each, which gives the game its name. Twelve Men's Morris uses twelve pieces on a board with diagonals."
    ],
    [
      "Can you take a piece from a mill?",
      "Only if every one of your opponent's pieces is in a mill."
    ],
    [
      "What is flying in Nine Men's Morris?",
      "With only three pieces left, a player may move a piece to any empty point. Many players switch it off."
    ],
    [
      "Who moves first?",
      "White. On GameLake you play White against Hops; online the colours swap each game."
    ]
  ],
  "related": [
    "nine-mens-morris-strategy",
    "how-to-play-checkers",
    "how-to-win-connect-4"
  ]
};

export default article;
