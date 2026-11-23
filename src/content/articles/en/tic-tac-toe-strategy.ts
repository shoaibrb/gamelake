import type { Article } from "../types";

const article: Article = {
  slug: "tic-tac-toe-strategy",
  game: "tictactoe",
  title: "Tic-Tac-Toe Strategy: Every Opening Explained",
  seoTitle: "Tic-Tac-Toe Strategy: Every Opening Explained | GameLake",
  description:
    "Corner, centre or edge: every Tic-Tac-Toe first move, the replies that hold and the ones that lose, plus how to build forks and how to stop them.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Tic-Tac-Toe has three kinds of first move: a **corner**, the **centre** or an **edge**. All three are draws with perfect play, but they differ in how many replies lose. Against a corner, 7 of the 8 replies lose and only the centre holds. Against the centre, the 4 edge replies lose. Against an edge, 4 of the 8 replies lose. Every win comes from a **fork**, and every safe defence stops one before it forms.",
  sections: [
    {
      heading: "The three openings at a glance",
      blocks: [
        {
          type: "p",
          text: "By symmetry there are only three different first moves: the four corners are the same move turned around, and so are the four edges. We checked every reply to each one with a minimax program, the same kind of full search Hops the turtle uses on Hard, and sorted the replies into the ones that hold a draw and the ones that lose against correct play.",
        },
        {
          type: "table",
          head: [
            "X opens in…",
            "O replies that hold the draw",
            "O replies that lose",
          ],
          rows: [
            ["**A corner**", "The centre (1 of 8)", "All 7 others"],
            ["**The centre**", "Any corner (4 of 8)", "Any edge (4)"],
            [
              "**An edge**",
              "The centre, the two corners beside X, or the opposite edge (4 of 8)",
              "The two edges beside X, or the two far corners (4)",
            ],
          ],
          caption:
            "Checked by computer search over every position. X always moves first.",
        },
        {
          type: "p",
          text: "So the corner is the best practical opening: it's just as safe as the centre, and it leaves your opponent the narrowest path. If you go second, the table is your whole defence plan in three lines. This guide walks through each opening in turn. For the short version, see [how to win Tic-Tac-Toe every time](/guides/how-to-win-tic-tac-toe/).",
        },
      ],
    },
    {
      heading: "Corner opening: how the wrong replies lose",
      blocks: [
        {
          type: "p",
          text: "Every losing reply to a corner goes down the same way: X makes a threat, O is forced to block, and X's next move threatens two lines at once. Two examples you won't see in most guides:",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "ttt",
                cells: ["X1", "", "O2", "O4", "", "", "X3", "", "X5"],
                highlight: [4, 7],
              },
              alt: "X1 top-left, O2 top-right, X3 bottom-left, O4 middle-left, X5 bottom-right. The centre and bottom-middle squares are ringed as X's two winning squares.",
              caption:
                "O takes the **other corner** on the same side. X3 threatens the left column, O4 blocks, and X5 forks the bottom row and the diagonal.",
            },
            {
              diagram: {
                kind: "ttt",
                cells: ["X1", "", "X5", "", "X3", "O2", "", "", "O4"],
                highlight: [1, 6],
              },
              alt: "X1 top-left, O2 middle-right, X3 centre, O4 bottom-right, X5 top-right. The top-middle and bottom-left squares are ringed as X's two winning squares.",
              caption:
                "O takes a **far edge**. X3 in the centre threatens the diagonal, O4 blocks, and X5 forks the top row and the other diagonal.",
            },
          ],
        },
        {
          type: "p",
          text: "The other losing replies work the same way. Against the opposite corner, X takes a third corner, forces a block on the edge between, and forks with the last corner. Against an edge beside X, X takes the centre, forces a block in the far corner, and forks along the side.",
        },
        {
          type: "tip",
          text: "As O, the corner opening is simple: **take the centre, every time**. Then, if X takes the opposite corner, answer with an edge, never a corner.",
        },
      ],
    },
    {
      heading: "Centre opening: the corner reply and a mirror-image trap",
      blocks: [
        {
          type: "p",
          text: "If X starts in the centre, O must answer in a corner, and that holds the draw. X's most testing follow-up is the **opposite corner**. Now the advice flips: in this position O has to take **another corner**. Any edge loses.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ttt",
            cells: ["O2", "O4", "X5", "", "X1", "", "", "", "X3"],
            highlight: [5, 6],
          },
          alt: "X1 centre, O2 top-left, X3 bottom-right, O4 top-middle, X5 top-right. The middle-right and bottom-left squares are ringed as X's two winning squares.",
          caption:
            "O4 on an edge threatens the top row, but X5 blocks it and forks the right column and the diagonal in the same move.",
        },
        {
          type: "p",
          text: "Compare this with the corner opening, where O sits in the centre between two X corners and must play an edge. The positions look alike, but who owns the centre decides the right answer. The test is the same in both: after your move, can X make a move that blocks you **and** creates two threats? If yes, pick a different square.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "ttt",
            cells: ["O2", "", "", "", "X1", "", "", "", "X3"],
            highlight: [2, 6],
            warn: [1, 3, 5, 7],
          },
          alt: "X1 centre, O2 top-left, X3 bottom-right. The two empty corners are ringed in green as safe; the four edges are ringed in orange as losing.",
          caption:
            "O to move after centre, corner, opposite corner. Either empty corner (green) holds. Every edge (orange) loses.",
        },
      ],
    },
    {
      heading: "Edge opening: rare, and that's the danger",
      blocks: [
        {
          type: "p",
          text: "Hardly anyone opens on an edge, so hardly anyone knows the answer. Half of O's replies are safe: the centre, either corner touching X's mark, or the edge directly opposite. The other half lose, and the two that feel most natural, the edges right next to X, are among them.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "ttt",
                cells: ["", "X1", "", "", "", "", "", "", ""],
                highlight: [0, 2, 4, 7],
                warn: [3, 5, 6, 8],
              },
              alt: "X1 on the top-middle edge. Green rings on the top corners, the centre and the bottom-middle edge; orange rings on the middle-left and middle-right edges and both bottom corners.",
              caption:
                "Against a top-edge opening, green replies hold the draw and orange ones lose.",
            },
            {
              diagram: {
                kind: "ttt",
                cells: ["X3", "X1", "O4", "O2", "X5", "", "", "", ""],
                highlight: [7, 8],
              },
              alt: "X1 top-middle, O2 middle-left, X3 top-left, O4 top-right, X5 centre. The bottom-middle and bottom-right squares are ringed as X's two winning squares.",
              caption:
                "O2 on the edge next to X loses: X3 threatens the top row, O4 blocks, and X5 forks the middle column and the diagonal.",
            },
          ],
        },
        {
          type: "p",
          text: "The same three moves (corner, forced block, centre) also beat a reply in either far corner. That's worth remembering as X: an edge opening is a decent surprise weapon against someone who only knows the corner and centre rules.",
        },
      ],
    },
    {
      heading: "Forks: how every game is won",
      blocks: [
        {
          type: "p",
          text: "A fork is a single move that leaves you two lines that each need one more mark. Your opponent can block one, so you finish the other. In a game between two careful players, a fork is the only way anyone ever wins.",
        },
        {
          type: "p",
          text: "Forks come from squares that sit on many lines. The centre is on 4 of the 8 lines, each corner on 3 and each edge on only 2, which is why nearly every fork uses the centre or two corners. Look back at the diagrams: each winning X5 sits where two of X's lines cross.",
        },
        {
          type: "p",
          text: "The other ingredient is the **forcing move**. A fork needs two free moves to set up, and your opponent gets a turn in between. A threat solves that: it makes their reply for them, and it puts their mark on a square that doesn't spoil your plan.",
        },
      ],
    },
    {
      heading: "How to stop a fork before it happens",
      blocks: [
        {
          type: "p",
          text: "Blocking a line of two is easy to remember. Spotting a fork one move early is the real defensive skill. When your opponent could fork on their next move, you have two ways out:",
        },
        {
          type: "ol",
          items: [
            "**Take the fork square yourself**, if there's only one.",
            "**Make a threat of your own** that forces them to block on a square that is **not** a fork square for them.",
          ],
        },
        {
          type: "p",
          text: "The second one has a catch. In the corner, centre, opposite-corner position, O taking a corner does make a threat, but X's forced block lands on the last corner, which is exactly the fork square. X blocks and forks in the same move. An edge threat instead forces X onto an edge, where it does nothing.",
        },
      ],
    },
    {
      heading: "A checklist that never loses",
      blocks: [
        {
          type: "p",
          text: "Run through this list before every move and take the first one that applies. We tested it against every possible sequence of opponent moves, playing both first and second, and it never lost a game.",
        },
        {
          type: "ol",
          items: [
            "**Win**: complete your own line of three.",
            "**Block**: stop their line of two.",
            "**Fork**: make two threats at once.",
            "**Stop their fork**: take the fork square, or make a threat whose block isn't a fork square for them.",
            "**Centre**, if it's free.",
            "**The corner opposite** one of theirs.",
            "**Any free corner.**",
            "**Any free edge.**",
          ],
        },
      ],
    },
    {
      heading: "Practise the openings against Hops",
      blocks: [
        {
          type: "p",
          text: "In [GameLake's Tic-Tac-Toe](/games/tic-tac-toe/) you play the white chalk X and Hops plays the yellow chalk O, and the first move swaps after every game, so you practise both sides of each opening. On **Easy** Hops makes a random move more often than not, and on **Medium** about one move in four is a random one, so those levels are where the traps in this guide pay off. **Hard** searches every position, so a draw there means you defended perfectly. You can also pick **2 players** to try the edge opening on a friend.",
        },
      ],
    },
  ],
  faq: [
    [
      "What is the best opening move in Tic-Tac-Toe?",
      "A corner. It draws with perfect play like every opening, but 7 of the 8 replies lose, so it gives your opponent the most chances to go wrong.",
    ],
    [
      "What should you do if your opponent takes a corner first?",
      "Take the centre. It's the only reply that doesn't lose. If they then take the opposite corner, play an edge, not a corner.",
    ],
    [
      "What should you do if your opponent starts in the centre?",
      "Take a corner; any edge loses. If they then take the corner opposite yours, take one of the two remaining corners.",
    ],
    [
      "What if the first player starts on an edge?",
      "Take the centre, a corner touching their mark, or the edge directly opposite. The two edges beside their mark and the two far corners all lose.",
    ],
    [
      "How many possible Tic-Tac-Toe games are there?",
      "255,168 different games if you count every move order and stop when someone wins. Rotations and reflections cut that down a lot, and with perfect play every one of the three openings is a draw.",
    ],
    [
      "Can the second player win Tic-Tac-Toe?",
      "Only if the first player makes a mistake. The first player can always force at least a draw, and so can the second.",
    ],
  ],
  related: [
    "how-to-win-tic-tac-toe",
    "how-to-play-four-in-a-row",
    "how-to-win-connect-4",
  ],
};

export default article;
