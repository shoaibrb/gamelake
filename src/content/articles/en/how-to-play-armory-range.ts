import type { Article } from "../types";

// Every game gets an English how-to-play (the 900 rule's exception). Ahrefs 29 Nov 2026: no question term about this kind
// of game reaches 900 in any market ("how to get gun 51 in stick merge" 0–10), so this is Armory Range's one guide.
const article: Article = {
  slug: "how-to-play-armory-range",
  game: "armory",
  title: "How to Play Armory Range: Upgrade Guns and Clear the Range",
  seoTitle: "How to Play Armory Range: Gun Game Guide, Upgrades and Tips | GameLake",
  description:
    "How to play Armory Range, the first-person gun game: buy guns, put two of the same gun together to make a better one, clear each mission's crew, land headshots and perfect reloads, and grow your armory from a pistol to a minigun.",
  published: "2026-11-30",
  updated: "2026-11-30",
  answer:
    "In Armory Range you **aim at the crew coming through the range and your gun fires by itself** while the crosshair is on a target. **Every kill pays coins**, twice as many for a **headshot**. Spend coins on new guns in the **armory**: **put two of the same gun together and you get the next, stronger one**, from a Pip pistol up to a Spinner minigun. Hold your strongest gun, clear each **mission** before the crew wears you down, and land **perfect reloads** for extra damage.",
  sections: [
    {
      heading: "The basics",
      blocks: [
        {
          type: "ul",
          items: [
            "**Aim** with the mouse, or drag a finger on a phone. The gun fires on its own while the crosshair is on a target; a mouse click fires too.",
            "**Every enemy warns before it shoots**: a ring closes around it. Drop the ones whose ring is nearly closed first.",
            "**Clear the mission**: take down the whole crew before your health runs out. Stars depend on how much health you keep.",
            "Open the **armory** (the button at the top on a computer, or E / Tab; the dock on a phone) to buy guns and put pairs together.",
            "[Play Armory Range](/games/armory-range/) and press Play. Your armory is saved in the browser.",
          ],
        },
      ],
    },
    {
      heading: "Guns: two of a kind make a better one",
      blocks: [
        {
          type: "p",
          text: "Buy a gun into a free slot of the rack (12 slots). Drag a gun onto one exactly like it and they become **one gun of the next tier**, which does about **twice the damage**. Tap a gun to hold it. The rack's guns also earn coins while you play and, at half rate, for up to two hours while you are away.",
        },
        {
          type: "table",
          head: ["Tiers", "Guns"],
          rows: [
            ["1–3", "Pip (pistol), Warden (service pistol), Six-Shot (revolver)"],
            ["4–6", "Buzz (machine pistol), Hornet (SMG), Wasp (compact SMG)"],
            ["7–8", "Thumper (pump shotgun), Breacher (auto shotgun)"],
            ["9–11", "Ranger (carbine), Marshal (battle rifle), Viper (bullpup)"],
            ["12–14", "Hawkeye (marksman rifle), Longshot (sniper), Anvil (heavy sniper)"],
            ["15–16", "Reaper (machine gun), Spinner (minigun)"],
          ],
        },
        {
          type: "p",
          text: "After the Spinner the line starts again as the black-and-gold **Mk II** series (tiers 17–32), then the gunmetal **Mk III** (33–48), and after that every new tier adds a **star**, so the armory keeps growing.",
        },
        {
          type: "tip",
          text: "Every five minutes the supply box unlocks: tap it for a free gun, sometimes one tier above the one you would buy.",
        },
      ],
    },
    {
      heading: "The crew",
      blocks: [
        {
          type: "table",
          head: ["Enemy", "What to know"],
          rows: [
            ["Grunt", "Walks in, stops and shoots after its warning ring closes."],
            ["Runner", "Fast and fragile, never shoots: drop it before it crosses the range."],
            ["Shield", "Carries a shield that stops body shots: aim for the head."],
            ["Heavy", "Takes far more hits and shoots harder. Start on it early."],
            ["Boss", "Ends some missions: lots of health and bursts of three shots."],
          ],
        },
        {
          type: "p",
          text: "Enemies come through doorways at three distances and duck behind crates and barrels. Shots stop on cover, so wait for a target to step out.",
        },
      ],
    },
    {
      heading: "Headshots, streaks and reloads",
      blocks: [
        {
          type: "ul",
          items: [
            "**Headshots** do double damage and pay double coins.",
            "**Streaks**: every three kills without taking a hit raises your coin multiplier by ×0.25, up to ×2.5. Getting hit resets it.",
            "**Reload** with R, the Reload button on a phone, or by tapping the ammo box. The ring round the crosshair fills while you reload: press again while it passes the **gold mark** for a **perfect reload** (a full magazine at once and +25% damage for that magazine). Missing the mark jams the gun for a moment.",
            "**Snipers** (Hawkeye, Longshot, Anvil) zoom in on a headshot that kills; a one-shot headshot slows time for a moment.",
          ],
        },
      ],
    },
    {
      heading: "Ammo upgrades",
      blocks: [
        {
          type: "table",
          head: ["Upgrade", "What it does"],
          rows: [
            ["Heavy Rounds", "Every gun hits 10% harder per level; every 10 levels doubles it"],
            ["Extended Mags", "10% more rounds per magazine"],
            ["Quick Hands", "Reloads 6% faster per level"],
            ["Hollow Tips", "Headshots hit harder"],
          ],
        },
      ],
    },
    {
      heading: "Tips",
      blocks: [
        {
          type: "ul",
          items: [
            "Always hold your strongest gun: tap it in the rack after every upgrade.",
            "Fill the rack with the cheapest gun, then put pairs together; a full rack can't take a new gun until you combine two.",
            "If a mission is too hard, replay an earlier one: you keep every coin you earned, even when you fail.",
            "Shields and Heavies first, Runners as they come, Grunts last unless their ring is nearly closed.",
            "Spend early coins on Heavy Rounds once your rack is full: it makes every gun stronger.",
          ],
        },
      ],
    },
  ],
  faq: [
    ["Is Armory Range free?", "Yes. It plays in the browser with no download and no sign-up."],
    ["How do I get a better gun?", "Buy two of the same gun and drag one onto the other: they become one gun of the next tier with about twice the damage."],
    ["What is the strongest gun?", "The Spinner minigun ends each series. After it come the Mk II and Mk III series, then guns with stars, so there is always a stronger one to make."],
    ["Do I lose my coins if I fail a mission?", "No. Every coin from kills stays yours; only the clear bonus is missed. Replay the mission or an earlier one."],
    ["Can I play Armory Range on my phone?", "Yes. Drag a finger to aim; the gun fires by itself on a target. Reload and the armory sit in the dock at the bottom."],
    ["Does it keep earning when I close the game?", "Yes. The guns in your rack earn coins at half rate for up to two hours while you are away."],
  ],
  related: ["how-to-play-hardest-game", "how-to-play-scribble-scuffle", "how-to-play-tower-defense"],
};

export default article;
