import type { Article } from "../types";

// Every game gets an English how-to-play (the 900 rule's exception). Rift Patrol is a playtest: English only.
const article: Article = {
  slug: "how-to-play-rift-patrol",
  game: "riftpatrol",
  title: "How to Play Rift Patrol: Read the Sights, Shoot First",
  seoTitle: "How to Play Rift Patrol: Rail Shooter Guide, Lock-On Sights and the Two Kings | GameLake",
  description:
    "How to play Rift Patrol, the light-gun rail shooter: read the lock-on sights, land headshots, clear each stop so its rift closes, watch the sky, beat both kings and survive Endless.",
  published: "2026-11-30",
  updated: "2026-11-30",
  answer:
    "In Rift Patrol the **camera carries you through the city on rails**, stop by stop, and swings round to wherever **monsters come through rifts**. You **aim and shoot**. When a monster is about to strike, the camera **punches in on it in slow motion** and a **sight closes on it**: green, yellow, then red. Shoot it before the sight locks or you lose one of your **five lives**. Clear a stop and its **rift closes**, then the camera moves on. Map 1, Downtown, ends with the **Brute King**; his rift takes you to Map 2, **the Harbour**, and the **Deep King**. **Endless** loops both maps with waves that keep growing.",
  sections: [
    {
      heading: "The basics",
      blocks: [
        {
          type: "ul",
          items: [
            "**Aim** with the mouse and click to shoot. On a phone, hold it sideways and tap where you want to shoot.",
            "You have **six rounds**. Press **R**, right click or the **Reload** button to reload; an empty gun can't fire.",
            "You have **five lives**. A monster whose sight locks strikes you; a fireball that reaches you does too.",
            "[Play Rift Patrol](/games/rift-patrol/) and press Play.",
          ],
        },
      ],
    },
    {
      heading: "Read the sights",
      blocks: [
        {
          type: "p",
          text: "A monster that has reached its spot stops and gets ready to strike. A **sight** appears around it, wide and green, and spins as it closes in: **yellow** halfway, **red** and blinking just before the strike. The tighter and redder the sight, the sooner it hits you, so shoot the **reddest sight first**, not the nearest monster. Imps and claws leap at you when their sight locks, brutes swing their mace and casters throw a fireball.",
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
            ["Imp (red or teal)", "Runs to a spot, then leaps at you when its sight locks", "Two body shots or one headshot"],
            ["Claw (grey)", "Small and quick, its sight closes fastest", "Two body shots or one headshot"],
            ["Caster (violet)", "Throws fireballs from the back", "Shoot it, and shoot the fireball out of the air"],
            ["Brute (orange)", "Big, slow, swings a mace", "Six body shots or three headshots"],
          ],
        },
      ],
    },
    {
      heading: "Where they come from",
      blocks: [
        {
          type: "p",
          text: "Downtown has fourteen stops before the King: South Street with a rift up the road and a doorway on each side, the crossroads, the plaza, a back alley, the car park, Main Avenue and Civic Square. The Harbour has thirteen more: the dock gate, the quay, the container yard, the warehouse, the shore road and the pier. Each map gets harder stop by stop. When a **tear opens in the sky**, an imp falls straight down in front of you. Imps that stop far away **throw rocks**: shoot them out of the air. Monsters that stop behind cover step out to get a clear swing, so wait for them.",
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
            "Every five hits in a row raise your **multiplier**, up to ×5. A miss or a hit on you resets it.",
            "Headshots fill the **Rift Rush** meter. When it's full, time slows for five seconds.",
            "Clear a stop fast: the bonus starts at 1,500 points and drops every second.",
          ],
        },
      ],
    },
    {
      heading: "The Brute King",
      blocks: [
        {
          type: "p",
          text: "In Civic Square the Brute King walks out of a red rift. When he **raises his mace**, his eyes glow and a dashed sight closes on him: shoot his eyes twice to **stagger** him and stop the slam. Every other swing he calls an imp through his rift and drops a claw from the sky, so clear them between swings. Beat him and you **jump through his rift** to the Harbour with your lives full again; the **Deep King** rises at the end of the pier and fights the same way, only faster. In **Endless** every stop is a wave, and every third wave gives you a perk: more damage, a quicker reload or a life back.",
        },
      ],
    },
  ],
  faq: [
    ["Is Rift Patrol free?", "Yes. It plays in the browser with no download and no sign-up."],
    ["What do the circles around the monsters mean?", "They're lock-on sights: the monster is about to strike. Shoot it before the sight turns red and locks."],
    ["Why did I lose a life without a monster next to me?", "A caster's fireball reached you. Shoot fireballs out of the air."],
    ["Can I play Rift Patrol on my phone?", "Yes. Hold the phone sideways and tap to shoot. The Reload button sits at the bottom right."],
  ],
  related: ["how-to-play-armory-range", "how-to-play-hardest-game", "how-to-play-tower-defense"],
};

export default article;
