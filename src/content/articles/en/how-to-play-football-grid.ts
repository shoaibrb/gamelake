import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026).
const article: Article = {
  slug: "how-to-play-football-grid",
  game: "footballgrid",
  title: "How to Play Football Tic Tac Toe (Football Grid): Rules and Tips",
  seoTitle: "How to Play Football Tic Tac Toe | GameLake",
  description:
    "How football tic tac toe works: rows and columns of countries, clubs and trophies, naming a player who fits both, rarity scores, the daily grid and 1v1 matches.",
  published: "2026-11-29",
  updated: "2026-11-29",
  answer:
    "Football tic tac toe is a 3 × 3 grid where **each row and each column is a category**: a country, a club or a feat such as winning the World Cup. To fill a square, **name a footballer who fits both** its row and its column. The daily grid gives you **twelve guesses for nine squares**; in a **1v1 match** you take turns claiming squares, and **three in a row wins**.",
  sections: [
    {
      heading: "The grid",
      blocks: [
        {
          type: "p",
          text: "Clubs show as badges in their kit colours, countries as round flags and feats as dark badges with a trophy. A square sits where a row meets a column, so a square under Real Madrid in the Brazil row wants a Brazilian who played for Real Madrid: Vinícius Júnior, Ronaldo, Kaká or Roberto Carlos would all do.",
        },
        {
          type: "ul",
          items: [
            "A player fits a **club** if he played for it at any time in his career.",
            "He fits a **country** if he represents it in football.",
            "He fits a **feat** if he won that trophy as a player.",
            "[Play Football Grid](/games/football-tic-tac-toe/) free, with no download.",
          ],
        },
      ],
    },
    {
      heading: "The daily grid and rarity",
      blocks: [
        {
          type: "p",
          text: "Everyone gets the same grid each day. Tap a square, type a name and pick him from the list. A wrong name uses one of your twelve guesses, and each player can only be used once. When a square is filled it shows how many of today's players picked the same footballer: the lower the percentage, the rarer your answer.",
        },
        {
          type: "ul",
          items: [
            "Your **rarity score** adds up the percentage of every square, with 100 for a square you missed. **Lower is better.**",
            "Answers picked by 5% of players or fewer are marked **rare**.",
            "Stuck? Hops gives two hints a day: the player's birth year and the first letters of his name. A grid finished with a hint counts as practice.",
          ],
        },
      ],
    },
    {
      heading: "Matches: football tic tac toe for two",
      blocks: [
        {
          type: "p",
          text: "PLAY A MATCH finds you an opponent for a fresh grid. You take turns: tap a free square and name a player who fits it to claim it. A wrong name, or 20 seconds without one, passes the turn to the other side. Three squares in a row across, down or diagonally wins; if the grid fills up first, the player with more squares wins. Play a friend gives you a code to send instead.",
        },
      ],
    },
    {
      heading: "Tips",
      blocks: [
        {
          type: "ul",
          items: [
            "**Start with what you know.** Filling an easy square first leaves your spare guesses for the hard ones.",
            "**Think of travellers.** Strikers who moved clubs often fit two club squares at once.",
            "**Go rare when you're sure.** A forgotten squad player scores better than the club's biggest star.",
            "**Take the middle in a match.** It sits on four lines. Then block the square your opponent needs before chasing your own line.",
          ],
        },
      ],
    },
  ],
  related: ["how-to-play-penalty-shootout"],
  faq: [
    ["Who counts for a club?", "Anyone who played for the club's first team at any point, according to Wikidata. Youth and women's teams are separate entries and don't count for the men's club."],
    ["Where does the list of players come from?", "From Wikidata (free, public data) and Wikipedia's lists of World Cup and Champions League winners: over 23,000 players of the 48 biggest clubs."],
    ["Is there a new grid every day?", "Yes, a new grid at midnight, the same for everyone. Matches use a fresh grid every time."],
    ["Is Football Grid free?", "Yes. It's free on phone and computer, with no account and no download."],
  ],
};

export default article;
