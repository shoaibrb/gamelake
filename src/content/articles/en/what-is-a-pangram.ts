import type { Article } from "../types";

const article: Article = {
  "slug": "what-is-a-pangram",
  "game": "wordhive",
  "title": "What Is a Pangram? Examples and Pangrams in Word Puzzles",
  "seoTitle": "What Is a Pangram? Meaning and Examples | GameLake",
  "description": "A pangram is a sentence that uses every letter of the alphabet. Famous examples, the shortest ones, and what a pangram means in letter-hive word puzzles.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "A **pangram** is a sentence that uses **every letter of the alphabet** at least once, like **“The quick brown fox jumps over the lazy dog.”** In word puzzles where you make words from seven letters (like [Word Hive](/games/word-hive/)), a pangram is a **word that uses all seven letters**, and it's worth the most points.",
  "sections": [
    {
      "heading": "Famous pangrams",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "**The quick brown fox jumps over the lazy dog** (35 letters): the one used to show off fonts and test keyboards.",
            "**Pack my box with five dozen liquor jugs** (32 letters).",
            "**How vexingly quick daft zebras jump** (30 letters).",
            "**Sphinx of black quartz, judge my vow** (29 letters)."
          ]
        },
        {
          "type": "p",
          "text": "The word comes from Greek **pan gramma**, “every letter”. A **perfect pangram** uses each of the 26 letters exactly once; those exist only with rare words, so most pangrams repeat a few letters."
        }
      ]
    },
    {
      "heading": "What is a pangram in a word hive puzzle?",
      "blocks": [
        {
          "type": "p",
          "text": "In letter-hive puzzles you get **seven letters** with one in the middle, and every word must use the middle letter. A **pangram** here is a word that uses **all seven letters** (letters may repeat). Each puzzle has at least one."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "FEILOPR",
            "word": "PROFILE",
            "pangram": true
          },
          "alt": "A honeycomb of seven letters with F in the gold centre and E, I, L, O, P, R around it; below, the word PROFILE in gold uses all seven.",
          "caption": "PROFILE uses all seven letters: the pangram."
        }
      ]
    },
    {
      "heading": "How pangrams score in Word Hive",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "4-letter words: **1 point**.",
            "Longer words: **1 point per letter**.",
            "A pangram: its length **plus 7 bonus points**. PROFILE scores 7 + 7 = **14**."
          ]
        },
        {
          "type": "p",
          "text": "So one pangram can be worth as much as ten short words. Finding it early is the fastest way to climb the ranks from **Buzzing in** to **Queen of the hive**."
        }
      ]
    },
    {
      "heading": "How to find the pangram",
      "blocks": [
        {
          "type": "ol",
          "items": [
            "Put the **rare letters** (here F and P) together first: PR, FL, PL.",
            "Try common endings: **-ING, -ED, -ER, -LY**, or a word that ends in E.",
            "Tap **Shuffle**: seeing the letters in a new order often shows the word.",
            "Words that use many letters, like LIFE or FLOOR, are often a short step away."
          ]
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "FEILOPR",
            "word": "FLOOR"
          },
          "alt": "The same honeycomb with the word FLOOR below; its letters F, L, O, R are lit and the others dim.",
          "caption": "FLOOR scores 5: four of the seven letters lit."
        },
        {
          "type": "tip",
          "text": "More ways to find words in [Word Hive tips](/guides/word-hive-tips/)."
        }
      ]
    }
  ],
  "faq": [
    [
      "What is the shortest pangram?",
      "Sentences with exactly 26 letters, like “Mr Jock, TV quiz PhD, bags few lynx”, exist but use rare words. Among normal sentences, about 28–30 letters is the shortest."
    ],
    [
      "What is a pangram in Spelling Bee?",
      "In letter-hive puzzles like the New York Times Spelling Bee or GameLake's Word Hive, a pangram is a word that uses all seven letters at least once."
    ],
    [
      "What is a perfect pangram?",
      "A pangram that uses every letter exactly once, so it's exactly 26 letters long."
    ],
    [
      "Why is “the quick brown fox” used so often?",
      "It's short, easy to read and contains all 26 letters, so typists and font designers use it to show every letter."
    ]
  ],
  "related": [
    "word-hive-tips",
    "how-to-unscramble-words",
    "best-starting-words"
  ]
};

export default article;
