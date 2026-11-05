import type { Article, LudoDiagram } from "../types";

const pond = (seat: number) => [-1, -1, -1, -1].map((p) => ({ seat, p }));

/** Four players at one table: everyone starts in their pond. */
export const LUDO_FOUR: LudoDiagram = {
  kind: "ludo",
  tokens: [...pond(0), ...pond(1), ...pond(2), ...pond(3)],
};

/** Safe squares: stars and start squares. */
export const LUDO_SAFE: LudoDiagram = {
  kind: "ludo",
  tokens: [{ seat: 0, p: 8 }, { seat: 2, p: 34 }, { seat: 1, p: 4 }, ...pond(3)],
  showSafe: true,
};

const article: Article = {
  slug: "play-ludo-online-with-friends",
  game: "ludo",
  title: "How to Play Ludo Online with Friends (2 to 4 Players)",
  seoTitle: "How to Play Ludo Online with Friends | GameLake",
  description:
    "Play the Ludo game online with 2 to 4 friends: send one link, start when you're ready and let Hops fill empty seats. Free, no app, no account.",
  published: "2026-11-01",
  updated: "2026-11-01",
  answer:
    "To play Ludo online with friends, open [Ludo](/games/ludo/) on GameLake, tap **Online**, choose **Play a friend**, pick **2, 3 or 4 players** and send everyone the same link. The game starts when every seat is taken, or press **Start now with Hops** and Hops the turtle fills the empty seats. It's free, runs in the browser on any phone or computer, and nobody needs to download an app or make an account.",
  sections: [
    {
      heading: "Set up a game with friends",
      blocks: [
        {
          type: "ol",
          items: [
            "Open [Ludo](/games/ludo/) and tap **Online** next to Easy, Medium, Hard and Friends.",
            "Choose **Play a friend**, then how many players: **2, 3 or 4**.",
            "Tap **Share** to send the link to a family group or chat, or **Copy link**. The preview reads something like \"Ripple318 invited you to play Ludo\".",
            "Each friend who taps the link takes the next free seat. The screen shows how many are at the table, for example \"2 of 4 at the table\".",
            "When every seat is filled the game starts by itself. If someone can't make it, the host can press **Start now with Hops** once at least one friend has joined, and Hops plays the empty seats.",
          ],
        },
        {
          type: "diagram",
          diagram: LUDO_FOUR,
          alt: "A Ludo board with four coloured ponds in the corners, each holding four tokens: pink bottom left, lime top left, yellow top right and blue bottom right.",
          caption: "Up to four players at one online table, one colour each.",
        },
        {
          type: "tip",
          text: "All in the same room? Choose **Friends** instead of Online and pass one phone around, for 2 to 4 players on one screen.",
        },
      ],
    },
    {
      heading: "How online Ludo works",
      blocks: [
        {
          type: "p",
          text: "The rules are the classic ones you already know from the board: you need a **6** to leave your pond, a 6 rolls again but **three 6s in a row** lose the turn, landing on a rival sends it home, stars and start squares are safe, and you need the **exact number** to reach home. Online, the die is rolled on GameLake's server, so nobody can fiddle the roll.",
        },
        {
          type: "table",
          head: ["", "Online Ludo"],
          rows: [
            ["Players", "2, 3 or 4 (Hops can fill empty seats)"],
            ["Time per turn", "20 seconds"],
            ["Run out of time", "3–4 players: Hops moves for you. 2 players: you lose the game"],
            ["Someone leaves", "In a 3- or 4-player game, Hops takes over their tokens"],
            ["Lost connection", "30 seconds to come back"],
            ["Who starts", "Changes every game"],
          ],
          caption: "Online tables keep the game moving, so nobody waits for a player who wandered off.",
        },
        {
          type: "diagram",
          diagram: LUDO_SAFE,
          alt: "The Ludo board with eight squares ringed in lime: the four coloured start squares and the four stars. A pink and a yellow token share one star.",
          caption: "Safe squares (ringed): four start squares and four stars. Nobody can be captured there.",
        },
      ],
    },
    {
      heading: "Quick match: play someone new",
      blocks: [
        {
          type: "p",
          text: "Want a game right now? **Quick match** pairs you with the next person looking for a Ludo game, for a two-player game. If nobody turns up within **20 seconds**, Hops takes the seat. Wins against real people go on the **Online** tab of the leaderboard under the game.",
        },
      ],
    },
    {
      heading: "Tips for beating friends",
      blocks: [
        {
          type: "ul",
          items: [
            "**Bring tokens out early.** More tokens on the track means more choices for every roll.",
            "**Don't stop one to six squares in front of a rival.** That's exactly where any roll can land on you.",
            "**Use the stars.** A token on a star or start square can't be sent home.",
            "**Capture the token that has gone furthest.** Sending it home costs your friend the most.",
            "**Mind the 20-second clock.** Decide quickly: at a bigger table Hops moves for you when time runs out, and in a two-player game a timeout loses.",
          ],
        },
        {
          type: "p",
          text: "The full rules are in [how to play Ludo](/guides/how-to-play-ludo/), and [Ludo strategy](/guides/ludo-strategy/) explains when to run, when to wait and when to chase.",
        },
      ],
    },
    {
      heading: "Free, no app, no account",
      blocks: [
        {
          type: "p",
          text: "GameLake's Ludo runs in the browser, so there's no app to install and nothing to pay. The first time you play, you get a guest name like Ripple318 automatically. There's no open chat, just six friendly emotes like \"👋 Hi!\" and \"🤝 Good game!\", which makes it a relaxed game for families and kids. You can create an account later if you want to keep your progress on another device.",
        },
      ],
    },
  ],
  faq: [
    [
      "Can I play Ludo online with friends for free?",
      "Yes. Open Ludo on GameLake, choose Online, then Play a friend, pick 2, 3 or 4 players and send the link. It's free with no app to download.",
    ],
    [
      "How many players can play online Ludo?",
      "Two to four. If fewer friends join than you chose, the host can press Start now with Hops and Hops plays the empty seats.",
    ],
    [
      "Do my friends need an account?",
      "No. Everyone gets a guest name automatically. An account is optional, for keeping your progress on another device.",
    ],
    [
      "What happens if someone leaves in the middle?",
      "In a three- or four-player game Hops takes over their tokens and the game goes on. In a two-player game, the player who stays wins.",
    ],
    [
      "Can we play Ludo on one phone instead?",
      "Yes. Choose Friends instead of Online and pass the phone around, for 2 to 4 players on one screen.",
    ],
  ],
  related: ["how-to-play-ludo", "ludo-strategy", "play-4-in-a-row-online-with-friends"],
};

export default article;
