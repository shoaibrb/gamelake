import type { Article } from "../types";

const article: Article = {
  slug: "how-to-set-up-solitaire",
  game: "solitaire",
  title: "How to Set Up Solitaire With Real Cards",
  seoTitle: "How to Set Up Solitaire With Cards (Klondike) | GameLake",
  description:
    "Deal classic Solitaire with a real deck: 7 columns, 28 cards, top cards face up, 24 in the stock. Step-by-step with a layout diagram and the rules.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Shuffle a standard 52-card deck and deal **seven columns** from left to right: 1 card in the first, 2 in the second, up to 7 in the last, **28 cards** in all. Only the top card of each column is face up. The remaining **24 cards** go face down as the stock, and you leave room above the columns for four foundation piles.",
  sections: [
    {
      heading: "What you need",
      blocks: [
        {
          type: "p",
          text: "The game usually called Solitaire is **Klondike**, the version most people know from computers. You need one standard 52-card deck with the jokers removed, and a table with room for a row of seven cards plus a row above it. That's all.",
        },
      ],
    },
    {
      heading: "How to deal Solitaire, step by step",
      blocks: [
        {
          type: "ol",
          items: [
            "**Shuffle** the deck well. After a finished game the cards are sorted by suit, so give them several good shuffles.",
            "**First pass:** deal one card **face up** to start the first column on the left. Then deal one card **face down** to each of the six spots to its right. You now have seven columns of one card each.",
            "**Second pass:** skip the first column. Deal one card **face up** onto the second column, then one **face down** onto each of columns three to seven.",
            "**Keep going:** each pass starts one column further right, with the first card face up and the rest face down. On the seventh pass you deal a single face-up card onto the seventh column.",
            "**Check:** the columns should hold 1, 2, 3, 4, 5, 6 and 7 cards, each with exactly one face-up card on top. That's 28 cards.",
            "**Stock:** put the remaining 24 cards face down above the first column. Leave a space beside it for the waste pile (the cards you turn over).",
            "**Foundations:** leave four spaces above the right-hand columns, one for each suit. They start empty.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "solitaire", layout: "setup" },
          alt: "Solitaire layout. Top row: the stock of 24 face-down cards, an empty waste pile, and four empty foundation spaces. Below: seven columns holding 1 to 7 cards from left to right, each with only its top card face up.",
          caption:
            "A fresh deal: seven columns of 1 to 7 cards (only the top card face up), the 24-card stock top left, and four empty foundations top right.",
        },
        {
          type: "tip",
          text: "Dealing one card per column per pass is the traditional method. If you'd rather deal each column in one go, that's fine with a well-shuffled deck: deal the cards face down and turn the top one over at the end.",
        },
      ],
    },
    {
      heading: "The names of each part",
      blocks: [
        {
          type: "table",
          head: ["Part", "Where", "What it's for"],
          rows: [
            [
              "Tableau",
              "The seven columns",
              "Where most of the play happens. You build down in alternating colours here.",
            ],
            [
              "Stock",
              "Face-down pile, top left",
              "The 24 undealt cards. You turn them over when you run out of moves.",
            ],
            [
              "Waste",
              "Next to the stock",
              "Cards turned from the stock. Its top card is available to play.",
            ],
            [
              "Foundations",
              "Four spaces, top right",
              "One per suit, built up from Ace to King. Fill all four to win.",
            ],
          ],
        },
        {
          type: "p",
          text: "So when people ask **how many rows are in Solitaire**, the answer is **seven columns** in the tableau (some people call them rows or piles), plus the stock, waste and four foundations above.",
        },
      ],
    },
    {
      heading: "How to play once it's set up",
      blocks: [
        {
          type: "ul",
          items: [
            "**Goal:** move all 52 cards onto the four foundations, each suit from Ace up to King.",
            "**Building in the tableau:** place a card on a face-up card one rank higher and of the **opposite colour**. A red 9 goes on a black 10; a black 6 goes on a red 7.",
            "**Moving runs:** you can move a whole run of face-up cards together, as long as its bottom card fits where you put it.",
            "**Turning cards:** when you move the last face-up card off a column, turn the face-down card beneath it face up.",
            "**Empty columns:** only a King, or a run that starts with a King, can go into an empty column.",
            "**The stock:** turn cards from the stock onto the waste. The top waste card can go to the tableau or a foundation. When the stock runs out, turn the waste pile over to make a new stock.",
          ],
        },
        {
          type: "h3",
          text: "Draw 1 or draw 3?",
        },
        {
          type: "p",
          text: "In **draw 1**, you turn one card from the stock at a time, and every card comes up on each pass. In **draw 3**, you turn three at a time and can only play the top one, so some cards stay buried until the order shifts. Draw 1 is easier and the better choice while you're learning. Some house rules, and scoring systems like Vegas, also limit how many times you can go through the stock.",
        },
      ],
    },
    {
      heading: "Common setup mistakes",
      blocks: [
        {
          type: "ul",
          items: [
            "**Too many cards face up.** Only the top card of each column starts face up.",
            "**Wrong count.** If the stock isn't 24 cards, a column has the wrong number. Recount: 1 to 7.",
            "**Columns built the wrong way.** The column with one card is on the left and the one with seven is on the right (mirroring it doesn't change the game, but it's the standard layout everyone describes).",
            "**Leaving the jokers in.** Classic Solitaire uses 52 cards.",
          ],
        },
        {
          type: "p",
          text: "Want to skip the shuffling? GameLake deals for you, with draw 1 on Easy and the Daily, draw 3 on Medium and Hard, and every deal checked by a solver so it can be won. When you're ready for strategy, read [how to win Solitaire](/guides/how-to-win-solitaire/).",
        },
      ],
    },
  ],
  faq: [
    [
      "How many cards do you deal in Solitaire?",
      "28 cards into seven columns (1, 2, 3, 4, 5, 6 and 7 cards), with the top card of each column face up. The other 24 cards form the stock.",
    ],
    [
      "How many rows are in Solitaire?",
      "Seven columns in the tableau, sometimes called rows or piles. Above them sit the stock, the waste pile and four foundation spaces.",
    ],
    [
      "Which cards are face up in Solitaire?",
      "Only the top card of each of the seven columns at the start. You turn the next card over whenever a column's face-up cards are moved away.",
    ],
    [
      "How many cards are in the stock pile?",
      "24. A 52-card deck minus the 28 dealt into the tableau.",
    ],
    [
      "Can you play Solitaire with two decks?",
      "Classic Klondike uses one deck. [Spider Solitaire](/games/spider-solitaire/) is the popular two-deck game, with ten columns.",
    ],
  ],
  related: [
    "how-to-play-solitaire",
    "how-to-win-solitaire",
    "how-to-play-sudoku",
    "how-to-win-minesweeper",
  ],
};

export default article;
