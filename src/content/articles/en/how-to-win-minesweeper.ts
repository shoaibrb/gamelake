import type { Article } from "../types";

const article: Article = {
  slug: "how-to-win-minesweeper",
  game: "minesweeper",
  title: "How to Win Minesweeper: Patterns, Flags and Chording",
  seoTitle: "How to Win Minesweeper: Patterns and Tips | GameLake",
  description:
    "Read the numbers, learn the 1-1, 1-2, 1-2-1 and 1-2-2-1 patterns, flag and chord to go faster, and know when a guess is really forced.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Minesweeper is mostly logic. Each number tells you how many mines touch that square, so compare neighbouring numbers to find squares that **must** be mines or **must** be safe. Learn the common patterns (1-1, 1-2, 1-2-1, 1-2-2-1), flag mines you're sure of, and **chord** (click a satisfied number) to open safe squares quickly.",
  sections: [
    {
      heading: "Reading the numbers",
      blocks: [
        {
          type: "p",
          text: "A number counts the mines in the **eight squares around it**, including diagonals. Every deduction in Minesweeper comes from two simple questions about a number:",
        },
        {
          type: "ul",
          items: [
            "**Does it have exactly as many closed neighbours as its value?** Then every one of them is a mine. A 1 with only one closed square next to it has found its mine.",
            "**Does it already have as many flags as its value?** Then every other closed neighbour is safe.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["M1.", "11.", "..."],
            focus: ["0,1"],
          },
          alt: "A 3 by 3 corner of the board. The top-left square is closed; every other square is open. The 1 next to it has only that one closed neighbour, so it's a mine.",
          caption:
            "The ringed 1 touches only one closed square, so that square is a mine.",
        },
        {
          type: "p",
          text: "Patterns are just shortcuts for these two questions applied to two or three numbers in a row. In the diagrams, orange spiky markers are squares proven to be mines and green ticks are squares proven safe.",
        },
      ],
    },
    {
      heading: "Pattern 1-1: start from the wall",
      blocks: [
        {
          type: "p",
          text: "When a row of numbers runs along a line of closed squares and the first number sits against the **edge of the board**, look at the first two numbers. If both are 1s, the first 1's mine is in one of its two squares, and both of those also touch the second 1. That uses up the second 1, so the **third square along is safe**.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mines",
                rows: ["####", "1111", "...."],
                focus: ["1,0", "1,1"],
              },
              alt: "A row of four closed squares above four 1s, with open water below, between the left and right edges of the board.",
              caption: "A row of 1s between two walls.",
            },
            {
              diagram: {
                kind: "mines",
                rows: ["MSSM", "1111", "...."],
                focus: ["1,0", "1,1"],
              },
              alt: "The same row solved: from the left wall, the third closed square is safe; from the right wall, the second is safe; so the mines are in the two end squares.",
              caption:
                "1-1 from each wall: the middle two are safe, so the ends are mines.",
            },
          ],
        },
      ],
    },
    {
      heading: "Pattern 1-2: the 2's far square is a mine",
      blocks: [
        {
          type: "p",
          text: "When a 1 and a 2 sit side by side along a line of closed squares, the 2 touches one square that the 1 doesn't (on the far side). The 1 allows at most one mine in the squares they share, so the 2 needs its other mine in that **far square**.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["###M#", "11211", "....."],
            focus: ["1,1", "1,2"],
          },
          alt: "Closed squares above the numbers 1, 1, 2, 1, 1. The ringed pair is the second 1 and the 2. The closed square above-right of the 2, which the 1 doesn't touch, is marked as a mine.",
          caption:
            "Read the ringed 1-2: the 1 shares two squares with the 2, so the 2's third square is a mine.",
        },
      ],
    },
    {
      heading: "Pattern 1-2-1: mines under the 1s",
      blocks: [
        {
          type: "p",
          text: "This is the most famous pattern. Along a straight line of closed squares, a 1-2-1 always means: **mines next to the 1s, safe next to the 2.** You can check it with the 1-2 rule from both sides: each 1-2 pair forces a mine on the far side of the 2.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mines",
                rows: ["#####", "11211", "....."],
                focus: ["1,1", "1,2", "1,3"],
              },
              alt: "Five closed squares above the numbers 1, 1, 2, 1, 1. The middle 1-2-1 is ringed.",
              caption: "A 1-2-1 along a wall of closed squares.",
            },
            {
              diagram: {
                kind: "mines",
                rows: ["SMSMS", "11211", "....."],
                focus: ["1,1", "1,2", "1,3"],
              },
              alt: "Solved: the squares above each 1 of the 1-2-1 are mines, the square above the 2 is safe, and the outer squares are safe too.",
              caption:
                "Solved: mines above the 1s, the square above the 2 is safe.",
            },
          ],
        },
      ],
    },
    {
      heading: "Pattern 1-2-2-1: mines under the 2s",
      blocks: [
        {
          type: "p",
          text: "Stretch it by one and the answer flips: along a straight line, **1-2-2-1 puts the two mines next to the 2s**, and the squares next to the 1s are safe. Again it's two 1-2 readings, one from each end.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mines",
                rows: ["########", "11122111", "........"],
                focus: ["1,2", "1,3", "1,4", "1,5"],
              },
              alt: "A row of eight closed squares above the numbers 1, 1, 1, 2, 2, 1, 1, 1, with the middle 1-2-2-1 ringed.",
              caption: "A 1-2-2-1 in the middle of a longer row.",
            },
            {
              diagram: {
                kind: "mines",
                rows: ["##SMMS##", "11122111", "........"],
                focus: ["1,2", "1,3", "1,4", "1,5"],
              },
              alt: "Solved: the two squares above the 2s are mines, and the squares above the 1s on either side of them are safe.",
              caption: "Solved: mines above the 2s, safe above the 1s.",
            },
          ],
        },
      ],
    },
    {
      heading: "Flagging and chording",
      blocks: [
        {
          type: "p",
          text: "**Flagging** marks a square you're sure is a mine. On a computer that's usually a right-click; on GameLake you can also long-press a square or switch the mode button to Flag. Flags are optional (you win by opening every safe square, not by flagging every mine), but they make the next step possible.",
        },
        {
          type: "p",
          text: "**Chording** opens all the remaining neighbours of a number in one go. When a number already has as many flags around it as its value, click it (or tap it on GameLake) and every other closed square around it opens. It's how fast players clear boards, but it trusts your flags completely: one wrong flag and the chord opens a mine.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["FSF", "S2S", "SSS"],
            focus: ["1,1"],
          },
          alt: "A 2 surrounded by eight closed squares, two of them flagged. Because the 2 already has two flags, the other six squares are safe and are marked with ticks.",
          caption:
            "The 2 has its two flags, so tapping it opens the six other squares at once.",
        },
      ],
    },
    {
      heading: "Is Minesweeper luck? When a guess is really needed",
      blocks: [
        {
          type: "p",
          text: "In classic Minesweeper, mostly not, but sometimes. The board is generated at random, and occasionally the numbers can't tell you where a mine is. The classic case is two closed squares that share all the same numbers, with one mine between them: a true 50/50. No amount of logic separates them.",
        },
        {
          type: "p",
          text: "Before you accept a guess, make sure it really is one:",
        },
        {
          type: "ol",
          items: [
            "Check every number on the border, not just the one you're staring at. A deduction somewhere else often reaches round.",
            "Use the **mine counter**. Near the end, the number of mines left can settle a region that the numbers alone can't.",
            "If you must guess, guess early rather than late, and pick the square that would open the most information if it's safe.",
          ],
        },
        {
          type: "p",
          text: "On GameLake you never have to guess. Every board is generated so it can be solved by logic from your first tap, so if you're stuck, there's always a deduction to find. Tap **Teach me** and Hops the turtle lights up the numbers to read and the squares they decide, and explains why in plain words. You also get a lucky clover that saves you once per game.",
        },
      ],
    },
    {
      heading: "A routine for every board",
      blocks: [
        {
          type: "ol",
          items: [
            "Open in the middle of the board; on GameLake the first tap is always safe and usually opens a patch.",
            "Work around the edges of open water, looking for 1s with a single closed neighbour.",
            "Flag what you're sure of, then chord numbers that are complete.",
            "Scan straight borders for 1-1, 1-2, 1-2-1 and 1-2-2-1. Our [Minesweeper patterns](/guides/minesweeper-patterns/) sheet shows more, including patterns hidden behind flags.",
            "Still stuck? Compare two neighbouring numbers and ask which squares only one of them touches. That's what every pattern is underneath.",
          ],
        },
        {
          type: "p",
          text: "Want the full rules and the story of where the game came from? Read [Minesweeper rules and history](/guides/minesweeper-rules-and-history/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Is Minesweeper based on luck?",
      "Mostly logic. Classic random boards sometimes force a 50/50 guess, but most of the game is deduction. GameLake boards never require a guess.",
    ],
    [
      "How do you flag in Minesweeper?",
      "Right-click a square on a computer. On GameLake you can also long-press a square, or switch the mode button to Flag and tap.",
    ],
    [
      "What does 1-2-1 mean in Minesweeper?",
      "Along a straight line of closed squares, the mines are next to the two 1s and the square next to the 2 is safe.",
    ],
    [
      "What is chording in Minesweeper?",
      "Clicking a number that already has the right number of flags around it, which opens all its other neighbours at once.",
    ],
    [
      "Do you need to flag every mine to win?",
      "No. You win by opening every square that isn't a mine. Flags just help you keep track and let you chord.",
    ],
  ],
  related: [
    "minesweeper-patterns",
    "minesweeper-rules-and-history",
    "sudoku-when-stuck",
  ],
};

export default article;
