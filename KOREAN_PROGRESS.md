# Korean (ko) build — progress (branch `korean`, never main)

Plan, names and Ahrefs data: project doc `claude/gamelake-korean-plan.md`. Approved by Shoaib 20 Nov 2026 05:53.
Branch rules: commit as Shoaib Anjum <so.shoaibanjum@gmail.com>, no trailers; push only `korean`; never merge or push main.
Delete `scripts/korean/work/` and this file before the branch is merged.

## Resume (new workspace)
1. `git clone` / `git fetch origin korean && git checkout korean` in /home/claude/gamelake; `npm ci`.
2. `mkdir -p /home/claude/tools/lang && ln -sfn /home/claude/gamelake/scripts/korean/work /home/claude/tools/lang/work`
   (the shared pipeline in scripts/locales/pipeline reads and writes there).
3. Carry on from the first unchecked step.

## How the text is translated (no API: written by hand in chat)
- `work/inline.json` (2036 items) and `work/blocks.json` (41 blocks) came from the pipeline:
  `KEYS=en,es,pt,tr,fr,de,pl,it,nl,sv,ja TARGETS=ko node scripts/locales/pipeline/extract.mjs …` and `extract_blocks.mjs`.
- `python3 scripts/korean/next.py inline 40 8000` prints the next untranslated items (id, file:key, English expression).
- Write a chunk JSON `{ "<id>": "<Korean TS expression, same shape as the English>" }` and run
  `python3 scripts/korean/merge.py inline <chunk.json>` → `work/res_inline_ko.json` (same for blocks → `res_blocks_ko.json`).
- Nothing is spliced into the sources until every item is done: `ko` in `locales` and the splice (`LANGS=ko node
  scripts/locales/pipeline/apply.mjs`) go in together, because an extra `ko` key fails the type check before then.
- Style: polite 해요체 sentences, short buttons (시작, 다시 하기, 다음), no spaces lost in compounds, Korean quotes “…”,
  game names from the plan doc table (지뢰찾기, 솔리테어, 오목, 밸런스 게임, 원카드, 야추, 수박게임 …), slugs ASCII
  (romanized/English like ja), no trademarks (워들, 오델로, 네모로직, 캐치마인드, 루미큐브, 배틀쉽), content rules (no Israel,
  no pig/pork words: 돼지, 돼지고기, 베이컨, 햄, 소시지, 살라미, 페퍼로니).
- Needed before splice: wordguess/words/ko.answers.json + ko.valid.json (Korean Word Guess = jamo, alphabet/keys in 1376/1377), xmasquiz/q/ko.ts, hangman/meanings/ko.json (inline 1277/1278), Map Quiz pack "kr-provinces" (1302), crossword ko keyboard = jamo rows (1247) composing syllables.
- Splice notes: memories.items.ts type `Six` needs `ko: string[]` (inline 766 uses s.ko[i]); FORCE needed: inline:158 (chess openings `KO[en] ?? en`, needs a KO map like JA).
- Non-text items need code, not translation: LangFlag (draw the Korean flag), Map Quiz pack, keyboards.

## Steps
- [x] 0. Branch, pipeline extraction, tools, this file
- [x] 1. Inline items (2036 / 2036, 20 Nov)
- [x] 2. Blocks (41 / 41 done in work/res_blocks_ko.json; misc 187/187 in work/res_misc_ko.json, applied by apply_misc.mjs LANGS=ko MISC=misc.json) + maps + misc (extract_misc.mjs) + per-locale imports listed by extract_blocks
- [x] 3. Per-language files: guides/ko.ts, legal/ko.ts, stickragdoll dict, xmasquiz q, thisorthat q, hopsketch words,
        crossword bank ko, hangman meanings (gen_files.py has the jobs: adapt it for ko)
- [ ] 4. Hangul word games: kana.ts-style helper for jamo, Korean keyboard pad (composes syllables), word lists
        (wordguess, wordladder, wordhive, crossword, wordsearch, scramble), table plugins
- [ ] 5. Add "ko" to `locales`, splice everything (apply.mjs LANGS=ko), routes /ko/games/ /ko/guides/, sitemap, hreflang,
        html[lang="ko"] system font, LangFlag, Map Quiz Korea pack, glossary scripts/korean/glossary.json
- [ ] 6. Type check, release-check READY, Playwright phone + desktop in ko, fix
- [ ] 7. Remove work files, update CLAUDE.md (Korean section) and the project doc, hand over to the chat that pushes main

## 20 Nov afternoon
- Inline left: 18 (variantGuides; partial draft in work/partial/18.ts), 1275, 1279.
- Page guides: ALL 95 written, per-game Korean objects in work/guides/<gameId>.ts (groups in /tmp/ko/guide_groups.json; games not yet there still to write). Assemble into src/content/guides/ko.ts at splice time.
- Next: consistency pass (one Korean name per game across games.ts names, strings and guides; button labels in guides must match each game's ko strings, e.g. Farkle Bank = 챙기기; Teach me = 알려 줘), then Step 3 files.

## 20 Nov evening: spliced
- `ko` is in `locales`; apply.mjs ran with FORCE=$(cat work/force.txt) (all 72 forced items reviewed: plural/ordinal rewrites, shorthand refs), apply_misc.mjs for the card calls, chess KO map and Rooftop; c()/q() signatures in the card files got `ko` by hand. Types (site + tables) pass, release-check --quick READY.
- Word games (jamo letters, src/games/shared/hangul.ts): Word Guess/Quad 5 jamo, Hangman jamo, Word Ladder 4/5/6 jamo (files ko3/ko4/ko5 by level), Word Hive 7 jamo; lists by `PYTHONHASHSEED=0 python3 scripts/korean/words.py <LDNOOBW ko>` (kiwipiepy + wordfreq). Crossword bank ko = syllables.
- Map Quiz pack kr-provinces built (packs.mjs + pack-names.json), Korean place names by scripts/korean/geo.mjs.
- NEXT (step 4 UI): on-screen jamo keyboard + physical-key handling (O/P type two jamo, IME composition) in Word Guess, Word Quad, Hangman, Word Ladder, Word Hive; show jamo answers as words (fromJamo) on end cards; crossword syllable input (compose jamo into the cell); tsconfig excludes scripts/korean/work (remove with the work dir). Consistency pass of names/labels; guides that say syllables for Word Ladder/Hive → jamo.
