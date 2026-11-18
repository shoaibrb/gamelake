import type { Article } from "../types";

const article: Article = {
  slug: "water-sort-puzzle-tips",
  game: "watersort",
  title: "Water Sort Puzzle Tips: How to Solve Any Level",
  seoTitle: "Water Sort Puzzle Tips: How to Solve Any Level | GameLake",
  description:
    "How to solve Water Sort levels: guard your empty jar, check what each pour uncovers, finish jars early and use undo, + Jar and Teach me when stuck.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "To solve a Water Sort puzzle, keep an **empty jar** free for as long as you can, and before every pour check **which colour it uncovers** and where that colour can go next. Finish a jar whenever a pour fills it, don't split one colour across several jars, and undo early rather than late. On GameLake every level is checked by a solver first, so there is always a way through.",
  sections: [
    {
      heading: "The rules in 30 seconds",
      blocks: [
        {
          type: "ul",
          items: [
            "Tap a jar to pick it up, then tap another jar to pour into it.",
            "Water only pours onto the **same colour** or into an **empty jar**.",
            "Each jar holds **4 layers**. All the layers of the top colour pour together, as many as fit; the rest stay behind.",
            "A jar full of one colour gets a gold stopper and is done. Sort every colour into its own jar to win.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [[0, 2, 1, 1], [3, 1], []],
            pour: [0, 1],
          },
          alt: "Three jars. The first holds red, blue and two yellow layers on top. The second holds green with one yellow on top. The third is empty. An arrow shows a pour from the first jar into the second.",
          caption:
            "Both yellow layers pour together onto the yellow, filling the second jar. Pouring yellow onto green would not be allowed.",
        },
        {
          type: "p",
          text: "If the target jar has room for only part of the top colour, only that much moves. Three yellows poured into a jar with one free space move one yellow and leave two behind, which is rarely what you want.",
        },
      ],
    },
    {
      heading: "Tip 1: Guard your empty jar",
      blocks: [
        {
          type: "p",
          text: "Every GameLake level starts with **two empty jars**, and they are the most valuable thing on the board. An empty jar is the only place you can put a colour that has nowhere else to go, so it's how you dig out buried layers.",
        },
        {
          type: "p",
          text: "Try not to fill an empty jar with a colour that will just sit there. A good use of an empty jar is a pour that lets you clear it again soon, or one that starts a jar you can finish: the same colour coming out of two or three other jars over the next few pours.",
        },
      ],
    },
    {
      heading: "Tip 2: Look at what each pour uncovers",
      blocks: [
        {
          type: "p",
          text: 'Every pour reveals the layer underneath. Before you pour, ask: once this colour moves, where does the colour below it go? If the answer is "nowhere", the pour may just move the problem around. If the colour below can go straight onto a matching colour, the pour is usually a good one.',
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "watersort",
                jars: [[2, 0, 0, 4], [3, 0], []],
                pour: [0, 2],
              },
              alt: "The first jar holds blue, red, red and purple on top. The second holds green and red. The third is empty. An arrow shows the purple being poured into the empty jar.",
              caption: "Park the purple in the empty jar...",
            },
            {
              diagram: {
                kind: "watersort",
                jars: [[2, 0, 0], [3, 0], [4]],
                pour: [0, 1],
              },
              alt: "Now the first jar has two red layers on top, and an arrow shows them pouring onto the red in the second jar.",
              caption:
                "...and the two reds it was hiding can join the other red.",
            },
          ],
        },
        {
          type: "p",
          text: 'This is exactly how **Teach me** explains a pour like that: "Use the empty jar to free the red underneath: pour the purple in there."',
        },
      ],
    },
    {
      heading: "Tip 3: Finish jars when you can",
      blocks: [
        {
          type: "p",
          text: "A pour that completes a jar is almost always worth making. A finished jar is out of the way for good, it can never be blocked again, and there's one less colour to think about.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "watersort",
            jars: [
              [1, 1, 1],
              [2, 0, 1],
              [0, 0, 2],
            ],
            pour: [1, 0],
            good: [0],
          },
          alt: "The first jar holds three yellow layers. The second holds blue, red and a yellow on top. An arrow shows the yellow poured into the first jar, which becomes full of yellow.",
          caption:
            "One pour completes the yellow jar, and it gets its gold stopper.",
        },
      ],
    },
    {
      heading: "Tip 4: Keep each colour together",
      blocks: [
        {
          type: "p",
          text: "Spreading one colour over two half-filled jars costs you extra pours later, because you'll have to gather it up again, and it uses up space you need for other colours. When two jars both have the same colour on top, pour the **smaller pile onto the bigger one** so the bigger pile becomes that colour's home.",
        },
        {
          type: "p",
          text: "A colour sitting at the very **bottom** of a jar is a natural candidate for that jar's final colour: once everything above it has gone, the other layers of that colour can be poured straight in.",
        },
      ],
    },
    {
      heading: "Tip 5: Think two or three pours ahead",
      blocks: [
        {
          type: "ol",
          items: [
            "Look for pours that complete a jar. Do those first.",
            "Look for pours onto a matching colour that also uncover a colour with somewhere to go.",
            "Only then use an empty jar, and pick the pour that frees the most useful layer underneath.",
            "If every option leaves you with no empty jar and no matching tops, stop and undo before you're boxed in.",
          ],
        },
        {
          type: "tip",
          text: "Fewer pours earn more stars. Match Hops' best line (the level's **par**) for three stars; staying within about a quarter more than par, plus one, still earns two.",
        },
      ],
    },
    {
      heading: "When you're stuck: undo, + Jar, restart or Teach me",
      blocks: [
        {
          type: "table",
          head: ["Mode", "Colours", "Undos per level", "+ Jar"],
          rows: [
            ["Easy", "4–5", "5", "Yes, once per level"],
            ["Medium", "7–8", "3", "Yes, once per level"],
            ["Hard", "10–12", "1", "No"],
            ["Daily", "9", "2", "No"],
          ],
        },
        {
          type: "ul",
          items: [
            "**Undo** takes back your last pour. You only get a few per level, so use them to step back from a mistake, not to explore.",
            "**+ Jar** adds one extra empty jar on Easy and Medium. It's a big help on a crowded board, so save it until you really need it.",
            "**Restart** puts the level back to the start and gives you your undos back.",
            "**Teach me** works out a winning line from where you are and explains the next pour in plain words. If there's no winning line left, it tells you, so you know to undo or restart.",
          ],
        },
      ],
    },
    {
      heading: "Is every Water Sort level solvable?",
      blocks: [
        {
          type: "p",
          text: "On GameLake, yes. Each level is dealt at random, then a solver searches for a way to sort it before you ever see it. Levels the solver can't sort, and levels that are too easy, are thrown away. The number of pours in the solver's best line becomes the level's par. That means if you're stuck, the level isn't broken: an earlier pour took you off the winning path, and undo, restart or Teach me will get you back on it.",
        },
        {
          type: "p",
          text: "Colour-blind players can sort by shape: every colour has its own symbol on each layer, such as a heart, star, drop, leaf or moon.",
        },
      ],
    },
  ],
  faq: [
    [
      "Is every Water Sort level solvable?",
      "On GameLake, yes. Every level is checked by a solver before you play it, so there is always a winning line from the start.",
    ],
    [
      "How many layers does each jar hold?",
      "Four. A jar with four layers of one colour is finished and gets a gold stopper.",
    ],
    [
      "Can you pour onto a different colour in Water Sort?",
      "No. Water only pours onto the same colour or into an empty jar.",
    ],
    [
      "What should I do when I'm stuck in Water Sort?",
      "Undo a few pours, add the extra jar on Easy or Medium, or restart. Teach me shows a pour that still leads to a win, or tells you there is no winning line left.",
    ],
    [
      "How do you get three stars?",
      "Solve the level in as few pours as Hops' best line (par) or fewer. A few pours over par still earns two stars.",
    ],
  ],
  related: [
    "how-to-play-water-sort-puzzle",
    "block-puzzle-tips",
    "how-to-solve-nonograms",
  ],
};

export default article;
