import type { Article, Connect4Diagram } from "../types";

/** Green's first move: the middle column. */
export const C4_CENTRE: Connect4Diagram = {
  kind: "connect4",
  rows: [".......", ".......", ".......", ".......", ".......", "...G..."],
  arrows: [3],
};

/** Orange threatens three in a row along the bottom; green must block. */
export const C4_BLOCK: Connect4Diagram = {
  kind: "connect4",
  rows: [".......", ".......", ".......", ".......", "...G...", "G.GOOOo"],
  arrows: [6],
  highlight: ["5,6"],
};

/** Green has two winning squares at once: orange can only block one. */
export const C4_DOUBLE: Connect4Diagram = {
  kind: "connect4",
  rows: [".......", ".......", ".......", ".......", "...O...", "gGGGgOO"],
  arrows: [0, 4],
};

const article: Article = {
  slug: "play-4-in-a-row-online-with-friends",
  game: "connect4",
  title: "How to Play 4 in a Row Online with Friends",
  seoTitle: "How to Play 4 in a Row Online with a Friend | GameLake",
  description:
    "Play 4 in a Row online with a friend: send a link and the game starts on their phone or computer. Quick match, the 45-second clock, tips and FAQ.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "To play 4 in a Row online with a friend, open [4 in a Row](/games/4-in-a-row/) on GameLake, tap **Online**, choose **Play a friend** and send them the link. The game starts as soon as they open it, on any phone or computer. You take turns dropping discs, each with a **45-second** clock, and the first to line up four wins. It's free and neither of you needs an account.",
  sections: [
    {
      heading: "Invite a friend, step by step",
      blocks: [
        {
          type: "p",
          text: "4 in a Row is the classic disc-dropping game that many people know as Connect 4. GameLake lets you play it against Hops the turtle, against a friend on the same screen, or against a friend somewhere else at an online table:",
        },
        {
          type: "ol",
          items: [
            "Open [4 in a Row](/games/4-in-a-row/) and tap **Online** next to Easy, Medium, Hard and 2 players.",
            "Choose **Play a friend**. GameLake opens a private table and shows a link.",
            "Tap **Share** to send it through any chat app, or **Copy link**. Your friend's preview says something like \"Pebble204 invited you to play 4 in a Row\".",
            "Your friend taps the link and lands straight at your table in their browser.",
            "The game starts right away. You make the first move, and the first move swaps every game after that.",
          ],
        },
        {
          type: "tip",
          text: "Sitting next to each other? You don't need the internet part at all: choose **2 players** and pass the phone between turns.",
        },
      ],
    },
    {
      heading: "How online games work",
      blocks: [
        {
          type: "table",
          head: ["", "Online 4 in a Row"],
          rows: [
            ["Board", "7 columns × 6 rows, the standard grid"],
            ["Time per move", "45 seconds"],
            ["Run out of time", "The game goes to the other player"],
            ["Lost connection", "30 seconds to come back"],
            ["After the game", "Both press Rematch; the table keeps score"],
            ["Leaderboard", "Wins against people go on the Online tab"],
          ],
          caption: "The rules are exactly the same as against Hops; only the clock is new.",
        },
        {
          type: "p",
          text: "No friend free right now? Choose **Quick match** and GameLake pairs you with the next person looking for a game. If nobody shows up within **20 seconds**, Hops takes the seat so you can still play.",
        },
      ],
    },
    {
      heading: "Three things that win games against people",
      blocks: [
        {
          type: "p",
          text: "Friends make different mistakes from a computer, but the same three habits beat almost everyone.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: C4_CENTRE,
              alt: "An empty 4 in a Row board except for one green disc at the bottom of the middle column, with an arrow above the middle column.",
              caption: "1. Start in the middle. The centre column is part of more lines of four than any other.",
            },
            {
              diagram: C4_BLOCK,
              alt: "Orange has three discs in a row along the bottom, from the fourth column to the sixth, and the square at the end of that row in the seventh column is still empty. An arrow above the seventh column shows where green must drop.",
              caption: "2. Check for threats before every move. Orange needs one more: block it now.",
            },
            {
              diagram: C4_DOUBLE,
              alt: "Green has three discs in a row along the bottom with an empty square at each end, both marked as winning squares, and arrows above the first and fifth columns.",
              caption: "3. Make two threats at once. Green can win on either end; orange can only block one.",
            },
          ],
        },
        {
          type: "p",
          text: "Want more? [How to win at 4 in a Row](/guides/how-to-win-connect-4/) covers odd and even threats, and [the rules for beginners](/guides/how-to-play-four-in-a-row/) answers every question about diagonals, draws and who goes first.",
        },
      ],
    },
    {
      heading: "Free, no account and safe for kids",
      blocks: [
        {
          type: "p",
          text: "Online games are free and need no sign-up: GameLake gives every player a guest name the first time they play. There's no open chat, only six friendly emotes such as \"👋 Hi!\", \"👍 Nice move!\" and \"🤝 Good game!\", so it's a safe way for kids to play a grandparent or a classmate. You can create an account later to keep your progress on another device.",
        },
      ],
    },
  ],
  faq: [
    [
      "Can I play 4 in a Row online with a friend?",
      "Yes. Open 4 in a Row on GameLake, choose Online, then Play a friend, and send the link. The game starts when your friend opens it.",
    ],
    [
      "Is online 4 in a Row free?",
      "Yes. It's free in any browser on phones, tablets and computers, with no download and no account.",
    ],
    [
      "How long do I have for each move?",
      "45 seconds. The seconds left count down beside the player whose turn it is. If the clock runs out, the game goes to the other player.",
    ],
    [
      "Can I play a random person instead?",
      "Yes. Choose Quick match to play the next person who's looking. If nobody turns up within 20 seconds, Hops the turtle plays you instead.",
    ],
    [
      "Who goes first online?",
      "The player who sent the invite starts the first game, and the first move swaps every game after that, so rematches stay fair.",
    ],
  ],
  related: ["how-to-play-four-in-a-row", "how-to-win-connect-4", "play-sea-battle-online-with-friends"],
};

export default article;
