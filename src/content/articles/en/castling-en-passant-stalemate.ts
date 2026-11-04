import type { Article } from "../types";

const article: Article = {
  slug: "castling-en-passant-stalemate",
  game: "chess",
  title: "Castling, En Passant and Stalemate Explained",
  seoTitle: "How to Castle, En Passant and Stalemate in Chess | GameLake",
  description:
    "The three chess rules beginners argue about most: how and when you can castle, how en passant works, and why stalemate is a draw, not a win.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "**Castling** moves your king two squares towards a rook, and the rook jumps to the square the king crossed. **En passant** lets a pawn capture an enemy pawn that has just moved two squares to land beside it, as if it had moved only one. **Stalemate** is when the player to move is not in check but has no legal move: the game is a draw.",
  sections: [
    {
      heading: "What is castling?",
      blocks: [
        {
          type: "p",
          text: "Castling is the only move in chess where you move two pieces at once: your king and one of your rooks. It does two useful jobs in one turn, tucking the king away behind its pawns and bringing a rook towards the centre.",
        },
        {
          type: "h3",
          text: "How to castle",
        },
        {
          type: "ul",
          items: [
            "**Kingside (short) castling:** the king moves two squares towards the h-rook (e1 to g1 for White), and the rook jumps over to the square next to it (h1 to f1). Written **O-O**.",
            "**Queenside (long) castling:** the king moves two squares towards the a-rook (e1 to c1), and the rook jumps to d1. Written **O-O-O**.",
          ],
        },
        {
          type: "p",
          text: "Black castles the same way on the eighth row: the king goes to g8 or c8, the rook to f8 or d8. In tournament play, move the king first and then the rook, with one hand.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: {
                kind: "chess",
                position: ["Ra1", "Ke1", "Rh1"],
                ranks: [1],
              },
              alt: "White's first rank before castling: rook on a1, king on e1, rook on h1, with the squares between them empty.",
              caption:
                "Before: king on e1, rooks on a1 and h1, nothing in between.",
            },
            {
              diagram: {
                kind: "chess",
                position: ["Ra1", "Kg1", "Rf1"],
                ranks: [1],
                highlight: ["e1", "h1"],
              },
              alt: "White's first rank after kingside castling: king on g1, rook on f1, rook still on a1. The king's and rook's starting squares e1 and h1 are highlighted.",
              caption:
                "After kingside castling (O-O): king e1 to g1, rook h1 to f1. Starting squares highlighted.",
            },
            {
              diagram: {
                kind: "chess",
                position: ["Kc1", "Rd1", "Rh1"],
                ranks: [1],
                highlight: ["a1", "e1"],
              },
              alt: "White's first rank after queenside castling: king on c1, rook on d1, rook still on h1. The starting squares a1 and e1 are highlighted.",
              caption:
                "After queenside castling (O-O-O): king e1 to c1, rook a1 to d1.",
            },
          ],
        },
        {
          type: "h3",
          text: "When you can't castle",
        },
        {
          type: "p",
          text: "You may castle only if **all** of these are true:",
        },
        {
          type: "ol",
          items: [
            "Your king has **never moved** this game.",
            "The rook you're castling with has **never moved**.",
            "There are **no pieces between** the king and that rook.",
            "Your king is **not in check** right now.",
            "The king does **not pass through** a square attacked by an enemy piece.",
            "The king does **not end up in check**.",
          ],
        },
        {
          type: "p",
          text: "Some things people often think are banned but aren't: the **rook** may be under attack, and when castling queenside the rook may pass over an attacked square (b1 or b8), because only the king's path matters. You can also still castle later if you were in check earlier, as long as you got out of it without moving the king.",
        },
      ],
    },
    {
      heading: "What is en passant?",
      blocks: [
        {
          type: "p",
          text: 'En passant is French for "in passing". It exists because of the pawn\'s two-square first move. Without it, a pawn could sneak past an enemy pawn that would have been able to capture it if it had moved just one square.',
        },
        {
          type: "p",
          text: "Here's the rule. If an enemy pawn moves **two squares** from its starting square and lands **right beside** your pawn, your pawn may capture it **as if it had moved only one square**: you move diagonally onto the square it skipped, and the enemy pawn is removed.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["Pe5", "pd5"],
            files: "abcdefgh",
            ranks: [4, 5, 6, 7],
            arrows: [["d7", "d5"]],
            dots: ["d6"],
            captures: ["d5"],
          },
          alt: "Black's pawn has just moved from d7 to d5, landing next to White's pawn on e5. White can capture en passant by moving the e5 pawn to d6, removing the black pawn on d5.",
          caption:
            "Black has just played d7 to d5. White's e5 pawn may take it en passant by moving to d6 (dot); the d5 pawn (ringed) is removed.",
        },
        {
          type: "ul",
          items: [
            "Only **pawns** can capture en passant, and only **pawns** can be captured this way.",
            "Your pawn must be on its **fifth row** (row 5 for White, row 4 for Black) for it to be possible.",
            "You must do it **immediately**, on the very next move. If you play something else, the chance is gone.",
            "It's optional, unless it's your only legal move, in which case you have to play it like any other move.",
          ],
        },
      ],
    },
    {
      heading: "What is stalemate?",
      blocks: [
        {
          type: "p",
          text: "Stalemate happens when the player whose turn it is has **no legal moves** but their king is **not in check**. The game ends immediately in a **draw**. Neither side wins, no matter how much material one player has.",
        },
        {
          type: "p",
          text: "This catches out a lot of beginners who are winning easily: they take every enemy piece, then accidentally leave the lone king with nowhere to go. Here's the classic example:",
        },
        {
          type: "diagram",
          diagram: {
            kind: "chess",
            position: ["kh8", "Qg6", "Kf6"],
            files: "defgh",
            ranks: [5, 6, 7, 8],
            highlight: ["g6"],
          },
          alt: "Black king on h8, white queen on g6, white king on f6. Black to move. The black king is not in check, but g8, g7 and h7 are all attacked, so Black has no legal move: stalemate.",
          caption:
            "Black to move: the king on h8 isn't in check, but g8, g7 and h7 are all covered. No legal move, so it's stalemate and a draw. Qg7 instead of Qg6 would have been checkmate.",
        },
        {
          type: "table",
          head: ["", "King in check?", "Any legal move?", "Result"],
          rows: [
            ["Check", "Yes", "Yes", "Game goes on; you must get out of check"],
            ["Checkmate", "Yes", "No", "The attacking side wins"],
            ["Stalemate", "No", "No", "Draw"],
          ],
        },
        {
          type: "tip",
          text: "When you're far ahead, before every move ask: \"After this, does my opponent have a legal move?\" If the answer is no and their king isn't in check, find a different move.",
        },
      ],
    },
    {
      heading: "Other ways a chess game can be drawn",
      blocks: [
        {
          type: "p",
          text: "Stalemate is one of several draws. The others you'll meet:",
        },
        {
          type: "ul",
          items: [
            "**Threefold repetition:** the same position occurs three times with the same player to move.",
            "**The 50-move rule:** 50 moves by each player without any capture or pawn move.",
            "**Not enough material:** neither side can possibly checkmate, for example king against king, or king and bishop against king.",
            "**Agreement:** both players agree to a draw.",
          ],
        },
        {
          type: "p",
          text: "GameLake's chess plays every one of these rules, including castling, en passant and pawn promotion, so you can practise them against Hops or with a friend. New to the pieces themselves? Start with [how chess pieces move](/guides/how-chess-pieces-move/).",
        },
      ],
    },
  ],
  faq: [
    [
      "Can you castle out of check?",
      "No. You can't castle while your king is in check, and the king can't pass through or land on an attacked square. You may castle later if you got out of check without moving the king.",
    ],
    [
      "Can you castle if the rook is under attack?",
      "Yes. Only the king's starting square, the square it crosses and the square it lands on must be safe.",
    ],
    [
      "Is en passant mandatory?",
      "No, it's optional, and it's only available on the move immediately after the enemy pawn's two-square advance. It only becomes compulsory if it happens to be your only legal move.",
    ],
    [
      "Is stalemate a win or a draw?",
      "A draw. If the player to move has no legal moves and is not in check, the game ends in a draw, even if the other side has far more pieces.",
    ],
    [
      "What is the difference between checkmate and stalemate?",
      "In checkmate the king is in check and can't escape, so the attacker wins. In stalemate the king is not in check but the player has no legal move, so the game is a draw.",
    ],
  ],
  related: [
    "how-chess-pieces-move",
    "how-to-set-up-a-chess-board",
    "how-to-win-chess-in-4-moves",
  ],
};

export default article;
