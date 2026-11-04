import type { Article } from "../types";

const article: Article = {
  slug: "dominoes-strategy",
  game: "dominoes",
  title: "Dominoes Strategy: How to Win More Rounds",
  seoTitle: "Dominoes Strategy: How to Win More Rounds | GameLake",
  description:
    "Dominoes strategy that wins: dump heavy tiles, keep a spread of numbers, count the sevens and read every draw and pass. Tested in thousands of games.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "To win more at dominoes, play **heavy tiles and doubles early**, keep a **spread of different numbers** in your hand, and steer the open ends toward numbers **you hold and your opponent doesn't**. The biggest edge is memory: when an opponent draws or passes, they've just shown you two numbers they lack. In our simulations of GameLake's Draw game, remembering that alone lifted a strong player's match wins against Hard Hops from 37% to 59%.",
  sections: [
    {
      heading: "How rounds are really won",
      blocks: [
        {
          type: "p",
          text: "A round of Draw or Block dominoes ends in one of two ways. Someone **goes out** by playing their last tile and scores the pips left in the other hand, or the game **blocks** because nobody can play, and the lighter hand wins. So every decision balances two goals: get rid of your tiles without getting stuck, and don't be caught holding a lot of pips if things go wrong.",
        },
        {
          type: "p",
          text: "If you're new to the game, start with [how to play dominoes](/guides/how-to-play-dominoes/). This guide assumes you know the basics and want to win more often.",
        },
      ],
    },
    {
      heading: "What the numbers say",
      blocks: [
        {
          type: "p",
          text: "We rebuilt GameLake's dominoes rules in a simulator and played 1,500 matches to 100 points with each of five simple strategies against **Hard** Hops, who weighs every tile and remembers what you couldn't play on.",
        },
        {
          type: "table",
          head: ["Your strategy (Draw rules)", "Matches won vs Hard Hops"],
          rows: [
            ["Always play your lightest tile", "About 10%"],
            ["Always play your heaviest tile", "About 25%"],
            ["Keep the most different numbers in hand", "About 32%"],
            ["Weigh everything, but ignore draws and passes", "About 37%"],
            [
              "**Weigh everything and remember draws and passes**",
              "**About 59%**",
            ],
          ],
          caption:
            '"Weigh everything" is the same balance of factors GameLake\'s Teach me button uses: weight, doubles, replies for next turn, variety and the open ends.',
        },
        {
          type: "p",
          text: "Two lessons stand out. Holding on to heavy tiles is the fastest way to lose, and the jump from 37% to 59% comes purely from paying attention to what the other player can't do. The five habits below are what that winning strategy does.",
        },
      ],
    },
    {
      heading: "1. Count the sevens",
      blocks: [
        {
          type: "p",
          text: "In a double-six set every number appears on exactly **seven tiles**: one with each other number, plus its double. Count the tiles of a number that you can see, on the table and in your own hand. When all seven are accounted for, your opponent can't have any, and an open end showing that number is one they can never play on.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "dominoes",
            line: [
              [2, 3],
              [3, 3],
              [3, 1],
              [1, 5],
            ],
            ends: true,
            hand: [
              [3, 5],
              [3, 0],
              [3, 4],
              [3, 6],
            ],
            fits: [0],
            handLabel: "Your hand",
          },
          alt: "A line of dominoes: 2-3, the 3-3 double, 3-1 and 1-5, with open ends 2 and 5. Below, a hand of 3-5, 3-0, 3-4 and 3-6; the 3-5 is ringed in lime.",
          caption:
            "Three 3s are on the table and the other four are in your hand, so Hops has none. Play the 3-5 on the 5 and that end becomes a 3 he can never answer.",
        },
        {
          type: "p",
          text: "Even a partial count helps. If five 4s are already showing and you hold one, there's only a single 4 left anywhere, so a 4 on the end is very likely to stop your opponent.",
        },
      ],
    },
    {
      heading: "2. Read every draw and pass",
      blocks: [
        {
          type: "p",
          text: "When your opponent draws from the boneyard or passes, they had **no tile matching either open end**. Note both numbers. Until they play one of them, it's a good bet they still don't hold it, so try to leave those numbers on the ends and make them draw again.",
        },
        {
          type: "tip",
          text: "This works in both directions. Hard Hops remembers the numbers **you** couldn't play on, and so will a sharp human opponent. If you have to draw, expect those numbers to keep turning up on the ends.",
        },
        {
          type: "p",
          text: "Late in a round it matters even more. When your opponent is down to one or two tiles, an end they can't match can be the difference between them going out and you going out.",
        },
      ],
    },
    {
      heading: "3. Dump weight early, doubles too",
      blocks: [
        {
          type: "p",
          text: "Every pip left in your hand is a point for your opponent if they go out, and a heavy hand loses most blocked rounds. Playing the lightest tile first was the worst strategy we tested, and playing the heaviest more than doubled its results.",
        },
        {
          type: "p",
          text: "Doubles need extra care. A 5-3 can go on a 5 or a 3, but a 5-5 only fits a 5, so doubles are the tiles most likely to get stranded. When a double fits, it's usually a good time to play it, and a heavy double like the 6-6 or 5-5 doubly so.",
        },
        {
          type: "p",
          text: "Just don't do it blindly. Pure heaviest-first still lost three matches in four against Hard Hops. If the heavy tile leaves you with nothing to play next turn, a lighter one that keeps you flexible is often better.",
        },
      ],
    },
    {
      heading: "4. Keep a spread of numbers",
      blocks: [
        {
          type: "p",
          text: "The more different numbers you hold, the more likely you are to match whatever your opponent leaves. Before you play, look at what each choice **leaves in your hand**, not just what it puts on the table. A hand of 6-4, 6-2 and 6-1 is fragile: one 6 on the board and you're happy, but no 6 and you're drawing. A hand of 6-4, 3-2 and 5-1 can answer six different numbers.",
        },
        {
          type: "p",
          text: "Also ask: can I play again next turn? A move that leaves you no tile matching either new end, unless it's your last tile, invites a draw or a pass.",
        },
      ],
    },
    {
      heading: "5. Make the ends your numbers",
      blocks: [
        {
          type: "p",
          text: "If you hold three or more tiles with the same number, play toward it so it shows on an end. You'll keep being able to answer it, and the more of a number you hold, the fewer your opponent can have. Combine it with the count from habit 1: an end that's your strong number and their missing number is the best end there is.",
        },
      ],
    },
    {
      heading: "Draw game or Block game: adjust your plan",
      blocks: [
        {
          type: "p",
          text: "The habits are the same in both, but the balance shifts. In our simulations about 15% of Draw-game rounds ended blocked, against roughly 63% of Block-game rounds, where there's no boneyard to rescue a stuck player.",
        },
        {
          type: "ul",
          items: [
            "**Draw game**: going out first decides most rounds. Flexibility and reading draws matter most, because a player who has to draw picks up extra tiles and pips.",
            "**Block game**: most rounds end blocked, so **the lighter hand wins**. Dumping heavy tiles matters enormously: playing lightest-first won only about 9% of Block matches against Hard Hops, against about 56% for heaviest-first.",
          ],
        },
      ],
    },
    {
      heading: "Learn the weighing with Teach me",
      blocks: [
        {
          type: "p",
          text: "In [GameLake's dominoes](/games/dominoes/), press **Teach me** on your turn and Hops highlights a good tile and says why in plain words: it gets rid of a heavy tile, it plays a double while it still fits, it keeps a number you hold lots of on the end, or it leaves him a number he has shown he doesn't have. If no tile fits, it tells you to draw or pass. Try to guess his pick before you press it, and you'll be playing the 59% strategy yourself in no time.",
        },
        {
          type: "p",
          text: "Practise on **Easy** first: that Hops plays his lightest tile, which our table shows is the losing habit, and the match only runs to 50 points. **Medium** grabs heavy tiles with a bit of randomness, and **Hard** plays the full weighing. Switch between Draw and Block rules with the rules button.",
        },
      ],
    },
  ],
  faq: [
    [
      "What is the best strategy in dominoes?",
      "Play heavy tiles and doubles early, keep a spread of numbers in your hand, make your strong number an open end and remember which numbers your opponent couldn't play on.",
    ],
    [
      "Should you play doubles first in dominoes?",
      "Usually, when they fit. A double only matches one number, so it's the tile most likely to get stuck in your hand. Heavy doubles like 6-6 and 5-5 are the most urgent.",
    ],
    [
      "Is dominoes luck or skill?",
      "Both. The deal is luck, but over a match skill wins out. In our simulations, a careful strategy beat the same Hard bot about six times as often as playing your lightest tile.",
    ],
    [
      "How do you know what tiles your opponent has?",
      "Count the seven tiles of each number you can see, and watch for draws and passes. A player who draws or passes had no tile matching either open end.",
    ],
    [
      "Can you draw from the boneyard if you can play?",
      "Not in the standard Draw game, and not on GameLake. You draw only when no tile in your hand fits either end.",
    ],
    [
      "How do you win at Block dominoes?",
      "Keep your hand light. Most Block rounds end with nobody able to play, and then the lighter hand wins, so get rid of heavy tiles and doubles early.",
    ],
  ],
  related: [
    "how-to-play-dominoes",
    "how-to-keep-score-in-dominoes",
    "how-to-play-mexican-train-dominoes",
  ],
};

export default article;
