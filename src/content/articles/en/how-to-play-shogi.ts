import type { Article } from "../types";

// Ahrefs 21 Nov 2026: US how to play shogi 500 (published anyway: every game gets an English how-to-play guide, Shoaib 21 Nov);
// shogi 9.7K, shogi game 2.7K. Diagrams use the game's kaya-and-ink look.
const article: Article = {
  slug: "how-to-play-shogi",
  game: "shogi",
  title: "How to Play Shogi: Rules of Japanese Chess for Beginners",
  seoTitle: "How to Play Shogi: Rules for Beginners | GameLake",
  description:
    "Shogi rules for beginners: the board and setup, how every piece moves, captures and drops, promotion, illegal moves like nifu, and how to win.",
  published: "2026-11-21",
  updated: "2026-11-21",
  answer:
    "Shogi is Japanese chess for two players on a **9×9 board**. Each side has 20 pieces and **sente moves first**. On your turn you either **move a piece** or **drop** a piece you captured earlier onto an empty square. Pieces that reach the **far three rows may promote** and get stronger. You win by **checkmating the other king**.",
  sections: [
    {
      heading: "The board and the setup",
      blocks: [
        {
          type: "p",
          text: "Shogi is played inside the squares of a 9 by 9 board. Each player has 20 pieces: a king, a rook, a bishop, two gold generals, two silver generals, two knights, two lances and nine pawns. Both sets look the same; you tell them apart by the way they point: your pieces point up the board, your opponent's point down at you.",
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
          alt: "The starting position: gote's pieces at the top pointing down, sente's at the bottom pointing up.",
          caption: "The starting position. Sente (bottom) moves first.",
        },
        {
          type: "ul",
          items: [
            "The player who moves first is **sente** (▲), the second **gote** (△).",
            "Files are numbered 9 to 1 from sente's left to right, rows 一 to 九 from the top: 7六 is file 7, row 6.",
            "[Play shogi online](/games/shogi/) against Hops, a friend on the same device, or someone online.",
          ],
        },
      ],
    },
    {
      heading: "How each piece moves",
      blocks: [
        {
          type: "p",
          text: "Green squares show where the piece in the middle can go. Most pieces move forward more than backward, so a piece that rushes ahead can get stranded. Only the knight jumps; every other piece is blocked by anything in its way.",
        },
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
      heading: "Capturing and dropping",
      blocks: [
        {
          type: "p",
          text: "You capture by moving onto a square held by an enemy piece. Unlike chess, the captured piece **joins your side**: it goes to your stand (komadai) as a piece in hand, back to its unpromoted form.",
        },
        {
          type: "p",
          text: "On any turn, instead of moving, you may **drop** one piece from your hand onto any empty square, pointing forward. A drop can give check and can even land in the promotion zone, but a dropped piece is always unpromoted.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "shogi",
            rows: [". . .", ". . .", ". . ."],
            move: [
              [0, 0],
              [0, 1],
              [0, 2],
              [1, 0],
              [1, 1],
              [1, 2],
              [2, 0],
              [2, 1],
              [2, 2],
            ],
            hand: ["S", "N", "P"],
          },
          alt: "Pieces in hand on a stand: a silver, a knight and a pawn, which can be dropped on any empty square.",
          caption:
            "Pieces in hand can be dropped on any empty square (with the limits below).",
        },
      ],
    },
    {
      heading: "Promotion",
      blocks: [
        {
          type: "p",
          text: "The far three rows are the **promotion zone**. When a piece moves into it, moves inside it, or moves out of it, you may turn it over to promote. On GameLake the board asks you.",
        },
        {
          type: "ul",
          items: [
            "**Pawn, lance, knight and silver** promote to move like a **gold** (と, 杏, 圭, 全).",
            "**Rook** becomes the **dragon** (龍): rook moves plus one square diagonally.",
            "**Bishop** becomes the **horse** (馬): bishop moves plus one square straight.",
            "**Gold and king** never promote.",
            "A pawn or lance on the last row, or a knight on the last two, would have no move left, so it **must** promote.",
          ],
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
          alt: "The dragon (promoted rook): any distance straight plus one square diagonally.",
          caption: "The dragon: the strongest piece on the board.",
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
          alt: "The horse (promoted bishop): any distance diagonally plus one square straight.",
          caption: "The horse: a bishop that can also step straight.",
        },
      ],
    },
    {
      heading: "Moves that are not allowed",
      blocks: [
        {
          type: "ul",
          items: [
            "**Nifu (二歩):** two of your own unpromoted pawns on the same file. You can't drop a pawn on a file where you already have one.",
            "**Uchifuzume (打ち歩詰め):** checkmating by dropping a pawn. A pawn drop may give check, just not mate. (Mating by moving a pawn is fine.)",
            "**Dead drops:** dropping a pawn or lance on the last row, or a knight on the last two rows.",
            "**Leaving your king in check**, or moving into check.",
          ],
        },
      ],
    },
    {
      heading: "How the game ends",
      blocks: [
        {
          type: "p",
          text: "Attacking the king is **check** (ōte). If the king can't escape, block or capture, it is **checkmate** (tsumi) and that side loses. There is no stalemate in shogi: drops mean a side always has something to do, and a player with no legal move has lost.",
        },
        {
          type: "ul",
          items: [
            "Players may **resign** (tōryō) at any time, as professionals usually do once the mate is clear.",
            "If the same position (with the same pieces in hand and the same player to move) comes up **four times**, it is **sennichite**, a draw, unless one player gave check with every move, in which case that player loses.",
            "Very long games where both kings are safe in the enemy camp are decided by counting pieces (rook and bishop 5 points, others 1).",
          ],
        },
      ],
    },
    {
      heading: "Your first games",
      blocks: [
        {
          type: "ol",
          items: [
            "Open your bishop with the pawn in front of it (▲7六歩) or advance your rook's pawn (▲2六歩).",
            "Build a **castle** before attacking: walk your king a few squares to one side and put golds and silvers around it.",
            "Don't push pawns too early: every pawn you trade becomes a drop for your opponent.",
            "Count pieces in hand as part of your army: a gold in hand can be dropped next to the enemy king at the right moment.",
            "Use Hint on GameLake while you learn: Hops shows a good move and explains why.",
          ],
        },
      ],
    },
  ],
  faq: [
    [
      "Is shogi harder than chess?",
      "It has more possible moves because captured pieces come back, so games rarely simplify into quiet endings. The rules themselves are easy to learn in an evening.",
    ],
    [
      "Why do the pieces have no colours?",
      "Because captured pieces change sides. Direction shows ownership: your pieces point toward the opponent.",
    ],
    [
      "Who moves first in shogi?",
      "Sente, also called black, moves first. Against Hops on GameLake you play sente.",
    ],
    [
      "What is the strongest piece?",
      "The promoted rook, the dragon (龍), followed by the horse (promoted bishop).",
    ],
    [
      "Can a pawn capture diagonally?",
      "No. A shogi pawn moves and captures one square straight forward.",
    ],
  ],
  related: ["how-to-play-gomoku", "how-to-win-gomoku"],
};

export default article;
