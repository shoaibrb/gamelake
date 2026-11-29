import type { Article } from "../types";

// Ahrefs (Wojciech workspace, 29 Nov 2026): UK "football quiz questions" 5.4K KD 9 (+ "and answers" 400, "with answers" 200,
// "best/good" 150 each). Its own parent topic (not "football quiz", which the game page holds); half the top 10 are question
// lists, half playable quizzes. Shoaib: flat quiz games normally get no guide, but take it where there's real traffic.
// Only settled facts: no "most goals at a World Cup" or other records that can change mid-season.
const t = (rows: [string, string][], from: number) => rows.map(([q, a], i) => [String(from + i), q, a]);

const article: Article = {
  slug: "football-quiz-questions",
  game: "footballquiz",
  title: "50 Football Quiz Questions and Answers",
  seoTitle: "50 Football Quiz Questions and Answers (2026) | GameLake",
  description:
    "50 football quiz questions with answers, easy to hard: World Cups, the Premier League, the Champions League and legends. Or play them as penalties.",
  published: "2026-11-29",
  updated: "2026-11-29",
  answer:
    "Here are **50 football quiz questions with answers**, in three rounds: **15 easy, 15 medium and 15 hard**, plus **5 number questions for a tie-break**. They cover World Cups, the Premier League, Europe's big leagues and the Champions League. Want to play instead of read? [Football Quiz](/games/football-quiz/) turns questions like these into a **penalty shootout**, with ten new kicks every day.",
  sections: [
    {
      heading: "Easy football quiz questions",
      blocks: [
        {
          type: "table",
          head: ["#", "Question", "Answer"],
          rows: t(
            [
              ["Which country won the 2022 World Cup?", "Argentina"],
              ["How many players does each team have on the pitch?", "11"],
              ["How long is a normal match, not counting stoppage time?", "90 minutes (two halves of 45)"],
              ["What colour card sends a player off?", "Red"],
              ["Which country has won the most World Cups?", "Brazil (five)"],
              ["Which country won the 2018 World Cup?", "France"],
              ["Which country hosted the 2014 World Cup?", "Brazil"],
              ["Which club plays its home games at Old Trafford?", "Manchester United"],
              ["Which club plays its home games at Anfield?", "Liverpool"],
              ["Which club is nicknamed the Gunners?", "Arsenal"],
              ["Which Spanish club plays at the Santiago Bernabéu?", "Real Madrid"],
              ["Which country won Euro 2024?", "Spain"],
              ["Which country hosted the first World Cup in 1930?", "Uruguay"],
              ["What is the match between Real Madrid and Barcelona called?", "El Clásico"],
              ["How far is the penalty spot from the goal line?", "12 yards (11 metres)"],
            ],
            1,
          ),
        },
      ],
    },
    {
      heading: "Medium football quiz questions",
      blocks: [
        {
          type: "table",
          head: ["#", "Question", "Answer"],
          rows: t(
            [
              ["Which club won the first Premier League title, in 1992–93?", "Manchester United"],
              ["Which club won the 2015–16 Premier League as 5,000-to-1 outsiders?", "Leicester City"],
              ["Which team went the whole 2003–04 Premier League season unbeaten?", "Arsenal"],
              ["Who has scored the most Premier League goals?", "Alan Shearer (260)"],
              ["Which club has won the European Cup / Champions League the most times?", "Real Madrid"],
              ["Which three countries hosted the 2026 World Cup?", "The United States, Canada and Mexico"],
              ["Who scored a hat-trick in the 2022 World Cup final?", "Kylian Mbappé"],
              ["Which club did Lionel Messi join when he left Barcelona in 2021?", "Paris Saint-Germain"],
              ["Which German club plays at the Signal Iduna Park?", "Borussia Dortmund"],
              ["Which Italian club is nicknamed the Old Lady (la Vecchia Signora)?", "Juventus"],
              ["In which city is the San Siro stadium?", "Milan"],
              ["Which country won Euro 2016?", "Portugal"],
              ["Who won the Ballon d'Or in 2023?", "Lionel Messi"],
              ["Which club holds the record for the most German league titles?", "Bayern Munich"],
              ["Which country won the first Women's World Cup, in 1991?", "The United States"],
            ],
            16,
          ),
        },
      ],
    },
    {
      heading: "Hard football quiz questions",
      blocks: [
        {
          type: "table",
          head: ["#", "Question", "Answer"],
          rows: t(
            [
              ["Who scored Spain's winning goal in the 2010 World Cup final?", "Andrés Iniesta"],
              ["Who scored a hat-trick in the 1966 World Cup final?", "Geoff Hurst"],
              ["Who is the only goalkeeper to win the Ballon d'Or?", "Lev Yashin (1963)"],
              ["Which club came back from 3–0 down at half-time to win the 2005 Champions League final?", "Liverpool (against AC Milan)"],
              ["Who scored Manchester United's stoppage-time winner in the 1999 Champions League final?", "Ole Gunnar Solskjær"],
              ["Who managed Greece to the Euro 2004 title?", "Otto Rehhagel"],
              ["Denmark won Euro 1992 after replacing which team at the tournament?", "Yugoslavia"],
              ["Which Portuguese club sold Cristiano Ronaldo to Manchester United in 2003?", "Sporting CP"],
              ["Who scored the fastest Premier League hat-trick, in 2 minutes 56 seconds (2015)?", "Sadio Mané (Southampton v Aston Villa)"],
              ["Which defender captained Italy to the 2006 World Cup and won that year's Ballon d'Or?", "Fabio Cannavaro"],
              ["Which club, managed by José Mourinho, won the 2004 Champions League?", "Porto"],
              ["Which country became the first African side to reach a World Cup semi-final, in 2022?", "Morocco"],
              ["In which year was the Premier League founded?", "1992"],
              ["Which club won the first European Cup, in 1956?", "Real Madrid"],
              ["Which country won the 2004 Copa América and the 2005 Confederations Cup?", "Brazil"],
            ],
            31,
          ),
        },
      ],
    },
    {
      heading: "Tie-break: number questions",
      blocks: [
        {
          type: "p",
          text: "If two teams finish level, ask a number question: the closest answer wins.",
        },
        {
          type: "table",
          head: ["#", "Question", "Answer"],
          rows: t(
            [
              ["How many teams play in the Premier League?", "20"],
              ["How many teams played at the 2026 World Cup?", "48"],
              ["How many World Cups has Germany won?", "4"],
              ["How many Premier League goals did Erling Haaland score in his first season, 2022–23?", "36"],
              ["How many league games did Arsenal win in their unbeaten 2003–04 season?", "26 (and 12 draws)"],
            ],
            46,
          ),
        },
      ],
    },
    {
      heading: "Play them as a penalty shootout",
      blocks: [
        {
          type: "p",
          text: "Reading questions out is one way; taking them as penalties is another. In [Football Quiz](/games/football-quiz/) every kick is a question with four answers in the goal's corners: pick the right corner and you score, pick a wrong one and the keeper saves it.",
        },
        {
          type: "ul",
          items: [
            "**Ten new kicks every day**, the same questions for everyone, so you can compare scores with friends.",
            "**Play a match** against an opponent: five kicks each, then sudden death.",
            "**Play a friend** with a code: you both take the same kicks and more goals wins.",
            "Questions are about **today's players in Europe's five big leagues**: clubs, nations, positions and trophies.",
          ],
        },
      ],
    },
    {
      heading: "Tips for running a football quiz",
      blocks: [
        {
          type: "ul",
          items: [
            "**Mix the rounds**: start easy so everyone scores, finish hard so the best team pulls ahead.",
            "**Write answers down before you check them**: people remember Premier League facts and blur the years.",
            "**Say how strict you are** on spelling and on half answers (a club's city instead of the club) before you start.",
            "**Keep a number question back** for a tie-break: it always gives you a winner.",
          ],
        },
      ],
    },
  ],
  related: ["how-to-play-football-quiz", "how-to-play-guess-the-footballer", "how-to-play-football-bingo"],
  faq: [
    ["What are good football quiz questions?", "Good ones have one clear answer that doesn't change: World Cup winners, famous finals, stadiums, club nicknames and records that are settled. Mix easy and hard questions so everyone scores something."],
    ["Where can I play a football quiz online?", "[Football Quiz](/games/football-quiz/) on GameLake is free in your browser: ten new questions every day, played as penalties, and 1v1 shootouts against an opponent or a friend."],
    ["How many questions should a football quiz have?", "For a quiz night, three or four rounds of 10 to 15 questions take about an hour, with a number question kept back for a tie-break."],
    ["Are these football quiz questions up to date?", "Yes, as of November 2026. We left out records that could change during a season, so the answers stay right."],
  ],
};

export default article;
