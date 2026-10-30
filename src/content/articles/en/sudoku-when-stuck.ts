import type { Article } from "../types";

const pad = (rows: string[]) => rows.join("").padEnd(81, ".");

const article: Article = {
  slug: "sudoku-when-stuck",
  game: "sudoku",
  title: "Stuck on a Sudoku? 6 Techniques to Get Moving",
  seoTitle: "How to Solve Sudoku When Stuck: 6 Techniques | GameLake",
  description:
    "Stuck on a medium or hard Sudoku? Re-scan for singles, pencil in candidates, then use naked pairs, hidden pairs and pointing pairs. With diagrams.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "When a Sudoku stops giving you easy numbers, **pencil in every candidate** for the empty cells, then look for patterns in the notes: a **hidden single** (a number that fits only one cell in a row, column or box), a **naked pair** (two cells that can only be the same two numbers), a **hidden pair**, or a **pointing pair** (a number confined to one line inside a box). Each one removes candidates until a single appears.",
  sections: [
    {
      heading: "First: make sure you're really stuck",
      blocks: [
        {
          type: "p",
          text: 'Most "stuck" moments are a missed easy move. Before reaching for advanced techniques, do one careful sweep:',
        },
        {
          type: "ol",
          items: [
            "**Scan every number from 1 to 9** across all nine boxes. It's easy to skip a number you already checked earlier, but new placements change everything.",
            "**Check rows, columns and boxes with two or three gaps.** List what's missing and test each gap.",
            "**Look at the number you've placed most.** If there are eight 4s on the board, the ninth is usually quick to find.",
          ],
        },
        {
          type: "p",
          text: "If you're on paper, also check for mistakes: a single wrong number earlier on can make the grid look impossible. If you're new to the basics (scanning and singles), start with [how to play Sudoku](/guides/how-to-play-sudoku/).",
        },
      ],
    },
    {
      heading: "1. Pencil in the candidates",
      blocks: [
        {
          type: "p",
          text: "Candidates (also called pencil marks or notes) are the small numbers that list what each empty cell could still be. For every empty cell, write every number that isn't already in its row, column or box. It feels slow, but on medium and hard puzzles almost every technique works by spotting patterns in these notes.",
        },
        {
          type: "ul",
          items: [
            "Write notes in the same position each time (1 top-left, 9 bottom-right) so patterns are easy to see.",
            "When you place a number, **immediately** erase it from the notes of every cell in its row, column and box. Stale notes cause most mistakes.",
            "On GameLake, turn on **Notes** to pencil candidates in.",
          ],
        },
      ],
    },
    {
      heading: "2. Hidden singles in the notes",
      blocks: [
        {
          type: "p",
          text: "With notes in place, scan each row, column and box for a number that appears in **only one cell's notes**. That number must go there, even if the cell has other candidates. Hidden singles are often invisible without notes and obvious with them.",
        },
      ],
    },
    {
      heading: "3. Naked pairs",
      blocks: [
        {
          type: "p",
          text: "If two cells in the same row, column or box both have **exactly the same two candidates**, say 2 and 7, then those two numbers must go in those two cells, one each. You don't know which is which yet, but you do know that **no other cell in that row can be 2 or 7**. Cross them out everywhere else in the row.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: pad(["1..5.8..9"]),
            window: { r: 0, c: 0, h: 1, w: 9 },
            notes: {
              "0,1": "27",
              "0,2": "27",
              "0,4": "2346",
              "0,6": "367",
              "0,7": "3467",
            },
            strike: { "0,4": "2", "0,6": "7", "0,7": "7" },
            highlight: ["0,1", "0,2"],
          },
          alt: "A row of a Sudoku with candidates. Two highlighted cells can only be 2 or 7. In the other empty cells of the row, the 2s and 7s are crossed out.",
          caption:
            "The two highlighted cells hold the 2 and the 7 between them, so 2 and 7 come out of the rest of the row (struck in orange).",
        },
        {
          type: "p",
          text: "The same logic works for three cells sharing three candidates (a **naked triple**), for example {3,4}, {4,7} and {3,7}: together they use up 3, 4 and 7.",
        },
      ],
    },
    {
      heading: "4. Hidden pairs",
      blocks: [
        {
          type: "p",
          text: "A hidden pair is the mirror image. If two numbers appear in the notes of **only the same two cells** in a row, column or box, those cells must hold those two numbers, so you can **erase every other candidate** from those two cells.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: pad(["8.2......", ".5.......", "..9......"]),
            window: { r: 0, c: 0, h: 3, w: 3 },
            notes: {
              "0,1": "1367",
              "1,0": "347",
              "1,2": "347",
              "2,0": "347",
              "2,1": "1467",
            },
            strike: { "0,1": "37", "2,1": "47" },
            highlight: ["0,1", "2,1"],
          },
          alt: "A 3×3 box with five empty cells. The numbers 1 and 6 appear only in two highlighted cells, so their other candidates (3, 7 and 4, 7) are crossed out, leaving 1 and 6 in each.",
          caption:
            "In this box, 1 and 6 can only go in the two highlighted cells, so those cells can't be anything else.",
        },
      ],
    },
    {
      heading: "5. Pointing pairs (box and line)",
      blocks: [
        {
          type: "p",
          text: "Look inside one box at where a particular number can go. If every possible cell for it lies in the **same row** (or the same column), then that number has to be in that row within this box, so it **can't appear anywhere else in that row** outside the box.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: pad(["9..3..1..", ".6..8..2.", ".57...9.."]),
            window: { r: 0, c: 0, h: 3, w: 9 },
            notes: {
              "0,1": "48",
              "0,2": "248",
              "1,0": "13",
              "1,2": "13",
              "2,0": "28",
              "0,4": "456",
              "0,5": "457",
              "0,7": "458",
              "0,8": "5678",
            },
            strike: { "0,4": "4", "0,5": "4", "0,7": "4" },
            highlight: ["0,1", "0,2"],
          },
          alt: "The top three rows of a Sudoku with candidates. In the left box, 4 is only a candidate in two cells of the top row. So 4 is crossed out from the other cells of the top row in the middle and right boxes.",
          caption:
            "In the left box, 4 can only go in the top row. So the top row's 4 is in that box, and every other 4 in the top row can be crossed out.",
        },
        {
          type: "p",
          text: "It also works the other way round (sometimes called **claiming** or box-line reduction): if a number's candidates in a **row** all fall inside one box, remove that number from the rest of the box.",
        },
      ],
    },
    {
      heading: "6. A routine for hard puzzles",
      blocks: [
        {
          type: "ol",
          items: [
            "Fill in all the easy numbers first, without notes.",
            "Pencil in candidates for every empty cell.",
            "Look for hidden and naked singles in the notes.",
            "Look for naked pairs, then hidden pairs, in every row, column and box.",
            "Look for pointing pairs and box-line claims for each number.",
            "Every time something is removed, go back to step 3: eliminations usually create new singles.",
          ],
        },
        {
          type: "p",
          text: "Very hard puzzles sometimes need more advanced patterns, such as the **X-Wing** (a number confined to the same two columns in two different rows), but master the techniques above first: they're the ones you'll use in almost every medium and hard puzzle.",
        },
        {
          type: "tip",
          text: "Take a break. Coming back after a few minutes often makes a missed single jump out, because you stop re-reading the same cells in the same order.",
        },
        {
          type: "p",
          text: "On GameLake, Medium puzzles are built to need pairs and Hard puzzles to need box-line techniques like the ones above, so you can practise each step at the right level. If you're really stuck, the **Hint** button explains the next logical step rather than just filling in a number.",
        },
      ],
    },
  ],
  faq: [
    [
      "What do you do when you get stuck on a Sudoku?",
      "Re-scan every number 1 to 9, then pencil in candidates and look for hidden singles, naked pairs, hidden pairs and pointing pairs. Each removes options until a cell has only one.",
    ],
    [
      "Should you guess in Sudoku when stuck?",
      "Avoid it. A proper Sudoku has one solution that can be found by logic. Guessing risks an error you won't notice until much later.",
    ],
    [
      "What is a naked pair in Sudoku?",
      "Two cells in the same row, column or box with the same two candidates and nothing else. Those two numbers can be removed from every other cell in that unit.",
    ],
    [
      "What is a pointing pair?",
      "When a number's only possible cells in a box all lie in one row or column, it must go there, so it can be removed from the rest of that row or column outside the box.",
    ],
    [
      "How do you solve hard Sudoku puzzles?",
      "Use full pencil marks and work through pairs, pointing pairs and box-line reductions systematically. Re-check for singles after every elimination.",
    ],
  ],
  related: [
    "how-to-play-sudoku",
    "how-to-win-minesweeper",
    "how-to-win-solitaire",
  ],
};

export default article;
