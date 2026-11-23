# Word Chain dictionaries

Built by `/home/claude/tools/wordchain/words.py` (see CLAUDE.md, "Word Chain"). Most common words first.

- Latin-script languages: word frequencies from wordfreq (Robyn Speer et al., CC BY-SA 4.0), kept only when the plain spelling is a
  Hunspell base form in wooorm/dictionaries (each dictionary under its own licence; used only to decide which words count, no
  dictionary text is shipped).
- Korean and Japanese: GameLake's own filtered word lists (Word Hive, Word Ladder, Word Guess, the crossword bank, Hangman).
- Left out: LDNOOBW (CC BY 4.0, through `server/chatWords.ts`) and GameLake's content rules (pork words in every language, nothing
  Israel-related).
