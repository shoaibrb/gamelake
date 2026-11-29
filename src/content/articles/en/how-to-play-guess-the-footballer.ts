import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026).
const article: Article = {
  slug: "how-to-play-guess-the-footballer",
  game: "guessfootballer",
  title: "How to Play Guess the Footballer: Rules, Clues and Tips",
  seoTitle: "How to Play Guess the Footballer | GameLake",
  description:
    "How Guess the Footballer works: 8 guesses, five clues per guess (nation, league, club, position, birth year), what green and amber mean, hints, and 1v1 matches.",
  published: "2026-11-29",
  updated: "2026-11-29",
  answer:
    "Guess the Footballer gives you **8 guesses to find one mystery player**. Type any footballer from the five big European leagues and you get **five clues**: his **nation, league, club, position and birth year**. **Green** means the same, **amber** means close, and the birth-year arrow tells you whether the mystery player is **older or younger**.",
  sections: [
    {
      heading: "The five clues",
      blocks: [
        {
          type: "p",
          text: "Every guess lands on the scout file as a row of five tiles. Each one compares your guess with the mystery player, so even a wrong name tells you a lot about who you are looking for.",
        },
        {
          type: "ul",
          items: [
            "**Nation**: green for the same country, amber for the same confederation (two European countries, two South American countries…).",
            "**League**: green when both play in the same league (Premier League, LaLiga, Serie A, Bundesliga or Ligue 1).",
            "**Club**: green for his current club, amber for a club the mystery player played for before.",
            "**Position**: goalkeeper, defender, midfielder or forward, green or not.",
            "**Born**: green for the same year, amber within two years, and an arrow pointing up (born later) or down (born earlier).",
            "[Play Guess the Footballer](/games/guess-the-footballer/) free, with no download.",
          ],
        },
      ],
    },
    {
      heading: "The daily player and hints",
      blocks: [
        {
          type: "p",
          text: "Everyone gets the same mystery player each day, picked from the better-known names in the five leagues. If you're stuck, Hops gives two hints: first the player's shirt number, then the first letter of the name on his shirt. A daily solved with a hint still counts for your streak, but only as practice on the leaderboard. When you're done, Unlimited gives you a new mystery player as often as you like.",
        },
      ],
    },
    {
      heading: "Matches: the same player, fewer guesses wins",
      blocks: [
        {
          type: "p",
          text: "PLAY A MATCH finds you an opponent and gives you both the same mystery player. You each make your own guesses; whoever finds him in fewer guesses wins, and if you both need the same number, the quicker one wins. Play a friend gives you a code to send someone you know.",
        },
      ],
    },
    {
      heading: "Tips",
      blocks: [
        {
          type: "ul",
          items: [
            "**Open wide.** A famous player from a big league tests league, position and age in one go.",
            "**Lock the league, then the club.** Once the league is green, try players from different clubs in that league.",
            "**Read amber clubs.** They name a club from his past: think of players who moved from there.",
            "**Use the arrow.** Two or three guesses on either side of the age usually pin the birth year.",
          ],
        },
      ],
    },
  ],
  related: ["how-to-play-football-grid", "how-to-play-penalty-shootout"],
  faq: [
    ["Which players can be the mystery player?", "Well-known players with a current club in the Premier League, LaLiga, Serie A, Bundesliga or Ligue 1, from Wikidata's free data."],
    ["What does close mean for a nation?", "The two countries belong to the same football confederation, such as UEFA for Europe or CONMEBOL for South America."],
    ["Is there a new player every day?", "Yes, a new mystery player at midnight, the same for everyone. Unlimited and matches use a different player every time."],
    ["Is Guess the Footballer free?", "Yes. It's free on phone and computer, with no account and no download."],
  ],
};

export default article;
