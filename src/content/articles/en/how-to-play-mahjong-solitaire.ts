import type { Article } from "../types";

const article: Article = {
  slug: "how-to-play-mahjong-solitaire",
  game: "mahjong",
  title: "How to Play Mahjong Solitaire",
  seoTitle: "How to Play Mahjong Solitaire: Rules & Tiles | GameLake",
  description:
    "Mahjong Solitaire rules: match pairs of free tiles until the board is clear. What makes a tile free, which tiles match, and how it differs from Mahjong.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Mahjong Solitaire is a one-player matching game: you clear a stacked layout of tiles by removing **pairs of identical tiles**. You can only take a **free** tile, one with **nothing on top** of it and its **left or right side open**. Any flower matches any flower and any season matches any season. It uses mahjong tiles, but it has nothing to do with the rules of four-player Mahjong.",
  sections: [
    {
      heading: "Mahjong Solitaire is not Mahjong",
      blocks: [
        {
          type: "p",
          text: "The names cause a lot of confusion. **Mahjong** is a four-player game that took shape in China in the 19th century: you draw and discard tiles to build a winning hand, a bit like the card game rummy. **Mahjong Solitaire** only borrows the tiles. You play alone, there are no hands, and the whole game is spotting pairs.",
        },
        {
          type: "p",
          text: "It's also much younger. The first version was a computer game called Mah-Jongg, written by Brodie Lockard in 1981 for the PLATO system, and it became famous as Shanghai, released by Activision in 1986. Today it's often just called Mahjong, which is why GameLake's version goes by Mahjong Solitaire.",
        },
      ],
    },
    {
      heading: "The rules",
      blocks: [
        {
          type: "ol",
          items: [
            "The tiles start stacked in a layout of several layers.",
            "Pick **two matching tiles** that are both **free**. They leave the board.",
            "Keep matching pairs until the board is empty. That's a win.",
            "If no free pair is left, you're stuck. In the strictest versions that's the end; many, GameLake included, let you **Shuffle** the remaining tiles.",
          ],
        },
        {
          type: "p",
          text: "There's no time limit and no order you have to follow, so the only real rule to learn is what makes a tile free.",
        },
      ],
    },
    {
      heading: "What makes a tile free?",
      blocks: [
        {
          type: "p",
          text: "A tile is free when both of these are true:",
        },
        {
          type: "ul",
          items: [
            "**Nothing lies on top of it**, not even partly.",
            "**Its left or its right side is open**: there's no tile touching it on at least one of those two sides. Tiles above and below it in the picture don't count.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "mahjong",
            layers: [
              ["L1 P2 K3 L4 P5", "F3 L6 G1 K7 F1"],
              [". . S1 . .", ". . . . ."],
            ],
            pick: ["0,1,0", "4,1,0"],
          },
          alt: "Two rows of five tiles with one tile, a spring season tile, lying on the middle of the top row. The tiles at the ends of each row and the tile on top are bright; the middle tiles are dimmed. The two flower tiles at the ends of the bottom row are ringed in lime.",
          caption:
            "Bright tiles are free: the row ends and the tile on top. The two flowers at the ends of the bottom row make a pair, even though they're different flowers.",
        },
        {
          type: "p",
          text: "In the picture, the 3 of bamboo in the middle of the top row is blocked twice: a tile lies on it and both its sides are covered. The tiles beside it, like the 2 of circles, are blocked only by their neighbours: take the 1 of characters at the end of the row and the 2 of circles becomes free.",
        },
        {
          type: "tip",
          text: "On GameLake's Easy level, blocked tiles are dimmed just like this, so you can see at a glance what's playable. Medium and Hard leave that to you.",
        },
      ],
    },
    {
      heading: "Which tiles match?",
      blocks: [
        {
          type: "p",
          text: "Most tiles only match an **exact twin**: same picture, same number. The exceptions are the bonus tiles: the **four flowers all match each other**, and so do the **four seasons**.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mahjong",
            layers: [
              [
                "L1 L2 L3 L4 L5 L6 L7 L8 L9",
                "P1 P2 P3 P4 P5 P6 P7 P8 P9",
                "K1 K2 K3 K4 K5 K6 K7 K8 K9",
                "WN WE WS WW G1 G2 G3 . .",
                "F1 F2 F3 F4 S1 S2 S3 S4 .",
              ],
            ],
            dim: false,
          },
          alt: "Every kind of GameLake mahjong tile: characters 1 to 9, circles 1 to 9, bamboo 1 to 9, four winds, three dragons (red, green, white), four flowers and four seasons.",
          caption:
            "GameLake's tiles, painted like blue-and-white porcelain: three suits of nine (characters, circles, bamboo), four winds, three dragons, four flowers and four seasons. Every numbered tile also shows a small 1–9 in its corner.",
        },
        {
          type: "table",
          head: ["Group", "Classic set", "GameLake", "Matches"],
          rows: [
            [
              "Suits",
              "Dots, bamboo, characters, 1–9",
              "Characters, circles, bamboo, 1–9, with a small number in the corner",
              "Same suit and number",
            ],
            [
              "Winds",
              "East, South, West, North",
              "The four winds",
              "Same wind",
            ],
            ["Dragons", "Red, green, white", "Red 中, green 發, white frame", "Same dragon"],
            ["Flowers", "Four flowers", "Four flowers", "Any flower"],
            ["Seasons", "Four seasons", "Four seasons", "Any season"],
          ],
          caption:
            "A full set is 144 tiles: four of every suit, wind and dragon tile, plus one of each flower and season.",
        },
      ],
    },
    {
      heading: "Layouts and levels",
      blocks: [
        {
          type: "p",
          text: "The classic layout is the **turtle**: all 144 tiles in a wide shape several layers high. GameLake uses taller, narrower pyramids that fit a phone screen:",
        },
        {
          type: "table",
          head: ["Level", "Tiles", "Layers", "Help"],
          rows: [
            ["Easy", "72", "2", "Blocked tiles dimmed"],
            ["Medium (and the Daily)", "108", "3", "No dimming"],
            ["Hard", "144", "3", "No dimming"],
          ],
        },
        {
          type: "p",
          text: "Hard uses the full set, so every tile has exactly three twins out there. Easy and Medium use part of the set, so some tiles appear only twice. Every GameLake board is built by playing a game backwards, so it can always be cleared.",
        },
      ],
    },
    {
      heading: "Your first board",
      blocks: [
        {
          type: "p",
          text: "Start on Easy, where the dimming shows you what's free. Before each pair, look at **all** the free tiles rather than grabbing the first match you see, and prefer tiles that sit on top of a stack or at the end of a long row: taking them uncovers the most new tiles. If three or four matching tiles are free at once, pause and choose the two that open up the most.",
        },
        {
          type: "p",
          text: "When the board looks jammed, check the very top layer and the ends of every row again. A pair is often hiding in plain sight, and the game will tell you if there truly is none.",
        },
      ],
    },
    {
      heading: "Shuffle, Undo, Teach me and scoring",
      blocks: [
        {
          type: "ul",
          items: [
            "**Shuffle** mixes the remaining tiles into a new arrangement that can still be finished. Use it when no pairs are left; it costs 50 points and the three-star result.",
            "**Undo** takes back your last pair (up to 40 in a row) for 10 points.",
            "**Teach me** has Hops light up a pair and explain why it's a good one, after a quick search to check it won't leave the board stuck.",
            "**Combos:** every pair is worth 10 points, and pairs made within four seconds of each other multiply that, up to five times.",
          ],
        },
        {
          type: "p",
          text: "Ready to clear boards faster and without shuffling? Read [Mahjong Solitaire strategy](/guides/mahjong-solitaire-strategy/). Like matching puzzles? [Water Sort tips](/guides/water-sort-puzzle-tips/) and [how to win Minesweeper](/guides/how-to-win-minesweeper/) are good next stops.",
        },
      ],
    },
  ],
  faq: [
    [
      "What are the rules of Mahjong Solitaire?",
      "Remove all the tiles by matching pairs of identical free tiles. A tile is free when nothing is on top of it and its left or right side is open. Flowers match any flower and seasons match any season.",
    ],
    [
      "Is Mahjong Solitaire the same as Mahjong?",
      "No. Mahjong is a four-player game of drawing and discarding to build a hand. Mahjong Solitaire is a one-player matching puzzle that only uses the same tiles.",
    ],
    [
      "Why can't I select a tile in Mahjong Solitaire?",
      "It isn't free. Either another tile lies on top of it, or there are tiles touching both its left and right sides. Clear one of them first.",
    ],
    [
      "Do flower and season tiles have to match exactly?",
      "No. Any flower matches any other flower, and any season matches any other season.",
    ],
    [
      "Can every Mahjong Solitaire game be won?",
      "Not with random deals: some boards can't be cleared. Every GameLake board is built so it can be cleared, and Shuffle keeps that true.",
    ],
  ],
  related: [
    "mahjong-solitaire-strategy",
    "water-sort-puzzle-tips",
    "how-to-win-minesweeper",
  ],
};

export default article;
