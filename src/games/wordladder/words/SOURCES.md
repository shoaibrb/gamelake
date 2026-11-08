# Word list sources

One file per language and word length (`<locale><length>.json`), built by `scripts/wordladder-words.py`:
every accepted word (common words first, most used first), how many count as common, which may start or end
a ladder, and the puzzles (start, target, par).

- **Word frequencies**: FrequencyWords by Hermit Dave (word counts from OpenSubtitles 2018), content under
  CC BY-SA 4.0, https://github.com/hermitdave/FrequencyWords
- **Spellings**: Hunspell dictionaries collected in wooorm/dictionaries, https://github.com/wooorm/dictionaries
  - en: en_US (SCOWL), MIT and BSD
  - es: Spanish dictionary by the RLA-ES project, GPL-3.0 / LGPL-3.0 / MPL-1.1
  - pt: Brazilian Portuguese (VERO), LGPL-3.0 / MPL-2.0
  - tr: Turkish dictionary by Harun Reşit Zafer, MIT
  - fr: French dictionary by Grammalecte (Dicollecte), MPL-2.0
  - de: igerman98 by Björn Jacke, GPL-2.0 / GPL-3.0
  - pl: Polish dictionary by the Polish Native Lang Project (pl.openoffice.org, 2008), GPL / LGPL / MPL / CC BY-SA 1.0
- **Words left out**: List of Dirty, Naughty, Obscene, and Otherwise Bad Words (LDNOOBW), CC BY 4.0,
  https://github.com/LDNOOBW/List-of-Dirty-Naughty-Obscene-and-Otherwise-Bad-Words, plus short lists in the script.
- **5-letter words** also include the Word Guess lists (`src/games/wordguess/words`, see its SOURCES.md).

A word is accepted when it is a dictionary entry or a regular form of one (lowercase entries only, except German
nouns; no proper nouns or abbreviations) and people actually use it. Start and target words are common
dictionary headwords that are not names, interjections or crude words.

Changing the lists changes the puzzles: the Daily walks the 4-letter puzzle list in a shuffled order, so a new
list should start its order from a future date (see `dailyIndex` in `../engine.ts`).
