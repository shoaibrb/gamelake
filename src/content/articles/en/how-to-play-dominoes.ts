import type { Article } from "../types";

const article: Article = {
  slug: "how-to-play-dominoes",
  game: "dominoes",
  title: "How to Play Dominoes: Rules for Beginners",
  seoTitle: "How to Play Dominoes: Rules for Beginners | GameLake",
  description:
    "Learn how to play dominoes: 7 tiles each, matching ends, doubles, drawing from the boneyard, scoring the pips left and playing to 100, plus beginner tips.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "To play dominoes, shuffle the 28 tiles of a double-six set face down and take **7 each** (with 2 players). The highest double starts, then players take turns adding a tile whose number **matches an open end** of the line. If you can't play, you draw from the boneyard (or pass, in the Block game). The first player to empty their hand scores the **pips left in the other hands**, and the first to **100 points** wins.",
  sections: [
    {
      heading: "What you need: the double-six set",
      blocks: [
        {
          type: "p",
          text: "The classic set is the **double-six**: 28 rectangular tiles, each split into two halves showing 0 to 6 dots, called **pips**. Every pair of numbers appears exactly once, from 0-0 (a double blank) to 6-6. Seven of the tiles are **doubles**, with the same number on both halves. Add up every tile and the set holds 168 pips.",
        },
        {
          type: "p",
          text: "A few words you'll hear a lot:",
        },
        {
          type: "ul",
          items: [
            "**Boneyard**: the face-down pile of tiles nobody has taken yet.",
            "**Line of play**: the chain of tiles on the table.",
            "**Open ends**: the two numbers at the ends of the line. They're the only places you can play.",
            "**Domino!**: what you say when you play your last tile.",
          ],
        },
      ],
    },
    {
      heading: "Setting up: how many tiles each player takes",
      blocks: [
        {
          type: "p",
          text: "Turn all 28 tiles face down and mix them around. Each player then takes their tiles and stands them on edge so only they can see the pips. Whatever is left becomes the boneyard.",
        },
        {
          type: "table",
          head: ["Players", "Tiles each", "Left in the boneyard"],
          rows: [
            ["2", "7", "14"],
            ["3", "5 (usually)", "13"],
            ["4", "5 (usually)", "8"],
          ],
          caption:
            "Seven tiles each is standard for two players. Rule books differ for three or four, with some dealing 6 or 7, so agree before you start.",
        },
        {
          type: "p",
          text: "Four players can also play as two teams of two, with partners sitting opposite each other. Everything below works the same way.",
        },
      ],
    },
    {
      heading: "Who goes first",
      blocks: [
        {
          type: "p",
          text: "The player holding the **highest double** starts by putting it face up in the middle of the table: 6-6 if someone has it, otherwise 5-5, then 4-4 and so on. Play then moves around the table to the left.",
        },
        {
          type: "p",
          text: "With two players, 14 tiles stay in the boneyard, so sometimes nobody holds a double at all. House rules handle that in different ways: some reshuffle, some let the heaviest tile start, and some simply draw a tile each to decide who leads. On GameLake the heaviest tile starts.",
        },
      ],
    },
    {
      heading: "How to play: matching the ends",
      blocks: [
        {
          type: "p",
          text: "On your turn, play **one tile** that has a number matching one of the two open ends. Put it end to end so the matching halves touch. The tile's other half becomes the new open end.",
        },
        {
          type: "p",
          text: "**Doubles are played crosswise**, across the line instead of along it. A double doesn't change the number at that end: play the 2-2 on a 2, and the end is still a 2.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            line: [
              [4, 6],
              [6, 6],
              [6, 2],
              [2, 2],
              [2, 5],
            ],
            ends: true,
            hand: [
              [5, 1],
              [4, 0],
              [3, 1],
            ],
            fits: [0, 1],
            handLabel: "Your hand",
          },
          alt: "A line of dominoes: 4-6, the 6-6 double laid crosswise, 6-2, the 2-2 double laid crosswise, then 2-5. Lime circles mark the open ends, 4 on the left and 5 on the right. Below, a hand of three tiles: 5-1 and 4-0 are ringed in lime, 3-1 is not.",
          caption:
            "The game opened with the 6-6, and every touching half matches. The open ends are 4 and 5, so the 5-1 fits on the right and the 4-0 on the left. The 3-1 can't be played yet.",
        },
      ],
    },
    {
      heading: "When you can't play: Draw or Block",
      blocks: [
        {
          type: "p",
          text: "Sooner or later you won't have a tile that matches either end. What happens next depends on which game you're playing.",
        },
        {
          type: "ul",
          items: [
            "**Draw game**: take tiles from the boneyard one at a time until you get one you can play, then play it. If the boneyard is empty, you pass. (Some rule books leave the last two tiles in the boneyard and never draw them.)",
            "**Block game**: there's no drawing at all. The boneyard stays face down for the whole round, and if you can't play, you simply pass.",
          ],
        },
        {
          type: "p",
          text: "The Draw game is friendlier for beginners because you're rarely stuck for long. The Block game is tighter: every pass hands your opponent a free turn, so cutting off their numbers matters much more.",
        },
      ],
    },
    {
      heading: "Scoring and winning",
      blocks: [
        {
          type: "p",
          text: "A round ends in one of two ways:",
        },
        {
          type: "ol",
          items: [
            "**Someone goes out.** The first player to play their last tile wins the round and scores the total pips left in the other players' hands.",
            "**The game is blocked.** Nobody can play (and in the Draw game, the boneyard can't help). Everyone counts the pips in their hand, and the **lowest total wins**. If the lowest totals are tied, nobody scores that round.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            hand: [
              [6, 5],
              [3, 1],
              [2, 0],
            ],
            handLabel: "Hops' hand: 11 + 4 + 2 = 17 pips",
          },
          alt: "Three dominoes left in a hand: 6-5, 3-1 and 2-0, adding up to 17 pips.",
          caption:
            "You went out first and Hops is left holding these three tiles, so you score 17 points. Most of that comes from the 6-5 he never got rid of.",
        },
        {
          type: "p",
          text: "Keep playing rounds and add up the points. The usual target is **100 points** for two players. Rule books vary on the details: some give the winner of a blocked round the difference between the two hands rather than the whole loser's hand, and three- or four-player games often play to 61.",
        },
      ],
    },
    {
      heading: "How to play dominoes with 2 players on GameLake",
      blocks: [
        {
          type: "p",
          text: "[GameLake's dominoes](/games/dominoes/) is a two-player game: you against Hops the turtle. You each get 7 tiles from a double-six set and the other 14 form the boneyard. The highest double starts, or the heaviest tile if neither of you has one.",
        },
        {
          type: "ul",
          items: [
            "**Draw or Block.** Draw rules are on by default. Tap the rules button to switch to Block, where you pass instead of drawing.",
            "**Easy, Medium or Hard.** Easy plays to 50 points; Medium and Hard play to 100. Hard Hops remembers which numbers you couldn't play on.",
            "**Playing a tile.** Tiles that fit lift up in your hand. Tap one or drag it to an end; if it fits both ends, tap the end you want.",
            "**Scoring.** Go out first and you score the pips in Hops' hand. In a blocked round the lighter hand wins and scores the other hand's pips, and a tie scores nothing.",
            "**Teach me.** Stuck? Press Teach me and Hops highlights a good tile and explains why, for example that it gets rid of a heavy tile or leaves him a number he can't match.",
          ],
        },
      ],
    },
    {
      heading: "Beginner strategy tips",
      blocks: [
        {
          type: "h3",
          text: "1. Dump heavy tiles early",
        },
        {
          type: "p",
          text: "If your opponent goes out first, every pip in your hand counts for them. Tiles like 6-6, 6-5 and 5-5 are expensive to be caught with, so play them while you can, all else being equal.",
        },
        {
          type: "h3",
          text: "2. Don't sit on your doubles",
        },
        {
          type: "p",
          text: "A normal tile can match two different numbers, but a double only matches one. That makes doubles the tiles most likely to get stuck in your hand. Play them when the chance comes.",
        },
        {
          type: "h3",
          text: "3. Keep a mix of numbers",
        },
        {
          type: "p",
          text: "The more different numbers you hold, the more likely you are to match whatever end your opponent leaves. If you have two tiles to choose from, think about what each one leaves in your hand, not just what it puts on the table.",
        },
        {
          type: "h3",
          text: "4. Make the ends your numbers",
        },
        {
          type: "p",
          text: "If you hold three or four tiles with a 3 on them, try to leave a 3 as an open end. You'll be able to keep answering it, and your opponent is less likely to have one.",
        },
        {
          type: "h3",
          text: "5. Watch when your opponent draws or passes",
        },
        {
          type: "tip",
          text: "When your opponent draws or passes, they had **no tile matching either end** at that moment. Try to leave those numbers open again so they have to draw or pass once more.",
        },
      ],
    },
    {
      heading: "Other domino games",
      blocks: [
        {
          type: "p",
          text: "The Draw and Block games above are the classic starting point, but the same tiles are used for many others. **Mexican Train** uses bigger sets and gives every player their own train of tiles, and **All Fives** (also called Muggins) scores points during play whenever the ends add up to a multiple of five. Once you're comfortable with matching ends and counting pips, they're easy to pick up.",
        },
      ],
    },
  ],
  faq: [
    [
      "How many dominoes does each player get?",
      "With two players, each takes 7 tiles from a double-six set and the other 14 form the boneyard. With three or four players most rules deal 5 each, though some deal 6 or 7, so agree before you start.",
    ],
    [
      "Who goes first in dominoes?",
      "The player with the highest double, starting with the 6-6, sets it down first. If nobody has a double, house rules differ; on GameLake the heaviest tile starts.",
    ],
    [
      "What do you do if you can't play a domino?",
      "In the Draw game you take tiles from the boneyard until one fits, and pass only when the boneyard is empty. In the Block game you just pass.",
    ],
    [
      "How do you score in dominoes?",
      "The player who goes out first scores the pips (dots) left in the other players' hands. If the game is blocked, the lightest hand wins the round. The first player to reach the target, usually 100, wins.",
    ],
    [
      "How are doubles played in dominoes?",
      "Doubles are placed crosswise across the line. They don't change the number at that end, so after a 4-4 the open end is still a 4.",
    ],
    [
      "Can you play dominoes with 2 players?",
      "Yes. Two players is the classic game: 7 tiles each, 14 in the boneyard, first to 100. On GameLake you can play one-on-one against Hops the turtle for free.",
    ],
  ],
  related: ["how-to-play-ludo", "how-to-play-checkers", "how-to-win-connect-4"],
};

export default article;
