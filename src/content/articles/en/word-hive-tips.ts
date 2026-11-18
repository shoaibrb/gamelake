import type { Article } from "../types";

const article: Article = {
  "slug": "word-hive-tips",
  "game": "wordhive",
  "title": "Word Hive Tips: How to Find More Words and Reach Queen",
  "seoTitle": "Word Hive Tips: Find More Words, Get Every Rank | GameLake",
  "description": "Tips for letter-hive word games: start with the pangram, use word endings, plurals and doubled letters, shuffle often and climb to Queen of the hive.",
  "published": "2026-11-18",
  "updated": "2026-11-18",
  "answer": "To find more words in a letter hive, **hunt for the pangram first** (it's worth the most), then **add endings** like -ING, -ED, -ER and -LY to words you have, **double letters** (FILL, PROOF), and **tap Shuffle** whenever you're stuck. Work **letter by letter**: try every word that starts with each of the seven letters.",
  "sections": [
    {
      "heading": "How the game works",
      "blocks": [
        {
          "type": "p",
          "text": "You get seven letters in a honeycomb. Every word must be **4 letters or longer** and use the **middle letter**; letters can repeat. 4-letter words score 1 point, longer words 1 point per letter, and a **pangram** (all seven letters) adds 7 more."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "FEILOPR"
          },
          "alt": "A honeycomb of seven letters: F in the gold centre, E, I, L, O, P and R around it.",
          "caption": "Every word needs the gold middle letter, F."
        }
      ]
    },
    {
      "heading": "1. Find the pangram first",
      "blocks": [
        {
          "type": "p",
          "text": "The pangram is the most valuable word, and finding it shows you which letter combinations work. Here it's **PROFILE**. See [what is a pangram](/guides/what-is-a-pangram/) for more ways to spot it."
        }
      ]
    },
    {
      "heading": "2. Build families of words",
      "blocks": [
        {
          "type": "p",
          "text": "Once you have one word, try its relatives. From **FILL**: FILLER, REFILL. From **FIRE**: RIFLE, FLIER. From **FLIP**: FLIPPER. Only real words count, so try them and see."
        },
        {
          "type": "diagram",
          "diagram": {
            "kind": "wordhive",
            "letters": "FEILOPR",
            "word": "FLIPPER"
          },
          "alt": "The honeycomb with FLIPPER below; F, L, I, P, E, R are lit and O is dim.",
          "caption": "FLIPPER: 7 points from FLIP plus an ending."
        }
      ]
    },
    {
      "heading": "3. Endings and doubled letters",
      "blocks": [
        {
          "type": "ul",
          "items": [
            "Endings from the letters you have: **-ER, -ED, -ING, -LY, -S** (if those letters are in the hive).",
            "**Doubled letters** are allowed: FILL, OFFER, PROOF, REEF.",
            "Short words count too: four-letter words add up."
          ]
        },
        {
          "type": "tip",
          "text": "Write nothing down: say the letter pairs out loud instead (FL, FR, PR, PL) and add vowels around them."
        }
      ]
    },
    {
      "heading": "4. Go letter by letter",
      "blocks": [
        {
          "type": "p",
          "text": "Take each outer letter in turn and ask “what starts with it and uses F?”: **L**: LIFE. **R**: ROOF, RIFLE, REFILL. **P**: PROOF, PROF. **O**: OFFER. A system beats waiting for inspiration."
        }
      ]
    },
    {
      "heading": "5. Shuffle and use a hint",
      "blocks": [
        {
          "type": "p",
          "text": "**Shuffle** moves the outer letters around, and new neighbours suggest new words. If you're still stuck, **Teach me** in [Word Hive](/games/word-hive/) gives the start and length of a word you haven't found yet."
        },
        {
          "type": "p",
          "text": "The ranks go **Buzzing in**, Worker bee, Nectar seeker, Comb builder, Honey maker, **Busy bee** (the round counts as done), Hive hero and **Queen of the hive** (every word)."
        }
      ]
    }
  ],
  "faq": [
    [
      "Is Word Hive the same as Spelling Bee?",
      "It plays the same way as the New York Times Spelling Bee (seven letters, a required centre letter, pangrams), with GameLake's own word lists and ranks. It's free and has a new hive every day."
    ],
    [
      "Can letters repeat in Word Hive?",
      "Yes. Any letter can be used as often as you like, as long as every word uses the middle letter."
    ],
    [
      "Why isn't my word accepted?",
      "It may be shorter than 4 letters, miss the middle letter, or not be in the list: names, rude words and very rare words aren't included."
    ],
    [
      "How many words are in each hive?",
      "Usually 20 to 50, with at least one pangram."
    ]
  ],
  "related": [
    "what-is-a-pangram",
    "how-to-unscramble-words",
    "word-ladder-tips"
  ]
};

export default article;
