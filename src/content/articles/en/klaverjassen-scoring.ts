import type { Article } from "../types";

const article: Article = {
  slug: "klaverjassen-scoring",
  game: "klaverjassen",
  title: "Klaverjassen Scoring: Card Points, Roem, Nat and Pit",
  seoTitle: "Klaverjassen Scoring: Points, Roem, Nat and Pit | GameLake",
  description:
    "How to count points in Klaverjassen: card values, the last trick, every kind of roem, when the players go nat, what a pit is worth, with worked examples.",
  published: "2026-11-16",
  updated: "2026-11-16",
  answer:
    "In Klaverjassen the cards are worth **162 points** per deal (152 in the cards plus 10 for the last trick). On top of that comes **roem**: 20 for three in a row, 50 for four in a row, 20 for stuk, 100 for four of a kind and 200 for four Jacks. The team that chose trumps must score **more than half** of all points and roem, or it is **nat** and the other team scores everything. All 8 tricks is a **pit**: 100 roem extra.",
  sections: [
    {
      heading: "Card points",
      blocks: [
        {
          type: "ul",
          items: [
            "**Trumps:** Jack 20, 9 14, Ace 11, 10 10, King 4, Queen 3, 8 and 7 nothing (62 in all).",
            "**Each other suit:** Ace 11, 10 10, King 4, Queen 3, Jack 2, 9, 8 and 7 nothing (30 per suit, 90 for three).",
            "**Last trick:** +10 for whoever wins it.",
          ],
        },
        {
          type: "p",
          text: "That makes 62 + 90 + 10 = **162 points** in every deal. When you count one team's tricks, the other team has 162 minus that.",
        },
      ],
    },
    {
      heading: "Roem",
      blocks: [
        {
          type: "p",
          text: "Roem is scored for combinations that end up **in one trick**, by the team that wins the trick, whoever played the cards. Runs use the natural order 7 8 9 10 J Q K A, in one suit.",
        },
        {
          type: "ul",
          items: [
            "**Three in a row** (e.g. 8 9 10 of spades): 20.",
            "**Four in a row** (e.g. J Q K A of clubs): 50.",
            "**Stuk**, the King and Queen of trumps in the same trick: 20, also on top of a run (J Q K of trumps is 20 + 20).",
            "**Four Aces, Tens, Kings or Queens:** 100. **Four Jacks:** 200. Four 9s, 8s or 7s score nothing.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "hearts", seats: "spades", trick: ["Qc", "Jc", "Ac", "Kc"], lead: 1, winner: 2, ring: ["Ac"] },
          alt: "A trick with the Jack, Queen, King and Ace of clubs. Hops at the top played the Ace and wins it.",
          caption: "Clubs are trumps: Jack, Queen, King and Ace of clubs in one trick are four in a row (50) plus stuk (20). Hops wins the trick, so your team gets 70 roem.",
        },
      ],
    },
    {
      heading: "Nat: when the players fall short",
      blocks: [
        {
          type: "p",
          text: "At the end of the deal, add each team's card points and roem. The team that chose trumps must have **more** than the other team. If it has the same or less, it is **nat**: it scores 0, and the defenders score all 162 card points plus all the roem made by both teams.",
        },
        {
          type: "ul",
          items: [
            "**Made it:** the players take 96 card points and 20 roem (116), the defenders 66. Score: 116 to 66.",
            "**Nat:** the players take 70 card points and 20 roem (90), the defenders 92 and nothing more (92). 90 is not more than 92, so the defenders score 162 + 20 = 182, the players 0.",
          ],
        },
      ],
    },
    {
      heading: "Pit: all eight tricks",
      blocks: [
        {
          type: "p",
          text: "A team that wins all 8 tricks makes a **pit** (also called *mars*): it scores the full 162 plus 100 roem, plus any other roem it made. The defenders can make a pit too, which is a nat for the players as well.",
        },
      ],
    },
    {
      heading: "Keeping score",
      blocks: [
        {
          type: "p",
          text: "Write each deal on the score pad in two columns, *Wij* (us) and *Zij* (them), with the roem often written in a second colour under the points. After 16 deals, add both columns: the higher total wins. In the [GameLake Klaverjassen game](/games/klaverjassen/) the score pad keeps itself: tap the score to see every deal.",
        },
      ],
    },
  ],
  faq: [
    ["How many points are there in Klaverjassen?", "162 per deal: 152 in the cards and 10 for the last trick. Roem comes on top of that."],
    ["Who gets the roem in a trick?", "The team that wins the trick, no matter who played the cards that make the roem."],
    ["Is a tie nat?", "Yes. The players must score more than the defenders; with an equal score they are nat."],
    ["What is the 10 for the last trick?", "Whoever wins the eighth trick scores 10 extra points. It is part of the 162."],
  ],
  related: ["how-to-play-klaverjassen", "belote-scoring"],
};

export default article;
