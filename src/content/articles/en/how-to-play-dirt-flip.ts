import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026).
const article: Article = {
  slug: "how-to-play-dirt-flip",
  game: "dirtflip",
  title: "How to Play Dirt Flip: Controls, Flips and Stars",
  seoTitle: "How to Play Dirt Flip: Motorcycle Game Controls and Tips | GameLake",
  description:
    "How GameLake's motorcycle game Dirt Flip works: gas, brake and lean, landing on both wheels, flips that take time off, checkpoints, stars, the Daily trail and racing a friend.",
  published: "2026-11-24",
  updated: "2026-11-24",
  answer:
    "In Dirt Flip you ride a dirt bike from the start line to the finish arch. **Hold gas** to ride, **lean back and forward** to keep the bike level, and **land on both wheels**. If the rider's head or back hits the ground you **crash and restart at the last flag**. Every **flip** you land takes **1.5 seconds** off your time, and a fast finish earns up to **three stars**.",
  sections: [
    {
      heading: "Controls",
      blocks: [
        {
          type: "ul",
          items: [
            "**Gas:** ↑ or W on a keyboard, the coral GAS button on a phone.",
            "**Brake:** ↓ or S, or the brake button.",
            "**Lean back:** ← or A. In the air it turns the bike backwards. On the ground, with gas held, it pops a wheelie.",
            "**Lean forward:** → or D. In the air it turns the bike forwards. On the ground it does nothing while both wheels are down.",
            "**Back to the last flag:** R, or the flag button.",
            "Phones play on their side: gas and brake under the right thumb, the two leans (‹ ›) under the left.",
            "[Play Dirt Flip](/games/motorcycle-game/) free, with no download.",
          ],
        },
      ],
    },
    {
      heading: "Riding and landing",
      blocks: [
        {
          type: "p",
          text: "The bike rides on two springy wheels. Keep gas on to climb ramps and clear gaps: a slow take-off falls short of the landing ramp and drops into the pit, and touching the bottom of a pit sends you back to the last flag. In the air, lean until the bike matches the slope you're about to land on. Both wheels down at once is the cleanest landing; one wheel first is fine as long as the rider stays upright. Gas in the air also tips the nose up a little, the way a real dirt bike does.",
        },
      ],
    },
    {
      heading: "Wheelies",
      blocks: [
        {
          type: "p",
          text: "Hold lean back with the gas on and the front wheel comes up. The rider feathers it on his own, so the bike settles into a wheelie instead of looping over, and you can ride it as long as you hold both. Pop a wheelie just before a log, crate or step and the front wheel rides up onto it instead of hitting it square. Hard braking dips the nose the other way. Leaning forward with both wheels on the ground does nothing, so it can't stand the bike on its nose.",
        },
      ],
    },
    {
      heading: "Crashes and checkpoint flags",
      blocks: [
        {
          type: "p",
          text: "A crash happens when the rider's head or back touches the ground, a ramp, a crate or a barrel. The rider tumbles off and a second later you're back at the last yellow flag you passed, standing still. The clock keeps running, so a crash costs time but never the level.",
        },
      ],
    },
    {
      heading: "Flips, time and stars",
      blocks: [
        {
          type: "p",
          text: "Each full turn in the air that you land without crashing takes 1.5 seconds off your finish time; two turns in one jump take off three. Every level has a time for three stars and one for two, shown on the finish card; any finish is at least one star and opens the next level. The star times were set by Hops riding every level well, so three stars needs clean lines and a flip or two where the air is big enough.",
        },
      ],
    },
    {
      heading: "Two worlds, twenty levels",
      blocks: [
        {
          type: "p",
          text: "Pine Ridge (levels 1 to 10) starts gently with bumps and short gaps, then adds crate stacks, log runs, tabletops and hill climbs. Golden Hour (levels 11 to 20) rides at sunset with longer gaps, stairs of steps, hay crates and double and triple jumps, ending at Last Light, the longest trail in the game.",
        },
      ],
    },
    {
      heading: "Tips",
      blocks: [
        {
          type: "ul",
          items: [
            "**Never lift off the gas on a kicker.** Speed is what carries you over the gap.",
            "**Match the landing.** A landing ramp that slopes away wants the nose slightly down.",
            "**Flip only on big jumps.** A full turn needs nearly a second of air.",
            "**Slow down for crates.** Brake, ride up the plank, and lean back a touch as you drop off the far side.",
            "**Ask Hops.** Tap his face and his ghost rides beside you, leaning where he leans (that run counts as practice).",
          ],
        },
      ],
    },
    {
      heading: "Daily trail and Challenge",
      blocks: [
        {
          type: "p",
          text: "The Daily trail is one level a day, the same for everyone, with one go: your time goes on the Daily board. Challenge puts you and a friend on the same level at the same moment; you see their progress along the track, and the first rider across the finish wins.",
        },
      ],
    },
  ],
  related: ["how-to-play-tower-defense"],
  faq: [
    ["How do you do a flip in a motorcycle game?", "Hold lean back (or lean forward) while you're in the air and let go just before the landing so the wheels touch first. In Dirt Flip each landed flip takes 1.5 seconds off your time."],
    ["Why does my rider keep crashing?", "Usually the bike lands nose-first or on its back. Lean so the wheels match the slope before you touch down, and keep the gas on so you reach the landing ramp."],
    ["How do you do a wheelie in Dirt Flip?", "Hold lean back while the gas is on. The front wheel lifts and the rider keeps it balanced for as long as you hold both; use it to hop the front wheel onto logs, crates and steps."],
    ["Is Dirt Flip free?", "Yes. It's free on phone and computer, with no account and no download."],
    ["Can I play Dirt Flip with a friend?", "Yes. Choose Challenge on the start card and send the link: you race the same level together."],
  ],
};

export default article;
