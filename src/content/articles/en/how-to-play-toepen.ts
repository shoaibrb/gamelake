import type { Article } from "../types";

const article: Article = {
  slug: "how-to-play-toepen",
  game: "toepen",
  title: "How to Play Toepen: Rules, Knocking and Dirty Laundry",
  seoTitle: "How to Play Toepen: Dutch Card Game Rules | GameLake",
  description:
    "Toepen rules step by step: four cards, only the last trick counts, card order 10 9 8 7 A K Q J, knocking, staying in or folding, dirty laundry and penalty points.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Toepen is a Dutch bluffing card game for 2 to 8 players with 32 cards. Everyone gets **four cards** and plays four tricks, but **only the last trick counts**: its winner wins the hand and everyone else takes penalty points. On your turn you may **knock (toep)** to raise the stake; the others **stay in or fold**. Reach **10 penalty points** and you're out; the last player left wins.",
  sections: [
    {
      heading: "Cards and players",
      blocks: [
        {
          type: "p",
          text: "You need 32 cards, the 7 up to the Ace in each suit, and usually four players, each playing for themselves. The card order is unusual: in every suit the **10 is the highest card**, followed by 9, 8, 7, Ace, King, Queen and **Jack (lowest)**. There are no trumps. Try every rule below in the [GameLake Toepen game](/games/toepen/) against Pip, Hops and Shelly.",
        },
      ],
    },
    {
      heading: "Playing a hand",
      blocks: [
        {
          type: "ul",
          items: [
            "Everyone gets **four cards**. The winner of the last hand leads the first trick.",
            "**Follow suit** if you can; otherwise play any card.",
            "The highest card of the suit led wins the trick, and its winner leads the next one.",
            "Only the **fourth trick** counts. Whoever wins it wins the hand; everyone else still in takes penalty points equal to the stake (1 to start with).",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "spades", trick: ["10h", "Ah", "Kh", "9h"], lead: 1, winner: 0, ring: ["10h"] },
          alt: "The last trick: Pip led the Ace of hearts, Hops played the King, Shelly the 9 and you the 10 of hearts. An arrow points to you.",
          caption: "The last trick. The 10 is the highest card in Toepen, so your 10 of hearts beats the Ace and wins the hand.",
        },
      ],
    },
    {
      heading: "Knocking: toep, stay in or fold",
      blocks: [
        {
          type: "p",
          text: "Knocking is what makes Toepen exciting. On your turn, before you play, you may **knock** (say *toep!* and rap the table): the stake goes up by one. Each other player then decides:",
        },
        {
          type: "ul",
          items: [
            "**Stay in (mee):** keep playing for the higher stake.",
            "**Fold (pas):** drop out now and take the stake as it was before the knock.",
          ],
        },
        {
          type: "p",
          text: "You can't knock twice in a row; someone else must knock in between. You also can't knock to a stake that would take you past the limit. If everyone folds, the knocker wins the hand. Because nobody sees your cards, you can knock with a weak hand and hope the others fold: that's the bluff.",
        },
      ],
    },
    {
      heading: "Dirty laundry",
      blocks: [
        {
          type: "p",
          text: "A hand of only Aces, Kings, Queens and Jacks is called **dirty laundry** (*vuile was*): the four weakest kinds of card. Before the first card is played you may show it and take four new cards. Some groups let you claim it without showing and let others challenge you; on GameLake you always show.",
        },
      ],
    },
    {
      heading: "Penalty points and winning",
      blocks: [
        {
          type: "p",
          text: "Penalty points are usually kept as tally marks on a beer mat. When you reach **10 points** (some play to 15) you're out. Play continues until only one player is left: the winner.",
        },
      ],
    },
  ],
  faq: [
    ["How many cards do you get in Toepen?", "Four. You play four tricks, and only the last one decides the hand."],
    ["Which card is highest in Toepen?", "The 10, then 9, 8, 7, Ace, King, Queen and Jack."],
    ["What happens if you fold?", "You drop out of the hand and take penalty points equal to the stake before the last knock."],
    ["How many people can play Toepen?", "From 2 to about 8; four is the most common. On GameLake you play with Hops and his friends, or online with 1 to 3 friends."],
  ],
  related: ["how-to-play-klaverjassen"],
};

export default article;
