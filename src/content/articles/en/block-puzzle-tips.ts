import type { Article } from "../types";

const article: Article = {
  slug: "block-puzzle-tips",
  game: "blockpuzzle",
  title: "Block Puzzle Tips: How to Get a High Score",
  seoTitle: "Block Puzzle Tips: How to Get a High Score | GameLake",
  description:
    "Score higher at Block Puzzle: keep the centre open, plan all three pieces, place big pieces first, avoid single holes and chain combos and streaks.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "To get a high score in Block Puzzle, **keep the middle of the board open** so big pieces always fit, **look at all three pieces before placing one** and usually play the biggest first, and **never leave single empty squares** boxed in. Points come from clears, so set up **combos** (several lines with one piece) and keep clearing move after move to build a **streak** multiplier.",
  sections: [
    {
      heading: "How Block Puzzle scores",
      blocks: [
        {
          type: "p",
          text: "The board is 9×9, split into nine 3×3 squares. You get three pieces at a time and drag them onto the board; pieces can't be rotated. Fill a whole **row**, a whole **column** or a whole **3×3 square** and those blocks clear. When all three pieces are placed you get three new ones. The game ends when **none** of the pieces left in your tray fits anywhere.",
        },
        {
          type: "p",
          text: "On GameLake every block you place is worth 1 point, but the real points come from clearing lines, and they grow quickly when you clear several at once:",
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
          caption:
            "Rows, columns and 3×3 squares all count as lines. A streak multiplies these points.",
        },
        {
          type: "p",
          text: "Clear on move after move and you build a **streak**: the second clearing move in a row scores ×1.5, the third ×2, and so on up to ×4. You can place up to two pieces that clear nothing in between without losing the streak; a third ends it.",
        },
      ],
    },
    {
      heading: "1. Keep the centre open",
      blocks: [
        {
          type: "p",
          text: "The biggest pieces are the problem. The 5-long bar needs five empty squares in a straight line, and the big corner, the plus and the long T each need a 3×3 area. The middle of the board is the one place those always fit, and the place that's hardest to clean up once it's cluttered. Build from the edges and corners inward, and treat the centre square as the last thing you fill.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "112223344",
              "1.......4",
              "5.......4",
              "5..ooo...",
              "5..ooo..6",
              "...ooo..6",
              "2.......6",
              "2........",
              "22.113355",
            ],
            tray: [["#####"], ["#..", "#..", "###"], ["##", "##"]],
          },
          alt: "A Block Puzzle board with blocks along the edges and the middle 3×3 square left empty. Below it, the tray holds a five-long bar, a big L-shaped corner and a 2×2 square, and all three would fit.",
          caption:
            "A healthy board: blocks hug the edges, the centre (tinted) is open, and even the 5-long bar and the big corner fit easily.",
        },
      ],
    },
    {
      heading: "2. Look at all three pieces first",
      blocks: [
        {
          type: "p",
          text: "Before you place anything, look at the whole tray and ask: **where will each of these three go?** The order matters. A small piece dropped carelessly can take the only spot left for a big one, and then you're stuck with a piece that doesn't fit and the game ends.",
        },
        {
          type: "ul",
          items: [
            "**Place the biggest or most awkward piece first,** while it still has room.",
            "**Small pieces are your fillers.** Keep them for gaps the big ones can't use.",
            "**If a placement clears a line,** count the space it frees up: sometimes playing a small piece first to clear a row is what makes room for the big one.",
          ],
        },
      ],
    },
    {
      heading: "3. Don't leave single holes",
      blocks: [
        {
          type: "p",
          text: "An empty square with blocks on all four sides can only ever be filled by the single 1-block piece (or by clearing a line through it). Two or three of those scattered around and every row and column they sit in becomes almost impossible to complete.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "1.2.33..4",
              "11h2.3.44",
              "..5.6.3..",
              ".55.66h6.",
              "...2..1..",
              ".44.2...5",
              "44h12.3.5",
              "..1..6...",
              "1...66.22",
            ],
          },
          alt: "A messy Block Puzzle board with pieces scattered everywhere and three single empty squares, circled in orange, that are boxed in on all four sides.",
          caption:
            "A board in trouble: blocks scattered across the middle and three boxed-in holes (circled) that only a single block can fill.",
        },
        {
          type: "p",
          text: "Place pieces so they fit snugly against the edge of the board or against other blocks, with flat sides touching. A tidy board with straight edges leaves room for any shape; a ragged one leaves room for almost none.",
        },
      ],
    },
    {
      heading: "4. Set up combos",
      blocks: [
        {
          type: "p",
          text: "Clearing one line at a time keeps you alive but scores slowly. Instead, build two lines that are both missing squares **in the same spot**, a row and a column that cross, or a row and a 3×3 square, and then finish both with one piece.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "blocks",
            rows: [
              "22..c....",
              "2...c..3.",
              "....c..33",
              "5...c....",
              "55..c..1.",
              "5...c..1.",
              "4...c.611",
              "44..p.66.",
              "cccppcccc",
            ],
          },
          alt: "A Block Puzzle board where a small three-block corner piece, in light green, has just filled the last gaps of both the bottom row and the middle column. The blocks in that row and column are highlighted because they are about to clear.",
          caption:
            "One small corner piece (light green) completes the bottom row and the middle column at once: two lines, 50 points instead of 20.",
        },
        {
          type: "p",
          text: "Don't forget the 3×3 squares. They're often the quickest lines to complete, and a piece that finishes a square and a row together is a cheap combo.",
        },
      ],
    },
    {
      heading: "5. Keep your streak alive",
      blocks: [
        {
          type: "p",
          text: "Because the streak survives two non-clearing placements, the best rhythm is: clear, place, place, clear. Always have at least one line that's one piece away from complete, so when your streak needs a clear, you have one ready. Several half-finished lines spread over the board are better than one perfect line that needs a 5-long bar.",
        },
      ],
    },
    {
      heading: "6. Clear before the board fills up",
      blocks: [
        {
          type: "p",
          text: "When the board is more than about half full, stop building combos and start clearing whatever you can. A combo is worth nothing if you run out of space before you finish it. Clearing lines in the middle of the board is especially valuable at this point, because it reopens the space big pieces need.",
        },
      ],
    },
    {
      heading: "Easy, Medium, Hard and the Daily",
      blocks: [
        {
          type: "ul",
          items: [
            "**Easy** deals mostly small pieces, tries to give you trays that all fit, and lets you undo one move. Target: 1,000 points.",
            "**Medium** deals bigger pieces and makes sure at least one piece in each new tray fits. Target: 1,500 points.",
            "**Hard** deals more of the awkward shapes, still making sure at least one piece in each tray fits. Target: 1,200 points.",
            "**The Daily** gives everyone the same pieces in the same order, so scores are a fair comparison. Target: 1,200 points.",
          ],
        },
        {
          type: "p",
          text: "Reach the target to count the game as a win, and double or triple it for more stars. If you can't see a good move, tap **Teach me**: Hops highlights a spot and explains why it's good, for example that it clears a line, nearly completes one, or plays a big piece while there's still room. Enjoy puzzles like this? Try our [Bubble Shooter tips](/guides/bubble-shooter-tips/) or [Sudoku for beginners](/guides/how-to-play-sudoku/), which uses the same 9×9 grid of 3×3 boxes.",
        },
      ],
    },
  ],
  faq: [
    [
      "How do you get a high score in Block Puzzle?",
      "Clear several lines with one piece for combos and keep clearing move after move for a streak multiplier. Keep the middle open and avoid single holes so you can keep going for a long time.",
    ],
    [
      "When does Block Puzzle end?",
      "When none of the pieces in your tray fits anywhere on the board. Leaving room for big pieces is the key to long games.",
    ],
    [
      "Can you rotate pieces in Block Puzzle?",
      "No. Pieces keep their shape, so you have to plan where each one will fit before you place it.",
    ],
    [
      "What counts as a line in Block Puzzle?",
      "A full row, a full column or a full 3×3 square. All three clear the same way, and clearing several with one piece is a combo.",
    ],
    [
      "How does the streak work?",
      "Each clearing move in a row raises the multiplier: ×1.5 for the second, ×2 for the third, up to ×4. Up to two placements without a clear in between keep the streak going.",
    ],
    [
      "Should I place the biggest piece first?",
      "Usually, yes. Big pieces need the most room, so place them while they still fit and keep the small ones for filling gaps.",
    ],
  ],
  related: [
    "how-to-play-block-puzzle",
    "bubble-shooter-tips",
    "water-sort-puzzle-tips",
  ],
};

export default article;
