import type { Article } from "../types";

// Every game gets an English how-to-play (the 900 rule's exception). Rift Patrol is a playtest: English only.
const article: Article = {
  slug: "how-to-play-rift-patrol",
  game: "riftpatrol",
  title: "How to Play Rift Patrol: Shoot the Monsters, Seal the Rift",
  seoTitle: "How to Play Rift Patrol: Rail Shooter Guide, Rifts and the Brute King | GameLake",
  description:
    "How to play Rift Patrol, the light-gun rail shooter: read the warning rings, land headshots, seal each rift by shooting its cracks, save people from the imps and beat the Brute King at the end of Downtown.",
  published: "2026-11-30",
  updated: "2026-11-30",
  answer:
    "In Rift Patrol the **camera walks you down a street on rails** and you **aim and shoot** the monsters coming through a rift. **Every monster shows a ring before it strikes**: green, yellow, then red. Shoot it before red or you lose one of your **five lives**. After each wave the **rift cracks**: shoot every glowing crack to **seal it**. **Never shoot people**, and shoot the imp dragging someone to **win a life back**. Map 1, Downtown, ends with the **Brute King**.",
  sections: [
    {
      heading: "The basics",
      blocks: [
        {
          type: "ul",
          items: [
            "**Aim** with the mouse and click to shoot. On a phone, hold it sideways and tap where you want to shoot.",
            "You have **six rounds**. Press **R**, right click or the **Reload** button to reload; an empty gun can't fire.",
            "You have **five lives**. A monster whose ring turns red strikes you; a fireball that reaches you does too.",
            "[Play Rift Patrol](/games/rift-patrol/) and press Play.",
          ],
        },
      ],
    },
    {
      heading: "The monsters",
      blocks: [
        {
          type: "table",
          head: ["Monster", "What it does", "How to drop it"],
          rows: [
            ["Imp (red)", "Runs to a spot, then leaps at you when its ring is red", "Two body shots or one headshot"],
            ["Claw (grey)", "Small and quick, punches", "Two body shots or one headshot"],
            ["Caster (violet)", "Throws fireballs from the back", "Shoot it, and shoot the fireball out of the air"],
            ["Brute (orange)", "Big, slow, swings a mace", "Six body shots or three headshots"],
            ["Dragger (grey)", "Grabs a person and drags them to the rift", "Shoot it before it reaches the rift"],
          ],
        },
      ],
    },
    {
      heading: "Seal the rift",
      blocks: [
        {
          type: "p",
          text: "When a wave is down, **glowing cracks** open on the rift's edge and a timer runs. Shoot all of them before it runs out and the rift shrinks a step. After the third set it seals for good, with a bonus that starts at 4,000 points and shrinks every second the street took. Miss a crack and the next wave is bigger, so keep your aim on the rim.",
        },
      ],
    },
    {
      heading: "Headshots, streaks and Rift Rush",
      blocks: [
        {
          type: "ul",
          items: [
            "A **headshot** does double damage and pays double.",
            "Every five hits in a row raise your **multiplier**, up to ×5. A miss, a hit on a person or a hit on you resets it.",
            "Headshots fill the **Rift Rush** meter. When it's full, time slows for five seconds.",
            "Shooting a **person** costs a life and 300 points.",
          ],
        },
      ],
    },
    {
      heading: "The Brute King",
      blocks: [
        {
          type: "p",
          text: "At the end of Downtown the Brute King walks out of a red rift. When he **raises his mace**, his eyes glow: shoot them twice to **stagger** him and stop the slam. He calls imps through the rift now and then, and sometimes the rift cracks: **seal the cracks** and he takes double damage for eight seconds.",
        },
      ],
    },
  ],
  faq: [
    ["Is Rift Patrol free?", "Yes. It plays in the browser with no download and no sign-up."],
    ["How do I get lives back?", "Shoot the imp dragging a person towards the rift. The person runs free and you get a life back, up to five."],
    ["Why did I lose a life without being hit?", "You shot a person, or a fireball reached you. Shoot fireballs out of the air."],
    ["Can I play Rift Patrol on my phone?", "Yes. Hold the phone sideways and tap to shoot. The Reload button sits at the bottom right."],
  ],
  related: ["how-to-play-armory-range", "how-to-play-hardest-game", "how-to-play-tower-defense"],
};

export default article;
