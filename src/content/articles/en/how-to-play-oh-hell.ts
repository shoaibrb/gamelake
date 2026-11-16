import type { Article } from "../types";

const article: Article = {
  slug: "how-to-play-oh-hell",
  game: "plump",
  title: "How to Play Oh Hell: Rules, Bidding and Scoring",
  seoTitle: "Oh Hell Card Game Rules: Bidding and Scoring | GameLake",
  description:
    "Oh Hell rules step by step: the deal from 10 cards to 1 and back, trumps, bidding exactly, the dealer's restriction, following suit and scoring, plus Plump and Boerenbridge.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "Oh Hell is a trick-taking game for 3 to 7 players where you **bid exactly how many tricks you will take**. Each round deals a different number of cards, usually **10 down to 1 and back up**. The next card is turned for **trumps**, everyone bids, and the **dealer may not make the bids add up** to the number of tricks. Take exactly your bid to score **10 plus your tricks**; miss by one and you score nothing.",
  sections: [
    {
      heading: "Cards, players and rounds",
      blocks: [
        {
          type: "p",
          text: "Oh Hell uses a normal 52-card deck with Aces high, and everyone plays for themselves. The first round deals 10 cards each, the next 9, and so on down to 1, then back up to 10: 19 rounds in all (a short game stops at 1). You can play every rule below in the [GameLake Oh Hell game](/games/oh-hell/) against Pip, Hops and Shelly.",
        },
      ],
    },
    {
      heading: "Trumps and bidding",
      blocks: [
        {
          type: "ul",
          items: [
            "After the deal, the **next card of the pack is turned up**: its suit is trumps for the round.",
            "Starting left of the dealer, everyone says how many tricks they will take, from 0 up to the number of cards.",
            "The **dealer bids last** and may not choose the number that makes the bids add up to the tricks in the round. So at least one player will always miss.",
          ],
        },
      ],
    },
    {
      heading: "Playing the tricks",
      blocks: [
        {
          type: "p",
          text: "The player left of the dealer leads. **Follow suit** if you can; if you can't, play any card: you don't have to trump. The highest trump wins the trick, or the highest card of the suit led if no trump was played. The winner leads the next trick.",
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "spades", trick: ["Ks", "Qs", "2h", "As"], lead: 1, winner: 2, ring: ["2h"] },
          alt: "Pip led the Queen of spades, Shelly played the Ace, you the King, and Hops, with no spades, played the 2 of hearts. Hearts are trumps and Hops wins.",
          caption: "Hearts are trumps. Hops has no spades and plays the 2 of hearts: the smallest trump beats the Ace of spades.",
        },
      ],
    },
    {
      heading: "Scoring",
      blocks: [
        {
          type: "ul",
          items: [
            "**Exactly your bid:** 10 points plus the number of tricks. A bid of 0 made is worth 10.",
            "**Any other number:** 0 points for the round, whether you took one too many or one too few.",
            "After the last round the highest total wins.",
          ],
        },
      ],
    },
    {
      heading: "Plump and Boerenbridge",
      blocks: [
        {
          type: "p",
          text: "The same game is played under other names. In Sweden it's **Plump**: no trumps, the highest bidder leads, a made zero bid scores 5 and a missed bid is called a plump. In the Netherlands it's **Boerenbridge**: the deal goes from 1 card up to 10 and back, an exact bid scores 10 plus 2 per trick, and a miss costs 2 points for every trick you are off. GameLake lets you pick any of the three before a game.",
        },
      ],
    },
  ],
  faq: [
    ["Why is it called Oh Hell?", "Because of what players say when they take one trick too many and lose the whole round's score."],
    ["Do you have to trump in Oh Hell?", "No. You must follow suit if you can, but if you can't, you may play any card."],
    ["What is the dealer's restriction (the hook)?", "The dealer bids last and can't make the total of the bids equal the number of tricks, so somebody must miss."],
    ["How many rounds are there?", "With 10 cards down to 1 and back up, 19 rounds. A short game plays 10 down to 1."],
  ],
  related: ["how-to-play-toepen", "how-to-play-klaverjassen"],
};

export default article;
