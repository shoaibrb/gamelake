import type { Article, WaterSortDiagram } from "../types";

/*
 * The walkthrough level was checked with the game engine (src/games/watersort/engine.ts):
 * every pour is legal, the board ends sorted, and solveBest finds no line shorter than 7 pours.
 * Colours: 0 red heart, 1 yellow star, 2 blue drop.
 */
const steps: { jars: number[][]; pour?: [number, number]; good?: number[] }[] =
  [
    { jars: [[0, 2, 2, 1], [0, 1, 0, 0], [2, 1, 1, 2], [], []], pour: [0, 3] },
    { jars: [[0, 2, 2], [0, 1, 0, 0], [2, 1, 1, 2], [1], []], pour: [2, 0] },
    { jars: [[0, 2, 2, 2], [0, 1, 0, 0], [2, 1, 1], [1], []], pour: [2, 3] },
    { jars: [[0, 2, 2, 2], [0, 1, 0, 0], [2], [1, 1, 1], []], pour: [0, 2] },
    { jars: [[0], [0, 1, 0, 0], [2, 2, 2, 2], [1, 1, 1], []], pour: [1, 0] },
    { jars: [[0, 0, 0], [0, 1], [2, 2, 2, 2], [1, 1, 1], []], pour: [1, 3] },
    { jars: [[0, 0, 0], [0], [2, 2, 2, 2], [1, 1, 1, 1], []], pour: [1, 0] },
    {
      jars: [[0, 0, 0, 0], [], [2, 2, 2, 2], [1, 1, 1, 1], []],
      good: [0, 2, 3],
    },
  ];
const step = (i: number): WaterSortDiagram => ({
  kind: "watersort",
  ...steps[i],
});

const article: Article = {
  slug: "how-to-play-water-sort-puzzle",
  game: "watersort",
  title: "How to Play Water Sort Puzzle: Rules and First Levels",
  seoTitle: "How to Play Water Sort Puzzle: Rules | GameLake",
  description:
    "Learn Water Sort in five minutes: the pour rules, how much water moves, and a pour-by-pour walkthrough of a small level, checked by the game's own solver.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "In Water Sort you pour coloured water between jars until **every jar holds a single colour**. Tap a jar, then tap another to pour: water can only go **onto the same colour or into an empty jar**, and each jar holds 4 layers. All the matching layers on top pour together, as many as fit.",
  sections: [
    {
      heading: "The rules",
      blocks: [
        {
          type: "ul",
          items: [
            "**Goal:** sort the water so each jar is full of one colour (or empty). A finished jar gets a gold stopper.",
            "**Pouring:** tap the jar to pour from, then the jar to pour into.",
            "**Matching:** water lands only on the **same colour**, or in an **empty jar**. A full jar takes nothing.",
            "**Capacity:** every jar holds **4 layers**.",
            "**Order:** only the top colour can move. Layers underneath wait until everything above them has gone.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [[3, 1], [2, 3, 0], [0, 0, 0, 0], []],
            good: [3],
            bad: [1, 2],
          },
          alt: "Four jars. The first has green with yellow on top. The second has blue, green and red on top. The third is full of red. The fourth is empty and ringed in lime; the second and third are ringed in orange.",
          caption:
            "Where can the yellow go? Into the empty jar (lime). Not onto the red, and not into the full jar (orange).",
        },
        {
          type: "p",
          text: "Every colour has its own symbol on each layer (a heart for red, a star for yellow, a drop for blue and so on), so you can play by shape if colours are hard to tell apart.",
        },
      ],
    },
    {
      heading: "How much water moves",
      blocks: [
        {
          type: "p",
          text: "A pour moves **all the layers of the top colour that sit together**, as long as there's room. If the jar you pour into has less space than that, only as much as fits moves across, and the rest stays behind.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [[2, 1, 1, 1], [0, 0, 1], []],
            pour: [0, 1],
          },
          alt: "The first jar holds blue with three yellow layers on top. The second holds two reds and one yellow, with one space left. An arrow shows a pour from the first jar into the second.",
          caption:
            "Three yellows on top, but only one space: one yellow pours and two stay behind.",
        },
        {
          type: "p",
          text: "A partial pour like that is legal, but it splits the yellow across two jars, which usually costs you pours later. It's worth counting the free space before you tap.",
        },
      ],
    },
    {
      heading: "Walkthrough: a three-colour warm-up",
      blocks: [
        {
          type: "p",
          text: "Here's a small level solved pour by pour, with red, yellow and blue and two empty jars. Number the jars 1 to 5 from the left. It's smaller than any real GameLake level, but every idea in it carries over. We checked it with the game's solver: there's no way to sort it in fewer than 7 pours.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: step(0),
              alt: "Start. Jar 1: red, blue, blue, yellow on top. Jar 2: red, yellow, red, red. Jar 3: blue, yellow, yellow, blue. Jars 4 and 5 are empty. Arrow from jar 1 to jar 4.",
              caption:
                "1. Nothing matches yet, so park jar 1's yellow in an empty jar. That uncovers two blues.",
            },
            {
              diagram: step(1),
              alt: "Jar 1 now has blue on top, jar 4 holds one yellow. Arrow from jar 3 to jar 1.",
              caption:
                "2. Pour jar 3's top blue onto the blues in jar 1. That uncovers jar 3's yellows.",
            },
            {
              diagram: step(2),
              alt: "Jar 3 now has two yellows on top. Arrow from jar 3 to jar 4.",
              caption:
                "3. Both yellows pour together onto the yellow in jar 4.",
            },
            {
              diagram: step(3),
              alt: "Jar 3 holds a single blue, jar 1 has three blues on a red. Arrow from jar 1 to jar 3.",
              caption:
                "4. All three blues pour onto jar 3's blue. The blue jar is finished.",
            },
            {
              diagram: step(4),
              alt: "Jar 1 holds one red, jar 3 is full of blue with a cork. Arrow from jar 2 to jar 1.",
              caption: "5. Jar 2's two top reds join the red left in jar 1.",
            },
            {
              diagram: step(5),
              alt: "Jar 2 now has yellow on top. Arrow from jar 2 to jar 4.",
              caption: "6. The yellow completes jar 4.",
            },
            {
              diagram: step(6),
              alt: "Jar 2 holds one red. Arrow from jar 2 to jar 1.",
              caption: "7. The last red completes jar 1.",
            },
            {
              diagram: step(7),
              alt: "Sorted: jar 1 full of red, jar 3 full of blue, jar 4 full of yellow, each with a cork, and jars 2 and 5 empty.",
              caption:
                "Sorted in 7 pours, and the second empty jar was never needed.",
            },
          ],
        },
        {
          type: "p",
          text: "Three habits did the work: the only pour into an empty jar was the one that **uncovered something useful** (the blues), every other pour went **onto a matching colour**, and each jar was **finished as soon as it could be**. Keeping jar 5 empty the whole way meant there was always a way out.",
        },
      ],
    },
    {
      heading: "Four beginner mistakes",
      blocks: [
        {
          type: "ol",
          items: [
            "**Filling both empty jars early.** With no empty jar left, a buried colour can only move onto a matching top, and often there isn't one. Try to keep one jar empty for as long as you can.",
            "**Pouring without looking underneath.** Before every pour, check what it uncovers. If that colour has nowhere to go, the pour may just move the problem to a different jar.",
            "**Splitting a colour.** Partial pours and pouring the same colour into two different jars both scatter it. Gathering it again later costs pours, and pours cost stars.",
            "**Exploring with undo.** Undos are limited, so think a pour or two ahead instead of trying things out. If a level has gone wrong, **Restart** puts it back and refills your undos.",
          ],
        },
      ],
    },
    {
      heading: "Your first levels on GameLake",
      blocks: [
        {
          type: "p",
          text: "Every level is dealt at random and then checked by a solver, so there's always a way to sort it. Each one starts with **two empty jars**, and the number of colours grows as you go:",
        },
        {
          type: "table",
          head: ["Mode", "Colours", "Undos per level", "+ Jar"],
          rows: [
            ["Easy", "4 (levels 1–3), then 5", "5", "Once per level"],
            ["Medium", "7 (levels 1–5), then 8", "3", "Once per level"],
            ["Hard", "10, rising to 12", "1", "No"],
            ["Daily", "9", "2", "No"],
          ],
        },
        {
          type: "ul",
          items: [
            "**Par** is the number of pours in Hops' best line. Match it for three stars; a few pours over still earns two.",
            "**Undo** takes back a pour, **+ Jar** adds one extra empty jar, and **Restart** gives you the level and your undos back.",
            '**Teach me** works out a winning line from where you are and explains the next pour, for example: "Use the empty jar to free the blue underneath: pour the yellow in there." If no winning line is left, it says so.',
            "The **Daily** is the same puzzle for every player, so you can compare pours with friends.",
          ],
        },
        {
          type: "p",
          text: "Ready for more? [Water Sort Puzzle Tips](/guides/water-sort-puzzle-tips/) covers how to guard your empty jars, plan a few pours ahead and get out of a tight spot.",
        },
      ],
    },
  ],
  faq: [
    [
      "How do you play Water Sort Puzzle?",
      "Tap a jar, then another, to pour. Water only goes onto the same colour or into an empty jar, and each jar holds 4 layers. Sort every colour into its own jar to win.",
    ],
    [
      "Can you pour water onto a different colour?",
      "No. A pour is only allowed onto the same colour on top, or into an empty jar.",
    ],
    [
      "What happens if the jar doesn't have enough room?",
      "Only as many layers as fit are poured; the rest stay in the first jar.",
    ],
    [
      "How many empty jars do you get?",
      "Every GameLake level starts with two. On Easy and Medium you can add one more per level with + Jar.",
    ],
    [
      "Is every level solvable?",
      "Yes. Each level is checked by a solver before you play, and par comes from the solver's best line.",
    ],
  ],
  related: [
    "water-sort-puzzle-tips",
    "how-to-play-block-puzzle",
    "how-to-solve-nonograms",
  ],
};

export default article;
