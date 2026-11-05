import type { Article } from "../types";

const article: Article = {
  slug: "how-to-play-mexican-train-dominoes",
  game: "dominoes",
  title: "How to Play Mexican Train Dominoes",
  seoTitle: "How to Play Mexican Train Dominoes: Rules | GameLake",
  description:
    "Mexican Train rules: the 91-tile double-12 set, how many dominoes each player starts with, trains and markers, doubles, and scoring over 13 rounds.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "Mexican Train is played with a **double-12 set of 91 dominoes**. With 2 to 4 players everyone starts with **15 tiles**, with 5 or 6 players **12**, and with 7 or 8 players **10 or 11**, depending on the rule sheet. The round's double sits in the middle, each player builds their own train out from it, and anyone can add to the shared **Mexican Train**. Going out scores 0, and after 13 rounds the **lowest total** wins.",
  sections: [
    {
      heading: "What you need",
      blocks: [
        {
          type: "p",
          text: "A **double-12 set**: 91 tiles with every pair of numbers from 0 to 12, including the 13 doubles from 0-0 to 12-12. Each number appears on 13 tiles, and the whole set holds 1,092 pips. Many boxed sets also include a **station** (a hub with a slot in the middle for the starting double) and little train markers, but coins work just as well: one per player, plus one for the Mexican Train.",
        },
        {
          type: "tip",
          text: "**About GameLake**: our [dominoes game](/games/dominoes/) is classic two-player Draw or Block dominoes with a double-six set, played against Hops the turtle, not Mexican Train. The matching and counting skills are the same, so it's a quick way to practise between family game nights.",
        },
      ],
    },
    {
      heading: "How many dominoes each player starts with",
      blocks: [
        {
          type: "p",
          text: "Turn all 91 tiles face down and shuffle them. Each player draws their hand and stands the tiles on edge; the rest form the boneyard.",
        },
        {
          type: "table",
          head: ["Players", "Tiles each", "Left in the boneyard"],
          rows: [
            ["2", "15", "61"],
            ["3", "15", "46"],
            ["4", "15", "31"],
            ["5", "12", "31"],
            ["6", "12", "19"],
            ["7", "10 or 11", "21 or 14"],
            ["8", "10 or 11", "11 or 3"],
          ],
          caption:
            "Rule sheets agree on 15 tiles for up to four players and 12 for five or six. For seven or eight, some deal 10 and some 11, so check your set's rules or agree before you start.",
        },
      ],
    },
    {
      heading: "Setting up a round",
      blocks: [
        {
          type: "p",
          text: "A full game is **13 rounds**, and each round starts from a different double, called the **engine**. Round 1 uses the 12-12, round 2 the 11-11, and so on down to the double blank in round 13.",
        },
        {
          type: "ol",
          items: [
            "Whoever holds the round's double places it in the centre (in the station, if you have one). If nobody has it, players take turns drawing from the boneyard until it turns up. Some groups simply take that double out and set it in the middle before dealing.",
            "That player starts, and play moves clockwise.",
          ],
        },
      ],
    },
    {
      heading: "Your train, their trains and the Mexican Train",
      blocks: [
        {
          type: "p",
          text: "Each player builds a **personal train**: a line of tiles leading out from the engine toward their seat. The first tile must match the engine number, and each tile after that must match the open end of the train, just like a normal line of dominoes. There's also one shared **Mexican Train** that anyone may start and add to.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "trains",
            engine: 12,
            trains: [
              {
                label: "Your train",
                tiles: [
                  [12, 5],
                  [5, 9],
                ],
                highlight: true,
              },
              {
                label: "Hops' train (marked)",
                tiles: [
                  [12, 3],
                  [3, 8],
                ],
                marker: true,
              },
              { label: "Mexican Train", tiles: [[12, 7]] },
            ],
          },
          alt: "The 12-12 engine in the station with three trains leading out. Your train: 12-5 then 5-9, with the 9 end ringed. Hops' train: 12-3 then 3-8, with an orange marker at its end. The Mexican Train: a single 12-7 tile.",
          caption:
            "Round 1 in progress, drawn with numbers for the pips. You can play on your 9, the Mexican Train's 7, or Hops' 8, because his marker shows he couldn't play last time.",
        },
        {
          type: "p",
          text: "Your own train is private: only you may play on it, until you put your marker on it.",
        },
      ],
    },
    {
      heading: "Taking a turn",
      blocks: [
        {
          type: "ol",
          items: [
            "Play **one tile** on your own train, on the Mexican Train, or on any other player's train that has a marker on it.",
            "If you can't play, **draw one tile** from the boneyard. If it fits somewhere you're allowed to play, play it.",
            "If you still can't play, pass and **put your marker** at the end of your own train. It's now open to everyone.",
            "Your marker comes off as soon as you play on your own train again.",
          ],
        },
        {
          type: "p",
          text: "You must play if you can, and you can't draw while you hold a tile that fits. When the boneyard is empty, a player who can't play simply passes and puts their marker out.",
        },
        {
          type: "p",
          text: "**First turn**: many groups let each player lay as many tiles as they can on their own train on their first turn, which makes the opening fast. Others play one tile at a time from the start. Both are common, so agree before you deal.",
        },
      ],
    },
    {
      heading: "Doubles must be covered",
      blocks: [
        {
          type: "p",
          text: "Doubles are placed crosswise, and they come with a rule of their own. When you play a double, you must play **one more tile**, either on the double or anywhere else you're allowed to play. If you can't, draw; if you still can't, put your marker out.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "trains",
            engine: 12,
            trains: [
              {
                label: "Your train",
                tiles: [
                  [12, 5],
                  [5, 5],
                ],
                highlight: true,
              },
              { label: "Mexican Train", tiles: [[12, 7]] },
            ],
          },
          alt: "The 12-12 engine with two trains. Your train ends in the 5-5 double, ringed in lime. The Mexican Train holds one 12-7 tile.",
          caption:
            "An open double, here the 5-5, must be covered with a 5 before anyone plays anywhere else, even on your private train.",
        },
        {
          type: "p",
          text: "A double left uncovered is \"open\", and every player in turn must cover it before playing anywhere else, even if it's on someone's private train. A player who can't cover it draws, and if that doesn't help, puts their marker out, and the duty moves on to the next player. Some rule sheets relax this, for example when the double is a player's last tile, so check yours.",
        },
      ],
    },
    {
      heading: "Ending a round and scoring",
      blocks: [
        {
          type: "p",
          text: "A round ends when someone plays their last tile, or when nobody can play and the boneyard is empty. Then everyone adds up the pips on the tiles still in their hand. Those are **penalty points**: the player who went out scores 0, and everyone else adds their own total to their score.",
        },
        {
          type: "p",
          text: "After all 13 rounds, the **lowest total wins**. Blanks count 0 in most rules, though some rule sheets make the double blank worth 50 to whoever is caught holding it. Short on time? Play fewer rounds, for example only the doubles from 12 down to 6.",
        },
        {
          type: "p",
          text: "That's the reverse of the classic games, where the winner collects the other players' pips and high scores win. Our guide to [keeping score in dominoes](/guides/how-to-keep-score-in-dominoes/) covers those.",
        },
      ],
    },
    {
      heading: "Mexican Train vs classic dominoes",
      blocks: [
        {
          type: "table",
          head: ["", "Mexican Train", "Classic Draw / Block"],
          rows: [
            ["Set", "Double-12, 91 tiles", "Double-six, 28 tiles"],
            ["Players", "2 to 8", "2 to 4"],
            ["Hand", "10 to 15 tiles", "7 tiles (two players)"],
            [
              "Where you play",
              "Your train, the Mexican Train or marked trains",
              "Either end of one shared line",
            ],
            [
              "Scoring",
              "Your own leftover pips; lowest total wins",
              "Winner scores the others' pips; first to 100 wins",
            ],
          ],
        },
      ],
    },
    {
      heading: "Tips for your first game",
      blocks: [
        {
          type: "ul",
          items: [
            "**Plan your train.** Before the first tile goes down, sort your hand into a chain that starts with the engine number. A long chain you can play one tile at a time keeps your marker off.",
            "**Save the Mexican Train for emergencies.** Your own train is the only one others can't use. Play on shared trains when a tile doesn't fit your chain.",
            "**Shed heavy tiles.** Anything left in your hand counts against you, and the 12s and 11s hurt most.",
            "**Watch the markers.** A marked train is a chance to dump a tile that doesn't fit your chain.",
            "**Think before you play a double.** Have a follow-up tile ready, or you'll end up with your marker out.",
          ],
        },
        {
          type: "p",
          text: "Many of the habits in our [dominoes strategy guide](/guides/dominoes-strategy/), like counting tiles and remembering who couldn't play, work in Mexican Train too.",
        },
      ],
    },
  ],
  faq: [
    [
      "How many dominoes are in a Mexican Train set?",
      "91. A double-12 set has every pair of numbers from 0 to 12 once, including the 13 doubles.",
    ],
    [
      "How many dominoes do you start with in Mexican Train?",
      "15 each with 2 to 4 players, 12 with 5 or 6 players, and 10 or 11 with 7 or 8 players, depending on the rule sheet.",
    ],
    [
      "What double starts Mexican Train?",
      "The 12-12 starts round 1. Each round after that uses the next double down, ending with the double blank in round 13.",
    ],
    [
      "How do you win Mexican Train dominoes?",
      "Have the lowest total after all the rounds. Each round, you add the pips left in your hand to your score, and the player who goes out scores 0.",
    ],
    [
      "What happens when you play a double in Mexican Train?",
      "You must play another tile straight away. An uncovered double must then be covered by the next players before anyone can play elsewhere.",
    ],
    [
      "Can I play Mexican Train on GameLake?",
      "No. GameLake's dominoes is the classic Draw and Block game with a double-six set, one-on-one against Hops the turtle, free in your browser.",
    ],
  ],
  related: [
    "how-to-play-dominoes",
    "how-to-keep-score-in-dominoes",
    "dominoes-strategy",
  ],
};

export default article;
