import type { Article } from "../types";

// Source for the Japanese guide only (noEn): Ahrefs JP 21 Nov 2026 花札 ルール 7.0K KD 8 (+花札ルール 1.2K); US hanafuda rules 150,
// how to play hanafuda 250, below the 900 rule, so the English page is not published.
const article: Article = {
  slug: "hanafuda-rules",
  game: "koikoi",
  noEn: true,
  title: "Hanafuda Rules: How to Play Koi-Koi, Step by Step",
  seoTitle: "Hanafuda Rules: How to Play Koi-Koi | GameLake",
  description: "Hanafuda rules for Koi-Koi: the deal, matching cards by month, turning the pile, scoring sets, and the choice between stopping and calling koi-koi.",
  published: "2026-11-21",
  updated: "2026-11-21",
  answer:
    "In Koi-Koi each player gets **8 cards** and **8 lie face up** on the table. On your turn you **play a card** and take a table card of the **same month**, then **turn the top card of the pile** and do the same. When the cards you have taken make a **scoring set (yaku)**, you choose: **stop** and score now, or call **koi-koi** and play on for more.",
  sections: [
    {
      heading: "1. The deal",
      blocks: [
        {
          type: "p",
          text: "Use the 48-card deck. The dealer gives **8 cards** to each player and lays **8 cards face up** on the table; the rest is the pile, face down. If all four cards of one month land on the table, the cards are dealt again. The dealer plays first.",
        },
      ],
    },
    {
      heading: "2. A turn: play a card, then turn the pile",
      blocks: [
        {
          type: "ol",
          items: [
            "Play one card from your hand. If a table card shows the **same month**, take both cards. If **two** table cards match, choose one. If **three** match, take all four.",
            "If nothing matches, your card stays on the table.",
            "Turn over the top card of the pile and do the same with it: take a match, or leave it on the table.",
            "The cards you take sit face up in front of you, where both players can see them.",
          ],
        },
        {
          type: "diagram",
          diagram: { kind: "hanafuda", rows: [[2], [0, 15, 37]], labels: ["Hand", "Table"], ring: [2, 0] },
          alt: "A pine card from the hand matches the pine crane on the table.",
          caption: "A January (pine) card from your hand takes the January crane from the table.",
        },
      ],
    },
    {
      heading: "3. Scoring sets (yaku)",
      blocks: [
        {
          type: "p",
          text: "Points come only from sets made with the cards you have taken. The biggest is **Five Brights** (10 points); the most common are **5 animals**, **5 ribbons** and **10 plains** (1 point each, plus 1 for every extra card). The full list of sets and their points is in the yaku guide.",
        },
        {
          type: "diagram",
          diagram: { kind: "hanafuda", rows: [[1, 5, 9]], ring: [1, 5, 9] },
          alt: "The three red poem ribbons of January, February and March.",
          caption: "The three red poem ribbons: a 5-point set.",
        },
      ],
    },
    {
      heading: "4. Stop or koi-koi",
      blocks: [
        {
          type: "p",
          text: "When a turn gives you a **new or bigger set**, you decide. **Stop** ends the month and you score your sets. **Koi-koi** means you play on, hoping for more, but if the other player makes a set and stops first, **you score nothing** that month and they score double.",
        },
        {
          type: "ul",
          items: [
            "A score of **7 points or more** counts **double**.",
            "If both hands run out and nobody has stopped, nobody scores that month.",
            "The winner of a month deals the next one. A match is usually 12 months (GameLake also offers 3 or 6).",
          ],
        },
        {
          type: "tip",
          text: "Call koi-koi when your score is small and the other player's taken cards are far from any set. Stop when they need just one more card.",
        },
      ],
    },
  ],
  faq: [
    ["How many cards do you deal in Koi-Koi?", "8 to each player and 8 face up on the table. The remaining 24 cards form the pile."],
    ["What happens if two table cards match?", "You choose which one to take. If three match, you take all of them."],
    ["What does koi-koi mean?", "It means \"come on\": you keep playing for a bigger score. If the other player scores first, you get nothing that month."],
    ["Can you play hanafuda with three people?", "Yes, with other games such as hana-awase. Koi-Koi itself is for two players."],
  ],
  related: ["hanafuda-yaku", "hanafuda-cards"],
};

export default article;
