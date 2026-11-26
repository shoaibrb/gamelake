import type { Article } from "../types";

// Every game gets an English how-to-play (the 900 rule's exception). "Planet clicker" questions are about another game,
// so this is the one guide for Starseed.
const article: Article = {
  slug: "how-to-play-starseed",
  game: "starseed",
  title: "How to Play Starseed: Worlds, Resonance and Supernova",
  seoTitle: "How to Play Starseed: Space Idle Clicker Guide and Tips | GameLake",
  description:
    "How to play Starseed, the 3D space idle clicker: tap the star, build worlds, tune their orbits into 2 : 1 and 3 : 2 resonance, hit the ×10 alignment flare, catch comets and go supernova.",
  published: "2026-11-26",
  updated: "2026-11-26",
  answer:
    "In Starseed you **tap to pull stardust into a small red star**, spend it on **worlds that mine stardust by themselves**, and **drag their orbits** until neighbours lock into **2 : 1 or 3 : 2 resonance**, which multiplies everything. Tuned worlds line up every 90 seconds: **tap the star then for a ×10 flare**. The star grows from **red dwarf to yellow, white and blue giant**, and at 500B mass it can **go supernova** for starseeds that make every next star faster.",
  sections: [
    {
      heading: "The basics",
      blocks: [
        {
          type: "p",
          text: "The game is one star system in 3D. Stardust is two things at once: the money you spend, and the **mass** of your star. Mass counts every bit of stardust the star has ever pulled in, so spending never shrinks it, and the star grows through its stages as the mass climbs.",
        },
        {
          type: "ul",
          items: [
            "Tap anywhere, or press **Space** or **Enter**, to pull in stardust by hand.",
            "Buy **worlds** in the Worlds tab: they mine stardust every second. A **moon** doubles the world it circles.",
            "**Drag a world** in or out to move its orbit. Gold orbits are in tune.",
            "Tap **comets** as they cross: a burst of stardust and sometimes a boost.",
            "[Play Starseed](/games/starseed/) and press Play. Your system is saved in the browser every few seconds.",
          ],
        },
      ],
    },
    {
      heading: "The star's stages",
      blocks: [
        {
          type: "table",
          head: ["Stage", "Mass", "What opens"],
          rows: [
            ["Red dwarf", "from 0", "Rocky and ice worlds, moons"],
            ["Yellow star", "10K", "Ringed worlds"],
            ["White star", "3M", "Deep worlds, the asteroid belt"],
            ["Blue giant", "1B", "Ocean worlds (they grow life) and gas giants"],
            ["Supernova ready", "500B", "Go supernova for starseeds"],
          ],
        },
        {
          type: "p",
          text: "Each later system asks for three times the mass, but your starseeds and upgrades more than make up for it, so every system comes faster than the one before.",
        },
      ],
    },
    {
      heading: "Orbital resonance",
      blocks: [
        {
          type: "p",
          text: "Real planets often go round their star in simple ratios: Neptune makes three trips for every two of Pluto's. In Starseed, when the orbits of two neighbouring worlds lock into **2 : 1** (the outer one about 1.59 times as far out) or **3 : 2** (about 1.31 times), the orbit turns gold and **all your stardust is multiplied**: ×1.5 for each 2 : 1 pair and ×1.25 for each 3 : 2 pair. Pairs multiply each other.",
        },
        {
          type: "tip",
          text: "There is only so much room between the star and the belt. Two 2 : 1 pairs and three 3 : 2 pairs fit all six worlds in tune, for ×4.4 before Harmony makes each pair stronger.",
        },
        {
          type: "p",
          text: "Worlds in tune go round a whole number of times every 90 seconds, so they **line up** on schedule. The clock in the top right counts down. Tap the star within a third of a second of the line-up for a **×10 flare** for 15 seconds, or within a second for ×3. A perfect flare also drops a Solar flare boost every other time.",
        },
      ],
    },
    {
      heading: "Upgrades and boosts",
      blocks: [
        {
          type: "ul",
          items: [
            "**Pull** makes every tap bigger. **Corona** taps the star for you, two times a second at most.",
            "**Gravity** brings comets more often. **Harmony** makes every tuned pair worth more. **Long night** adds hours to your away time.",
            "**Boosts** are earned, never bought: comets and perfect flares drop them. Solar flare doubles everything for 60 seconds, Comet shower sends comets every few seconds, Time warp gives an hour of stardust at once, and Orbit lock keeps every orbit in tune for five minutes.",
          ],
        },
      ],
    },
    {
      heading: "Tips for a faster supernova",
      blocks: [
        {
          type: "ul",
          items: [
            "Tap a lot at the very start: the first rocky world costs only 15 stardust.",
            "Buy a second world early and tune it at once. One 2 : 1 pair already makes everything 1.5 times stronger.",
            "Keep a finger near the star when the alignment clock runs down. A flare is worth far more than a few taps.",
            "Buy a moon as soon as a world is a big part of your output.",
            "Waiting a little past 500B gives more starseeds; more starseeds make the next star much faster.",
            "Not sure what to do? Tap Hops: Teach me points at the comet, the orbit to drag or the buy that pays back fastest.",
          ],
        },
      ],
    },
  ],
  faq: [
    ["Is Starseed free?", "Yes. It plays in the browser with no download and no sign-up, and nothing in it is sold. Make an account to carry your system to another device and to put your starseeds on the leaderboard."],
    ["Does it keep going when I close the game?", "Yes. Your worlds mine at half speed for up to eight hours while you are away, longer with Long night."],
    ["What do I keep after a supernova?", "Starseeds (+50% stardust each, for good), the life your ocean worlds found, your boosts and your star upgrades."],
    ["Are the planets real?", "Their surfaces are: real maps of Mars, Earth, Eris, Saturn, Jupiter, Neptune and the Moon from Solar System Scope, lit by your own star."],
    ["Can I play Starseed on my phone?", "Yes. Tap to pull in stardust, drag a planet to move its orbit and pinch to zoom. The shop sits at the bottom of the screen."],
    ["Is the game the same for everyone?", "Yes. Prices, comets and alignments follow fixed rules; nothing changes based on how much or how often you play."],
  ],
  related: ["how-to-play-puddle-to-sea", "watermelon-game-tips", "logic-puzzles-for-adults"],
};

export default article;
