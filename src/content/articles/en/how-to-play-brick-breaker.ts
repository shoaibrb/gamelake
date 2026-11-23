import type { Article } from "../types";

/** An example level from later on: colour bricks, steel, crystal, coin bricks, TNT, two baskets and a moving brick. */
const level = [
  "............",
  "SSIaaaaaaISS",
  "abbGbbbbGbba",
  "accCccccCcca",
  "dddddTTddddd",
  "#eeeeeeeeee#",
  "............",
  "...3.....3..",
];

const article: Article = {
  slug: "how-to-play-brick-breaker",
  game: "brickbreaker",
  title: "How to Play Brick Breaker: Rules, Bricks and Power-Ups",
  seoTitle: "How to Play Brick Breaker: Rules & Power-Ups | GameLake",
  description:
    "How to play Brick Breaker: move the paddle, bounce the ball, break the bricks. Rules, brick types, power-ups, combos, level goals, stars and the Daily level.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "In Brick Breaker you slide a paddle along the bottom of the screen and bounce a ball up into a wall of bricks. Every brick the ball hits cracks or breaks; reach the level's goal (usually: clear the board) to win. If the ball drops off the bottom you lose a life, so the whole game is about **keeping the ball in play** while you **aim it at the bricks that are left**.",
  sections: [
    {
      heading: "The goal of Brick Breaker",
      blocks: [
        {
          type: "p",
          text: "A brick breaker level is a wall of bricks at the top of the screen, a paddle at the bottom and a ball between them. The ball moves on its own and bounces off the walls, the ceiling, the bricks and your paddle. Your main job is to move the paddle so the ball never drops past it.",
        },
        {
          type: "p",
          text: "On GameLake the game has a calm **Corner Café** look: a cream wall with a tiled backsplash, a wooden counter, a **cream ball**, a **wooden tray** for a paddle and **soft pastel bricks**, each colour with its own little shape. Each level has a goal: **clear the board**, **free the kittens**, **collect the coins**, **beat the boss** or **reach a score**. Reach it and you earn 1 to 3 stars and unlock the next level.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: level,
            ball: [128, 250],
            maxWidth: 320,
          },
          alt: "A Brick Breaker field: steel bricks in the top corners with two crystal bricks, rows of colour bricks with two gold coin bricks, two baskets with a sleeping kitten inside, two red TNT bricks in the middle, two dark unbreakable walls at the ends of a row, and lower down two moving bricks with arrows on each side, plus the ball and the paddle.",
          caption:
            "An example level from later on: steel, crystal, coin bricks, baskets, TNT, walls and two moving bricks.",
        },
      ],
    },
    {
      heading: "How to play, step by step",
      blocks: [
        {
          type: "ol",
          items: [
            "**Move the paddle.** Drag anywhere to slide it. On a phone there's also a strip under the board to slide your thumb in, so your thumb never covers the ball. On a computer, move the mouse (the paddle follows it directly) or use the arrow keys or A and D.",
            "**Launch the ball.** The ball starts resting on the paddle. Tap, click or press Space to send it up.",
            "**Keep it bouncing.** Get the paddle under the ball every time it comes down. Where it lands on the paddle decides where it goes next (see below).",
            "**Reach the goal.** Clear the board, free the kittens, collect the coins, beat the boss or reach the target score, whatever the level asks for. Then the next level opens.",
            "**Don't run out of lives.** A ball that drops off the bottom costs one life. Each level gives you 5 lives on Easy and 3 on Medium and Hard. Press P or Esc to pause, and use full screen for a bigger board.",
          ],
        },
      ],
    },
    {
      heading: "How the paddle aims the ball",
      blocks: [
        {
          type: "p",
          text: "The ball doesn't just mirror off the paddle. The spot it lands on sets its new direction: the **middle** sends it almost straight up, and the further out towards an **end**, the more it leans to that side. This is the most important rule in the game, because it's how you aim.",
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
          alt: "The paddle with five arrows rising from it: straight up from the middle, leaning out a little from halfway along, and leaning out steeply from each end.",
          caption:
            "Where the ball lands on the paddle sets its angle: straight up from the middle, steeper to the side towards each end.",
        },
        {
          type: "tip",
          text: "Want to aim with no hurry? Catch a **Sticky paddle** capsule: the ball sticks when it lands, you slide to the spot you want, then tap to launch it.",
        },
      ],
    },
    {
      heading: "Brick types",
      blocks: [
        {
          type: "table",
          head: ["Brick", "Hits to break", "What to know"],
          rows: [
            ["Colour brick", "1", "The everyday brick."],
            ["Steel brick", "2", "Cracks after the first hit."],
            ["Crystal brick", "3", "The toughest brick you can break."],
            ["Coin brick (gold)", "1", "Always drops a power-up capsule."],
            [
              "TNT",
              "1",
              "Blows up the bricks around it. Other TNT in the blast goes off too, in a chain.",
            ],
            [
              "Basket",
              "2",
              "Breaking it frees a little kitten. Some levels ask you to free them all.",
            ],
            ["Moving brick", "Varies", "Slides side to side, so time your shot."],
            ["Wall", "Never breaks", "Aim around it."],
          ],
          caption:
            "Tough bricks show cracks as you hit them, so you can see how close they are to breaking.",
        },
        {
          type: "p",
          text: "Walls don't need to be broken. They're there to get in the way: the ball bounces off them, so they guard gaps and change the angles you have to use. Every 10th level is a **boss**: a big brick creature that takes many hits, slides across the top and drops nasty capsules at you.",
        },
      ],
    },
    {
      heading: "Power-ups",
      blocks: [
        {
          type: "p",
          text: "Some bricks drop a capsule when they break, and every coin brick does. Catch the capsule with the paddle to get its power; miss it and it falls off the bottom. Most capsules help you, but two are bad, so dodge them.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "brickbreaker",
            rows: [],
            from: 0,
            to: 80,
            drops: [
              { kind: "wide", x: 36, y: 22 },
              { kind: "multi", x: 78, y: 22 },
              { kind: "slow", x: 120, y: 22 },
              { kind: "sticky", x: 162, y: 22 },
              { kind: "laser", x: 204, y: 22 },
              { kind: "fire", x: 36, y: 58 },
              { kind: "shield", x: 78, y: 58 },
              { kind: "magnet", x: 120, y: 58 },
              { kind: "shrink", x: 162, y: 58 },
              { kind: "fast", x: 204, y: 58 },
            ],
            dropScale: 2.2,
            maxWidth: 360,
          },
          alt: "All ten power-up capsules in two rows, each with its own colour and symbol; the last two on the bottom row are dark red.",
          caption:
            "From left to right, top row: Wide paddle, Three balls, Slow ball, Sticky paddle and Laser; bottom row: Fireball, Shield, Magnet, and the two to dodge, Shrink and Fast ball.",
        },
        {
          type: "table",
          head: ["Capsule", "What it does"],
          rows: [
            ["Wide paddle", "Makes the paddle wider."],
            ["Three balls", "Gives you three balls at once."],
            ["Slow ball", "Slows the ball down."],
            [
              "Sticky paddle",
              "The ball sticks to the paddle when it lands, so you can move and aim before you launch it.",
            ],
            ["Laser", "The paddle fires lasers at the bricks above it."],
            ["Fireball", "The ball goes straight through bricks instead of bouncing."],
            ["Shield", "A line under the paddle that saves one ball."],
            ["Magnet", "Pulls falling capsules to the paddle."],
            ["Shrink (bad)", "Makes the paddle smaller. Dodge it."],
            ["Fast ball (bad)", "Speeds the ball up. Dodge it."],
          ],
        },
      ],
    },
    {
      heading: "Scoring and combos",
      blocks: [
        {
          type: "p",
          text: "Each brick scores points when it breaks. Break several in a row without the ball touching the paddle and you build a **combo**: from the 4th brick they score **×2**, from the 7th **×3**, and it keeps climbing up to **×5**. As soon as the ball touches the paddle, the combo starts again.",
        },
        {
          type: "p",
          text: "Your score decides your **stars**, from 1 to 3. Long combos and lives left at the end raise it, so a clean level with big combos is how you get three stars.",
        },
      ],
    },
    {
      heading: "Easy, Medium, Hard, Daily and Race",
      blocks: [
        {
          type: "ul",
          items: [
            "**Easy, Medium and Hard**: each has endless levels. The first 5 are hand-made; after that new levels are made for you, and level 25 is the same level for everyone. Levels get harder as you go, with more rows, tougher bricks and a slightly faster ball.",
            "**Lives**: 5 per level on Easy, 3 on Medium and Hard.",
            "**Level map**: replay any level you've reached to get more stars.",
            "**Daily**: one new level every day, the same for everyone.",
            "**Race**: play a friend (or a stranger with Quick match) on the same levels with the same power-ups. The best score when the clock stops wins.",
          ],
        },
        {
          type: "tip",
          text: "New to the game? Press **Teach me**. Hops shows where the ball will come down, where to put the paddle to catch it and which brick it will hit next.",
        },
      ],
    },
  ],
  faq: [
    [
      "What is the goal of Brick Breaker?",
      "Bounce the ball off your paddle to break bricks, without letting the ball drop off the bottom. Each level has a goal: clear the board, free the kittens, collect the coins, beat the boss or reach a score.",
    ],
    [
      "How do you control the paddle on a phone?",
      "Drag anywhere on the game, or slide your thumb in the strip under the board. That way your thumb never covers the ball. Tap to launch.",
    ],
    [
      "Do I have to break the walls?",
      "No. Walls can't be broken and don't count. Aim around them, or use the gaps between them to get the ball above the other bricks.",
    ],
    [
      "What happens when I miss a power-up?",
      "It falls off the bottom and is gone. Power-ups are a bonus, so it's usually better to let one go than to lose the ball chasing it. And Shrink and Fast ball are best missed on purpose.",
    ],
    [
      "How many levels are there?",
      "There's no end. Easy, Medium and Hard each start with 5 hand-made levels, then new levels keep coming and get harder as you go. Every 10th level is a boss, and there's a new Daily level every day.",
    ],
    [
      "How do I get 3 stars?",
      "Score higher. Long combos and lives left at the end both raise your score, so keep the ball above the bricks, catch the good capsules and don't drop the ball. You can replay any level from the level map.",
    ],
  ],
  related: [
    "brick-breaker-tips",
    "brick-breaker-history",
    "how-to-play-bubble-shooter",
    "how-to-beat-the-snake-game",
  ],
};

export default article;
