import type { Article } from "../types";

/** One of the three peaks: its top card, then 2, 3 and 4 cards (the last row is part of the bottom row of ten). */
const PEAK = [["Kd"], ["4s", "9h"], ["Jc", "6d", "2s"], ["Qh", "8c", "7s", "3d"]];
const AFTER = [["Kd"], ["4s", "9h"], ["Jc", "6d", "2s"], ["Qh", "", "", "3d"]];

const article: Article = {
  slug: "how-to-play-tripeaks-solitaire",
  game: "tripeaks",
  title: "How to Play TriPeaks Solitaire: Rules and Scoring",
  seoTitle: "How to Play TriPeaks Solitaire: Rules | GameLake",
  description:
    "TriPeaks Solitaire rules in plain words: the three peaks, face-down cards, one higher or lower onto the pile, Kings and Aces, the stock and how runs score.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "In TriPeaks Solitaire, **28 cards form three overlapping peaks** and you clear them onto one pile. Any face-up card that nothing covers can go on the pile when it is **one rank higher or one lower** than the pile's top card, whatever the suit. Cards turn face up as soon as they're uncovered, and when nothing fits you turn a card from the stock. **Clear all three peaks to win**; long runs of cards score the most points.",
  sections: [
    {
      heading: "The layout",
      blocks: [
        {
          type: "p",
          text: "TriPeaks uses one 52-card deck. The **28-card layout** is built in four rows: the **three peak tops**, then **6** cards, then **9**, all face down, and finally a **bottom row of 10** face up. Each card is half covered by the two cards below it, so the layout looks like three mountains standing side by side and sharing the bottom row.",
        },
        {
          type: "p",
          text: "The other **24 cards** are the stock. Its first card is turned face up to start the **pile**, leaving 23 to draw.",
        },
        {
          type: "diagram",
          diagram: { kind: "pyramid", rows: PEAK, stock: 23, waste: "9c", labels: ["Stock", "Pile"] },
          alt: "One peak of a TriPeaks layout: a King at the top, then two, three and four cards, with the covered cards dimmed. Below it, the face-down stock and the 9 of clubs on the pile.",
          caption: "One of the three peaks. Only the bottom row starts face up; the dimmed cards lie face down in the game until they're uncovered.",
        },
      ],
    },
    {
      heading: "Playing cards onto the pile",
      blocks: [
        {
          type: "p",
          text: "A card can be played when it is **face up and uncovered**, meaning no card lies on top of it. It goes on the pile when it is **exactly one rank above or below** the top card: an 8 goes on a 7 or a 9. Suits and colors don't matter. Tap the card, or drag it onto the pile; on **Easy** the cards that fit light up.",
        },
        {
          type: "diagrams",
          items: [
            {
              diagram: { kind: "pyramid", rows: PEAK, stock: 23, waste: "9c", ring: ["8c", "9c"], maxWidth: 300 },
              alt: "The peak with the 9 of clubs on the pile. The 8 of clubs in the bottom row and the 9 of clubs are ringed in lime.",
              caption: "The 8♣ fits on the 9♣.",
            },
            {
              diagram: { kind: "pyramid", rows: AFTER, stock: 23, waste: "7s", ring: ["6d", "7s"], maxWidth: 300 },
              alt: "The same peak after the 8 of clubs and 7 of spades are played. Both places in the bottom row are empty, and the 6 of diamonds above them is uncovered and ringed in lime, as is the 7 of spades now on the pile.",
              caption: "Then the 7♠ on the 8♣. The 6♦ is now uncovered, turns face up, and fits too.",
            },
          ],
        },
        {
          type: "p",
          text: "A face-down card **turns over as soon as both cards covering it are gone**. You can't see it before then, so every new card is a surprise that may keep your run going.",
        },
      ],
    },
    {
      heading: "Kings and Aces",
      blocks: [
        {
          type: "table",
          head: ["Level", "Kings and Aces", "Example"],
          rows: [
            ["Easy", "Neighbours (Q–K–A–2)", "A King goes on an Ace or a Queen"],
            ["Medium and Daily", "Neighbours (Q–K–A–2)", "An Ace goes on a King or a 2"],
            ["Hard", "Not neighbours", "A King goes only on a Queen, an Ace only on a 2"],
          ],
          caption: "Most TriPeaks games let the ranks wrap round. Hard plays without it.",
        },
      ],
    },
    {
      heading: "The stock",
      blocks: [
        {
          type: "p",
          text: "When nothing fits, tap the stock: its top card goes face up on the pile and becomes the card to play on. The badge on the stock shows how many cards are left. You go through the stock **only once**. Drawing also ends your current run, so play everything you sensibly can first.",
        },
      ],
    },
    {
      heading: "How scoring works",
      blocks: [
        {
          type: "p",
          text: "Every card you play from the peaks extends your **run**. The first card of a run scores **10**, the second **20**, the third **30**, and so on, so long runs are worth far more than short ones. Turning a stock card starts a new run. The **Run** counter above the table shows how long your current one is.",
        },
        {
          type: "table",
          head: ["Run length", "Points for the run"],
          rows: [
            ["1 card", "10"],
            ["3 cards", "60"],
            ["5 cards", "150"],
            ["10 cards", "550"],
          ],
          caption: "One run of 10 scores 550; two runs of 5 score only 300.",
        },
        {
          type: "ul",
          items: [
            "**Peak tops**: +150 each, and **+500** for the last one, which wins the game.",
            "**Spare stock cards**: +25 for every card still in the stock when you win.",
            "**Speed**: a time bonus if you win within 4 minutes on Easy, 6 on Medium and the Daily, or 8 on Hard.",
            "**Level**: the total is doubled on Medium and the Daily and tripled on Hard.",
          ],
        },
        {
          type: "p",
          text: "Your stars depend on the stock: win with 3 or more cards to spare for two stars, 8 or more for three. The end card also shows your **Best run**.",
        },
      ],
    },
    {
      heading: "Winning, losing and Undo",
      blocks: [
        {
          type: "p",
          text: "You win when **all three peaks are cleared**, all 28 cards. If the stock is empty and no uncovered card fits, you're out of moves. Not every random TriPeaks deal can be cleared, but every deal on GameLake has been **checked by a solver** under its level's rules, so it can always be won. **Undo** takes back moves (your score and run too), and **Try this deal again** restarts the same deal.",
        },
      ],
    },
    {
      heading: "Levels, the Daily and Teach me",
      blocks: [
        {
          type: "table",
          head: ["Mode", "Kings and Aces", "Deals"],
          rows: [
            ["Easy", "Neighbours", "The friendliest deals; cards that fit light up"],
            ["Medium", "Neighbours", "Tougher deals"],
            ["Hard", "Not neighbours", "The deals a casual player rarely clears"],
            ["Daily", "Neighbours", "One deal, the same for everyone each day"],
          ],
        },
        {
          type: "p",
          text: "Stuck? Press **Teach me**. Hops asks the solver for a move that keeps the deal winnable, highlights it, and says why in one line, for example that it turns over a face-down card or starts a long run. He never gives away a face-down card. If the peaks can no longer be cleared, he tells you to undo a few moves.",
        },
      ],
    },
    {
      heading: "A first game, step by step",
      blocks: [
        {
          type: "ol",
          items: [
            "Look at the pile's top card and find every face-up card one above or below it.",
            "Prefer cards that **turn over** a face-down card.",
            "Keep the run going as long as you can; every card scores more than the last.",
            "When nothing fits, turn one stock card and start a new run.",
            "Keep at it until all three peak tops are gone.",
          ],
        },
        {
          type: "p",
          text: "For tactics, read the [TriPeaks Solitaire strategy guide](/guides/tripeaks-solitaire-strategy/). [Golf Solitaire](/guides/how-to-play-golf-solitaire/) plays with the same one-up-one-down rule over a nine-hole round, and [Spider Solitaire](/guides/how-to-play-spider-solitaire/) and [Pyramid Solitaire](/guides/how-to-play-pyramid-solitaire/) are good next steps. Or [play TriPeaks Solitaire](/games/tripeaks-solitaire/) now.",
        },
      ],
    },
  ],
  faq: [
    [
      "How do you play TriPeaks Solitaire?",
      "Play any face-up card that nothing covers onto the pile when it is one rank higher or lower than the top card, whatever the suit. Cards turn face up when they're uncovered. When nothing fits, turn a card from the stock. Clear all three peaks to win.",
    ],
    [
      "How many cards are in each TriPeaks row?",
      "Three peak tops, then 6, then 9, then a bottom row of 10: 28 cards. Only the bottom row starts face up. The other 24 cards are the stock.",
    ],
    [
      "Can a King go on an Ace in TriPeaks?",
      "On Easy, Medium and the Daily, yes: Kings and Aces are neighbours, so a King goes on an Ace or a Queen. On Hard the ranks don't wrap round.",
    ],
    [
      "How does TriPeaks scoring work?",
      "Each card in a run scores 10 more than the one before (10, 20, 30…), and drawing from the stock starts a new run. Peak tops add 150 (the last one 500), spare stock cards 25 each, and a quick win adds a time bonus.",
    ],
    [
      "Who invented TriPeaks?",
      "TriPeaks was created by Robert Hogue in 1989. It is a close relative of the older Golf Solitaire, played on three peaks instead of seven columns.",
    ],
  ],
  related: ["tripeaks-solitaire-strategy", "how-to-play-golf-solitaire", "how-to-play-pyramid-solitaire", "how-to-play-spider-solitaire"],
};

export default article;
