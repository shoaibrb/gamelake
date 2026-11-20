# Korean translation brief (GameLake, branch `korean`, repo /home/claude/gamelake)
You translate TypeScript locale expressions from English into Korean BY HAND (no API). Do not touch git, do not edit repo
sources, do not run builds. Only write files in YOUR output folder.

For each item id you are given:
1. `python3 /home/claude/gamelake/scripts/korean/show.py <id>` prints the file, key path and the English TS expression.
   Optionally look at the `ja:` entry of the same object in that file for how other locales handled it.
2. Write `<your folder>/<id>.ts` containing ONLY the Korean TS expression (no `ko:` key, no trailing comma), with EXACTLY the
   same shape as the English: same keys in the same order, same array lengths, same function parameters and
   return types, same template placeholders, same non-text values (numbers, ids, colours, booleans, emoji). Only human text changes.
   Logic that builds English grammar (plurals, a/an, ordinals "st/nd", `n === 1 ? "die" : "dice"`) may be simplified
   for Korean, but keep parameters. Never reference an identifier the English doesn't use. If the English uses a
   per-locale constant like `ord.en`, `NUM_EN[...]`, `X.en`, write the Korean inline instead (e.g. `${n}위`, plain numbers),
   unless the constant is a plain map keyed by locale (`ord.en` → `ord.ko` is OK: a ko entry will exist); list every such
   `.ko` reference in your final report.
3. Long items: write the file in several appends (cat >> ) if needed; make sure the result is one complete expression.
   Check each file balances brackets: `node -e "new Function('return ('+require('fs').readFileSync(process.argv[1],'utf8')+')')" f.ts`
   only works for plain JS; for files with TS type annotations just check braces carefully.

Style:
- UI and instructions: polite 해요체 (…해요, …하세요). Buttons short (시작, 다시 하기, 다음, 닫기, 확인).
- Hops (the turtle mascot, 홉스) speaks casual 반말 (…해, …야!), also `quips`, `hop`, `teach` lines written as Hops talking
  (look: if English Teach lines are Hops' voice "I'll…", use 반말; if neutral instructions, 해요체).
- Couples/party card text (questions, dares): casual 반말 between friends/partners.
- Korean particles after a placeholder: write both forms, e.g. `${n}이(가)`, `${t}을(를)`, `${x}와(과)`, `(으)로`.
- Numbers: `${n}개`, `${n}점`, `${n}명`, `${n}번째`; ordinals `${n}위` for places, `${n}등` ok.
- Game names (Ahrefs Korea): 지뢰찾기, 솔리테어, 스네이크 게임, 공룡게임, 프리셀, 핀볼, 2048, 오목, 틱택토, 버블슈터,
  스파이더 카드놀이, 마작 솔리테어, 노노그램, 수박게임, 당구, 스도쿠, 야추, 밸런스 게임, 벽돌깨기, 단어 맞추기 (Word Guess),
  방탈출 게임, 이름 궁합 (Love Tester), 원카드 (Crazy Eights), 졸라맨 게임 (Stick Ragdoll), 탁구 게임 (Table Tennis 3D),
  핑퐁 (Ping Pong), 국기 맞추기, 리버시, 체커, 칠교놀이 (Tangram), 빙고, 에어하키, 행맨, 십자말풀이, 그림 맞추기 (Hopsketch),
  나라 맞추기 (Map Quiz), 직소퍼즐, 오케이 (Okey), 해전 게임 (Sea Battle), 체스, 백개먼, 도미노, 루도, 만칼라, 하츠, 스페이드.
  Other games: natural Korean names. Mascot Hops = 홉스. GameLake stays GameLake.
- NEVER use trademarks: 워들, 오델로, 네모로직, 캐치마인드, 루미큐브, 배틀쉽, 상하이, 테트리스, 우노, 피카츄.
- Content rules: nothing about Israel; no pig/pork anything (돼지, 돼지고기, 베이컨, 햄, 소시지, 살라미, 페퍼로니, 🐷🐖🐽🐗🥓).
  If the English contains such a thing (it shouldn't), replace with something neutral.
- Word lists (themes, categories, drawing words, word-search themes): give real, common Korean words a Korean player would
  know, in Hangul only (no spaces inside a word where the game needs single words; keep any length limits the English obeys,
  counting syllables), family friendly. Keep the same count of entries.
- Korean typography: plain quotes "…" are fine inside strings (escape them properly in TS), use · and … as English does.

When done, reply with: the ids written, any `.ko` constant references, and anything you were unsure about. Be brief.

## Page guides (only if your task says "guides")
Print a game's English page guide with `node /home/claude/gamelake/scripts/korean/show_guide.mjs <gameId> […]` (run from
/home/claude/gamelake). Write `<folder>/<gameId>.ts` = the Korean object expression for that game (same keys: intro, howTo,
tips, faq, and any controls/modes etc.; same array lengths; faq entries stay [question, answer] pairs). Polite 해요체
throughout, natural Korean web copy (this is SEO text: the intro's first sentence should contain the game's Korean name,
e.g. "지뢰찾기를 무료로 즐겨 보세요."). Mention Hops as 홉스, "Teach me" as "알려 줘" (the button's Korean label).
Keep facts exactly as the English says (sizes, rules, modes). If the English names a Japanese term (五目並べ) you may give the
Korean term instead (오목). Look at /home/claude/gamelake/src/content/guides/ja.ts for the same game if useful.

## Whole per-language files (only if your task says "file")
You write a new Korean file `ko.ts` (or `.json`) next to the existing `ja.ts`, from the ENGLISH source (`en.ts`, or the
file the task names), keeping exactly the same exports, types, order and number of entries. Look at `ja.ts` for how
the file is wired (imports, export names, any locale-specific helpers) and copy that wiring with `ko` names (e.g. `const ko:` /
`export default ko`). Write it to the OUTPUT path you are given (under /tmp/ko/files/, mirroring the repo path), NOT into
the repo. Check it parses: `node /tmp/ko/check.mjs` only checks single expressions, so instead run
`npx -y tsc --noEmit --allowJs false --skipLibCheck --target es2022 --module esnext --moduleResolution bundler <file>` from
/home/claude/gamelake if it has no repo imports, or simply check brackets carefully and compare entry counts with a small
node/python script against en.ts.
