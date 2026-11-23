import type { Article } from "../types";

// Source for the Japanese guide only (noEn): Ahrefs JP 21 Nov 2026 将棋の駒 2.9K KD 0; the English term is under 900.
const article: Article = {
  slug: "shogi-pieces",
  game: "shogi",
  noEn: true,
  title: "Shogi Pieces: Names, Moves and Promotion of All 8 Pieces",
  seoTitle: "Shogi Pieces: Names and Moves | GameLake",
  description:
    "All shogi pieces with their kanji, how each one moves, what it promotes to, how many each side has and roughly what it is worth.",
  published: "2026-11-21",
  updated: "2026-11-21",
  answer:
    "Shogi has **8 kinds of pieces**: king, rook, bishop, gold, silver, knight, lance and pawn, **20 pieces a side**. Six of them **promote** in the enemy camp: pawn, lance, knight and silver move like a gold, the rook becomes the dragon and the bishop the horse.",
  sections: [
    {
      heading: "The pieces and how many there are",
      blocks: [
        {
          type: "p",
          text: "Shogi has 8 kinds of pieces, 20 a side, 40 in all. The rook and bishop are the major pieces; the rest are minor pieces.",
        },
        {
          type: "ul",
          items: [
            "**King (玉/王)**: One square in any direction.",
            "**Rook (飛)**: Any distance straight: forward, back or sideways.",
            "**Bishop (角)**: Any distance diagonally.",
            "**Gold general (金)**: One square in any direction except diagonally back.",
            "**Silver general (銀)**: One square forward or diagonally, never straight sideways or straight back.",
            "**Knight (桂)**: Jumps two forward and one to the side, over anything; only forward.",
            "**Lance (香)**: Any distance straight forward.",
            "**Pawn (歩)**: One square straight forward, and it captures the same way.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "shogi",
            rows: [
              "l n s g k g s n l",
              ". r . . . . . b .",
              "p p p p p p p p p",
              ". . . . . . . . .",
              ". . . . . . . . .",
              ". . . . . . . . .",
              "P P P P P P P P P",
              ". B . . . . . R .",
              "L N S G K G S N L",
            ],
          },
          alt: "The starting position.",
          caption:
            "The setup: the king in the middle, gold, silver, knight and lance on both sides, the rook on the right and the bishop on the left.",
        },
      ],
    },
    {
      heading: "How each piece moves and what it promotes to",
      blocks: [
        { type: "p", text: "Green squares show where it can go." },
        {
          type: "diagram",
          diagram: {
            kind: "shogi",
            rows: [
              ". . . . .",
              ". . . . .",
              ". . K . .",
              ". . . . .",
              ". . . . .",
            ],
            move: [
              [1, 1],
              [1, 2],
              [1, 3],
              [2, 1],
              [2, 3],
              [3, 1],
              [3, 2],
              [3, 3],
            ],
            files: [],
          },
          alt: "King (玉/王): One square in any direction.",
          caption: "King (玉/王): One square in any direction.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "shogi",
            rows: [
              ". . . . .",
              ". . . . .",
              ". . R . .",
              ". . . . .",
              ". . . . .",
            ],
            move: [
              [0, 2],
              [1, 2],
              [2, 0],
              [2, 1],
              [2, 3],
              [2, 4],
              [3, 2],
              [4, 2],
            ],
            files: [],
          },
          alt: "Rook (飛): Any distance straight: forward, back or sideways.",
          caption:
            "Rook (飛): Any distance straight: forward, back or sideways.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "shogi",
            rows: [
              ". . . . .",
              ". . . . .",
              ". . B . .",
              ". . . . .",
              ". . . . .",
            ],
            move: [
              [0, 0],
              [0, 4],
              [1, 1],
              [1, 3],
              [3, 1],
              [3, 3],
              [4, 0],
              [4, 4],
            ],
            files: [],
          },
          alt: "Bishop (角): Any distance diagonally.",
          caption: "Bishop (角): Any distance diagonally.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "shogi",
            rows: [
              ". . . . .",
              ". . . . .",
              ". . G . .",
              ". . . . .",
              ". . . . .",
            ],
            move: [
              [1, 1],
              [1, 2],
              [1, 3],
              [2, 1],
              [2, 3],
              [3, 2],
            ],
            files: [],
          },
          alt: "Gold general (金): One square in any direction except diagonally back.",
          caption:
            "Gold general (金): One square in any direction except diagonally back.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "shogi",
            rows: [
              ". . . . .",
              ". . . . .",
              ". . S . .",
              ". . . . .",
              ". . . . .",
            ],
            move: [
              [1, 1],
              [1, 2],
              [1, 3],
              [3, 1],
              [3, 3],
            ],
            files: [],
          },
          alt: "Silver general (銀): One square forward or diagonally, never straight sideways or straight back.",
          caption:
            "Silver general (銀): One square forward or diagonally, never straight sideways or straight back.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "shogi",
            rows: [
              ". . . . .",
              ". . . . .",
              ". . N . .",
              ". . . . .",
              ". . . . .",
            ],
            move: [
              [0, 1],
              [0, 3],
            ],
            files: [],
          },
          alt: "Knight (桂): Jumps two forward and one to the side, over anything; only forward.",
          caption:
            "Knight (桂): Jumps two forward and one to the side, over anything; only forward.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "shogi",
            rows: [
              ". . . . .",
              ". . . . .",
              ". . L . .",
              ". . . . .",
              ". . . . .",
            ],
            move: [
              [0, 2],
              [1, 2],
            ],
            files: [],
          },
          alt: "Lance (香): Any distance straight forward.",
          caption: "Lance (香): Any distance straight forward.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "shogi",
            rows: [
              ". . . . .",
              ". . . . .",
              ". . P . .",
              ". . . . .",
              ". . . . .",
            ],
            move: [[1, 2]],
            files: [],
          },
          alt: "Pawn (歩): One square straight forward, and it captures the same way.",
          caption:
            "Pawn (歩): One square straight forward, and it captures the same way.",
        },
      ],
    },
    {
      heading: "Promoted pieces",
      blocks: [
        {
          type: "p",
          text: "Pawn, lance, knight and silver move like a gold once promoted.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "shogi",
            rows: [
              ". . . . .",
              ". . . . .",
              ". . +P . .",
              ". . . . .",
              ". . . . .",
            ],
            move: [
              [1, 1],
              [1, 2],
              [1, 3],
              [2, 1],
              [2, 3],
              [3, 2],
            ],
            files: [],
          },
          alt: "Tokin (promoted pawn): moves like a gold.",
          caption: "Tokin, promoted lance, knight and silver move like a gold.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "shogi",
            rows: [
              ". . . . .",
              ". . . . .",
              ". . +R . .",
              ". . . . .",
              ". . . . .",
            ],
            move: [
              [0, 2],
              [1, 1],
              [1, 2],
              [1, 3],
              [2, 0],
              [2, 1],
              [2, 3],
              [2, 4],
              [3, 1],
              [3, 2],
              [3, 3],
              [4, 2],
            ],
            files: [],
          },
          alt: "Dragon",
          caption: "Dragon: rook plus one diagonal step.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "shogi",
            rows: [
              ". . . . .",
              ". . . . .",
              ". . +B . .",
              ". . . . .",
              ". . . . .",
            ],
            move: [
              [0, 0],
              [0, 4],
              [1, 1],
              [1, 2],
              [1, 3],
              [2, 1],
              [2, 3],
              [3, 1],
              [3, 2],
              [3, 3],
              [4, 0],
              [4, 4],
            ],
            files: [],
          },
          alt: "Horse",
          caption: "Horse: bishop plus one straight step.",
        },
      ],
    },
    {
      heading: "Rough values",
      blocks: [
        {
          type: "ul",
          items: [
            "Pawn 1",
            "Lance, knight 3–4",
            "Silver 5",
            "Gold 6",
            "Bishop 8, horse 10",
            "Rook 10, dragon 12",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "How many pieces are there in shogi?",
      "40: each side has 20, and captured pieces can come back as the capturer's.",
    ],
  ],
  related: ["how-to-play-shogi"],
};

export default article;
