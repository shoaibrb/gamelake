import type { Article } from "../types";

const article: Article = {
  slug: "seesaw-game-tips",
  game: "seesaw",
  title: "Seesaw Game Tips: How to Launch Higher and Get 3 Stars",
  seoTitle: "Seesaw Game Tips: Launch Higher, Get 3 Stars | GameLake",
  description: "How the Seesaw game works and how to win: where to stand, when to slam, how to launch your partner higher and how to clear every level fast enough for 3 stars.",
  published: "2026-11-17",
  updated: "2026-11-17",
  answer: "In [Seesaw](/games/seesaw-game/) your partner flies as high as **your landing is fast** and as far out as **they stand**. So the rider who launches stands near the very end of the low side, and the jumper lands far out on the high side, slamming down (press down in the air) to hit the plank harder. A slam landing far from the middle sends your partner nearly twice as high as a soft hop near the pivot. Then swap roles: the one who was thrown now throws.",
  sections: [
    {
      heading: "How the seesaw throws",
      blocks: [
        {
          type: "p",
          text: "Each plank turns on a pivot. When one of you lands on the high end, the plank flips to the other stop and whoever stands on the rising end is thrown into the air. Two things decide how high: how fast the landing was, and how far from the pivot the thrown one stands.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "seesaw",
            panels: [
              { tilt: -1, label: "1", riders: [{ p: 0, side: "l", at: 0.85 }, { p: 1, side: "r", at: 0.85, air: 0.7 }], slam: true },
              { tilt: 1, label: "2", riders: [{ p: 1, side: "r", at: 0.85 }, { p: 0, side: "l", at: 0.85, air: 0.1 }], arc: { side: "l", h: 1, to: 0.3 }, fish: [{ x: 0.47, y: 0.11 }] },
            ],
          },
          alt: "Two pictures of a wooden seesaw on an ice floe at night. In the first, the pink-scarf penguin stands at the low left end and the blue-scarf penguin is high above the right end with a gold arrow pointing down. In the second, the plank has flipped: the blue penguin stands on the right end and the pink penguin flies up along a dashed gold arc towards a fish.",
          caption: "Stand at the end, slam from high up: the plank flips and your partner flies to the fish.",
        },
        {
          type: "table",
          head: ["What you do", "What happens"],
          rows: [
            ["Thrown one stands at the very end", "Highest launch. Near the middle, barely a hop."],
            ["Jumper lands far out on the high end", "The plank flips fully and fast."],
            ["Jumper slams (down in the air)", "A much faster landing, so a much higher throw."],
            ["A plank with nobody on it", "Slowly levels itself again."],
            ["A crate on one end", "Weighs that end down: you can use it as a counterweight."],
          ],
        },
      ],
    },
    {
      heading: "Seven tips that win levels",
      blocks: [
        {
          type: "ol",
          items: [
            "**Talk before you jump.** Say who throws and who flies. Most fails are both of you jumping at the same moment.",
            "**Climb before you slam.** A slam from a high ledge or a launch lands harder than one from a small hop. Use the highest spot near the plank.",
            "**Aim with your feet.** You fly straight up from where you stand, with the plank's lean. To reach a treat to the left, stand further left.",
            "**Steer in the air.** You can still move left and right while flying, so a launch only needs to be roughly right.",
            "**Collect on the way up.** Treats count as soon as you touch them, so a launch through two fish beats two separate launches.",
            "**Mind where you land.** Falling in the sea, into brambles or onto a hot hob puts you back at the start spot and costs time. Plan where you'll land before you go up.",
            "**Swap roles.** Two-sided levels need both of you on top at some point. After a throw, the one who flew becomes the jumper.",
          ],
        },
        {
          type: "tip",
          text: "Restart is instant (the R key), so try a bold line first. Stars come from your time, and the fastest route is usually the one with the biggest slam.",
        },
      ],
    },
    {
      heading: "The three worlds",
      blocks: [
        {
          type: "ul",
          items: [
            "**Ice Floes**: planks over the sea between floating ice. Short gaps, slippery ice, and every miss is a splash. The first 12 levels teach throws and slams.",
            "**Spring Meadow**: planks on rocks with one end resting on the grass, bouncy mushrooms, brambles and moving platforms. Launches get longer and you'll chain them.",
            "**Kitchen Counter**: planks on jars and pots, crates as counterweights and hobs that switch on and off. The hardest world: timing matters.",
          ],
        },
        {
          type: "p",
          text: "Pick penguins, bunnies or salt and pepper for any world on the level list: the characters only change the look, never the jump. More games for two in [online games for couples](/guides/online-games-for-couples/) and [balance games](/guides/balance-games/).",
        },
      ],
    },
    {
      heading: "Getting 3 stars",
      blocks: [
        {
          type: "p",
          text: "Each level has a target time. Finish close to it for three stars, a bit slower for two, and any finish earns one. To shave seconds: plan the whole route before the first jump, have the waiting partner already standing at the end of the plank, and let one big slam do the work of two small hops.",
        },
      ],
    },
  ],
  faq: [
    [
      "How do you launch higher in the Seesaw game?",
      "Stand at the very end of the low side, and have your partner land far out on the high side with a **slam** (press down while in the air). A fast landing far from the pivot gives the highest throw.",
    ],
    [
      "How do you slam in Seesaw?",
      "Press down while in the air: S on the left side of the keyboard, the down arrow on the right, or the down pad on a phone. You drop straight down much faster.",
    ],
    [
      "Can you play Seesaw alone?",
      "No, it is a game for two: on one keyboard (WASD and the arrow keys) or online, each on your own device.",
    ],
    [
      "How many levels does Seesaw have?",
      "36, in three worlds of 12: Ice Floes, Spring Meadow and Kitchen Counter.",
    ],
    [
      "How do you get 3 stars?",
      "Finish faster than the level's target time. Plan the route first and use one big slam instead of several small hops.",
    ],
  ],
  related: ["balance-games", "online-games-for-couples"],
};

export default article;
