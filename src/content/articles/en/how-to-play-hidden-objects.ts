import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026). US "hidden objects" 2.4K, "hidden object games" 6.6K (KD 30).
// Diagrams are real levels from the game's own builder, in its three looks.
const article: Article = {
  slug: "how-to-play-hidden-objects",
  game: "hidden",
  title: "How to Play Hidden Objects: Rules, Tips and Tricks",
  seoTitle: "How to Play Hidden Objects: Rules and Tips | GameLake",
  description:
    "How to play a hidden object game: reading the find list, zooming into a busy picture, where things like to hide, Hops' hints, the daily picture, three looks and playing online.",
  published: "2026-11-21",
  updated: "2026-11-21",
  answer:
    "In a hidden object game you get a **busy picture** and a **list of things** to find in it. Tap each thing when you spot it and it's ticked off the list. Things hide **behind other things**, in **piles** and at **small sizes**, so zoom in and search part by part. A wrong tap adds **5 seconds** to your time. Find everything on the list to finish the level.",
  sections: [
    {
      heading: "The goal: find everything on the list",
      blocks: [
        {
          type: "p",
          text: "Each level is one big picture of a room or a place, full of things. The list beside it (or under it on a phone) shows what to find, each as a small picture with its name. Tap a thing in the picture and it's ringed and ticked off. When the last one is found, the level is done.",
        },
        {
          type: "diagram",
          diagram: { kind: "hidden", scene: "toyshop", seed: 77, d: "easy", found: [0, 1, 2] },
          alt: "A busy toy shop drawing with three things ringed in red and a list of six things under it, three of them ticked off.",
          caption: "An Easy level: six things to find; three are ringed and ticked off.",
        },
        {
          type: "ul",
          items: [
            "**Easy** asks for 6 things, **Normal** 8 and **Hard** 10. On harder levels they're smaller and more of them are partly covered.",
            "There are no lives: a **wrong tap adds 5 seconds**, so be sure before you tap.",
            "Your time decides the stars: quick and clean earns three.",
            "[Play Hidden Objects](/games/hidden-objects/) free, with no download.",
          ],
        },
      ],
    },
    {
      heading: "Zoom in and move around",
      blocks: [
        {
          type: "p",
          text: "The picture is bigger than it looks. **Pinch** (or use the mouse wheel) to zoom in, **drag** to move around, and use the small map in the corner to see where you are. On a phone the game starts zoomed in a little, so drag to see the rest. Things on the list are always somewhere in the picture, never outside it.",
        },
      ],
    },
    {
      heading: "Where things like to hide",
      blocks: [
        {
          type: "ul",
          items: [
            "**Behind something.** Only part of a thing may show: the handle of a cup, the tip of a key. On Hard, up to almost half of it can be covered.",
            "**In a pile.** Things are tucked among other bits on shelves, tables, the floor and the ground.",
            "**Small.** A thing can be drawn much smaller than on the list. Its shape stays the same, so look for the shape, not the size.",
            "**Not in the sky.** Things stand on something: a shelf, a counter, a bench or the ground. Search surfaces first.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "hidden", scene: "workshop", seed: 12, d: "hard", found: [1, 4, 7] },
          alt: "A crowded workshop drawing; three small, partly covered things are ringed, with a list of ten under it.",
          caption: "On Hard the things get smaller and hide behind others: look for the shape on the list.",
        },
      ],
    },
    {
      heading: "How to find them faster",
      blocks: [
        {
          type: "ol",
          items: [
            "**Read the whole list first.** You'll often spot one thing while looking for another.",
            "**Search in strips.** Go along one shelf or one row of the picture at a time, left to right.",
            "**Look for one shape.** Hold one outline in your head (round, long, a handle) and sweep for it.",
            "**Zoom into busy corners.** Piles, the floor and the edges hide the most.",
            "**Don't tap at random.** Every wrong tap costs 5 seconds, more than most things take to find.",
          ],
        },
      ],
    },
    {
      heading: "Stuck? Ask Hops",
      blocks: [
        {
          type: "p",
          text: "Tap **Hops' face** in the bar and he puts a dashed ring round the area where one of the things hides and tells you which part of the picture to search. He doesn't point at it exactly, so you still have to find it. A level where you asked Hops stays off the leaderboard.",
        },
        {
          type: "diagram",
          diagram: { kind: "hidden", scene: "library", seed: 5, d: "medium", look: "curio", hint: 2 },
          alt: "A library drawing in warm walnut and lamplight colours with a dashed yellow ring over one area.",
          caption: "Hops' hint: a dashed ring round the area to search, here in the Curio Shop look.",
        },
      ],
    },
    {
      heading: "Levels, the Daily and three looks",
      blocks: [
        {
          type: "ul",
          items: [
            "**Levels never repeat.** Every level is built from its number, so level 12 is the same for everyone but never the same as level 13. The places come back with other things in them and other things to find.",
            "**The Daily** is one Normal picture for everyone, one try a day, with its own leaderboard for the fastest time.",
            "**Three looks.** **Sticker Market** (bright stickers), **Curio Shop** (walnut and lamplight) and **Pencil Hidden Pictures** (a pencil drawing where found things turn to colour). One is free in your language; the others unlock at level 10 and level 20. Every level plays in every look, and each look has its own music.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "hidden", scene: "picnic", seed: 3, d: "easy", look: "pencil", found: [0, 3] },
          alt: "A pencil drawing of a picnic; two found things are shown in colour and the list shows them ticked.",
          caption: "Pencil Hidden Pictures: everything is pencil until you find it.",
        },
      ],
    },
    {
      heading: "Play online with friends",
      blocks: [
        {
          type: "p",
          text: "Online, **2 to 4 players search the same picture**. Whoever taps a thing first wins it, and it's ringed in their colour for everyone. A wrong tap **freezes you for 2 seconds**, so tapping everywhere doesn't pay. When the list is done, the player who found the most wins. Invite friends with a link or a code, or try Quick match.",
        },
      ],
    },
  ],
  faq: [
    ["How do you play a hidden object game?", "Find every thing on the list in a busy picture and tap it. Zoom in and drag to search; a wrong tap adds 5 seconds. Find them all to finish the level."],
    ["How many things do I have to find?", "Easy levels have 6, Normal levels 8 and Hard levels 10. The daily picture has 8."],
    ["What is the best way to find hidden objects?", "Read the whole list first, search the picture in strips, look for each thing's shape rather than its size, and zoom into piles and corners."],
    ["Can I play hidden objects with friends?", "Yes. Online, 2 to 4 players search the same picture and race to tap each thing first. Most things found wins."],
    ["Is it free?", "Yes. Hidden Objects is free in your browser on phones, tablets and computers, with no download."],
  ],
  related: ["how-to-play-spot-the-difference", "how-to-play-memory-card-game"],
};

export default article;
