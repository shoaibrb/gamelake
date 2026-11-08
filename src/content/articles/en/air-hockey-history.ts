import type { Article } from "../types";

const article: Article = {
  slug: "air-hockey-history",
  game: "airhockey",
  title: "Who Invented Air Hockey? A Short History",
  seoTitle: "Who Invented Air Hockey? History of the Game | GameLake",
  description:
    "Air hockey was invented by Brunswick Billiards employees between 1969 and 1972. How an air table became an arcade classic with world titles.",
  published: "2026-11-01",
  updated: "2026-11-08",
  answer:
    "Air hockey was invented by a group of **Brunswick Billiards employees between 1969 and 1972**. Engineers Phil Crossman, Bob Kenrick and Brad Baldwin started work on a game played on a low-friction air table in 1969, and Bob Lemieux later turned it into the hockey-style game we know. Brunswick sold it to the public, it was an immediate success, and organised tournaments followed within a few years.",
  sections: [
    {
      heading: "Before the game: tables that float things on air",
      blocks: [
        {
          type: "p",
          text: "The idea behind air hockey is older than the game. Air tables, flat surfaces with air blown up through many small holes so objects glide on a cushion of air, were used for years before anyone played hockey on one. In the 1960s physicists built air tracks and air tables to show motion with almost no friction in teaching labs, and the Ealing Corporation developed tabletops of this kind by the late 1960s.",
        },
        {
          type: "p",
          text: "That frictionless glide is what makes air hockey feel the way it does: once hit, the puck keeps moving at nearly the same speed, bouncing off the rails until somebody stops it.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "airhockey",
            puck: [120, 700],
            shot: { aim: [478, 440], speed: 1600 },
            maxWidth: 300,
          },
          alt: "An empty air hockey table in GameLake's dark neon arena. A dotted lime line runs from the pearl near the bottom left up to the right rail, across to the top-left corner, off the left and top rails, then all the way back down the table.",
          caption:
            "One firm hit, traced with GameLake's physics: on a cushion of air the puck keeps its speed from rail to rail.",
        },
      ],
    },
    {
      heading: "Brunswick's engineers, 1969 to 1972",
      blocks: [
        {
          type: "p",
          text: "In 1969, three engineers at Brunswick (the billiards and bowling company), **Phil Crossman, Bob Kenrick and Brad Baldwin**, began working on a game that used a low-friction surface. The project stalled for a while until **Bob Lemieux** picked it up again and steered it towards an abstract version of ice hockey: two players, two goals, a puck and a mallet each.",
        },
        {
          type: "p",
          text: "The original patents name Crossman, Kendrick (spelled that way in the patents) and Lemieux, are assigned to Brunswick, and also refer to Ealing's earlier work on air tables. By 1972 the game was finished. Brunswick decided it could appeal to a much wider market, and air hockey was marketed and sold to the general public.",
        },
        {
          type: "p",
          text: "It was an immediate financial success. Today you'll find full-size tables in arcades and game rooms, and smaller ones are made for homes, down to tabletop minis between one and a half and two and a half feet long.",
        },
      ],
    },
    {
      heading: "From a game-room hit to world championships",
      blocks: [
        {
          type: "p",
          text: 'Serious players followed quickly. As early as 1973, players in Houston had formed a local air hockey association, and in **1975** J. Phillip "Phil" Arnold founded the **United States Air-Table Hockey Association (USAA)** as an official sanctioning body. The USAA\'s rules are the standard for tournament play, including games to 7 points and a seven-second limit for keeping the puck on your side.',
        },
        {
          type: "table",
          head: ["Year", "What happened"],
          rows: [
            [
              "1969",
              "Brunswick engineers start work on a game played on a low-friction air table.",
            ],
            [
              "1972",
              "The game is finished; Brunswick goes on to sell it to the public.",
            ],
            ["1973", "Players in Houston form an air hockey association."],
            ["1975", "The US Air-Table Hockey Association (USAA) is founded."],
            ["1978", "The USAA World Singles Championship begins."],
            ["1995", "A World Doubles Championship is added."],
            [
              "2015",
              "The Air Hockey Players Association (AHPA) is announced and crowns its first world champion.",
            ],
          ],
          caption: "Key dates in air hockey's history.",
        },
        {
          type: "p",
          text: "The USAA has held at least one national or world championship every year since it began. Official tournament tables are 8 feet long; the smaller tables in many game rooms and homes are fine for fun but aren't used in sanctioned play.",
        },
      ],
    },
    {
      heading: "The pieces: pucks and mallets",
      blocks: [
        {
          type: "p",
          text: "Tournament pucks are made of Lexan, a tough polycarbonate plastic, and the standard approved colours are yellow, red and green. Mallets go by several names (strikers, paddles, goalies), and come in two main shapes: **high-tops**, with a tall handle you grip like a knob, which is the most common type, and lower **flat-tops**.",
        },
        {
          type: "p",
          text: "The equipment is simple, but the physics isn't. A mallet passes its speed to the puck, every rail bounce mirrors the puck's angle, and a skilled player uses both to build bank shots that come at the goal from the side.",
        },
      ],
    },
    {
      heading: "Air hockey on screens",
      blocks: [
        {
          type: "p",
          text: "Because the rules are so simple, air hockey moved to screens easily. Touchscreens suit it especially well: your finger becomes the mallet, and two people can share one phone or tablet, each defending one end.",
        },
        {
          type: "p",
          text: "[GameLake's Air Hockey](/games/air-hockey/) keeps the classic rules (first to 7, your own half, a serve to whoever was scored on) on a glowing neon table, with glossy mallets and a pearl-white puck. It adds things a real table can't: a sideways swipe puts spin on the puck so it curves, the hardest hits become glowing power shots, and Party mode drops power-ups on the table. You can play Hops the turtle on three levels, a friend on the same device or someone online in real time, or turn on **Teach me** to have Hops show you where to stand and which shot to take.",
        },
      ],
    },
  ],
  faq: [
    [
      "Who invented air hockey?",
      "A group of Brunswick Billiards employees between 1969 and 1972. Phil Crossman, Bob Kenrick and Brad Baldwin started the project, and Bob Lemieux turned it into the hockey-style game.",
    ],
    [
      "When was air hockey invented?",
      "Work began at Brunswick in 1969, and the game was finished by 1972, after which Brunswick sold it to the public.",
    ],
    [
      "Is there an air hockey world championship?",
      "Yes. The US Air-Table Hockey Association has run a World Singles Championship since 1978 and a World Doubles Championship since 1995, and the Air Hockey Players Association crowned its first world champion in 2015.",
    ],
    [
      "How big is an official air hockey table?",
      "Sanctioned tournaments use 8-foot tables. Smaller tables, down to tabletop minis, are made for homes and casual play.",
    ],
    [
      "What is an air hockey puck made of?",
      "Tournament pucks are made of Lexan, a strong polycarbonate plastic. Approved pucks come in yellow, red and green.",
    ],
  ],
  related: [
    "how-to-play-air-hockey",
    "air-hockey-tips",
    "brick-breaker-history",
    "snake-game-history",
  ],
};

export default article;
