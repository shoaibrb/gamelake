import type { Article } from "../types";

const article: Article = {
  slug: "batak-strategy",
  game: "batak",
  title: "Batak Strategy: How to Bid and Win at Batak",
  seoTitle: "Batak Strategy: Bidding and Card Play Tips | GameLake",
  description:
    "Batak tips that work: count your tricks before bidding, pick the right trump, push the auction wisely, stop the bidder, and play partners Batak well.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Good Batak starts with an honest trick count: give yourself a trick for each **Ace**, each **King with an Ace or another card beside it**, each **high trump**, and one more for **every trump past the fifth**. Bid only what you can count, and pick as trumps the suit with the **most cards and the highest ones**. When someone else wins the auction, **work with the other players to make them go down**: hold your Aces for their suits and trump their winners.",
  sections: [
    {
      heading: "1. Count your tricks before you bid",
      blocks: [
        {
          type: "p",
          text: "Imagine your best suit as trumps and count the cards that will almost surely win:",
        },
        {
          type: "table",
          head: ["Holding", "Tricks"],
          rows: [
            ["An Ace outside trumps", "1"],
            ["A King with the Ace, or with one more card", "1 (with A), about ½ (guarded)"],
            ["Ace, King, Queen of trumps", "1 each"],
            ["Each trump past the fifth", "1"],
            ["A void (no cards) in a side suit", "about 1, if you have trumps to spare"],
          ],
          caption: "A rough Batak trick count. Round down.",
        },
        {
          type: "tip",
          text: "Going down costs your whole bid, while a cautious bid that you beat still scores every trick you take. When in doubt, bid one less.",
        },
      ],
    },
    {
      heading: "2. Choose trumps by length, then strength",
      blocks: [
        {
          type: "p",
          text: "Six small trumps usually beat four big ones: length means you keep trumping long after the others run out. If two suits are the same length, pick the one with the higher cards. And remember the other players must trump when they can't follow, so a long trump suit also forces them to waste their own trumps.",
        },
      ],
    },
    {
      heading: "3. Use the 'play higher' rule",
      blocks: [
        {
          type: "p",
          text: "Because players must play higher when they can, leading a **low card** in a suit forces the others to spend their high cards. Leading your **Ace** first, on the other hand, lets everyone keep theirs. Lead low from long suits to pull out the opponents' honours, then cash your winners.",
        },
      ],
    },
    {
      heading: "4. Draw trumps early when you're the bidder",
      blocks: [
        {
          type: "p",
          text: "Once trumps are broken, lead them to take the other players' trumps away. After that, your Aces and Kings in side suits are safe from being trumped. Count trumps as they fall: there are 13, and you should know when yours are the only ones left.",
        },
      ],
    },
    {
      heading: "5. When you're not the bidder, gang up",
      blocks: [
        {
          type: "p",
          text: "In auction Batak, every player except the bidder gains when the bidder goes down. Keep your Aces for the bidder's side suits, trump their winners when you can, and avoid leading the suits they're strong in. Each trick you take is also a point for you.",
        },
      ],
    },
    {
      heading: "6. Push the auction carefully",
      blocks: [
        {
          type: "p",
          text: "Raising someone's bid by one forces them to go higher or let you take it. It's a fine move when your own count is close, and a dangerous one when it isn't: the dealer who is forced to take it at the minimum often goes down. Late in a game, if you're far ahead, simply passing and collecting your own tricks is often enough.",
        },
      ],
    },
    {
      heading: "7. Partners Batak: count both hands",
      blocks: [
        {
          type: "p",
          text: "In partners Batak your tricks and your partner's count together, so the minimum bid of 7 is a team target. Listen to your partner's bid: if Hops bids high, your Aces are part of his count. Don't win tricks your partner is already winning; throw a low card and keep your high ones for later.",
        },
        {
          type: "p",
          text: "Practise all of this in [Batak on GameLake](/games/batak/): **Teach me** suggests a bid, a trump or a card and says why. For the rules, see [how to play Batak](/guides/how-to-play-batak/).",
        },
      ],
    },
  ],
  faq: [
    [
      "How do you know how much to bid in Batak?",
      "Count Aces, guarded Kings, high trumps and one trick for each trump beyond the fifth, then bid that number or one less.",
    ],
    [
      "Which suit should be trumps in Batak?",
      "Your longest suit, and if two are equally long, the one with the higher cards.",
    ],
    [
      "How do you make the bidder go down in Batak?",
      "Keep your Aces for the bidder's side suits, trump their winners when you're out of the suit, and don't lead into their strongest suit.",
    ],
    [
      "Is it better to lead high or low in Batak?",
      "Often low: the play-higher rule makes the others use their big cards, and your own high cards win later.",
    ],
  ],
  related: ["how-to-play-batak", "spades-strategy", "hearts-strategy"],
};

export default article;
