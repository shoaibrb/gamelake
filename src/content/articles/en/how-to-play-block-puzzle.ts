import type { Article } from "../types";

/*
 * Diagrams checked with the game engine (src/games/blockpuzzle/engine.ts): the green piece is a
 * real game shape, the cream blocks are exactly the lines it completes, the points match
 * clearPoints, and in the game-over board none of the three tray pieces fits anywhere.
 */

const article: Article = {
  slug: "how-to-play-block-puzzle",
  game: "blockpuzzle",
  title: "How to Play Block Puzzle: Rules for Beginners",
  seoTitle: "How to Play Block Puzzle: Rules for Beginners | GameLake",
  description:
    "Block Puzzle rules for beginners: placing pieces, clearing rows, columns and 3×3 squares, how scoring and streaks work, and when the game ends.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "In Block Puzzle you drag pieces onto a 9×9 board. Fill a whole **row**, **column** or **3×3 square** and it clears, freeing up space. You get three pieces at a time, they can't be rotated, and the game ends when **none of the pieces in your tray fits** anywhere. Clearing several lines at once, or clearing move after move, scores the most points.",
  sections: [
    {
      heading: "The board and the pieces",
      blocks: [
        {
          type: "p",
          text: "The board is a 9×9 grid, split by thicker lines into nine 3×3 squares, like a Sudoku grid. Under it sits a tray with **three pieces**. Each piece is a fixed shape made of 1 to 5 blocks: single blocks, short and long bars, little and big corners, squares, T, L, P, S and plus shapes, a U, and even a pair of blocks touching only at their corners.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
              ".........",
            ],
            tray: [["###"], ["##", "##"], ["#..", "#..", "###"]],
          },
          alt: "An empty 9 by 9 Block Puzzle board divided into nine 3 by 3 squares. Below it, the tray holds three pieces: a three-block bar, a 2 by 2 square and a big L-shaped corner.",
          caption: "A new game: an empty board and three pieces in the tray.",
        },
        {
          type: "p",
          text: "Pieces **can't be rotated or flipped**. A bar lying flat stays flat, so you'll see the same shape in different orientations as separate pieces. That's a big part of the challenge: you have to find room for each piece exactly as it comes.",
        },
      ],
    },
    {
      heading: "How to place a piece",
      blocks: [
        {
          type: "ol",
          items: [
            "**Drag** a piece from the tray onto the board. A shadow shows where it will land.",
            "**Let go** where the shadow fits. If any square under it is already taken, the piece slides back to the tray.",
            "**Place all three** pieces, in any order, and three new ones arrive.",
          ],
        },
        {
          type: "p",
          text: "You can also tap a piece to pick it up and then tap the board where it should go. On a computer, press 1, 2 or 3 to choose a piece, move it with the arrow keys and press Enter to drop it.",
        },
      ],
    },
    {
      heading: "Clearing lines",
      blocks: [
        {
          type: "p",
          text: "A **line** is a full row, a full column or a full 3×3 square. The moment a piece completes one, every block in it disappears. The pieces don't fall afterwards: the rest of the board stays exactly where it was.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              ".........",
              ".........",
              "...2.....",
              ".........",
              ".........",
              "....3....",
              "...33....",
              "1.......2",
              "ccccccppp",
            ],
          },
          alt: "A mostly empty board. A three-block bar, in light green, has just filled the last three squares of the bottom row, and the whole bottom row is highlighted because it is about to clear.",
          caption:
            "A three-block bar (light green) finishes the bottom row, which clears: 3 points for the blocks plus 20 for the line.",
        },
        {
          type: "p",
          text: "Rows, columns and 3×3 squares can clear together. Complete more than one with a single piece and you've made a **combo**, which is worth far more than the same lines cleared one at a time.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              ".........",
              ".......4.",
              ".......44",
              ".........",
              "....5....",
              "...555...",
              "ccc......",
              "ccp..4...",
              "ccpcccccc",
            ],
          },
          alt: "A board where a two-block upright bar, in light green, fills the last gaps of both the bottom row and the bottom-left 3 by 3 square. Both are highlighted because they clear together.",
          caption:
            "One small bar completes the bottom row and the bottom-left square: two lines, 50 points plus 2 for the blocks.",
        },
      ],
    },
    {
      heading: "Scoring and streaks",
      blocks: [
        {
          type: "p",
          text: "Every block you place scores 1 point. Clearing lines scores much more, and more again when they clear together:",
        },
        {
          type: "table",
          head: ["Lines cleared by one piece", "Points"],
          rows: [
            ["1", "20"],
            ["2", "50"],
            ["3", "90"],
            ["4", "140"],
          ],
        },
        {
          type: "p",
          text: "Clear on several moves in a row and you build a **streak**. Your second clearing move scores ×1.5, the third ×2, and it keeps climbing by half each time, up to ×4. The streak forgives you a little: you can place up to **two pieces that clear nothing** between clears, but the third non-clearing piece ends it.",
        },
      ],
    },
    {
      heading: "When the game ends",
      blocks: [
        {
          type: "p",
          text: "There's no timer and no limit on moves. The game ends only when **none of the pieces still in your tray fits anywhere** on the board. Even one piece that fits keeps you going, so a single empty square can save you if a 1-block piece is waiting.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "234.51.46",
              ".44646..5",
              "1.164..26",
              "16.6..6..",
              "...11..35",
              ".4434.4..",
              "..55..54.",
              "3..2.6.41",
              "66.231..4",
            ],
            tray: [["#####"], ["##", "##"], [".#.", "###", ".#."]],
          },
          alt: "A cluttered board with blocks scattered everywhere and only small gaps between them. The tray holds a five-block bar, a 2 by 2 square and a plus shape, and none of them fits in any gap.",
          caption:
            "Game over: plenty of empty squares, but no straight run of five, no open 2×2 and no room for the plus.",
        },
        {
          type: "p",
          text: "That's why scattered blocks are dangerous. This board is only a little over half full, yet nothing fits. On Easy, if you still have your undo, the game stops and lets you take back your last move before it ends.",
        },
      ],
    },
    {
      heading: "Your first game: a simple plan",
      blocks: [
        {
          type: "ol",
          items: [
            "**Look at all three pieces before you move.** Ask where each one will go, not just the first.",
            "**Start in a corner or along an edge.** Pieces tucked against the wall leave the open middle for big shapes later.",
            "**Play big pieces first,** while there's still room for them, and keep small ones for filling gaps.",
            "**Aim for lines you can finish soon.** A row or 3×3 square with one or two gaps left is a clear waiting to happen.",
            "**Avoid single boxed-in holes.** A square with blocks on all four sides can only be filled by a 1-block piece.",
          ],
        },
        {
          type: "p",
          text: "Keeping blocks together along the edges, with the middle open, is the heart of every good strategy. When you're ready for combos, streaks and high scores, read [Block Puzzle tips](/guides/block-puzzle-tips/).",
        },
      ],
    },
    {
      heading: "GameLake's modes",
      blocks: [
        {
          type: "table",
          head: ["Mode", "Pieces", "Help", "Target"],
          rows: [
            [
              "Easy",
              "Mostly small; the game tries to deal trays that all fit",
              "One undo",
              "1,000",
            ],
            [
              "Medium",
              "Bigger; the game tries to make at least one fit",
              "None",
              "1,500",
            ],
            ["Hard", "More awkward shapes, at least one fits", "None", "1,200"],
            ["Daily", "The same pieces for everyone", "None", "1,200"],
          ],
          caption:
            "Reach the target to win; double it for two stars and triple it for three. Teach me works in every mode.",
        },
        {
          type: "p",
          text: "The idea will be familiar if you've played Block Blast or other block-drop games: place shapes, fill lines, clear space. GameLake's version uses a 9×9 board where the 3×3 squares count as lines too. If you're ever unsure where to go, tap **Teach me**: Hops highlights a spot and explains why it's good, whether it clears a line, brings one close to clearing, or tucks a big piece in while there's still room.",
        },
      ],
    },
  ],
  faq: [
    [
      "How do you play Block Puzzle?",
      "Drag the three pieces in your tray onto the 9×9 board. Fill a row, a column or a 3×3 square to clear it. The game ends when none of your pieces fits.",
    ],
    [
      "Can you rotate pieces in Block Puzzle?",
      "No. Pieces keep the shape and direction they arrive in, so you have to find a spot that fits them as they are.",
    ],
    [
      "Do blocks fall down after a line clears?",
      "No. Only the cleared line disappears; every other block stays where it was.",
    ],
    [
      "How does scoring work in Block Puzzle?",
      "1 point per block placed, 20 points for one line, 50 for two at once, 90 for three and 140 for four, multiplied by your streak bonus.",
    ],
    [
      "When does a game of Block Puzzle end?",
      "When none of the pieces left in your tray fits anywhere on the board. There's no timer.",
    ],
    [
      "What counts as a line?",
      "A full row, a full column or a full 3×3 square. All three clear the same way.",
    ],
  ],
  related: [
    "block-puzzle-tips",
    "how-to-play-water-sort-puzzle",
    "how-to-play-sudoku",
  ],
};

export default article;
