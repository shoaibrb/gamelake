import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026). US "spot the difference" 22K a month (KD 37),
// "find the difference" 8.4K. Diagrams are real levels from the game's own builder, in its three looks.
const article: Article = {
  slug: "how-to-play-spot-the-difference",
  game: "spotdiff",
  title: "How to Play Spot the Difference: Rules, Tips and Tricks",
  seoTitle: "How to Play Spot the Difference: Rules and Tips | GameLake",
  description:
    "How to play spot the difference: what counts as a difference, how to scan two pictures quickly, Easy, Normal and Hard levels, the daily picture and playing online with friends.",
  published: "2026-11-21",
  updated: "2026-11-21",
  answer:
    "In spot the difference you compare **two pictures that look the same** and tap every place where they **don't match**. A difference can be something **missing**, a **different colour**, a **different shape**, **bigger or smaller**, **moved**, **turned the other way**, or **more or fewer** of something. Tap it on either picture; a wrong tap adds **5 seconds** to your time. Find them all to finish the level.",
  sections: [
    {
      heading: "The goal: find every difference",
      blocks: [
        {
          type: "p",
          text: "Each level shows two pictures of the same room or place. A few things were changed in one of them. Tap a change on **either picture** and it gets circled on both; the dots under the pictures count how many are left. When the last one is circled, the level is done.",
        },
        {
          type: "diagram",
          diagram: { kind: "spotdiff", scene: "kitchen", seed: 11, d: "easy", marks: [0, 1, 2, 3, 4] },
          alt: "Two drawings of a kitchen side by side; five changes are circled in red on the right one.",
          caption: "An Easy level: five differences, circled the way the game marks them.",
        },
        {
          type: "ul",
          items: [
            "**Easy** has 5 bigger differences, **Normal** 7 and **Hard** 9 smaller ones.",
            "There are no lives: a **wrong tap adds 5 seconds** to your time, so look before you tap.",
            "Your time decides the stars: quick and clean earns three.",
            "[Play Spot the Difference](/games/spot-the-difference/) free, with no download.",
          ],
        },
      ],
    },
    {
      heading: "What counts as a difference",
      blocks: [
        {
          type: "p",
          text: "Almost anything in the picture can change. These are the kinds of change to look for, from the easiest to see to the hardest:",
        },
        {
          type: "ul",
          items: [
            "**Missing or extra**: a cup, a cloud or a cat is in one picture only.",
            "**Colour**: a red jar is blue in the other picture. On Hard the new colour is a near one, like orange for red.",
            "**Another version**: a picture frame shows a different painting, a clock other times.",
            "**How many**: one more book on the shelf, one fewer flower in the vase.",
            "**Size**: a plant or a lamp is a little smaller.",
            "**Moved**: a basket or a chair stands somewhere else along the floor.",
            "**Turned**: a cat or a teapot faces the other way.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "spotdiff", scene: "bedroom", seed: 5, d: "hard", marks: [2, 3, 8] },
          alt: "Two drawings of a bedroom; three small changes are circled on the right.",
          caption: "On Hard the changes get smaller: something turned round, a little smaller, or one more of something.",
        },
      ],
    },
    {
      heading: "How to find them faster",
      blocks: [
        {
          type: "ol",
          items: [
            "**Work in strips.** Compare the top of both pictures, then the middle, then the bottom, instead of jumping around.",
            "**One object at a time.** Look at one thing in the first picture, then the same thing in the second.",
            "**Colours first, then counting, then direction.** Colour changes jump out; counts and turned objects need a closer look.",
            "**Check the edges.** Corners, the sky and the floor are easy to skip.",
            "**Don't guess.** Every wrong tap costs 5 seconds, more than most differences take to find.",
          ],
        },
      ],
    },
    {
      heading: "Stuck? Ask Hops",
      blocks: [
        {
          type: "p",
          text: "Tap **Hops' face** in the bar and he circles the area where a difference hides and tells you which part of the picture to look at. He doesn't say what it is, so you still have to spot it. A level where you asked Hops stays off the leaderboard.",
        },
        {
          type: "diagram",
          diagram: { kind: "spotdiff", scene: "cafe", seed: 8, d: "medium", look: "wash", hint: 4 },
          alt: "Two watercolour drawings of a café with a dashed yellow ring over the same area of both.",
          caption: "Hops' hint: a dashed ring round the area to search, here in the Watercolour Atelier look.",
        },
      ],
    },
    {
      heading: "Levels, the Daily and three looks",
      blocks: [
        {
          type: "ul",
          items: [
            "**Levels never repeat.** Every level is built from its number, so level 12 is the same for everyone but never the same as level 13. The rooms come back with other things in them and other differences.",
            "**The Daily** is one Normal picture for everyone, one try a day, with its own leaderboard for the fastest time.",
            "**Three looks.** Funny Pages (ink cartoon) is free, **Watercolour Atelier** unlocks at level 10 and **Clay Diorama** at level 20. Every level plays in every look, with the differences in the same places, and each look has its own music.",
          ],
        },
      ],
    },
    {
      heading: "Play online with friends",
      blocks: [
        {
          type: "p",
          text: "Online, **2 to 4 players share one picture**. Whoever taps a difference first wins it, and it's circled in their colour for everyone. A wrong tap **freezes you for 2 seconds**, so tapping everywhere doesn't pay. When every difference is found, the player with the most wins. Invite friends with a link or a code, or try Quick match.",
        },
      ],
    },
  ],
  faq: [
    ["How do you play spot the difference?", "Compare two nearly identical pictures and tap every place where they differ. Find all the differences to finish the level; a wrong tap adds 5 seconds."],
    ["How many differences are there?", "Easy levels have 5, Normal levels 7 and Hard levels 9. The daily picture has 7."],
    ["What is the best way to find differences?", "Scan in strips (top, middle, bottom), compare one object at a time, and check colours first, then counts, then which way things face."],
    ["Can I play spot the difference with friends?", "Yes. Online, 2 to 4 players share one picture and race to tap each difference first. Most differences wins."],
    ["Is it free?", "Yes. Spot the Difference is free in your browser on phones, tablets and computers, with no download."],
  ],
  related: ["how-to-play-memory-card-game", "how-to-play-water-sort-puzzle"],
};

export default article;
