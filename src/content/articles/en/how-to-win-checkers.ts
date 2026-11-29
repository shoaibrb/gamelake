import type { Article } from "../types";

const article: Article = {
  slug: "how-to-win-checkers",
  game: "checkers",
  title: "How to Win at Checkers: Strategy for Beginners",
  seoTitle: "How to Win at Checkers: Beginner Strategy | GameLake",
  description:
    "Win more checkers games: control the centre, guard your back row, keep pieces backed up and use forced jumps to win two-for-one. Plus: is checkers solved?",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "To win at checkers, **control the centre**, **keep your back row** at home as long as you can so your opponent can't crown, and **move pieces in pairs** so none can be jumped. Then use the forced-capture rule: offer a piece your opponent **must** take, so you can jump back two. Crown a king early and trade pieces when you're ahead. Against perfect play nobody can force a win: checkers was solved in 2007 and is a draw.",
  sections: [
    {
      heading: "1. Control the centre",
      blocks: [
        {
          type: "p",
          text: "Pieces in the middle of the board have two forward moves and can support each other in both directions. Pieces on the side edges have only one move. Early in the game, aim your men towards the centre squares and try to stop your opponent settling there. A strong centre lets you choose where the fighting happens.",
        },
        {
          type: "p",
          text: "Edges still have a use: a piece on the side of the board **can't be jumped**, because there's no square beyond it to land on. That makes edge pieces safe stepping stones, just not very active ones.",
        },
      ],
    },
    {
      heading: "2. Guard your back row",
      blocks: [
        {
          type: "p",
          text: "Your back row is your opponent's crowning row. As long as your pieces sit there, their men can't land on those squares and become kings. Beginners often move their back pieces first because they're the furthest from the action; that's exactly backwards.",
        },
        {
          type: "p",
          text: "You don't need to keep all four forever. Many players keep two back-row pieces until late in the game and develop the rest. When you do start moving them, make sure the opponent's men are still far away.",
        },
      ],
    },
    {
      heading: "3. Keep your pieces backed up",
      blocks: [
        {
          type: "p",
          text: "A piece can only be jumped if the square **diagonally behind it** (from the attacker's point of view) is empty. So move in pairs and triangles: a piece with a friend directly behind it is safe from that side. Before every move, check the square you're leaving: does it open a landing square for an enemy jump?",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "..w.....",
                  "...g....",
                  "........",
                  "........",
                  "........",
                ],
                paths: [["3,2", "5,4"]],
                captures: ["4,3"],
              },
              alt: "A black man with an empty square behind it. A ivory piece jumps over it diagonally and captures it.",
              caption:
                "Hanging: the square behind the black man is empty, so ivory can jump it.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  "........",
                  "........",
                  "........",
                  "..w.....",
                  "...g....",
                  "....g...",
                  "........",
                  "........",
                ],
                highlight: ["5,4"],
              },
              alt: "The same black man, now with a second black man on the square diagonally behind it, so the ivory piece has nowhere to land.",
              caption:
                "Backed up: a second man fills the landing square, so the jump is impossible.",
            },
          ],
        },
      ],
    },
    {
      heading: "4. Use forced jumps to win two for one",
      blocks: [
        {
          type: "p",
          text: "Because captures are compulsory, you can **choose your opponent's move for them**. Offer one piece in a spot where taking it pulls their piece onto a square you can jump, ideally as a double jump. Checkers players call this a **shot**, and it's how most games between beginners are won and lost.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "checkers",
                rows: [
                  ".w......",
                  "..w.....",
                  "........",
                  "..w.w...",
                  "........",
                  "..g.g...",
                  ".....g..",
                  "......g.",
                ],
                paths: [["5,4", "4,3"]],
                highlight: ["5,4"],
              },
              alt: "Black moves a man forward into the gap between two ivory pieces, where one of them will have to jump it.",
              caption:
                "Step 1: black steps forward on purpose. Ivory's only legal move is to jump it.",
            },
            {
              diagram: {
                kind: "checkers",
                rows: [
                  ".w......",
                  "..w.....",
                  "........",
                  "....w...",
                  "........",
                  "..g.w...",
                  ".....g..",
                  "......g.",
                ],
                paths: [["6,5", "4,3", "2,5"]],
                captures: ["5,4", "3,4"],
              },
              alt: "After ivory's forced jump, its piece has landed in front of a black man. Black double jumps, capturing two ivory pieces.",
              caption:
                "Step 2: ivory had to land right in front of black's back piece, and black double jumps. One piece given, two taken.",
            },
          ],
        },
        {
          type: "p",
          text: "The flip side: before you move, ask **what jump am I forcing on myself next turn?** Your opponent can set the same traps. If a move lets them offer you a piece that leads your man somewhere bad, choose another move.",
        },
      ],
    },
    {
      heading: "5. Crown a king, then use it",
      blocks: [
        {
          type: "p",
          text: "A king moves both ways, so it can attack men from behind, where they can't fight back, and retreat when it's in danger. Look for a clear path to the far row once the board starts to open up, and when you get a king, bring it back into play straight away rather than leaving it in the corner.",
        },
      ],
    },
    {
      heading: "6. Trade when you're ahead",
      blocks: [
        {
          type: "p",
          text: "If you're a piece up, swap pieces one for one. Being 4 against 3 is a much bigger edge than 12 against 11, and with fewer pieces on the board it's harder for your opponent to set up shots. If you're behind, do the opposite: keep pieces on the board and look for tactics.",
        },
      ],
    },
    {
      heading: "7. Know the double corner in the endgame",
      blocks: [
        {
          type: "p",
          text: "Each player has a **double corner** on their right: two playing squares side by side next to the corner. A lone king hiding there can shuttle between the two squares, which makes it awkward to trap. If you're the one behind, head for a double corner; if you're ahead, try to keep the enemy king out of it and drive it towards a single corner (the lone dark square in each player's left-hand corner) or the edges.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "checkers",
            rows: [
              "........",
              "........",
              "........",
              "........",
              ".....G..",
              "..G.....",
              ".......W",
              "........",
            ],
            highlight: ["7,6", "6,7", "0,1", "1,0"],
          },
          alt: "A checkers board with two black kings and one ivory king. The two pairs of squares in the bottom-right and top-left corners are highlighted; the ivory king sits in the bottom-right pair.",
          caption:
            "The two double corners are highlighted. Ivory's lone king has run into one, where it can step back and forth between two squares.",
        },
      ],
    },
    {
      heading: "Is checkers solved?",
      blocks: [
        {
          type: "p",
          text: "Yes. In 2007 a team at the University of Alberta led by **Jonathan Schaeffer** published a proof in the journal Science that checkers is a **draw with perfect play** by both sides. Their program, **Chinook**, can't be beaten: the best you can do against it is draw. The team started the project in 1989 and ran computations on dozens of computers for years; the game has around 500 billion billion (5 × 10²⁰) possible positions, though the proof only needed to search a small fraction of them.",
        },
        {
          type: "p",
          text: "Chinook already had history: in 1994 it became the first computer program to win a human world championship title in any game, after its match with Marion Tinsley, widely considered the greatest checkers player ever, ended when Tinsley withdrew because of illness.",
        },
        {
          type: "p",
          text: "What it means for you: there's no secret sequence that always wins. People make mistakes, though, and the ideas above are how you make fewer of them than your opponent.",
        },
      ],
    },
    {
      heading: "Common beginner mistakes",
      blocks: [
        {
          type: "ul",
          items: [
            "**Emptying the back row early,** which lets the other side crown easily.",
            "**Leaving lone pieces with empty squares behind them.**",
            "**Forgetting that jumps are forced,** and walking into a two-for-one shot.",
            "**Rushing one man forward on its own.** It usually gets surrounded and jumped.",
            "**Trading when behind,** which only makes the gap count for more.",
          ],
        },
        {
          type: "p",
          text: "Practise these ideas against Hops on GameLake. Easy slips up often, Medium less, and Hard looks many moves ahead and doesn't slip. Stuck? **Teach me** highlights a good move and tells you why, whether it's a safe jump, a trade or a reason to keep your back row. New to the game? Start with [how to play checkers](/guides/how-to-play-checkers/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Is checkers a solved game?",
      "Yes. Jonathan Schaeffer's team at the University of Alberta proved in 2007 that checkers is a draw if both players play perfectly. Their program Chinook can't lose.",
    ],
    [
      "Who solved checkers?",
      "A University of Alberta team led by Jonathan Schaeffer, using the program Chinook. The result was published in Science in 2007.",
    ],
    [
      "Is there a trick to always win at checkers?",
      "No. With perfect play checkers is a draw, so no strategy wins every time. Controlling the centre, keeping your back row and setting up two-for-one shots wins most games against people.",
    ],
    [
      "Is it better to go first or second in checkers?",
      "With perfect play it doesn't matter, because the game is a draw. In casual games, preparation and avoiding mistakes matter far more than who moves first.",
    ],
    [
      "What is a shot in checkers?",
      "A move that gives away a piece on purpose, forcing your opponent to jump it, so that you can jump back and take more pieces, usually two for one.",
    ],
    [
      "Should I move my back row in checkers?",
      "Keep at least some of it as long as you can. Pieces on your back row stop your opponent from crowning kings.",
    ],
  ],
  related: [
    "how-to-play-checkers",
    "checkers-rules-jumps-kings",
    "how-to-win-connect-4",
  ],
};

export default article;
