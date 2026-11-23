import type { Article } from "../types";

const EMPTY = Array.from({ length: 10 }, () => "..........");

/** Every square where row + column is even: the checkerboard every boat must touch. */
const CHECKER = Array.from({ length: 10 }, (_, r) =>
  Array.from({ length: 10 }, (_, c) => ((r + c) % 2 === 0 ? "+" : ".")).join(
    "",
  ),
);

/** Every third diagonal: enough once the smallest boat left is 3 long. */
const EVERY_THIRD = Array.from({ length: 10 }, (_, r) =>
  Array.from({ length: 10 }, (_, c) => ((r + c) % 3 === 0 ? "+" : ".")).join(
    "",
  ),
);

/** Rows with some squares replaced: [row, col, char]. */
function mark(marks: [number, number, string][]) {
  const rows = EMPTY.map((r) => r.split(""));
  for (const [r, c, ch] of marks) rows[r][c] = ch;
  return rows.map((r) => r.join(""));
}

const article: Article = {
  slug: "sea-battle-strategy",
  game: "battleship",
  title: "Sea Battle Strategy: Where to Shoot and Hide Your Ships",
  seoTitle: "Sea Battle Strategy: Best Shots and Placement | GameLake",
  description:
    "Win more Sea Battle games: hunt on a checkerboard, aim at the middle, finish boats off fast and use the no-touch rule. Plus where to hide your fleet.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "To win at Sea Battle, **hunt on a checkerboard**: every boat is at least two squares long, so shooting every other square is enough to find them all. Start near the **middle**, where the most boat positions overlap. After a hit, fire at the four squares around it, then **follow the line**. On GameLake boats never touch, so skip the squares around a sunk boat.",
  sections: [
    {
      heading: "The rules that shape the strategy",
      blocks: [
        {
          type: "p",
          text: "Sea Battle is the classic naval guessing game, the one many people know from the board game Battleship. On GameLake you and Hops each hide five boats on a 10×10 sea chart, rows A to J and columns 1 to 10:",
        },
        {
          type: "table",
          head: ["Boat", "Length"],
          rows: [
            ["Ferry", "5"],
            ["Tugboat", "4"],
            ["Sailboat", "3"],
            ["Rowboat", "3"],
            ["Canoe", "2"],
          ],
          caption: "17 boat squares out of 100.",
        },
        {
          type: "p",
          text: "Two rules matter most for strategy. **Boats never touch**, not even corner to corner, so there's always a ring of open water around each one. And **a hit or a sink earns another shot**, so finishing a boat quickly keeps your turn going.",
        },
      ],
    },
    {
      heading: "Hunting: shoot on a checkerboard",
      blocks: [
        {
          type: "p",
          text: "Picture the sea chart as a chessboard. A boat two or more squares long, lying across or down, always covers at least one dark square **and** one light square. So if you only fire at the dark squares you are guaranteed to hit every boat at least once, using at most **50 shots instead of 100**.",
        },
        {
          type: "diagram",
          diagram: { kind: "seagrid", rows: CHECKER },
          alt: "A 10 by 10 grid with every other square tinted teal in a checkerboard pattern, 50 squares in all.",
          caption:
            "The 50 teal squares: every boat on the chart must touch at least one of them.",
        },
        {
          type: "p",
          text: "Once the canoe is sunk, the smallest boat left is three long, and you can spread out even more: every **third** diagonal is enough, which is only 34 squares.",
        },
        {
          type: "diagram",
          diagram: { kind: "seagrid", rows: EVERY_THIRD },
          alt: "A 10 by 10 grid with diagonal lines of teal squares, every third diagonal, 34 squares in all.",
          caption:
            "With only boats of 3 or more left, these 34 squares are enough to find them all.",
        },
      ],
    },
    {
      heading: "Aim at the middle first",
      blocks: [
        {
          type: "p",
          text: "Not every square is equally likely to hold a boat. Count the ways each boat could lie across a square and the middle wins easily: a corner square can be covered in only 10 ways by the five boats, a centre square in 34. The edges are less likely simply because boats near them have fewer ways to fit.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "seagrid",
            rows: EMPTY,
            heat: true,
            numbers: true,
          },
          alt: "A heat map of the empty 10 by 10 sea chart. Each square shows how many ways the five boats could cover it: 10 in the corners rising to 34 in the four centre squares.",
          caption:
            "On an empty chart: how many ways the five boats could lie across each square. Darker orange means more likely.",
        },
        {
          type: "p",
          text: "So start your checkerboard in the middle and work outwards. As misses pile up, recount in your head: a square boxed in by misses can't hold the ferry any more, so open stretches of water become the best targets. This counting is exactly how Hops plays on **Hard**.",
        },
      ],
    },
    {
      heading: "Targeting: after a hit",
      blocks: [
        {
          type: "p",
          text: "A hit tells you a boat is there, but not which way it lies. Fire at the **four neighbours** (up, down, left, right), never the diagonals: boats don't bend. When a second hit shows the direction, keep going along that line until you get a miss, then go back and try the other end.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "seagrid",
                rows: mark([
                  [4, 4, "x"],
                  [3, 4, "*"],
                  [5, 4, "*"],
                  [4, 3, "*"],
                  [4, 5, "*"],
                ]),
              },
              alt: "A hit at E5, with lime target rings on the four squares next to it: D5, F5, E4 and E6.",
              caption: "One hit at E5: try the four squares around it.",
            },
            {
              diagram: {
                kind: "seagrid",
                rows: mark([
                  [4, 4, "x"],
                  [4, 5, "x"],
                  [3, 4, "o"],
                  [4, 3, "*"],
                  [4, 6, "*"],
                ]),
              },
              alt: "Hits at E5 and E6 and a miss at D5. Lime target rings mark E4 and E7, the two ends of the line.",
              caption:
                "A second hit at E6: the boat lies across, so shoot the ends, E4 and E7.",
            },
          ],
        },
        {
          type: "tip",
          text: "Since a hit gives you another shot, a well-played target phase can sink a whole boat in one turn.",
        },
      ],
    },
    {
      heading: "Use the no-touch rule",
      blocks: [
        {
          type: "p",
          text: "When a boat sinks, every square touching it, including the corners, must be empty water. Cross those squares off and don't waste a single shot on them. Around a sunk ferry in open water that's up to 16 squares you never need to fire at.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "seagrid",
            rows: mark([
              [2, 3, "x"],
              [2, 4, "x"],
              [2, 5, "x"],
              [1, 2, "-"],
              [1, 3, "-"],
              [1, 4, "-"],
              [1, 5, "-"],
              [1, 6, "-"],
              [2, 2, "-"],
              [2, 6, "-"],
              [3, 2, "-"],
              [3, 3, "-"],
              [3, 4, "-"],
              [3, 5, "-"],
              [3, 6, "-"],
            ]),
            boats: [{ r: 2, c: 3, len: 3 }],
          },
          alt: "A sunk three-square boat on C4 to C6 with hits on each square. The twelve squares around it, from B3 to D7, are crossed out as empty water.",
          caption:
            "A sunk sailboat on C4–C6: the 12 crossed squares around it can't hold a boat.",
        },
        {
          type: "p",
          text: "The same rule helps while hunting. A square wedged between a sunk boat's ring and the edge may be too small for any boat still afloat, so you can skip it too.",
        },
      ],
    },
    {
      heading: "Where to hide your ships",
      blocks: [
        {
          type: "p",
          text: "On GameLake you don't drag boats around: you press **Shuffle boats** until you like the layout, and every layout follows the no-touch rule. So the question is which shuffle to keep.",
        },
        {
          type: "ul",
          items: [
            "**Against Hops on Hard, favour the edges.** Hard aims where boats are most likely to fit, which is the middle. In 3,000 test games we ran with the game's own code, fleets with at least half their squares on the edge lasted about four shots longer against Hard than fleets with less than a fifth there.",
            "**On Easy and Medium, it hardly matters.** Easy fires at random and Medium hunts on the checkerboard, so no layout is much safer than another. In our test games the difference was about one shot.",
            "**Against people, avoid patterns.** All five boats lined up, or the same layout every game, gets spotted. Mix edges and open water, across and down.",
            "**Hide the canoe well.** At two squares it's the hardest boat to find: against Hard it was the last boat standing in more than half of our test games, and a boat still afloat is a game not yet lost.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "seagrid",
            rows: EMPTY,
            boats: [
              { r: 9, c: 2, len: 5 },
              { r: 1, c: 9, len: 4, vertical: true },
              { r: 0, c: 1, len: 3 },
              { r: 4, c: 0, len: 3, vertical: true },
              { r: 5, c: 5, len: 2, vertical: true },
            ],
          },
          alt: "A fleet laid out mostly along the edges: the ferry on J3 to J7, the tugboat down B10 to E10, a three-boat on A2 to A4, another down E1 to G1, and the canoe in open water on F6 and G6.",
          caption:
            "A layout that would suit Hard: four boats on the edges, none touching, and the canoe out in open water so the pattern isn't too obvious.",
        },
      ],
    },
    {
      heading: "How Hops plays",
      blocks: [
        {
          type: "table",
          head: ["Level", "How Hops hunts", "After a hit"],
          rows: [
            ["Easy", "Random squares", "Finishes the boat off"],
            [
              "Medium",
              "Random squares on the checkerboard, skipping water around sunk boats",
              "Finishes the boat off",
            ],
            [
              "Hard",
              "The square where the most boat positions fit, recounted after every shot",
              "Finishes the boat off",
            ],
          ],
        },
        {
          type: "p",
          text: "To beat Hard you need to hunt at least as well as he does, which means the checkerboard, the middle first and the no-touch rule together. If you enjoy games of logic and probability, [how to win Minesweeper](/guides/how-to-win-minesweeper/) uses the same kind of thinking, and [how to win at checkers](/guides/how-to-win-checkers/) and [winning at 4 in a Row](/guides/how-to-win-connect-4/) are good next challenges against Hops.",
        },
      ],
    },
  ],
  faq: [
    [
      "What is the best strategy in Sea Battle?",
      "Hunt on a checkerboard starting from the middle, fire at the four neighbours after a hit and follow the line, and skip every square that touches a sunk boat.",
    ],
    [
      "Where is the best place to put your ships?",
      "There's no square that's always safe, but against a probability-based opponent like Hops on Hard, boats along the edges last a little longer because the middle gets searched first. Against people, avoid predictable patterns.",
    ],
    [
      "What is the best first shot?",
      "One of the four centre squares (E5, E6, F5 or F6). They can be covered by more boat positions than any other square.",
    ],
    [
      "Can ships touch in Sea Battle?",
      "Not on GameLake: boats never touch, even at the corners. Some tabletop rules allow touching, so agree on it before playing with friends.",
    ],
    [
      "Do you get another turn after a hit?",
      "On GameLake, yes: a hit or a sink lets you fire again. After a miss, it's the other player's turn.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "how-to-win-connect-4",
    "how-to-win-checkers",
  ],
};

export default article;
