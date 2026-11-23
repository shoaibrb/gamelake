import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026).
const article: Article = {
  slug: "how-to-play-isolation",
  game: "isolation",
  title: "How to Play Isolation (Abluka): Rules and Strategy",
  seoTitle: "How to Play Isolation (Abluka): Rules | GameLake",
  description:
    "How the Isolation board game works: the 7 × 7 board, moving one square then blocking one, how a set is won, and the strategy that boxes your opponent in.",
  published: "2026-11-23",
  updated: "2026-11-23",
  answer:
    "In Isolation (Abluka) each turn has **two steps**: move your piece **one square in any of the eight directions**, then **block any empty square** for the rest of the game. The board shrinks every turn, and the player who **can't move** when their turn comes **loses**. There are no draws.",
  sections: [
    {
      heading: "The board and the pieces",
      blocks: [
        {
          type: "p",
          text: "Isolation is played on a board of 7 × 7 squares. Each player has one piece: yours starts in the middle of the bottom row, your opponent's in the middle of the top row. In Turkey the same game has been sold for decades as a wooden board game called Abluka, which means a blockade.",
        },
        {
          type: "ul",
          items: [
            "Every square starts open. Pieces may never share a square.",
            "Blocked squares stay blocked until the set ends: nobody can step onto them again.",
            "[Play Isolation](/games/isolation-game/) free, with no download.",
          ],
        },
      ],
    },
    {
      heading: "A turn: move, then block",
      blocks: [
        {
          type: "ul",
          items: [
            "**Move.** Step your piece one square across, up, down or diagonally onto an open square. On GameLake the squares you can reach show a turquoise ring.",
            "**Block.** Then pick any empty square anywhere on the board and block it. It doesn't have to be next to anyone.",
            "**Lose.** If it's your turn and every square around your piece is blocked, off the board or taken by the other piece, you're boxed in and lose the set.",
            "If a single turn shuts **both** pieces in, the player who made it wins: it's the other player who can't move next.",
          ],
        },
      ],
    },
    {
      heading: "Strategy",
      blocks: [
        {
          type: "ul",
          items: [
            "**Count ways out.** A piece in the open has eight neighbours, by an edge five, in a corner three. Stay where you have room, and push your opponent towards the edges.",
            "**Block next to them.** Your block is worth most beside the other piece, on the square it would need to escape. A block far away rarely matters until late.",
            "**Think one turn ahead.** Before you move, count how many ways out you'll keep and how many your opponent will have after your block. Good turns widen that gap.",
            "**Win the split.** Sooner or later the blocks cut the board into separate areas. Then each piece just walks out its own area, so make sure yours is the bigger one.",
            "**Ask Hops.** Tap his face for his best move and block (the game then counts as practice and stays off the leaderboards).",
          ],
        },
      ],
    },
    {
      heading: "Sets, levels and playing a friend",
      blocks: [
        {
          type: "p",
          text: "A match is one set, or the best of three or five; whoever moved second opens the next set. Hops plays at three levels: Easy moves and blocks loosely, Normal looks one turn ahead, and Hard searches several turns ahead. You can also play a friend on the same screen, or choose Online to send a link or find someone with Quick match.",
        },
      ],
    },
  ],
  related: ["how-to-play-gomoku"],
  faq: [
    ["Can a piece move more than one square?", "Not in this version. As in Abluka, each piece moves exactly one square a turn. Some computer versions let pieces slide like a queen; GameLake keeps the classic step."],
    ["Do you have to block a square next to your opponent?", "No. You may block any empty square on the board, but a block beside the other piece usually does the most."],
    ["Can Isolation end in a draw?", "No. A square is blocked every turn, so someone is always boxed in at the end."],
    ["Is Isolation free?", "Yes. It's free on phone and computer, with no account and no download."],
  ],
};

export default article;
