import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026).
const article: Article = {
  slug: "how-to-play-arrow-words",
  game: "arrowwords",
  title: "How to Play Arrow Words: Rules and Tips",
  seoTitle: "How to Play Arrow Words: Rules | GameLake",
  description:
    "How arrow word puzzles work: clue squares inside the grid, arrows that point across or down, crossing letters, the daily grid and the race with a friend.",
  published: "2026-11-25",
  updated: "2026-11-25",
  answer:
    "In arrow words the **clues sit inside the grid**. Each clue square has an **arrow** pointing at its answer, **→ across** or **↓ down**, starting in the square next to it. Type each answer into the squares the arrow points at; words **cross** like in any crossword, so every answer gives you letters for others. Fill **every square correctly** to finish.",
  sections: [
    {
      heading: "The grid and the clues",
      blocks: [
        {
          type: "p",
          text: "An arrow word grid has three kinds of squares: blue clue squares, white squares for letters and a few dark squares that are left empty. A clue square can hold two clues, one above the other: the top one with its arrow across, the bottom one with its arrow down. The puzzle is known by many names: mots fléchés in France, Schwedenrätsel in Germany, Zweedse puzzel in the Netherlands and çengel bulmaca in Turkey.",
        },
        {
          type: "ul",
          items: [
            "Easy grids are 9 × 9 with about a dozen words, Medium 11 × 11 and Hard 13 × 13 with about 25.",
            "Answers are written without accents in the languages that drop them (French, Spanish, Portuguese, Italian); letters such as Ñ, Ç, Ä or Ş keep their own square.",
            "[Play Arrow Words](/games/arrow-words/) free, with no download.",
          ],
        },
      ],
    },
    {
      heading: "Typing the answers",
      blocks: [
        {
          type: "ul",
          items: [
            "Tap a clue square, or any white square, to pick a word. Its squares turn yellow.",
            "Type the letters; the cursor moves on by itself. Backspace takes a letter back.",
            "Tap the same square again, or press Space, to switch between the across and the down word. Tab or Enter jumps to the next word.",
            "When every square is filled the grid is checked. Wrong letters are crossed out in red so you can fix them.",
          ],
        },
      ],
    },
    {
      heading: "Tips",
      blocks: [
        {
          type: "ul",
          items: [
            "**Short words first.** Two- and three-letter answers are quick and hand you letters for the long words.",
            "**Use the crossings.** A letter you're sure of across is a free start for the word going down through it.",
            "**Check before you're stuck.** Check the grid crosses out wrong letters without showing any answers.",
            "**Ask Hops.** Tap his face and he fills in one right letter (the grid then counts as practice and stays off the time boards).",
          ],
        },
      ],
    },
    {
      heading: "The daily grid and the race",
      blocks: [
        {
          type: "p",
          text: "The daily grid is a 9 × 9 grid that is the same for everyone that day, and you get one go at it. In the Challenge you and a friend get the same grid at the same moment; the first to fill every square correctly wins. Send the link or use Quick match.",
        },
      ],
    },
  ],
  related: ["how-to-play-color-lines"],
  faq: [
    ["What is the difference between arrow words and a crossword?", "In a classic crossword the clues are numbered in a list beside the grid. In arrow words they are written inside the grid, and an arrow shows where each answer goes."],
    ["Is Arrow Words free?", "Yes. Every grid is free on phone and computer, with no account and no download."],
    ["Are the grids made by hand?", "Each grid is built from a fixed seed out of GameLake's own clue lists, so the daily grid is the same for everyone and every grid can be solved."],
    ["Can I play in other languages?", "Yes. The game has its own clues in twelve languages, including French mots fléchés, German Schwedenrätsel and Turkish çengel bulmaca."],
  ],
};

export default article;
