import type { Article } from "../types";

const heartRows = ["1 1", "5", "5", "3", "1"];
const heartCols = ["2", "4", "4", "4", "2"];

const article: Article = {
  slug: "how-to-solve-nonograms",
  game: "nonograms",
  title: "How to Solve Nonograms: A Beginner's Guide",
  seoTitle: "How to Solve Nonograms: A Beginner's Guide | GameLake",
  description:
    "Learn to solve nonograms step by step: how clues work, the overlap trick, full lines, unreachable squares, edge forcing and finished lines, with diagrams.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "To solve a nonogram, work one row or column at a time and only mark squares you can prove. Start with lines whose clues add up to the whole line, then use the **overlap**: slide each block as far left and as far right as it goes, and fill the squares it covers both times. Cross out squares no block can reach, then switch between rows and columns until the picture appears.",
  sections: [
    {
      heading: "How nonogram clues work",
      blocks: [
        {
          type: "p",
          text: 'A nonogram is a grid with numbers beside each row and above each column. Each number is a **block** of filled squares in that line, in order. "3 1" means a block of 3, then at least one empty square, then a block of 1. A 0 means the whole line is empty. Fill every line so it matches its clue and a pixel picture appears.',
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: [".#.#.", "#####", "#####", ".###.", "..#.."],
            rowClues: heartRows,
            colClues: heartCols,
          },
          alt: "A solved 5 by 5 nonogram showing a heart. Row clues from top: 1 1, 5, 5, 3, 1. Column clues from left: 2, 4, 4, 4, 2.",
          caption:
            "A solved 5×5 nonogram: the clues describe a heart. We'll solve it step by step at the end.",
        },
        {
          type: "p",
          text: 'The puzzles were invented in Japan in the late 1980s, by Non Ishida and, independently, by puzzle maker Tetsuya Nishio. The name nonogram comes from "Non" plus "diagram", and you\'ll also see them called griddlers, hanjie, paint by numbers or picross.',
        },
      ],
    },
    {
      heading: "Technique 1: Lines that add up exactly",
      blocks: [
        {
          type: "p",
          text: "Add up the clue numbers, plus one gap between each pair of blocks. If the total equals the length of the line, there's only one way to fit it, and you can fill the whole line at once. A clue that equals the line length (like a 5 in a row of 5) is the simplest case.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["++++*+++++"],
            rowClues: ["4 5"],
          },
          alt: "A row of 10 squares with the clue 4 5: the first four squares are filled, the fifth is crossed out and the last five are filled.",
          caption:
            "4 + 1 gap + 5 = 10, so this row of 10 is known straight away.",
        },
      ],
    },
    {
      heading: "Technique 2: The overlap (simple boxes)",
      blocks: [
        {
          type: "p",
          text: "This is the most useful trick in nonograms. Push a block as far as it can go to one end, then as far as it can go to the other. Any square covered **both times** must be filled, wherever the block really is.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["aaaaaaa...", "...aaaaaaa", "...++++..."],
            rowClues: ["left", "right", "7"],
          },
          alt: "Three rows of 10 squares. The first shows a block of 7 pushed to the left, the second the same block pushed to the right, and the third shows the middle 4 squares, covered both times, filled in.",
          caption:
            "A 7 in a row of 10: pushed left or right, it always covers the middle 4 squares.",
        },
        {
          type: "p",
          text: "A quick way to count it: the overlap is the clue minus the empty space left over. Here 10 − 7 = 3 spare squares, so 7 − 3 = 4 squares are certain. Any block bigger than half its line gives you something on an empty line.",
        },
        {
          type: "p",
          text: "It works with several blocks too. Pack them all to the left with one gap between each, then all to the right, and compare each block with itself:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["aaa.aaaa..", "..aaa.aaaa", "..+...++.."],
            rowClues: ["left", "right", "3 4"],
          },
          alt: "Three rows of 10 squares. Blocks of 3 and 4 packed to the left, then to the right. In the result, square 3 (covered by the 3 both times) and squares 7 and 8 (covered by the 4 both times) are filled.",
          caption:
            "Clue 3 4 in a row of 10: the 3 always covers square 3, and the 4 always covers squares 7 and 8.",
        },
        {
          type: "tip",
          text: "Only compare a block with **itself**. Where the 3 pushed right overlaps the 4 pushed left, nothing is proven, because those are different blocks.",
        },
      ],
    },
    {
      heading: "Technique 3: Cross out squares no block can reach",
      blocks: [
        {
          type: "p",
          text: "Once a line has some filled squares, the blocks can't slide as freely. Work out how far each block can still reach; any square outside every block's reach must be empty, so cross it out (this is sometimes called **simple spaces**).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["*...#...**"],
            rowClues: ["4"],
          },
          alt: "A row of 10 with the clue 4. Square 5 is already filled. Square 1 and squares 9 and 10 are crossed out; the four squares on either side of square 5 are still open.",
          caption:
            "The single 4 must include the filled square, so it reaches at most 3 squares either side of it. Squares 1, 9 and 10 are out.",
        },
      ],
    },
    {
      heading: "Technique 4: Forcing from the edge",
      blocks: [
        {
          type: "p",
          text: "A filled square on the edge of the grid (or right next to a crossed-out square) can only be the **start of the first block**. So the whole block is fixed, and the square after it must be empty.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["#++*......"],
            rowClues: ["3 2"],
          },
          alt: "A row of 10 with the clue 3 2. The first square is filled, so squares 2 and 3 are filled to complete the 3, and square 4 is crossed out.",
          caption:
            "The first square is filled, so the 3 must start there: fill two more and cross the next square.",
        },
        {
          type: "p",
          text: "A filled square near the edge works in a similar way. In a row whose first clue is 3, a filled second square means the 3 must also cover the third square, because the block can't start any further left than the edge.",
        },
      ],
    },
    {
      heading: "Technique 5: Finished blocks and finished lines",
      blocks: [
        {
          type: "ul",
          items: [
            "**A complete block gets a cross on each side.** If a block is already as long as its clue, the squares just before and after it must be empty.",
            "**A finished line gets crossed out.** When all of a line's blocks are drawn, every other square in it is empty. On GameLake, switch on **Auto ✕** and the game crosses them for you.",
            "**A 0 clears the whole line.** Cross out every square.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "nonogram",
            rows: ["**#**##***"],
            rowClues: ["1 2"],
          },
          alt: "A row of 10 with the clue 1 2. The 1 and the 2 are already filled, so every other square is crossed out.",
          caption:
            "The 1 and the 2 are both drawn, so the rest of the row is empty.",
        },
        {
          type: "p",
          text: "Crosses matter as much as fills. Every cross shortens the space a block can slide in, which feeds straight back into the overlap and reach techniques for the lines that cross it.",
        },
      ],
    },
    {
      heading: "Putting it together: solve a 5×5 heart",
      blocks: [
        {
          type: "p",
          text: "Here is the heart from the top, solved with nothing but the techniques above, switching between rows and columns:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "nonogram",
                rows: [".....", "+++++", "+++++", "..+..", "....."],
                rowClues: heartRows,
                colClues: heartCols,
                focusRows: [1, 2, 3],
              },
              alt: "Step 1: rows 2 and 3 are completely filled, and the middle square of row 4 is filled.",
              caption:
                "1. Rows: the two 5s fill their rows, and the overlap of the 3 gives the middle square of row 4.",
            },
            {
              diagram: {
                kind: "nonogram",
                rows: ["*...*", "#####", "#####", "*+#+*", "*...*"],
                rowClues: heartRows,
                colClues: heartCols,
                focusCols: [0, 1, 3, 4],
              },
              alt: "Step 2: the outer columns are complete, so their other squares are crossed out. The 4s in columns 2 and 4 fill row 4.",
              caption:
                "2. Columns: the outer 2s are finished, so cross the rest. The 4s in columns 2 and 4 must cover row 4.",
            },
            {
              diagram: {
                kind: "nonogram",
                rows: ["x+*+x", "#####", "#####", "x###x", "x...x"],
                rowClues: heartRows,
                colClues: heartCols,
                focusRows: [0],
              },
              alt: "Step 3: in the top row, with both ends crossed out, the 1 1 must go in squares 2 and 4 with a gap in the middle.",
              caption:
                "3. Rows: only three squares are left in the top row for 1 1, so it must be filled, gap, filled.",
            },
            {
              diagram: {
                kind: "nonogram",
                rows: ["x#x#x", "#####", "#####", "x###x", "x*+*x"],
                rowClues: heartRows,
                colClues: heartCols,
                focusCols: [1, 2, 3],
              },
              alt: "Step 4: the middle column's 4 must reach the bottom row, and the bottom squares of columns 2 and 4 are crossed out. The heart is complete.",
              caption:
                "4. Columns: the middle 4 has to reach the bottom row; columns 2 and 4 are done. Solved!",
            },
          ],
        },
      ],
    },
    {
      heading: "Solving nonograms on GameLake",
      blocks: [
        {
          type: "p",
          text: "Every GameLake nonogram has been checked by a solver to have a single answer you can reach **one line at a time**, using only the kind of reasoning in this guide, so you never need to guess. Pick **Easy** (5×5 to 8×8), **Medium** (10×10), **Hard** (15×15) or the **Daily** picture, which is a 10×10.",
        },
        {
          type: "ul",
          items: [
            "Tap a square to fill it, or drag along a line to fill several. Switch to ✕, or press and hold, to cross squares out.",
            "Easy, Medium and the Daily show a wrong square straight away; Medium and the Daily give you three lives. Hard checks nothing until the picture is right, so use crosses to keep track.",
            'Stuck? **Teach me** highlights the next squares you can work out and says why, in the same terms as above: a line that adds up exactly, the overlap (for a 7 in a row of 10: "wherever it starts, the middle 4 must be filled"), squares no block can reach, a block that can only go in one place, or a finished line to cross out.',
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "How do you solve a nonogram?",
      "Work one line at a time. Fill lines whose clues add up to the full length, use the overlap trick on big clues, cross out squares no block can reach, and keep switching between rows and columns.",
    ],
    [
      "Where should I start a nonogram?",
      "With the biggest clues and the lines that add up exactly, such as a 5 in a row of 5 or 4 5 in a row of 10. They give you squares on an empty grid.",
    ],
    [
      "Do you have to guess in nonograms?",
      "Not in a well-made puzzle. Every GameLake nonogram can be solved by logic one line at a time, with a single answer.",
    ],
    [
      "What does a 0 mean in a nonogram?",
      "That line has no filled squares at all, so you can cross out every square in it.",
    ],
    [
      "What are nonograms also called?",
      "Griddlers, hanjie, paint by numbers and picross are other names for the same kind of picture logic puzzle.",
    ],
    [
      "Who invented nonograms?",
      'Non Ishida and Tetsuya Nishio, independently, in Japan in the late 1980s. The name comes from "Non" and "diagram".',
    ],
  ],
  related: [
    "how-to-play-sudoku",
    "how-to-win-minesweeper",
    "best-starting-words",
  ],
};

export default article;
