import type { Article } from "../types";

const article: Article = {
  slug: "how-to-play-okey",
  game: "okey",
  title: "How to Play Okey: Rules of the Turkish Tile Game",
  seoTitle: "How to Play Okey: Rules, Okey Tile and Scoring | GameLake",
  description:
    "Okey rules for beginners: the 106 tiles, the indicator and the wild okey, the deal, drawing and throwing, runs, groups, seven pairs, finishing and scoring.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Okey is a Turkish tile game for **four players** with **106 tiles**: the numbers 1 to 13 in four colours, two of each, plus two false jokers. Each player gets 14 tiles (the starter 15). On your turn you **take a tile** from the middle or the one your left-hand neighbour just threw, then **throw one**. The first player to arrange **14 tiles into runs and groups**, or into **seven pairs**, wins the hand. The **okey**, the tile one higher than the face-up indicator, is wild.",
  sections: [
    {
      heading: "The tiles",
      blocks: [
        {
          type: "p",
          text: "An Okey set has **106 tiles**: the numbers **1 to 13** in **four colours** (red, yellow, blue and black), **two of each**, which makes 104, plus **two false jokers** (sahte okey). Players sit round a table with a rack (ıstaka) each.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            rows: [
              { label: "Red", tiles: ["r1", "r2", "r3", "r4", "r5", "r6", "r7"] },
              { label: "Yellow", tiles: ["y1", "y2", "y3", "y4", "y5", "y6", "y7"] },
              { label: "Blue", tiles: ["b1", "b2", "b3", "b4", "b5", "b6", "b7"] },
              { label: "Black", tiles: ["k1", "k2", "k3", "k4", "k5", "k6", "k7"] },
              { label: "False jokers", tiles: ["J", "J"] },
            ],
          },
          alt: "Okey tiles 1 to 7 in each of the four colours: red with a dot, yellow with a triangle, blue with a square and black with a diamond, and below them two false joker tiles with a green star.",
          caption: "Four colours from 1 to 13 (1 to 7 shown), two of every tile, and two false jokers.",
        },
      ],
    },
    {
      heading: "The indicator and the okey",
      blocks: [
        {
          type: "p",
          text: "After the deal, one tile is turned face up: the **indicator** (gösterge). The tile **one higher in the same colour** is the **okey** for this hand, and both copies of it are **wild**: they can stand for any tile you need. After 13 comes 1, so if the indicator is a black 13, the okey is the black 1.",
        },
        {
          type: "diagram",
          diagram: { kind: "okey", indicator: "y7", okey: "y8", rows: [{ tiles: ["b4", "b5", "y8", "b7"], sets: [[0, 3]] }], wild: ["0,2"] },
          alt: "The indicator, a yellow 7, with an arrow to the okey, a yellow 8 ringed in gold. Below, a run of blue 4, blue 5, the yellow 8 standing in as a blue 6, and blue 7, underlined in lime.",
          caption: "Indicator yellow 7, so the yellow 8 is the okey. Here it plays as the missing blue 6.",
        },
        {
          type: "p",
          text: "The two **false jokers** are not wild: each one stands for the **okey's own number and colour**. With a yellow 8 as the okey, a false joker is simply a yellow 8.",
        },
      ],
    },
    {
      heading: "The deal",
      blocks: [
        {
          type: "p",
          text: "All tiles are shuffled face down and built into stacks. The starting player gets **15 tiles** and everyone else **14**. The remaining tiles form the middle stack. The starter begins by **throwing** one tile, so they also have 14.",
        },
      ],
    },
    {
      heading: "A turn: take one, throw one",
      blocks: [
        {
          type: "ol",
          items: [
            "**Take a tile**: either the top tile of the middle stack, or the tile the player on your **left** has just thrown.",
            "**Arrange your rack.** Group your tiles into sets as you go.",
            "**Throw one tile** face up to your right. The next player may take it.",
          ],
        },
        {
          type: "p",
          text: "Play goes round to the **right** (counter-clockwise), as is the custom in Turkey. You always end your turn with 14 tiles.",
        },
      ],
    },
    {
      heading: "Runs, groups and pairs",
      blocks: [
        {
          type: "ul",
          items: [
            "**Run (seri):** 3 or more tiles of **one colour in a row**, like red 4-5-6. A 1 may follow a 13 (12-13-1), but a run can't go round the corner (13-1-2 isn't allowed).",
            "**Group (per):** 3 or 4 tiles of the **same number in different colours**, like red 9, blue 9, black 9. Two tiles of the same colour can't be in one group.",
            "**Seven pairs (çift):** instead of runs and groups, you may finish with **seven pairs** of identical tiles.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            rows: [
              { label: "Run", tiles: ["r4", "r5", "r6", "r7"], sets: [[0, 3]] },
              { label: "Run (13-1)", tiles: ["b12", "b13", "b1"], sets: [[0, 2]] },
              { label: "Group", tiles: ["r9", "b9", "k9"], sets: [[0, 2]] },
              { label: "Not a group", tiles: ["y3", "y3", "k3"] },
            ],
            warn: ["3,0", "3,1"],
          },
          alt: "Four rows. A run of red 4, 5, 6, 7. A run of blue 12, 13, 1. A group of red, blue and black 9s. And yellow 3, yellow 3, black 3, with the two yellow 3s ringed in orange.",
          caption: "Runs are one colour in a row; groups are one number in different colours. Two yellow 3s can't share a group.",
        },
      ],
    },
    {
      heading: "Finishing the hand",
      blocks: [
        {
          type: "p",
          text: "When, after taking a tile, your **14 tiles all fit into sets** (or seven pairs), lay your 15th tile face down on the middle stack and show your rack: you've **finished** (bitirmek) and won the hand.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "okey",
            indicator: "k10",
            okey: "k11",
            rows: [
              { tiles: ["r3", "r4", "r5", "", "y7", "b7", "k7", "r7"], sets: [[0, 2], [4, 7]] },
              { tiles: ["b10", "k11", "b12", "b13", "", "k1", "k2", "k3"], sets: [[0, 3], [5, 7]], note: "✓" },
            ],
            wild: ["1,1"],
          },
          alt: "A finished rack with the indicator black 10 and the okey black 11. Top row: red 3-4-5 and four 7s in four colours. Bottom row: blue 10, the black 11 okey standing in for a blue 11, blue 12, blue 13, then black 1-2-3. Every set is underlined.",
          caption: "Fourteen tiles in four sets, with the okey filling the gap in the blue run. Time to finish.",
        },
        {
          type: "p",
          text: "If the middle stack runs out before anyone finishes, the hand is a draw and nobody loses points.",
        },
      ],
    },
    {
      heading: "Scoring",
      blocks: [
        {
          type: "p",
          text: "Okey is scored in many ways in different cafés. The common points game, used on GameLake, works like this:",
        },
        {
          type: "table",
          head: ["What happened", "Every other player loses"],
          rows: [
            ["A normal finish", "2 points"],
            ["Finishing by throwing the okey", "4 points"],
            ["Finishing with seven pairs", "4 points"],
            ["Seven pairs and throwing the okey", "8 points"],
            ["Showing the indicator's twin on your first turn", "1 point"],
          ],
          caption: "Everyone starts with 20 points (10 in a short game).",
        },
        {
          type: "p",
          text: "The game ends when someone reaches **0**, and the player with the **highest score** wins.",
        },
      ],
    },
    {
      heading: "Showing the indicator",
      blocks: [
        {
          type: "p",
          text: "If you hold the **other copy of the indicator tile**, you may show it on your **first turn**, and every other player loses 1 point. After your first turn it's too late.",
        },
      ],
    },
    {
      heading: "Play Okey online",
      blocks: [
        {
          type: "p",
          text: "[Okey on GameLake](/games/okey/) puts you at a table with Hops the turtle and his pond friends Pip and Shelly, at three levels. Tap **Runs**, **Groups** or **Pairs** to sort your rack, drag tiles to arrange them, and press **Teach me** to have Hops point at the tile to take or throw. You can also invite up to three friends online. Our [Okey strategy guide](/guides/okey-strategy/) covers how to win more hands.",
        },
      ],
    },
  ],
  faq: [
    [
      "How many tiles are in Okey?",
      "106: the numbers 1 to 13 in four colours, two of each (104), plus two false jokers.",
    ],
    [
      "How do you find the okey tile?",
      "Look at the face-up indicator. The okey is the tile one higher in the same colour; after 13 comes 1. Both copies of the okey are wild.",
    ],
    [
      "What is the false joker in Okey?",
      "A tile with a star or clover that stands for the okey's own number and colour. It is not wild.",
    ],
    [
      "Can 13 and 1 be in the same run?",
      "Yes, 12-13-1 is a run. But a run can't wrap round: 13-1-2 is not allowed.",
    ],
    [
      "How many tiles do you need to finish in Okey?",
      "Fourteen tiles in runs and groups (or seven pairs), plus a fifteenth tile that you lay on the middle to finish.",
    ],
    [
      "Is Okey the same as 101 Okey?",
      "No. In 101 Okey you lay sets on the table once they add up to 101 points. Standard Okey is won by completing your whole rack.",
    ],
  ],
  related: ["okey-strategy", "how-to-play-dominoes", "how-to-play-mahjong-solitaire"],
};

export default article;
