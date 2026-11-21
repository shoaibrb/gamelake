import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026). Diagrams use the game's Clay Sunset look.
const article: Article = {
  slug: "how-to-play-huddle-up",
  game: "huddleup",
  title: "How to Play Huddle Up: Rules and Tips for the Co-op Party Game",
  seoTitle: "How to Play Huddle Up: Co-op Party Game Rules | GameLake",
  description:
    "How to play Huddle Up, the online co-op party game for 2 to 8 friends: the key and the door, boosting, heavy crates, plates and gates, controls and stars.",
  published: "2026-11-21",
  updated: "2026-11-21",
  answer:
    "Huddle Up is a co-op party game for **2 to 8 friends**. Everyone has to get **through the door**, and the door only opens once someone carries **the key** to it. Nobody can finish a level alone: **stand on a friend's head** to reach high ledges, **push heavy crates together** (each crate shows how many pushers it needs), and keep **plates pressed** so their gates stay open. A level is done when every friend is inside.",
  sections: [
    {
      heading: "The goal: the key, then the door",
      blocks: [
        {
          type: "p",
          text: "Every level of Sunset Hills has one **key** and one **door**. Whoever touches the key carries it; when the key reaches the door, the door opens. The level ends when **every friend has walked in**, so the last one home matters as much as the first.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "huddle",
            rows: [
              "..............",
              ".........K....",
              "........###...",
              "..............",
              ".ab.c......D..",
              "##############",
            ],
            arrows: [[[4, 4], [9, 1]], [[9, 1], [11, 4]]],
          },
          alt: "Three clay friends on the grass, a gold key on a ledge and the door to the right.",
          caption: "Grab the key, carry it to the door, then everyone in.",
        },
        {
          type: "ul",
          items: [
            "**Spikes** send only the friend who touched them back to the start; the others keep their places.",
            "There's no timer that ends the level: take your time, but a quick finish earns a star.",
            "[Play Huddle Up](/games/online-party-game/) online with 2 to 8 friends, or with 2 to 4 on one device.",
          ],
        },
      ],
    },
    {
      heading: "Boost: stand on a friend's head",
      blocks: [
        {
          type: "p",
          text: "Friends are solid, so you can **stand on each other**. When a ledge is too high to jump to, one friend stands still right next to it and another jumps onto their head and up. On some levels you need a tower of two or three.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "huddle",
            rows: [
              "..........",
              "......K...",
              "......####",
              "...b..####",
              "...a..####",
              "##########",
            ],
            arrows: [[[3, 3], [6, 1]]],
          },
          alt: "The blue friend stands on the red friend's head and jumps up to the key on a high ledge.",
          caption: "Red stays still; Blue jumps from Red's head to the key.",
        },
      ],
    },
    {
      heading: "Heavy crates need several pushers",
      blocks: [
        {
          type: "p",
          text: "Every crate shows a number like **2/3**: how many friends are pushing now, and how many it needs. It only slides while that many push the **same way at the same time**. Pushed into a pit, a crate becomes a bridge; pushed against a wall, it becomes a step.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "huddle",
            rows: [
              "..............",
              "..............",
              "abc...........",
              "######...#####",
              "######...#####",
            ],
            crates: [{ x: 3, y: 1, w: 2, h: 2, label: "3/3" }],
            arrows: [[[2, 1], [7, 2]]],
          },
          alt: "Three friends push a big crate toward a pit. The crate's label reads 3 of 3.",
          caption: "All three push at once and the crate slides into the pit.",
        },
        {
          type: "p",
          text: "With fewer friends playing, crates never ask for more pushers than there are friends, so every level can be finished by two.",
        },
      ],
    },
    {
      heading: "Plates and gates",
      blocks: [
        {
          type: "p",
          text: "A **gate** blocks the way while its **plate** is up. Stand on the plate (or push a crate onto it) and the gate opens; step off and it closes again. Some levels have the opposite: a **bridge** that only appears while its plate is pressed. Leave one friend (or a crate) behind on the plate so the others can pass, then find a way to bring them along.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "huddle",
            rows: [
              "..............",
              "..............",
              "..............",
              ".......!......",
              "abc....!...D..",
              "###1##########",
            ],
          },
          alt: "Three friends next to an empty red plate in the floor; further on a red gate blocks the way to the door.",
          caption: "The red gate stays shut until someone stands on the red plate.",
        },
      ],
    },
    {
      heading: "Controls",
      blocks: [
        {
          type: "ul",
          items: [
            "**Keyboard (up to 4 friends):** A D move and W jumps; ← → move and ↑ jumps; J L move and I jumps; F H move and T jumps.",
            "**Phone (2 friends):** hold the phone on its side. One friend uses the pads on the left, the other the pads on the right.",
            "**Online (2 to 8):** everyone plays on their own phone or computer with the same controls. Either friend can pick another level from the strip under the game.",
          ],
        },
      ],
    },
    {
      heading: "Stars",
      blocks: [
        {
          type: "ul",
          items: [
            "★ for getting everyone home.",
            "★ if nobody fell on spikes.",
            "★ for finishing within the level's par time.",
          ],
        },
        {
          type: "p",
          text: "Your stars across all ten levels go on the Huddle Up leaderboard.",
        },
      ],
    },
    {
      heading: "Tips for a smooth huddle",
      blocks: [
        {
          type: "ul",
          items: [
            "**Talk before you move.** Decide who boosts, who pushes and who holds the plate.",
            "**Hold still when you're the base.** A boost only works if the friend underneath doesn't walk away.",
            "**Push in the same direction.** A crate that needs three only moves while all three push the same way.",
            "**Don't leave the plate holder behind.** Plan how the last friend gets across before everyone else walks on.",
            "Stuck? Tap Hops' face for a hint about the level.",
          ],
        },
      ],
    },
  ],
  faq: [
    ["How many players can play Huddle Up?", "From 2 to 8 friends online, each on their own device. On one keyboard up to 4 can play, and two can share a phone held sideways."],
    ["Can I play Huddle Up alone?", "No. Every level needs at least two friends working together, so there's no solo mode."],
    ["Is Huddle Up free?", "Yes. It plays in the browser on phones and computers with nothing to install."],
    ["How many levels are there?", "Ten levels in Sunset Hills, from a first walk to the door up to a grand finale that uses every trick."],
    ["What happens if someone falls on spikes?", "Only that friend goes back to the start of the level. Everyone else keeps their place."],
  ],
  related: ["online-games-for-couples", "seesaw-game-tips"],
};

export default article;
