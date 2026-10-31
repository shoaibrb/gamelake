import type { Article } from "../types";

/** A zigzag route across whole rows, from `from` (a row the head is on) for `rows` rows. */
function zigzag(startX: number, row: number, dir: 1 | -1, rows: number) {
  const out: string[] = [];
  let x = startX;
  let d = dir;
  for (let y = row; y < row + rows; y++) {
    while (x >= 0 && x <= 14) {
      out.push(`${x},${y}`);
      x += d;
    }
    x -= d;
    d = d === 1 ? -1 : 1;
    if (y + 1 < row + rows) out.push(`${x},${y + 1}`);
    x += d;
  }
  return out;
}

const article: Article = {
  slug: "how-to-beat-the-snake-game",
  game: "snake",
  title: "How to Beat the Snake Game: Tips for a High Score",
  seoTitle: "How to Beat the Snake Game: High Score Tips | GameLake",
  description:
    "How to beat Snake and set a high score: hug the edges, turn early, never enter a pocket smaller than your body, follow your tail and use combos.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "You beat Snake by growing longer and scoring more before you crash, and a perfect game fills the whole board. Keep to the **edges** and leave the middle open, **turn early** rather than at the last square, never steer into a **pocket smaller than your body**, and when you're long, **follow your tail**. On GameLake, eating quickly builds a combo up to ×5.",
  sections: [
    {
      heading: "What counts as beating Snake?",
      blocks: [
        {
          type: "p",
          text: "Snake has no last level. Every run ends when the snake crashes, so beating it means beating a target: your best score, a length goal, or the ultimate one, filling every square of the board.",
        },
        {
          type: "p",
          text: "On GameLake the snake starts 3 squares long on a 15×15 board. Reach a length of **10** and the run counts as a win (one star); **18** earns two stars and **30** earns three. A perfect game would fill all 225 squares.",
        },
      ],
    },
    {
      heading: "How scoring works on GameLake",
      blocks: [
        {
          type: "table",
          head: ["Food", "Points", "Growth"],
          rows: [
            ["Apple or berry", "10", "+1 square"],
            [
              "Golden lotus",
              "50",
              "+3 squares (it fades after about 7 seconds)",
            ],
          ],
        },
        {
          type: "p",
          text: "Points are then multiplied twice. The speed multiplies them by **×1 on Easy, ×2 on Medium and ×3 on Hard**. And if you eat again within **3.5 seconds** of your last bite, your combo goes up by one, to a maximum of **×5**. A golden lotus on Hard at a ×5 combo is worth 50 × 3 × 5 = **750 points**, as much as 75 plain apples on Easy.",
        },
        {
          type: "table",
          head: ["Speed", "Moves per second at the start", "Edges"],
          rows: [
            ["Easy", "about 7", "Wrap around"],
            ["Medium", "about 9", "Wrap around"],
            ["Hard", "about 12", "Solid walls"],
          ],
          caption:
            "The snake also speeds up a little for every 5 squares it grows.",
        },
      ],
    },
    {
      heading: "Tip 1: Hug the edges and keep the middle open",
      blocks: [
        {
          type: "p",
          text: "Most crashes happen when the snake's own body chops the board into small spaces. If you travel along the edges and come back to them after each bite, your body lies along the outside and the middle stays one big open area. Food always appears on an empty square, so dart in for it and head back out.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 15,
            rows: 15,
            walls: true,
            body: [
              "0,9",
              "0,10",
              "0,11",
              "0,12",
              "0,13",
              "0,14",
              "1,14",
              "2,14",
              "3,14",
              "4,14",
              "5,14",
              "6,14",
              "7,14",
              "8,14",
              "9,14",
              "10,14",
            ],
            food: [
              { at: "6,4", kind: "apple" },
              { at: "11,8", kind: "berry" },
            ],
            path: [
              "0,8",
              "0,7",
              "0,6",
              "0,5",
              "0,4",
              "1,4",
              "2,4",
              "3,4",
              "4,4",
              "5,4",
              "6,4",
            ],
          },
          alt: "A 15 by 15 board with walls. The snake lies along the bottom edge and up the left edge, head pointing up. A dotted line runs up the left edge and then across to an apple near the top middle. The middle of the board is empty.",
          caption:
            "The body lines the edges, so the middle stays open. Plan the turn toward the apple a few squares early.",
        },
      ],
    },
    {
      heading: "Tip 2: Turn early, not at the food",
      blocks: [
        {
          type: "p",
          text: "At speed, the last square before a wall or your body is the worst place to decide where to go. Pick your route while you're still a few squares away: which row or column you'll turn into, and which way you'll go after the bite.",
        },
        {
          type: "p",
          text: "For a quick U-turn, press the two turns one right after the other (for example up, then left). GameLake remembers up to three turns in order, so a fast double tap becomes a clean U-turn instead of a crash. A turn straight back into your own neck is ignored.",
        },
      ],
    },
    {
      heading: "Tip 3: Never enter a pocket smaller than your body",
      blocks: [
        {
          type: "p",
          text: "This is the rule that decides long runs. Before you turn into an enclosed space, roughly count its squares. If the space is smaller than your snake, you'll run out of room before your tail moves out of the way to open an exit. Turn the other way, even if the food is in the pocket.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 10,
            rows: 10,
            walls: true,
            body: [
              "9,6",
              "8,6",
              "7,6",
              "6,6",
              "5,6",
              "5,7",
              "5,8",
              "5,9",
              "4,9",
              "3,9",
              "2,9",
              "1,9",
              "0,9",
              "0,8",
              "0,7",
              "0,6",
              "0,5",
              "0,4",
              "0,3",
              "0,2",
              "1,2",
              "2,2",
              "3,2",
              "4,2",
            ],
            danger: ["9,7"],
            path: ["9,5", "9,4", "9,3"],
          },
          alt: "A 10 by 10 board with walls. A 24-square snake runs from the top left down the left edge, along the bottom, and up and across so that its head sits at the right wall. Below the head is a closed pocket of 12 empty squares in the bottom-right corner, ringed in orange at its entrance. A dotted line shows the head turning up instead.",
          caption:
            "A 24-square snake can't survive in a 12-square pocket: its tail can't clear an exit in time. Turn up.",
        },
      ],
    },
    {
      heading: "Tip 4: Follow your tail when you're long",
      blocks: [
        {
          type: "p",
          text: "Your tail is the one part of the snake that always moves away. On GameLake you can even move into the square your tail is leaving, because it's free by the time your head arrives (unless you've just eaten, when the tail stays put for a step while you grow). When you're boxed in, chasing your tail buys time until the space opens up again.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 10,
            rows: 10,
            body: [
              "4,4",
              "4,5",
              "4,6",
              "5,6",
              "6,6",
              "6,5",
              "6,4",
              "6,3",
              "5,3",
              "4,3",
            ],
            path: ["4,3", "5,3", "6,3"],
            food: [{ at: "8,1", kind: "berry" }],
          },
          alt: "A 10-square snake curled into a small loop, with its head pointing up at the square holding its own tail tip. A dotted line follows the tail around the loop.",
          caption:
            "Moving into the square your tail is leaving is safe, so a tight loop can circle while you wait for an opening.",
        },
      ],
    },
    {
      heading: "Tip 5: Use the edges on Easy and Medium",
      blocks: [
        {
          type: "p",
          text: "On Easy and Medium there are no walls: leave one side and you come back in on the opposite side. That turns the board into a loop and gives you shortcuts. Food near the right edge may be closer by going left through the wall. Remember your body wraps too, so check the far side before you go through.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 10,
            rows: 10,
            body: ["1,4", "0,4", "9,4", "8,4", "7,4", "7,5", "7,6"],
            food: [{ at: "3,4", kind: "apple" }],
            path: ["2,4", "3,4"],
          },
          alt: "A 10 by 10 board with no walls. The snake's head is near the left edge and the rest of its body continues on the right edge, because it has just passed through the side of the board. An apple is two squares ahead of the head.",
          caption:
            "Wrap-around: the snake left through the right edge and came back in on the left, right next to the apple.",
        },
      ],
    },
    {
      heading: "Tip 6: Chase the lotus only on a clear path",
      blocks: [
        {
          type: "p",
          text: "A golden lotus sometimes appears after you eat. It's worth five apples, grows you by three and keeps your combo going, but it fades after about seven seconds. Go for it when the route is open. Squeezing through a gap to reach it is the classic way to throw away a long run, especially since it makes you three squares longer at once.",
        },
      ],
    },
    {
      heading: "The zigzag route for a near-perfect game",
      blocks: [
        {
          type: "p",
          text: "Very long snakes need a fixed route. The safest one sweeps the board in rows, back and forth like mowing a lawn, so the body always lies in neat parallel lines and there's never a pocket to fall into. It's slow, so you'll lose combos, but it's how the longest runs are played.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "snake",
            cols: 15,
            rows: 15,
            walls: true,
            body: [
              "9,1",
              "10,1",
              "11,1",
              "12,1",
              "13,1",
              "14,1",
              "14,0",
              "13,0",
              "12,0",
              "11,0",
              "10,0",
              "9,0",
              "8,0",
              "7,0",
              "6,0",
            ],
            food: [{ at: "4,5", kind: "apple" }],
            path: zigzag(8, 1, -1, 5),
          },
          alt: "A 15 by 15 board with walls. The snake runs right along the top row, then turns down and back left along the second row. A dotted line continues the back-and-forth pattern across the next rows.",
          caption:
            "Mowing the lawn: whole rows back and forth, so the body never leaves a gap you could get trapped in.",
        },
        {
          type: "p",
          text: "One catch on Hard: the 15×15 board has an odd number of squares, and a closed loop on a grid always visits an even number. So no loop can cover all 225 squares, and the very end of a perfect game always needs a step off the pattern.",
        },
      ],
    },
    {
      heading: "Controls and other small edges",
      blocks: [
        {
          type: "ul",
          items: [
            "**Steer** by swiping on the board, with the arrow keys or W, A, S, D, or with the on-screen pad.",
            "**Pause** with the pause button or the Space bar. The game also pauses by itself if you switch tabs.",
            "**Start on Easy.** Slower steps and wrap-around edges are the best place to learn the edge and tail habits before Hard's walls.",
            "Your best score is saved for each speed, so compare like with like.",
          ],
        },
        {
          type: "p",
          text: "Curious where the game came from? Read [the history of the Snake game](/guides/snake-game-history/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Can you actually beat the Snake game?",
      "Only by filling the whole board, which is extremely hard. Most players aim to beat their own high score or a length goal instead. On GameLake, length 10 counts as a win.",
    ],
    [
      "What is the best strategy in Snake?",
      "Keep to the edges, leave the middle open, plan turns early, never enter a space smaller than your body, and follow your tail when you're long.",
    ],
    [
      "How do you get a high score in Snake on GameLake?",
      "Play Medium or Hard for the ×2 or ×3 multiplier, eat food within 3.5 seconds of each other to build a combo up to ×5, and grab golden lotus flowers when the path is clear.",
    ],
    [
      "Can the snake go through walls?",
      "On Easy and Medium, yes: it wraps around to the other side. On Hard the edges are solid walls and hitting one ends the run.",
    ],
    [
      "Can the snake turn back on itself?",
      "No. A turn straight back the way you came is ignored, so you can't crash into your neck by pressing the wrong way.",
    ],
  ],
  related: ["snake-game-history", "how-to-win-2048", "bubble-shooter-tips"],
};

export default article;
