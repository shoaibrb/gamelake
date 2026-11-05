import type { Article } from "../types";

const article: Article = {
  slug: "how-to-play-batak",
  game: "batak",
  title: "How to Play Batak: Rules of Auction Batak",
  seoTitle: "How to Play Batak: Auction and Partners Rules | GameLake",
  description:
    "Batak rules: the deal, the auction (ihale), naming trumps, following suit and playing higher, breaking trumps, scoring, going down and partners Batak.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "Batak is a Turkish trick-taking card game for **four players** with a 52-card deck. After the deal (13 cards each) comes an **auction**: players bid how many tricks they'll take, at least 4. The highest bidder **names trumps** and leads. You must **follow suit and play higher** if you can; with none of the suit you must **trump**. Every trick is worth 1 point. The bidder who makes the bid scores their tricks; one who falls short **loses the bid** (batar).",
  sections: [
    {
      heading: "Players and cards",
      blocks: [
        {
          type: "p",
          text: "Batak uses a standard **52-card deck** (Ace high) and **four players**. In **auction Batak** (ihaleli batak) everyone plays for themselves; in **partners Batak** (eşli batak) the players sitting across from each other form a team. Play goes round to the **right** (counter-clockwise), as is usual in Turkey.",
        },
        {
          type: "p",
          text: "You can try every rule below in [Batak on GameLake](/games/batak/), against Hops the turtle and his pond friends Shelly and Pip.",
        },
      ],
    },
    {
      heading: "The deal",
      blocks: [
        {
          type: "p",
          text: "Shuffle and deal all 52 cards so each player has **13**. The deal moves to the right after each hand.",
        },
      ],
    },
    {
      heading: "The auction (ihale)",
      blocks: [
        {
          type: "p",
          text: "Starting with the player to the dealer's right, each player either **bids** a number of tricks or **passes**. Each bid must be **higher than the last**. The minimum bid is **4** (7 in partners Batak) and the maximum is 13. A player who passes is out of the auction for this hand.",
        },
        {
          type: "ul",
          items: [
            "The auction ends when everyone else has passed (or someone bids 13).",
            "If the first three players pass, the **dealer must take it** at the minimum or more.",
            "The winner of the auction is the **bidder** (ihaleyi alan).",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            tags: ["5", "pass", "6", "pass"],
            hand: ["As", "Ks", "Qs", "9s", "6s", "4s", "Ah", "Jh", "5h", "Kd", "8d", "3c", "2c"],
            ring: ["As", "Ks", "Qs", "Ah", "Kd"],
          },
          alt: "The card table with the bids: you 5, Pip pass, Hops 6, Shelly pass. Your hand: Ace, King, Queen, 9, 6 and 4 of spades, Ace, Jack and 5 of hearts, King and 8 of diamonds, 3 and 2 of clubs, with the top spades, the Ace of hearts and the King of diamonds ringed in lime.",
          caption: "Six spades with the top three: a strong hand for spades as trumps. Hops has bid 6; you can raise to 7 or pass.",
        },
      ],
    },
    {
      heading: "Naming trumps (koz)",
      blocks: [
        {
          type: "p",
          text: "The bidder names the **trump suit** (koz) and **leads the first trick**. Choose the suit where you have the most cards and the highest ones: trumps win any trick they're played on.",
        },
      ],
    },
    {
      heading: "Playing the tricks",
      blocks: [
        {
          type: "p",
          text: "Batak has stricter rules than most trick-taking games:",
        },
        {
          type: "ol",
          items: [
            "**Follow suit.** If you have a card of the suit led, you must play it.",
            "**Play higher if you can.** If you can beat the highest card of that suit already in the trick, you must (yükseltme zorunluluğu).",
            "**No card of the suit? Trump.** You must play a trump, and a higher trump than any already in the trick if you can.",
            "**No suit and no trumps?** Then you may play any card.",
          ],
        },
        {
          type: "p",
          text: "The trick is won by the **highest trump**, or if there's no trump in it, by the **highest card of the suit led**. The winner leads the next trick.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            trick: ["Kh", "2s", "Qh", "9h"],
            lead: 3,
            winner: 1,
            ring: ["2s"],
          },
          alt: "A trick with spades as trumps. Shelly on the right led the 9 of hearts, you played the King of hearts, Hops at the top the Queen of hearts, and Pip on the left, out of hearts, trumped with the 2 of spades, ringed in lime. An arrow points to Pip.",
          caption: "Spades are trumps. Pip has no hearts, so he must trump: even the 2 of spades beats your King.",
        },
      ],
    },
    {
      heading: "Breaking trumps",
      blocks: [
        {
          type: "p",
          text: "Trumps **can't be led** until a trump has been played on another suit (koz kırılmadan koz açılmaz). Once trumps are broken, anyone may lead them. A player holding nothing but trumps may lead one at any time.",
        },
      ],
    },
    {
      heading: "Scoring and going down (batmak)",
      blocks: [
        {
          type: "table",
          head: ["Player", "Took", "Score"],
          rows: [
            ["Bidder (bid 6)", "7 tricks", "+7"],
            ["Bidder (bid 6)", "5 tricks", "−6 (batar)"],
            ["Other players", "any", "+1 per trick"],
          ],
          caption: "Every trick is worth 1 point. The bidder must reach the bid or lose it.",
        },
        {
          type: "p",
          text: "A game is a set number of hands (on GameLake 3, 5 or 10). The player with the **highest total** wins; a tie at the top plays one more hand.",
        },
      ],
    },
    {
      heading: "Partners Batak (eşli batak)",
      blocks: [
        {
          type: "p",
          text: "In partners Batak, the players across from each other are a team and their tricks **count together**, for the bid too. The minimum bid is **7**. Everything else is the same. On GameLake you play partners Batak with Hops across from you, against Shelly and Pip.",
        },
        {
          type: "p",
          text: "Ready to bid better? Read our [Batak strategy guide](/guides/batak-strategy/), or [play Batak](/games/batak/) and press **Teach me** for Hops' advice on every bid and card.",
        },
      ],
    },
  ],
  faq: [
    [
      "How many cards does each player get in Batak?",
      "Thirteen. The whole 52-card deck is dealt between four players.",
    ],
    [
      "What is the minimum bid in Batak?",
      "Four in auction Batak and seven in partners Batak. If everyone passes, the dealer must take it at the minimum.",
    ],
    [
      "Do you have to play a higher card in Batak?",
      "Yes. If you can beat the highest card of the suit led that's already in the trick, you must. The same goes for trumps.",
    ],
    [
      "Can you lead trumps in Batak?",
      "Not until trumps are broken, meaning someone has trumped another suit. If you hold only trumps, you may lead one.",
    ],
    [
      "What happens if the bidder doesn't make the bid?",
      "They go down (batar) and lose as many points as they bid. The other players still score the tricks they took.",
    ],
    [
      "What is the difference between auction Batak and partners Batak?",
      "In auction Batak everyone plays alone and the minimum bid is 4. In partners Batak, players across from each other are a team, their tricks count together, and the minimum bid is 7.",
    ],
  ],
  related: ["batak-strategy", "how-to-play-spades", "how-to-play-hearts", "spades-strategy"],
};

export default article;
