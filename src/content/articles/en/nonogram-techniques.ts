import type { Article } from "../types";

/*
 * Every line diagram here was checked with the game's own line solver (solveLine in
 * src/games/nonograms/engine.ts): the lime and orange squares are exactly the squares it
 * proves from the clue and the squares already marked. Squares are counted from 1, left to right.
 */

const article: Article = {
  slug: "nonogram-techniques",
  game: "nonograms",
  title: "Nonogram Techniques: From Overlap to Edge Logic",
  seoTitle: "Nonogram Techniques: From Overlap to Edge Logic | GameLake",
  description:
    "Nonogram techniques past the basics: glue from edges and crosses, working out which block a square is, mercury, joining, splitting and contradictions.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Once the overlap runs dry, the next nonogram techniques all start from squares you've already marked. **Glue** a filled square to the wall or a cross next to it, work out **which block** each filled square belongs to, **join** two filled squares that must be the same block and **split** two that can't be, and when you're unsure, try a square and look for a **contradiction**.",
  sections: [
    {
      heading: "Before you start",
      blocks: [
        {
          type: "p",
          text: "This guide picks up where [How to Solve Nonograms](/guides/how-to-solve-nonograms/) leaves off. That one covers lines that add up exactly, the overlap, crossing out squares no block can reach, and finished lines. Here we look at lines that already have a few squares marked, which is where most of a medium or hard puzzle is solved.",
        },
        {
          type: "p",
          text: "In the diagrams, cream squares were filled before, grey crosses were crossed out before, and **lime squares and orange crosses are the new deductions**. Squares are counted from the left, starting at 1. Each picture was checked with the line solver that GameLake's own Teach me uses, so the lime and orange squares are exactly what the clue proves, no more and no less.",
        },
      ],
    },
    {
      heading: "Glue: a filled square near a wall",
      blocks: [
        {
          type: "p",
          text: "A filled square so close to the edge of the grid that the first block and a gap couldn't fit in front of it must belong to the **first block**. That block can't start any further left than the edge, so it has to stretch at least its full length from there.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: [".#++......"],
            rowClues: ["4 2"],
          },
          alt: "A row of 10 with the clue 4 2. Square 2 was filled; squares 3 and 4 are newly filled.",
          caption:
            "Square 2 is filled, so the 4 starts at square 1 or 2. Either way it covers squares 2 to 4.",
        },
        {
          type: "p",
          text: "A cross works exactly like a wall. In the next row, squares 1 and 2 sit in front of a cross: too short for the 3, and the 2 can't come first, so they're empty. The filled square 5 must then be part of the 3, which starts at square 4 or 5 and always covers square 6. And because the 3 ends by square 7 at the latest, the 2 must start at square 8 or 9, so it always covers square 9.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["**x.#+..+."],
            rowClues: ["3 2"],
          },
          alt: "A row of 10 with the clue 3 2. Square 3 is crossed and square 5 filled. Squares 1 and 2 are newly crossed, and squares 6 and 9 are newly filled.",
          caption:
            "One cross and one filled square settle four squares of this row.",
        },
      ],
    },
    {
      heading: "Which block is this square?",
      blocks: [
        {
          type: "p",
          text: "With more than one block, the key question for every filled square is **which clue number it belongs to**. Try each block in turn and throw out the ones that leave no room for the others. Once you know the owner, glue and overlap do the rest.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["...x..++#."],
            rowClues: ["1 1 4"],
          },
          alt: "A row of 10 with the clue 1 1 4. Square 4 is crossed and square 9 filled. Squares 7 and 8 are newly filled.",
          caption:
            "Square 9 can't be a 1: the 4 would have no room after it. So it's part of the 4, which must cover squares 7, 8 and 9.",
        },
        {
          type: "p",
          text: "Working from the far end like this is easy to forget. Clues are read left to right, but the **last** block is just as stuck against the right-hand wall as the first block is against the left.",
        },
      ],
    },
    {
      heading: "Mercury: the block pulls away from the wall",
      blocks: [
        {
          type: "p",
          text: "Sometimes a filled square proves that the **edge** square is empty. If a filled square sits exactly as far from the wall as the first block is long, that block can't fit in front of it, so it has to run through it, and then it can't reach back to square 1. The name comes from the way mercury pulls back from the sides of its glass.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["*..#......"],
            rowClues: ["3 2"],
          },
          alt: "A row of 10 with the clue 3 2. Square 4 is filled, and square 1 is newly crossed out.",
          caption:
            "The 3 can't fit in squares 1 to 3 with a gap before square 4, so it covers square 4. Starting at square 2, 3 or 4, it never reaches square 1.",
        },
        {
          type: "tip",
          text: "A run of filled squares pushes even harder. Two filled squares at 3 and 4 in the same row would also rule out square 1, because the 3 must cover both.",
        },
      ],
    },
    {
      heading: "Joining: two squares, one block",
      blocks: [
        {
          type: "p",
          text: "When two filled squares must belong to the **same block**, every square between them is filled too. The simplest case is a line with a single clue, but it works whenever the squares in between can't hide the end of one block and the start of the next.",
        },
        {
          type: "diagram",
          diagram: { kind: "nonogram", rows: ["**.#++#.**"], rowClues: ["5"] },
          alt: "A row of 10 with the clue 5. Squares 4 and 7 are filled. Squares 5 and 6 are newly filled, and squares 1, 2, 9 and 10 are newly crossed out.",
          caption:
            "Squares 4 and 7 are both part of the 5, so squares 5 and 6 join them. The 5 then has only one square to spare, which rules out both ends.",
        },
      ],
    },
    {
      heading: "Splitting: two squares, two blocks",
      blocks: [
        {
          type: "p",
          text: "The opposite check: if joining two filled groups would make a block **longer than any clue**, the square between them must be empty. That split usually tells you which block is which, and the rest follows.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "nonogram",
                rows: ["...##*#..."],
                rowClues: ["3 3"],
              },
              alt: "A row of 10 with the clue 3 3. Squares 4, 5 and 7 are filled. Square 6 is newly crossed out.",
              caption:
                "Filling square 6 would make a block of 4, too long for a 3. Cross it.",
            },
            {
              diagram: {
                kind: "nonogram",
                rows: ["**+##x#++*"],
                rowClues: ["3 3"],
              },
              alt: "The same row after the split. The first 3 must be squares 3 to 5 and the second 3 squares 7 to 9, so squares 3, 8 and 9 are newly filled and squares 1, 2 and 10 newly crossed.",
              caption:
                "Now the first 3 can only be squares 3 to 5, and the second 3 squares 7 to 9.",
            },
          ],
        },
      ],
    },
    {
      heading: "Simple contradictions: what if?",
      blocks: [
        {
          type: "p",
          text: "When nothing above applies, test one possibility. Suppose a square is filled (or that a filled square belongs to a particular block) and follow the line through. If that leads to something impossible, a block with no room or a filled square no block can cover, the opposite must be true.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: [".#.*#*****"],
            rowClues: ["2 1"],
          },
          alt: "A row of 10 with the clue 2 1. Squares 2 and 5 are filled. Square 4 and squares 6 to 10 are newly crossed out.",
          caption:
            "What if square 5 were part of the 2? Then nothing could cover square 2. So square 5 is the 1, and its neighbours and everything after it are empty.",
        },
        {
          type: "p",
          text: "Inside one line, this is safe and quick. Puzzle books also use contradictions across the whole grid: fill a square, follow the consequences through the rows and columns it crosses, and see if something breaks. It works, but it's slow and easy to get wrong without a pencil, and a good puzzle rarely needs it. **No GameLake nonogram ever does**: every puzzle is checked by a solver that only uses one line at a time, so there is always a single-line deduction somewhere on the board.",
        },
      ],
    },
    {
      heading: "A routine for harder puzzles",
      blocks: [
        {
          type: "ol",
          items: [
            "Fill the overlaps on the biggest clues, rows first, then columns.",
            "Every time you fill or cross a square, look at the **other** line through it. That's where the new information goes.",
            "For each line with marked squares, ask which block each filled square belongs to. Then glue it to the nearest wall or cross.",
            "Check pairs of filled squares: join them if they must be one block, split them if they can't be.",
            "Cross out finished blocks on both sides, and lines whose clues are all drawn.",
            "Still stuck? Pick the line with the fewest open squares and try a what-if.",
          ],
        },
        {
          type: "p",
          text: "Tap **Teach me** on GameLake whenever you want a nudge. Hops names the line, highlights the squares and explains the step, using the same ideas as this page: a block that always covers some squares, a block that can only go in one place, squares no block can reach, a complete block that needs a cross beside it, or, for the trickier cases, that the squares are filled (or empty) in every way the clue can fit.",
        },
      ],
    },
  ],
  faq: [
    [
      "What is the glue technique in nonograms?",
      "A filled square near the edge of the grid, or near a crossed-out square, must belong to the nearest block, which can't start beyond that edge. So the block is glued to the wall and you can fill its guaranteed squares.",
    ],
    [
      "What is mercury in nonograms?",
      "A special case where a filled square proves the edge square is empty: the first block has to run through the filled square, so it can't reach back to the wall.",
    ],
    [
      "What is joining and splitting in nonograms?",
      "Joining fills the gap between two filled squares that must be the same block. Splitting crosses the gap when joining them would make a block longer than its clue.",
    ],
    [
      "Do you ever need to guess in a nonogram?",
      "Not in a well-made puzzle. Trying a square and finding a contradiction is logic, not guessing. Every GameLake nonogram can be solved one line at a time without it.",
    ],
    [
      "What should I do when I'm stuck on a hard nonogram?",
      "Go back to the lines crossing your most recent marks, ask which block each filled square belongs to, and look for gaps to join or split.",
    ],
  ],
  related: [
    "how-to-solve-nonograms",
    "minesweeper-patterns",
    "sudoku-when-stuck",
  ],
};

export default article;
