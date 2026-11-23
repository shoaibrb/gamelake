import type { Article } from "../types";

// Source for the Japanese guide only (noEn): Ahrefs JP 21 Nov 2026 大富豪 ルール 6.0K KD 1 (+ルール 一覧 2.0K, ローカルルール 800,
// 革命 800); US president card game rules 400, below the 900 rule, so the English page is not published. Card ids as in daifugo/engine.ts.
const article: Article = {
  slug: "president-card-game-rules",
  game: "daifugo",
  noEn: true,
  title: "President Card Game Rules: Revolution, 8 Cut and the Card Swap",
  seoTitle: "President Card Game Rules | GameLake",
  description: "President (Daifugō) rules: card order, singles, sets and runs, passing, the 8 cut, revolutions, the Joker, the card swap and common house rules.",
  published: "2026-11-21",
  updated: "2026-11-21",
  answer:
    "In President (Daifugō) you try to **get rid of all your cards first**. Each player must beat the last play with the **same shape** (single, set or run) and a **higher rank**, or pass. **3 is lowest and 2 highest**, the **Joker** is wild, an **8 clears the table**, and **four of a kind starts a revolution** that turns the order upside down.",
  sections: [
    {
      heading: "Card order",
      blocks: [
        { type: "p", text: "From weakest to strongest: 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K, A, 2. The Joker beats everything when played alone and can stand in for any card in a set or run." },
        { type: "diagram", diagram: { kind: "daifugo", rows: [[0, 7, 15, 31, 35, 43, 46, 48, 52]] }, alt: "Cards from 3 up to 2 and the Joker, weakest on the left.", caption: "Weakest on the left, strongest on the right." },
      ],
    },
    {
      heading: "What you can play",
      blocks: [
        { type: "ul", items: ["**Single:** one card.", "**Set:** 2 to 4 cards of the same rank.", "**Run:** 3 or more cards in a row of one suit."] },
        { type: "diagram", diagram: { kind: "daifugo", rows: [[28, 31], [9, 13, 17]], labels: ["Set", "Run"] }, alt: "A pair of tens, and a run of 5, 6 and 7 of hearts.", caption: "A pair, and a run of three hearts." },
        { type: "p", text: "The next player must play the same shape and size with a higher rank, or pass. When everyone else has passed, the table clears and the last player to play leads anything." },
      ],
    },
    {
      heading: "The special rules",
      blocks: [
        { type: "ul", items: ["**8 cut:** any play with an 8 clears the table at once, and the same player leads again.", "**Revolution:** playing four of a kind reverses the order until the next revolution: 3 becomes strongest and 2 weakest.", "**Spade 3:** a lone 3 of spades beats a lone Joker."] },
        { type: "diagram", diagram: { kind: "daifugo", rows: [[24, 25, 26, 27]], ring: [24, 25, 26, 27] }, alt: "Four nines, ringed.", caption: "Four of a kind: a revolution." },
      ],
    },
    {
      heading: "Ranks and the card swap",
      blocks: [
        { type: "p", text: "The first player out is the President, then the Vice-President, the Poor and the Pauper. From the second game, the Pauper gives their 2 best cards to the President and receives 2 of the President's choice; the Poor and the Vice-President swap 1." },
      ],
    },
  ],
  faq: [
    ["Who starts in President?", "In the first game, the holder of the 3 of diamonds. Later games start with the Pauper."],
    ["Can you pass even if you can play?", "Yes. Passing is always allowed when there are cards on the table."],
  ],
  related: [],
};

export default article;
