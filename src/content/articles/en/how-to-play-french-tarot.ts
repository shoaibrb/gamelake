import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026). Ahrefs 28 Nov 2026: US french tarot 800 KD 19, how to play
// french tarot 70; the French translation (regles-du-tarot) is the one France searches: regle tarot 1.6K KD 3, tarot regle 1.0K,
// regle du tarot 700, comment compter les points au tarot 400 KD 2. Card ids as in tarot/engine.ts.
const article: Article = {
  slug: "how-to-play-french-tarot",
  game: "tarot",
  title: "How to Play French Tarot: Rules, Bidding and Scoring",
  seoTitle: "How to Play French Tarot: Rules and Scoring | GameLake",
  description: "French Tarot card game rules: the 78 cards, the oudlers, bidding Petite to Garde contre, the dog, trumping, handfuls and how to count the points.",
  published: "2026-11-28",
  updated: "2026-11-28",
  answer:
    "French Tarot is a **trick-taking card game** for 3 to 5 players with a 78-card deck: four suits with a Knight, **21 trumps** and the **Excuse**. One player, the **taker**, bids a contract and plays alone against the others. The taker must win a number of card points that depends on how many **oudlers** (the 1 and 21 of trumps and the Excuse) they capture: **56 with none, 51 with one, 41 with two and 36 with all three**.",
  sections: [
    {
      heading: "The cards",
      blocks: [
        { type: "p", text: "Each of the four suits has 14 cards: 1 to 10, then Jack, Knight, Queen and King. On top come 21 trumps, numbered 1 to 21, which beat every suit card, and the Excuse, a card of its own marked with a star." },
        { type: "p", text: "Three cards matter most: the **1 of trumps** (the Petit), the **21 of trumps** and the **Excuse**. Together they are the oudlers, and the more of them the taker wins, the fewer points they need." },
        { type: "diagram", diagram: { kind: "tarot", rows: [[56, 76, 77], [27, 26, 25, 24, 18]], labels: ["Oudlers", "A suit"], ring: [56, 76, 77] }, alt: "The 1 and 21 of trumps and the Excuse, then the King, Queen, Knight, Jack and 5 of hearts.", caption: "The three oudlers, and the face cards of a suit." },
      ],
    },
    {
      heading: "Dealing and the dog",
      blocks: [
        { type: "p", text: "Everyone gets the same number of cards: 24 with 3 players, 18 with 4 and 15 with 5. The rest (6 cards, or 3 with 5 players) go face down in the middle: the **dog** (le chien)." },
        { type: "p", text: "A player dealt the 1 of trumps as their only trump (the Excuse doesn't count) has a **petit sec**: the cards are dealt again." },
      ],
    },
    {
      heading: "Bidding",
      blocks: [
        { type: "p", text: "Starting to the dealer's right, each player bids once, higher than the bid before, or passes. If everyone passes, the next dealer deals a new hand." },
        { type: "ul", items: ["**Petite** (×1): the taker shows the dog, adds it to their hand and puts the same number of cards aside.", "**Garde** (×2): the same, worth twice as much.", "**Garde sans** (×4): the dog is not seen; it still counts for the taker at the end.", "**Garde contre** (×6): the dog goes to the defence, unseen."] },
        { type: "p", text: "The cards the taker puts aside (the écart) may not be Kings or oudlers, and trumps only when nothing else is left. With 5 players the taker then **calls a King**; whoever holds it is their secret partner." },
      ],
    },
    {
      heading: "Playing the tricks",
      blocks: [
        { type: "p", text: "The player to the dealer's right leads the first trick; play goes counter-clockwise and the winner of each trick leads the next." },
        { type: "ul", items: ["Follow the suit led if you can.", "Without that suit you **must trump**, and trump higher than the trumps already in the trick if you can.", "With no trumps either, play any card.", "When trumps are led, play a higher trump if you can."] },
        { type: "p", text: "The **Excuse** can be played on any trick instead of following. It never wins the trick: its owner keeps it and gives the other side a low card (half a point) in exchange." },
        { type: "diagram", diagram: { kind: "tarot", rows: [[23, 62, 27, 70]], ring: [70] }, alt: "A trick: 10 of hearts led, trumped with the 7, a King of hearts, then the 15 of trumps wins.", caption: "No hearts left? Trump, and over-trump if you can: the 15 takes it." },
      ],
    },
    {
      heading: "Handfuls and the Petit at the end",
      blocks: [
        { type: "p", text: "A player with many trumps may show them with their first card: a **handful** (poignée). With 4 players a single handful is 10 trumps, a double 13 and a triple 15 (3 players: 13, 15, 18; 5 players: 8, 10, 13). It is worth 20, 30 or 40 points to the side that wins the deal." },
        { type: "p", text: "Winning the **last trick with the 1 of trumps** is the **petit au bout**: 10 points times the contract, to that side." },
      ],
    },
    {
      heading: "Counting the points",
      blocks: [
        { type: "ul", items: ["Oudlers and Kings: 4.5 points each.", "Queens: 3.5.", "Knights: 2.5.", "Jacks: 1.5.", "Every other card: 0.5. The deck holds 91 points."] },
        { type: "p", text: "The taker counts the points in their tricks and the écart. With 0, 1, 2 or 3 oudlers they need 56, 51, 41 or 36. The deal is worth **25 points plus the difference**, times the contract, plus the petit au bout and any handful." },
        { type: "p", text: "Example with 4 players: a Garde with two oudlers needs 41; the taker makes 47, so the deal is (25 + 6) × 2 = 62. Each defender loses 62 and the taker wins 3 × 62 = 186. Had the taker made 35, each defender would have won (25 + 6) × 2 instead." },
        { type: "p", text: "A **slam** (every trick to one side) adds 200 points." },
      ],
    },
  ],
  faq: [
    ["Is French Tarot the fortune-telling tarot?", "No. It uses a tarot deck, but French Tarot is a card game for 3 to 5 players, played in France for centuries. Nobody reads the future."],
    ["How many players is French Tarot for?", "3, 4 or 5. Four is the classic game; with five the taker calls a King and plays with a secret partner."],
    ["What are the oudlers?", "The 1 of trumps, the 21 of trumps and the Excuse. They are worth 4.5 points each and lower the points the taker needs."],
    ["Can I play French Tarot online free?", "Yes: GameLake's French Tarot plays 3, 4 or 5 players against Hops at three levels, or online with friends, with no sign-up."],
  ],
  related: [],
};

export default article;
