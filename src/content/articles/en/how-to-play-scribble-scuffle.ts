import type { Article } from "../types";

// Every game gets an English how-to-play (Shoaib, 21 Nov 2026), whatever its volume. Ahrefs 28 Nov 2026 (US): draw-and-fight
// terms are under 50 searches ("draw and fight" 30, "draw fight game" 20), so this is the only guide.
const article: Article = {
  slug: "how-to-play-scribble-scuffle",
  game: "scribble",
  title: "How to Play Scribble Scuffle: Draw a Fighter and Watch It Brawl",
  seoTitle: "How to Play Scribble Scuffle: Rules and Tips | GameLake",
  description:
    "How to play Scribble Scuffle: draw a fighter in 20 seconds, see how your drawing becomes body, limbs and weapons, and the goofy traits that decide every fight.",
  published: "2026-11-28",
  updated: "2026-11-28",
  answer:
    "In Scribble Scuffle you have **20 seconds** to draw a fighter in black or blue ink. Press ready and your doodle comes to life with **HP** and a few **goofy traits**, then fights another doodle **on its own**. Closed shapes become solid body parts, lines become limbs, pointy corners hit harder, and how big you draw matters.",
  sections: [
    {
      heading: "The rules",
      blocks: [
        {
          type: "ul",
          items: [
            "Press **Play** and draw on the paper. The clock starts with your first line, and the fight starts when you press **ready** or the clock runs out.",
            "Your doodle gets **HP** from how much ink you used. Then a rival doodle is sketched in by a pencil and named after its shape: the potato, the spiky star, the robot.",
            "The doodles walk, jump and swing at each other by themselves. Knock out the other doodle, or have more HP left when the 45-second clock runs out.",
            "Beat rivals one after another: every fifth one is a giant boss. [Play Scribble Scuffle](/games/scribble-scuffle/) to start.",
          ],
        },
      ],
    },
    {
      heading: "How your drawing becomes a fighter",
      blocks: [
        {
          type: "table",
          head: ["You draw", "It becomes"],
          rows: [
            ["A closed shape (circle, box, blob)", "A solid body part. The biggest, best-connected one is the body"],
            ["A line", "A limb: legs if it reaches the ground, arms at the sides, wings if it's big and sits up high"],
            ["A long thin thing held in a hand", "A weapon that swings with the arm and hits harder"],
            ["A pointy corner", "A spike: hits that land with it do extra damage"],
            ["Bits that touch nothing", "Loose parts that fall off when the fight starts"],
          ],
        },
        {
          type: "p",
          text: "Size counts too. A tiny doodle is quick and fragile, a giant one is heavy, tanky and slow. More ink means more HP but a slower fighter.",
        },
      ],
    },
    {
      heading: "Goofy traits and mid-fight scribbles",
      blocks: [
        {
          type: "p",
          text: "Every doodle gets one or two traits from its shape (too many legs and it trips, wings and it flies away when hurt, very pointy and it sometimes pokes itself) and one personality: sneezing, hiccups, dance breaks, snacks, a short temper or lucky socks. They're random, so the underdog wins more often than you'd think.",
        },
        {
          type: "p",
          text: "You get **two scribbles** in every fight. Draw anywhere on the page and your scribble drops in as a pebble, a brick or an anvil (more ink makes it heavier). A flat line on the ground becomes a banana peel. Careful: your drops can land on your own doodle too.",
        },
      ],
    },
    {
      heading: "Tips",
      blocks: [
        {
          type: "ul",
          items: [
            "Make sure every part touches the body, or it falls off.",
            "Give your fighter legs to walk; with no legs it hops along.",
            "A sword or spear held in a hand is one of the strongest things you can draw.",
            "Every doodle you draw is kept in the stampbook with its wins and losses. Tap a stamp to fight with it again.",
          ],
        },
      ],
    },
  ],
  faq: [
    ["Is Scribble Scuffle free?", "Yes. It plays in the browser with no download and no sign-up."],
    ["Do I control my fighter?", "No. You draw it, and it fights on its own. You can still drop two scribbles in every fight."],
    ["Can I play Scribble Scuffle with friends?", "Online play is coming. For now the party brawl fills the empty seats with doodles."],
  ],
  related: ["how-to-play-hardest-game"],
};

export default article;
