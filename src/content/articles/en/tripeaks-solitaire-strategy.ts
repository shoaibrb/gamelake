import type { Article } from "../types";

/** One peak in the middle of a game: the 8♣ is already gone from the bottom row. */
const PEAK = [["Kd"], ["4s", "9h"], ["Jc", "6d", "2s"], ["Qh", "", "7s", "9s"]];

const article: Article = {
  slug: "tripeaks-solitaire-strategy",
  game: "tripeaks",
  title: "TriPeaks Solitaire Strategy: 7 Tips for Longer Runs",
  seoTitle: "TriPeaks Solitaire Strategy: 7 Tips to Win | GameLake",
  description:
    "Win more TriPeaks Solitaire games: turn over face-down cards first, plan the longest run, keep all three peaks moving, look ahead before using the stock.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "The best TriPeaks strategy is to **turn over face-down cards first**: when two cards fit the pile, take the one that uncovers a hidden card, because every new card is a new way to keep going. Before each move, **look for the longest run** you can see, keep **all three peaks** moving, and **look ahead before you use the stock**, saving cards that will bridge the next draw. Long runs and spare stock cards are also where the points are.",
  sections: [
    {
      heading: "1. Uncover face-down cards first",
      blocks: [
        {
          type: "p",
          text: "In TriPeaks you can only plan with the cards you can see, and 18 of the 28 start face down. A play that **turns a card over** gives you new information and a new chance to continue; a play that turns nothing over just spends a card. When two cards fit, the one that uncovers something is usually better.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "pyramid",
            rows: PEAK,
            stock: 15,
            waste: "8d",
            labels: ["Stock", "Pile"],
            ring: ["7s"],
            warn: ["9s"],
          },
          alt: "One TriPeaks peak with the 8 of diamonds on the pile. In the bottom row, the 7 of spades is ringed in lime and the 9 of spades in orange. The 6 of diamonds above the 7 is dimmed, still covered by it.",
          caption: "The 7♠ and the 9♠ both fit on the 8♦. Take the 7♠: it uncovers the card above it (here the 6♦, which fits next). The 9♠ uncovers nothing yet.",
        },
        {
          type: "p",
          text: "In the picture the dimmed cards are shown so you can follow along; in the game they are face down. The 6♦ turns over the moment the 7♠ leaves, and it fits on the 7♠ straight away. Had you played the 9♠, the run would have stopped there.",
        },
      ],
    },
    {
      heading: "2. Find the longest run you can see",
      blocks: [
        {
          type: "p",
          text: "Each card in a run scores 10 more than the one before, so **one run of 10 cards scores 550, while two runs of 5 score only 300**. Before you play, trace every path through the face-up cards: 7, 8, 9, 10 is better than stopping at 8, and a run can turn round (7, 8, 7, 6) whenever that leads further.",
        },
        {
          type: "tip",
          text: "Count the cards you'll turn over along the way, too. A run that ends next to a freshly turned card often isn't over yet.",
        },
      ],
    },
    {
      heading: "3. Keep all three peaks moving",
      blocks: [
        {
          type: "p",
          text: "It's tempting to clear one peak at a time, but a peak you ignore keeps its face-down cards locked until the end, and those may be exactly the cards you need. Spread your plays so that cards turn over on **every** peak. The more face-up cards there are across the layout, the more choices you have for each new pile card.",
        },
      ],
    },
    {
      heading: "4. Save your bridge cards",
      blocks: [
        {
          type: "p",
          text: "Sometimes a card fits now, but it's the only face-up card that will fit the next stock card or link two groups of cards later. Playing it as the last card of a short run wastes it. If a run is about to end anyway, think about which face-up cards you'd like to keep for after the next draw.",
        },
        {
          type: "p",
          text: "That's why **Teach me** occasionally says a card fits but playing it now leads to a dead end: drawing first keeps it for later.",
        },
      ],
    },
    {
      heading: "5. Look ahead before you use the stock",
      blocks: [
        {
          type: "p",
          text: "The stock goes through only once, and each draw ends your run. Before you tap it:",
        },
        {
          type: "ol",
          items: [
            "Check **every** uncovered card on all three peaks. A fit on the far right is easy to miss.",
            "Ask what you need next: which ranks would start a long run among the cards you can see?",
            "Remember each rank has four cards. If three Jacks are already on the pile, don't count on the last one to rescue a lone 10 and Queen.",
            "Draw when nothing helps. Every card left in the stock when you win is worth 25 points, so finishing early pays.",
          ],
        },
      ],
    },
    {
      heading: "6. Mind the Kings and Aces on Hard",
      blocks: [
        {
          type: "p",
          text: "On Easy, Medium and the Daily, Kings and Aces are neighbours, so runs can loop round from Queen to King to Ace to 2. On **Hard** they aren't: an Ace takes only a 2 and a King only a Queen, which makes them natural dead ends. Uncover the cards around them early, and try to play them at the end of a run rather than in the middle.",
        },
      ],
    },
    {
      heading: "7. Use Undo and Teach me to learn",
      blocks: [
        {
          type: "p",
          text: "Every deal on GameLake has been checked by a solver, so it can always be won. If you run out of moves, **Undo** back to the last big choice and try the other card, or press **Try this deal again**. **Teach me** shows a move that keeps the deal winnable and says why, without revealing face-down cards. Play a few deals with it and you'll start spotting the same patterns yourself.",
        },
        {
          type: "p",
          text: "New to the game? Start with [how to play TriPeaks Solitaire](/guides/how-to-play-tripeaks-solitaire/). The same planning helps in [Golf Solitaire](/guides/golf-solitaire-strategy/) and [Pyramid Solitaire](/guides/pyramid-solitaire-strategy/), and our [tips to win Solitaire](/guides/how-to-win-solitaire/) cover the classic game. Then [play TriPeaks Solitaire](/games/tripeaks-solitaire/).",
        },
      ],
    },
  ],
  faq: [
    [
      "What is the best strategy for TriPeaks?",
      "Turn over face-down cards first, look for the longest run before you play, keep all three peaks moving, and check every face-up card before drawing from the stock.",
    ],
    [
      "Which card should I play when two fit?",
      "Usually the one that turns over a face-down card. If neither does, take the one that starts the longer run you can see, and keep the other as a bridge for later.",
    ],
    [
      "How do you get a high score in TriPeaks?",
      "Make long runs: each card in a run scores 10 more than the last, so one run of 10 is worth 550. Clear peak tops for bonuses, win with stock cards to spare (25 each), and finish quickly on a harder level.",
    ],
    [
      "Should you draw from the stock early?",
      "Only when nothing useful fits. Each draw ends your run, and every stock card you don't need counts for points when you win.",
    ],
    [
      "Is TriPeaks luck or skill?",
      "Both. The hidden cards and the stock order are luck, but which card you play and when you draw are skill. Every GameLake deal can be won with the right moves.",
    ],
  ],
  related: ["how-to-play-tripeaks-solitaire", "golf-solitaire-strategy", "pyramid-solitaire-strategy", "how-to-win-solitaire"],
};

export default article;
