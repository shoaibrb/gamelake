import type { Article } from "../types";

const article: Article = {
  slug: "mini-golf-tips",
  game: "minigolf",
  title: "Mini Golf Tips: How to Get Better and Win",
  seoTitle: "Mini Golf Tips: How to Get Better and Win | GameLake",
  description:
    "Mini golf tips that lower your score: control your speed, use bank shots, read slopes, time windmills and logs, play safe near water and set up aces.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "To get better at mini golf, control your **speed** before anything else: a ball that rolls up gently drops in, a fast one hops over the cup. Use the **walls** for bank shots (the ball leaves a wall at the same angle it hits it), read **slopes** before you putt, **time** windmills and moving obstacles, and play **safe** away from water. Two putts beat a splash every time.",
  sections: [
    {
      heading: "1. Speed first, then aim",
      blocks: [
        {
          type: "p",
          text: "Most strokes are lost to speed, not direction. A cup only catches a ball that's rolling slowly, and the slower it rolls the more of the cup it can use: a gentle putt that's slightly off line can still curl in, while a fast one that's dead centre can jump the hole and run on.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "golf",
                hole: "e1",
                rows: [1, 10],
                shots: [{ angle: 272, power: 70 }],
              },
              alt: "A straight walled hole. A lime dotted line runs from the tee straight up into the cup.",
              caption: "Rolling up gently: the ball drops in.",
            },
            {
              diagram: {
                kind: "golf",
                hole: "e1",
                rows: [1, 10],
                shots: [{ angle: 271, power: 77.5, tone: "bad" }],
              },
              alt: "The same hole. An orange dotted line runs up over the cup and stops beyond it near the back wall.",
              caption:
                "A little harder on the same line: it hops over the cup.",
            },
          ],
        },
        {
          type: "p",
          text: "Aim to have the ball finish about a ball's length or two past the cup if it misses. Then even the miss leaves an easy tap-in. This is called **lagging** the putt, and it's how good players avoid three-putts.",
        },
      ],
    },
    {
      heading: "2. Bank it off the walls",
      blocks: [
        {
          type: "p",
          text: "When the cup is round a corner, don't try to squeeze past it. Use a wall like a mirror: the ball comes off at the same angle it goes in. Pick a spot on the wall that's halfway between you and the cup (in a mirror sense), aim there and let the wall do the turning.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "golf",
            hole: "m5",
            shots: [{ angle: 227, power: 95 }],
          },
          alt: "A walled stone hole with a block of wall in the middle hiding the cup. A lime dotted line goes from the tee up to the left-hand wall, bounces off it and rolls round the block into the cup.",
          caption:
            "The block hides the cup, so bank off the left wall: the ball comes off at the same angle and rolls round into the cup.",
        },
        {
          type: "tip",
          text: "Banks lose a little speed at every bounce, so a two-wall bank needs noticeably more power than a straight putt of the same length.",
        },
      ],
    },
    {
      heading: "3. Read the slope before you putt",
      blocks: [
        {
          type: "p",
          text: "Ramps and hills push the ball downhill the whole time it's on them. Putting uphill needs more power than you'd think, and the ball rolls back if you're short. Putting downhill needs far less. When a slope runs across your line, aim on the high side and let the slope bring the ball down to the cup.",
        },
        {
          type: "p",
          text: "In GameLake the arrows painted on a slope show which way it pushes, and they drift slowly downhill.",
        },
      ],
    },
    {
      heading: "4. Time windmills and moving obstacles",
      blocks: [
        {
          type: "p",
          text: "Windmill blades and moving logs bounce the ball back if they're in the way when it arrives. Don't putt the moment you're ready: watch the obstacle go round once, count the rhythm, and putt so the ball reaches the gap just after a blade or the log has passed. Remember the ball takes a moment to get there.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "golf",
                hole: "e7",
                tick: 85,
                shots: [{ angle: 242.5, power: 87.5, tick: 0 }],
              },
              alt: "A walled hole with a log sliding across the middle. A lime dotted line goes from the tee to the left wall, bounces up behind the log and into the cup.",
              caption:
                "Banked off the left wall, the ball rolls past the log and in.",
            },
            {
              diagram: {
                kind: "golf",
                hole: "e7",
                tick: 69,
                shots: [{ angle: 257, power: 87.5, tick: 0, tone: "bad" }],
              },
              alt: "The same hole. An orange dotted line runs from the tee into the log and comes back toward the tee.",
              caption:
                "Straight up at the same moment: the log is in the way and knocks it back.",
            },
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "golf",
                hole: "e8",
                tick: 72,
                rows: [2, 10],
                shots: [{ angle: 242, power: 72.5, tick: 0 }],
              },
              alt: "A hole split by a stone wall with a windmill hub in the middle and a gap on each side. A lime dotted line slips through the left gap between the sails.",
              caption:
                "Timed right, the ball slips through the gap between the sails.",
            },
            {
              diagram: {
                kind: "golf",
                hole: "e8",
                tick: 67,
                rows: [2, 10],
                shots: [{ angle: 244, power: 47.5, tick: 0, tone: "bad" }],
              },
              alt: "The same windmill. A softer orange dotted line reaches the gap as a sail sweeps down and is knocked back.",
              caption:
                "Slower, so later: a sail arrives first and knocks it back.",
            },
          ],
        },
      ],
    },
    {
      heading: "5. Play safe near water",
      blocks: [
        {
          type: "p",
          text: "Water costs you the putt and a penalty stroke, and you play again from the same spot. When the line to the cup runs along an open edge, it's usually better to putt to the safe middle of the green and take two than to gamble on one. Save the bold shots for holes with walls around them.",
        },
        {
          type: "p",
          text: "Narrow docks and stone bridges are about aim, so take a moment to line the arrow up straight. Bumpers, on the other hand, kick the ball away hard: don't putt near them unless you mean to use them.",
        },
      ],
    },
    {
      heading: "6. Sand: go around, or hit firmer",
      blocks: [
        {
          type: "p",
          text: "Sand stops a ball very quickly. Putting through it rarely works, so look for a line around it, often a bank off a side wall. If you do end up in the sand, hit noticeably harder than usual to get out.",
        },
      ],
    },
    {
      heading: "7. Setting up a hole in one",
      blocks: [
        {
          type: "ul",
          items: [
            "**Pick your holes.** Aces are realistic on short holes with a clear line or a single bank. On long holes with water, play for par.",
            "**Find the line first,** then judge the power. Imagine the ball stopping a little past the cup.",
            "**Use the back wall.** On holes with a wall just behind the cup, a ball that's slightly too fast can come back off it and still drop.",
            "**Repeat what worked.** On a course you play again (like GameLake's Easy, Medium and Hard), remember the putt that went in last time.",
          ],
        },
      ],
    },
    {
      heading: "8. Practise with Teach me",
      blocks: [
        {
          type: "p",
          text: "In GameLake's [Mini Golf](/games/mini-golf-game/), press **Teach me** and Hops the turtle tries hundreds of putts with the real game physics, keeps the ones that still work if your hand shakes a little, and draws the best line and power on the course. He also says why: \"Bank it off the left wall, so it rolls back toward the cup. That line rolls past the log.\" Tap **Putt** to play it (on holes with logs or windmills Hops waits for the moment he planned for) and watch what happens, then try the next one yourself. A round with Teach me counts as practice, so it stays off your best score and the leaderboard.",
        },
        {
          type: "p",
          text: "Start on Easy, where a dotted line shows where each putt starts rolling, then move up to Medium and Hard, and try the Daily course to compare your score with everyone else's. New to the game? Start with [how to play mini golf](/guides/how-to-play-mini-golf/).",
        },
      ],
    },
  ],
  faq: [
    [
      "What is the secret to mini golf?",
      "Speed control. A ball rolling slowly drops in even if it's slightly off line, while a fast one jumps the cup. Aim to finish just past the hole, and use the walls for bank shots.",
    ],
    [
      "How do you hit a bank shot in mini golf?",
      "Treat the wall like a mirror: the ball leaves at the same angle it hits. Aim at the point on the wall that bounces the ball toward the cup, and add a little power for each bounce.",
    ],
    [
      "How do you get a hole in one in mini golf?",
      "Choose short holes with a clear line or one easy bank, find the line first, then putt just hard enough to stop a little past the cup. A wall right behind the cup can catch a ball that's slightly too fast.",
    ],
    [
      "How do you get past the windmill?",
      "Watch the blades go round once, then putt so the ball reaches the gap just after a blade passes. On GameLake a blade only knocks the ball back, with no penalty.",
    ],
    [
      "Should you hit the ball hard in mini golf?",
      "Usually not. Firm putts are useful uphill, out of sand or for long banks, but a ball that's too fast skips over the cup and can run into water.",
    ],
  ],
  related: ["how-to-play-mini-golf", "bubble-shooter-tips", "how-to-win-2048"],
};

export default article;
