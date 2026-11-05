import type { Article } from "../types";

const article: Article = {
  slug: "how-to-play-four-in-a-row",
  game: "connect4",
  title: "How to Play Four in a Row: Rules for Beginners",
  seoTitle: "How to Play Four in a Row: Rules for Beginners | GameLake",
  description:
    "Four in a Row rules in plain words: the 7×6 grid, dropping discs, the four ways to win, who goes first, draws, and the questions beginners always ask.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Four in a Row is played on an upright grid of **7 columns and 6 rows**. Two players take turns dropping one disc into any column that isn't full, and the disc falls to the **lowest empty space**. The first player to line up **four discs in a row**, across, up and down or diagonally, wins. If all 42 spaces fill up with no line of four, the game is a draw.",
  sections: [
    {
      heading: "What you need",
      blocks: [
        {
          type: "p",
          text: "A standing grid with 7 columns and 6 rows (42 spaces), and 21 discs in each of two colours. That's exactly enough for every space, so you never run out. The game has been sold under many names, the best known being Connect 4, the version Milton Bradley brought out in 1974. The rules below are the standard ones they all share.",
        },
        {
          type: "p",
          text: "You don't need a board at all to learn: [GameLake's 4 in a Row](/games/4-in-a-row/) uses the same 7×6 grid, with green discs for you and orange for Hops the turtle or a friend.",
        },
      ],
    },
    {
      heading: "The rules, step by step",
      blocks: [
        {
          type: "ol",
          items: [
            "Each player picks a colour. Decide who goes first (see below).",
            "On your turn, drop **one disc** into the top of any column that still has space.",
            "The disc falls straight down to the lowest empty space in that column. You can't place it higher up or in the middle of the board.",
            "Take turns. You can't skip a turn, move a disc that's already played, or play two at once.",
            "The first player with **four of their discs in a straight line** wins straight away.",
            "If the grid fills up and nobody has four in a row, the game is a **draw**.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "connect4",
            rows: [
              ".......",
              ".......",
              ".......",
              ".......",
              "...O...",
              "..GGO..",
            ],
            arrows: [3],
            highlight: ["3,3"],
          },
          alt: "A 4 in a Row grid with five discs at the bottom. An arrow points down into the middle column, and a ring marks the empty space just above the orange disc in that column.",
          caption:
            "Green drops a disc into the middle column. It falls past the empty spaces and stops on top of the orange disc (ringed).",
        },
        {
          type: "p",
          text: "That gravity rule is what makes the game. You can only ever play on top of what's already there, so every disc you drop also opens up the space above it, for you or for your opponent.",
        },
      ],
    },
    {
      heading: "The four ways to win",
      blocks: [
        {
          type: "p",
          text: "A line of four can run in four directions: **across** a row, **up and down** a column, or along either **diagonal**. All of them count the same. Five or more in a row also wins, because it contains a line of four.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "connect4",
                rows: [
                  ".......",
                  ".......",
                  ".......",
                  ".......",
                  ".OOO...",
                  ".GGGG..",
                ],
                highlight: ["5,1", "5,2", "5,3", "5,4"],
              },
              alt: "Four green discs side by side along the bottom row, ringed, with three orange discs on top of them.",
              caption: "Across a row.",
            },
            {
              diagram: {
                kind: "connect4",
                rows: [
                  ".......",
                  ".......",
                  "..G....",
                  "..GO...",
                  "..GO...",
                  "..GO...",
                ],
                highlight: ["2,2", "3,2", "4,2", "5,2"],
              },
              alt: "Four green discs stacked in one column, ringed, next to three orange discs in the column beside them.",
              caption: "Up and down a column.",
            },
            {
              diagram: {
                kind: "connect4",
                rows: [
                  ".......",
                  ".......",
                  "....G..",
                  "...GO..",
                  "..GGO..",
                  ".GOOGO.",
                ],
                highlight: ["5,1", "4,2", "3,3", "2,4"],
              },
              alt: "Four green discs climbing diagonally from bottom left to upper right, ringed, resting on other discs.",
              caption: "Diagonally, rising to the right.",
            },
            {
              diagram: {
                kind: "connect4",
                rows: [
                  ".......",
                  ".......",
                  "..G....",
                  "..OG...",
                  "..OGG..",
                  ".OGOOG.",
                ],
                highlight: ["2,2", "3,3", "4,4", "5,5"],
              },
              alt: "Four green discs running diagonally from upper left down to bottom right, ringed, resting on other discs.",
              caption: "Diagonally, falling to the right.",
            },
          ],
        },
        {
          type: "p",
          text: "Counting every position on the grid, there are **69 possible lines of four**: 24 across, 21 up and down and 24 diagonal. Diagonals are the ones beginners miss most often, for attack and defence alike, so check them every turn.",
        },
      ],
    },
    {
      heading: "Who goes first?",
      blocks: [
        {
          type: "p",
          text: "The rules don't fix it, so agree before you start: flip a coin, let the younger player start, or let the loser of the last game go first. It's worth taking turns, because going first is a real advantage. Computer analysis in 1988 showed that the first player can always win with perfect play by starting in the middle column.",
        },
        {
          type: "p",
          text: "Nobody plays perfectly, though, so in practice the second player wins plenty of games. On GameLake the first move swaps after every game, so you get to practise both sides.",
        },
      ],
    },
    {
      heading: "How a game ends",
      blocks: [
        {
          type: "ul",
          items: [
            "**A win.** The game stops the moment someone completes four in a row, even if the move also blocks the other player. The quickest possible win is the first player's 4th disc, the 7th disc of the game.",
            "**A draw.** All 42 spaces are full and neither player has four in a row. Draws are rare between beginners, who usually leave a line open somewhere, but they happen more often as both players get better at blocking.",
          ],
        },
      ],
    },
    {
      heading: "Rules questions beginners ask",
      blocks: [
        {
          type: "table",
          head: ["Question", "Answer"],
          rows: [
            [
              "Can I put a disc anywhere?",
              "No. It always drops to the lowest empty space of the column you choose.",
            ],
            [
              "Can I play in a full column?",
              "No. Once a column holds 6 discs it's closed for the rest of the game.",
            ],
            ["Do diagonals count?", "Yes, in both directions."],
            [
              "Does five in a row win?",
              "Yes. Any line that includes four of your discs in a row wins.",
            ],
            [
              "Do I have to block my opponent?",
              "No rule says so, but if they have three in a row with a playable fourth space, they win next turn unless you block.",
            ],
            ["Can I pass?", "No. You must drop a disc every turn."],
          ],
        },
      ],
    },
    {
      heading: "Playing on GameLake",
      blocks: [
        {
          type: "p",
          text: "Tap (or click) a column to drop your green disc. Play **Hops the turtle** on Easy, Medium or Hard: Easy looks a couple of moves ahead, Medium four and Hard six, which makes Hard a real test. Choose **2 players** to play a friend on the same phone or computer, passing it between turns. It's free, runs in your browser and needs no download.",
        },
      ],
    },
    {
      heading: "Three tips for your first games",
      blocks: [
        {
          type: "ol",
          items: [
            "**Start in the middle column.** Central spaces sit on more possible lines than edge spaces, so they give you more ways to make four.",
            "**Check for threats before every move.** Look for any three-in-a-row of your opponent's with a fourth space you can't ignore, and block it.",
            "**Don't drop a disc directly under a space your opponent needs.** It lets them play on top and win.",
          ],
        },
        {
          type: "p",
          text: "When you're ready for more, our [Four in a Row winning strategy guide](/guides/how-to-win-connect-4/) covers double threats and the odd-and-even row idea strong players use.",
        },
      ],
    },
  ],
  faq: [
    [
      "How do you play Four in a Row?",
      "Players take turns dropping one disc into a column of a 7×6 upright grid. Each disc falls to the lowest empty space. The first to get four of their discs in a line, across, down or diagonally, wins.",
    ],
    [
      "How many discs does each player get?",
      "21 each. The grid has 42 spaces, so between them the two players can fill it exactly.",
    ],
    [
      "Do diagonal lines count in Four in a Row?",
      "Yes. Four in a row diagonally, in either direction, wins just like a row or a column.",
    ],
    [
      "What happens if the board fills up?",
      "If all 42 spaces are full and nobody has four in a row, the game is a draw.",
    ],
    [
      "Who should go first?",
      "Agree before you start, and take turns between games. The first player has an edge: with perfect play, starting in the middle column always wins.",
    ],
    [
      "Can you play Four in a Row with one player?",
      "Yes. On GameLake you can play against Hops the turtle on Easy, Medium or Hard, or choose 2 players for a game with a friend on one device.",
    ],
  ],
  related: [
    "how-to-win-connect-4",
    "tic-tac-toe-strategy",
    "how-to-play-reversi",
  ],
};

export default article;
