import type { Article } from "../types";

const article: Article = {
  slug: "how-to-play-spider-solitaire",
  game: "spider",
  title: "How to Play Spider Solitaire",
  seoTitle: "How to Play Spider Solitaire: Rules & Setup | GameLake",
  description:
    "Spider Solitaire rules and setup: two decks, ten columns, 1, 2 or 4 suits. How to deal, build, move runs and clear the table, with diagrams.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Spider Solitaire uses **two decks** (104 cards). Deal **54 cards into ten columns**, six in each of the first four and five in the other six, with only the top card face up; the other **50** form the stock. Build down in rank on any suit, but only **same-suit runs** move together. A full run from **King to Ace in one suit** leaves the table, and clearing all eight runs wins.",
  sections: [
    {
      heading: "What you need",
      blocks: [
        {
          type: "p",
          text: "Spider is played with two standard 52-card decks shuffled together, no jokers. The game comes in three versions, named after how many suits are in play:",
        },
        {
          type: "ul",
          items: [
            "**1 suit:** all 104 cards are spades (eight sets of Ace to King). The easiest version.",
            "**2 suits:** spades and hearts, four sets of each.",
            "**4 suits:** two full decks, two sets of every suit. The classic, and much harder.",
          ],
        },
        {
          type: "p",
          text: "With real cards you'll almost always play 4 suits, since the other versions need eight sets of spades. On a screen you can pick any of them: on GameLake, **Easy** is 1 suit, **Medium** 2 suits and **Hard** 4 suits.",
        },
      ],
    },
    {
      heading: "How to set up Spider Solitaire",
      blocks: [
        {
          type: "ol",
          items: [
            "Shuffle both decks together well.",
            "Deal **ten columns** from left to right, all face down, going round the row again and again until you've dealt **54 cards**. The first four columns end up with **6 cards** and the other six with **5**.",
            "Turn the **top card** of each column face up.",
            "Put the remaining **50 cards** face down as the stock. They'll be dealt in **five rounds of ten**, one card onto each column.",
            "Leave space for the finished runs. There are no foundations to build up: complete King-to-Ace runs simply leave the table.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [{ backs: 50 }],
            topLabels: [
              { from: 0, to: 3, text: "Stock: 50 cards = 5 deals of 10" },
            ],
            columns: [
              { down: 5, up: ["Q♠"] },
              { down: 5, up: ["8♠"] },
              { down: 5, up: ["6♠"] },
              { down: 5, up: ["Q♠"] },
              { down: 4, up: ["J♠"] },
              { down: 4, up: ["7♠"] },
              { down: 4, up: ["4♠"] },
              { down: 4, up: ["10♠"] },
              { down: 4, up: ["4♠"] },
              { down: 4, up: ["5♠"] },
            ],
            numbers: true,
          },
          alt: "A Spider Solitaire deal: the stock of 50 cards top left, and ten columns below. Columns 1 to 4 have five face-down cards and one face-up card; columns 5 to 10 have four face-down cards and one face-up card. The face-up cards are Q, 8, 6, Q, J, 7, 4, 10, 4 and 5 of spades.",
          caption:
            "A real 1-suit deal from GameLake: 6 cards in each of the first four columns, 5 in the rest, 54 in all.",
        },
        {
          type: "tip",
          text: "Quick check: 4 × 6 + 6 × 5 = 54 on the table, and 104 − 54 = 50 in the stock. If your stock isn't 50, a column is short.",
        },
      ],
    },
    {
      heading: "The rules",
      blocks: [
        {
          type: "h3",
          text: "Building down",
        },
        {
          type: "p",
          text: "You can put a face-up card on any card **one rank higher**, whatever its suit or colour: a 7 of hearts on an 8 of spades is fine. Nothing goes on an Ace, and a King can only go into an empty column.",
        },
        {
          type: "h3",
          text: "Moving runs: same suit only",
        },
        {
          type: "p",
          text: "This is the rule that makes Spider different. You can pick up a group of cards and move it in one go, but **only if it's a run in one suit**, like 8♠ 7♠ 6♠. A mixed run such as 9♥ 8♠ can sit in a column, but it can't be moved as a group: you'd have to move the 8♠ first.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              { down: 2, up: ["10♠", "9♥", "8♠", "7♠"] },
              { down: 3, up: ["9♠"] },
            ],
            ring: ["c0.2-"],
            warn: ["c0.1"],
            arrows: [["c0.2", "c1+"]],
            note: "8♠ 7♠ move together; 9♥ breaks the run",
          },
          alt: "Column 1 has two face-down cards under 10♠, 9♥, 8♠ and 7♠. The 8♠ and 7♠ are ringed in lime and an arrow moves them onto the 9♠ in column 2. The 9♥ is ringed in orange.",
          caption:
            "The 8♠ 7♠ are one suit, so they move as a pair onto the 9♠. The 9♥ is a different suit, so it can't come along.",
        },
        {
          type: "h3",
          text: "Turning cards and empty columns",
        },
        {
          type: "p",
          text: "When you move the last face-up card off a column, the face-down card under it turns over. When a column is completely empty, **any** card or same-suit run can go into it, not just a King as in classic Solitaire. Empty columns are the most useful thing in the game.",
        },
        {
          type: "h3",
          text: "Dealing from the stock",
        },
        {
          type: "p",
          text: "When you're out of useful moves, deal ten cards from the stock, **one face up onto every column**. You can't deal while any column is empty, so fill gaps first. (The only exception, on GameLake, is near the very end when fewer than ten cards are left on the table.) Five deals and the stock is gone.",
        },
        {
          type: "h3",
          text: "Completing a run",
        },
        {
          type: "p",
          text: "As soon as a column ends in **all thirteen cards of one suit, King down to Ace**, that run leaves the table. On GameLake it flies off by itself. Do it eight times (8 × 13 = 104 cards) and you've won.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            columns: [
              {
                down: 1,
                up: ["K♥", "Q♥", "J♥", "10♥", "9♥", "8♥", "7♥", "6♥"],
              },
              { down: 2, up: ["5♥", "4♥", "3♥", "2♥", "A♥"] },
            ],
            ring: ["c0.0-"],
            arrows: [["c1.0", "c0+"]],
            note: "K to A in one suit: the run leaves the table",
          },
          alt: "Column 1 holds a heart run from King down to 6 on one face-down card. Column 2 holds 5, 4, 3, 2 and Ace of hearts, and an arrow moves them onto the 6 of hearts.",
          caption:
            "Moving 5♥ to A♥ onto the 6♥ completes King to Ace of hearts, so all thirteen cards leave and the face-down card turns over.",
        },
      ],
    },
    {
      heading: "1, 2 or 4 suits: which should you play?",
      blocks: [
        {
          type: "table",
          head: ["Suits", "On GameLake", "What it's like"],
          rows: [
            [
              "1 suit",
              "Easy",
              "Every run is the same suit, so every run can move. The best place to learn the moves.",
            ],
            [
              "2 suits",
              "Medium and the Daily",
              "You have to keep spades and hearts apart to move long runs. The step most players find most satisfying.",
            ],
            [
              "4 suits",
              "Hard",
              "Long same-suit runs are rare, so empty columns and Undo matter a lot. Many deals are lost even with careful play.",
            ],
          ],
        },
        {
          type: "p",
          text: "Spider has been played with real cards since at least the middle of the 20th century, and became hugely popular once Microsoft shipped it for Windows (first in the Plus! 98 pack), with the same 1, 2 and 4 suit levels. If you're new, start on 1 suit: the rules are the same, there's just less to untangle.",
        },
      ],
    },
    {
      heading: "How the game ends",
      blocks: [
        {
          type: "ul",
          items: [
            "**You win** when all eight runs have left the table.",
            "**You're stuck** when the stock is empty and no move helps. With real cards that's the end; on GameLake you can Undo up to 40 moves and try another line.",
          ],
        },
        {
          type: "p",
          text: "On GameLake, tap a card to send it to the best spot (a same-suit card first), or drag it. **Teach me** has Hops highlight a good move and say why, for example that it turns over a hidden card or empties a column. You can also switch on the Classic look for a green felt table. Once you know the rules, read [Spider Solitaire strategy](/guides/spider-solitaire-strategy/) to win more games.",
        },
      ],
    },
  ],
  faq: [
    [
      "How do you set up Spider Solitaire?",
      "Shuffle two decks together and deal 54 cards into ten columns: 6 cards in each of the first four, 5 in the other six. Turn the top card of each column face up and keep the other 50 cards as the stock, to be dealt ten at a time.",
    ],
    [
      "Can you move any run in Spider Solitaire?",
      "No. You can put any card on a card one rank higher, but only runs of the same suit can be moved together. Mixed-suit runs have to be taken apart one card at a time.",
    ],
    [
      "What can go in an empty column in Spider?",
      "Any card or same-suit run. Unlike classic Solitaire, it doesn't have to be a King.",
    ],
    [
      "Why can't I deal new cards in Spider Solitaire?",
      "Every column needs at least one card before you deal. Move a card or run into the empty column first, then deal.",
    ],
    [
      "Is Spider Solitaire harder than regular Solitaire?",
      "With 1 suit it's often easier. With 2 or 4 suits it's harder, because only same-suit runs move together and you can't see what the five deals will bring.",
    ],
  ],
  related: [
    "spider-solitaire-strategy",
    "how-to-play-solitaire",
    "how-to-play-freecell",
  ],
};

export default article;
