import type { Article } from "../types";

/** A wall with one open column: the classic chance to get the pearl above the bricks. */
const gap = [
  "............",
  "aaaaaaaaa.aa",
  "bbbbbbbbb.bb",
  "ccccccccc.cc",
  "ddddddddd.dd",
  "eeeeeeeee.ee",
];

const article: Article = {
  slug: "brick-breaker-tips",
  game: "brickbreaker",
  title: "Brick Breaker Tips: How to Aim and Clear Levels Fast",
  seoTitle: "Brick Breaker Tips: Aim the Ball, Clear Levels | GameLake",
  description:
    "Brick Breaker tips that work: aim with the ends of the paddle, tunnel above the bricks, build combos, use power-ups well and finish the last bricks fast.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "To get good at Brick Breaker, **aim with the paddle**: the middle sends the ball straight up and the ends send it off at a steep angle. Use that to **open a gap and get the ball above the bricks**, where it breaks many of them on its own. Keep your eyes on the ball rather than on power-ups, and save steep shots from the ends for the last few bricks.",
  sections: [
    {
      heading: "1. Aim with the paddle, not with luck",
      blocks: [
        {
          type: "p",
          text: "Every brick breaker game lets you steer the ball through the paddle. On GameLake, the spot where the pearl lands on the log decides its new direction: the middle sends it almost straight up, halfway out gives a gentle lean, and the very end gives the steepest angle, about 62 degrees from straight up.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: [],
            zones: true,
            from: 200,
            to: 300,
            maxWidth: 360,
          },
          alt: "The log paddle with five arrows rising from it: straight up from the middle, leaning a little from halfway along and leaning steeply from each end.",
          caption:
            "The middle of the log sends the pearl straight up; the ends send it out to the sides.",
        },
        {
          type: "p",
          text: "So when you want the ball to go left, catch it with the **left** part of the paddle; to go right, catch it with the **right** part. Move a moment early and let the ball land where you want instead of chasing it at the last second, which nearly always ends in a middle hit.",
        },
        {
          type: "tip",
          text: "Hard to picture? Turn on **Teach me** and Hops draws the whole thing for you: where the pearl will land, a faint log showing where to catch it, and the line it will take to the brick he picked. Coached runs are practice and don't count on the leaderboard.",
        },
      ],
    },
    {
      heading: "2. Tunnel through and get the ball above the bricks",
      blocks: [
        {
          type: "p",
          text: "The single best thing that can happen in a brick breaker level is the ball getting **behind** the wall. Up there it bounces between the ceiling and the backs of the bricks, breaking one after another without coming back to you. That's also how you build the biggest combos.",
        },
        {
          type: "p",
          text: "To get there, pick one column (usually near a side wall, where it's easy to aim) and keep hitting it until it's open all the way up. Then send the ball up that tunnel with a steep shot from the end of the paddle.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: gap,
            paddle: 200,
            shot: { u: 0.4, seconds: 4 },
            maxWidth: 340,
          },
          alt: "Five rows of shells with one open column near the right side. A dotted line goes up from the log, off the right wall, through the open column and then zigzags along the top, with many top-row shells faded where it broke them.",
          caption:
            "Traced with the game's own physics: one shot up the open column, and the pearl breaks its way along the back of the wall (faded shells are broken).",
        },
      ],
    },
    {
      heading: "3. Build combos for big scores",
      blocks: [
        {
          type: "p",
          text: "Points multiply while the ball keeps breaking bricks without touching your paddle. On GameLake each brick adds one to the combo: the 4th to 6th bricks score ×2, the 7th to 9th ×3, and from the 13th on every brick scores ×5. A tunnel shot like the one above is worth far more than the same bricks broken one by one.",
        },
        {
          type: "ul",
          items: [
            "Break the **tough bricks** (stones and ice) during a combo when you can: an ice block is worth 40 points, so ×5 makes it 200.",
            "**Three pearls** is a combo machine. Several pearls break bricks while the combo climbs, and the combo only resets when one of them touches the log.",
            "The **Laser turtle** zaps count too: every brick it breaks adds to the combo.",
          ],
        },
      ],
    },
    {
      heading: "4. Use power-ups, but never chase them",
      blocks: [
        {
          type: "p",
          text: "Losing a life costs more than any power-up gives you, and losing a life also switches off every power-up you have. So the rule is simple: **the ball comes first**. Only go for a falling bubble when the ball is high up and heading away from you.",
        },
        {
          type: "table",
          head: ["Power-up", "Best use"],
          rows: [
            [
              "Long log",
              "Relax and go for steep shots from the ends; a wider log forgives late catches.",
            ],
            [
              "Three pearls",
              "Aim the extra pearls at a tunnel or the tough bricks; don't try to save all three.",
            ],
            [
              "Slow pearl",
              "Perfect for the last few bricks, when you need careful, precise catches.",
            ],
            [
              "Sticky log",
              "Catch, slide to where you want, then lift your finger to send the pearl exactly where you aim.",
            ],
            [
              "Laser turtle",
              "Park the log under a column of stones or ice and let the zaps chew through it.",
            ],
          ],
        },
        {
          type: "p",
          text: "Golden shells always drop a power-up, so break them early: the sooner the power arrives, the more of the level it helps with.",
        },
      ],
    },
    {
      heading: "5. Finish the last bricks quickly",
      blocks: [
        {
          type: "p",
          text: "The last two or three bricks are where most of a level's time goes. Two habits help:",
        },
        {
          type: "ol",
          items: [
            "**Look where the brick is, then aim for it.** A brick near a side wall is easiest to hit with a steep shot from the far end of the paddle, bouncing off the wall on the way.",
            "**Change the angle if you keep missing.** If the ball keeps going up and down the same path, catch it on a different part of the paddle. (If a ball goes round the same loop for a while without breaking anything, the game also tilts it a little so it can't loop forever.)",
          ],
        },
      ],
    },
    {
      heading: "6. Stay calm when it speeds up",
      blocks: [
        {
          type: "p",
          text: "The ball gets a little faster with every brick you break, so each level ends faster than it began, and Hard starts faster and with a shorter log. Keep your paddle near the middle while the ball is high, so you're never more than half a screen from where it comes down. On a phone, drag with your thumb low on the screen: the log follows your finger's movement, so you can keep your whole hand out of the way.",
        },
      ],
    },
  ],
  faq: [
    [
      "How do you aim in Brick Breaker?",
      "With the paddle. Where the ball lands on it sets the angle: the middle sends it nearly straight up and the ends send it out at up to about 62 degrees. Catch it with the left part to send it left, the right part to send it right.",
    ],
    [
      "What is the best strategy in Brick Breaker?",
      "Open a column near a side wall and send the ball up through it. Once the ball is above the bricks it breaks many of them by itself and builds a big combo, while you just wait for it to come back.",
    ],
    [
      "How do you get a high score?",
      "Long combos. Points multiply while the ball keeps breaking bricks without touching the paddle, up to ×5 on GameLake, so tunnel shots and multi-ball score far more than single hits. Finishing a run with lives left adds a bonus too.",
    ],
    [
      "How do I stop the ball going back and forth the same way?",
      "Catch it on a different part of the paddle to change its angle. GameLake also never lets the ball fly flat, and tilts it slightly if it loops for a while without breaking anything.",
    ],
    [
      "Should I always catch power-ups?",
      "No. Only when the ball is safely high up. Missing a power-up costs nothing, but losing the ball costs a life and switches off every power-up you have.",
    ],
  ],
  related: [
    "how-to-play-brick-breaker",
    "brick-breaker-history",
    "bubble-shooter-tips",
    "how-to-beat-the-snake-game",
  ],
};

export default article;
