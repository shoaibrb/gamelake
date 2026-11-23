import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026).
const article: Article = {
  slug: "how-to-play-color-lines",
  game: "colorlines",
  title: "How to Play Color Lines: Rules, Scoring and Tips",
  seoTitle: "How to Play Color Lines: Rules | GameLake",
  description:
    "How Color Lines works: moving balls along empty paths, lining up five of a colour, the three new balls, scoring, the daily board and the 75-move challenge.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer:
    "In Color Lines you move **one ball a turn** to any empty cell it can reach through **empty cells** (up, down, left or right). Line up **five or more of one colour** in a row, a column or a diagonal and they **clear and score**. A move that clears nothing lets **three new balls** in, and the game ends when the 9 × 9 board is **full**.",
  sections: [
    {
      heading: "The board and the balls",
      blocks: [
        {
          type: "p",
          text: "The game is played on a board of 9 × 9 cells with a few glass balls scattered on it. Three more balls wait in the Next row: you always see which colours come in after your move. Easy plays with five colours, Normal with six and Hard with seven; fewer colours make lines easier to finish.",
        },
        {
          type: "ul",
          items: [
            "Tap a ball to lift it, then tap an empty cell. The ball rolls there along the shortest path.",
            "It only goes if **a path of empty cells** joins the two. Balls never jump over each other or move diagonally.",
            "[Play Color Lines](/games/color-lines/) free, with no download.",
          ],
        },
      ],
    },
    {
      heading: "Clearing lines and scoring",
      blocks: [
        {
          type: "p",
          text: "Five or more balls of one colour in a straight line clear at once: across, down or on either diagonal. A move that clears a line brings in no new balls, so a good run of lines keeps the board open.",
        },
        {
          type: "ul",
          items: [
            "Five balls: **10 points**. Six: 12. Seven: 16. Eight: 22. Nine: 30.",
            "A **cross** (two lines through the same ball) clears every ball of both lines and scores them as one big clear.",
            "If the new balls happen to land in a line of five, it clears too and counts for you.",
          ],
        },
      ],
    },
    {
      heading: "Tips",
      blocks: [
        {
          type: "ul",
          items: [
            "**Keep the middle open.** A ball in the centre can reach almost anywhere; balls packed into corners get stuck.",
            "**Build several lines at once.** Two or three lines that each need one or two more balls give the new balls a good chance of helping.",
            "**Read the Next row.** If a colour you're building is coming, leave space for it beside your line.",
            "**Don't block your own paths.** Before you move, check that the balls you need later can still get out.",
            "**Ask Hops.** Tap his face for a good move (the game then counts as practice and stays off the leaderboards).",
          ],
        },
      ],
    },
    {
      heading: "The daily board and the challenge",
      blocks: [
        {
          type: "p",
          text: "The daily board is the same for everyone each day at the Normal level, and you get one try. In the Challenge you and a friend get the same seed, so the same balls arrive in the same places for the same board. Each of you plays 75 moves, and the higher score wins. Send the link or use Quick match.",
        },
      ],
    },
  ],
  related: ["how-to-play-color-by-number"],
  faq: [
    ["Can a ball move diagonally?", "No. A ball moves through empty cells up, down, left or right. Lines that clear can be diagonal, though."],
    ["Are the new balls placed to make the game harder?", "No. New balls land on random empty cells from the game's own seed. They never look at how you play."],
    ["Is Color Lines free?", "Yes. It's free on phone and computer, with no account and no download."],
    ["What's a good score?", "On Normal, a few hundred points is a solid game; break 700 for three stars. Easy and Hard have their own star marks."],
  ],
};

export default article;
