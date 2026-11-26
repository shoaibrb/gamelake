import type { Article } from "../types";

// Every game gets an English how-to-play (the 900 rule's exception). Idle/clicker question searches are about other games,
// so this is the one guide for Puddle to Sea.
const article: Article = {
  slug: "how-to-play-puddle-to-sea",
  game: "puddle",
  title: "How to Play Puddle to Sea: Rain, Upgrades and Tips",
  seoTitle: "How to Play Puddle to Sea: Idle Clicker Guide and Tips | GameLake",
  description:
    "How to play Puddle to Sea, the 3D idle clicker: tap the cloud, buy rain that falls by itself, add sights to the valley and grow a puddle into a sea. Every upgrade, the storm and the best order to buy.",
  published: "2026-11-26",
  updated: "2026-11-26",
  answer:
    "In Puddle to Sea you **tap the rain cloud** to rain drops on a tiny puddle, then spend the drops on **rain that falls by itself** (drizzle, dew, streams, rivers and more) and on **sights** that multiply all of it. The water grows with **every drop you have ever collected**, so spending never shrinks it. It goes from **puddle to pond, lake, big lake and sea**, and keeps raining at half speed while you are away.",
  sections: [
    {
      heading: "The basics",
      blocks: [
        {
          type: "p",
          text: "The game is one valley seen in 3D, with a puddle half a metre wide in the middle. Each tap on the cloud (or anywhere in the valley) rains drops into it. Drops are two things at once: the money you spend, and the water that fills the valley. The width of the water follows the **total** you have collected, not what is in your pocket, so you can buy freely and the lake never gets smaller.",
        },
        {
          type: "ul",
          items: [
            "Tap the cloud, press **Space** or **Enter** to rain by hand.",
            "Buy **rain** in the Rain tab: it falls every second without a tap.",
            "Buy **sights** in the Valley tab: each one shows up in the valley and multiplies all of your rain.",
            "Press the **storm** (or S) when it is charged: 30 seconds of five times the rain.",
            "[Play Puddle to Sea](/games/puddle-to-sea/) and press Play. Your valley is saved in the browser every few seconds.",
          ],
        },
      ],
    },
    {
      heading: "The five stages",
      blocks: [
        {
          type: "table",
          head: ["Stage", "Water width", "What opens"],
          rows: [
            ["Puddle", "under 4 m", "Drizzle, morning dew, stepping stones"],
            ["Pond", "4 to 25 m", "Streams, springs, reeds, a jetty"],
            ["Lake", "25 to 120 m", "Rivers, waterfalls, ducks, a rowboat"],
            ["Big lake", "120 to 600 m", "Glacier melt, monsoons, a heron, an island"],
            ["Sea", "600 m and more", "Tides, a sailboat, a lighthouse"],
          ],
        },
        {
          type: "p",
          text: "Each new stage opens more rain and sights, and the camera pulls back so the whole shore stays in view. You can always zoom with the **+ and −** buttons, the mouse wheel or two fingers, and drag to turn the valley round.",
        },
      ],
    },
    {
      heading: "Rain, sights and the cloud",
      blocks: [
        {
          type: "p",
          text: "**Rain** is your steady income. Each kind costs about 15% more for every level you already own, so the first levels are cheap and the later ones climb. **Sights** are bought once and multiply everything from then on: stepping stones give +25%, the lighthouse +80%. The **cloud** itself has levels too, and each one makes every tap rain more; it matters most in the first minutes, before rain takes over.",
        },
        {
          type: "tip",
          text: "Compare a buy by what it costs against what it adds each second. Teach me (tap Hops) does that sum for you and lights up the best one.",
        },
      ],
    },
    {
      heading: "Tips for a faster sea",
      blocks: [
        {
          type: "ul",
          items: [
            "Tap a lot at the very start: the first drizzle costs only 15 drops.",
            "After that, buy rain early and often. Rain that falls by itself is what grows the water while you do something else.",
            "Buy each new sight as soon as you can afford it: a multiplier on everything usually beats one more level of rain.",
            "Save the storm for just after a big shopping round, so it multiplies the most rain.",
            "Keep tapping now and then to fill the **valley book**: 28 birds, fish, plants and odd finds, each worth +3% rain for good.",
            "Close the game whenever you like. When you come back, the valley has rained at half speed for up to eight hours.",
          ],
        },
      ],
    },
  ],
  faq: [
    ["Is Puddle to Sea free?", "Yes. It plays in the browser with no download and no sign-up. Make an account only if you want your widest lake on the leaderboard."],
    ["Does spending drops make the water smaller?", "No. The water grows with every drop you have ever collected; the drops you hold only decide what you can buy."],
    ["Does the game keep going when I close it?", "Yes, at half speed for up to eight hours. A card tells you how much fell while you were away."],
    ["How long does it take to reach the sea?", "A steady player reaches the pond in a few minutes and the lake in about a quarter of an hour. The sea takes hours of rain, most of it while you are away."],
    ["Can I play Puddle to Sea on my phone?", "Yes. Tap the cloud, pinch to zoom and drag to turn the valley. The buy bar sits at the bottom of the screen."],
    ["Is the game the same for everyone?", "Yes. Prices, rain and finds follow fixed rules; nothing changes based on how much or how often you play."],
  ],
  related: ["watermelon-game-tips", "fruit-merge-fruit-order", "logic-puzzles-for-adults"],
};

export default article;
