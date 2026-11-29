import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026).
const article: Article = {
  slug: "how-to-play-general-knowledge-quiz",
  game: "gkquiz",
  title: "How to Play the General Knowledge Quiz: Rules and Scoring",
  seoTitle: "How to Play the General Knowledge Quiz | GameLake",
  description:
    "How GameLake's General Knowledge Quiz works: ten daily questions from eight topics, four answers and 15 seconds each, 100 points plus a speed bonus, Hops' hint and 1v1 matches.",
  published: "2026-11-30",
  updated: "2026-11-30",
  answer:
    "The General Knowledge Quiz is **ten questions a day from eight topics**. Each question has **four answers and 15 seconds**. A right answer scores **100 points plus up to 50 for speed**, so the best day is **1,500**. After every answer you get **a short fact**. **PLAY A MATCH** puts you against an opponent on the same ten questions: more points win.",
  sections: [
    {
      heading: "The eight topics",
      blocks: [
        {
          type: "p",
          text: "Every round mixes the topics, at most two questions from any one, and each topic has its own colour on the page's edge.",
        },
        {
          type: "ul",
          items: [
            "**Science**: the body, chemistry, physics and inventions.",
            "**History**: empires, explorers, wars and firsts.",
            "**Geography**: countries, capitals, rivers and mountains.",
            "**Art, books and music**: painters, writers and composers.",
            "**Sport**: the rules, the records and the big events.",
            "**Nature**: animals, plants and the weather.",
            "**Food**: where dishes and ingredients come from.",
            "**Space**: the planets, the stars and the missions.",
            "[Play the General Knowledge Quiz](/games/general-knowledge-quiz/) free, with no download.",
          ],
        },
      ],
    },
    {
      heading: "Scoring",
      blocks: [
        {
          type: "p",
          text: "A right answer is worth 100 points, and the speed bonus adds up to 50 more: it starts full and falls as the 15 seconds run down. A wrong answer, or no answer before the clock runs out, scores nothing. Today's quiz counts on the daily leaderboard; practice rounds are just for you.",
        },
      ],
    },
    {
      heading: "Today's quiz and practice rounds",
      blocks: [
        {
          type: "p",
          text: "Today's ten questions are the same for everyone and change at midnight. You get one go: a question counts as soon as it appears, so leaving the page to look something up doesn't help. Practice rounds give you ten more whenever you like. The 200 questions come back in a new order each lap, so you won't meet one again for weeks.",
        },
      ],
    },
    {
      heading: "Hops' hint",
      blocks: [
        {
          type: "p",
          text: "Once in today's quiz and once in each practice round, Hops can cross out two wrong answers. A question you get right with his help scores half. He doesn't help in matches.",
        },
      ],
    },
    {
      heading: "Matches and playing a friend",
      blocks: [
        {
          type: "p",
          text: "PLAY A MATCH finds you an opponent in a few seconds. You both get the same ten questions at the same time and see after each one whether they got it. Play a friend gives you a code and a link; your friend gets the same questions even if they play in another language. The most points after ten questions win.",
        },
      ],
    },
    {
      heading: "Tips",
      blocks: [
        {
          type: "ul",
          items: [
            "**Answer when you're sure**: the speed bonus falls every second.",
            "**Read all four answers**: the wrong ones are written to look right.",
            "**Keep Hops for a hard topic**: you only get him once a round.",
            "**Practise your weak topics**: the end card shows which ones you got.",
          ],
        },
      ],
    },
  ],
  related: ["how-to-play-football-quiz", "football-quiz-questions"],
  faq: [
    ["Is the General Knowledge Quiz free?", "Yes. It's free on phone and computer, with no account and no download."],
    ["How many questions are there?", "200, written for GameLake with a fact for every answer, in all twelve languages of the site."],
    ["What is a good score?", "Seven right answers with a good pace is about 900 points. Ten right, answered fast, reaches 1,400 or more."],
  ],
};

export default article;
