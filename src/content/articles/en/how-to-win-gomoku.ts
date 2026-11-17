import type { Article } from "../types";

const article: Article = {
  slug: "how-to-win-gomoku",
  game: "gomoku",
  title: "How to Win Gomoku: Threes, Fours and Double Threats",
  seoTitle: "How to Win Gomoku: Strategy and Tips | GameLake",
  description: "Gomoku strategy that wins: start in the centre, answer every open three, turn open fours into wins, and set up a four-three double threat.",
  published: "2026-11-17",
  updated: "2026-11-17",
  answer:
    "To win Gomoku, **play near the centre**, **block every open three** of your opponent at once, and attack by making threats they have to answer. An **open four** (four in a row with both ends empty) can't be stopped, and a **double threat**, such as a four and an open three made by one stone, wins because your opponent can only block one of them.",
  sections: [
    {
      heading: "1. Start in the centre and stay close",
      blocks: [
        {
          type: "p",
          text: "A stone in the middle of the board can grow into a five in every direction; a stone near the edge has fewer lines. Play your first stones close to each other and to the centre, so each new stone helps **two or more lines** at once.",
        },
      ],
    },
    {
      heading: "2. Know the shapes: open three and open four",
      blocks: [
        {
          type: "p",
          text: "An **open three** is three of your stones in a row with **both ends empty**. One more stone turns it into an **open four**, which has two ways to finish and can't be blocked. So an open three is a threat your opponent must answer straight away.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "gomoku",
            rows: [".......", ".......", ".......", "..XXX..", ".......", ".......", "......."],
            play: ["3,1", "3,5"],
          },
          alt: "Three black stones in a row with both ends empty; the two end points are ringed in red.",
          caption: "An open three. White must play at one of the ringed ends now.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "gomoku",
            rows: [".......", ".......", ".......", ".XXXX..", ".......", ".......", "......."],
            play: ["3,0", "3,5"],
          },
          alt: "Four black stones in a row with both ends empty; both ends are ringed in red.",
          caption: "An open four: two ways to make five, and White can block only one. Black has won.",
        },
        {
          type: "tip",
          text: "A **closed four** (one end blocked) is still a threat: your opponent must block the other end. Use closed fours to force their stone where you want it.",
        },
      ],
    },
    {
      heading: "3. Defend first: answer every open three",
      blocks: [
        {
          type: "p",
          text: "Most beginner games are lost to an open three that wasn't blocked. Before you attack, look at every line of your opponent's stones. If they have an open three, block one end now; if they have four, block the fifth point. The only time you can ignore it is when you can make a five yourself, or a four they must answer first.",
        },
        {
          type: "ol",
          items: [
            "Can I make five? Do it.",
            "Can they make five next move? Block it.",
            "Can I make an open four? Do it: it wins.",
            "Do they have an open three? Block an end, ideally the one that also helps your own lines.",
            "Otherwise build: make your own three or a stone that helps two of your lines.",
          ],
        },
      ],
    },
    {
      heading: "4. Win with a double threat",
      blocks: [
        {
          type: "p",
          text: "The strongest attack makes **two threats with one stone**. The classic is the **four-three**: one stone makes a four (which must be blocked) and an open three at the same time. Your opponent blocks the four, and your three becomes an open four on the next move.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "gomoku",
            rows: ["...O...", "...X...", "...X...", "...X...", ".XX....", ".......", "......."],
            play: ["4,3"],
          },
          alt: "Black has three stones down a column (blocked at the top by a red stone) and two stones across a row; the point where the two lines meet is ringed in red.",
          caption: "Black plays the ringed point: a four down the column and an open three across the row at once.",
        },
        {
          type: "p",
          text: "Look for points where **two of your lines cross**. Building stones so that several such points appear is how strong players win: they keep making threats until a double threat is unavoidable.",
        },
      ],
    },
    {
      heading: "5. Practise against Hops",
      blocks: [
        {
          type: "p",
          text: "[Play Gomoku](/games/gomoku/) against Hops: **Easy** sometimes misses your threes, **Medium** blocks every threat it sees, and **Hard** searches several moves ahead for double threats. Stuck? Tap **Teach me** and Hops rings a good point and says why.",
        },
      ],
    },
  ],
  faq: [
    ["Is there a way to always win Gomoku?", "On a 15×15 board, freestyle Gomoku is a proven win for the first player with perfect play (shown by computer search by Victor Allis in the early 1990s). The winning lines are far too long to memorise, so in real games the better attacker wins."],
    ["What is the best first move in Gomoku?", "The centre point. It is part of the most possible lines of five."],
    ["What is a four-three in Gomoku?", "A move that makes a four and an open three at once. The four must be blocked, then the three becomes an unstoppable open four."],
    ["How do I stop an open three?", "Place a stone at one of its two open ends, preferably the end that also helps your own stones."],
  ],
  related: ["how-to-play-gomoku", "how-to-win-connect-4", "nine-mens-morris-strategy"],
};

export default article;
