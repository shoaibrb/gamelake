import type { Article } from "../types";

const article: Article = {
  "slug": "8-word-guess-tips",
  "game": "wordquad",
  "title": "8-Word Guess: How to Solve 8 Words in 13 Tries",
  "seoTitle": "8-Word Guess Tips: Solve 8 Words in 13 Tries | GameLake",
  "description": "Tips for the 8-word guessing game: why three openers work, how to pick the next board, using the keyboard patches and how to save tries for the last boards.",
  "published": "2026-11-09",
  "updated": "2026-11-09",
  "answer": "**To solve 8 words in 13 tries, open with three words that cover the most common letters (for example RAISE, COUNT and GLYPH), then solve one board per try.** That leaves 10 tries for eight boards, so you can spare only two. Always pick the board with the fewest possible answers next, and make every guess a real candidate for one board.",
  "sections": [
    {
      "heading": "The challenge",
      "blocks": [
        {
          "type": "p",
          "text": "In the **8 words** mode of [Word Guess Quad](/games/word-guess-quad/) you have **13 tries for eight boards**. Every guess goes on all eight boards that are still open. The best-known game of this kind is Octordle; the colours and rules are the same as in the 4-word game."
        }
      ]
    },
    {
      "heading": "1. Three openers, no repeats",
      "blocks": [
        {
          "type": "p",
          "text": "Use three words with fifteen different common letters, such as **RAISE, COUNT and GLYPH**. With eight boards, every scouting guess is eight times as useful, and three openers usually show you most of the letters in every word."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordguess",
            "answer": "WORLD",
            "guesses": [
              "RAISE",
              "COUNT",
              "GLYPH"
            ]
          },
          "alt": "Openers on the board WORLD: R yellow from RAISE, O green from COUNT, L yellow from GLYPH.",
          "caption": "On WORLD, the three openers find O in spot 2 and show R and L somewhere else."
        }
      ]
    },
    {
      "heading": "2. One board per try",
      "blocks": [
        {
          "type": "p",
          "text": "After the openers you have 10 tries for eight boards. Aim to **solve a board with every guess**: pick the board with the fewest words left and type one of them. Even if it is wrong, the new colours help that board and the others."
        }
      ]
    },
    {
      "heading": "3. Use the patches",
      "blocks": [
        {
          "type": "p",
          "text": "On the 8-word keyboard each key has eight small patches, one per board, in two rows of four. Scan a key before using it: a letter dark on most boards is only worth typing where it is green or yellow."
        }
      ]
    },
    {
      "heading": "4. Keep two spare tries",
      "blocks": [
        {
          "type": "p",
          "text": "Try to reach the last three boards with at least four tries left. If two boards are each down to two words, guess the word that could also help the other board."
        }
      ]
    },
    {
      "heading": "5. Let Hops show you",
      "blocks": [
        {
          "type": "p",
          "text": "Stuck? Press **Teach me**: Hops highlights the board closest to solving and suggests a word that fits every clue there."
        }
      ]
    }
  ],
  "faq": [
    [
      "How many tries do you get for 8 words?",
      "13 tries. A board stops as soon as you solve it."
    ],
    [
      "What is a good start for 8 words?",
      "Three openers with fifteen different common letters, such as RAISE, COUNT and GLYPH."
    ],
    [
      "How do I decide which board to solve next?",
      "Pick the one with the fewest possible words left, usually the one with the most green tiles."
    ],
    [
      "Is 8 words harder than 4?",
      "Yes: 13 tries for eight boards leaves about two spare tries, while 9 tries for four boards leaves about three."
    ],
    [
      "Is there an 8-word daily?",
      "The Daily is four words; 8 words is a practice mode you can play as often as you like."
    ]
  ],
  "related": [
    "how-to-play-word-guess-quad",
    "word-guess-quad-strategy"
  ]
};

export default article;
