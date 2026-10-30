import type { Article } from "../types";

const rook = [
  "d1",
  "d2",
  "d3",
  "d5",
  "d6",
  "d7",
  "d8",
  "a4",
  "b4",
  "c4",
  "e4",
  "f4",
  "g4",
  "h4",
];
const bishop = [
  "a1",
  "b2",
  "c3",
  "e5",
  "f6",
  "g7",
  "h8",
  "a7",
  "b6",
  "c5",
  "e3",
  "f2",
  "g1",
];

const article: Article = {
  slug: "how-chess-pieces-move",
  game: "chess",
  title: "How Chess Pieces Move: A Beginner's Guide",
  seoTitle: "How Chess Pieces Move: Every Piece Explained | GameLake",
  description:
    "How the king, queen, rook, bishop, knight and pawn move and capture, with a diagram for each piece, plus how many pieces there are and what they're worth.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Each chess piece moves its own way. The **rook** moves in straight lines, the **bishop** diagonally, the **queen** in any straight or diagonal line, and the **king** one square in any direction. The **knight** jumps in an L shape over other pieces, and the **pawn** moves forward one square (two on its first move) but captures diagonally.",
  sections: [
    {
      heading: "The basics that apply to every piece",
      blocks: [
        {
          type: "ul",
          items: [
            "You move one piece per turn. White moves first.",
            "No piece except the knight can jump over others. If something is in the way, the line stops there.",
            "You **capture** by moving onto a square occupied by an enemy piece, which is removed from the board. You can never land on your own piece.",
            "Every piece except the pawn captures the same way it moves.",
            "You can never make a move that leaves your own king in check.",
          ],
        },
        {
          type: "p",
          text: "Each player starts with **16 pieces** (32 in total): 1 king, 1 queen, 2 rooks, 2 bishops, 2 knights and 8 pawns. If you haven't set the board up yet, see [how to set up a chess board](/guides/how-to-set-up-a-chess-board/).",
        },
        {
          type: "p",
          text: "In the diagrams, green dots show where the piece can go from its square.",
        },
      ],
    },
    {
      heading: "The rook",
      blocks: [
        {
          type: "p",
          text: "The rook moves any number of squares in a straight line: forwards, backwards, left or right. It can't move diagonally. Rooks are strongest on open columns (files) with no pawns in the way, and two rooks working together on the same row or column are a powerful team.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Rd4"],
            dots: rook,
            highlight: ["d4"],
          },
          alt: "A rook on d4 can move to every square of the d-file and the fourth rank: 14 squares.",
          caption: "A rook on d4 reaches 14 squares along its row and column.",
        },
      ],
    },
    {
      heading: "The bishop",
      blocks: [
        {
          type: "p",
          text: "The bishop moves any number of squares diagonally. Because it only moves diagonally, a bishop stays on the same colour all game: each side has one light-squared and one dark-squared bishop.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Bd4"],
            dots: bishop,
            highlight: ["d4"],
          },
          alt: "A bishop on d4 can move along both diagonals through d4, from a1 to h8 and from a7 to g1: 13 squares.",
          caption:
            "A bishop on d4 covers both diagonals, 13 squares, all on dark squares like its own.",
        },
      ],
    },
    {
      heading: "The queen",
      blocks: [
        {
          type: "p",
          text: "The queen combines the rook and the bishop: she moves any number of squares in a straight line or along a diagonal. That makes her the most powerful piece on the board. Beginners often bring the queen out early, but she's easy to chase around, so it usually pays to develop your knights and bishops first.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Qd4"],
            dots: [...rook, ...bishop],
            highlight: ["d4"],
          },
          alt: "A queen on d4 can move along the d-file, the fourth rank and both diagonals: 27 squares.",
          caption: "A queen in the centre controls 27 squares.",
        },
      ],
    },
    {
      heading: "The king",
      blocks: [
        {
          type: "p",
          text: "The king moves one square in any direction. It's the most important piece: if your king is in check and can't escape, that's **checkmate** and the game is over. A king can never move to a square attacked by an enemy piece, so the two kings can never stand next to each other.",
        },
        {
          type: "p",
          text: "Once per game the king can also **castle**, moving two squares towards a rook while the rook jumps over it. The conditions are explained in [castling, en passant and stalemate](/guides/castling-en-passant-stalemate/).",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Ke4"],
            dots: ["d3", "d4", "d5", "e3", "e5", "f3", "f4", "f5"],
            highlight: ["e4"],
          },
          alt: "A king on e4 can move to any of the eight squares around it: d3, d4, d5, e3, e5, f3, f4 and f5.",
          caption:
            "The king moves one square in any direction: eight squares from the middle of the board.",
        },
      ],
    },
    {
      heading: "The knight",
      blocks: [
        {
          type: "p",
          text: "The knight moves in an **L shape**: two squares in a straight line and then one square to the side (or one and then two). It's the only piece that can **jump over** other pieces, so it doesn't matter what's in between, only that the landing square isn't one of your own pieces.",
        },
        {
          type: "p",
          text: "A handy pattern: a knight always lands on a square of the opposite colour to the one it started on. Knights are strongest in the middle of the board, where they reach eight squares; in a corner they reach only two.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Nd4", "Pc3", "Pd3", "Pe3", "pc5", "pd5", "pe5"],
            dots: ["b3", "b5", "c2", "c6", "e2", "e6", "f3", "f5"],
            highlight: ["d4"],
          },
          alt: "A knight on d4, surrounded by pawns on c3, d3, e3, c5, d5 and e5, can still jump to b3, b5, c2, c6, e2, e6, f3 and f5.",
          caption:
            "Pieces around the knight don't stop it: from d4 it jumps to any of eight squares.",
        },
      ],
    },
    {
      heading: "The pawn",
      blocks: [
        {
          type: "p",
          text: "The pawn is the simplest piece with the most special rules:",
        },
        {
          type: "ul",
          items: [
            "It moves **straight forward one square**, never backwards or sideways.",
            "On its **first move only**, it may move forward two squares instead.",
            "It **captures diagonally**, one square forward to the left or right. It can't capture straight ahead, so a pawn blocked by a piece directly in front of it is stuck.",
            "When a pawn reaches the far end of the board it **promotes**: you swap it for a queen, rook, bishop or knight of your colour (almost always a queen). You can promote even if you still have your original queen.",
            "There's one more special capture, **en passant**, covered in [our guide to castling, en passant and stalemate](/guides/castling-en-passant-stalemate/).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Pe2", "Pc4", "pc5", "pd5"],
            dots: ["e3", "e4"],
            captures: ["d5"],
            highlight: ["e2", "c4"],
          },
          alt: "A white pawn on e2 can move to e3 or e4. A white pawn on c4 is blocked by a black pawn on c5 but can capture the black pawn on d5 diagonally.",
          caption:
            "The e2 pawn can move one or two squares. The c4 pawn is blocked straight ahead, but can capture on d5.",
        },
      ],
    },
    {
      heading: "What each piece is worth",
      blocks: [
        {
          type: "p",
          text: "To judge trades, players use a rough point scale. It's a guideline rather than a rule (a well-placed knight can be worth more than a buried rook), but it stops you giving away a rook for a bishop by accident.",
        },
        {
          type: "table",
          head: ["Piece", "Moves", "Usual value"],
          rows: [
            [
              "Pawn",
              "Forward 1 (2 on its first move), captures diagonally",
              "1",
            ],
            ["Knight", "L shape, jumps over pieces", "3"],
            ["Bishop", "Any distance diagonally", "3"],
            ["Rook", "Any distance in a straight line", "5"],
            ["Queen", "Any distance, straight or diagonal", "9"],
            [
              "King",
              "One square any direction",
              "Can't be traded: losing it loses the game",
            ],
          ],
        },
      ],
    },
    {
      heading: "Check, checkmate and how you win",
      blocks: [
        {
          type: "p",
          text: "When a piece attacks the enemy king, the king is **in check**, and the player must get out of check on their next move by moving the king, blocking the attack or capturing the attacker. If there's no way out, it's **checkmate** and the attacker wins. Kings are never actually captured.",
        },
        {
          type: "p",
          text: "Ready to try? On GameLake you tap a piece and its legal moves light up, which is a quick way to learn the moves for real. To see a fast checkmate in action, read [how to win chess in 4 moves](/guides/how-to-win-chess-in-4-moves/).",
        },
      ],
    },
  ],
  faq: [
    [
      "How many pieces are in chess?",
      "32 in total. Each player has 16: 8 pawns, 2 rooks, 2 knights, 2 bishops, 1 queen and 1 king.",
    ],
    [
      "Which chess piece is the most powerful?",
      "The queen, because she can move any distance in a straight line or diagonally. The king is the most important piece, since losing it loses the game.",
    ],
    [
      "Can a knight jump over pieces?",
      "Yes. The knight is the only piece that can jump over other pieces, of either colour.",
    ],
    [
      "Can a pawn move backwards?",
      "No. Pawns only move forward. They capture diagonally forward, and when they reach the last row they promote to another piece.",
    ],
    [
      "Can the king capture?",
      "Yes, the king can capture an enemy piece on any square next to it, as long as that piece isn't protected, because the king may never move into check.",
    ],
  ],
  related: [
    "how-to-set-up-a-chess-board",
    "castling-en-passant-stalemate",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
