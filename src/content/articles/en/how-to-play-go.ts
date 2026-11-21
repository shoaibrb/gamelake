import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026). Diagrams use the game's 「白磁と青磁」 look.
const article: Article = {
  slug: "how-to-play-go",
  game: "go",
  title: "How to Play Go: Rules of the Board Game for Beginners",
  seoTitle: "How to Play Go: Rules for Beginners | GameLake",
  description:
    "Go rules for beginners: placing stones, liberties and captures, the suicide and ko rules, eyes, territory, komi and how the game is counted.",
  published: "2026-11-21",
  updated: "2026-11-21",
  answer:
    "Go is a board game for two players. **Black and White take turns placing one stone** on an empty point of the grid, and stones never move. A stone or group whose **liberties** (empty neighbouring points) are all filled is **captured**. When both players **pass in a row**, the game ends and the player with more **territory plus prisoners** wins; White gets **6.5 points of komi** for moving second.",
  sections: [
    {
      heading: "The board and the stones",
      blocks: [
        {
          type: "p",
          text: "Go is played on the **points where the lines cross**, not inside the squares. The full board has 19 by 19 lines; beginners start on 9×9 or 13×13, which use exactly the same rules. The dots are star points (hoshi): they only help you find your way.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "go",
            rows: [
              ". . . . . . . . .",
              ". . . . . . . . .",
              ". . . . . . . . .",
              ". . . . . . . . .",
              ". . . . . . . . .",
              ". . . . . . . . .",
              ". . . . . . . . .",
              ". . . . . . . . .",
              ". . . . . . . . .",
            ],
            stars: [[2, 2], [2, 6], [4, 4], [6, 2], [6, 6]],
          },
          alt: "An empty 9×9 Go board with five star points.",
          caption: "A 9×9 board: a game takes about ten minutes.",
        },
        {
          type: "ul",
          items: [
            "**Black moves first**, then the players take turns placing one stone each.",
            "A stone stays where it is placed until it is captured.",
            "You may **pass** instead of playing; two passes in a row end the game.",
            "[Play Go online](/games/go-game/) against Hops on three levels, a friend on the same device, or someone online.",
          ],
        },
      ],
    },
    {
      heading: "Liberties",
      blocks: [
        {
          type: "p",
          text: "The empty points next to a stone, along the lines, are its **liberties**. A stone in the middle of the board has four, on the edge three, in the corner two. Diagonal points don't count.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "go",
            rows: [
              ". . . . .",
              ". . * . .",
              ". * X * .",
              ". . * . .",
              ". . . . .",
            ],
            edges: {"top": false, "bottom": false, "left": false, "right": false},
          },
          alt: "A black stone with its four liberties ringed.",
          caption: "One stone, four liberties.",
        },
        {
          type: "p",
          text: "Stones of one colour that touch along the lines form a **group** (a chain). A group shares its liberties, so connecting your stones makes them stronger.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "go",
            rows: [
              ". . . . . .",
              ". * * . . .",
              "* X X * . .",
              ". * X * . .",
              ". . * . . .",
            ],
            edges: {"top": false, "bottom": false, "left": false, "right": false},
          },
          alt: "A black group of three stones with its seven liberties ringed.",
          caption: "Three connected stones share seven liberties.",
        },
      ],
    },
    {
      heading: "Capturing",
      blocks: [
        {
          type: "p",
          text: "When a stone or group has only one liberty left it is in **atari**. If the opponent fills that last liberty, the whole group is **captured**: the stones are taken off the board and kept as **prisoners**, which count as points at the end.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "go",
            rows: [
              ". . . . .",
              ". . X . .",
              ". X O * .",
              ". . X . .",
              ". . . . .",
            ],
            labels: [[2, 3, "1"]],
            edges: {"top": false, "bottom": false, "left": false, "right": false},
          },
          alt: "A white stone surrounded on three sides by black; black's next stone at 1 captures it.",
          caption: "White is in atari. Black 1 captures the stone.",
        },
        {
          type: "p",
          text: "On the edge and in the corner stones have fewer liberties, so they are captured faster.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "go",
            rows: [
              "O * . . .",
              "X . . . .",
              ". . . . .",
              ". . . . .",
            ],
            labels: [[0, 1, "1"]],
            edges: {"bottom": false, "right": false},
          },
          alt: "A white stone in the corner with one liberty left; black 1 captures it.",
          caption: "In the corner a stone has only two liberties.",
        },
      ],
    },
    {
      heading: "Two rules about where you may play",
      blocks: [
        {
          type: "p",
          text: "**No suicide.** You may not place a stone where it (or its group) would have no liberties, unless the move captures something and so gets liberties back.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "go",
            rows: [
              ". O . . .",
              "O ! O . .",
              ". O . . .",
              ". . . . .",
            ],
            edges: {"top": false, "bottom": false, "left": false, "right": false},
          },
          alt: "A point surrounded by four white stones, crossed out: black may not play there.",
          caption: "Black may not play at the cross: the stone would have no liberties.",
        },
        {
          type: "p",
          text: "**Ko.** If a single stone captures a single stone, the other player may not capture straight back on the next move. They must play somewhere else first (a ko threat). Without this rule the same two moves could repeat forever.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "go",
            rows: [
              ". . . . . .",
              ". X O . . .",
              "X O * O . .",
              ". X O . . .",
              ". . . . . .",
            ],
            labels: [[2, 2, "1"]],
            edges: {"top": false, "bottom": false, "left": false, "right": false},
          },
          alt: "Black can capture the white stone in the middle by playing at 1.",
          caption: "Black plays 1 and captures one white stone...",
        },
        {
          type: "diagram",
          diagram: {
            kind: "go",
            rows: [
              ". . . . . .",
              ". X O . . .",
              "X ! X O . .",
              ". X O . . .",
              ". . . . . .",
            ],
            edges: {"top": false, "bottom": false, "left": false, "right": false},
            last: [2, 2],
          },
          alt: "After the capture, the crossed point may not be retaken by white at once.",
          caption: "...and White may not take back at the cross on the very next move.",
        },
      ],
    },
    {
      heading: "Eyes: how groups live",
      blocks: [
        {
          type: "p",
          text: "An empty point surrounded by your own stones is an **eye**. The opponent can only play there if it captures. A group with **two separate eyes can never be captured**, because the opponent can't fill both at once. A group that can't make two eyes and is surrounded will die.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "go",
            rows: [
              ". X . X O .",
              "X X X X O .",
              "O O O O O .",
              ". . . . . .",
            ],
            edges: {"bottom": false, "right": false},
          },
          alt: "A black group in the corner with two separate one-point eyes, surrounded by white.",
          caption: "Black has two eyes: this group is alive forever.",
        },
      ],
    },
    {
      heading: "How the game ends and who wins",
      blocks: [
        {
          type: "p",
          text: "When neither player can gain anything more, both **pass**. Then the board is counted the Japanese way: each side scores its **territory** (the empty points it walls in) plus its **prisoners**. Stones that are surrounded and can't make two eyes are **dead**: they are taken off as prisoners and their points become territory. White adds **komi**, 6.5 points for moving second, so there are no ties.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "go",
            rows: [
              "x x x X O o o o o",
              "x x x X O o o o o",
              "x w x X O o o o o",
              "x x x X X O o o o",
              "x x x x X O o o o",
              "x x x x X O o o o",
              "x x x X O O o b o",
              "x x x X O o o o o",
              "x x x X O o o o o",
            ],
          },
          alt: "A finished 9×9 game: black territory on the left marked with black squares, white territory on the right with white squares, and one dead stone on each side shown faded.",
          caption: "A finished game. Small squares are territory, faded stones are dead and count as prisoners.",
        },
        {
          type: "p",
          text: "On GameLake you never have to agree on dead stones yourself: when both players pass, the game counts the board, shows each side's territory and the dead stones, and announces the score.",
        },
      ],
    },
    {
      heading: "Your first games",
      blocks: [
        {
          type: "diagram",
          diagram: {
            kind: "go",
            rows: [
              ". . . . . . .",
              ". . . . . . .",
              ". . * . . . .",
              ". . . * . . .",
              ". . . . . . .",
              ". . . . . . .",
            ],
            labels: [[2, 2, "A"], [3, 3, "B"]],
            edges: {"bottom": false, "right": false},
            stars: [[3, 3]],
          },
          alt: "A corner of the board with two good opening points marked A (the 3-3 point) and B (the 4-4 star point).",
          caption: "Good first moves: the 3-3 point (A) or the 4-4 star point (B) in a corner.",
        },
        {
          type: "ol",
          items: [
            "Play in the **corners first**, then along the sides, and only then in the centre: corners need the fewest stones to make territory.",
            "Count liberties before you start a fight. When two groups race to capture each other, the one with more liberties usually wins.",
            "Don't chase every stone. Keep your own groups connected and make sure each can make two eyes.",
            "When a group is clearly lost, leave it and play big moves elsewhere.",
            "Start on 9×9 and use Hint on GameLake: Hops marks a good point and says why.",
          ],
        },
      ],
    },
  ],
  faq: [
    ["How long does a game of Go take?", "A 9×9 game takes about ten minutes, 13×13 around twenty to thirty, and a full 19×19 game between beginners often an hour."],
    ["Who moves first in Go?", "Black moves first. White gets komi (6.5 points under Japanese rules) to make up for it."],
    ["What does komi mean?", "Komi is the points White receives for playing second. The half point means a game can never end in a tie."],
    ["Is Go harder than chess?", "The rules are simpler: you can learn them in a few minutes. The game itself is very deep because the board is so large."],
    ["What is the difference between Japanese and Chinese rules?", "Japanese rules count territory plus prisoners; Chinese rules count territory plus the stones on the board. The winner is almost always the same."],
  ],
  related: ["how-to-play-gomoku", "how-to-play-shogi"],
};

export default article;
