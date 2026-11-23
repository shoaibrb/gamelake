import type { Article } from "../types";

const article: Article = {
  slug: "word-ladder-examples",
  game: "wordladder",
  title: "Word Ladder Examples: 14 Puzzles With Answers",
  seoTitle: "Word Ladder Examples: 14 Puzzles With Answers | GameLake",
  description:
    "14 word ladder puzzles with answers in three levels: 3-letter ladders for kids, 4-letter and 5-letter ladders. Printable, with every answer checked.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Here are **14 word ladder puzzles with answers**, in three levels: 3-letter ladders for kids and beginners, 4-letter ladders, and harder 5-letter ladders. In each one, change one letter at a time to get from the start word to the target, making a real word at every step. The number of steps shown is the fewest possible, and **the answers are at the bottom of the page**.",
  sections: [
    {
      heading: "How to solve these puzzles",
      blocks: [
        {
          type: "p",
          text: "Each puzzle gives you a **start word**, a **target word** and the number of steps the shortest answer takes. Change exactly one letter per step, keep the other letters in place, and make sure every word you write is a real word. Here is a solved example that isn't one of the puzzles below:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch", ladder: true,
            rows: ["BOY", "BAY", "MAY", "MAN"],
            focus: ["1,1", "2,0", "3,2"],
            found: [["0,0", "0,2"], ["3,0", "3,2"]],
          },
          alt: "A 3-letter word ladder read from top to bottom: BOY, BAY, MAY, MAN. BOY and MAN are highlighted, and the changed letter in each row is ringed in gold.",
          caption: "BOY to MAN in three steps: change the O, then the B, then the Y.",
        },
        {
          type: "tip",
          text: "Before you start, compare the two words letter by letter. If three letters differ, you need at least three steps. If the puzzle says more, one letter will have to change twice.",
        },
      ],
    },
    {
      heading: "Level 1: 3-letter word ladders (great for kids)",
      blocks: [
        {
          type: "p",
          text: "Short, everyday words make these a good first try for children and beginners. Say each new word out loud: it helps to hear whether it's real.",
        },
        {
          type: "table",
          head: ["#", "Start", "Target", "Steps"],
          rows: [
            ["1", "CAT", "DOG", "3"],
            ["2", "TOP", "HAT", "3"],
            ["3", "FUN", "JOY", "4"],
            ["4", "DAY", "SUN", "4"],
            ["5", "WET", "DRY", "5"],
          ],
          caption: "Level 1: change one letter per step. Answers at the bottom.",
        },
      ],
    },
    {
      heading: "Level 2: 4-letter word ladders",
      blocks: [
        {
          type: "p",
          text: "Four letters give you more words to choose from, but also more ways to get lost. Watch for the vowel change: it's usually the step that takes the longest to find.",
        },
        {
          type: "table",
          head: ["#", "Start", "Target", "Steps"],
          rows: [
            ["6", "GOLD", "COIN", "4"],
            ["7", "MILK", "CAKE", "4"],
            ["8", "SOUP", "BOWL", "4"],
            ["9", "HOPE", "WISH", "5"],
            ["10", "DUCK", "SWAN", "6"],
          ],
          caption: "Level 2: four-letter words. Several need a detour, where one letter changes twice.",
        },
      ],
    },
    {
      heading: "Level 3: 5-letter word ladders",
      blocks: [
        {
          type: "p",
          text: "Five-letter words have far fewer neighbors, so these ladders are longer and you'll need to plan a few steps ahead. Working backwards from the target helps a lot here.",
        },
        {
          type: "table",
          head: ["#", "Start", "Target", "Steps"],
          rows: [
            ["11", "STYLE", "SHIRT", "5"],
            ["12", "STONE", "SHELL", "5"],
            ["13", "SLEEP", "DREAM", "6"],
            ["14", "BLACK", "WHITE", "8"],
          ],
          caption: "Level 3: five-letter words. BLACK to WHITE is the longest climb on the page.",
        },
      ],
    },
    {
      heading: "Using them as a printable worksheet",
      blocks: [
        {
          type: "ul",
          items: [
            "Print this page, or copy each start and target word onto paper with one blank line per step in between.",
            "Fold the page or cover the bottom before handing it out: the answers are all in the last section.",
            "For younger kids, stick to Level 1 and let them use a picture dictionary to check words.",
            "In class, ladders are a quiet way to practice spelling and vowel sounds. Try timing a round, or let pairs race on the same ladder.",
            "Any answer that follows the rules and uses the same number of steps is just as right as ours.",
          ],
        },
      ],
    },
    {
      heading: "Answers",
      blocks: [
        {
          type: "p",
          text: "Each answer below is a shortest ladder, checked against GameLake's word lists. Some puzzles have more than one shortest answer, so yours may be different and still correct.",
        },
        {
          type: "h3",
          text: "Level 1 answers",
        },
        {
          type: "table",
          head: ["#", "Answer"],
          rows: [
            ["1", "CAT → COT → COG → DOG"],
            ["2", "TOP → HOP → HOT → HAT"],
            ["3", "FUN → BUN → BUY → BOY → JOY"],
            ["4", "DAY → RAY → RAN → RUN → SUN"],
            ["5", "WET → SET → SAT → SAY → DAY → DRY"],
          ],
        },
        {
          type: "h3",
          text: "Level 2 answers",
        },
        {
          type: "table",
          head: ["#", "Answer"],
          rows: [
            ["6", "GOLD → COLD → CORD → CORN → COIN"],
            ["7", "MILK → MILE → MALE → MAKE → CAKE"],
            ["8", "SOUP → SOUL → SOIL → BOIL → BOWL"],
            ["9", "HOPE → ROPE → ROSE → RISE → WISE → WISH"],
            ["10", "DUCK → DOCK → SOCK → SOAK → SOAP → SWAP → SWAN"],
          ],
        },
        {
          type: "h3",
          text: "Level 3 answers",
        },
        {
          type: "table",
          head: ["#", "Answer"],
          rows: [
            ["11", "STYLE → STOLE → STORE → SHORE → SHORT → SHIRT"],
            ["12", "STONE → STOLE → STALE → STALL → SHALL → SHELL"],
            ["13", "SLEEP → BLEEP → BLEED → BREED → BREAD → DREAD → DREAM"],
            ["14", "BLACK → SLACK → SLICK → SLICE → SPICE → SPINE → SHINE → WHINE → WHITE"],
          ],
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "wordsearch", ladder: true,
                rows: ["CAT", "COT", "COG", "DOG"],
                focus: ["1,1", "2,2", "3,0"],
                found: [["0,0", "0,2"], ["3,0", "3,2"]],
              },
              alt: "Answer 1 as a ladder: CAT, COT, COG, DOG, with the changed letter ringed in each row.",
              caption: "Answer 1: each letter changes once.",
            },
            {
              diagram: {
                kind: "wordsearch", ladder: true,
                rows: ["SOUP", "SOUL", "SOIL", "BOIL", "BOWL"],
                focus: ["1,3", "2,2", "3,0", "4,2"],
                found: [["0,0", "0,3"], ["4,0", "4,3"]],
              },
              alt: "Answer 8 as a ladder: SOUP, SOUL, SOIL, BOIL, BOWL, with the changed letter ringed in each row. The third letter is ringed twice.",
              caption: "Answer 8: the third letter goes U, I, W.",
            },
            {
              diagram: {
                kind: "wordsearch", ladder: true,
                rows: ["STONE", "STOLE", "STALE", "STALL", "SHALL", "SHELL"],
                focus: ["1,3", "2,2", "3,4", "4,1", "5,2"],
                found: [["0,0", "0,4"], ["5,0", "5,4"]],
              },
              alt: "Answer 12 as a ladder: STONE, STOLE, STALE, STALL, SHALL, SHELL, with the changed letter ringed in each row. The third letter is ringed twice.",
              caption: "Answer 12: the third letter goes O, A, E.",
            },
          ],
        },
      ],
    },
    {
      heading: "Make your own word ladder",
      blocks: [
        {
          type: "ol",
          items: [
            "Pick two words of the same length that go together: opposites (WET, DRY), pairs (CAT, DOG) or a theme (MILK, CAKE).",
            "Try to link them, writing each step underneath the last.",
            "When you find a ladder, look for a shorter one. The shortest you can find is your par.",
            "Swap with a friend and see who climbs it in fewer steps.",
          ],
        },
        {
          type: "p",
          text: "Not every pair can be joined, and some need surprisingly long detours. For an endless supply of ladders that are always solvable, play [Word Ladder on GameLake](/games/word-ladder/): it has Easy, Medium and Hard levels and a new Daily ladder every day. New to the game? Start with [how to play word ladder](/guides/how-to-play-word-ladder/), then pick up the [word ladder tips](/guides/word-ladder-tips/). If you like this kind of puzzle, try [unscrambling words](/guides/how-to-unscramble-words/) next.",
        },
      ],
    },
  ],
  faq: [
    [
      "What is an example of a word ladder?",
      "CAT to DOG: CAT, COT, COG, DOG. Each step changes one letter and makes a real word, and the ladder ends on the target word.",
    ],
    [
      "Can a word ladder have more than one answer?",
      "Yes. Many puzzles have several shortest answers. Any ladder that follows the rules and uses the same number of steps is correct.",
    ],
    [
      "What are good word ladders for kids?",
      "Three-letter ladders with familiar words, like CAT to DOG or TOP to HAT. The Level 1 ladders on this page take three to five steps and use words kids already know.",
    ],
    [
      "How do I check a word ladder answer?",
      "Check that every word is real, that each one differs from the word above it in exactly one letter, and that the letters stay in the same places.",
    ],
    [
      "Where can I play word ladders online?",
      "GameLake's Word Ladder is free in your browser, with three levels, a Daily ladder and races against friends.",
    ],
  ],
  related: ["how-to-play-word-ladder", "word-ladder-tips", "how-to-unscramble-words", "word-search-for-kids"],
};

export default article;
