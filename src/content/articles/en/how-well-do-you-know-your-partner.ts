import type { Article } from "../types";

const article: Article = {
  slug: "how-well-do-you-know-your-partner",
  game: "thisorthat",
  title: "How Well Do You Know Your Partner? A Free Game to Find Out",
  seoTitle: "How Well Do You Know Your Partner? Free Game | GameLake",
  description:
    "Test how well you know your partner with a free game for two: pick, guess each other's answers, get a score. Plus 12 questions and what your score means.",
  published: "2026-11-07",
  updated: "2026-11-07",
  answer:
    "To find out **how well you know your partner**, ask each other questions with two answers and guess which one the other will pick. In [This or That on GameLake](/games/this-or-that/) both of you pick, both of you guess, and you get a score at the end, with no account and no download. Play on one phone or online, even long distance.",
  sections: [
    {
      heading: "How the game works",
      blocks: [
        {
          type: "ol",
          items: [
            "Each round shows a question with two answers, for example **Sweet or salty?**",
            "You pick the one **you** like more. Your pick stays secret.",
            "Then you guess which one **your partner** picked.",
            "Both picks are revealed together. Each correct guess is a point for the guesser.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "thisorthat", a: { pic: "candy", text: "Sweet" }, b: { pic: "pretzel", text: "Salty" }, chips: [["You: guessed"], ["Partner: picked"]], ring: ["b"], note: "You guessed right: +1" },
          alt: "Two answer cards, Sweet and Salty. Salty is ringed because your partner picked it and you guessed it.",
          caption: "You guessed Salty and your partner picked Salty. One point for you.",
        },
        {
          type: "p",
          text: "Eight rounds take about five minutes. Every round also tells you whether you picked **the same thing**, which is its own kind of score.",
        },
      ],
    },
    {
      heading: "What your score means",
      blocks: [
        {
          type: "table",
          head: ["Score", "What it says"],
          rows: [
            ["Almost everything right", "You finish each other's sentences. Keep playing: there are 100 questions and a new Daily 5 every day."],
            ["More than half", "You know each other well, and a few answers surprised you. Great material for dinner."],
            ["Less than half", "Lots to discover, which is a good thing. Pick the answer that surprised you most and ask about it."],
          ],
          caption: "There is no failing in this game: Hops always points out one thing worth talking about.",
        },
        {
          type: "tip",
          text: "Do not use the score to prove a point. The most useful result is a wrong guess, because it shows something you did not know.",
        },
      ],
    },
    {
      heading: "12 questions to try",
      blocks: [
        {
          type: "p",
          text: "A few from the game's five packs (everyday, date night, travel, food and dreams). The full set is in our list of [100 This or That questions](/guides/this-or-that-questions/).",
        },
        {
          type: "ul",
          items: [
            "Tea **or** Coffee?",
            "Being an early bird **or** a night owl?",
            "Planning everything **or** going with the flow?",
            "A handwritten note **or** a voice message?",
            "A surprise party **or** a quiet celebration?",
            "Dinner out **or** cooking together?",
            "Stargazing **or** city lights?",
            "A week on the beach **or** a week in a big city?",
            "Going by train **or** going by plane?",
            "Pizza **or** burgers?",
            "Sweet **or** salty?",
            "Being able to fly **or** being invisible?",
          ],
        },
      ],
    },
    {
      heading: "Play it together, wherever you are",
      blocks: [
        {
          type: "p",
          text: "On the same sofa, choose **Same phone** and pass it over once per round. Far apart, choose **Online**, tap **Play a friend** and **Create table**, and send your partner the link. Either way you can also try the **Daily 5**. For more ideas, see [games for couples](/couples-games/) and [card games for couples](/guides/card-games-for-couples/).",
        },
      ],
    },
  ],
  faq: [
    ["How can I test how well I know my partner?", "Ask each other questions with two answers and guess the other's pick. GameLake's This or That does it for you: both of you pick, both guess, and you see a score at the end."],
    ["Is there a free how well do you know your partner game?", "Yes. This or That on GameLake is free, needs no download and no account, and works on one phone or online with a link."],
    ["What are good how well do you know your partner questions?", "Questions with two close answers work best, such as sweet or salty, train or plane, planning everything or going with the flow, a surprise party or a quiet celebration."],
    ["Can we play how well do you know me long distance?", "Yes. Choose **Online**, create a table and send the link. Both players pick and guess on their own screens and the answers appear at the same time."],
    ["What is a good score?", "Any score is fine. A high score means you know each other well; a low score means you have a lot to talk about. The game never calls a result a loss."],
  ],
  related: ["this-or-that-questions", "this-or-that-questions-for-couples", "card-games-for-couples"],
};

export default article;
