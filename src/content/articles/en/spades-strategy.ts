import type { Article } from "../types";

const article: Article = {
  slug: "spades-strategy",
  game: "spades",
  title: "Spades Strategy: How to Bid and Win More Hands",
  seoTitle: "Spades Strategy: How to Bid in Spades and Win | GameLake",
  description:
    "Spades strategy that works: how to count tricks and bid, when to bid Nil, covering your partner's Nil, avoiding bags, and setting the other team.",
  published: "2026-11-05",
  updated: "2026-11-05",
  answer:
    "To bid well in Spades, **count your sure tricks**: Aces, Kings with at least one other card of the suit, and high spades, then add about one trick for a long spade suit or a void you can trump. **Bid slightly low rather than high**, since being set costs 10 points a trick while a spare trick costs only a bag. In play, **take your contract first, then stop winning tricks**, and work with your partner to set the other team when they bid high.",
  sections: [
    {
      heading: "Counting tricks before you bid",
      blocks: [
        {
          type: "p",
          text: "Good Spades starts with an honest count. Go through your hand suit by suit and give yourself a trick for each card that will almost certainly win:",
        },
        {
          type: "table",
          head: ["Holding", "Tricks", "Why"],
          rows: [
            ["Ace (non-spade)", "1", "Wins the first round of the suit, unless someone is void and trumps it"],
            ["King with 1+ others", "½ – 1", "Wins if the Ace is gone or played before it"],
            ["Bare King (alone)", "0 – ½", "Easily caught by the Ace"],
            ["Queen with 2+ others", "½", "Only after the Ace and King have gone"],
            ["Ace / King of spades", "1 each", "Spades can't be trumped"],
            ["Each spade past the 4th", "about 1", "Long spades win late when the others run out"],
            ["Void (no cards) in a suit", "about 1", "If you have a spade to spare when it's led"],
          ],
          caption: "A rough trick count. Add the halves, then round down.",
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            hand: ["Ks", "Js", "9s", "7s", "5s", "3s", "Ad", "Kd", "4d", "Qh", "8h", "6h", "2h"],
            ring: ["Ks", "Ad", "Kd"],
            warn: ["Qh"],
          },
          alt: "Your hand: King, Jack, 9, 7, 5 and 3 of spades, Ace, King and 4 of diamonds, Queen, 8, 6 and 2 of hearts, and no clubs. The King of spades and the Ace and King of diamonds are ringed in lime; the Queen of hearts in orange.",
          caption: "Ace and King of diamonds (2), King of spades (1), six spades with no clubs to follow (about 1–2 more). A bid of 4 is safe; the Queen of hearts probably won't win.",
        },
        {
          type: "tip",
          text: "Don't count the same spades twice. If you're counting a void in clubs as a trick, that trump has to come from somewhere: six spades can cover a void and still win length tricks, two spades can't.",
        },
      ],
    },
    {
      heading: "Bidding with your partner",
      blocks: [
        {
          type: "p",
          text: "Your bid and your partner's are added together, so listen before you speak. If your partner has already bid 5 and you have a borderline hand, the safe choice is the lower number: your team needs only enough tricks between you. If the other team has bid high, there are fewer tricks to go round, and your soft tricks (Queens, unguarded Kings) are less likely to win.",
        },
        {
          type: "ul",
          items: [
            "The four bids usually add up to 10–12. If they add up to 13 or more, someone will be set; play tight.",
            "If they add up to 9 or less, plenty of tricks are spare and **bags** are on the way. Plan to duck.",
            "Bidding last is an advantage: you know everyone else's count and can shade your bid to fit.",
          ],
        },
      ],
    },
    {
      heading: "When to bid Nil",
      blocks: [
        {
          type: "p",
          text: "A Nil (+100 or −100) is worth as much as a 10-trick contract, so it's a great bid with the right cards. Look for:",
        },
        {
          type: "ul",
          items: [
            "**No Aces and no Kings**, and no Queen of spades without small spades to protect it.",
            "**Few spades**, and all of them low (2, 3, 4). High spades will be forced to win.",
            "**Low cards in long suits.** A suit like 2-4-7-9 lets you play under almost anyone.",
            "**A partner who can cover**: if your partner bids high, they can win the tricks you're afraid of.",
          ],
        },
        {
          type: "diagram",
          diagram: {
            kind: "hearts",
            seats: "spades",
            hand: ["3s", "2s", "9d", "6d", "4d", "2d", "Jc", "8c", "5c", "3c", "7h", "5h", "2h"],
            ring: ["3s", "2s", "2d", "3c", "2h"],
            warn: ["Jc"],
          },
          alt: "A Nil hand: 3 and 2 of spades, 9, 6, 4 and 2 of diamonds, Jack, 8, 5 and 3 of clubs, 7, 5 and 2 of hearts. The low cards are ringed in lime; the Jack of clubs is ringed in orange.",
          caption: "A good Nil: two tiny spades, low cards everywhere. The Jack of clubs is the only worry, so throw it the first time you can't follow suit.",
        },
        {
          type: "p",
          text: "Playing a Nil: **get rid of your highest cards early**, the first time you can't follow suit. Late in the hand, when everyone is out of cards, a stranded Jack is very hard to lose.",
        },
      ],
    },
    {
      heading: "Covering your partner's Nil",
      blocks: [
        {
          type: "p",
          text: "When your partner bids Nil, your job changes: you're now protecting them as well as making your own bid. **Play high on tricks where your partner might be forced to win.** If a suit is led and your partner plays after you, put your King or Ace on it so their card can slip underneath.",
        },
        {
          type: "p",
          text: "Lead your partner's short suits so they can throw away dangerous high cards, and if you have a void, trump early to take over tricks. The other team will be trying to **bust the Nil** by leading low cards your partner can't get under.",
        },
      ],
    },
    {
      heading: "Avoiding bags",
      blocks: [
        {
          type: "p",
          text: "Every 10 bags cost 100 points, which is a whole hand's work. Once your contract is safe, **stop winning**: play your lowest card in each suit, and throw away high cards when you can't follow. Count tricks as you go: if your team has its 7 and three tricks are left, every extra one is a bag.",
        },
        {
          type: "tip",
          text: "Late in a close game, bags can be a weapon. If the other team is on 7 or 8 bags, letting them win harmless extra tricks can push them over 10 and cost them 100 points.",
        },
      ],
    },
    {
      heading: "Setting the other team",
      blocks: [
        {
          type: "p",
          text: "When the other team bids aggressively, a set (−10 per trick bid) can be worth more than your own contract. Signs it's on: their bids add up to 7 or more, and you hold stoppers in their long suits.",
        },
        {
          type: "ul",
          items: [
            "**Keep your high spades** to trump their winners rather than leading them out.",
            "**Lead the suit they're short in** only when you want them to waste trumps.",
            "**Win the trick with the cheapest card** that does the job, so your partner keeps their high cards for later.",
            "If you're about to be set yourself, at least make sure they're set too.",
          ],
        },
      ],
    },
    {
      heading: "Card-play habits that win tricks",
      blocks: [
        {
          type: "ul",
          items: [
            "**Second hand low, third hand high.** If you play second, keep your high card back; if you play third, play high to beat the leader or force out a higher card.",
            "**Don't play over your partner's winner.** If Hops' Ace is already winning, play low and save your King.",
            "**Lead from strength**, cashing Aces early before someone runs out of the suit and trumps them.",
            "**Remember the spades.** There are 13. Once you've counted the ones played, you'll know when your last spade is the boss.",
          ],
        },
        {
          type: "p",
          text: "Practise all of this against Hops in [Spades on GameLake](/games/spades/): press **Teach me** and he'll suggest a bid or a card and explain why. For the rules or scoring, see [how to play Spades](/guides/how-to-play-spades/) and [Spades scoring explained](/guides/spades-scoring/).",
        },
      ],
    },
  ],
  faq: [
    [
      "How do you know what to bid in Spades?",
      "Count the cards that will almost surely win: Aces, guarded Kings, high spades, plus about one trick for a long spade suit or a suit you can trump. Then round down.",
    ],
    [
      "Is it better to overbid or underbid in Spades?",
      "Underbid by a little. Missing your bid costs 10 points per trick bid, while one spare trick costs only a bag.",
    ],
    [
      "When should you bid Nil in Spades?",
      "With no Aces or Kings, two or three low spades at most, and low cards in your long suits. A partner with a strong hand who can cover you makes it safer.",
    ],
    [
      "How do you avoid bags in Spades?",
      "Bid accurately, and once your contract is made, play your lowest cards and throw your high ones so the other team wins the rest.",
    ],
    [
      "Should you lead spades in Spades?",
      "Once they're broken, leading spades is good when your team holds most of them: it pulls the other team's trumps so your side suits win.",
    ],
  ],
  related: ["how-to-play-spades", "spades-scoring", "hearts-strategy", "shooting-the-moon-hearts"],
};

export default article;
