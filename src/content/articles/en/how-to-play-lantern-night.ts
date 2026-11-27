import type { Article } from "../types";

// Every game gets an English how-to-play (the 900 rule's exception). Lantern Night's own name isn't searched yet, so this is
// its one guide; the idle hub and best-idle-games carry the genre's terms.
const article: Article = {
  slug: "how-to-play-lantern-night",
  game: "lanternnight",
  title: "How to Play Lantern Night: Chains, Lanterns and Festivals",
  seoTitle: "How to Play Lantern Night: Idle Clicker Chain Guide and Tips | GameLake",
  description:
    "How to play Lantern Night, the 3D idle clicker about chain reactions: tap one lantern to light a chain, buy lanterns and a longer glow, hire lamplighters, fill the sky and move the festival to a new town.",
  published: "2026-11-27",
  updated: "2026-11-27",
  answer:
    "In Lantern Night you **tap a lantern and its glow lights every lantern within reach**, which light the next ones, so one tap can run through the whole town. **Every lantern lit pays light**, and each one in a chain pays a little more than the one before. Spend light on **more lanterns**, a **longer glow** that links groups into bigger chains, and **lamplighters** who keep lighting while you are away. Chains of 40 or more send **sky lanterns** up; when the sky is full, the festival **moves to a new town** and you keep **+50% light for good**.",
  sections: [
    {
      heading: "The basics",
      blocks: [
        {
          type: "ul",
          items: [
            "**Tap a lantern** to light it. Its glow reaches the lanterns near it, and the flame spreads from lantern to lantern.",
            "A lit lantern **burns for about six seconds**, then goes dark and can be lit again. Tapping a lantern that is still lit does nothing.",
            "A lantern that is still lit **passes the flame on but pays nothing**, so wait for a group to burn down before you tap it again.",
            "Buy in the dock at the bottom: **Lanterns** (more lanterns), **Town** (make every lantern better) and **Helpers** (lamplighters).",
            "[Play Lantern Night](/games/lantern-night/) and press Play. Your town is saved in the browser every few seconds.",
          ],
        },
      ],
    },
    {
      heading: "The lanterns",
      blocks: [
        {
          type: "table",
          head: ["Lantern", "Opens at", "First one costs", "What it does"],
          rows: [
            ["Paper lantern", "the start", "8", "One more on the strings along the quays"],
            ["Post lantern", "the start", "60", "Brighter, stands along the quay"],
            ["Bridge lights", "2,000 light", "2,500", "Carry a chain across the water"],
            ["River lantern", "40,000 light", "45,000", "Drifts on the water and links both banks; reaches 40% further"],
            ["Kite lantern", "1M light", "1.5M", "Reaches three times as far: jumps a chain over the water"],
            ["Great lantern", "25M light", "40M", "A huge glow and the most light of all"],
          ],
        },
        {
          type: "p",
          text: "Each kind pays **double for every 25** you own, and new lanterns fill the town's spots in order, starting near the camera and spreading along the banks.",
        },
      ],
    },
    {
      heading: "Chains: why one tap beats many",
      blocks: [
        {
          type: "p",
          text: "Every lantern in a chain pays a little more than the one before it (the **chain bonus**, shown in the This chain panel). A chain of 50 lanterns pays far more than 50 single taps, so the game is about making your lanterns **link up**. Two groups that don't quite touch make two small chains; one step of **Longer glow** often joins them into one big one.",
        },
        {
          type: "tip",
          text: "Chains of 40 lanterns or more send a sky lantern up and pay a quarter more. Long chains of 20 or more sometimes find a design for the lantern book: there are 30, and each adds 3% light for good.",
        },
      ],
    },
    {
      heading: "Upgrades and lamplighters",
      blocks: [
        {
          type: "ul",
          items: [
            "**Longer glow**: every lantern reaches 15% further. The most important upgrade early on.",
            "**Brighter paper**: all light ×1.4 per level. **Slow burn**: lanterns stay lit longer. **Festival drum**: long chains pay more.",
            "**Lamplighters** light a lantern every few seconds by themselves. **Quick feet** makes them faster, **Long night** lets away time count longer.",
            "While you are away, lamplighters keep lighting at half speed for up to eight hours.",
          ],
        },
      ],
    },
    {
      heading: "Festivals and new towns",
      blocks: [
        {
          type: "p",
          text: "The festival meter at the top fills as you gather light. When the sky is full, tap **Next festival** and pick the next town: **Harbour Night** (piers and boats), **Mountain Steps** (terraces joined by long stairs) or **Canal Maze** (many small bridges). Light, lanterns and upgrades start over, but every festival finished adds **+50% light for good**, and your lantern book stays, so each town comes faster than the one before.",
        },
      ],
    },
    {
      heading: "Tips",
      blocks: [
        {
          type: "ul",
          items: [
            "At the start, buy paper lanterns until the string links up with the post lantern, then take a level of Longer glow.",
            "Hire your first lamplighter early: even one keeps the town paying while you look at the shop.",
            "Tap the dark group with the most lanterns in it first; leave small groups for the lamplighters.",
            "Kite lanterns carry chains to the far bank: buy one as soon as it opens.",
            "Stuck? Tap Hops: Teach me rings the lantern that starts the longest chain, or lights up the buy that pays back fastest.",
          ],
        },
      ],
    },
  ],
  faq: [
    ["Is Lantern Night free?", "Yes. It plays in the browser with no download and no sign-up. Make an account to carry your town to another device and to put your festivals on the leaderboard."],
    ["Does it keep going when I close the game?", "Yes, once you have a lamplighter: they light lanterns at half speed for up to eight hours while you are away, longer with Long night."],
    ["What do I keep when the festival moves on?", "+50% light for every festival finished, the lantern book and your records. Light, lanterns and upgrades start over in the new town."],
    ["Can I play Lantern Night on my phone?", "Yes. Tap a lantern to light it, drag to look along the water and pinch to zoom. The shop dock sits at the bottom."],
    ["Can I play against a friend?", "Yes. Challenge a friend: you both get the same new Riverside Quay for three minutes, and whoever gathers the most light wins."],
    ["Is the game the same for everyone?", "Yes. Prices, lamplighters and the lantern book follow fixed rules; nothing changes based on how much or how often you play."],
  ],
  related: ["best-idle-games", "how-to-play-candy-counter", "how-to-play-starseed", "how-to-play-puddle-to-sea"],
};

export default article;
