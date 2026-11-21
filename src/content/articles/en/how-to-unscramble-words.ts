import type { Article } from "../types";

const article: Article = {
  slug: "how-to-unscramble-words",
  game: "scramble",
  title: "How to Unscramble Words: 9 Tricks That Work",
  seoTitle: "How to Unscramble Words: 9 Easy Tricks | GameLake",
  description:
    "How to unscramble words in your head: start with the first letter, find common letter pairs and endings, split vowels and consonants, and use the clue.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "To unscramble a word, **look for common letter groups first**: pairs like TH, CH, SH and QU, and endings like -ING, -ED, -ER and -LY. Put those aside, then try the remaining letters around them, **starting with a likely first letter**. Separating vowels from consonants, using any clue or theme, and **rewriting the letters in a new order** (or in a circle) all help the word appear.",
  sections: [
    {
      heading: "1. Pull out the endings",
      blocks: [
        {
          type: "p",
          text: "Most long English words end in a handful of ways. If you see the letters for **-ING, -ED, -ER, -EST, -LY, -TION, -NESS or -MENT**, set them to one side as a block. What's left is a much shorter puzzle.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", tiles: "GNIRAWN", highlight: [0, 1, 2], slots: "____ING" },
          alt: "The scrambled letters G N I R A W N on cream tiles, with G, N and I lit in yellow. Below, the answer row ends in I N G with four empty slots before it.",
          caption: "G, N and I make -ING. W, A, R and N are left: WARN + ING = WARNING.",
        },
      ],
    },
    {
      heading: "2. Find letter pairs that go together",
      blocks: [
        {
          type: "p",
          text: "Some letters almost always appear together. Spotting them shrinks the puzzle again:",
        },
        {
          type: "table",
          head: ["Look for", "Examples"],
          rows: [
            ["TH, CH, SH, PH, WH", "THINK, CHAIR, SHELL, PHONE, WHALE"],
            ["QU (Q is almost always followed by U)", "QUEEN, QUIET, SQUID"],
            ["CK, NG, NK", "TRUCK, SONG, THANK"],
            ["Double letters", "APPLE, COFFEE, BALLOON"],
            ["Blends at the start: BR, CR, ST, SP, TR", "BREAD, CRANE, STONE, SPOON, TRAIN"],
          ],
          caption: "Common letter teams in English.",
        },
      ],
    },
    {
      heading: "3. Guess the first letter",
      blocks: [
        {
          type: "p",
          text: "Words are much easier to see once the first letter is fixed. Try each consonant at the front in turn, and say the start of the word out loud: \"S… ST… STR…\". Letters like X, Z and Q rarely start words, and vowel pairs like EA or OU rarely start long ones.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", tiles: "NCHRBA", slots: "B_____", highlight: [4] },
          alt: "The scrambled letters N C H R B A, with the B lit in yellow. Below, the answer row starts with B and has five empty slots.",
          caption: "Try B first: BR is a common start and CH a common pair. BR + A + N + CH = BRANCH.",
        },
      ],
    },
    {
      heading: "4. Separate vowels and consonants",
      blocks: [
        {
          type: "p",
          text: "Write the vowels (A, E, I, O, U, and sometimes Y) on one line and the consonants on another. English words alternate between them a lot, so a pattern like consonant-vowel-consonant-vowel is a good first try. If there are only one or two vowels, the word probably has consonant clusters like STR or NGTH.",
        },
      ],
    },
    {
      heading: "5. Use the clue or theme",
      blocks: [
        {
          type: "p",
          text: "A theme is the most powerful hint you'll get. If the theme is **Fruit**, list a few fruits in your head and check them against the letters: LEMON, MELON, MANGO… Most puzzles, including [Word Scramble on GameLake](/games/word-scramble/), give you a theme for exactly this reason.",
        },
        {
          type: "diagram",
          diagram: { kind: "letters", look: "fridge", theme: "Fruit", tiles: "ONLME", slots: "MELON", solved: true },
          alt: "The theme Fruit above the scrambled letters O N L M E. Below, the answer MELON on green tiles.",
          caption: "With the theme Fruit, ONLME is quick: MELON (or LEMON, which uses the same letters: both count in the game).",
        },
      ],
    },
    {
      heading: "6. Rewrite the letters in a new order",
      blocks: [
        {
          type: "p",
          text: "Your brain gets stuck on the order it first sees. Write the letters again, **in a circle**, or in alphabetical order, or backwards. In the online game, press **Shuffle**. A fresh arrangement often makes the word jump out at once.",
        },
      ],
    },
    {
      heading: "7. Count the letters",
      blocks: [
        {
          type: "p",
          text: "If you've found a word but there's a letter left over, it isn't the answer. Count how many of each letter you have, especially doubles: SPOON needs two Os, and BALLOON needs two Ls and two Os.",
        },
      ],
    },
    {
      heading: "8. Try smaller words inside",
      blocks: [
        {
          type: "p",
          text: "Long words are often made of short ones. Look for little words hiding in the letters, like SUN, FLOW, ER in SUNFLOWER, or BUTTER and FLY in BUTTERFLY. Compound words are common in themed puzzles.",
        },
      ],
    },
    {
      heading: "9. Practise a little every day",
      blocks: [
        {
          type: "p",
          text: "Unscrambling gets faster with practice, because you start recognising letter patterns without thinking. A daily puzzle is the easiest habit: GameLake's [Daily Word Scramble](/games/word-scramble/) has a new theme for everyone each day. For seasonal practice, try our [Christmas](/guides/christmas-word-scramble/), [Thanksgiving](/guides/thanksgiving-word-scramble/) and [Halloween](/guides/halloween-word-scramble/) word scrambles, with answers.",
        },
      ],
    },
  ],
  faq: [
    [
      "What is the fastest way to unscramble a word?",
      "Pull out common endings like -ING and -ER, spot letter pairs like TH and QU, then try a likely first letter. A theme or clue narrows it down quickly.",
    ],
    [
      "Can scrambled letters make more than one word?",
      "Often, yes: LEMON and MELON, or LISTEN and SILENT. In GameLake's Word Scramble, any real word from the list that uses exactly the same letters counts.",
    ],
    [
      "Does unscrambling words help your brain?",
      "It's good practice for spelling, vocabulary and pattern spotting, and many people use word puzzles as a short daily mental workout.",
    ],
    [
      "What letters usually start words?",
      "S, C and P start more English words than any other letters. X, Z and Q are rare at the start, and Q is almost always followed by U.",
    ],
  ],
  related: ["christmas-word-scramble", "halloween-word-scramble", "best-starting-words", "how-to-find-words-in-a-word-search"],
};

export default article;
