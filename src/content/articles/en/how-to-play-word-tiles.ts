import type { Article } from "../types";

// Every game gets an English how-to-play guide (Shoaib, 21 Nov 2026).
const article: Article = {
  slug: "how-to-play-word-tiles",
  game: "wordtiles",
  title: "How to Play Word Tiles: Rules, Scoring and Tips",
  seoTitle: "How to Play Word Tiles: Rules | GameLake",
  description:
    "How Word Tiles works: the board, placing tiles in one line, the premium squares, the 50-point bonus, swapping, blanks, how the game ends and tips to score more.",
  published: "2026-11-25",
  updated: "2026-11-25",
  answer:
    "In Word Tiles you take turns making words on a **15 × 15 board** from the **seven tiles** on your rack. Each turn your tiles go in **one row or one column**, join the words already there (the first word crosses the **centre star**), and every word you make must be in the dictionary. **Coloured squares** double or triple a letter or a word, using **all seven tiles** earns **50 more**, and the **highest score** when the tiles run out wins.",
  sections: [
    {
      heading: "The board, the rack and the bag",
      blocks: [
        {
          type: "p",
          text: "The game starts with a bag of 102 tiles in the page's language: 100 letters, each worth its points (common letters 1, rare ones up to 10), and 2 blanks. Every player draws seven. The bag is shuffled once at the start from the game's seed, so it never looks at anyone's tiles.",
        },
        {
          type: "ul",
          items: [
            "Drag a tile from your rack onto a square, or tap a tile and then a square. Tap a placed tile to take it back.",
            "The **first word** must cover the **star** in the middle and use at least two tiles.",
            "[Play Word Tiles](/games/word-tiles/) free, with no download.",
          ],
        },
      ],
    },
    {
      heading: "Placing tiles",
      blocks: [
        {
          type: "p",
          text: "All the tiles you place in one turn go in a single row or a single column, with no empty squares between them (tiles already on the board may fill the gaps). At least one of your tiles must touch a tile that was already there. Every run of two or more tiles your move makes, across and down, is a word and must be in the dictionary, or the move is refused and you can try again.",
        },
      ],
    },
    {
      heading: "Scoring and the coloured squares",
      blocks: [
        {
          type: "ul",
          items: [
            "A word scores the points of its letters. **Light blue** doubles a letter, **dark blue** triples it.",
            "**Light pink** doubles the whole word, **hot pink** triples it. The star counts as a double word.",
            "Squares only count under **new tiles**: once a tile covers a square, it scores normally after that.",
            "Every word your move makes scores, so a tile that builds two words is counted twice.",
            "Use **all seven tiles** in one move and you get **50 points** on top.",
          ],
        },
      ],
    },
    {
      heading: "Swapping, passing and blanks",
      blocks: [
        {
          type: "p",
          text: "If your rack won't make a good word, you can swap any of your tiles for new ones from the bag, as long as at least seven tiles are left in it, or simply pass. A blank tile can be any letter you choose when you place it, but it is worth 0 points.",
        },
      ],
    },
    {
      heading: "How the game ends",
      blocks: [
        {
          type: "p",
          text: "When the bag is empty and one player uses their last tile, the game ends: that player gains the points left on everyone else's racks, and the others lose them. The game also ends after six turns in a row without points (passes and swaps), and then everyone loses what is left on their rack. The highest score wins.",
        },
      ],
    },
    {
      heading: "Tips",
      blocks: [
        {
          type: "ul",
          items: [
            "**Score both ways.** A short word laid alongside another makes a little word with every tile.",
            "**Heavy letters on letter squares.** A 10-point letter on a triple letter square that makes two words scores 60 before any word bonus.",
            "**Keep a balanced rack.** About three vowels and four consonants keeps your options open; swap early if your rack is full of one letter.",
            "**Mind the triple word squares.** Don't leave one in easy reach of the next player.",
            "**Aim for seven.** Keep common letters and build toward a seven-letter word for the 50-point bonus.",
            "**Ask Hops.** Tap his face and he lights up the best word on the board (the game then counts as practice).",
          ],
        },
      ],
    },
    {
      heading: "Playing with friends",
      blocks: [
        {
          type: "p",
          text: "Pick 2 players to pass one phone back and forth: your tiles stay hidden until the next player taps that they're ready. Or press Online to make a table for 2 to 4 people and send the link. Each turn has 90 seconds, a turn that runs out of time passes, and Hops sits in any empty seat.",
        },
      ],
    },
  ],
  related: ["how-to-play-color-lines"],
  faq: [
    ["Is Word Tiles the same as the famous crossword board game?", "It plays the same way, with its own board layout, tiles and look made for GameLake."],
    ["Which words are allowed?", "Everyday words and their usual forms from the word list for the page's language, at least two letters long. Names, abbreviations and rude words are left out."],
    ["Does Hops see my tiles?", "No. Hops only sees his own rack and the board, like any player."],
    ["Is Word Tiles free?", "Yes. It's free on phone and computer, with no account and no download."],
  ],
};

export default article;
