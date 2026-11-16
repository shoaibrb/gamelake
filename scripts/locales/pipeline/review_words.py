#!/usr/bin/env python3
"""Proof-read the word-game data (Word Search themes, Word Groups, crossword words, Hangman, drawing words) in place.
Usage: review_words.py <nl|sv>   (reads review_<lang>.json, writes reviewed_<lang>.json, then patches the source files)"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import translate as T
W = "/home/claude/tools/lang/work"; ROOT = "/home/claude/gamelake"
lang = sys.argv[1]; name = T.LANG[lang]["name"]
items = json.load(open(f"{W}/review_{lang}.json"))
extra = f"""
REVIEW TASK: each item is already {name}. It is word-game data (word search themes, word groups, crossword words and clues,
hangman words, drawing words). Return the same expression with only these fixes:
- every game word is a real, correctly spelled {name} word{" with å, ä and ö where Swedish uses them (GÄDDA, not GADDA)" if lang == "sv" else " (Dutch spelling, no accents in game words)"};
- a word-search / hangman / groups word is ONE word (no spaces, hyphens or apostrophes) in capitals; fix or replace any that aren't,
  with a word of the same theme and similar length;
- no duplicates inside one list; nothing about pigs/pork or Israel; family friendly;
- theme names and clues read naturally.
Keep keys, ids, array lengths and order exactly. If an item needs no change, return it unchanged."""
T.run_items(lang, items, f"{W}/reviewed_{lang}.json", chunk_chars=9000, extra=extra, prompt="Proof-read each item.", tag=f"review-{lang}")
