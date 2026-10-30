import type { Article } from "../types";

/** A real puzzle with one solution, used for the examples. */
export const PUZZLE =
  "54.263...7.1...4....2.......9..2..6.31.4.8.92.5..7..1.......8....4...2.3...794.51";

const cells = (pred: (r: number, c: number) => boolean) => {
  const out: string[] = [];
  for (let r = 0; r < 9; r++)
    for (let c = 0; c < 9; c++) if (pred(r, c)) out.push(`${r},${c}`);
  return out;
};
const empty = (r: number, c: number) => PUZZLE[r * 9 + c] === ".";

const article: Article = {
  slug: "how-to-play-sudoku",
  game: "sudoku",
  title: "How to Play Sudoku: A Beginner's Guide",
  seoTitle: "How to Play Sudoku for Beginners (Step by Step) | GameLake",
  description:
    "Sudoku rules in one sentence, then the two techniques that solve easy puzzles: scanning and singles. With worked examples and tips to get better.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Sudoku is a 9×9 grid split into nine 3×3 boxes. Fill the empty squares so that **every row, every column and every 3×3 box contains the numbers 1 to 9 exactly once**. There's no maths involved and no guessing needed: each number can be worked out from the ones already there, starting with the rows, columns and boxes that are most nearly full.",
  sections: [
    {
      heading: "The rules of Sudoku",
      blocks: [
        {
          type: "p",
          text: "That one rule is all there is. A few words you'll see in every guide:",
        },
        {
          type: "table",
          head: ["Word", "Meaning"],
          rows: [
            ["Cell", "One square of the grid. There are 81."],
            ["Row / column", "A horizontal line / vertical line of 9 cells."],
            ["Box", "One of the nine 3×3 blocks, marked with thicker lines."],
            [
              "Givens",
              "The numbers printed at the start. You can't change them.",
            ],
            [
              "Candidates (notes)",
              "Small pencil marks for the numbers a cell could still be.",
            ],
          ],
        },
        {
          type: "p",
          text: "A proper Sudoku has **exactly one solution**, which is why you never need to guess. The numbers are just symbols: you could play with nine letters or colours and nothing would change.",
        },
        {
          type: "diagram",
          diagram: { kind: "sudoku", grid: PUZZLE },
          alt: "A 9×9 Sudoku puzzle with 30 givens. Thicker lines divide it into nine 3×3 boxes.",
          caption:
            "The example puzzle used in this guide. Every row, column and box must end up with 1 to 9 once each.",
        },
      ],
    },
    {
      heading: "Technique 1: scan a box for one number",
      blocks: [
        {
          type: "p",
          text: "This is the technique that solves most easy puzzles, often called **scanning** or **cross-hatching**. Pick a number and a box that doesn't have it yet. Then look along the rows and columns that pass through the box: wherever that number already appears, it rules out the whole line. If only one empty cell in the box is left, that's where the number goes.",
        },
        {
          type: "p",
          text: "Take the top-middle box and the number 7. There's a 7 in row 2 (on the far left), so the 7 can't go in that row of the box. There's a 7 in the middle column further down, and another at the bottom of the box's left column. That rules out every empty cell except one.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            shade: cells((r, c) => r < 3 && c >= 3 && c < 6 && empty(r, c)),
            lines: [
              ["1,0", "1,5"],
              ["5,4", "2,4"],
              ["8,3", "2,3"],
            ],
            highlight: ["2,5"],
            answer: { "2,5": "7" },
          },
          alt: "The top-middle box is shaded. Lines from the 7s in row 2, column 5 and column 4 rule out every empty cell of that box except the bottom-right one, where a green 7 is placed.",
          caption:
            "Scanning for 7 in the top-middle box: three existing 7s (dashed lines) leave one cell, so the 7 goes there.",
        },
        {
          type: "tip",
          text: "Work through the numbers in order, 1 to 9, scanning each box. Then do it again: every number you place can unlock another one.",
        },
      ],
    },
    {
      heading: "Technique 2: the last number left in a cell",
      blocks: [
        {
          type: "p",
          text: "Sometimes it's easier to start from a cell instead of a number. Look at everything in its row, its column and its box. If eight different numbers are already there, the ninth is the only one that fits. This is called a **naked single**.",
        },
        {
          type: "p",
          text: "The centre cell of the puzzle is a good example. Its row has 1, 2, 3, 4, 8 and 9. Its column adds 6 and 7. Only 5 is missing, so the centre is 5.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            shade: cells(
              (r, c) =>
                r === 4 || c === 4 || (r >= 3 && r < 6 && c >= 3 && c < 6),
            ),
            highlight: ["4,4"],
            answer: { "4,4": "5" },
          },
          alt: "The centre cell's row, column and box are shaded. Between them they contain every number except 5, so a green 5 goes in the centre.",
          caption:
            "The centre cell sees 1, 2, 3, 4, 6, 7, 8 and 9 in its row, column and box. Only 5 can go there.",
        },
      ],
    },
    {
      heading: "Technique 3: what a row is missing",
      blocks: [
        {
          type: "p",
          text: "When a row, column or box has only a few gaps, list what's missing and check each gap. In the top row of the example, the missing numbers are 1, 7, 8 and 9. Pencil in what each empty cell could be and you'll find that **1 fits in only one of them**, so it goes there even though that cell has other options too. This is a **hidden single**.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "sudoku",
            grid: PUZZLE,
            window: { r: 0, c: 0, h: 1, w: 9 },
            notes: { "0,2": "89", "0,6": "179", "0,7": "78", "0,8": "789" },
            highlight: ["0,6"],
          },
          alt: "The top row of the puzzle with candidates pencilled in: 8 or 9 in the third cell, 1, 7 or 9 in the seventh, 7 or 8 in the eighth, and 7, 8 or 9 in the last. Only the seventh cell can hold a 1.",
          caption:
            "The top row needs 1, 7, 8 and 9. Only the highlighted cell can take the 1.",
        },
      ],
    },
    {
      heading: "A step-by-step method for beginners",
      blocks: [
        {
          type: "ol",
          items: [
            "**Start where it's busiest.** Find the row, column or box with the most givens. Fewer gaps means fewer options.",
            "**Scan numbers 1 to 9** across all nine boxes (technique 1). Place every number you're sure of.",
            "**Check nearly full lines.** For any row, column or box with two or three gaps, list what's missing (technique 3).",
            "**Check single cells** in crowded areas (technique 2).",
            "**Repeat.** Each number you place gives new information, so go round again.",
            "**When nothing is left,** pencil in candidates and look for pairs. That's where [what to do when you're stuck](/guides/sudoku-when-stuck/) picks up.",
          ],
        },
      ],
    },
    {
      heading: "How to get better at Sudoku",
      blocks: [
        {
          type: "ul",
          items: [
            "**Never guess.** If you can't prove a number, leave the cell empty. A guess that turns out wrong can ruin the rest of the grid without you noticing.",
            "**Use notes on harder puzzles,** but only once the easy numbers are in. Pencilling every cell too early is slow and hides the obvious moves.",
            "**Keep notes tidy.** Each time you place a number, remove it from the notes in its row, column and box.",
            "**Play a little every day.** A daily puzzle is a good habit: GameLake's Daily Sudoku is the same for everyone, with a streak that builds each day you solve it.",
            "**Move up a level when Easy feels quick.** On GameLake, Easy can be solved with singles, Medium needs pairs, and Hard needs box-line techniques, so each level teaches the next idea.",
            "**Use hints to learn, not to finish.** GameLake's hints explain the next logical step instead of just filling in a number.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "What are the basic rules of Sudoku?",
      "Fill the 9×9 grid so every row, every column and every 3×3 box contains the numbers 1 to 9 exactly once.",
    ],
    [
      "Do you need to be good at maths for Sudoku?",
      "No. Sudoku uses numbers only as symbols. There is no adding up; it's pure logic.",
    ],
    [
      "Where should a beginner start in Sudoku?",
      "In the most crowded row, column or box. Scan each number 1 to 9 across the boxes and place any that can only go in one cell.",
    ],
    [
      "How many numbers do you need for a Sudoku to have one solution?",
      "At least 17 givens. A computer search completed in 2012 proved that no standard Sudoku with 16 or fewer givens has a unique solution. Most puzzles you'll meet have quite a few more.",
    ],
    [
      "Is it OK to guess in Sudoku?",
      "Try not to. A well-made Sudoku can always be solved by logic, and a wrong guess can spoil the grid. On GameLake a wrong number also costs one of your three lives.",
    ],
  ],
  related: [
    "sudoku-when-stuck",
    "how-to-win-minesweeper",
    "minesweeper-rules-and-history",
  ],
};

export default article;
