import type { Article } from "../types";

// Ahrefs TR (Nov 2026): 101 nasıl oynanır 13K KD 0; every game gets an English how-to-play guide.
const article: Article = {
  slug: "how-to-play-101-okey",
  game: "okey101",
  title: "How to Play 101 Okey: Rules, Opening and Scoring",
  seoTitle: "How to Play 101 Okey: Rules and Scoring | GameLake",
  description: "101 Okey rules: the 106 tiles and the okey, drawing and throwing, runs, sets and pairs, opening with 101 points, adding to the table, penalties, scoring.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer: "101 Okey is a Turkish tile game for **four players** with **106 tiles**. Each player gets **21 tiles** (the starter 22). On your turn you **draw**, lay melds on the table if you can, and **throw one tile**. You **open** by laying runs and sets worth **101 points or more** in one turn, or **five pairs**; after that you may add to any meld on the table. The first to lay down everything wins the hand, and the **lowest total** after the last hand wins the game.",
  sections: [
    {
      heading: "The tiles and the okey",
      blocks: [
        {
          type: "p",
          text: "101 is played with an ordinary Okey set: **106 tiles**, the numbers **1 to 13** in red, yellow, blue and black, **two of each**, plus **two false jokers**. One tile is turned face up as the **indicator**. The tile one higher in the same colour is the **okey**: both copies are wild and can stand for any tile. The false jokers stand for the okey's own tile.",
        },
        {
          type: "ul",
          items: [
            "The starter gets **22 tiles**, everyone else **21**; about twenty tiles are left in the middle stack.",
            "Play goes round to the right. The starter begins by laying melds (if they can) and throwing a tile, without drawing.",
            "[Play 101 Okey](/games/101-okey/) free online, alone or with a partner.",
          ],
        },
      ],
    },
    {
      heading: "A turn",
      blocks: [
        {
          type: "p",
          text: "Every turn has the same three steps: draw one tile, lay melds if you want to and can, then throw one tile to the player on your right.",
        },
        {
          type: "ul",
          items: [
            "**Draw** the top tile of the middle stack, or take the tile the player on your left just threw. You may only take it if you **use it on the table this turn**; if you can't, put it back.",
            "**Lay** melds or add tiles to the table (once you've opened).",
            "**Throw** one tile. Every turn ends with a throw, even the last one.",
          ],
        },
      ],
    },
    {
      heading: "Runs, sets and pairs",
      blocks: [
        {
          type: "ul",
          items: [
            "A **run** is three or more tiles of one colour in a row, like red 4-5-6-7. The **1 is low only**: 1-2-3 is a run, 12-13-1 is not.",
            "A **set** is three or four tiles of the same number in different colours, like a black, blue and yellow 12.",
            "A **pair** is two identical tiles, like two red 9s. Pairs only count if you open with pairs.",
            "A wild tile (the okey) can fill any place in a run or set.",
          ],
        },
      ],
    },
    {
      heading: "Opening with 101",
      blocks: [
        {
          type: "p",
          text: "Before you can touch the table you have to **open**. In one turn, lay runs and sets whose numbers add up to **101 or more**. A wild tile counts as the tile it stands for. Instead you may open with **five pairs**, but then you play with pairs for the rest of the hand.",
        },
        {
          type: "diagram",
          diagram: {"kind": "okey", "indicator": "y12", "okey": "y13", "rows": [{"label": "Run · 46", "tiles": ["r10", "r11", "r12", "r13"], "sets": [[0, 3]]}, {"label": "Set · 36", "tiles": ["k12", "b12", "y12"], "sets": [[0, 2]]}, {"label": "Run · 24", "tiles": ["b7", "y13", "b9"], "sets": [[0, 2]]}], "wild": ["2,1"]},
          alt: "An opening of three melds: red 10-11-12-13 worth 46, a set of 12s in black, blue and yellow worth 36, and blue 7, the okey and blue 9, where the okey stands for blue 8, worth 24. Together 106 points.",
          caption: "Three melds worth 106 together: enough to open. The okey (yellow 13 here) stands in for the blue 8.",
        },
        {
          type: "ul",
          items: [
            "Points are just the numbers on the tiles: a set of 13s is 39, a run 1-2-3 only 6.",
            "If you can lay **every tile but one** in a single turn, you may open with fewer than 101 points. Finishing that way (elden) scores double.",
            "In the game, tap the tiles of a meld and tap Lay: it goes into your opening tray. Tap Open when the tray shows 101.",
          ],
        },
      ],
    },
    {
      heading: "After opening",
      blocks: [
        {
          type: "ul",
          items: [
            "Lay more melds of your kind (runs and sets, or pairs) on later turns.",
            "**Add** tiles to any run or set on the table, yours or anyone's: a red 8 goes on the end of red 5-6-7, the fourth colour completes a set.",
            "Nobody adds to pairs, and a wild tile on the table stays where it was laid.",
            "Keep one tile to throw: you finish by laying everything but one and throwing the last tile.",
          ],
        },
      ],
    },
    {
      heading: "Penalties and scoring",
      blocks: [
        {
          type: "p",
          text: "The score works like golf: **lower is better**. Each hand is added to your total, and the lowest total after the agreed number of hands wins.",
        },
        {
          type: "ul",
          items: [
            "The winner of a hand scores **−101**.",
            "Everyone else scores the **numbers left in their hand**; a wild tile left over counts **101**. A player who **never opened** scores **202**.",
            "Finishing by throwing the **okey**, or after opening with **pairs**, doubles everything (both together: four times). A player who opened with pairs pays double too.",
            "**Elden** (all tiles in one turn): the winner scores −202, everyone else 404.",
            "**Penalty 101**: throwing a wild tile, or a tile that could be added to a meld on the table.",
            "When the middle stack runs out, nobody wins the hand: everyone scores what they hold, and 202 if they never opened.",
          ],
        },
      ],
    },
    {
      heading: "Partners (eşli)",
      blocks: [
        {
          type: "p",
          text: "In the partners game the players sitting across from each other are a team: you and Pip against Hops and Shelly. Everyone is scored as usual, the winner's partner scores **0** that hand, and the team with the lower combined total wins.",
        },
      ],
    },
    {
      heading: "Tips",
      blocks: [
        {
          type: "ul",
          items: [
            "**Count before you open.** Sort your rack into melds and add them up; you'll see how far you are from 101.",
            "**High tiles open faster** but cost the most if you're stuck with them. Lay them early.",
            "**Keep the okey** for your opening, and never throw it: it's 101 points.",
            "**Look at the table before you throw.** A tile that fits any meld is a 101-point gift.",
            "**Pairs are a gamble.** Six or seven pairs open fast, but whatever is left in your hand counts double.",
          ],
        },
      ],
    },
  ],
  related: ["how-to-play-okey", "okey-strategy"],
  faq: [
    ["How many tiles do you get in 101 Okey?", "21 each, and the player who starts gets 22. The starter lays melds if they can and throws a tile without drawing."],
    ["Can you open with fewer than 101 points?", "Only if you lay all your tiles but one in the same turn and finish (elden). Otherwise you need 101 points of runs and sets, or five pairs."],
    ["Can you take the tile your neighbour threw?", "Yes, the tile the player on your left just threw, but only if you use it on the table in that same turn."],
    ["Is 101 the same as Okey?", "No. In standard Okey you finish with 14 tiles arranged in your rack and nothing is laid down. In 101 you open on the table, add to melds and score what's left in your hand."],
  ],
};

export default article;
