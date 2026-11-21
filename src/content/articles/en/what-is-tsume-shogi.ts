import type { Article } from "../types";

// Source for the Japanese guide only (noEn): Ahrefs JP 21 Nov 2026 詰将棋 とは 1.0K (詰将棋 10K KD 4 is the game page).
const article: Article = {
  slug: "what-is-tsume-shogi",
  game: "shogi",
  noEn: true,
  title: "What Is Tsume Shogi? Rules and How to Solve Mate Puzzles",
  seoTitle: "What Is Tsume Shogi? | GameLake",
  description:
    "Tsume shogi are shogi mate puzzles: the attacker checks every move, the defender holds all other pieces. Rules, move counting and solving tips.",
  published: "2026-11-21",
  updated: "2026-11-21",
  answer:
    "**Tsume shogi** is a shogi puzzle: **checkmate the king giving check every move**, in a set number of moves (1, 3, 5…). The defender holds **every remaining piece** and plays the longest defence; the solution is unique.",
  sections: [
    {
      heading: "The rules",
      blocks: [
        {
          type: "ul",
          items: [
            "The attacker must give check every move.",
            "The defender holds all pieces not on the board or in the attacker's hand.",
            "The move count includes both sides' moves, so it is always odd.",
            "The solution is unique.",
          ],
        },
      ],
    },
  ],
  faq: [["Why are tsume always an odd number of moves?", "They start and end with the attacker's check."]],
  related: ["how-to-play-shogi"],
};

export default article;
