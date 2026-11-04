import type { Article } from "../types";

/*
 * Every diagram here was checked by brute force: all mine arrangements that agree with the
 * ringed numbers were listed, and each orange marker is a mine (and each tick safe) in all of them.
 * Unless a caption says otherwise, the picture is a stretch of a longer border.
 */

const article: Article = {
  slug: "minesweeper-patterns",
  game: "minesweeper",
  title: "Minesweeper Patterns: 1-2-1, 1-2-2-1 and More",
  seoTitle: "Minesweeper Patterns: 1-2-1, 1-2-2-1 and More | GameLake",
  description:
    "A Minesweeper pattern sheet with diagrams: 1-2, 1-2-1, 1-2-2-1, 1-1 from a wall, subtracting flags to reveal hidden patterns, and the 1-2-2-2-1 trap.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Minesweeper patterns are shortcuts for reading neighbouring numbers along a straight line of closed squares. **1-2-1** means mines next to both 1s and a safe square next to the 2; **1-2-2-1** means mines next to both 2s and safe squares next to the 1s. Subtract any flagged mines from a number first, and many awkward borders turn into one of these.",
  sections: [
    {
      heading: "How to use this pattern sheet",
      blocks: [
        {
          type: "p",
          text: "Patterns are read along a **border**: a straight row of numbers with a straight line of closed squares beside it. In every diagram below, the ringed numbers are the ones that prove the result, an orange spiky marker is a square that **must** be a mine, and a green tick is a square that **must** be safe. Unless a caption says otherwise, the picture is a short stretch of a longer border, so the board carries on past both ends.",
        },
        {
          type: "p",
          text: "If you're new to reading numbers, flagging and chording, start with [How to Win Minesweeper](/guides/how-to-win-minesweeper/). This page is the reference sheet to keep open next to the board.",
        },
        {
          type: "table",
          head: ["Pattern", "What it tells you"],
          rows: [
            [
              "1-2",
              "The square only the 2 touches is a mine; the square only the 1 touches is safe.",
            ],
            [
              "1-2-1",
              "Mines next to both 1s, the square next to the 2 is safe.",
            ],
            [
              "1-2-2-1",
              "Mines next to both 2s, the squares next to the 1s are safe.",
            ],
            [
              "1-1 from a wall",
              "Starting at the board's edge, the third square along is safe.",
            ],
            [
              "Flags first",
              "Subtract flagged mines: a 2-3-2 beside a flag can be a 1-2-1 in disguise.",
            ],
            [
              "1-2-2-2-1",
              "Only the middle square is certain (a mine); the rest needs other numbers.",
            ],
          ],
          caption:
            "Every pattern also works turned sideways or upside down, as long as the border is straight.",
        },
      ],
    },
    {
      heading: "1-2: the rule behind every pattern",
      blocks: [
        {
          type: "p",
          text: "Take a 1 and a 2 side by side along the border. Each touches three closed squares, and they **share two**. The 1 allows at most one mine in those shared squares, so the 2 has to find its second mine in the square only it touches. That same 1 has its single mine somewhere in the shared pair, so the square only the 1 touches is safe.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["##S##M#", "1111211", "......."],
            focus: ["1,3", "1,4"],
          },
          alt: "A border of closed squares above the numbers 1, 1, 1, 1, 2, 1, 1. The ringed 1 and 2 share two closed squares. The square above-right of the 2 is marked as a mine and the square above-left of the 1 is marked safe.",
          caption:
            "Read the ringed 1-2: the 2's far square is a mine, and the 1's far square is safe.",
        },
        {
          type: "p",
          text: "Every other pattern on this page is this comparison done twice, once from each end. When you meet a shape that isn't on any list, do the same thing: pick two neighbouring numbers, find the squares only one of them touches, and ask how many mines each must hold.",
        },
      ],
    },
    {
      heading: "1-2-1: mines beside the 1s",
      blocks: [
        {
          type: "p",
          text: "Read the 1-2 rule from the left and then from the right. Each 1-2 pair puts a mine on the far side of the 2, so the mines land next to the two 1s. The 2 now has both of its mines, which makes the square straight next to it safe, and each 1 is satisfied, so the outer squares are safe too.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#SMSMS#", "1112111", "......."],
            focus: ["1,2", "1,3", "1,4"],
          },
          alt: "A border of closed squares above the numbers 1, 1, 1, 2, 1, 1, 1. Around the ringed 1-2-1, the squares next to each 1 are mines and the squares next to the 2 and just outside the pattern are safe.",
          caption:
            "1-2-1 solved: two mines, three safe squares, from three numbers.",
        },
      ],
    },
    {
      heading: "1-2-2-1: mines beside the 2s",
      blocks: [
        {
          type: "p",
          text: "Add one more 2 and the answer flips. The left 1-2 pair puts a mine next to the second 2; the right pair puts one next to the first 2. So **both mines sit next to the 2s**, and the 1s, already satisfied, make the squares beside them safe.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#SSMMSS#", "11122111", "........"],
            focus: ["1,2", "1,3", "1,4", "1,5"],
          },
          alt: "A border of closed squares above the numbers 1, 1, 1, 2, 2, 1, 1, 1. Around the ringed 1-2-2-1, the two squares next to the 2s are mines and the two squares on each side are safe.",
          caption:
            "1-2-2-1 solved: mines next to the 2s, four safe squares around them.",
        },
        {
          type: "tip",
          text: "An easy way to remember both: in 1-2-1 the mines are under the **1s**, in 1-2-2-1 they're under the **2s**.",
        },
      ],
    },
    {
      heading: "1-1 from a wall",
      blocks: [
        {
          type: "p",
          text: "A number against the edge of the board touches fewer squares, which makes it powerful. A 1 in the end position touches only two closed squares. The 1 next to it touches those same two plus one more. Its mine is already in the first two, so **the third square along is safe**. Open it, and the new number usually settles the whole corner.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["##S###", "111111", "......"],
            focus: ["1,0", "1,1"],
          },
          alt: "The left edge of the board. Closed squares run along the top, above a row of 1s. The first two 1s are ringed, and the third closed square from the edge is marked safe.",
          caption:
            "The left side of this picture is the edge of the board: the 1-1 against it makes the third square safe.",
        },
        {
          type: "p",
          text: "The same thing happens next to any opened square, not just the board's edge: what matters is that the first number touches only two closed squares.",
        },
      ],
    },
    {
      heading: "Flags first: patterns in disguise",
      blocks: [
        {
          type: "p",
          text: "Real boards are messier than pattern sheets. Numbers along a border often also touch a mine you've already found on the other side. Before you look for a pattern, **subtract the flags**: a 3 that touches one flag is really a 2 for the squares that are left. This is often called **reduction**, and it turns up hidden patterns all the time.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["##SMSMS##", "111232111", "...1F1..."],
            focus: ["1,3", "1,4", "1,5"],
          },
          alt: "A border of closed squares above the numbers 1, 1, 1, 2, 3, 2, 1, 1, 1, with a flagged mine just below the 3. The ringed 2-3-2 each touch the flag; with it subtracted they read 1-2-1, so the squares above the 2s are mines and the squares above the 3 and either side are safe.",
          caption:
            "The ringed 2-3-2 each touch the flag below. Subtract it and they read 1-2-1.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["#SSMMSS#", "11233111", "..1F1..."],
            focus: ["1,2", "1,3", "1,4", "1,5"],
          },
          alt: "A border above the numbers 1, 1, 2, 3, 3, 1, 1, 1, with a flagged mine below the first 3. The ringed 2-3-3-1: the first three each touch the flag, so they read 1-2-2-1, which puts the mines next to the 3s.",
          caption:
            "Here the flag touches the 2 and both 3s, but not the last 1: 2-3-3-1 becomes 1-2-2-1.",
        },
        {
          type: "p",
          text: "Check which numbers the flag actually touches. In the second picture the final 1 sits too far away, so it keeps its value; only the first three numbers drop by one.",
        },
      ],
    },
    {
      heading: "1-2-2-2-1: the pattern that only half solves",
      blocks: [
        {
          type: "p",
          text: "Not every shape gives a full answer. A 1-2-2-2-1 along a straight border has exactly two ways to place its mines, and they agree on only three squares: the one beside the **middle 2 is always a mine**, and the squares beyond each end of the pattern are always safe. The other four squares pair up: either the second and fifth are mines, or the third and sixth are.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mines",
            rows: ["S##M##S", "1122211", "......."],
            focus: ["1,1", "1,2", "1,3", "1,4", "1,5"],
          },
          alt: "A border of closed squares above the numbers 1, 1, 2, 2, 2, 1, 1. Around the ringed 1-2-2-2-1, the square beside the middle 2 is a mine, the two squares just outside the pattern are safe, and the four squares in between are left closed because they can't be decided yet.",
          caption:
            "Only the middle mine and the two outer safe squares are certain. The four closed squares need help from elsewhere.",
        },
        {
          type: "p",
          text: "So take what's certain (flag the middle mine, open the two safe squares) and let the new numbers decide the rest. The lesson goes beyond this one shape: a pattern is only a pattern if it forces an answer. When a shape looks familiar but you can draw two different mine layouts that both fit, keep looking elsewhere.",
        },
      ],
    },
    {
      heading: "Practise the patterns",
      blocks: [
        {
          type: "p",
          text: "On GameLake every board is generated so it can be solved by logic from your first tap, which makes it a good place to drill these shapes: when you're stuck, a deduction is always there. Tap **Teach me** and Hops rings the numbers to read and the squares they decide, then explains why in plain words, the same way the diagrams on this page do.",
        },
        {
          type: "ol",
          items: [
            "Play **Easy** (9×9, 10 mines) until you spot 1-2-1 and 1-2-2-1 without counting.",
            "Move to **Medium** (14×10, 21 mines) and make subtracting flags a habit before every pattern check.",
            "On **Hard** (18×12, 36 mines), look for 1-2 pairs first: they're the most common and they unlock the rest.",
          ],
        },
        {
          type: "p",
          text: "For the full rules and where the game came from, see [Minesweeper rules and history](/guides/minesweeper-rules-and-history/).",
        },
      ],
    },
  ],
  faq: [
    [
      "What does 1-2-1 mean in Minesweeper?",
      "Along a straight line of closed squares, the mines are next to both 1s and the square next to the 2 is safe.",
    ],
    [
      "What does 1-2-2-1 mean in Minesweeper?",
      "Along a straight line of closed squares, the two mines are next to the 2s, and the squares next to the 1s are safe.",
    ],
    [
      "What is reduction in Minesweeper?",
      "Subtracting mines you already know about from each number. A 3 touching one flag acts as a 2 for its other squares, which often reveals a familiar pattern.",
    ],
    [
      "Do Minesweeper patterns work vertically?",
      "Yes. Patterns work in any direction along a straight border: rows, columns, and next to the edge of the board.",
    ],
    [
      "Does every pattern solve completely?",
      "No. A 1-2-2-2-1, for example, only proves the middle mine and the squares beyond its ends. The other squares need information from other numbers.",
    ],
  ],
  related: [
    "how-to-win-minesweeper",
    "minesweeper-rules-and-history",
    "nonogram-techniques",
  ],
};

export default article;
