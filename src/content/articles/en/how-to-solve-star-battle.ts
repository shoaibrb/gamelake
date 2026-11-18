import type { Article } from "../types";

const article: Article = {
  "slug": "how-to-solve-star-battle",
  "game": "starbattle",
  "title": "How to Solve Star Battle: Rules and 5 Techniques",
  "seoTitle": "How to Solve Star Battle Puzzles: Rules and Tips | GameLake",
  "description": "Star Battle rules and the five techniques that solve every puzzle: singles, touching stars, squeezes and the line trick, with pictures.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "To solve Star Battle, put **one star in every row, every column and every coloured region**, and never let two stars **touch**, not even at a corner. Start with the **smallest region**, mark every cell a star rules out with a dot, and look for groups with **only one free cell left**. When that runs out, find a cell that **every free cell of a region would block** and dot it.",
  "sections": [
    {
      "heading": "The rules",
      "blocks": [
        {
          "type": "p",
          "text": "Star Battle is a grid split into coloured regions. On GameLake's grids (6×6 on **Easy**, 8×8 on **Medium**, 10×10 on **Hard**) you place one star:"
        },
        {
          "type": "ul",
          "items": [
            "in every **row**,",
            "in every **column**,",
            "in every **region** (each colour),",
            "and no two stars may **touch**, side by side or diagonally."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "stars": [
              "0,5",
              "1,0",
              "2,2",
              "3,4",
              "4,1",
              "5,3"
            ]
          },
          "alt": "A solved 6 by 6 Star Battle grid in six stained-glass colours with one gold star in each row, column and region; no two stars touch.",
          "caption": "A solved 6×6 grid: one star per row, column and colour, none touching."
        },
        {
          "type": "p",
          "text": "Every puzzle has exactly one answer and can be solved by logic alone, so you never need to guess. Tap a cell once for a **dot** (no star here), twice for a **star**; drag to paint dots."
        }
      ]
    },
    {
      "heading": "1. Start with the smallest region",
      "blocks": [
        {
          "type": "p",
          "text": "A region with one cell must hold the star. A region of two or three cells in a line leaves very few choices. Small regions are where every puzzle opens."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "ring": [
              "0,5"
            ],
            "focus": "a"
          },
          "alt": "The same grid with only the one-cell region in the top right corner lit; that cell is ringed in gold.",
          "caption": "The top-right region is one cell, so the star goes there."
        }
      ]
    },
    {
      "heading": "2. Dot around every star",
      "blocks": [
        {
          "type": "p",
          "text": "As soon as a star is placed, dot **its row, its column, its region and the eight cells around it**. This is the step most mistakes come from, so do it every time: the dots are what make the next star appear."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "stars": [
              "0,5"
            ],
            "dots": [
              "0,0",
              "0,1",
              "0,2",
              "0,3",
              "0,4",
              "1,4",
              "1,5",
              "2,5",
              "3,5",
              "4,5",
              "5,5"
            ]
          },
          "alt": "A star in the top right corner with dots along the whole top row, the whole right column and the cells next to the star.",
          "caption": "One star rules out its row, its column and its neighbours."
        }
      ]
    },
    {
      "heading": "3. Look for singles",
      "blocks": [
        {
          "type": "p",
          "text": "After the dots, scan every row, column and region: if one has **no star and only one free cell**, the star goes there. On Easy grids most of the puzzle is just dots and singles, one after the other."
        }
      ]
    },
    {
      "heading": "4. The squeeze: cells that every option blocks",
      "blocks": [
        {
          "type": "p",
          "text": "If every free cell of a region (or row, or column) **touches the same outside cell**, that cell can't be a star: whichever cell gets the star, it would touch it. Dot it."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbbba",
              "bccccc",
              "cccccd",
              "cccddd",
              "eeefdd",
              "eefffd"
            ],
            "stars": [
              "0,5",
              "1,0"
            ],
            "dots": [
              "0,0",
              "0,1",
              "0,2",
              "0,3",
              "0,4",
              "1,1",
              "1,2",
              "1,3",
              "1,4",
              "1,5",
              "2,0",
              "2,1",
              "2,5",
              "3,0",
              "3,5",
              "4,0",
              "4,5",
              "5,0",
              "5,5"
            ],
            "ring": [
              "4,2"
            ],
            "lines": [
              "c1"
            ]
          },
          "alt": "The second column has three free cells left in its lower half; the cell to their right in the fifth row is ringed in gold because all three touch it.",
          "caption": "Column 2 has three free cells and all of them touch the ringed cell, so it gets a dot."
        },
        {
          "type": "tip",
          "text": "Squeezes are most common next to long, thin regions and in the last free cells of a row: check those first."
        }
      ]
    },
    {
      "heading": "5. The line trick: k regions in k rows",
      "blocks": [
        {
          "type": "p",
          "text": "If two regions fit entirely inside the **same two rows**, those two rows' stars must belong to them. So every other cell in those rows is a dot. The same works with three regions in three rows, and with columns."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "starbattle",
            "rows": [
              "bbbaaaaa",
              "bbbbbada",
              "cbbeeadd",
              "eeeeeeed",
              "ffeeeeeh",
              "gfffeeeh",
              "ggfffffh",
              "gggfffhh"
            ],
            "stars": [
              "2,0"
            ],
            "dots": [
              "0,0",
              "0,3",
              "0,7",
              "1,0",
              "1,1",
              "1,7",
              "2,1",
              "2,2",
              "2,3",
              "2,4",
              "2,5",
              "2,6",
              "2,7",
              "3,0",
              "3,1",
              "3,6",
              "4,0",
              "4,6",
              "5,0",
              "6,0",
              "6,2",
              "7,0"
            ],
            "ring": [
              "1,6"
            ],
            "focus": "ab",
            "lines": [
              "r0",
              "r1"
            ]
          },
          "alt": "An 8 by 8 grid where two regions lie only in the top two rows; those rows are lit and a cell of another region in the second row is ringed.",
          "caption": "Regions a and b only reach the top two rows, so the ringed cell of another region is a dot."
        },
        {
          "type": "p",
          "text": "This is the technique that opens most **Medium** and **Hard** grids. Count the free rows of the regions near an edge; when the count matches, dot the rest."
        }
      ]
    },
    {
      "heading": "Stuck? Use Teach me",
      "blocks": [
        {
          "type": "p",
          "text": "In [Star Battle](/games/star-battle/) Hops can point at the next logical step: tap **Teach me** and the cells light up with the reason (a single, a squeeze or the line trick). There's a new **Daily** grid every day."
        }
      ]
    }
  ],
  "faq": [
    [
      "How many stars go in each row in Star Battle?",
      "On GameLake's grids, one star per row, per column and per region. Bigger competition grids (10×10 and up) often use two stars per row, column and region with the same rules."
    ],
    [
      "Can stars touch diagonally?",
      "No. Two stars can't be next to each other in any direction, diagonals included."
    ],
    [
      "Do you ever need to guess?",
      "No. Every puzzle has one solution that logic alone reaches: singles, dots around stars, squeezes and the line trick."
    ],
    [
      "What is the hardest Star Battle size?",
      "On GameLake, Hard is 10×10 with ten regions. Larger grids need the line trick with three or four regions at once."
    ]
  ],
  "related": [
    "logic-puzzles-for-adults",
    "how-to-solve-nonograms",
    "sudoku-when-stuck"
  ]
};

export default article;
