import type { Article } from "../types";

const article: Article = {
  slug: "mahjong-solitaire-strategy",
  game: "mahjong",
  title: "Mahjong Solitaire Strategy: How to Clear the Board",
  seoTitle: "Mahjong Solitaire Strategy: Clear the Board | GameLake",
  description:
    "Clear more Mahjong Solitaire boards: free the tall stacks and long rows first, pick the right two of three, never strand a twin, and save your shuffles.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "To clear a Mahjong Solitaire board, choose pairs by **what they free**, not just by what matches. Take tiles that sit **on top of stacks** and at the **ends of long rows** first. When three matching tiles are free, take the two that free the most, and always take a tile that lies **on top of its own twin**. Keep track of what's gone, and save Shuffle for when you're truly stuck.",
  sections: [
    {
      heading: "Why boards get stuck",
      blocks: [
        {
          type: "p",
          text: "Matching the first pair you see feels productive, but it's how most boards end with no moves. A board gets stuck when the tiles you need are all **under or beside** tiles you can't clear. Every pair you take either opens up new tiles or doesn't, and the skill of Mahjong Solitaire is mostly about telling those apart. (New to the game? Start with [how to play Mahjong Solitaire](/guides/how-to-play-mahjong-solitaire/).)",
        },
      ],
    },
    {
      heading: "The strategies",
      blocks: [
        {
          type: "h3",
          text: "1. Look at the whole board before each pair",
        },
        {
          type: "p",
          text: "Take a second to find **every** free pair, not just the first. Often there are three or four options, and they're not equally good. The time you spend looking is easily won back by not getting stuck.",
        },
        {
          type: "h3",
          text: "2. Free the tall stacks and long rows first",
        },
        {
          type: "p",
          text: "Tiles in the middle of a long row stay blocked until the row is eaten away from an end, and tiles at the bottom of a stack wait until everything above them has gone. So a tile on top of a stack, or at the end of a long row, **holds back** more tiles than one at the end of a short row. Clear those first.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "mahjong",
            layers: [
              ["L1 K1 K2 K3 K4 K5 F2", "F4 L9 . . . . ."],
              ["F1 . . . . . .", ". . . . . . ."],
            ],
            pick: ["0,0,1", "6,0,0"],
            warn: ["0,1,0"],
          },
          alt: "A long row of seven tiles with a flower tile on top of its first tile, a flower at its right end, and a short row below starting with a third flower. The top flower and the flower at the end of the long row are ringed in lime; the flower in the short row is ringed in orange.",
          caption:
            "Three flowers are free. The lime pair frees two tiles (the 1 of characters under the top flower and the 5 of bamboo at the end of the row). The orange one frees nothing, so keep it for the fourth flower.",
        },
        {
          type: "h3",
          text: "3. With three free, pick the right two",
        },
        {
          type: "p",
          text: "When three tiles of a kind are free, the fourth is still buried somewhere. Take the two whose removal frees the most, and leave the third waiting for its last twin. When **all four** are free, it doesn't matter: take both pairs.",
        },
        {
          type: "h3",
          text: "4. Never strand a tile on top of its twin",
        },
        {
          type: "p",
          text: "This is the classic trap. If a tile lies on top of its own twin, the one underneath can only come free once the top one is gone. Pair the top tile **now**, while there's still another free twin to pair it with. If you pair the other two first, the last two can never meet.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "mahjong",
                layers: [
                  ["K5 L2 K5", "L2 P4 K5"],
                  [". . K5", ". . ."],
                ],
                warn: ["0,0,0", "2,1,0"],
              },
              alt: "Six tiles in two rows with a 5 of bamboo lying on top of another 5 of bamboo at the right of the top row. Two other free 5 of bamboo tiles, at the left end of the top row and the right end of the bottom row, are ringed in orange.",
              caption:
                "Trap: pair these two, and the top 5 of bamboo is left sitting on its only twin.",
            },
            {
              diagram: {
                kind: "mahjong",
                layers: [
                  ["K5 L2 K5", "L2 P4 K5"],
                  [". . K5", ". . ."],
                ],
                pick: ["2,0,1", "0,0,0"],
              },
              alt: "The same tiles with the 5 of bamboo on top of the stack and the 5 of bamboo at the left end of the top row ringed in lime.",
              caption:
                "Right: take the top 5 of bamboo now. The one under it becomes free for the last twin.",
            },
          ],
        },
        {
          type: "h3",
          text: "5. Keep count of what's gone",
        },
        {
          type: "p",
          text: "On Hard, every tile has exactly four copies. Once two 7 of characters are gone, the other two are a guaranteed pair whenever both are free, and you can take them at any time. The same goes for any kind where every remaining tile is free: matching those can never hurt. On Easy and Medium only part of the set is used, so a kind can have just two tiles.",
        },
        {
          type: "h3",
          text: "6. Don't rush the easy pairs on the edge",
        },
        {
          type: "p",
          text: "Two free tiles at the ends of short rows will still be free later. If they don't open anything up, they're not urgent. Taking them early can even waste them, since one of them might have been the only partner for a tile you're about to dig out.",
        },
        {
          type: "h3",
          text: "7. Save Shuffle and use Undo",
        },
        {
          type: "p",
          text: "When no free pair is left, Shuffle mixes the remaining tiles into a board that can still be cleared. On GameLake it costs 50 points and the three-star result, so before shuffling try **Undo** (up to 40 pairs back, 10 points each): often one different choice a few pairs ago avoids the dead end altogether.",
        },
        {
          type: "h3",
          text: "8. Speed comes last",
        },
        {
          type: "p",
          text: "Pairs made within four seconds of each other build a combo worth up to five times the points. But a fast wrong pair costs more than a slow right one. Plan a few pairs ahead, then play them quickly in a row.",
        },
      ],
    },
    {
      heading: "A pair-picking checklist",
      blocks: [
        {
          type: "ol",
          items: [
            "If a tile lies on its own twin, take it with another free twin.",
            "Otherwise, take the pair that frees the most new tiles.",
            "If nothing frees a tile, take the pair that holds back the most (tops of stacks, ends of long rows).",
            "If three of a kind are free, keep the one that frees least.",
            "No pairs at all? Undo a few steps first; Shuffle only if that doesn't help.",
          ],
        },
        {
          type: "p",
          text: "That's also how GameLake's **Teach me** chooses: Hops lights up the pair that frees the most tiles and explains why, warns you about a twin trapped underneath, and runs a quick search so his pick never leaves the board stuck. For more puzzles that reward thinking a step ahead, see [Water Sort tips](/guides/water-sort-puzzle-tips/) and [how to win Minesweeper](/guides/how-to-win-minesweeper/).",
        },
      ],
    },
  ],
  faq: [
    [
      "What is the best strategy for Mahjong Solitaire?",
      "Pick pairs by what they free: tiles on top of stacks and at the ends of long rows first. Take a tile lying on its own twin before anything else, and with three free tiles of a kind, keep the one that frees least.",
    ],
    [
      "Which tiles should you remove first in Mahjong Solitaire?",
      "Tiles on top of the highest stacks and at the ends of the longest rows, because they block the most other tiles.",
    ],
    [
      "What do you do when three matching tiles are free?",
      "Take the two that free the most tiles and keep the third for the fourth tile. If one of the three lies on top of the fourth, it must be one of the two you take.",
    ],
    [
      "Is it bad to shuffle in Mahjong Solitaire?",
      "It's a last resort. A shuffle gets you moving again, but on GameLake it costs 50 points and the three-star result, so try Undo first.",
    ],
    [
      "Can every Mahjong Solitaire board be cleared?",
      "Random boards sometimes can't. Every GameLake board is built by playing a game backwards, so it can always be cleared, and shuffling keeps that true.",
    ],
  ],
  related: [
    "how-to-play-mahjong-solitaire",
    "water-sort-puzzle-tips",
    "how-to-win-minesweeper",
  ],
};

export default article;
