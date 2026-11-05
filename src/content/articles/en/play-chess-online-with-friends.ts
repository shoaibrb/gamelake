import type { Article, ChessDiagram } from "../types";
import { START_POSITION } from "./how-to-set-up-a-chess-board";

/** The starting position, with the white king and queen picked out. */
export const CHESS_START: ChessDiagram = { kind: "chess", position: START_POSITION, highlight: ["d1", "e1"] };

/** After 1. e4 e5 2. Nf3 Nc6 3. Bc4: develop pieces toward the centre. */
export const CHESS_OPENING: ChessDiagram = {
  kind: "chess",
  position: START_POSITION.map((p) =>
    p === "Pe2" ? "Pe4" : p === "pe7" ? "pe5" : p === "Ng1" ? "Nf3" : p === "nb8" ? "nc6" : p === "Bf1" ? "Bc4" : p,
  ),
  highlight: ["e4", "f3", "c4"],
  arrows: [["c4", "f7"]],
};

const article: Article = {
  slug: "play-chess-online-with-friends",
  game: "chess",
  title: "How to Play Chess Online with a Friend",
  seoTitle: "How to Play Chess Online with a Friend | GameLake",
  description:
    "Play chess online with a friend for free: send a link, play with a 10 + 5 clock and swap colours every game. No account, no download.",
  published: "2026-11-01",
  updated: "2026-11-05",
  answer:
    "To play chess online with a friend, open [Chess](/games/chess/) on GameLake, tap **Online**, choose **Play a friend** and send them the link. The game starts as soon as they open it. Each player has a **10-minute** clock that gains 5 seconds after every move, colours swap every game, and all the rules (castling, en passant, promotion) are checked for you. You can also offer a draw or resign. It's free and neither of you needs an account.",
  sections: [
    {
      heading: "Invite a friend, step by step",
      blocks: [
        {
          type: "ol",
          items: [
            "Open [Chess](/games/chess/) and tap **Online** next to Easy, Medium, Hard and 2 players.",
            "Choose **Play a friend**. GameLake opens a private table and shows a link.",
            "Tap **Share** to send it through any chat app, or **Copy link**. The preview says something like \"Comet562 invited you to play Chess\".",
            "Your friend taps the link and lands at your table in their browser, on a phone or a computer.",
            "The game starts right away. Hops tells you which colour you have this game; the board turns round so your pieces are always at the bottom.",
          ],
        },
        {
          type: "diagram",
          diagram: CHESS_START,
          alt: "A chessboard in the starting position, with the white queen on d1 and the white king on e1 highlighted.",
          caption: "The usual start: queen on her own colour (d1), king beside her. White moves first.",
        },
      ],
    },
    {
      heading: "How online chess works",
      blocks: [
        {
          type: "table",
          head: ["", "Online chess"],
          rows: [
            ["Clock", "10 minutes each, plus 5 seconds per move (10 + 5)"],
            ["Run out of time", "The game goes to the other player"],
            ["Colours", "Swap every game, so rematches stay fair"],
            ["Rules", "Full rules: castling, en passant, promotion, stalemate"],
            ["Draws", "Stalemate, three-fold repetition, the 50-move rule, not enough material"],
            ["Offer draw / Resign", "Your opponent accepts or declines a draw; resigning takes a second tap"],
            ["Lost connection", "30 seconds to come back"],
            ["After the game", "Both press Rematch; the table keeps score. Game review grades every move"],
          ],
          caption: "It's a whole-game clock with a bonus: 10 minutes each, plus 5 seconds after every move. The clocks start after both players' first moves.",
        },
        {
          type: "p",
          text: "No friend free right now? **Quick match** pairs you with the next person looking for a chess game. If nobody turns up within **20 seconds**, Hops the turtle takes the seat and answers draw offers himself. Wins against real people go on the **Online** tab of the leaderboard under the board.",
        },
        {
          type: "tip",
          text: "Sitting at the same table? Choose **2 players** instead: you share one board on one screen, and the clock is optional (tap the clock button on your player bar).",
        },
      ],
    },
    {
      heading: "A friendly opening to start with",
      blocks: [
        {
          type: "p",
          text: "If you and your friend are still learning, these first moves get your pieces out quickly and are hard to go wrong with: a pawn to the centre, a knight toward the centre, then a bishop that aims at the weak f7 square.",
        },
        {
          type: "diagram",
          diagram: CHESS_OPENING,
          alt: "A chessboard after 1. e4 e5 2. Nf3 Nc6 3. Bc4. The white pawn on e4, knight on f3 and bishop on c4 are highlighted, with an arrow from the bishop on c4 to the black pawn on f7.",
          caption: "After 1. e4 e5 2. Nf3 Nc6 3. Bc4: pawn, knight and bishop out, and the bishop eyes f7.",
        },
        {
          type: "p",
          text: "Watch out for the four-move trap on f7 in [Scholar's Mate](/guides/how-to-win-chess-in-4-moves/), and check [how chess pieces move](/guides/how-chess-pieces-move/) if anyone at the table needs a reminder.",
        },
      ],
    },
    {
      heading: "Free, no account and safe for kids",
      blocks: [
        {
          type: "p",
          text: "Online chess on GameLake is free and has no sign-up: every player gets a guest name automatically the first time they play. There's no open chat, only six friendly emotes such as \"👋 Hi!\", \"👍 Nice move!\" and \"🤝 Good game!\", so it's a safe way for a child to play a grandparent or a friend from school. You can create an account later to keep your progress on another device.",
        },
      ],
    },
  ],
  faq: [
    [
      "Can I play chess online with a friend for free?",
      "Yes. Open Chess on GameLake, choose Online, then Play a friend, and send the link. The game starts when your friend opens it.",
    ],
    [
      "Do we need an account?",
      "No. GameLake gives each player a guest name automatically. You can create an account later if you want to keep your progress on another device.",
    ],
    [
      "How much time do I get?",
      "10 minutes each, plus 5 seconds after every move (10 + 5). The clocks start after both players' first moves; if yours runs out, the game goes to the other player.",
    ],
    [
      "Who plays white?",
      "Colours swap every game. Hops tells you at the start whether you have white or black, and white always moves first.",
    ],
    [
      "Can I undo a move online?",
      "No. Undo is only available against Hops on Easy and Medium. Against a person, every move counts, but you can offer a draw or resign.",
    ],
  ],
  related: ["how-chess-pieces-move", "how-to-set-up-a-chess-board", "how-to-win-chess-in-4-moves"],
};

export default article;
