import type { Article } from "../types";

// Ahrefs 26 Nov 2026 (US): the hardest game 3.3K KD 67, hardest game 2.6K, hardest game in the world 2.2K; question searches
// are about hardest VIDEO games (listicles), not this kind of game, so this how-to-play is the one guide (every game gets one).
const article: Article = {
  slug: "how-to-play-hardest-game",
  game: "hardest",
  title: "How to Play The Hardest Game: Rules, Controls and Tips",
  seoTitle: "How to Play The Hardest Game: Rules and Tips to Beat Every Level | GameLake",
  description:
    "How to play The Hardest Game online: steer the red cube past the blue orbs, take every coin, use the green pads and reach the gold finish. Controls, stars and tips for all 40 levels.",
  published: "2026-11-26",
  updated: "2026-11-26",
  answer:
    "In The Hardest Game you steer a **red cube** from the green start pad to the **gold finish**. Blue orbs move on **fixed patterns**, and touching one sends you back to the **last green pad** you reached. Take **every gold coin** before the finish, because the finish stays shut until you have them all. Fails are counted, not punished: fewer fails earn more stars.",
  sections: [
    {
      heading: "The rules",
      blocks: [
        {
          type: "p",
          text: "Every level is one room seen from above. You start on the **green pad** on one side and the **gold finish** waits on the other. Between them, blue orbs slide up and down, loop round walls or spin round a centre. They never chase you and never change their timing, so a gap that opens once will open again in exactly the same way.",
        },
        {
          type: "diagram",
          diagram: { kind: "hardest", level: "first-steps", paths: true, player: [2, 6], labels: [{ x: 2, y: 11.6, text: "Start" }, { x: 18, y: 11.6, text: "Finish" }] },
          alt: "Level 1 from above: a green start pad on the left, a gold finish on the right, and four blue orbs moving up and down their dashed lanes between them.",
          caption: "Level 1, First Steps: four orbs on up-and-down lanes between the start and the finish.",
        },
        {
          type: "ul",
          items: [
            "Touch an orb and it's a **fail**: the cube goes back to the last green pad you reached.",
            "Gold **coins** must all be taken before the finish opens. A coin you took since your last pad goes back if you fail.",
            "Walls stop you, but they never hurt. Slide along them as much as you like.",
            "[Play The Hardest Game](/games/hardest-game/) and press Play on level 1. Each level you clear opens the next.",
          ],
        },
      ],
    },
    {
      heading: "Controls",
      blocks: [
        {
          type: "table",
          head: ["On", "Move", "Start the level again"],
          rows: [
            ["A computer", "Arrow keys or W A S D (hold two for a diagonal)", "R"],
            ["A phone or tablet", "Put a finger down anywhere and drag the way you want to go", "The restart button in the bar"],
          ],
        },
        {
          type: "p",
          text: "The cube moves at one steady speed and stops the moment you let go, so short taps are a good way to inch forward. A diagonal is **not faster** than a straight line: cut a corner only when it really is the shorter way. On a phone held upright the level turns so the start is at the bottom, and dragging up moves you towards the finish.",
        },
      ],
    },
    {
      heading: "Green pads and coins",
      blocks: [
        {
          type: "p",
          text: "Green pads are safe: no orb ever crosses them. Bigger levels have a green **checkpoint** in the middle. Reach it and a fail sends you back there instead of to the start. Coins work with the pads too: a coin counts as **kept** once you carry it to any green pad. Until then it is only carried, and a fail puts it back where it was.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "hardest",
            level: "the-hallway",
            paths: true,
            at: 40,
            route: [[2, 2], [17.4, 1.6], [17, 5.5], [16.6, 8.8], [9.5, 9.5], [1.6, 9.5]],
            player: [2, 2],
          },
          alt: "Level 3 from above: a lane at the top, a green checkpoint on the right and a lane at the bottom, with a red dashed route through the first coin, the checkpoint and the second coin to the gold finish.",
          caption: "Level 3, The Hallway: take the first coin, rest on the checkpoint, then take the second on the way to the finish.",
        },
        {
          type: "tip",
          text: "Take a coin, then go straight back to a green pad with it. A safe coin is worth more than a fast one.",
        },
      ],
    },
    {
      heading: "How to read the orbs",
      blocks: [
        {
          type: "p",
          text: "Every orb follows one of three patterns. Learn which one you are facing and the level stops feeling random.",
        },
        {
          type: "table",
          head: ["Pattern", "How it moves", "How to pass it"],
          rows: [
            ["Lane", "Straight there and back", "Wait beside the lane and cross just after the orb passes your spot"],
            ["Loop", "Round a wall or a square at an even speed", "Follow behind one orb, never towards it"],
            ["Wheel or ring", "Round a centre, all the orbs together", "Slip through the gap between two arms as it turns past you"],
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "hardest", level: "pinwheel", paths: true, labels: [{ x: 10, y: 0.6, text: "coin at the rim" }] },
          alt: "Level 6 from above: two arms of blue orbs turning round the middle of the room, their dashed circles, and coins at the centre and at the top of the outer circle.",
          caption: "Level 6, Pinwheel: the arms turn together, so the gaps between them come round on a steady beat.",
        },
        {
          type: "p",
          text: "On a wheel the orbs near the centre move slowly and the outer ones fast. The **middle of a wheel is often the safest spot** in the level, which is why a coin likes to sit there.",
        },
      ],
    },
    {
      heading: "Tips to beat the hard levels",
      blocks: [
        {
          type: "ul",
          items: [
            "**Watch one full cycle before you move.** Stand on the pad and count the beat of the orbs nearest you.",
            "**Move in short steps.** You stop the moment you let go, so stepping into a safe pocket and waiting is often better than one long dash.",
            "**Follow an orb, don't meet it.** Walking a step behind an orb on its own lane is the safest place there is.",
            "**Use the ghost cubes.** Every fail leaves a red ghost cube where it happened. A cluster of them shows exactly where your timing is off.",
            "**Clear the coins in the order that keeps you near a pad.** Back to safety first, then the next coin.",
            "**Stuck?** Tap Hops' face for Teach me: his ghost runs the level beside you. Follow it once, then try alone. A run with Teach me doesn't count on the leaderboard.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "hardest",
            level: "crossfire-lanes",
            paths: true,
            at: 30,
            marks: [[6.4, 5.2], [6.6, 6.1], [6.5, 7], [10.4, 4.4]],
            player: [5.5, 6],
          },
          alt: "Level 2 from above: six lanes of orbs, the red cube waiting beside the second lane, and red dashed ghost cubes where earlier tries failed in that lane.",
          caption: "Ghost cubes piled up in one lane: that's the crossing to time better.",
        },
      ],
    },
    {
      heading: "Four worlds, forty levels",
      blocks: [
        {
          type: "table",
          head: ["World", "Levels", "What's new"],
          rows: [
            ["1 · Patrol", "1–10", "Lanes of orbs, the first checkpoint and coins, and the first spinning wheel"],
            ["2 · Clockwork", "11–20", "Windmills, gears, spirals, rings and a big four-spoke wheel"],
            ["3 · Labyrinth", "21–30", "Walls and corridors with guards on patrol, ending in a full maze"],
            ["4 · Storm", "31–40", "Faster and busier: diagonal hailstones, a lightning zigzag and everything at once"],
          ],
        },
        {
          type: "p",
          text: "A level clears with **3 stars** when you make no fails, **2 stars** with up to three fails and 1 star otherwise. The leaderboard counts your stars over every level, so going back to a cleared level for a cleaner run moves you up.",
        },
      ],
    },
  ],
  faq: [
    ["Is The Hardest Game fair?", "Yes. The orbs move on fixed patterns that depend only on time, never on where you are. Every level was cleared by a test player that keeps a wide berth round the orbs and is allowed to be a little early or late on every move."],
    ["What happens when I touch an orb?", "It counts as one fail and you go back to the last green pad you reached. Coins you took since that pad go back too. Nothing else is lost."],
    ["How many levels are there?", "Forty, in four worlds of ten: Patrol, Clockwork, Labyrinth and Storm. Clearing a level opens the next."],
    ["Is this the World's Hardest Game?", "No, it's GameLake's own game in the same spirit: a square, moving dangers, coins and a safe zone. Its levels, look and Teach me are all its own."],
    ["Can I play The Hardest Game on my phone?", "Yes. Hold the phone upright and drag anywhere on the screen to steer. The level turns so the start is at the bottom."],
    ["Is The Hardest Game free?", "Yes. It plays in the browser with no download and no sign-up. Make an account only if you want your stars on the leaderboard."],
  ],
  related: ["dinosaur-game-high-score-tips", "brick-breaker-tips", "asteroid-game-tips"],
};

export default article;
