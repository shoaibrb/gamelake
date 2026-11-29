import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026).
const article: Article = {
  slug: "how-to-play-football-quiz",
  game: "footballquiz",
  title: "How to Play Football Quiz: the Penalty Shootout Rules",
  seoTitle: "How to Play Football Quiz | GameLake",
  description:
    "How Football Quiz works: every penalty is a question with four answers in the goal's corners, 8 seconds a kick, ten daily kicks, and 1v1 shootouts with sudden death.",
  published: "2026-11-29",
  updated: "2026-11-29",
  answer:
    "Football Quiz is **a penalty shootout where every kick is a question**. The **four answers sit in the goal's corners**: pick the right one and **you score**, pick a wrong one and **the keeper saves it**. You get **8 seconds a kick**. In a match you take **five kicks each, then sudden death**, and on your opponent's kick you save it by **answering right before they do**.",
  sections: [
    {
      heading: "The questions",
      blocks: [
        {
          type: "p",
          text: "Every question is about real footballers from the five big European leagues, and every one has exactly one right answer out of four.",
        },
        {
          type: "ul",
          items: [
            "**Clubs**: a club he has played for (now or before).",
            "**Nations**: the national team he plays for.",
            "**Leagues**: the league he plays in now.",
            "**Positions**: goalkeeper, defender, midfielder or forward.",
            "**Squads**: which of four players plays for a club now.",
            "**Age**: which of four players is the oldest.",
            "**Trophies**: which of four players has won the World Cup or the Champions League.",
            "[Play Football Quiz](/games/football-quiz/) free, with no download.",
          ],
        },
      ],
    },
    {
      heading: "Today's ten kicks",
      blocks: [
        {
          type: "p",
          text: "Every day there are ten new penalties, the same questions for everyone. You get one go: the scoreboard counts your goals against the keeper's saves. When you're done, practice shootouts give you new questions as often as you like.",
        },
      ],
    },
    {
      heading: "Matches: shoot, then dive",
      blocks: [
        {
          type: "p",
          text: "PLAY A MATCH finds you an opponent. You take turns: on your kick you answer to score; on theirs, the question is theirs, and if you answer it right before they do, you save it. A wrong answer doesn't stop them. After five kicks each the higher score wins; if it's level, sudden death goes on one kick each until one scores and the other doesn't. Play a friend gives you a code to send someone you know: you both take the same ten kicks and more goals wins.",
        },
      ],
    },
    {
      heading: "Tips",
      blocks: [
        {
          type: "ul",
          items: [
            "**Club questions count his whole career** in the big five leagues, not just his current club.",
            "**League means now**: a player who moved last summer belongs to his new league.",
            "**Speed saves**: on your opponent's kick, answer the moment you know it.",
          ],
        },
      ],
    },
  ],
  related: ["football-quiz-questions", "how-to-play-football-bingo", "how-to-play-guess-the-footballer", "how-to-play-penalty-shootout"],
  faq: [
    ["Where do the questions come from?", "They are made from Wikidata's free data on players at clubs of the five big European leagues, and from Wikipedia's lists of World Cup and Champions League winners."],
    ["Is there a new quiz every day?", "Yes, ten new penalties at midnight, the same for everyone."],
    ["Is Football Quiz free?", "Yes. It's free on phone and computer, with no account and no download."],
  ],
};

export default article;
