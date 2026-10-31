import type { Article } from "../types";

const article: Article = {
  slug: "how-to-play-solitaire",
  game: "solitaire",
  title: "How to Play Solitaire: Rules for Beginners",
  seoTitle: "How to Play Solitaire: Rules for Beginners | GameLake",
  description:
    "Learn the rules of classic Solitaire (Klondike) and follow a real first game move by move: foundations, building down, the stock and empty columns.",
  published: "2026-10-31",
  updated: "2026-10-31",
  answer:
    "In Solitaire you try to move all 52 cards onto **four foundation piles**, one per suit, from **Ace up to King**. In the seven columns you build **down in alternating colours** (a red 6 on a black 7), turn over each face-down card you uncover, and fill an empty column only with a **King**. When you run out of moves, turn cards from the stock.",
  sections: [
    {
      heading: "What you're trying to do",
      blocks: [
        {
          type: "p",
          text: "The card game most people call Solitaire is **Klondike**. You play it alone with one standard 52-card deck. You win when every card has been sorted onto the four foundations: all the spades from Ace to King on one pile, all the hearts on another, and so on.",
        },
        {
          type: "p",
          text: "At the start, 28 cards are dealt into seven columns (the **tableau**), with only the top card of each column face up, and the other 24 cards wait face down in the **stock**. If you're dealing real cards, [how to set up Solitaire](/guides/how-to-set-up-solitaire/) shows the deal step by step. This guide is about what happens next: the rules, and a first game played out move by move.",
        },
      ],
    },
    {
      heading: "The rules of Solitaire",
      blocks: [
        {
          type: "table",
          head: ["Where", "What you can do"],
          rows: [
            [
              "Foundations",
              "Start each pile with an Ace, then add the 2, 3, 4… of the **same suit**, up to the King.",
            ],
            [
              "Tableau columns",
              "Put a card on a face-up card **one rank higher** and of the **opposite colour**: a black 9 on a red 10.",
            ],
            [
              "Runs",
              "Move a run of face-up cards together, as long as its top card fits where it goes.",
            ],
            [
              "Face-down cards",
              "When the last face-up card leaves a column, turn the card underneath face up.",
            ],
            [
              "Empty columns",
              "Only a King, or a run that starts with a King, can go there.",
            ],
            [
              "Stock and waste",
              "Turn cards from the stock onto the waste pile. Only the top waste card can be played.",
            ],
          ],
          caption: "The six rules that cover the whole game.",
        },
        {
          type: "p",
          text: "Two details catch out beginners. First, **colour alternates, suit doesn't matter** in the columns: the 8 of hearts and the 8 of diamonds can both go on the 9 of clubs. Second, the order is fixed: a Queen goes on a King, a Jack on a Queen, and nothing goes on an Ace in the columns. Aces belong on the foundations.",
        },
        {
          type: "p",
          text: "When the stock is empty, turn the waste pile over and it becomes the stock again. In the classic game, and on GameLake, you can go through the stock as many times as you like. Some scoring systems, such as Vegas scoring, limit the passes.",
        },
      ],
    },
    {
      heading: "Your first game, move by move",
      blocks: [
        {
          type: "p",
          text: "Here is a real deal from GameLake's Easy level, which turns one card at a time from the stock. Every move below has been checked with the game's own rules, so you can follow it with a deck of cards or just read along.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [
              { backs: 24 },
              {},
              null,
              { text: "A" },
              { text: "A" },
              { text: "A" },
              { text: "A" },
            ],
            topLabels: [
              { from: 0, to: 0, text: "Stock" },
              { from: 1, to: 1, text: "Waste" },
              { from: 3, to: 6, text: "Foundations" },
            ],
            columns: [
              { up: ["K♠"] },
              { down: 1, up: ["7♠"] },
              { down: 2, up: ["A♠"] },
              { down: 3, up: ["J♥"] },
              { down: 4, up: ["J♣"] },
              { down: 5, up: ["Q♦"] },
              { down: 6, up: ["A♣"] },
            ],
            arrows: [
              ["c2", "t3"],
              ["c6", "t4"],
              ["c5", "c0+"],
            ],
            numbers: true,
          },
          alt: "A fresh Solitaire deal. Columns 1 to 7 show K♠, 7♠, A♠, J♥, J♣, Q♦ and A♣ face up. Arrows send the Ace of spades and the Ace of clubs to the foundations and the Queen of diamonds onto the King of spades.",
          caption:
            "The opening position. Both Aces go straight home, and the red Queen fits on the black King.",
        },
        {
          type: "ol",
          items: [
            "**A♠ to a foundation.** Aces always go up at once. Column 3 turns over a 5♥.",
            "**A♣ to a foundation.** Column 7 turns over an 8♦.",
            "**Q♦ onto K♠.** Red Queen on black King. Column 6 turns over a K♣.",
            "**J♣ onto Q♦.** Black Jack on red Queen, building the run in column 1. Column 5 turns over a 6♦.",
            "**7♠ onto 8♦.** Column 2 loses its only face-down card and shows a 6♠.",
            "**6♦ onto 7♠.** The run in column 7 grows to 8♦ 7♠ 6♦, and column 5 turns over a 6♣.",
            "**5♥ onto 6♠.** Column 3 turns over its last hidden card, a J♠.",
          ],
        },
        {
          type: "p",
          text: "Seven moves, seven hidden cards turned over, and the stock hasn't been touched. That's the habit to build: **look at the columns first**, and only draw when they have nothing left to offer.",
        },
        {
          type: "p",
          text: "Now there's nothing useful left in the tableau (the Q♦ and J♣ could move onto the K♣, but that only shuffles them along), so it's time for the stock. The first card is the 7♥, which has nowhere to go: it needs a black 8, and none is showing. The next is the 5♠, which goes on the 6♦. Then the 2♥, which waits for its Ace, and the 4♠, which goes on the 5♥.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "cards",
            top: [
              { backs: 20 },
              { card: "2♥" },
              null,
              { card: "A♠" },
              { card: "A♣" },
              { text: "A" },
              { text: "A" },
            ],
            topLabels: [
              { from: 0, to: 0, text: "Stock" },
              { from: 1, to: 1, text: "Waste" },
              { from: 3, to: 6, text: "Foundations" },
            ],
            columns: [
              { up: ["K♠", "Q♦", "J♣"] },
              { up: ["6♠", "5♥", "4♠"] },
              { up: ["J♠"] },
              { down: 3, up: ["J♥"] },
              { down: 2, up: ["6♣"] },
              { down: 4, up: ["K♣"] },
              { down: 5, up: ["8♦", "7♠", "6♦", "5♠"] },
            ],
            ring: ["t1", "c6.0-"],
            numbers: true,
          },
          alt: "The same game a few moves later. Spades and clubs Aces are on the foundations, the 2 of hearts is on the waste, column 1 holds K♠ Q♦ J♣, column 2 holds 6♠ 5♥ 4♠, and column 7 has five face-down cards under the run 8♦ 7♠ 6♦ 5♠.",
          caption:
            "Nine moves and four draws in. The 2♥ waits for its Ace; column 7 still hides five cards, so that's where to dig next.",
        },
        {
          type: "p",
          text: "From here the game goes on the same way: keep turning stock cards, play what fits, and every time a hidden card turns up, look at the whole table again. This deal can be won, like every deal on GameLake.",
        },
      ],
    },
    {
      heading: "How a game ends",
      blocks: [
        {
          type: "ul",
          items: [
            "**You win** when all 52 cards are on the foundations. Once every card is face up and the stock is empty, the rest is a formality: on GameLake a **Finish** button appears and sends every card home for you.",
            "**You're stuck** when you've been through the whole stock without being able to play a single card. With real cards that game is over; on GameLake you can undo moves and try another path.",
          ],
        },
        {
          type: "tip",
          text: "Moved a card to a foundation too soon? On GameLake you can drag it back down onto a column, which many beginners don't know. It's often the move that unlocks a stuck game.",
        },
      ],
    },
    {
      heading: "Playing Solitaire with real cards by yourself",
      blocks: [
        {
          type: "p",
          text: "The rules are exactly the same with a paper deck. A few things make it smoother:",
        },
        {
          type: "ul",
          items: [
            "**Overlap the columns** downwards so you can read every face-up card. Face-down cards can sit almost on top of each other.",
            "**Hold the stock in your hand** and turn cards onto the waste one at a time (or three at a time for the harder version).",
            "**Agree on house rules with yourself** before you start: draw 1 or draw 3, and how many passes through the stock you allow. Both are fine; just don't change them halfway.",
            "**No undo.** With real cards every move is final, so pause before moves that can't be taken back, like sending a card to a foundation.",
          ],
        },
        {
          type: "p",
          text: "Not every shuffled deal can be won, even with perfect play, so a lost game with real cards isn't always your fault. Online on GameLake each deal is checked by a solver first.",
        },
      ],
    },
    {
      heading: "Beginner mistakes to avoid",
      blocks: [
        {
          type: "ul",
          items: [
            "**Drawing before checking the columns.** Tableau moves first, stock second.",
            "**Building in the same colour.** A red 5 can't go on a red 6, however tempting.",
            "**Emptying a column with no King to fill it.** Only a King can use the space.",
            "**Forgetting about the right-hand columns.** They hide the most cards, up to six in column 7.",
          ],
        },
        {
          type: "p",
          text: "Ready for more? [How to win Solitaire](/guides/how-to-win-solitaire/) has ten strategies, from choosing the right King to when to hold cards back from the foundations. Prefer a harder card game? Try [Spider Solitaire](/guides/how-to-play-spider-solitaire/) or [FreeCell](/guides/how-to-play-freecell/).",
        },
      ],
    },
  ],
  faq: [
    [
      "How do you play Solitaire step by step?",
      "Deal seven columns (1 to 7 cards, top card face up) and keep 24 cards as the stock. Move Aces to the foundations, build the columns down in alternating colours, turn over hidden cards as you free them, and draw from the stock when you run out of moves. Sort every suit from Ace to King to win.",
    ],
    [
      "Can you put any card in an empty column in Solitaire?",
      "No. In classic Klondike only a King, or a run of cards starting with a King, can go into an empty column.",
    ],
    [
      "Does suit matter when building columns?",
      "Only the colour does. You build down in alternating colours, so the 8 of hearts and the 8 of diamonds can both go on a black 9. Suits only matter on the foundations.",
    ],
    [
      "How many times can you go through the deck in Solitaire?",
      "In classic Solitaire, and on GameLake, as many times as you like. Some scoring systems such as Vegas limit you to one or three passes.",
    ],
    [
      "Can you move cards back from the foundation?",
      "Many versions allow it, including GameLake: drag the top card of a foundation back onto a column where it fits. Some strict house rules don't allow it with real cards.",
    ],
  ],
  related: [
    "how-to-set-up-solitaire",
    "how-to-win-solitaire",
    "how-to-play-spider-solitaire",
    "how-to-play-freecell",
  ],
};

export default article;
