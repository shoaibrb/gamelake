import type { Article } from "../types";

/** A wall with one open column: the classic chance to get the ball above the bricks. */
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
    "Brick Breaker tips that work: aim with the ends of the paddle, tunnel above the bricks, build combos, use power-ups well, set off TNT chains and beat bosses.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "To get good at Brick Breaker, **aim with the paddle**: the middle sends the ball straight up and the ends send it off at a steep angle. Use that to **open a gap and get the ball above the bricks**, where it breaks many of them on its own and builds a big combo. Keep your eyes on the ball rather than on capsules, dodge the bad ones, and save steep shots from the ends for the last few bricks.",
  sections: [
    {
      heading: "1. Aim with the paddle, not with luck",
      blocks: [
        {
          type: "p",
          text: "Every brick breaker game lets you steer the ball through the paddle. On GameLake, the spot where the ball lands on the chrome paddle decides its new direction: the middle sends it almost straight up, halfway out gives a gentle lean, and the very end gives the steepest angle.",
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
          alt: "The paddle with five arrows rising from it: straight up from the middle, leaning a little from halfway along and leaning steeply from each end.",
          caption:
            "The middle of the paddle sends the ball straight up; the ends send it out to the sides.",
        },
        {
          type: "p",
          text: "So when you want the ball to go left, catch it with the **left** part of the paddle; to go right, catch it with the **right** part. Move a moment early and let the ball land where you want instead of chasing it at the last second, which nearly always ends in a middle hit. On a phone, slide your thumb in the strip under the board so you can see the whole field.",
        },
        {
          type: "tip",
          text: "Hard to picture? Turn on **Teach me** and Hops shows it for you: where the ball will come down, where to put the paddle and which brick it will hit.",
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
          text: "To get there, pick one column (usually near a side wall, where it's easy to aim) and keep hitting it until it's open all the way up. Then send the ball up that tunnel with a steep shot from the end of the paddle. If a level has walls, look for the gaps between them: those are ready-made tunnels.",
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
          alt: "Five rows of bricks with one open column near the right side. A dotted line goes up from the paddle, off the right wall, through the open column and then zigzags along the top, with many top-row bricks faded where it broke them.",
          caption:
            "One shot up the open column, and the ball breaks its way along the back of the wall (faded bricks are broken).",
        },
      ],
    },
    {
      heading: "3. Build combos for big scores",
      blocks: [
        {
          type: "p",
          text: "Points multiply while the ball keeps breaking bricks without touching your paddle: from the 4th brick they score ×2, from the 7th ×3, and the multiplier keeps climbing up to ×5. A tunnel shot like the one above is worth far more than the same bricks broken one by one, and a higher score means more stars.",
        },
        {
          type: "ul",
          items: [
            "**TNT** is a combo gift: one blast breaks the bricks around it, and if more TNT is in reach the whole chain goes off. Hit TNT when it sits next to tough steel or crystal bricks.",
            "**Three balls** is a combo machine. Several balls break bricks while the combo climbs; it only resets when a ball touches the paddle.",
            "**Fireball** goes straight through bricks, so a fireball shot into a thick wall can break a whole line in one go.",
          ],
        },
      ],
    },
    {
      heading: "4. Use power-ups, but never chase them",
      blocks: [
        {
          type: "p",
          text: "Losing a life costs more than any power-up gives you. So the rule is simple: **the ball comes first**. Only go for a falling capsule when the ball is high up and heading away from you. And learn the two bad capsules, **Shrink** and **Fast ball**: let those fall.",
        },
        {
          type: "table",
          head: ["Power-up", "Best use"],
          rows: [
            [
              "Wide paddle",
              "Relax and go for steep shots from the ends; a wider paddle forgives late catches.",
            ],
            [
              "Three balls",
              "Aim the extra balls at a tunnel or the tough bricks; don't try to save all three.",
            ],
            [
              "Slow ball",
              "Perfect for the last few bricks, when you need careful, precise catches.",
            ],
            [
              "Sticky paddle",
              "Catch, slide to where you want, then tap to send the ball exactly where you aim.",
            ],
            [
              "Laser",
              "Park the paddle under a column of steel or crystal and let the lasers chew through it.",
            ],
            [
              "Fireball",
              "Send it into the thickest part of the wall or straight at a boss.",
            ],
            [
              "Shield",
              "A safety net for one ball: a good moment to try a risky steep shot.",
            ],
            [
              "Magnet",
              "Capsules come to you, so you can keep your eyes on the ball. Watch out, it pulls bad ones too.",
            ],
          ],
        },
        {
          type: "p",
          text: "Coin bricks always drop a power-up, so break them early: the sooner the power arrives, the more of the level it helps with. On a \"collect the coins\" level they're the goal itself.",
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
            "**Look where the brick is, then aim for it.** A brick near a side wall is easiest to hit with a steep shot from the far end of the paddle, bouncing off the wall on the way. Moving bricks slide side to side, so shoot where they're going, not where they are.",
            "**Change the angle if you keep missing.** If the ball keeps going up and down the same path, catch it on a different part of the paddle.",
          ],
        },
        {
          type: "p",
          text: "Check the level's goal, too. On a \"free the turtles\" level you only need to break the cages (2 hits each), and on a \"reach a score\" level you can stop worrying about the last brick once the score is there.",
        },
      ],
    },
    {
      heading: "6. Stay calm when it speeds up",
      blocks: [
        {
          type: "p",
          text: "Later levels have more rows, tougher bricks and a slightly faster ball, and the Fast ball capsule speeds it up more. Keep your paddle near the middle while the ball is high, so you're never more than half a screen from where it comes down. Full screen makes the board bigger, which helps a lot on a phone.",
        },
        {
          type: "p",
          text: "Every 10th level is a **boss**: a big brick creature that takes many hits, slides across the top and drops nasty capsules. Dodge what it drops, keep the ball alive and chip away at it; a Fireball or Laser makes the fight much shorter.",
        },
      ],
    },
  ],
  faq: [
    [
      "How do you aim in Brick Breaker?",
      "With the paddle. Where the ball lands on it sets the angle: the middle sends it nearly straight up and the ends send it out at a steep angle. Catch it with the left part to send it left, the right part to send it right.",
    ],
    [
      "What is the best strategy in Brick Breaker?",
      "Open a column near a side wall and send the ball up through it. Once the ball is above the bricks it breaks many of them by itself and builds a big combo, while you just wait for it to come back.",
    ],
    [
      "How do you get a high score?",
      "Long combos. Points multiply while the ball keeps breaking bricks without touching the paddle, up to ×5, so tunnel shots, TNT chains and three balls score far more than single hits. Lives left at the end raise your score too.",
    ],
    [
      "How do I beat a boss level?",
      "Keep the ball alive first and hit the boss whenever it slides into your path. Dodge the bad capsules it drops, and catch a Fireball or Laser if one falls: they deal with it much faster.",
    ],
    [
      "Should I always catch power-ups?",
      "No. Only when the ball is safely high up, and never Shrink or Fast ball. Missing a good power-up costs nothing, but losing the ball costs a life.",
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
