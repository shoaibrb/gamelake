import type { Article } from "../types";

const article: Article = {
  slug: "how-to-play-word-ladder",
  game: "wordladder",
  title: "How to Play Word Ladder: Rules, Par and a Little History",
  seoTitle: "How to Play Word Ladder: Rules and Par | GameLake",
  description:
    "How to play word ladder: change one letter at a time, make a real word at every step and reach the target word. Rules, par, stars and the game's history.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "In a word ladder you turn a start word into a target word by **changing one letter at a time**, and **every step has to be a real word**. COLD becomes WARM in four steps: COLD, CORD, CARD, WARD, WARM. The fewest steps a ladder can be climbed in is its **par**; on GameLake, reaching the target in par earns three stars.",
  sections: [
    {
      heading: "The rules",
      blocks: [
        {
          type: "p",
          text: "A word ladder gives you two words of the same length: a **start word** and a **target word**. Your job is to build a chain of words between them. The rules are short:",
        },
        {
          type: "ol",
          items: [
            "Change **exactly one letter** in each step.",
            "Keep the other letters where they are: no adding, removing or swapping letters around.",
            "Every word in the chain must be a **real word**. Names and abbreviations don't count.",
            "Keep going until you reach the target word.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch", ladder: true,
            rows: ["COLD", "CORD", "CARD", "WARD", "WARM"],
            focus: ["1,2", "2,1", "3,0", "4,3"],
            found: [["0,0", "0,3"], ["4,0", "4,3"]],
          },
          alt: "A word ladder read from top to bottom: COLD, CORD, CARD, WARD, WARM. The start word COLD and the target word WARM are highlighted, and in each row the one letter that changed is ringed in gold.",
          caption: "COLD to WARM in four steps. Each ring marks the only letter that changed from the word above.",
        },
        {
          type: "p",
          text: "Because COLD and WARM differ in all four letters, four steps is the best anyone can do, and here every letter changes exactly once. Many ladders aren't that tidy: sometimes a letter has to change twice, which costs an extra step. Our [word ladder tips](/guides/word-ladder-tips/) explain how to spot those detours.",
        },
      ],
    },
    {
      heading: "How a step works on GameLake",
      blocks: [
        {
          type: "p",
          text: "In [Word Ladder](/games/word-ladder/) the start word sits at the bottom of the ladder and the target waits at the top. You climb one rung per step:",
        },
        {
          type: "ul",
          items: [
            "**Tap a letter** in your current word, then **tap its new letter** on the keyboard. If the new word is real, it becomes the next rung at once.",
            "Or **type a whole word** and press **Enter**. On a computer you can use your own keyboard.",
            "A step that breaks the rules shakes and is refused, with the reason: the word isn't in the word list, you changed more than one letter, or it's the same word.",
            "**Undo** takes back the last step at any time, as often as you like.",
            "The letter you just changed lights up gold, and letters that already match the target get a small mark underneath, so you can see what is still left to change.",
          ],
        },
        {
          type: "p",
          text: "Hops the turtle watches every step. He cheers when a word brings you **closer** to the target, calls it a **sideways step** when it's a real word but no closer, and warns you when a step takes you **further away**. That running commentary is a handy compass on longer ladders.",
        },
      ],
    },
    {
      heading: "Par and stars",
      blocks: [
        {
          type: "p",
          text: "Every ladder has a **par**: the smallest number of steps that gets from the start to the target. The game works it out over its whole word list, and every puzzle is checked so that par can be reached using everyday words. Your stars depend on how close you get:",
        },
        {
          type: "table",
          head: ["Your ladder", "Stars"],
          rows: [
            ["Reach the target in par", "3 stars"],
            ["One or two steps over par", "2 stars"],
            ["Three or more steps over par", "1 star"],
            ["Each **Reveal a step** you use", "1 star less (never below 1)"],
          ],
          caption: "How Word Ladder hands out stars.",
        },
        {
          type: "p",
          text: "Your score also counts how few steps you used and how fast you finished, with bigger points on harder levels. A revealed step lowers the score too, so it pays to think before asking for one.",
        },
      ],
    },
    {
      heading: "Easy, Medium and Hard",
      blocks: [
        {
          type: "p",
          text: "The three practice levels differ in word length. Longer words have fewer neighbors (words one letter away), so their ladders are longer and need more planning.",
        },
        {
          type: "table",
          head: ["Level", "Word length", "Par"],
          rows: [
            ["Easy", "3 letters (CAT, DOG)", "3 or 4 steps"],
            ["Medium", "4 letters (COLD, WARM)", "4 or 5 steps"],
            ["Hard", "5 letters (STONE, SHELL)", "5 to 7 steps"],
          ],
          caption: "Each new game deals a fresh ladder at the level you pick.",
        },
        {
          type: "p",
          text: "The word list accepts ordinary word forms such as plurals and past tenses (CATS, RUNS, BAKED), but not names or abbreviations. If you'd like to warm up on paper first, try our [word ladder examples with answers](/guides/word-ladder-examples/), sorted into the same three levels.",
        },
      ],
    },
    {
      heading: "The Daily ladder and online races",
      blocks: [
        {
          type: "ul",
          items: [
            "**Daily**: one 4-letter ladder a day, the same for everyone playing in your language. A new one arrives every day, and a ladder doesn't come back until all the others have been played.",
            "**Race**: choose Race, then **Quick match** to play the next person who's looking, or **Play a friend** to send a link or code. You both get the same 4-letter ladder after a short countdown, a bar shows how close each of you is, and the first to reach the target wins.",
          ],
        },
        {
          type: "tip",
          text: "In a race there is no Teach me and no Reveal a step, but Undo still works. Speed matters more than par, so a quick sideways step can beat a long think.",
        },
      ],
    },
    {
      heading: "Teach me and Reveal a step",
      blocks: [
        {
          type: "p",
          text: "Stuck? There are two kinds of help, and they work differently:",
        },
        {
          type: "ul",
          items: [
            "**Teach me** has Hops name the next word on a shortest route and explain it, for example \"Change the T in TIDE to W: WIDE. Then 2 more to WAVE.\" The letter to change and its key light up, and you make the move yourself. It costs nothing.",
            "**Reveal a step** plays the next rung for you, but costs a star and some points.",
          ],
        },
        {
          type: "p",
          text: "Teach me is the better choice when you want to learn: it shows the idea behind the move, not just the answer. When Hops points at a letter, ask yourself why that letter, and you'll start seeing the same moves on your own.",
        },
      ],
    },
    {
      heading: "A short history: Lewis Carroll's Doublets",
      blocks: [
        {
          type: "p",
          text: "Word ladders were invented by **Lewis Carroll**, the author of Alice's Adventures in Wonderland. He said he came up with the game at Christmas 1877 for two young friends who had nothing to do, and from **29 March 1879** he published the puzzles in the magazine Vanity Fair under the name **Doublets**. A small book of them followed the same year.",
        },
        {
          type: "p",
          text: "Carroll called the two given words the **doublet**, the words in between **links**, and the whole thing a **chain**. His first example turned HEAD into TAIL:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "wordsearch", ladder: true,
            rows: ["HEAD", "HEAL", "TEAL", "TELL", "TALL", "TAIL"],
            focus: ["1,3", "2,0", "3,2", "4,1", "5,2"],
            found: [["0,0", "0,3"], ["5,0", "5,3"]],
          },
          alt: "Lewis Carroll's chain read from top to bottom: HEAD, HEAL, TEAL, TELL, TALL, TAIL, with the changed letter ringed in each row. The third letter is ringed twice, in TELL and in TAIL.",
          caption: "HEAD to TAIL in five steps. The third letter changes twice (A to L, then L to I), which is why it takes five steps, not four.",
        },
        {
          type: "p",
          text: "The puzzle has had many names since: laddergrams, word links, word chains and **word golf**, a name the novelist Vladimir Nabokov used in Pale Fire (1962), fitting for a game where you count strokes against par. The computer scientist Donald Knuth later studied ladders over 5,757 common five-letter English words and found that some words, like ALOOF, can't be linked to any other at all.",
        },
      ],
    },
  ],
  faq: [
    [
      "How do you play a word ladder?",
      "Change one letter at a time to turn the start word into the target word. Every word in between must be a real word, and the letters stay in their places. COLD to WARM goes COLD, CORD, CARD, WARD, WARM.",
    ],
    [
      "What does par mean in a word ladder?",
      "Par is the fewest steps the ladder can be solved in. On GameLake, reaching the target in par gives three stars, one or two steps over gives two, and more gives one.",
    ],
    [
      "Who invented the word ladder?",
      "Lewis Carroll, who published it as \"Doublets\" in Vanity Fair in 1879. His first puzzle turned HEAD into TAIL.",
    ],
    [
      "Can you add or remove letters in a word ladder?",
      "No. Every word in the ladder has the same length as the start word, and you only replace one letter per step.",
    ],
    [
      "Is there a daily word ladder?",
      "Yes. GameLake's Word Ladder has a new 4-letter Daily ladder every day, the same for everyone playing in your language.",
    ],
  ],
  related: ["word-ladder-examples", "word-ladder-tips", "how-to-unscramble-words", "best-starting-words"],
};

export default article;
