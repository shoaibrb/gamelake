import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026). Endless Lingle was contributed by Bastiaan Burghardt.
const article: Article = {
  slug: "how-to-play-endless-lingle",
  game: "lingle",
  title: "How to Play Endless Lingle: Rules, Bonus Guesses and Tips",
  seoTitle: "How to Play Endless Lingle: Rules | GameLake",
  description:
    "How Endless Lingle works: five-letter words one after another, the colour clues, bonus guesses that carry over, the Daily run and the online challenge.",
  published: "2026-11-25",
  updated: "2026-11-25",
  answer:
    "In Endless Lingle you guess a **five-letter word in six tries**, then the **next word**, then the next, until you miss one. A word solved early carries its **spare guesses** to the next word, **up to three**. Your score is **how many words you solve in a row**.",
  sections: [
    {
      heading: "One word after another",
      blocks: [
        {
          type: "p",
          text: "Each word works like a classic five-letter guessing game. Type a real word and press Enter, and every tile turns a colour: green means the right letter in the right spot, gold with a small dot means the letter is in the word but somewhere else, and grey means it isn't in the word at all. Find the word and the next one appears right below it.",
        },
        {
          type: "ul",
          items: [
            "Letters can repeat. If the word has one E and you guess two, only one E lights up.",
            "Only real words count: a guess that isn't in the word list shakes and costs nothing.",
            "[Play Endless Lingle](/games/endless-lingle/) free, with no download.",
          ],
        },
      ],
    },
    {
      heading: "Bonus guesses",
      blocks: [
        {
          type: "p",
          text: "Solve a word before your sixth try and the guesses you didn't need carry over to the next word, up to three. They show as **dashed rows** under the next word and as +1, +2 or +3 in the Guesses left counter. Solve in two tries and the next word gets nine rows instead of six.",
        },
        {
          type: "p",
          text: "Want it harder? Switch bonus guesses off on the start card: every word then gets exactly six tries, and those runs have their own leaderboard.",
        },
      ],
    },
    {
      heading: "Tips",
      blocks: [
        {
          type: "ul",
          items: [
            "**Bank guesses on easy words.** A quick solve scores sooner and buys spare rows for a hard word later.",
            "**Open with five different common letters**, like CRANE or SLATE, then try five new letters on the second guess.",
            "**Split the last few options.** When three or four words still fit, one guess that tells them apart beats guessing them one by one.",
            "**Ask Hops.** Teach me shows a word that fits every clue on the current word. The run then counts as practice and stays off the leaderboards.",
          ],
        },
      ],
    },
    {
      heading: "The Daily run and the challenge",
      blocks: [
        {
          type: "p",
          text: "The Daily run gives everyone playing in your language the same words today, and you get one try. In the Challenge you and a friend get the same words in the same order: whoever solves more in a row wins. Send the link or use Quick match.",
        },
      ],
    },
  ],
  related: ["best-starting-words", "8-word-guess-tips"],
  faq: [
    ["Who made Endless Lingle?", "Bastiaan Burghardt, an independent maker from the Netherlands. His original is at endlesslingle.com; GameLake plays it with his rules and look."],
    ["How many bonus guesses can I carry?", "Up to three. Anything you'd save beyond that is lost, so the next word has at most nine rows."],
    ["When does a run end?", "On the first word you don't find. The end card shows the word you missed, how many you solved in a row and your best."],
    ["Is Endless Lingle free?", "Yes. It's free on phone and computer, with no account and no download."],
  ],
};

export default article;
