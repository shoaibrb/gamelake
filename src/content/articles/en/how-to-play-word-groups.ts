import type { Article } from "../types";

const BOARD = [
  "STAR", "SNAIL", "KIWI", "BEARD",
  "COCONUT", "SWORD", "ANTHEM", "MANGO",
  "EGG", "CHERRY", "GOLD", "SCATTER",
  "LEMON", "TURTLE", "PIGMENT", "JELLY",
];

const article: Article = {
  slug: "how-to-play-word-groups",
  game: "groups",
  title: "How to Play Word Groups: Rules of the Word Connection Puzzle",
  seoTitle: "How to Play Word Groups: Word Connection Rules | GameLake",
  description:
    "How to play a word connections puzzle: 16 words, four hidden groups of four, four mistakes allowed. Rules, the colour levels, and a worked example.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "In a word groups puzzle you get **16 words that hide four groups of four**. Pick four words you think share a connection and submit them: if you're right, they lock together as a coloured group; if you're wrong, you lose one of your **four mistakes**. Find all four groups before your mistakes run out to win. Some words seem to fit more than one group, so the trick is working out which one they really belong to.",
  sections: [
    {
      heading: "The board",
      blocks: [
        {
          type: "p",
          text: "Each puzzle starts with sixteen words in a 4 × 4 grid, in a random order. Hidden among them are exactly **four groups of four**. A group can be a plain category (fruit), a description (things with shells), a word that fits a blank (___FISH) or wordplay (words hiding an animal). The puzzle was made popular by the New York Times' Connections; [Word Groups](/games/word-grouping-game/) on GameLake is our own version, with boards written in six languages.",
        },
        {
          type: "diagram",
          diagram: { kind: "groups", words: BOARD, mistakes: 0 },
          alt: "A 4 by 4 board of cream word tiles: STAR, SNAIL, KIWI, BEARD, COCONUT, SWORD, ANTHEM, MANGO, EGG, CHERRY, GOLD, SCATTER, LEMON, TURTLE, PIGMENT, JELLY. Four green lily pads underneath show four mistakes left.",
          caption: "Sixteen words, four groups. The lily pads underneath are your four mistakes.",
        },
      ],
    },
    {
      heading: "How to play",
      blocks: [
        {
          type: "ol",
          items: [
            "Look over the sixteen words and find four that seem to share something.",
            "**Tap the four words**, then **Submit**.",
            "If all four belong together, they become a **coloured bar** showing the group's name, and leave the board.",
            "If not, you lose one of your **four mistakes**. When three of your four words were right, you're told you're **one away**.",
            "Keep going until you've found all four groups (you win) or used up your mistakes (the round ends and the answers are shown).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "groups",
            words: ["SNAIL", "KIWI", "BEARD", "COCONUT", "ANTHEM", "MANGO", "EGG", "CHERRY", "SCATTER", "LEMON", "TURTLE", "PIGMENT"],
            solved: [{ name: "___FISH", level: 3, words: ["STAR", "SWORD", "GOLD", "JELLY"] }],
            picked: ["KIWI", "MANGO", "CHERRY", "LEMON"],
            mistakes: 0,
          },
          alt: "The board after one group is found: an orange bar reading ___FISH with STAR, SWORD, GOLD, JELLY. Below, twelve words remain, with KIWI, MANGO, CHERRY and LEMON selected in lime.",
          caption: "STARFISH, SWORDFISH, GOLDFISH, JELLYFISH: found. Now four fruits are selected, but COCONUT is a fruit too…",
        },
      ],
    },
    {
      heading: "The four colours",
      blocks: [
        {
          type: "p",
          text: "Groups come in four levels of difficulty, each with its own colour. On GameLake they are:",
        },
        {
          type: "table",
          head: ["Colour", "Level", "Example"],
          rows: [
            ["Lime", "Plain category", "Fruit: KIWI, MANGO, CHERRY, LEMON"],
            ["Teal", "Things that…", "Things with shells: EGG, SNAIL, TURTLE, COCONUT"],
            ["Orange", "Fill in the blank", "___FISH: STAR, SWORD, GOLD, JELLY"],
            ["Violet", "Wordplay", "Hidden animals: SCATTER, BEARD, PIGMENT, ANTHEM"],
          ],
          caption: "The answers to the example board above.",
        },
        {
          type: "p",
          text: "Easy boards use the first two levels, Medium boards have one group of each, and Hard boards lean on the orange and violet groups.",
        },
      ],
    },
    {
      heading: "Red herrings: words that fit twice",
      blocks: [
        {
          type: "p",
          text: "The puzzle is hard because some words **fit more than one group**. In the example there are five fruits (KIWI, MANGO, CHERRY, LEMON and COCONUT), but only four can be the fruit group. COCONUT also has a shell, and the shell group needs it, because without it there are only three things with shells. So the fruit group is the other four.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "groups",
            words: ["SNAIL", "BEARD", "COCONUT", "ANTHEM", "EGG", "SCATTER", "TURTLE", "PIGMENT"],
            solved: [
              { name: "___FISH", level: 3, words: ["STAR", "SWORD", "GOLD", "JELLY"] },
              { name: "Fruit", level: 1, words: ["KIWI", "MANGO", "CHERRY", "LEMON"] },
            ],
            warn: ["COCONUT"],
            mistakes: 0,
          },
          alt: "Two groups solved: ___FISH in orange and Fruit in lime. Eight words remain: SNAIL, BEARD, COCONUT, ANTHEM, EGG, SCATTER, TURTLE, PIGMENT, with COCONUT outlined in orange.",
          caption: "COCONUT was the red herring: it belongs with EGG, SNAIL and TURTLE. That leaves BEARD, ANTHEM, SCATTER, PIGMENT: BEAR, ANT, CAT, PIG.",
        },
        {
          type: "p",
          text: "Every GameLake board is checked to have **exactly one** way to split the sixteen words into four groups, so careful thinking can always prove the answer before you submit.",
        },
      ],
    },
    {
      heading: "Help when you're stuck",
      blocks: [
        {
          type: "ul",
          items: [
            "**Shuffle** moves the words around. A new layout often shows a link you missed.",
            "**Teach me** has Hops name the easiest group left and give you one of its words.",
            "The **Daily** board is the same for everyone, and you can share your result as coloured squares without spoiling it.",
            "**Race** a friend on the same board by sending a link.",
          ],
        },
        {
          type: "p",
          text: "For techniques that solve harder boards, read our [Word Groups strategy guide](/guides/word-groups-strategy/).",
        },
      ],
    },
  ],
  faq: [
    [
      "How many mistakes can you make in Word Groups?",
      "Four. Each wrong guess costs one lily pad, and the round ends when all four are gone.",
    ],
    [
      "What does \"one away\" mean?",
      "Three of the four words you picked belong to the same group. Swap one word and try again.",
    ],
    [
      "Can a word belong to two groups?",
      "A word can seem to fit two groups, but in the answer it belongs to only one. Those words are the red herrings.",
    ],
    [
      "What do the colours mean?",
      "They show difficulty: lime is a plain category, teal is \"things that…\", orange is a fill-in-the-blank, and violet is wordplay.",
    ],
    [
      "Is there a daily Word Groups puzzle?",
      "Yes. A new Daily board comes out every day, the same for everyone, and you can share your result without giving the answers away.",
    ],
  ],
  related: ["word-groups-strategy", "how-to-unscramble-words", "best-starting-words", "how-to-do-a-crossword-puzzle"],
};

export default article;
