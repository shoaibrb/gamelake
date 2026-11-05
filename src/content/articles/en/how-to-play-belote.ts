import type { Article } from "../types";

const article: Article = {
  slug: "how-to-play-belote",
  game: "belote",
  title: "How to Play Belote: Rules of the French Card Game",
  seoTitle: "How to Play Belote: Rules for Beginners | GameLake",
  description:
    "Belote rules explained: the 32-card deck, the deal, taking trumps, card values, following suit and trumping, belote-rebelote, dedans and capot.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Belote is a French card game for **four players in two teams** of partners sitting across from each other, played with **32 cards** (7 to Ace). After the deal, one card is turned up and players decide who **takes its suit as trump**. You play **8 tricks**: follow suit, trump when you can't, and over-trump an opponent if you can. Cards are worth points (the **Jack of trumps 20, the 9 of trumps 14**), 162 in a deal. The taking team must score **more than the defenders**, or they go **dedans** and the defenders get everything.",
  sections: [
    {
      heading: "Players and cards",
      blocks: [
        {
          type: "p",
          text: "Belote uses a **32-card deck**: 7, 8, 9, 10, Jack, Queen, King and Ace in each suit. Four players form **two teams**, partners sitting across the table. Play goes round to the **right** (counter-clockwise), as in France.",
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "belote", tags: ["", "", "partner", ""] },
          alt: "A round green card table seen from above. You at the bottom, Shelly on the left, Hops at the top marked as your partner, and Pip on the right.",
          caption: "You and Hops against Shelly and Pip, as in Belote on GameLake.",
        },
      ],
    },
    {
      heading: "The deal and the turned card",
      blocks: [
        {
          type: "p",
          text: "The dealer gives each player **5 cards** (3 then 2) and turns the next card **face up** in the middle. This card proposes a trump suit.",
        },
      ],
    },
    {
      heading: "Taking trumps (the bidding)",
      blocks: [
        {
          type: "ol",
          items: [
            "**First round:** starting with the player on the dealer's right, each player either **takes** (accepts the turned card's suit as trump) or **passes**.",
            "**Second round:** if everyone passed, each player may **name another suit** as trump, or pass again.",
            "If all four pass twice, the cards are gathered and the next player deals.",
          ],
        },
        {
          type: "p",
          text: "The player who takes gets the **turned card plus 2 more**; everyone else gets **3 more**. Now everyone has 8 cards. The taker's team are the **takers**, the other team the **defenders**.",
        },
      ],
    },
    {
      heading: "Card order and points",
      blocks: [
        {
          type: "table",
          head: ["Card", "In trumps", "In other suits"],
          rows: [
            ["Jack", "20 (highest)", "2"],
            ["9", "14", "0"],
            ["Ace", "11", "11 (highest)"],
            ["10", "10", "10"],
            ["King", "4", "4"],
            ["Queen", "3", "3"],
            ["8", "0", "0"],
            ["7", "0", "0"],
          ],
          caption: "Trumps rank J, 9, A, 10, K, Q, 8, 7. Other suits rank A, 10, K, Q, J, 9, 8, 7.",
        },
        {
          type: "p",
          text: "All the cards add up to **152 points**, and the last trick earns **10 more** (dix de der): **162 points** in every deal.",
        },
      ],
    },
    {
      heading: "Playing the tricks",
      blocks: [
        {
          type: "p",
          text: "The player on the dealer's right leads the first trick. The rules of play:",
        },
        {
          type: "ul",
          items: [
            "**Follow suit** if you can.",
            "When **trumps are led**, you must play a **higher trump** than the best one on the table if you can.",
            "**Can't follow?** You must **trump**, unless your **partner is winning** the trick (then you may play anything).",
            "If an opponent has already trumped, you must **over-trump** if you can; if you can't, you must still play a trump (**under-trump**).",
            "With no card of the suit and no trumps, play anything.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "belote", trick: ["9s", "7s", "10h", "Kh"], lead: 2, winner: 0, ring: ["9s"], warn: ["7s"] },
          alt: "A trick with spades as trumps. Hops at the top led the 10 of hearts, Shelly on the left trumped with the 7 of spades (ringed in orange), you over-trumped with the 9 of spades (ringed in lime) and Pip on the right played the King of hearts. An arrow points to you.",
          caption: "Spades are trumps. Hops leads the 10 of hearts and Shelly trumps with the 7. You have no hearts either, so you must over-trump: your 9 of spades wins the trick.",
        },
        {
          type: "p",
          text: "The trick is won by the **highest trump**, or if none was played, the **highest card of the suit led**.",
        },
      ],
    },
    {
      heading: "Belote and rebelote",
      blocks: [
        {
          type: "p",
          text: "If you hold the **King and Queen of trumps**, you score **20 points**. Say \"belote\" as you play the first of the two, and \"rebelote\" with the second. On GameLake this is called for you.",
        },
      ],
    },
    {
      heading: "Scoring a deal: made, dedans or capot",
      blocks: [
        {
          type: "ul",
          items: [
            "**The takers make it** if they score **more** than the defenders (belote included). Each team then scores its own points.",
            "**Dedans:** if the takers score less, the defenders get **all 162 points** and every annonce (belote-rebelote stays with whoever held it).",
            "**Litige:** a tie. The defenders score their points, and the takers' points go to whoever wins the next deal.",
            "**Capot:** a team that takes **all 8 tricks** scores **252** instead of 162.",
          ],
        },
        {
          type: "p",
          text: "The first team to **1,000 points** at the end of a deal wins (GameLake also offers 500 and 1,500). Counting is explained step by step in [how to count points in Belote](/guides/belote-scoring/).",
        },
      ],
    },
    {
      heading: "Annonces (optional)",
      blocks: [
        {
          type: "p",
          text: "Many tables add **annonces**: bonus points for sequences and four of a kind in your hand, declared with your first card. A tierce (3 in a row) is 20, a cinquante (4) 50, a cent (5) 100; four Jacks 200, four 9s 150, and four Aces, 10s, Kings or Queens 100. Only the team with the best annonce scores theirs. They're off by default on GameLake, as in most online rooms.",
        },
        {
          type: "p",
          text: "Ready to play? [Belote on GameLake](/games/belote/) pairs you with Hops the turtle, with **Teach me** to suggest whether to take and which card to play.",
        },
      ],
    },
  ],
  faq: [
    [
      "How many cards are used in Belote?",
      "32: the 7, 8, 9, 10, Jack, Queen, King and Ace of each suit. Each player gets 8.",
    ],
    [
      "What is the highest card in Belote?",
      "The Jack of trumps (20 points), then the 9 of trumps (14). In other suits the Ace is highest.",
    ],
    [
      "How many points are there in a Belote deal?",
      "162: 152 in the cards plus 10 for the last trick. A capot (all 8 tricks) is worth 252.",
    ],
    [
      "What does dedans mean in Belote?",
      "The taking team scored fewer points than the defenders, so the defenders score all 162 points of the deal.",
    ],
    [
      "Do you have to trump in Belote?",
      "Yes, when you can't follow suit, unless your partner is already winning the trick.",
    ],
    [
      "What is belote-rebelote?",
      "Holding the King and Queen of trumps. It's worth 20 points, announced as you play each card.",
    ],
  ],
  related: ["belote-scoring", "how-to-play-spades", "how-to-play-hearts", "spades-strategy"],
};

export default article;
