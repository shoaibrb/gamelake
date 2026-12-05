# GameLake — working notes

Poki-style browser games portal at gamelake.com. Next.js 15 static export on Cloudflare Pages
(Pages Functions in `functions/`, D1 bound as `DB`). **Twelve locales: en, es, pt, tr, fr, de, pl, it, nl, sv, ja, ko** (Polish: informal "ty", ASCII slugs, glossary in `scripts/polish/glossary.json`;
Italian: informal "tu", ASCII slugs, glossary in `scripts/italian/glossary.json`, pipeline in `scripts/italian/pipeline/`;
Dutch (nl, 16 Nov 2026): informal "je", ASCII slugs, glossary `scripts/dutch/glossary.json`, paths /nl/spelletjes/ and /nl/uitleg/;
Swedish (sv, 16 Nov 2026): informal "du", slugs with å/ä→a, ö→o, glossary `scripts/swedish/glossary.json`, paths /sv/spel/ and /sv/guider/;
Swedish games keep Å Ä Ö as letters of their own (Word Guess, Word Ladder, Hangman, Crossword, Word Search);
Japanese (ja, 17 Nov 2026): polite です/ます sentences, short dictionary-form buttons, romaji/English ASCII slugs, glossary
`scripts/japanese/glossary.json` (names from Ahrefs JP; trademark-safe: リバーシ not オセロ, 麻雀ソリティア not 上海, ナンプレ not 数独,
お絵かきロジック not ピクロス), paths /ja/games/ and /ja/guides/, articles only for terms Japan searches (first: billiards-rules, 18 Nov 2026); Japanese text uses the reader's system font
(`html[lang="ja"]` in globals.css, nothing downloaded). See "Japanese word games" below;
Korean (ko, 20 Nov 2026): polite 해요체 UI, Hops 반말, English ASCII slugs (same as en), paths /ko/games/ and /ko/guides/ (no articles yet),
names from Ahrefs KR (plan + table in the project doc gamelake-korean-plan), Korean system font (`html[lang="ko"]`). See "Korean" below).
**Every new string needs all TWELVE locales** (nl, sv, ja and ko too), or the build fails. Shared pipeline for nl/sv: `scripts/locales/pipeline/`
(extract.mjs finds locale objects missing nl/sv, translate.py writes them with the API, apply.mjs splices them; run it again after other
chats add strings). Articles: Dutch and Swedish get ONLY the guides people search for in those markets (Shoaib, 16 Nov: games site, not a
blog; list and Ahrefs volumes in `scripts/locales/pipeline/gen_articles.py`); every game, its page guide and the UI are fully translated.
Site operator: GameLake itself (Shoaib, 29 Nov 2026: Escenders, his content/AI agency, removed from the footer, About, Privacy,
mail template and schema so GameLake isn't tied to it). His Single Member Company (SECP) registration for GameLake is due early
Dec 2026: then put its registered name on the Privacy/Terms pages (12 languages) and as `legalName` in orgSchema.ts. Contact: hello@gamelake.com.

**Content rule (Shoaib, 9 Nov 2026): GameLake does not use Israel's name, flag or anything related anywhere (games, data,
guides, words, pictures), and does not target that audience (no Hebrew locale, no marketing there).** On maps and outlines that
land is drawn as part of Palestine (merged into one shape): `scripts/flags/build.mjs` (`SKIP`, `mergeInto`) and
`scripts/mapquiz/build.mjs`.
**Content rule (Shoaib, 16 Nov 2026): no pigs or pork anywhere either**: no pig characters, avatars or art (Sparky the dragon was
redrawn so it can't read as a pig), no pig/pork words in word lists, quizzes, crosswords, drawing words, lines or articles (pig, pork,
bacon, ham, sausage like salami/pepperoni/chorizo/cotechino, and the same words in all 12 languages), no 🐷🐖🐽🐗🥓. Word Ladder words
are blanked to "###" in place (indexes and dailies stay put; `/home/claude/tools/nopig_ladder.py` fixed the puzzles that used them),
Word Guess answers are swapped in place. Jigsaw's farm picture was cropped on 21 Nov 2026 to cut out its pig pen (same file and id,
so dailies stay put): check every new picture for the content rules before adding it. Turkish "ham" (raw), sucuk and pastırma (beef) are fine; beef hot dogs were left as they are.
**Content rule (Shoaib, 21 Nov 2026): no gambling games** (Go-Stop/고스톱, slots, betting, anything played for stakes or money).
Luck and dice games are fine (Yut Nori stays in the batch: "we do have dice games too"). Poker: skipped (simulated gambling, 12+/17+ store ratings, real-money sites own the results; Shoaib left it to the recommendation).

## Japanese word games (17 Nov 2026)
Japanese word games play in kana (`src/games/shared/kana.ts`): Word Guess / Word Quad (5 hiragana; small kana count), Hangman and
Word Ladder in hiragana, the crossword in katakana with ー (as Japanese crosswords are), Word Search / Scramble with the katakana theme
words. Typing: `KanaPad` (gojūon grid + ゛ ゜ 小 keys that change the last kana typed; `katakana` and `extra` props for the crossword)
replaces the QWERTY rows when `locale === "ja"`, and physical keyboards type romaji (`romaji()`: ka → か, kka → っか, n before a
consonant → ん). Hangman guesses the plain kana (`guessKey`: か finds か and が, つ finds っ and づ), and the table plugin does the same.
Word lists: `scripts/japanese/words.py` (wordfreq + UniDic readings, LDNOOBW and the content rules) writes
`wordguess/words/ja.*.json` and `wordladder/words/ja3–5.json`; crossword banks `crossword/bank/ja.ts`, Christmas/Valentine `ja` in
xmasBank/valBank. Hopsketch and Flag/Map Quiz typing compare katakana as hiragana (`norm`). Map Quiz has the Japan pack
`jp-prefectures` (都道府県クイズ, variant page /ja/games/todofuken-quiz/; Okinawa in a box at the bottom right).

## Korean (20 Nov 2026, branch `korean`)
Every UI string, game, page guide (`src/content/guides/ko.ts`), variant guide, legal page and word file in Korean, written by hand in
chat with helpers (no API) and spliced with the shared pipeline (`scripts/locales/pipeline`, `LANGS=ko`; blocks/maps need `koId`).
Word games in Hangul (`src/games/shared/hangul.ts`: `toJamo` / `fromJamo`, 두벌식 `keyEventJamo`, 24 basic jamo; compound jamo
split: ㄲ = ㄱㄱ, ㅘ = ㅗㅏ, ㅐ = ㅏㅣ):
- Word Guess / Word Quad: 5 jamo (사과 = ㅅㅏㄱㅗㅏ), Hangman: guesses jamo, Word Ladder: change one jamo a step (사랑 → 사람; 4/5/6 jamo
  for Easy/Medium/Hard, files ko3/ko4/ko5 by level), Word Hive: seven jamo. Words are stored as jamo and shown joined with `fromJamo`
  (`wordText` in wordguess/engine.ts; the ladder rung and hive chips show the word; the Korean ladder strings join via `J`).
- Physical keys type jamo by position (KeyboardEvent.code), with or without the Korean input method; the on-screen keys are the
  jamo rows in `keyboards.ko`. Crossword squares hold syllables: `typeJamo` in Crossword.tsx composes them like an input method
  (ㄱ → 가 → 간; 간 + ㅏ moves 나 to the next square), Backspace takes back one jamo. Bank `crossword/bank/ko.ts` (2–6 syllables).
- Lists: `PYTHONHASHSEED=0 python3 scripts/korean/words.py <LDNOOBW ko list>` (wordfreq + kiwipiepy common nouns, content rules;
  Word Guess answers hand-picked in `scripts/korean/wg_answers.json`). Hangman meanings `hangman/meanings/ko.json` keyed by jamo.
- Map Quiz pack `kr-provinces` (대한민국 시·도, `scripts/mapquiz/packs.mjs` + names in pack-names.json); Korean place names in the
  flag/capital/pack data by `scripts/korean/geo.mjs` (i18n-iso-countries, Natural Earth NAME_KO). No variant page for it yet.
- One name per game: `games.ts` ko names are the source; `scripts/korean/names.py` rewrote helpers' other spellings; Teach me = 알려 줘.
- 20 Nov evening: 10 Korean guides (`src/content/articles/ko/`, Ahrefs KR list in its index.ts), variant page `mapquiz-kr-provinces`
  (ko 대한민국 지도 퀴즈, on 대한민국 지도 4.3K KD 0), 밸런스게임 title (gameSeo thisorthat ko). Fixed on the way: 21 Questions, First Date and
  Red/Green Flag built cards from a short language list (ja and ko showed English); Hangul kept in Hopsketch/Flag/Map Quiz matching and in
  guide heading anchors (ja anchors were empty too); chat filter checks Korean words inside words; Korean nickname filter.
  Audit tools: /home/claude/tools/ko/audit.mjs (locale objects), htmlscan.py (built pages), tests/ko/crawl.py (every /ko/ game page).
- Korean new games (Ahrefs KR, 21 Nov 2026, the 900 rule applied): 사과게임 102K KD 5, 반응속도 테스트 80K KD 6 (+반응속도 9.7K),
  타자연습 164K KD 55 (+타자 연습 12K), 바둑 4.9K KD 65, 윷놀이 3.9K KD 13, 틀린그림찾기 3.0K KD 0, 숨은그림찾기 2.4K KD 0,
  끝말잇기 1.3K KD 7, 미로찾기 1.3K KD 0, 고스톱 1.2K KD 49, 장기 1.0K KD 40; 공기놀이 900 scrapped (Shoaib, 21 Nov 2026). Dropped (<900): 초성퀴즈 600, 숫자야구 350,
  맞고 200, 피아노 타일 100, 단어 게임 100.
- Other markets for the next Korean games (Ahrefs, Iftikhar profile, 21 Nov 2026): maze = TR labirent 26K KD 0, FR labyrinthe 22K, BR
  labirinto 14K KD 1, PL labirynt 13K, DE labyrinth 11K (+ labyrinth spiel 1.2K), IT labirinto 6.7K, JP 迷路 6.4K, MX laberintos 4.4K
  (ES 1.8K), SE labyrint 4.0K, NL doolhof 2.8K (+ spel 1.3K), US mazes 4.6K + maze game 2.7K, KR 미로 3.9K; word chain = US word chain
  game 12K KD 12, JP しりとり 11K KD 5 (elsewhere under 900); yut nori US 700; janggi US 50 (Korea only). Already ours: 지뢰찾기 58K, 솔리테어 22K, 오목 10K, 마작 7.5K, 수박게임 6.6K, 스도쿠 4.0K. 36 Questions / Hot Takes cards got pl, nl, sv and ja on
  20 Nov (hand-written; Polish kept gender-neutral like the other decks), so every couples deck is now in all 12 languages.

## Apple Game (사과게임, 21 Nov 2026)
`src/games/applegame/` (id `applegame`, /games/apple-game/, ko 사과게임 102K KD 5; Shoaib approved the "Orchard Crate" mockup on
https://claude.ai/artifact/E7AdH1j3t796udetfcGSdf). `engine.ts` (shared with the table): a 17 × 10 crate of apples 1–9 from a seed
(`deal`, small numbers a little likelier, the crate adds up to a multiple of 10; `golden` = 8 golden apples worth 2, Daily only), `pick` a box
that adds up to exactly 10, `findTen` (summed-area table, the tightest box hugging its apples: Teach me and the end of a Relax game), boxes
encoded as 4 base-36 chars. Own frame (Cozy kit; CozyStart got `diffLabel`): Classic 2 min (board `solo`), Relax no clock (recorded as
`easy`, no tab), Daily one try a day (board `daily`, starting it counts), Challenge = race plugin `tables/src/plugins/applegame.ts`
(same crate, the browser sends every box so far, the table replays them; ≤ 1 box per 200 ms; 121 s). Phones held upright see the crate
turned a quarter (10 × 17; drawing only). Numbers in Lilita One (`/fonts/applegame.css`). Stars at 60/90/120 apples. Tests:
`/home/claude/tools/apple/sim.ts` (greedy bot ~128 apples with no clock), `plugsim.ts`, `/home/claude/tests/apple/play.py` (phone + desktop
Relax to the end card with Hops' hints), `classic.py` (2-minute clock with Playwright's clock, Daily's golden apples).
The Cozy bar now sits above the board (`z-index: 5`), so Hops' bubble is never hidden under a big board.

## Spot the Difference (間違い探し / 틀린그림찾기, 21 Nov 2026)
`src/games/spotdiff/` (id `spotdiff`; slugs on each market's term, Ahrefs in games.ts and the project doc gamelake-spot-difference-hidden-objects:
en spot-the-difference, pt jogo-dos-7-erros, de suchbilder, ja machigai-sagashi …). Shoaib approved the looks canvas
(https://claude.ai/artifact/AMcz6oJSxbJ1nHRSt3v7vZ) and the picture preview (https://claude.ai/artifact/N5AzcvmFgFpJhBQSBAdSkA).
- Pictures are DESCRIBED, not drawn: `art/props.ts` + `art/props2.ts` + `art/props3.ts` (~150 props: shapes with colour roles, `ops`
  they can change by), `art/scenes.ts` + `art/scenes2.ts` + `art/scenes3.ts` (30 scenes of 400 × 280 with slots; a slot's `avoid`
  lists the ground's colours, so a grey rock never stands on the grey moon), `art/build.ts` (`buildLevel(scene, seed, d)`: picture A from
  the slots, then 5/7/9 differences of presence/colour/variant/count/flip/size/move, one per slot, boxes apart, big enough for the
  difficulty, inside the frame; `hit` with `TAP_PAD`), `art/render.ts` (the same layout in three looks as an `El` tree: `ink` Funny
  Pages, `wash` Watercolour Atelier, `clay` Clay Diorama; `toSvg` for tools). Content rules hold in the props (no pigs, flags, text,
  brands, alcohol). Check new props/scenes with `/home/claude/tools/spot/lint.ts` (every scene reaches its count, nothing out of
  frame), `same.ts` (A and B really differ at every difference) and `pixgen.ts` + `pixcheck.py` (renders A and B in all three looks
  and counts changed pixels inside each difference's box: anything near 0 is a difference nobody can see), and look at `preview.ts`
  (`ONE=1` = one picture per scene and look), or `sheet.ts` + `sheet.py` (`ONLY=`, `LOOK=`, `SEED=`: A and B of each scene, 4 to a PNG).
  `bounds.ts` + `bounds.py` check every prop's drawing stays inside its `box` (all variants and counts). Rules learned (21 Nov 2026, Shoaib found a ruler and a paper plane "moved" a few pixels
  that looked identical): a move is at least 40% of the thing's width (a third on Hard) and only where the slot's `room` allows it and
  it lands clear of its neighbours; a shrink is ×0.66 (Hard ×0.74) and never on things under 18 px; every colour change keeps ≥ 55
  RGB apart in every look (`apart`; Watercolour's white and cream are nearly one colour) and a thing never takes the colour of what
  lies under it (`standOut`); no `flip` on symmetric props; details must sit inside the prop's `box` (the cup's steam didn't); a change
  mostly covered by something drawn in front of it is skipped (`hidden`); ops whose change is a few pixels (a knob, a spark, a score
  line, a small handle) were taken off their props. pixcheck's lowest difference should stay above ~50 changed pixels (at 2×).
- `engine.ts` (shared with the table): `levelFor(d, n)` (own seed per level, scenes in a shuffled order per lap: never repeats),
  `dailyLevel(day)` (Normal, walk from `DAILY_FROM`), `onlineLevel(seed)`, `MISS_MS` 5 s a wrong tap, stars by `PAR_S`, `areaOf` (Hops'
  hint words). Looks are rewards of kind `spot` (`SPOT_LOOKS`: ink free, wash level 10, clay level 20; Rewards tab, swatch `rwSpot`),
  picked on the start card; `looks.ts` = each look's music (romance band) and sounds; fonts Lilita One / Fraunces / Fredoka; backdrops
  `spotdiff`/`spotdiffWash`/`spotdiffClay` (motif `magnify`).
- Page: own Cozy frame; pictures side by side or stacked, whichever is bigger; the picture is memoised (`PictureArt`) and circles,
  crosses and Hops' dashed hint ring sit in an overlay SVG. Boards = TIME (seconds incl. misses, fewest first; API `TIME_GAMES`),
  modes easy/medium/hard/daily; Teach me makes the run practice. Progress `gl-spotdiff-level-<d>`, bests `gl-spotdiff-best-*`,
  daily `gl-spotdiff-daily-<day>` (ONE_SHOT, bit appended to DAILY_BITS).
- Online 2–4 (live plugin `tables/src/plugins/spotdiff.ts`, hz 0): one Normal level from the table's seed, every tap goes to the table
  and is judged with `hit`; first tap wins a difference (circled in that seat's colour), a miss freezes the seat `FREEZE_MS` 2 s, most
  wins, 3 min cap; Hops in empty seats finds one every 9–17 s. Input changes set `dirty` so the next step saves and sends.
- Guide diagram kind `spotdiff` (`SpotDiffDiagram.tsx`: a real level, `marks`, `hint`, `look`); en how-to-play-spot-the-difference.
  Cover rendered from the real art: `/home/claude/tools/spot/cover/make.ts`. Tests: `/home/claude/tests/spot/play.py` (desktop Normal +
  phone Easy to the end card with a miss), `looks.py` (wash/clay + Teach me), `net.py` (two browsers on one table to both end cards).
- Variant page `spotdiff-hard` (Ahrefs 21 Nov 2026: JP 間違い探し 難しい 2.9K KD 0, BR jogo dos 7 erros difícil 1.1K; `<SpotDiff hard>` opens on
  Hard). No guide articles: no question term reaches 900 in any market (US "can you spot the difference" 200 is the biggest).
- Hidden Objects (below) is built on the same prop kit.

## Hidden Objects (숨은그림찾기 / Wimmelbild, 21 Nov 2026)
`src/games/hidden/` (id `hidden`; slugs on each market's term in games.ts: en hidden-objects, de wimmelbild, fr objets-caches, ko hidden-objects,
ja kakushie …; gameSeo titles for en/de/fr/ko, the markets whose term passes 900). Shoaib approved the canvas "Hidden Objects: looks and
screens" (https://claude.ai/artifact/GkLZUZaU4YvVBL9xcEWtVy) and chose ALL THREE looks, unlocked by level like Spot the Difference.
- Pictures reuse Spot the Difference's 30 scenes and ~150 props. `engine.ts` `buildLevel(scene, seed, d)`: picks standing spots from
  surface slots only (never `AIRBORNE` kinds or bird-only slots: nothing floats in trees or sky), piles clutter there, then places
  6/8/10 targets (`COUNT`) whose kind appears nowhere else in the picture (`TARGETS`, 48 kinds), scaled by `RULES[d]` (size, how much
  clutter may cover it, area floor); targets go after their slot's item so clutter can partly hide them. `hit` with a pad (the page sends
  its finger reach at its zoom). `levelFor`, `dailyLevel` (Normal, from `DAILY_FROM` 2026-11-22), `onlineLevel(seed, scene)`, `starsFor`
  by `PAR_S`, `areaIndex` (Hops' hint words). Check every scene × difficulty × seed with `/home/claude/tools/hidden/check.ts` (shortfalls,
  duplicates, out of frame: must say 0) and look at `sheet.ts` + `shot.py`.
- Looks (`render.ts`, `HLOOKS`): `sticker` Sticker Market (the ink render), `curio` Curio Shop (colours pulled to walnut + a lamp glow,
  Cormorant), `pencil` Pencil Hidden Pictures (paper + graphite; found things turn to colour, Patrick Hand). Rewards kind `hidden`
  (`HIDDEN_LOOKS`: sticker start, curio level 10, pencil level 20; Rewards tab, swatch). The market's own look is free on its pages
  (`FREE_LOOK` in strings.ts: en/fr curio, ko pencil, the rest sticker). Pick kept in `gl-hidden-look`.
- Page (Cozy frame): pan/drag, pinch, wheel zoom and a minimap; phones start on "cover" zoom, computers on "fit"; until the player zooms
  or drags the view refits when the frame changes size (`touched`), and a zoomed view may pan `MAP_ROOM` past the bottom so nothing stays
  under the minimap. The list sits beside the picture on wide frames (≥ 760 and wider than tall), in a tray below otherwise. Boards
  TIME (`TIME_GAMES`), modes easy/medium/hard/daily; a hint makes the run practice. Keys `gl-hidden-pick`, `gl-hidden-level-<d>`,
  `gl-hidden-best-*`, `gl-hidden-daily-<day>` (ONE_SHOT, bit appended to DAILY_BITS).
- Online 2–4: live plugin `tables/src/plugins/hidden.ts` (a copy of Spot the Difference's: first tap wins a thing, a miss freezes 2 s).
- Guide how-to-play-hidden-objects (diagram kind `hidden`, `HiddenDiagram.tsx`: a real level, `found`, `hint`, `look`). Cover
  `/home/claude/tools/hidden/cover/make.ts`. Tests `/home/claude/tests/hidden/play.py` (desktop Medium + phone Easy to the end card,
  minimap taps), `extra.py` (guide, sticker look, ko/de), `net.py` (two browsers to both end cards).

## Koi-Koi (花札 こいこい, 21 Nov 2026)
`src/games/koikoi/` (id `koikoi`, /games/koi-koi/, ja /ja/games/hanafuda/; Ahrefs JP 花札 58K KD 10, こいこい 10K KD 10; look A 「漆と金」 of the
approved canvas "GameLake Japan games: looks and HUDs" https://claude.ai/artifact/SzCugT483FFQ3abmmiimJC; own Cozy frame). `engine.ts`: 48 cards,
id = month × 4 + slot (`CARDS`, slot 0 the month's best card), `deal` (redeals four of a month on the field), `play`/`pick` (two matches wait for a
choice: step pickHand / pickDraw), `decide` (こいこい / 勝負), `yakuOf` (five/four/rainy four/three brights, 萩鹿蝶, red poem / blue ribbons, 5 animals,
5 ribbons, 10 plains, flower and moon viewing), `scoreFor` (×2 at 7+, ×2 if the other called koi-koi), no score when both hands run out. Bots: Easy
loose, Medium greedy by `worth`, Hard = 60 guesses of the hidden cards played out with Medium per move (`rollouts`, ~18 ms a move) plus a careful
koi call; the game is luck-heavy (sims `/home/claude/tools/koikoi/sim*.ts`: Medium beats Easy ~70%, Hard edges Medium). Content rule: July's
animal card is drawn as a bush-clover spray with a gold moon (no boar) and the yaku is 萩鹿蝶 / "Clover, Deer & Butterflies" in every language.
Points are a score only (ja keeps the unit 文 from the mockup); nothing is staked. Cards are original SVG (`Card.tsx`), also baked into the cover
(`koikoiLacquer` in covers.js, `KOI_CARDS`: re-render the card markup if Card.tsx changes). Match of 3/6/12 months (`gl-koikoi-pick`), the month's
winner deals next. Guides (Ahrefs all 12 markets, 21 Nov 2026, project doc gamelake-ja-ko-game-demand; Shoaib chose option 1: clover art + one plain line that
traditional decks show a boar / 猪鹿蝶): en hanafuda-cards (hanafuda cards 5.3K KD 1; ja hanafuda-tsuki on 花札 月 2.0K + 種類 1.0K), ja
hanafuda-rules (花札 ルール 7.0K KD 8) and ja hanafuda-yaku (花札 役一覧 6.3K KD 0 + 役 3.2K). Their English sources are `noEn: true` (new Article
flag: source only, no English page, route, sitemap or listing; for guides only another market searches). Diagram kind `hanafuda` (rows of card
ids + labels, `HanafudaDiagram.tsx`, draws `HCard`). Game titles: en/pt/fr lead with "Hanafuda" (US 18K KD 42, BR 2.9K, FR 1.8K); other markets
have nothing ≥900. Online 1v1 (21 Nov 2026): turn plugin `tables/src/plugins/koikoi.ts` (option `length` 3/6/12 months; moves `{card, choice}` /
`{pick}` / `{koi}` / `{next}` between months, both ready, Hops at once; each seat gets the round turned so its cards are side 0 and the other
hand and pile are −1s, so the page renders online exactly like offline). Test: `/home/claude/tests/koikoi/play.py` (phone + desktop, en + ja, a whole match to the end card).

## Hyakunin Isshu karuta (百人一首, 21 Nov 2026)
`src/games/karuta/` (id `karuta`, /games/hyakunin-isshu/ in every language; ja 百人一首; Ahrefs JP 百人一首 66K KD 14, 百人一首 ゲーム 1.5K KD 1,
かるた 4.5K; outside Japan under 900: hyakunin isshu 200 worldwide, US karuta 3.1K is mostly a Discord bot, KR 백인일수 80). Look A 「平安の座敷」
of the approved canvas "GameLake Japan games: looks and HUDs" (tatami, purple-and-gold heri, cream paper scrolls, green-edged torifuda, gold
glow on Teach me); own Cozy frame, upright only. Poems `poems.ts` are GENERATED by `/home/claude/tools/karuta/gen.py` from StoneLabs
hyakuninissyu-csv (Unlicense; cloned in /home/claude/dl/karuta/sl): kanji halves, the reading split into morae (kana + romaji), 決まり字 length
in morae, the torifuda lines, poet. `engine.ts` (pure): `deal` (8/12/15 cards a side + half as many dead cards 空札, `SIDE_N`), `next`, `touch`
(take = own side −1; from the other side = you send one of yours, 送り札; wrong card or any card on a dead read = お手つき: the other side
sends you one and you're locked for that read), `close`, timing `shown` (one mora every `MORA_MS` 230, `HALF_GAP_MS` between the halves),
`decidedAt`, `hopsAt` (Easy second half + 2.3–4.1 s, Normal + 1.5–3 s, Hard 決まり字 + 0.9–1.9 s; `/home/claude/tools/karuta/sim.ts`:
beginners win Easy ~95%, Normal ~15%, only 決まり字 players beat Hard). Options on the start card: Romaji (default on outside ja: cards and
reader in Latin letters, breaking only between morae) and Show deciding syllables (purple underline). Card size comes from the count on
the fuller side (`--n`, `--n2`: one row or two, whichever is bigger). Online 1v1 (21 Nov 2026, live plugin `tables/src/plugins/karuta.ts`,
hz 0): the table deals Normal (12 a side), reads on its own clock (`readAt`; pages show the reading from `table.local(readAt)`, the page's
clock is Date.now) and judges: a wrong card is a fault at once; the first right claim opens `WINDOW_MS` 600 and the claim with the
smallest `e` (ms into the read on that screen) takes it, `e` clamped to the read and to `MAX_LAG_MS` 900 before arrival, so a slow
connection doesn't lose a race it won (`/home/claude/tools/karuta/plugsim.ts`: equal hands at 250 vs 30 ms lag split 400–409). The
reading order stays on the table (the view sends only the poem being read). The page draws the view through `fromView` (side 0 = mine);
Hops (Normal) takes an empty or left seat. Online on phones drops the counts panel. Test `/home/claude/tests/karuta/net.py` (two browsers
on wrangler dev + pages dev, one fault, to both end cards). Guides (ja only, English sources `noEn`, both
GENERATED by `/home/claude/tools/karuta/articles.py` from the same data): hyakunin-isshu-ichiran (百人一首一覧 13K KD 8 + 一覧 5.7K) and
hyakunin-isshu-oboekata (百人一首 覚え方 6.9K KD 0 + 暗記 2.3K, 一日で覚える方法 1.1K, 決まり字 900). Cover `karutaTatami`. Music gameMusic
`karuta`. Tests `/home/claude/tests/karuta/play.py` (a bot reads the reader's kana and taps the card; phone en romaji + desktop ja, one fault,
to the end card), `full.py` (full-screen corners).

## Shogi (将棋, 21 Nov 2026)
`src/games/shogi/` (id `shogi`, /games/shogi/ in every language; ja 将棋, ko 쇼기; Ahrefs JP 将棋 178K KD 35, 将棋ゲーム 82K, 無料将棋 13K,
将棋 無料 9.2K, ゲーム 無料 2人 1.8K; US shogi 9.7K KD 72, shogi game 2.7K). Look A 「榧と墨」 of the approved canvas "GameLake Japan games:
looks and HUDs": washi, kaya board in a gold frame, pentagon pieces with ink kanji (promoted ones red: と 杏 圭 全 馬 龍; sente's king 玉,
gote's 王), komadai stands, player cards with thinking time (red edge = side to move), kifu column + Hops' ink box + 待った/投了 on wide
frames (≥ 700 px and a board ≥ 300; side columns 170–250 px), on narrow ones two strips with the hands, a kifu line and 待った/ヒント/投了
(online: Resign sits in your strip, no kifu line). Own Cozy frame, upright only. `engine.ts` (pure, shared with the worker and the table):
81 squares, index = row × 9 + col (row 0 = gote's back rank, col 0 = file 9), cell = type | side << 4 (1–8 歩香桂銀金角飛玉, +8 promoted),
`hand[side][type]`, moves `{from, to, promo}` / drops `{from: -1, drop, to}`; `legalMoves` (own king safe, 二歩 and dead drops in
`dropMoves`, 打ち歩詰め checked), `apply` (mate = no legal move; 千日手 = 4th repeat of `keys`, draw unless one side checked every ply
(`checks`) → that side loses; MAX_PLIES 320 → impasse count `points`), `resign`, `why` (Teach me), `hist` = type × 1e6 + 1e5 if it took +
`encodeMove`. Kifu: Japanese ▲7六歩 / 同 / 打 / 成 in ja, Western P-7f / Bx2b+ / B*5e elsewhere; board coordinates 一–九 (ja) or a–i.
Bot `bestMove`: alpha-beta over pseudo-legal moves + drops with capture quiescence; Easy depth 1 + wide noise, Normal 2, Hard iterative
to 4 in 1.8 s (`bot.worker.ts`); sims `/home/claude/tools/shogi/sim.ts` (Normal beat Easy 4–0, Hard beat Normal 6–0), rules
`/home/claude/tools/shogi/rules.ts`. Take back pops to your last turn (vs Hops two plies) and makes the game practice. Online 1v1: turn
plugin `tables/src/plugins/shogi.ts` (seat `sente` swaps by round, resign = act `{resign: true}`, Hops = Normal at 200 ms, `turnS` 60),
`/home/claude/tools/shogi/plugsim.ts`. Diagram kind `shogi` (`ShogiDiagram.tsx`: rows of codes P L N S G B R K +P …, lower case = gote,
`move` green, `mark` amber, `hand`). Guides (`/home/claude/tools/shogi/articles.py`): en how-to-play-shogi (published), ja shogi-rules
(将棋 ルール 3.4K KD 0), ja shogi-no-koma (将棋の駒 2.9K KD 0; English source `shogi-pieces` is `noEn`). Page guides
`/home/claude/tools/shogi/guides.py`. Cover `shogiKaya`. Music gameMusic `shogi`. Tests `/home/claude/tests/shogi/play.py` (phone en
resign, desktop ja to mate), `rules.py` (2 players: promotion dialog, a drop, kifu), `net.py` (two browsers), `full.py` (corners).
Light Cozy looks set `--surface-raised`/`--ink`/`--ink-muted` on `.look` so the online seats under the board read on paper (karuta too).
Tsume shogi (詰将棋, 21 Nov 2026; Ahrefs JP 詰将棋 10K KD 4, 詰将棋 とは 1.0K): a puzzle mode of the same component, its own variant page
`shogi-tsume` (/ja/games/tsume-shogi/, every language; `<Shogi tsume>` opens on the puzzle menu; the main menu has a 詰将棋 card).
`src/games/shogi/tsume.json` = 300 mate-in-1, 300 mate-in-3, 150 mate-in-5 problems GENERATED by `/home/claude/tools/shogi/tsume.ts <n>
<count> <seed>` (random positions, gote holds every other piece, kept only when sente mates in exactly n with checks only, sente's move
unique at every step of the main line, gote's longest defence with board moves before drops); merged and de-duplicated by hand
(see the session's merge snippet: one file per level, `{1,3,5}` keys). Never use published problems. `tsume.ts` loads it lazily,
`tsumeState` builds the State (gote's hand = the rest), `dailyTsume` walks the 3-move set from `TSUME_DAILY_FROM`. Play: only checks
are offered; a check that isn't the main line is refused ("not that one", counted as a miss); the defender's reply comes from the line;
a wrong check plays a soft `unflag`, never `boom` (Shoaib, 21 Nov: the boom made it feel broken), and after three Hops shows
the move; Hint = the next line move; progress `gl-shogi-tsume` (solved indexes per level), daily done `gl-shogi-daily-<day>`; recorded as
practice (no board, not in DAILY_BITS). `engine.inCheck` is false for a side with no king (the attacker in tsume). Guide ja
tsume-shogi-toha (English source `what-is-tsume-shogi` is `noEn`), examples cut from tsume.json by `/home/claude/tools/shogi/tsume_article.py`
(indexes 1:0, 1:3, 3:3: keep those problems in place if the file is regenerated, or re-run the script). Test `/home/claude/tests/shogi/tsume.py`.

## Go (囲碁 / 바둑, 21 Nov 2026)
`src/games/go/` (id `go`; slugs go-game, juego-go, jogo-go, go-oyunu, jeu-de-go, go-spiel, go-gioco, gra-go, go-spel, ja igo, ko baduk (each market's biggest term, Ahrefs 21 Nov: FR jeu de go 5.9K, TR go oyunu 1.9K, DE go spiel 1.7K, PL gra go 1.5K; titles in gameSeo.go);
names Go / 囲碁 / 바둑; JP 囲碁 28K KD 30, KR 바둑 4.9K KD 65). Look C 「白磁と青磁」 of the approved Go canvas (pale paulownia board, celadon
cards and bowls, flat matte stones, move numbers on demand; own Cozy frame, upright only). `engine.ts` (pure, shared with the worker and
the table): 9/13/19 lines, index = row × n + col, cells 0/1/2, simple ko, no suicide, two passes or `maxPlies` end it and `finish` counts
the Japanese way (`count`: territory + prisoners, komi 6.5); dead stones by `deadStones` (play-outs from the end position, SEEDED from the
game so the table and both pages agree). `Fast` = padded board with chains and pseudo-liberties (atari test count × sumSq = sum²) for
play-outs; Hops = UCT + RAVE (`search`, ~12K play-outs/s on 9×9, 3.5K on 19×19): Easy 0.15 s + noise, Normal 0.55 s, Hard 1.6 s (× 1.25 / 1.5
on bigger boards). He passes when the other side passed and he leads on the count, or when no empty point touches both colours
(`openPoints`) and nothing live can be taken. Sims `/home/claude/tools/go/sim.ts` (9×9: Normal beat Easy 4–0, Hard beat Normal 5–1),
`plugsim.ts`, `dead.ts`. Page: touch screens tap twice (ghost then stone), Pass, Take back (vs Hops two plies), Resign, Hint via Hops'
face; the end shows territory squares and faded dead stones. Online 1v1: turn plugin `tables/src/plugins/go.ts` (option `size` 9/13/19,
label `opt.board`; Black swaps by round, `{at}` with −1 = pass, resign act, Hops = Normal at 200 ms, `turnS` 45). Diagram kind `go`
(`GoDiagram.tsx`: X/O stones, b/w dead, x/o territory, * ring, ! no-play, labels). Guides (`/home/claude/tools/go/articles.py`): en
how-to-play-go, ja igo-rules (囲碁 ルール 3.9K KD 0 + 囲碁ルール 1.8K); KR 바둑 두는법 30, so no Korean guide. Page guides
`/home/claude/tools/go/guides.py`. Cover `goCeladon`. Music gameMusic `go`. Tests `/home/claude/tests/go/play.py` (desktop ja to a count,
phone en resign, 19×19/13×13 shots), `net.py` (two browsers to a counted end).

## Daifugō / President (大富豪, 21 Nov 2026)
`src/games/daifugo/` (id `daifugo`, /games/president-card-game/, ja /ja/games/daifugo/; Ahrefs JP 大富豪 32K KD 8 (shared with TV dramas),
大富豪 ルール 6.0K KD 1 (+ ルール 一覧 2.0K), 大富豪 オンライン 2.9K, 無料 1.6K; US president card game 1.1K KD 4; everywhere else under 900.
DE "Arschloch Kartenspiel" 1.4K KD 0 left out on purpose: the name is vulgar). Neon izakaya look (lanterns 酒/宴), own Cozy frame, upright
only (`UPRIGHT`). `engine.ts`: 53 cards (`JOKER` 52, id = rank × 4 + suit, rank 0 = 3 … 12 = 2), 4 seats (you, Mika left, Hops top, Ren
right), plays = sets 1–4 or runs of 3+ in a suit (joker fills one gap / extends a set), ♦3 starts the first game, 8 cuts the table (8切り),
4+ of a kind = revolution (革命), the lone joker loses to ♠3 (スペ3). From game 2 the ranks swap cards (大貧民 → 大富豪 2 best, 貧民 → 富豪 1;
`owe`, the rich give back their choice in phase "give"). Bots: Easy loose, Medium cheapest by `cost` (holds joker/2s while the hand is big),
Hard = 14 guesses of the hidden hands × the 6 cheapest plays + pass, played out by Medium (`rollout`, ~10 ms; sims
`/home/claude/tools/daifugo/sim.ts`, `hardsim.ts`). Match of 3 or 5 games (`gl-daifugo-pick`), points 3/2/1/0 per place. Teach me = the Hard
move. Guide: ja daifugo-rules (大富豪 ルール; English source `president-card-game-rules` is `noEn`), diagram kind `daifugo`
(`DaifugoDiagram.tsx`). Cover `daifugoNeon`. Music gameMusic `daifugo`. Test `/home/claude/tests/daifugo/play.py` (phone + desktop, en +
ja, a 3-game match to the end card). Cozy end cells: a word value (a rank) of 7+ characters gets the smaller `.long` size.
Online (21 Nov 2026): turn plugin `tables/src/plugins/daifugo.ts`, 2–4 people (engine seats without a person are Hops at Medium inside
the plugin, named Sora/Mika/Hops/Ren by engine seat), option `length` 3/5; moves `{cards}` / `{pass}` / `{give}` (every owing person at
once, `pending`) / `{next}`; each seat sees the game turned so it is seat 0, other hands as −1s; the winner is decided between the people
only. On a tight online table (`data-online`) the field never catches taps (`.field { pointer-events: none }`, buttons above it).
Two-browser tests: `/home/claude/tests/cardsnet/net.py koikoi|daifugo` (the local guest limit lives in D1 `attempts`: clear it between many runs).

## French Tarot (jeu de tarot, 28 Nov 2026)
`src/games/tarot/` (id `tarot`; en French Tarot /games/french-tarot/, fr Tarot /fr/jeux/jeu-de-tarot/, plain names elsewhere; `indexIn` en + fr:
Ahrefs FR jeu de tarot 66K KD 17, US french tarot 800, every other market under 900; research in the project doc gamelake-french-tarot).
Shoaib approved the standalone "Parisian brasserie" look (canvas https://claude.ai/artifact/8LNZ7WgUCxwi9HJADVmEyp; no flags, French by
textures): its own bar is a lacquered shop-front fascia (`.fascia`, `data-gl-bar`: brass round buttons, HopChip, gilt "Tarot" in
Playfair small caps, AudioMenu, DndEye, full screen), green baize in a walnut rail, cream enamel plaques, paper cartouches, a Seyès
notebook score sheet (Caveat), gilt buttons. Fonts boardroom.css + letterpress.css + velvet.css. Own start card (cartouche, Play
sticky), deal-end cartouche with a Made/Down stamp, match end = `cozyEnd`. Upright on phones (`UPRIGHT`).
- Cards: the 1898 Tarot Nouveau (public domain), cleaned (stamps, maker's text removed), `public/tarot/<key>.webp` 400 × 720 + `m/` 200 ×
  360 (srcSet); keys t1–t21, tx, s/h/d/c + 1–10 J C Q K. SOURCE.txt is an internal note: nothing in the game names the deck or a maker
  (Shoaib's condition). The old cards have no indices: `Face` draws a corner index (trumps a dark badge, suits a cream tag; fr V C D R).
- `engine.ts` (pure, shared with the table): FFT rules for 3/4/5, ids suit × 14 + rank − 1, trumps 56–76, Excuse 77, points doubled
  (`pts2`), contracts Petite/Garde/Garde sans/Garde contre (`MULT`), `NEED` 56/51/41/36, dog/écart (`canDiscard`), 5 players call a
  King (`callOptions`), follow/trump/over-trump (`legalFor`), handfuls, petit au bout, slam, Excuse exchange; play goes to the RIGHT
  (seat s + 1 is on s's right: `POS` in the page). Bots: bids by `handStrength` (`BID_AT` per level), Easy loose, Normal `heuristic`,
  Hard samples hidden hands (`guessWorld` + `rollout`, ~2 ms a move; never reads hidden cards). `botStep` = one step for whoever acts.
  Sims `/home/claude/tools/tarot/sim.ts` (invariants: cards accounted for, scores sum to 0), `plugsim.ts` (plugin 2–5 seats, no leaks).
- Teach me = the Hard move with its reason (`Why` → `t.teach`), Hops' bid, his discards, his King. Board = vs (`finishVs("tarot")`).
- Online 2–5: turn plugin `tables/src/plugins/tarot.ts` (a table of 2 plays the three-player game with Hops; option `deals` 3/5/10;
  moves `{bid}` `{call}` `{discard}` `{card, show}` `{next}`; the view hides other hands, the dog until turned over, the écart (taker
  only) and the hidden partner until the called King falls; engine seats stay as they are, the page turns the table round `me`).
- Guides: page guides in 12, en how-to-play-french-tarot, fr regles-du-tarot (the scoring section answers "comment compter les points
  au tarot"), diagram kind `tarot` (`TarotDiagram.tsx`, the real card faces). Cover `/home/claude/tools/tarot/cover/make.py`.
  Music gameMusic `tarot` (café musette), own sounds `audio.ts` (`trSfx`). Tests `/home/claude/tests/tarot/play.py pc|ph [locale]
  [players]` (out/ on 8791, a whole match through the real UI to the end card; `__GL_TEST__` plays Hops' seats fast), `net.py`
  (wrangler dev 8788 + pages dev 8790, two browsers to both end cards).

## Reaction Time Test (반응속도 테스트, 21 Nov 2026)
`src/games/reaction/` (id `reaction`, /games/reaction-time-test/, ko 반응속도 테스트 80K KD 6 + 반응속도 9.7K; "Signal Lab" look, own Cozy frame).
`engine.ts` (shared with the table): five tries (`TRIES`), seeded waits 1.5–4.5 s and Aim spots (`plan(seed)`), times clamped 100–1500 ms
(`clampMs`), a too-soon tap = `EARLY` (0, costs the try, left out of `average`), points 500 − ms (`pointsOf`), words from fixed
thresholds (`tierOf`, sound ×0.88, aim ×1.9; never a claim about other players). Tests: Sight (red → green; the field's `data-step` is
set straight on the element and the clock starts at the rAF of the frame that shows it), Sound (`beep()` on audioCtx, its output
latency added) and Aim (target at `spot`, rendered with `flushSync` before that frame; only a tap on it counts). Tap times use
`e.timeStamp`; any key works for Sight/Sound (not Tab/Escape/F-keys). Board: only Sight, recorded `reaction-ms` with `board: avg`
(API mode `ms`, MIN board, kind "ms" shows "n ms"; a score under 100 ms is refused); Sound/Aim are `practice`. Bests
`gl-reaction-best-<test>`, pick `gl-reaction-pick`. Challenge = race plugin `tables/src/plugins/reaction.ts`: both get the same signals at
fixed moments (`signalAt`, `RACE_LEAD`, `RACE_GAP`), the browser sends its tries so far, the table refuses a try before its signal
(1.5 s slack) and scores the points (duration 37 s; worst case 33.3 s). Tests: `/home/claude/tools/reaction/plugsim.ts`,
`/home/claude/tests/reaction/play.py` (phone + desktop, Sight with an early tap, Aim). Content: `/home/claude/tools/reaction/content.py`.

## Typing Practice (타자연습, 21 Nov 2026)
`src/games/typing/` (id `typing`, /games/typing-practice/, ko 타자연습 164K KD 55 + 타자 연습 12K; "Study Desk" look from the approved Korean
mockups, own Cozy frame). The line sits on paper and is typed into a REAL text box under it, so every input method works (Korean IME,
phones' keyboards): composition is never judged until it ends (`compFrom`, `marks` shows composing letters as `pend`, never red).
`engine.ts` (shared with the table): speed = keystrokes a minute (`keystrokes`: Hangul by 두벌식 keys, `hangulKeys`, shifted doubles 1 key,
compound vowels/finals 2; Japanese = romaji letters of the reading, `toRomaji`; else 1 a character), shown as 타 (ko), 打/分 (ja) or WPM
(÷5, `shown`); Japanese types the READING (`Item.r`, hiragana, no punctuation; `normalize` turns romaji/katakana into hiragana and keeps
the half-typed romaji as `pending`; words lines are typed without spaces, `wordStarts` keeps the gaps on paper). Kinds: Key positions
(`keyLines` from the layout rows; Korean keys space-separated so the IME types each jamo alone), Words (`words/<l>.json`, top 500 from
wordfreq spelling kept only when Word Hive's filtered list has the word; ja from Word Ladder's kana lists; `/home/claude/tools/typing/words.py`),
Short sentences (`text/<l>.ts`: old proverbs + lines written for GameLake; `/home/claude/tools/typing/texts.py` writes the Latin ones),
Long passages (written for GameLake; Japanese split into lines with "\n"). Texts and words load per language with `import()`.
`layouts.ts`: the keyboard map on computers only (next key yellow, finger colour per key, `fingerOf`, `nextKey`; ko 두벌식, fr AZERTY, de
QWERTZ, tr Q). Paste and drop are blocked; boards (Sentences `solo` and Daily) need 95% accuracy and ≤ `MAX_KPM` 1800 (the API refuses
typing scores above `TYPING_MAX`, same number). Daily = 5 sentences per language per day (`dailyPicks`), one go (ONE_SHOT), bit appended to
DAILY_BITS. Challenge = race plugin `tables/src/plugins/typing.ts` ("first", byLocale): the seed picks 3 sentences on each page, the
browser reports sentences done (`n`), the table only takes n+1 and ≥ 1.5 s apart. Tests: `/home/claude/tools/typing/plugsim.ts`,
`/home/claude/tests/typing/play.py` (ko phone through CDP IME composition, en with a typo, ja romaji words, key positions) and `audio.py`.

## Word Chain (끝말잇기 / しりとり, 21 Nov 2026)
`src/games/wordchain/` (id `wordchain`, /games/word-chain-game/, ja しりとり (slug shiritori), ko 끝말잇기; Ahrefs: US word chain game 12K KD 12,
JP しりとり 11K KD 5, KR 끝말잇기 1.3K KD 7; "Hanji Scroll" look from the approved Korean set-2 mockup; own Cozy frame). `engine.ts`: `endOf` /
`startOf` / `startsFor` (Korean 두음법칙 via `dueum`: ㄹ → ㄴ/ㅇ, ㄴ → ㅇ before i-like vowels; Japanese: ー uses the kana before, small kana
count as big, a word ending in ん loses (`loses`); Latin: accents folded, Turkish ğ uses the letter before), `judge` (short / start / used /
unknown / dead = a killer word nobody could follow, refused except on Hard), `hopsWord` (Easy top 2,500 words, Normal 8,000, Hard all and
picks the word leaving you the fewest answers; Easy/Normal sometimes "can't think of one"), `normalize` (Japanese romaji/katakana → hiragana),
`dailyStart`. Dictionaries `words/<l>.json` (most common first, loaded with import()) are GENERATED by `/home/claude/tools/wordchain/words.py`
(wordfreq ∩ Hunspell base forms from npm dictionary-<l> in /home/claude/dl/wc, German nouns kept; ko/ja from the other games' filtered lists;
LDNOOBW + every language's pork words + the English ones; SOURCES.md). Modes: vs Hops Easy/Normal/Hard (boards easy/medium/hard = your
points), Same device 2–4 players (out on time-out, last one standing; not recorded), Daily (today's start word per language, 60 s alone,
ONE_SHOT, board daily). 15 s a turn on the incense stick. Real text input (IMEs work; Enter while composing sends after compositionend).
Teach me = Hops whispers a word (run becomes practice). Online 2–4 (21 Nov 2026): turn plugin `tables/src/plugins/wordchain.ts`
(the tables Worker imports all 12 dictionaries, ~0.8 MB gzip, and judges every word at Normal; `{word}` / `{give}`; time-out, give up
or a ん word puts that seat out, the chain carries on, last one standing wins; Hops = Normal for empty seats; `turnS` 15, `byLocale`);
the page draws the table's chain (`links`), other people's cards in Hops' colours. Sim `/home/claude/tools/wordchain/plugsim.ts`.
Music gameMusic `wordchain` (harp, rim). Cover `wordchainHanji`. Tests: `/home/claude/tools/wordchain/sim.ts` (Hops vs Hops in 12 languages,
두음법칙, ん, romaji), `/home/claude/tests/wordchain_play.py` (desktop vs Hops, phone Korean Daily to the end card).

## Maze (미로찾기, 21 Nov 2026)
`src/games/maze/` (id `maze`, /games/maze/; names from Ahrefs in games.ts: tr labirent 26K, fr labyrinthe 22K, pt labirinto 14K, pl labirynt
13K, de labyrinth 11K, ja 迷路 (slug meiro), ko 미로찾기 1.3K KD 0; "Lantern Garden" look from the approved Korean set-2 mockup
https://claude.ai/artifact/AjCvvJC7VQWLjNNX3JMunJ; own Cozy frame). `engine.ts` (shared with the table): a perfect maze carved from a seed
(`makeMaze`: depth-first walk, `open[i]` bits N1 E2 S4 W8, row-major, held upright; start top-left, exit bottom-right), `dist` = steps to the
exit, fireflies in dead ends ≥3 steps off the way (`flies`, spread out), sizes `SIZES` Easy 10×14 (3 flies), Normal 16×22, Hard 24×34
in the dark; `route` (drag never jumps more than 5 cells), `walk` (N E S W letters), `starsOf` (1 out, 2 half the fireflies, 3 all).
`draw.ts`: wide screens draw the maze turned (`layout` picks the bigger cell; `screenDir` maps arrow keys), the hedges/gravel are painted
once per size (`paintStatic`), each frame draws the trail (the way from the start: stepping back shortens it), fireflies, Teach me's lit
steps, the moon gate, the lantern and Hard's dark. Keys glide along corridors to the next junction, dead end, firefly or the gate.
Boards: every board is a TIME (seconds, fewest first): API `TIME_GAMES` = maze, modes easy/medium/hard/daily, `board: secs`; Teach me
makes the run `practice`. Daily = today's Normal maze (`maze-<day>` seed), one go (ONE_SHOT, bit appended to DAILY_BITS). Challenge =
race plugin `tables/src/plugins/maze.ts` ("first"): the browser sends its whole trail (≤4/s), the table walks it, refuses hedges and
trails longer than 4 + 24 steps a second, done at the gate. Music: gameMusic `maze` (dusk, bells, low flute, pad). Cover `mazeGarden`.
The trail timer reads `table` through a ref (useTable returns a new object every render and the clock re-renders often: with `table` in
its deps the timer was reset before it ever fired and no trail reached the table), and resends every second while the table's `mine.at`
lags (a trail faster than `MAX_STEPS_PER_S` so far is refused). Tests: `/home/claude/tools/maze/plugsim.ts` (plugin + 300 seeds a size), `net.py` (two browsers,
seed read off the socket, keys to the gate), `/home/claude/tests/maze/play.py` (phone drags / desktop keys
today's Daily to the end card; `daily.ts` prints the maze), `hard.py` (dark night, phone full screen).

## Yut Nori (윷놀이, 21 Nov 2026)
`src/games/yutnori/` (id `yutnori`, /games/yut-nori/ in every language; ja ユンノリ, ko 윷놀이; Ahrefs KR 윷놀이 3.9K KD 13; "Seollal Courtyard" look
from the approved Korean set-2 mockup; own Cozy frame). `engine.ts` (shared with the table): 29 spots (0 = 출발 bottom-right, 0–19 the edge,
20–28 the diagonals, `CENTRE` 22), `ROUTES` (edge, from corner 5, from corner 10, from the centre); a piece is `{at, r, step}` (−1 waiting,
−2 home); stopping on a corner or the centre switches route (`settle`), stepping past 출발 is home, stopping on it is not; `throwSticks`
(flat side up 0.6 each; stick 0 alone flat = 빽도 −1), `addThrow` (윷/모 owe one more throw), `movesFor` (stacks move as one), `play`
(stacking, catching = one more throw), `turnDone`/`nextTurn`, `hopsMove` (Easy half random, Normal greedy, Hard also weighs the danger of
the landing spot), `spotXY` for drawing. Turn flow: throw while throws are owed, then use the banked throws in any order (chips when there
are several); a fine pointer moves on click, a finger taps once to show the landing ghost and again to move. Every change goes through
`present` (sticks tumble, or the stack walks spot by spot), online events through a queue. Modes: vs Hops Easy/Normal/Hard (vs game,
`finishVs`), Same device 2–4 (`2p`), Online 2–4: turn plugin `tables/src/plugins/yutnori.ts` (the table throws; `{throw}` / `{piece, roll}`,
Hops = Normal for empty seats and timeouts, `turnS` 25). No Daily (the mockup has none). Music gameMusic `yutnori` (harp, flute, rim).
Cover `yutnoriMat`. Tests: `/home/claude/tools/yut/sim.ts` (plugin bot games for 2–4 seats; Normal beats Easy ~70%, Hard beats Normal ~59%),
`/home/claude/tests/yut/play.py` (desktop vs Hops and Korean phone 2 players to the end card), `net.py` (two browsers quick-match on
wrangler dev + pages dev, played to the end). Content: `/home/claude/tools/yut/content.py`. House rules on the start card and as table
options (`pieces` 4/2, `backdo` on/off; labels in onlineStrings `opt.pieces`/`opt.backdo`, kept in `gl-yutnori-rules`; `newGame(n, rules)`,
`State.back`, `throwSticks(rand, back)`). Not built from the mockup: teams.

- "Madang mat" redesign (30 Nov 2026, Shoaib approved the canvas https://claude.ai/artifact/TTiM3Q8HWfvRXHZEZVN973; built as drawn):
  the room frame (`ROOMS.yutnori`, `flat` + `floatBar`, buttons are black lacquer coins in room.module.css, `ownMusic` = gameMusic
  `yutnori`), not the Cozy kit. The whole screen is a straw mat: a straw rope across the top with each player hanging from it as a
  hanji tag (`.tag`: avatar, name, flag, Lv / your turn / thinking + clock, slots: filled = waiting, dashed ring = on the board, gold
  tick = home; places stamped on them at the end), the board a hanji cloth with a red silk border (`Art.tsx` `BoardCloth`, pieces
  `Mal` as HTML buttons over it; a waiting piece that may enter sits on the border under 출발), the sticks thrown onto the mat beside
  the board (under it on phones) with the call stamped in red brush, throws to use as hanji slips (used ones faded), the line, and
  Throw = the red lacquer bundle of sticks (Play on the start screen is the same button in the board's middle; both bob with a slow
  sheen). Own start screen `YutStart.tsx` (Players 2/3/4 `gl-yutnori-players`, Pieces 4/2 + Back-do `gl-yutnori-rules`, hanji friend
  code ticket via `useFriendCode`, Same device). NO difficulty: Play = `quickMatch(false, players, {pieces, backdo})` (fillers fill
  the seats), no table server = Hops in every other seat at Easy (practice, `yutnori-easy`); Same device 2–4 with Hops' hint. The end
  shows on the board (red 승 seal, "You win in n throws", Rematch / New players / Menu), no end card. A mouse previews the way on hover
  and moves on click; a finger taps once (numbered path + ghost, "Catch!" pill) and again to move. Engine: `thrown[]` counts throws,
  `out[]` + `resign()` (2 seats: the other wins; more: that seat's pieces leave and its turns are skipped), `placesOf()`; plugin takes
  `act {resign: true}`. Boards: Online only (`BOARD_TABS.yutnori = []`). Fonts self-hosted `/fonts/yutnori.css` (Gowun Batang Latin;
  Nanum Brush Script cut with pyftsubset to the 11 Hangul the stamps write: 윷 빽 놀 걸 승 출 발 도 개 모 이 — add a syllable there if a
  new stamp needs one). Words `ui.ts` (12 locales), sounds `sounds.ts` (`yutSfx`: clatter, wooden steps, two knocks for a catch, a
  bell home; a loss is two settling notes). The old Cozy start card, the Easy/Normal/Hard picker and the SeatPlates are gone.

## Janggi (장기, 21 Nov 2026)
`src/games/janggi/` (id `janggi`, /games/janggi/ in every language; ja チャンギ, ko 장기; Ahrefs KR 장기 1.0K KD 40; "Honey Wood" look from the
approved Korean set-2 mockup; own Cozy frame, dark-wood --cz colours). `engine.ts` (shared with the table and the bot worker): 9 × 10 points,
index = rank × 9 + file, 한 (red) on top, 초 (green) at the bottom moves first; cell = type | side << 3 (1 궁 2 사 3 상 4 마 5 차 6 포 7 졸);
`SETUPS` = the four 상차림 (한's row is mirrored so each side reads its own left to right); palace diagonals (`DIAG`), `pieceMoves` (포 jumps
exactly one non-포, can't take 포, palace diagonal over the centre; 마/상 blocked on the way; 졸 forward/sideways + forward palace diagonals),
`legalMoves` (never leave your general in check), `apply` (mate; 빅장 = the generals face on an open file and the next move doesn't break it →
points; two passes in a row or `MAX_PLIES` 200 → points; 차13 포7 마5 상3 사3 졸2, 한 +1.5), `canPass` (not in check), `bestMove` (pseudo-legal
alpha-beta with captures-only quiescence; Easy depth 1 + wide noise, Normal 2, Hard iterative to 4 in 1.5 s; runs in `bot.worker.ts`), `why`
(Teach me's reason: take / check / save / develop). Page: tap a piece, dots / rings show its moves, last move in gold, a checked general
pulses; pieces slide (stable ids per piece); you play 초 vs Hops (Hops gets a random 상차림), Two players flips the board to the side to move;
with no legal move and no check the turn passes by itself. Online 1v1: turn plugin `tables/src/plugins/janggi.ts` (seats swap 초 by round,
both 마상마상, `{from,to}` / `{pass}`, Hops = Normal at 200 ms, `turnS` 60). Music gameMusic `janggi` (dusk, nylon, pad). Cover `janggiWood`.
Tests: `/home/claude/tools/janggi/sim.ts` (Normal beats Easy 10–0, Hard beats Normal 6–0), `/home/claude/tests/janggi/play.py` (desktop vs Hops,
Korean phone two players, random legal moves to the end card), `net.py` (two browsers online to the end). Content: `/home/claude/tools/janggi/content.py`.
Move list (기보): `State.hist` (type × 10000 + from × 100 + to, +1000000 for a take, −1 a pass), shown beside the board when the frame has
≥ 200 px to spare (computers). Online each side gets a random 상차림 every round (the table's rand).

## Cozy revamps: Word Guess, Mahjong, 2048 (18 Nov 2026)
Shoaib approved the "Cozy game revamps" canvas (https://claude.ai/artifact/R6M2kdDQz8ahfADrdaZ3Aw); the shell (modes, Hops, end card) stays
standard, the stage, board, keys and cover take the game's own look. Fonts load with `addFontCss` (`src/games/shared/fontLink.ts`).
- Word Guess "Letterpress Café": cream paper scene (`wordguess` in scenes.ts, `cupring` motif), Fraunces tiles (`/fonts/letterpress.css`),
  sage right / ochre wrong spot (keeps its dot) / greige out; everything under `.cafe` in wordguess.module.css so Word Quad (same CSS file)
  is unchanged; the keyboard sits on a paper card (`.cafePanel`, not in a race); the typed and flip colours are `--typed-*` variables.
- Mahjong "Porcelain & Peony": the classic set painted like blue-and-white porcelain (`Tile.tsx`: 萬 characters, circles, bamboo, winds
  東南西北 with a letter, dragons 中 發 and a blue frame, four coloured flowers, blue seasons; every numbered tile has a small 1–9 in its
  corner). The old lotus / lily pad / koi suits are gone: diagram codes L/P/K now mean characters/circles/bamboo, G = dragons; guides and the
  two mahjong articles in 8 languages say so. Bone-white tile sides, pink pick glow, blue hint; blush tea-house scene (`peony` motif).
  The Christmas page keeps its red-and-gold sides and dark scene.
- 2048 "Terrazzo": speckled stone per value (sand → terracotta → olive → teal → indigo → plum → brass 2048) on a slate board, numbers in
  Space Grotesk (`/fonts/terrazzo.css`), brass Teach me; diagrams (GridDiagrams `TILE`) use the same stones.
- Covers `wordguessCafe`, `mahjongPorcelain` (and the Christmas Mahjong cover's faces), `g2048Terrazzo` in covers.js (fonts Fraunces and
  Space Grotesk added to scripts/covers/fonts).
- Jigsaw "The Gallery" (20 Nov 2026, Shoaib picked B of three on the canvas, boards JigsawGallery / JigsawGalleryPc): own frame (Cozy kit:
  CozyBar with time / pieces / moves, CozyStart with piece counts per difficulty, Daily and Challenge cards, `cozyEnd`), teal gallery wall
  (scene `jigsawGallery`), the canvas draws the gilded frame round the board (`FRAME_PHONE`/`FRAME_WIDE` in table.ts, the layout leaves room
  for it) and a velvet bench as the tray; a brass picture light above and a brass plaque (picture name, sponsor link, Christmas caption)
  under the canvas; Ghost / Edges / Picture in the dock; gold for Teach me and the snap glow. The canvas stays mounted behind the start
  card (`hidden`; the Table lives on it), Play carries on with the game in progress if it's the mode picked. The Christmas page uses it too.
- Water Sort "Perfume Atelier" (approved mockup on https://claude.ai/artifact/1XcA8dzx55NgJd2HsrnTn1): crystal flacons (`.glass` + `.cap` =
  stopper, gold collar, neck) on white glass shelves (`.row::after`), 12 scents as light/mid/deep gradients (`COLOURS` light/fill/deep,
  symbols kept), gold ring when picked, gold stopper + glow when finished (the lily cork is gone, words in all languages say gold stopper),
  plum arrow for Teach me, blush scene with a gold `arch`, its own win card (`atelierEnd` via `endSkin`, Cormorant from `/fonts/cormorant.css`).
  Diagrams (Diagram.tsx `WS`) use the same scents.
- Water Sort looks (20 Nov 2026, Shoaib approved the Themes board): rewards of kind `sort` (`SORT_LOOKS` in rewards.ts: atelier for everyone,
  matcha at level 20, moonlit for the 7-day-streak badge; tab "Water Sort looks" in Me → Rewards, swatch `rwSort`). `watersort/looks.ts`:
  per-look palettes in the SAME colour order (names and symbols never change), own music (`musicFor`, the Velvet romance band) and pour sound
  (`pourSound`). WaterSort.tsx reads `equippedOf(profile).sort`; the start card's Look row (`LookPicker`, CozyStart's new `extra` slot)
  equips it; vessels, shelf, end card and --cz colours change under `.matcha` / `.moonlit`; backdrops `watersortMatcha` / `watersortMoon`
  (passed as `sceneGame`, which wins over the page's own scene).

- Own frame for all four (18 Nov 2026, Shoaib: "like Ragdoll Ruckus / Rooftop Scramble", built as the phone + PC mockups on the canvas):
  kit `src/games/shared/cozy/` (`Cozy.tsx`, `cozy.module.css`, strings in `strings.ts`, 11 locales). GameShell `edge noCoach hideModes
  stats={null} hopInside noAudio look endSkin`; the game's own bar `CozyBar` (Menu, title + mode, stats, ONE sound button = the shared
  `AudioMenu` with Sound and Music switches, coloured from the game's --cz-* via --am-* in cozy.module.css (21 Nov 2026, Shoaib), `HopChip quiet`,
  full screen enter/exit via `gl-want-full`/`gl-want-exit`); start card `CozyStart` first (difficulty tiles, Daily and Challenge cards,
  Play; the pick is saved in `gl-wg-pick`/`gl-mj-pick`/`gl-2048-pick`/`gl-watersort-pick`), a `?table=` code, `#daily` or a Together
  `?play=` link skips it; end card `cozyEnd` (Water Sort keeps `atelierEnd`); full screen is edge to edge (`useCozy().rootProps` puts
  `data-gl-whole` and the stage height on the root, the shell's bar is hidden). Each game sets the `--cz-*` colours in its own `.look`.
  Full-screen corners (21 Nov 2026, Shoaib: "we are repeating this mistake"): the stage's own `--scene-radius: 17px` (minesweeper.module.css
  `.stage`) sits closer to the backdrop than any game's look, so a game's `--scene-radius: 0` never reached it and every Cozy game showed
  rounded corners with navy behind. Fixed ONCE in shell.module.css: `html.gl-full .stage.stageEdge { border-radius: 0; --scene-radius: 0 }`
  covers every edge game. Check with `/tmp`-free `/home/claude/tests/fullscan.py` (all game pages on a phone in full screen, corner pixels).
  The Challenge (online) card takes the same colours: `OnlineOverlay look={cz.online}` (21 Nov 2026, Shoaib: it showed the standard
  navy/lime card). In full screen `.look.look` sets `--scene-radius: 0` (the scene layer was rounded and navy showed in the corners
  on phones) and paints `--cz-full-bg` itself (the fixed `[data-player]` can't read the game's variables).

CSS order (24 Nov 2026, Kite Fight / Firefly Choir squeezed into the middle of their frame): moving from one game's page to another
inside the site, Next adds the new game's CSS BEFORE shared files the last page already loaded, so a shared kit rule can beat a game's
own class of the same weight. A kit class that games override by passing their own class beside it (`cz.look`, `cz.body`, `cz.dock`,
`cz.online`) keeps its base rule under `:where()` (zero specificity). Test a layout change by clicking from another game's page too,
not only by opening the page directly.

## Card games: the card-room frame (21 Nov 2026)
Shoaib approved the canvas "Card games: own frame" (https://claude.ai/artifact/TkijpPaaaaHvCZhoNRKsrY): all 21 card games (Solitaire, Spider,
FreeCell, Pyramid, TriPeaks, Golf, Hearts, Spades, Batak, Pinochle, Belote, Crazy Eights, Cribbage, Okey, Scopa, Briscola, Tressette, Scala 40,
Burraco, Machiavelli, Truco) sit in one shared frame drawn by GameShell when a game passes `room={{ id, title }}` (kit `src/games/shared/cardroom/`):
- `inRoom()` in GameShell turns on `edge noCoach hideModes hopInside noAudio`, takes `stats`/`below` off the shell and hands them, the modes and
  the game's children to `RoomFrame.tsx`: walnut bar (Menu = start card, `HopChip quiet`, title + mode, the game's stats, `AudioMenu` with the
  table's track, full screen; phones put stats and buttons on a second row), the table in a wooden rail on the game's own felt (`--felt-a/b`
  from `rooms.ts`), the game's `below` in a dock under it (`barBelow: true` puts it in the bar instead: the patience games' Undo/New game),
  the start card (How hard tiles from the game's own modes, Daily deal / Online / Challenge cards, Play; pick kept in `gl-room-pick-<id>`;
  a `?table=`, `?play=` or `#daily` link skips it) and `roomEnd` (cozyEnd in wood and brass, Hops' face as the stamp). Site tokens
  (`--splash` brass, `--surface*` walnut, `--ink` cream) are set on the look, so each game's own buttons and the online card follow; hard-coded
  lime in the card games was replaced by `var(--splash)` (21 Nov). Full screen is edge to edge like the Cozy kit (`useCozy().rootProps`).
- Games with their own setup step pass `options` (groups of choices shown on the start card, e.g. players 2/4, game length, Blind Nil on/off),
  `onPlay(mode)` (deals with them), `inPlay` (Play with the same mode just goes back to the hand) and `ask` (the game wants its setup: the
  start card opens again). Spades, Batak, Pinochle and Belote lost their own "New game of …" boxes; the Italian games and Burraco keep their
  in-table panel only as a fallback. Strings in `cardroom/strings.ts` (12 locales; the rest from the Cozy kit's strings).
- Music: each table its own track (`tunes.ts`: `tableTrack(spec)`, one synthesized band with comp patterns block/arp/strum/waltz/stride/
  offbeat/trem/milonga/sparse, basses walk/pluck/oompah/habanera, grooves brush/swing/waltz/tarantella/milonga/darbuka/shuffle/bossa/folk/
  polka/pop/shaker, leads with their own scales; voices and reverb from velvet/romance.ts). Specs and gains in `rooms.ts` (rendered RMS
  ~0.028 like the Velvet tracks, peaks < 0.3; check with an OfflineAudioContext render), names per locale in `ROOM_STRINGS.tracks`. Off until
  the player turns music on, like every game.
- The default card back `/cards/back.svg` is navy with a brass lattice (the lily pad is gone). Covers: `scripts/covers/cardroom.js`
  (`window.ROOM_COVERS`, loaded before covers.js and spread last into `COVERS`): the game's felt in a walnut rail with a brass line under a
  warm light, French cards drawn there, Italian/Spanish cards from covers.js's `itCard3` / `spCard`.
- Phones on their side (21 Nov 2026, Shoaib: Cribbage and Pyramid were cut off sideways; "if a game is better played in portrait, skip landscape"):
  every card game shows RoomFrame's "Turn your phone upright" card (`useSideways`, `.turnCard`, `turnTitle`/`turnSub` in 12 locales) and full screen
  locks portrait on touch screens (`toggleFull` from edgeFrame). Computers with a short window are not affected.
- Klaverjassen, Toepen and Plump joined the room (21 Nov 2026, Shoaib: "you missed these 2"): felts bruin-café baize, oak bar, Nordic blue;
  tracks Café Waltz / Bar Polka / Midsummer Polska; their own setup boxes moved onto the start card (`options`: deals/limit, rules,
  trump choice, laundry, preset, length; `setRule` saves them); covers in cardroom.js (beer mats `mat()`). 24 card games in the room now.
- A new card game (or board game, see below): add a `RoomId`, its felt and tune to `rooms.ts`, its track names to `strings.ts`, pass `room` to GameShell, and a cover
  function in cardroom.js. Fonts: DM Serif Display self-hosted (`/fonts/cardroom.css`).

## Board games: each its own frame (21 Nov 2026)
Shoaib approved the canvas "Board games: own frame" (https://claude.ai/artifact/8jUNqhUyS8BfrJQ9GP1ZmM; project doc gamelake-board-games-frames):
Chess, Checkers, Backgammon, Ludo, Reversi, 4 in a Row, Sea Battle, Dominoes and Mancala use the card-room frame mechanics (GameShell `room`,
`board: true`) but each has its OWN look, not walnut: `ROOMS[id].theme` in `cardroom/rooms.ts` (bar, line = accent, ink/muted, card, serif,
font css, `light` for Ludo) becomes the walnut/brass/cream tokens through `roomStyle()`, and `felt` is the game's desk. room.module.css
reads `--rail-a/b`, `--card-a/b`, `--glass` (no hard-coded walnut). Title fonts self-hosted in `/fonts/boardroom.css` (Playfair Display,
Cinzel, Bebas Neue, Baloo 2, Marcellus; OFL in LICENSES.txt); Lilita One from applegame.css. Board games show their cover on the start card
(`.boardIcon`), "2 players" is a side card (`twoSub`), and RoomFrame's turn card is skipped (`board`): they're in `UPRIGHT` instead.
Each has its own track (`rooms.ts` tunes, names in `ROOM_STRINGS.tracks`, RMS ~0.028). Setup steps live on the start card: Backgammon
(match length, cube), Ludo (players 2–4); the old in-board boxes are gone. Teach me is Hops' face (never a bulb button).
- Chess: Celtic pieces (lichess-org/lila `public/piece/celtic`, MIT, Maurizio Monge) filled solid white #f7f2e8 / black #3d3935, as
  `/public/chess/celtic/{w,b}{P,N,B,R,Q,K}.svg` (`Piece` is an <img>); maple #e0c094 / walnut #88532e squares.
  Standalone layout (30 Nov 2026, Shoaib approved the canvas "Chess: start, game, online and chat",
  https://claude.ai/artifact/1LU4SgdbgVTrGqWm26VfZt; build exactly that): room `flat`, own start screen `ChessStart.tsx`
  (`RoomSpec.startScreen`; `RoomStartApi.goTwo` = 2 players), no rim or box: the 52 px player strips sit on the board's top and
  bottom edges (online: `SeatPlates className={s.strip}`), a full-height column on the right (opening, moves, arrows, buttons),
  phones stacked edge to edge (strip, board, strip, a moves line, 5 buttons). On computers the frame's height = the cover column's
  (same formula as Dominoes, `--gh` in chess.module.css), so top and bottom line up. Online chat on a computer replaces the column
  (the felt hugs the board: rules at the end of room.module.css). Upright only. Sounds: ElevenLabs recordings in
  `public/chess/snd/` (SOURCE.txt), loaded once Sound is on, synth until then (`sounds.ts`).
- Checkers (30 Nov 2026, Shoaib approved the canvas "Checkers: start, game, online and chat",
  https://claude.ai/artifact/LhL2xvsWV7G5sJdUyM9HwB; built like Chess): room `flat`, own start screen `CheckersStart.tsx`, strips on the
  board's edges, a column with the move list (checkers notation `notation`/`squareNo` in engine.ts, square numbers 1–32 drawn on the
  board; online the table keeps the list, `log` in the plugin), the "You must jump" card (phones: a line instead of the moves) and
  Undo / Resign / New game (online: Resign alone in the middle cell; the plugin takes `act {resign: true}`). No draw offers (Shoaib).
  Your checkers are BLACK (were teal) and Hops' ivory: strings in 12 languages, page guides, the three articles × 9 languages and the
  `checkers` diagram (red/cream board, mahogany rim with a gold line) say black. Disc art in `Disc.tsx`. Upright only; corners square on phones.
- Reversi (30 Nov 2026, Shoaib approved the canvas "Reversi: start, game, online and chat",
  https://claude.ai/artifact/6EfHKcmyjkr85KTVYVHAPA; built like Checkers): room `flat`, own start screen `ReversiStart.tsx`, strips on
  the board's edges with each side's disc count (`DiscArt` in Disc.tsx; online the plates' stat, no piece), a column with the count
  bar, the move list (squares a1–h8 as the game names them, "--" = a pass, small letters/numbers on the board; online the table keeps
  it, `log` in the plugin), the pass card ("Hops has no move and passes", `passBy`; phones a line) and Undo / Resign / New game
  (online: Resign alone in the middle cell; the plugin takes `act {resign: true}`). Undo vs Hops goes back to before your last move,
  never on Hard. A placed disc's pop has no opacity (an opacity animation flattened the 3D and a new white disc showed black).
- Mancala "Village Rain on the mat" (30 Nov 2026, Shoaib approved the canvas "Mancala: start, game, online and chat"; upright only on phones, `UPRIGHT`,
  https://claude.ai/artifact/9uKmnizEFuAYhKxHhScfXt): room `flat`, own start screen `MancalaStart.tsx` (title, the board on its
  woven mat, brass Play = quick match or a local persona, the cream friend-code ticket, Same device, Daily puzzle). The board is
  SVG drawn by `art.tsx` from the canvas's own numbers (`MancalaBoard`, display order: your pits 0–5 and store 6; Mancala.tsx turns
  the real board round by 7 for side 1): across on computers, upright on phones (their store on top, your pits down the right).
  Pointing at a pit (or the first tap on a touch screen; the second sows) shows the sowing path with numbers and "Free turn" /
  "Takes N" at the landing pit. Carved plaques beside the stores are the players (phones: the store's number on the right); the end
  shows on the board (WIN stamp, the winner's store lit, "Biggest capture · free turns" from the plugin's `st`), no card. Same device
  = 2 on one device with Undo and Hops' hint in the bar (`hopInGame` off only there and in the Daily puzzle). No vs-Hops levels.
  Plugin takes `act {resign: true}`. Own sounds `audio.ts` (`mcSfx`), no music. Path/tag/hand layers in the SVG never catch taps
  (the preview sat on the pit and ate the second tap once). Words `ui.ts` (12 locales). Tests `/home/claude/tests/mc/play.py pc|ph`
  (out/ on 8791), `modes.py`, `net.py` (wrangler dev 8788 + pages dev 8790).
- Nine Men's Morris "Riverbank slate" (30 Nov 2026, Shoaib approved the canvas "Nine Men's Morris: start, game, online and chat",
  https://claude.ai/artifact/K2sqcFQKB3Z2dqFAMLe7wE): room `flat` + `floatBar` (pebble buttons, room.module.css), own start screen
  `MorrisStart.tsx` (quartz Play pebble with a slow sheen, slate friend-code ticket, Same device, the Flying switch
  `gl-morris-nofly`). The slate sits in a thick oak frame; brass nameplates and nine hollows (stones still to place) are set into
  the top (them) and bottom (you) rails; the middle square of the board is the scoreboard (Place · Move · Fly, whose turn, "Mill!",
  the result: no end card). Play = quick match or a local persona (Medium bot); Same device = 2 with Undo and Hops' hint. Plugin
  takes `act {resign: true}` and reports `mills` [White, Black] + `resigned`. Words `ui.ts`, sounds `sounds.ts` (`morrisSfx`).
- Chinese Checkers "Seats at the points" (30 Nov 2026, Shoaib approved the canvas "Chinese Checkers: start, game, online and chat",
  https://claude.ai/artifact/CEtypAUVmX6BGGcxqXG5f1): room `flat` + `floatBar` (frosted glass marble buttons), own start screen
  `CCStart.tsx` (players 2/3/4/6 `gl-chinesecheckers-n`, the star with the points in use lit and an amber glass Play marble in its
  middle that bobs and glints, cream friend-code ticket sized to the player count, Same device). Each player's glass seat card is
  parked at their own point (`Seat`, `data-slot` = the point's place on screen; phones tuck small cards into the gaps beside the
  points); the middle of the star shows the hop count while you plan a chain (each hop numbered on the board), "Finding players…
  n of m seated" and the result; places stamped on the cards at the end (no card). Play = `quickMatch(false, n)` (fillers take the
  seats) or local personas (`newRival`, bot level by `byBand`); Same device = 2–6 with Undo and Hops' hint. No difficulty, no "Fast",
  no pond friends. Plugin: `act {resign: true}` (2 seats: the other wins; more: that seat drops out and its turns are skipped, `out`),
  `moves` per seat. Words `ui.ts`, sounds `sounds.ts` (`ccSfx`). The Play marble's bob makes Playwright wait forever: click it with
  `force=True` in tests.
- Sea Battle "Chart Room" (30 Nov 2026, Shoaib approved the canvas "Sea Battle: start, battle, online and chat",
  https://claude.ai/artifact/UZ8jHhKQYWi14Rux5ak8hP; one of the most played games): room `flat` + `hopInGame`, own start screen
  `SeaStart.tsx` (navy chart table under a lamp, brass Play, parchment friend-code ticket). No difficulty: Play = quick match
  (a filler if nobody comes) or a local persona without a table server; you lay out the fleet while it looks (drag to move, tap
  to turn, `fitsAt`), Ready is sent once the table is placing. Battle: their big chart left (cartouche with name, flag, Lv,
  boats left), a column right (turn tag + Resign, your waters, the Fleet log); phones stack (their chart, turn tag, your chart
  small beside your fleet). A mouse fires on click with hover aim; a finger taps once to aim (crosshair + "Tap H6 again") and
  again to fire. The end shows on the charts (stamp, their hidden boats revealed: plugin view `left`, boats tagged `k` = which
  three), no card. Top-down ship art in `art.tsx` (Ferry, Tug, Rowboat, Sailboat, Canoe; `BoatArt.tsx` stays for the guide
  diagrams), words `ui.ts`, sounds `audio.ts` (`bsSfx`, a loss is two quiet notes). Plugin takes `act {resign: true}`. Chat is
  the Radio (room.module.css `[data-room="battleship"] .chatSlot`; parchment lines through the new `--chat-line-bg`/`-ink`,
  `--chat-mine-bg`/`-ink`, `--chat-input-bg`/`-ink` hooks in tableChat.module.css, copied to the phone sheet by TableChat).
- Ludo (30 Nov 2026, Shoaib approved the Ludo mockups on the board-games canvas: corner seats, the die in the active seat, the board
  as the start screen, the Finding screens): room `flat` + `hopInGame` (no Hops in the bar), own start screen `LudoStart.tsx` (the
  board IS the setup: your yard coloured, open seats with "?", a red PLAY die in the middle; "More ways to play": Play a friend,
  Same device = 2–4 on one device). NO difficulty levels (Shoaib: a dice game): Play = `table.quickMatch(false, 4)` (functions/rt
  /match now takes `size`), a 4-seat quick table where real people sit first and fillers take the rest 2–4 s in; while it looks,
  the Finding screen (`findLayer`, portalled into the room) shows players sitting down one by one. No table server (no internet, embeds)
  = Hops 1–3 at Easy on this device, straight away (practice). Seats are cards at the board's corners (`pod`, by display seat: you bottom
  left), the one playing holds the die and the line; phones stack them above/below the board (yours wide). Teach me only in Friends
  here. Typed chat at its quick tables too (`GameMeta.quickChat`, the approved mockup has it; same filter and gates as private
  tables). Never use a comma list in `@container` (`(a), (b)`): Safari drops the whole rule (30 Nov 2026 it broke Ludo's phone
  start screen on iPhones); write `(a) or (b)`. No music; ElevenLabs sounds in `public/ludo/snd/` (SOURCE.txt) through `audio.ts` (`ludoSfx`, synth until loaded). Board:
  Online only (`BOARD_TABS.ludo = []`). Test hook `__ludoEnd(winner)` with `__GL_TEST__`. Tests `/home/claude/tests/ludo/look.py`,
  `end.py pc|ph|pcfull|phfull` (out/ on 8791), `net.py` (wrangler dev 8788 + pages dev 8790: two browsers land on one table with 2 fillers).
- 4 in a Row (30 Nov 2026, Shoaib approved the canvas "4 in a Row: start, game, online and chat",
  https://claude.ai/artifact/TBkbqW8yW7bNCJc3M7jZGm; a layout of its own, not Chess's strips + column): room `flat` + `floatBar`
  (new RoomSpec flag: no bar strip, the bar's round buttons float in the corners, the game's stats = a scoreboard plaque top middle,
  phones put the plaque on a second row), own start screen `C4Start.tsx` (centred title, How hard, a round red PLAY disc, 2 players /
  online chips, the board rising from the bottom edge). The board stands between two clear tubes with each side's discs still to play
  (an avatar caps each tube, names under them; online the seat's avatar, flag, Lv and turn clock, a chat bubble while the chat is shut;
  no SeatPlates), then the turn line and Undo / New game (online: Resign; the plugin takes `act {resign: true}`). Undo never on Hard.
  No music (no `tune`, no gameMusic entry), no confetti or fireworks, its own soft sounds `audio.ts` (`c4Sfx`; a loss is two settling
  notes, never `boom`); `useOnlineRound` takes `sounds` for that. Tests `/home/claude/t/c4/play.py pc|ph|pcfull|phfull`, `net.py`.
- Tic-Tac-Toe (30 Nov 2026, Shoaib approved the canvas "Tic-Tac-Toe: start, game, online and chat"; built exactly as drawn): the frame
  IS the green slate in a wooden frame, room `flat` + `floatBar` + `hopInGame`; the bar's buttons are magnets (room.module.css
  `[data-room="tictactoe"]`: Menu red, sound blue, eye green, full yellow). Own start screen `TttStart.tsx` (preview grid, yellow Play,
  the friend code, Same device), players chalked either side of the grid (above/below on phones) with tally marks, the chalk tray
  holds the sticks (the lifted one = whose turn) and the round's button. Matches are first to 3 rounds (`TO_WIN`); online each round
  is a table round and the page keeps the match score (`useOnlineRound` `setEnd` only at match end). Play = quick match (persona
  filler) or a local persona; Same device = 2 on one device with Undo and Hops' hint. Own quiet sounds `audio.ts` (`tttSfx`), no
  confetti, no music. Plugin takes `act {resign: true}`. Layout switches on the FRAME's size (`container: tframe`): a container query
  never styles the container itself, and container units in a custom property resolve where it's USED (so grid tracks are `auto`
  and the board sizes itself from `--bs`).
- Dots and Boxes (30 Nov 2026, Shoaib approved the canvas "Dots and Boxes: start, game, online and chat"): an open spiral notebook on a
  navy desk, left page the handwritten score table (highlighter on whose turn, pen, Caveat from `/fonts/velvet.css`), right page the
  graph paper; phones a top-bound pad with player chips. Buttons are paper index tabs (room.module.css `[data-room="dotsandboxes"]`).
  Own start screen `DotsStart.tsx` (Grid 3/5/7 and Players 2–4 ticked like a form, Play, friend code, Same device). No difficulty:
  Play = `quickMatch(false, players, {size})` (fillers fill the seats) or local personas without a table server; Same device = 2–4
  on one device with Undo and Hops' hint. The end is written on the score page (Final score, WIN stamp, Rematch / New opponent /
  Menu), no end card. Quiet sounds `audio.ts` (`dbSfx`), no music, no fireworks. Option `size` on the table (`dotsandboxes` meta).
- Frame height on computers (30 Nov 2026, Shoaib: Chinese Checkers' and Morris' frames ended ~65 px above the covers column):
  the board games' `--gh` formula (… `- 65px`) guesses the column's height; RoomFrame measures the miss and carries it in
  `--side-fix` (added inside every formula), so the frame ends exactly where the column ends. A new game sized from that formula
  adds `+ var(--side-fix, 0px)`. Floating bars (`floatBar`) sit under the notch in full screen (`top: env(safe-area-inset-top)`).
  Chinese Checkers' top and bottom seat cards are mirror images placed from the point's geometry (`--tip-x`/`--tip-y`), one width on phones.
- A failed join on a friend-code start screen (4 Dec 2026): a link or typed code that can't seat the page (own table on a second
  device with the same account = `self`, started, full, closed) used to drop the person back on their start screen silently, so
  it looked like the code did nothing. `useFriendCode`'s first `make` now fires a `cant` note (`gl-table-note`, `problem`) and
  TableNoticeCards shows the reason as a pill. Testing a code alone: use a second account or a private window.
- Friend code on the start screen (30 Nov 2026, Shoaib: "like couple games"): `useFriendCode` (`src/games/shared/friendCode.ts`, words
  `FRIEND_WORDS` 12 locales) makes a private table as the start screen shows (not for crawlers, not when the page came from a
  `?table=`/`?play=` link), sends option changes to it, remakes it when the seat count changes, after 50 min or when it closes, and
  calls `onJoined` when the friend sits; Play / Same device / leaving the screen drops it.
- Quick match with options: `quickMatch(realOnly, size, options)`; functions/rt keeps a separate lobby queue per seats+options
  (`lobbyName(..., variant)`), so a 3×3 player never meets a 7×7 one. The table's `/init` takes options for quick tables too.
- The table menu (Leave, Start next, Make host) opens under the frame's own Menu button (`[data-gl-menu-btn]`, `TableMenu` in
  Online.tsx). Shoaib, 30 Nov 2026: never add a ⋯ button to a game's bar. Online room bars on phones are ONE row.
- 4 in a Row's board: a moulded blue board: the discs sit BEHIND `.face` (holes cut with a CSS mask: hole pattern on the content box + the
  margin ring, `mask-composite: add, exclude`), each hole's bevel is `.hole::before`; flat ridged discs, red = you, yellow = Hops
  (`.lime`/`.orange` class names kept; the ridges are on `.disc`/`.ghost` only because the bar's turn dot reuses the colours). Guides,
  articles (3 × 8 languages) and the `connect4` diagram say red/yellow.
- Mancala "Village Rain": carved warm wood, dark round pits (height = width ÷ 0.4 on the 100 × 40 board), glass stones in THREE colours
  (amber, sea-glass teal, pearl: Shoaib "2–3 colours are enough"). Ludo: classic red/green/yellow/blue, flat tokens (`TokenArt`), no lily
  pads; the start area is a "yard" (base/Haus/écurie/boet/陣地… per language). Sea Battle "Night Watch": a parchment sea chart, labels
  "Your waters" etc. Checkers: red and cream squares (see the Checkers line below). Backgammon:
  mahogany case, green field, cream/red points (checkers stay green/wood: guides and diagrams name them).
- Covers: one scene each, rendered from the canvas generator (`/home/claude/tools/boards/covers/themes.py`, `LOCAL=1`), not covers.js.
- Ludo and Sea Battle articles (21 Nov 2026): yards/bases, red token (you), green token, sea charts and waters in every language
  (`/home/claude/tools/boards/arts.py` + per-language maps); the Sea Battle diagrams are the parchment chart (`SEA` in Diagram.tsx).
  The guest names (`GUEST_WORDS` in functions/api, e.g. Lily557) still lean on the old pond words.
- `Particles` maps a stage point onto its canvas by both rects (the room frame puts the canvas under its bar): ripples land on the piece.
- Full screen (21 Nov 2026, Shoaib: boards sat small with "so much space"): RoomFrame measures its table (ResizeObserver) and sets
  `--room-w`/`--room-h` on `[data-room-table]`; each board game's CSS has a `:global(html.gl-full) [data-room-table] …` rule sizing the
  board from them (read only in full screen, where the table's height is fixed, so no feedback). Board tables are centred there and
  scroll (`justify-content: safe center`) so Chess's review never gets cut off. Sea Battle sizes in code (`full` lifts its 440 px cap).
- No music in concentration games (Shoaib, 21 Nov 2026): Chess, Checkers, Reversi, Backgammon, Mancala have no `tune` in rooms.ts
  (`roomQuiet` → GameShell `noMusic`, AudioMenu Sound only). Ludo, 4 in a Row, Sea Battle, Dominoes keep theirs.
- Chess's controls and review panel are walnut/brass (the old teal is gone from chess.module.css; keep new colours in that palette).
- Part 2 (21 Nov 2026, Shoaib approved the canvas "Board games part 2: own frame", https://claude.ai/artifact/KJQs8yDhPau8yXmKcDf7Qx):
  Chinese Checkers "Birch & Glass" (birch star, drilled holes, glass marbles: you ruby, Hops cobalt; players 2/3/4/6 on the start card),
  Nine Men's Morris "Slate & River Stones" (slate in an oak frame, chalk lines, quartz/basalt pebbles, copper hints; "No flying" Off/On on
  the start card), Dots and Boxes "Notebook" (graph paper, blue ink you, red pencil Hops, hatched boxes, yellow highlighter for Teach me;
  grid + players on the start card), Tic-Tac-Toe "Chalkboard" (green slate, wooden frame, white chalk X, yellow chalk O, rough edge =
  `#ttt-chalk` SVG filter). Chinese Checkers, Morris, Dots and Tic-Tac-Toe have no music (the last two since their 30 Nov 2026 redesigns, below).
  Their setup dialogs are gone (`options`, `onPlay`, `ask`). Guides, articles and diagrams say the new colours (star/dotsboxes/ttt
  diagrams); "pond friends" lines dropped. Covers from `/home/claude/tools/boards2/covers.py` (draws with the canvas generator `gen.py`).

## Puzzle and quiz games: own frames (21 Nov 2026)
Shoaib approved the canvas "Puzzle and quiz games: own frame" (https://claude.ai/artifact/8wFoYujgU1Yq3dpZKRNvZa): all eight use the room frame
(GameShell `room`, `ROOMS` in cardroom/rooms.ts, track names in cardroom/strings.ts; Sudoku, Flag Quiz, Map Quiz and Christmas Quiz have no music: Shoaib, 21 Nov 2026, no music in quizzes; all of them play upright only (`UPRIGHT`)). Minesweeper, Sudoku and Word Search
lost their own lake frames (top row, Hops line, own end cards): GameShell now draws bar, start card and end card (`end` = an EndCard built from
the game's endInfo / raceEnd). minesweeper.module.css stays: GameShell, Coach, ModeSeg, Online and other games still import it.
- Minesweeper "Arcade Classic" (28 Nov 2026, Shoaib picked it over two other directions on the canvas "Minesweeper makeover"; replaces
  Spring Meadow): `arcade.module.css` (slate room, raised grey tiles with a rivet dot and bevel, flat opened squares, classic number
  colours, red pennant flags, black spiky mines, red square on the boom). A console over the board: red LED counters (mines left |
  time, Share Tech Mono) with Hops' face between them, no frame round him (`RoomSpec.hopInGame` drops the bar's HopChip; tapping him is
  Teach me), then a yellow cleared bar. No Dig / Flag buttons and no dock (Shoaib, 28 Nov 2026): a tap digs, a long press (a ring
  fills, `data-hold`, `--hold-ms`) or a right click flags. No music (no `tune`, no gameMusic entry). The room is `flat` (no rail or box):
  computers (field ≥ 720 px, `fit.wide`) get the approved PC board: a 240 px column on the left (console, cleared bar, best, how to
  flag, the lucky clover card) and the board filling the rest; phones stack the console over the board with a small clover by the %.
  First tap note over a fresh board, the clover save card. Board size from the room left (`fit` effect: ResizeObserver, full screen from the
  table, page from the window); a non-square board lies on its side when that gives cells 10% bigger (`data-turned`: the grid flows
  by column, a transpose, so neighbours stay neighbours; arrow keys follow it). End titles in Press Start 2P through the room theme's new
  `title`/`titleSize` (`--cz-title`, `--cz-end-title-size`); fonts self-hosted in `/fonts/minesweeper.css` (OFL in LICENSES.txt). The
  online/Challenge card has no Hops face (Shoaib). Diagram kind `mines` draws the arcade tiles (orange spiky mines and green ticks stay:
  the guides name them). Cover = a crop of the real Easy board in full screen (no Hops), og redrawn.
- Sudoku "The Puzzle Book": an open hardback (`.book` is a size container: ≥760 px a spread, keys and tools on the left page, the printed
  grid on the right; narrower one page). Givens in Fraunces, your numbers in blue Caveat ink (`/fonts/velvet.css` loaded by the game).
- Word Search "Botanical Field Notes": paper sheet + pinned notes card (beside the sheet ≥760 px), watercolour washes (`INKS`), Marcellus.
  The Christmas / New Year / Valentine pages keep their cards and get festive rooms (wordsearchXmas/Ny/Val).
- Memory Match: three looks, worn like Water Sort's (`MEMORY_LOOKS` in rewards.ts, kind `memory`: Zellige Tiles for everyone, Cosmic
  Postcards level 8, Island Explorer level 15; Rewards tab "Memory looks"). `art.ts`: `ART[look]` = 18 pictures per look with the same ids
  (a board is the same game in every look; names `pics[look]` in 12 languages), `BACKS[look]` the card back. PIC_COUNT is 18 (was 36: the pond
  pictures are gone); the Daily leaves out six a day (`dailyLayout`). Size, look (locked tiles show the level: RoomOption items take `locked`)
  and players are on the start card; the in-game setup dialog is gone.
- Nonograms "Cross-Stitch": aida linen, red X stitches, tan dots for marked squares, Patrick Hand clues. Its diagram keeps its legend colours.
- Flag Quiz "Passport Desk" (passport page, stamp flag, luggage-tag answers; Flags / Capitals / Europe capitals on the start card,
  `kindLabel`), Map Quiz "Explorer's Chart" (parchment, cream countries, sage/ochre/copper/rust for found, red ink target), Christmas Quiz
  "Game Show Night" (marquee-bulb question board, red/green/gold/blue answers; pack and number of questions are room `options` on the
  start card and Solo's Play goes straight to the first question (21 Nov 2026: most quits were on the old second setup screen); Party
  still asks for players in the game; New Year page = xmasquizNy).
- `RoomSpec.modesLabel` names the mode tiles when they aren't difficulties (Christmas Quiz: Players). Start-card tiles no longer break words.
- Covers from `/home/claude/tools/puz/covers.py` (art in `gen.py`, the canvas generator), not covers.js (its memory() still draws the old pond art).

## Online card in the game's look, and its × (fixed 21 Nov 2026, Shoaib: "major issue across all games")
Every own-look game's online card (lobby, Play a friend, waiting, Quick match looking) takes the game's colours: the Cozy kit's
`cz.online` reads the game's `--cz-*` (any game can use it by setting those on its look: Hangman does, a parchment card under the
lantern), rooms set `--card-bg` on `.look`, Gomoku/Pool/Ruckus/Velvet have their own `olLook`. Every look styles the parts by `data-ol`
(card, title, close, choice, ico, pill (unpicked too), go, ghost, cancel, code, input, optname); read-only option lines take the card's
ink (`.optLine b` inherits). Games still in the standard frame (arcade, sports, drawing) keep the site's navy card until their own revamp. The ×: GameShell switches modes, but own-frame games keep their own
phase, so they call `useOnlineClose(toMenu)` (Online.tsx) to go back to their start card. Room games follow Together's `?play=` links
in RoomFrame (its mode row is hidden). No Hops on the online card or on any end card (Shoaib, 21 Nov 2026: "simpler, matching their
themes"). Audit: `/home/claude/tests/olcard/steps.py` (every online game on wrangler dev 8788 + pages dev 8790: lobby, invite,
looking, × and Cancel; reads `/tmp/tg.json` = [id, en slug, kind] of TABLE_GAMES).

## Hops in the games: the logo face (21 Nov 2026)
Shoaib picked the canvas "Hops as the logo" (https://claude.ai/artifact/LaQagBhhEAhaBfY3PEYEKN, tile A): inside games Hops is the
GameLake logo tile with his face in each mood, no body, no ring or frame round him. `HopFace` (`src/games/shared/HopFace.tsx`,
public/hop/face-<mood>.svg drawn by `scripts/mascot/hops_logo_faces.py`): HopChip (quiet chip = just the tile, a tap squashes it),
GameShell's Hops line, Minesweeper/Sudoku/Word Search, Gomoku. The full turtle (`Mascot`) stays on site pages (Me, Daily hub, 404,
offline) and in the arcade games' own drawings until their revamp. Moods: idle bored, think, nervous, happy pleased, win big grin, lost.

## Dice and party games: each its own frame (21 Nov 2026)
Shoaib approved the canvas "Dice and party games: own frame" (https://claude.ai/artifact/JRzR4QbAYzs12zfsFu2YW3): Yatzy "Felt Tray" (walnut tray,
green felt, cream dice with red pips, cream clipboard sheet in Patrick Hand), Farkle "Lantern Saloon" (plank table under a lantern, bone dice,
chalk slates, dashed amber set-aside box, Rye), Shut the Box "Harbour Tavern" (oak box, cream tiles, harbour-blue chips, brass Roll, Playfair),
Bingo "Seaside Pier" (option A of three softer looks: sky-to-sand, pastel balls per column, cream card, coral dabs and claim, a ball cage).
All four use the room frame (`ROOMS` yatzy/farkle/shutthebox/bingo with tracks Clubhouse Lounge, Saloon Shuffle, Harbour Waltz, Pier Pop);
setup is on the start card (players, score sheet / 500 entry / tiles; Bingo: game, cards, speed, auto-dab, read aloud). `RoomSpec.dice` says
"Daily dice" on the daily card, `RoomSpec.sides` shows other modes as side cards (Bingo's Caller). The "2 players" side card of a game with
`onPlay` now starts a 2-player game straight away (it used to reopen the start card and then deal a game against Hops). The shared 3D dice
(farkle/Dice.tsx) take their colours from `--die-a/b/c`, `--pip`, `--pip-hi`, `--pip1*` on the game's root. The dice diagram (`kind: "dice"`)
is the saloon's plank table with amber rings. The Christmas and New Year Bingo pages use the pier's festive versions (rooms
`bingoXmas` pine felt + holly-red bar, tracks Candlelight Waltz; `bingoNy` midnight felt + gold, Midnight Swing; `RoomSpec.icon` = their covers).
Covers from `/home/claude/tools/dice/covers.py`; end-to-end test `/home/claude/tests/dice/play.py` (each game to its end card).
Tic-Tac-Toe (21 Nov 2026, Shoaib: laggy on phones): no live SVG noise filter any more; the chalk grain is `/tictactoe/chalk.png` as a mask,
marks draw as stroke-dashoffset strokes with a chalk scratch (`chalk()`), no ripple on a tap; cells and lines share `.cells` (a % padding on
the board was measured against the parent and broke in full screen).

## Word games: each its own frame (21 Nov 2026)
Shoaib approved the canvas "Word games: own frame": Crossword "Morning Paper" (newspaper page on a breakfast table, black squares, word in
pale yellow, square in marigold, red-pencil backspace; clue lists beside the paper on wide frames via `@container (min-width: 760px)`),
Word Ladder "Library Ladder" (brass ladder before a bookcase, ivory tiles on walnut, target in gold, start sage), Word Quad "Type Case"
(wooden type-case drawers, wood type sage = right spot / mustard with a dot = elsewhere / slate = out, one bar per board on each key;
`.type` scope in wordquad.module.css), Word Scramble "Fridge Magnets" (`.fridge`: magnets on a mint door, theme on a sticky note; the
Christmas page keeps its baubles), Word Groups "Corkboard" (index cards with pushpins, picked = yellow tape, levels yellow/green/blue/pink,
mistakes = red pushpins). All five use the room frame (`ROOMS` crossword/crosswordXmas/crosswordVal/wordladder/wordquad/scramble/
scrambleXmas/groups, tracks Morning Edition, Fireside Puzzle, Love Letter, Reading Room, Type Swing, Kitchen Radio, Cookie Jar, Study
Notes; music off by default like every game) and are upright-only. The room `.look` sets `--card-bg`/`--card-scrim`, so the Challenge
and online cards of every room game take the game's colours. Guides, articles and
diagrams say the new colours in every language (`/home/claude/tools/words/recolour.py`, `guides.py`): diagram `wordguess` without `cafe`
is the type case, `letters` takes `look: "fridge" | "ladder"` (none = plain, used by Hangman), `wordsearch` takes `ladder: true`,
`crossword` is the newspaper, `groups` the corkboard. Covers regenerated from the canvas generator (`/home/claude/tools/words/gen.py`).

## Hangman: gallows look (18 Nov 2026)
`src/games/hangman/` (id `hangman`), rebuilt to Shoaib's approved canvas "Hangman redesign mockup"
(https://claude.ai/artifact/NrKLLVaEH2PALcnC5HgH1Y): its own standing like Gomoku/Pool (GameShell `edge noCoach hideModes stats={null}
hopInside noAudio noMusic endSkin`), no music at all (GameShell's new `noMusic` prop never asks for the lake music; own sound button only).
`Gallows.tsx` = the SVG scene (gallows on a hill at dusk, moon, stars, lantern, crow): every miss draws a part (`stagesFor(max)`: Easy 10 =
base, post, beam, rope, then the figure; Normal 7 = six parts, the 7th miss ends it; Hard 5 = arms and legs in pairs), parts still to come
are dashed outlines; lost = X eyes + cawing crow, won = the rope snaps and the figure cheers. `MISSES` are now 10/7/5 (online tables keep 7).
Screens: menu first (How hard Easy/Normal/Hard, Words from = Mixed + the 7 biggest categories, saved in `gl-hm-menu-<locale>`; Play; cards
Daily word / 2 players / online), so new players never land in the Daily; a `#daily` link, `?table=` or a Together `?play=` link skips it.
Playing: scene left, panel right (category, parchment tiles, "Not in it", one Hint a round that turns over a letter and costs like Teach
me, the keyboard); narrow frames stack with the knots in the scene's corner. The mode pill goes back to the menu. End card: "You saved him" /
"Out of rope", the word with its meaning (`meanings/<locale>.json`, ~300 theme words per language, written for GameLake; everyday
words show their category instead), Next word, Change difficulty. Fonts Rye + Lilita One self-hosted (`/fonts/hangman.css`).
Cover `hangman` in covers.js is the gallows scene. Full screen is edge to edge like Gomoku (18 Nov, Shoaib): `data-gl-whole`, the root takes the stage's height, the shell's bar and the navy frame go away, so the game's own exit is the only one; a touch screen on its side gets "Turn your phone upright" (`useSideways`, `.turn`, like Pool) and full screen locks portrait where allowed; the menu scrolls in full screen instead of squashing the scene. Hops is quiet (`<HopChip quiet>`, Shoaib 18 Nov: just his face, no level badge, no Teach me pill; tapping Hops is Teach me and only then does his line float out). Test: `/home/claude/tests/hm/play.py` (desktop + phone, a loss, a win with the hint,
Daily, 2 players; checks fast typing loses no letters).

## Four daily puzzles (18 Nov 2026): Star Battle, Word Hive, Tangram, Fruit Merge
Shoaib picked the looks on the canvas (Star Battle B3 "Moonlit Chapel", Word Hive D = A's honey palette on B's night backdrop, Tangram B
"Paper Craft", Fruit Merge A2 "Picnic Crate"). All four: GameShell `edge noCoach hideModes stats={null} hopInside`, own menu and end card,
edge full screen through the shared `src/games/shared/edgeFrame.ts` (`useFull`, `useSideways`, `useFullHeight`, `toggleFull` with the
portrait lock; phones upright only), `daily: true`, appended to `DAILY_BITS` (not in `DAILY_IDS`), daily walks start `DAILY_FROM` 2026-11-18.
- Star Battle (`src/games/starbattle/`, slug star-battle everywhere, ja スターバトル): one star per row, column and region, stars never
  touch. `engine.ts`: `solve`/`countSolutions`, `nextStep` (Teach me: touch / single / squeeze / lines, or flags a wrong star), `generate`
  (with a repair loop for unique answers). `puzzles.json` = 300 each of easy 6×6, medium 8×8, hard 10×10 (base-36 region strings).
  Tap cycles empty → dot → star, drag paints dots. Save `gl-starbattle-save`. Region tints are bright on purpose (Shoaib asked).
- Word Hive (`src/games/wordhive/`, names per locale in games.ts; trademark-safe, not the newspaper's name): 7 letters, the middle one in
  every word, ranks `RANKS`, recordGame at `DONE_RANK` (5). Word lists `words/<locale>.json` built by `scripts/wordhive-words.py`
  (`python3 -I scripts/wordhive-words.py <dl dir> [locales]`, dl = wooorm dic/ + LDNOOBW bad/; reuses wordladder-words.py + wordfreq;
  content rules applied; ja is kana: small kana fold to big, typing in romaji). Saves `gl-wordhive-<loc>-<day>` / `-solo`.
- Tangram (`src/games/tangram/`): fill the shape with all 7 pieces (drag, tap = turn, Flip, snap). `puzzles.json` = 577 shapes made by
  `/home/claude/tools/tangram/gen.ts` + `build.py` (hole/hull/aspect filter), entries `[piece, rot, flip, x, y]`; solved = ≥98.5% filled,
  ≤1.5% spill. Easy shows seams, Hard turns the tray; Teach me shows one piece's ghost.
- Fruit Merge (`src/games/fruitmerge/`, names follow the "watermelon game" searches per locale): canvas, deterministic `engine.ts`
  (11 fruits, lose after 2 s over the line), `draw.ts` fruit faces. Spin (20 Nov 2026, Shoaib: fruit sped up spinning until the screen was hard to look at): contacts use a real friction impulse (`MU`, discs I = m r²/2) that only removes slip, never a per-contact spin push; check with `/home/claude/tools/fm/spin2.ts` (resting fruit must not spin). Classic (best `gl-fruitmerge-best`) and a one-try Daily
  (`ONE_SHOT`, seed `fruitmerge-<day>`, `gl-fruitmerge-daily-<day>` set at the start).
Board tabs in boardModes (Word Hive Daily/Practice, Fruit Merge Classic/Daily).
18 Nov (Shoaib): sound and music live INSIDE each game's bar: GameShell `noAudio` + the shared `AudioMenu` (`src/games/shared/AudioMenu.tsx`:
one speaker button opening a small card with both switches; colours from `--am-*` on the game's root). The end cards theme the shell's
parts too (XP pills `[data-skin-badges]`, the new reward `[data-skin-unlock]` + `--unlock-bg`, share button, `[data-skin-foot]`, focus
ring) by setting `--splash`/`--splash-text`/`--surface-raised`/`--focus-ring` on `.endCard`: reuse that block for any new own-look game.
End cards everywhere (18 Nov 2026, Shoaib: themed cards sat off-centre, the swipe dragged a dark box, the peek bar kept navy/lime):
`.endSheet` is a CENTRED card on phones too (no bottom sheet), its dim is its own `::before` layer; GameShell's swipe uses
`useSwipeDown(ref, onClose, on, true)` (moves only the card, fades the dim via `--scrim-k`); a skinned card's colours are read off it
(`lookOf` in EndPeek.tsx: card paper, ink, biggest filled button) and set as `--splash`/`--ink`/`--surface-raised`/`--unlock-bg` on the
overlay, so the shell's reward box and pills match any themed card; the peek bar ("Back to results" + play) floats at the board's bottom
(phones: just above the tab bar) in those same colours (`look`, `--peek-*`). Own-frame games' `.endSheet` cards centre the same way.
Tangram: a tap turns a piece only if the pointer moved less than 12 px (4 px mouse; the old 0.12-unit slop turned taps into drags on
phones), and ⟲ ⟳ buttons turn the chosen piece either way; Flip mirrors the chosen piece. Covers `starbattleChapel`, `wordhiveNight`, `tangramPaper`,
`fruitmergeCrate` in covers.js (covers.html now loads Fraunces). Guides (18 Nov 2026, research in the project doc
gamelake-four-puzzles-seo): how-to-solve-star-battle, logic-puzzles-for-adults, what-is-a-tangram, tangram-shapes, what-is-a-pangram,
word-hive-tips, watermelon-game-tips, fruit-merge-fruit-order in en + es pt tr fr de it pl (no tr pangram), ja for logic puzzles, tangram
shapes and the two fruit guides; diagram kinds starbattle / tangram / wordhive / fruitmerge in `src/components/diagrams/PuzzleDiagrams.tsx`
(tangram figures from `/home/claude/tools/tg/`, crates settled by the real engine `/home/claude/tools/fm/settle.ts`). A translated Word Hive
guide uses a real hive of that language from the game's lists (`scripts/locales/pipeline/puzzle_hives.json`); check translations with
`/home/claude/tools/guides/check.ts` (structure, specs, lengths, content rules, hive words). The API translator hit its monthly limit on
18 Nov (back 1 Dec): the rest were hand-written with `/home/claude/tools/guides/build.py` (English text fields in order).

## Gomoku (五目並べ, 17 Nov 2026)
`src/games/gomoku/` (id `gomoku`, /games/gomoku/; nl vijf-op-een-rij, sv luffarschack, ja gomoku-narabe; Ahrefs JP 五目並べ 14K KD 4,
US gomoku 8.5K, five in a row 2.1K KD 0; checked 18 Nov: SE luffarschack 2.0K KD 0, BR gomoku 700 KD 1, TR gomoku 90 ("5 taş oyunu" is
the jacks game): names stay). Freestyle rules: 15×15, five OR MORE wins,
Black first, colours swap every game (`blackIs`). `engine.ts` (shared with the table): `shapeAt` (five / open four / four / open three /
two per direction), `scoreMoves`, `botMove` easy/medium/hard (hard = forced moves, then negamax depth 3 over the 10 best; ≤0.6 s, in
`bot.worker.ts`), `teach` (kinds first/win/block/four/double/blockThree/three/build, lines in strings.ts). Check strength with
`npx tsx /home/claude/tools/gomoku/sim.ts` (hard beat medium 15–3–2) and the plugin with `plugsim.ts`. Look "Sumi Ink" (Shoaib picked B
of three, canvas https://claude.ai/artifact/BvSRAxt3tJ93NgARD5rCh8): ink desk, washi board, ink vs vermilion stones, dotted seal line.
Shoaib, 17 Nov: "this game covers the entire container, responsive, its own pre and post game cards": GameShell `edge noCoach hideModes
stats={null} endSkin`; own start card (`StartCard`: rules, opponent tiles Easy/Medium/Hard/2 players/Online, Play) and end card (`sumiEnd`:
seal 勝/負/和, recolours the shell's pills and foot for paper); on the page the board is sized from the screen height, in full screen it
fills the room left (`container-type: size`); short wide screens put the plates beside the board. Phones play upright only (18 Nov, like Pool): a touch screen on its side gets the turn card (portal to <body>, `g.turnTitle`) and full screen
locks portrait where allowed. Phones: first tap shows the stone,
second places it (`pending`). 18 Nov (Shoaib): no music at all (GameShell `noMusic` skips `requestMusic`; `noAudio` drops the
shell's switches); the game's own bar holds Menu, Hops' face (18 Nov, Shoaib: an icon like other full screens, not "Teach me" text;
`.hopBtn`: a tap asks Teach me and the lesson shows ONLY in a bubble over the bar, `showBubble`, 6 s; outside play it shows his line), sound, New game and, in full screen, exit (`gl-want-exit`); full screen hides the shell's top bar and Hops'
line and sizes the root from its top edge to the screen's bottom (`fullH`). The win line is drawn OVER the stones in the other
colour (`.over`/`.winLine`; never reuse the class name `seal`: the start card's stamp rotates it). Full screen is edge to edge (18 Nov,
Shoaib: "navy container in full screen"): the root carries `data-gl-whole` (the shell stops scaling it), takes the stage's exact height,
`.look.look` beats the shell's own `html.gl-full .root` (height 100%, no gap), the fixed `[data-player]` loses its padding and navy
(`:has(.look)`), safe-area padding on the root. The online lobby uses `look={s.olLook}` (washi card, ink Quick match, data-ol parts). Online: plugin `tables/src/plugins/gomoku.ts` (first mover plays Black, `bot` = Medium for missed turns);
tests `/home/claude/tests/gomoku/play.py` (phone, desktop, sideways, full screen) and `net.py` (two browsers on wrangler dev + pages dev).
Guides how-to-play-gomoku and how-to-win-gomoku (en + es pt tr fr de it pl), diagram kind `gomoku` (`GomokuDiagram.tsx`).

## 101 Okey (101'li okey, 23 Nov 2026)
`src/games/okey101/` (id `okey101`, /games/101-okey/ in every language; Ahrefs TR 101 okey / 101 oyna, guide on "101 nasıl oynanır" 13K KD 0).
Its own game, not an Okey mode (Shoaib picked: own page, solo AND partners at launch, Okey's look plus a melds area, no new mockup).
- `engine.ts` (pure, shared with the table; tiles and helpers from okey/engine): 22 tiles for the starter (plays first, no draw), 21 for the
  rest, ~20 in the stack. Melds `makeMeld` (run: one colour, 1 low only, wild tiles fill gaps then go up; set 3–4 colours; pair), `addTo`
  (adds at an end, a wild on the table never moves), `bestSets` (memoised search over face counts, `save` = what laying saves at the end),
  `bestPairs`, `openingOf` (101+ of runs/sets or 5+ pairs, all-but-one = elden), `canUse` / `openingWith` / `meldWith` (taking the left
  pile tile only when it can go on the table this turn; `must` until it does, `untake` puts it back and `back` stops retaking it).
  Moves `draw` / `untake` / `lay` (batch; unopened = the opening) / `add` / `discard` (`throwCost`: 101 for a wild or a tile that fits the
  table, not the last tile). Scoring: winner −101 (×2 okey last or pairs, ×4 both; elden −202/−404, others 404/808), others their hand
  sum ×mult (×2 more after a pairs opening), never opened 202 (404 doubled); stack out = everyone scores what they hold (the salon rule:
  Pagat's "replay" made 3 hands in 4 count nothing), all four on pairs = stack out. Partners (`teams`): the winner's partner scores only
  their penalties; `totals`/`leaders` lowest wins. Match of 3/5/11 hands (`gl-okey101-rules`).
- Bots `botStep` one move at a time (Easy misses pile tiles, adds less, throws loosely; Hard keeps near-melds and won't feed the next
  player); `/home/claude/tools/okey101/sim.ts` (`L=hard,easy,easy,easy N=40`: Hard averages far lower), `plugsim.ts` (plugin, 2–4 seats).
- `Okey101.tsx`: Okey's tiles/rack/table CSS (`okey.module.css`) + `okey101.module.css` (plum felt, melds board in the middle, opening
  tray, 13-column rack, `.narrow` under 560 px puts Hops and Shelly on the top row). Multi-select tiles, Lay (into the tray until open,
  then straight on the table), Open, tap a glowing meld (or drag a tile onto it) to add, Throw asks again when it costs 101, Put back.
  Room frame (`ROOMS.okey101`, track "Bosphorus Night"), start card options Players (solo/partners) and Length (3/5/11 hands).
- Online 2–4: turn plugin `tables/src/plugins/okey101.ts` (options `rules` solo/teams, `length`; `partnersWhen` in the meta makes
  partners win together (`wonBy` now takes the table's options); two people at a teams table sit next to each other, so they play
  against each other; `turnS` 75). Tests `/home/claude/tests/okey101/play.py pc|ph` (Teach me's moves to the end card), `net.py`.
- Guides: page guide in 12 languages, article how-to-play-101-okey in 12 (tr 101-nasil-oynanir; generated by
  `/home/claude/tools/okey101/art/gen.py <repo>` from `texts.py`, diagram kind `okey`). Cover `C.okey101` in scripts/covers/cardroom.js.

## Klaverjassen (16 Nov 2026)
`src/games/klaverjassen/` (id `klaverjassen`, /nl/spelletjes/klaverjassen/; Ahrefs NL: klaverjassen 37K, online 8K, rotterdams 4.9K, amsterdams 2.9K,
regels 1.2K). `engine.ts` is its own (Belote's was the base): play goes to the LEFT (seat 1 = Pip on your left, `POS` in the component), trump
by a drawn suit to play or pass (all pass → voorhand must name another suit) or `choose: "forced"`; legal play has no under-trumping and
`variant` Rotterdam (always trump) / Amsterdam (free when partner wins); roem is scored IN THE TRICK (`roemOf`: 3 in a row 20, 4 in a row 50,
stuk 20, four of a kind 100, four Jacks 200; pit +100 as roem); nat when the players' cards+roem ≤ the others'. Games are 16 or 8 deals
(`rules.deals`), a tie plays one more deal. Bots: every level samples the unseen cards and plays each legal card out (`evaluate`,
samples easy 4 / medium 12 / hard 36; check strength with `/home/claude/tools/klaver/sim.ts`). Dutch pages show B V H on the cards
(`Face` got a `ranks` prop, `RankCtx`). Look: bruin café (green baize in a wooden rail, Wij/Zij score pad with roem in red, `pad`).
Card size comes from the room left under the table's top (`topOff`), so the whole table fits on PC and grows in full screen.
Variant page `klaverjassen-amsterdam` (nl slug klaverjassen-amsterdams) starts on Amsterdam rules and keeps its own save. Online: plugin
`tables/src/plugins/klaverjassen.ts`, 2–4 people (Hops fills seats), options `rules` rotterdam/amsterdam and `deals` 8/16 (default 8);
test with `/home/claude/tools/klaver/plugsim.ts`. Guides: how-to-play-klaverjassen (nl klaverjassen-regels), klaverjassen-scoring
(nl klaverjassen-punten-telling), both hand-written in en + nl. Cover `klaverjassen` in covers.js is a premium standalone scene
(own card faces, café light, beer-mat score): new covers should aim for that quality, not the old flat lake style (Shoaib, 16 Nov).

## Toepen and Plump / Oh Hell / Boerenbridge (17 Nov 2026)
Online fixes (22 Nov 2026, after 4 Dutch friends all quit one table within 3 minutes): between hands the next one is dealt when
everyone taps Next hand or after `NEXT_S` 12 s (plugin `waitS`; one absent player held the table for 60 s after every hand), and Hops
standing in for a person who ran out of time never knocks for them (`onTimeout`, tables of 3–4; 2-player tables keep the table's rule).
Both reuse Klaverjassen's table layout and cards (`klaverjassen.module.css`, `KlaverCard`, `POS`, `topOff` sizing) with their own look file.
Toepen (`src/games/toepen/`, NL toepen 1.8K + regels 1.4K): 32 cards ranking 10 9 8 7 A K Q J, 4 cards, only the 4th trick counts,
knock on your turn (`knock`, stake +1, not twice in a row, never past the limit), others `answer` stay/fold (fold = old stake), vuile was =
all pictures, swap once before play (`wash`), out at 10/15 penalty points (tally marks), last one left wins; `actor(m)` says who decides.
Bots sample the unseen cards (`winChance`); knock/stay from the win chance. Look: bare oak bar table, beer-mat stake. Plugin
`tables/src/plugins/toepen.ts` (option `limit`). Plump (`src/games/plump/`, id `plump`; names: sv Plump 3K, en Oh Hell 3.6K US, nl
Boerenbridge 1.5K, others Oh Hell): presets `plump` (no trump, highest bidder leads, 10+tricks, 0 bid = 5, miss 0), `ohhell` (turned
trump, 10+tricks, miss 0), `boeren` (1→10→1, 10+2/trick, −2/trick off); dealer hook (`hookBid`); full 19 or short 10 rounds. Bid bots play
each possible bid out (`bidScores`), card bots sample (`evalCard`). Look: Swedish birch table with a blue runner, protokoll sheet. Plugin
`tables/src/plugins/plump.ts` (options `rules` with byLang sv plump / nl boeren, `length` 10/19). New online option labels `length`, `limit`.
Guides: how-to-play-toepen (nl toepen-regels), how-to-play-oh-hell (sv plump-regler, nl boerenbridge-regels). Sims:
`/home/claude/tools/klaver/toepsim.ts`, `plumpsim.ts`. Covers `toepen`, `plump` are premium scenes like Klaverjassen's.

## Geography games (Nov 2026)
Flag Quiz (`src/games/flags/`): levels of 10 (8 to clear), kinds Flags / Capitals / Europe capitals (`kind`, data
`data/capitals.json` with aliases; variant pages `flags-capitals`, `flags-capitals-europe`), Daily = outline in 6 tries (`DAILY_ORDER` frozen).
Map Quiz (`src/games/mapquiz/`): the map is picked from one dropdown above the prompt (`.regions`, a native select; 23 Nov 2026,
Shoaib: the chip row ran off both edges), 9 region maps (`scripts/mapquiz/build.mjs`) plus home-country packs (`scripts/mapquiz/packs.mjs`
from Natural Earth admin-1, names checked in `scripts/mapquiz/pack-names.json`; each pack is a variant page `mapquiz-<pack>`, and the
page language's own pack comes right after World in the chips). Both games share `src/games/shared/useTypingView.ts` for typing on phones.

## Online tables in the game's own frame: plates, bar tools, chat beside the table (29 Nov 2026)
Shoaib approved the mockups "Board games batch 1: players and chat inside the frame" (https://claude.ai/artifact/9SJfwddsi6YvSADYmjGa3t),
Scribble Scuffle's C2 applied to board games. Batch 1: Chess, Checkers, Backgammon, 4 in a Row, Reversi, Tic-Tac-Toe, Dots and Boxes,
Mancala, Gomoku, Ludo. Batch 2 (approved "Board games batch 2" mockups): Go, Shogi, Janggi, Nine Men's Morris, Chinese Checkers (3+
players share the top row), Sea Battle, Dominoes, Isolation, Yut Nori, Word Tiles. The other online games (card games, arcade …) still
use the old strip, in batches of 10.
- HARD RULE (Shoaib, 29 Nov 2026: plates floated as misaligned cards, went under the frame on PC and overlapped the board on phones):
  the plates are ATTACHED to the board as one piece, never separate panels. `PlateStack` (`src/games/shared/PlateStack.tsx`:
  `top`, `bottom`, `on`, `board` selector, `flatten`) measures the board and gives both plate rows exactly its width and place; the
  other players' row sits on its top edge, yours on its bottom edge, square where they touch it, the board's own corner radius
  outside (`--plate-r`, read off the board, whose corners it squares). Plates are 52 px tall; a game's board sizing leaves 104 px
  for them online. Cozy-kit games get the bar slot with `CozyBar slot`, the chat aside with `cz.olRow` + `cz.olChat` and plate
  colours with `cz.plates` (`useSlotEls()` + `RoomSlotsContext.Provider`). Check with `/home/claude/t/fit/probe.py <slugs>` (pc,
  phone, pc and phone full screen: plates = board width, no gaps, inside the table and the screen).
- `SeatPlates` (`src/games/shared/SeatPlates.tsx`, `seatPlates.module.css`): `who="them"` above the board, `who="me"` below; avatar in
  its frame, name, flag, Lv (or "Your turn" / thinking dots), the game's `piece(seat)` (null = none, default a dot in `colors`),
  `stat(seat)` (pips, pieces, store, boxes, tokens home, captures), `clock(seat)` (Chess's own clock; else the turn clock on the active
  plate). The active plate gets a `--splash` bar along the board's edge and a soft wash. A chat line from someone pops up under their plate while the chat is shut
  (`chatOpen.now` in `roomSlots.ts`). Colours from the frame's look (--card-a/b, --ink, --ink-muted, --splash).
- `OnlineBar plates`: no seat chips; the match score, reactions (`EmotePicker down`), chat (`TableChat bar slot`) and the ⋯ table menu
  (`TableMenu`: start next game, make host, Leave) are portalled into the frame's bar through `RoomSlotsContext` (RoomFrame provides
  `tools` = `[data-room-online]` before the sound button, and `chat` = `[data-room-chat]`, an aside beside the felt; Gomoku provides its
  own bar slot and no chat slot, so its chat drops down from the bar). Only notices and between-games settings stay under the game.
- The chat panel opens beside the table on a computer (`.slotted`, absolute in the slot so it never makes the table taller); on a phone
  it is a sheet portalled to <body> (the shell's scaled box traps fixed layers) in the colours of the frame's chat slot (the bar
  button only when there is no slot; 30 Nov 2026: Go, Shogi, Janggi and Gomoku showed navy, a dark ✕ and a lime Send). Theme a new
  game's chat slot and the sheet follows.
- Phones: a room bar at an online table puts its buttons on a row under the name (room.module.css `.bar:has(.online > *)`).
- Each game hides its own vs-Hops stats online (`stats={online ? null : …}`) and shrinks its board to leave the plates room
  (`.withPlates` / `.plates` rules in its CSS, page and full screen). Test: `/home/claude/t/b1/cap2.py <slugs>` (wrangler dev 8788 +
  pages dev 8790; host desktop opens the chat, friend phone opens the sheet).

## Sign in with Google / Discord, emails, "Forgot password?" (2 Dec 2026)
Shoaib approved the mockup https://claude.ai/artifact/T2YvyRXSD6R398ejd7kNWQ (players: "signing up is hard", "let me reset my password
myself"). Project doc gamelake-oauth-signin (IDs, URLs). Server `server/auth.ts` (+ `authMail.ts`, 12 locales), routes `auth/*` in
functions/api (all on the D1 primary: d1session `PRIMARY_ONLY`):
- OAuth code flow with PKCE for both. POST `auth/start` {provider, back, link} → the provider's address (state row in `oauth_states`,
  hash only, 15 min, verifier in `extra`); callback GET `/api/auth/<p>/back` (registered in both consoles, plus localhost:8790) redirects to
  `back#gl-auth=<handoff>` (kind 'hand', 2 min, single use); the page POSTs it to `auth/finish` for a session (the code never sits in a
  query string). Errors come back as `#gl-auth-err=<code>`, link mode as `#gl-auth-linked=<p>`. `AuthWatch` (SiteShell) loads
  `auth/AuthReturn.tsx` only when such a hash is there and wipes it from the address.
- Matching: an existing `user_logins` (provider, subject) row, else an account whose CONFIRMED email (email_ok = 1, unique index
  `users_email`) equals the provider's verified email, else a new account (the asking guest becomes it). Never link by an unverified
  email. New accounts get a username from the provider's name (`uname_auto` = 1: one free change on the "You're in" sheet,
  `auth/username`). Discord's email only when `verified`.
- Me › Settings › Sign-in methods (`auth/SignInMethods.tsx`): link/unlink (never the last way in: 409 `last_way`), set/change a password
  (`auth/password`: the old one needed once there is one), add an email (`auth/email` mails a confirm link, `email_checks`, 24 h; GET
  `auth/email/confirm` → `/me/#gl-email=ok|bad|taken`).
- "Forgot password?" (`auth/forgot`): the same answer whether or not the email has an account, rate-limited per IP and per email; mails a
  `pass_resets` row (created_by 'email', 30 min) to `/reset-password/#t=…` (the page Admin › Accounts' links use; "Sign me out on other
  devices" = `keep: false`, ticked by default). Login takes a username OR a confirmed email.
- Admin › Accounts shows each account's email ("not confirmed" while waiting; else the Google/Discord one) with G / D for linked sign-ins, and search matches emails (users and user_logins); the account page lists Email, each provider's email and what they sign in with.
- Env (Pages, Production only): GOOGLE_CLIENT_ID/SECRET, DISCORD_CLIENT_ID/SECRET; previews have none (`not_ready`). Words
  `src/lib/authStrings.ts` (12 locales), styles `components/auth.module.css` (Google's white button with the #747775 border and
  Discord's #4752C4 are their brand rules). Privacy page section "Signing in with Google, Discord or an email" in 12 languages
  (`/home/claude/tools/auth/legal.py`).

## Leagues and the Leaderboard (3 Dec 2026)
Shoaib approved the leaderboard canvas (https://claude.ai/artifact/YCaCXYXXp3oWXbLxGLkNzB: Main, LeaderboardPhone, LeaguePodiums) and said
"Go live". Weekly points were XP gained (a win = game score ÷ 10, browser-decided: one Drift race was worth 16,700, the week's #1 had
145,172 while half the board had under 100). Leagues and every site-wide board now use **league points** (`server/league.ts`):
- A finished round 10 Easy · 15 Medium · 20 Hard, a win the same again (2p / browser rivals count as Medium, no win bonus); an online game
  against a person 60 / 30 / 15 (added by the tables Worker in `record`, accounts only, never fillers); a daily 50 + 25 solved (once a
  game a day); a beaten best +25 (once a game a day; `beatBest` in recordGame); a game never earned in +30. Teach me practice 0; a
  browser round under `MIN_GAP_S` 20 s after the last one 0; solo rounds ≤ `GAME_CAP` 200 a game a day; ≤ `DAY_CAP` 1,500 a day (UTC).
  The browser sends rounds through `queueLeague`/`flushLeague` (account.ts, `gl-league-q`, accounts only) to POST `league/earn`.
- Seven leagues Bronze … Legend (`LEAGUES`, names in `src/lib/leagueNames.ts`), groups of `GROUP` 30 filled in the order people score
  their first point of the week (`league_fill`, atomic upsert). Monday (tables cron job "league" → `leagueRollover`, settings
  `league_rolled`): top `UP` [10,7,6,5,4,3,0] go up if they have `NEED` [100,300,600,1000,1500,2200] points, bottom `DOWN`
  [0,5,5,5,6,7,10] go down (scaled to the group's size by `moves`; groups under 5 drop nobody), `league_hist` keeps the week, top 3
  get `PRIZES` XP (`league_prizes`, added to the saved profile on the next GET `league` via `grantXp`), notes "league" (moved up) and
  "prize" (server/social.ts kinds; the bell renders them). Missing a whole week = one league lower on return (`earn`). Crown notes and
  the Everyone board's crowns come from league points too.
- API (`leagueRoutes`): GET `league` (your group, claims prizes), `league/friends` (friends' points + head to head), `league/hall`,
  POST `league/earn`, `league/nudge` (friends only, one a pair a day, note kind "nudge"). `ranks` reads `league_weeks` / `league_players.total`.
- Page `LeaderboardPage.tsx` + `components/leaderboard/` (LeagueBadge from `badgeArt.ts` (generated from the canvas art), LeaguePodium
  with each league's material and motion, `lb.module.css`), words `src/lib/leagueStrings.ts` (12 locales). Tabs My league / Everyone /
  Friends / Countries / Game crowns / Hall of fame (`#hash`); phones one row with ‹ › and dots, a dock above the tab bar. Shoaib's
  podium picks: no dots, no vines on Emerald, no flames on Legend, no laurel on Silver. Movement arrows compare with `gl-lb-seen`.
- Privacy page paragraph "Leagues" in 12 languages. Test data tools: /tmp-free notes in the project doc `claude/gamelake-leagues.md`.

## Pages Functions routes (1 Dec 2026)
`public/_routes.json` lists the ONLY paths that run Pages Functions (/api, /rt, /t, /embed, /admin, /advertise, /support and
/<lang>/support). Without it, the dynamic folder `functions/[lang]/` made Pages route `/*` through the 1.1 MB Functions bundle,
so every page, script and image paid a Worker call first (~109k invocations a day; Ahrefs measured TTFB > 500 ms on most pages).
A new file in `functions/` must add its path there too, or it never runs.

## SEO audit rules (1 Dec 2026, from the Ahrefs site audit)
- One `<h1>` a page: GameView's title. A game's own start screen or HUD titles are `<h2>` (13 games had an h1).
- hreflang (`applyPlan` in seo.ts, `planned` in sitemap.ts): a noindex page lists NO alternates (one-way lists broke
  groups), every group of 2+ gets an x-default (`withDefault`: English, else the first language listed), and an address
  belongs to one group only (the New Year page leaves out Turkish: `newYearOwn`, Turkey's page is the Christmas page).
- Descriptions: `fitDescription` (src/lib/fitText.ts) cuts past 160 at a sentence, else at a word with "…";
  `padDescription` (gameTitles.ts) tops up game/variant descriptions under 110 with what they don't already say
  (browser, free, no download). Japanese and Korean are left short on purpose (double-width characters).
- Internal links carry no `rel="nofollow"` (robots.txt and noindex already keep /me/ and /leaderboard/ out).

## Online tables
Online play (57 games in `TABLE_GAMES`, Nov 14 2026: turn games, races, score races, real-time Ping Pong, Table Tennis 3D, Air Hockey, Drift Racing and the Mini Golf party) runs on the `gamelake-tables` Worker in
`tables/` (Durable Objects, bound to Pages as TABLE and LOBBY; site side in `functions/rt/`). The same Worker's cron
(every 15 min, `tables/wrangler.toml`) sends the daily-puzzle push reminders (`server/push.ts` → `sendDueReminders`; there is no GitHub job any more; the last run is in D1 `settings` key `push_last`). A failed send never uses up the day (`fails` column), the page re-registers its subscription on every visit (`syncPush`) and the service worker handles `pushsubscriptionchange`. Shared messages: `src/games/shared/tableProtocol.ts`;
client hook `useTable`, UI `Online.tsx`, strings `onlineStrings.ts`. See `tables/README.md` to add a game.
The waiting card says "Setting up your table…" (`creating`, `table.creating`) while your own new table is being made (Play a friend,
party rooms); "Looking for a player…" only shows for Quick match (23 Nov 2026, Shoaib).
Drop-in tables (`GameMeta.dropIn`, Goo Squad): a running live round takes newcomers into Hops' seats and gives leavers' seats back
to Hops; public rooms via POST /rt/room (see Goo Squad).
Hops in seats (17 Nov 2026, Shoaib): the "Hops fills empty seats" switch shows only where Hops can really play (`hopsCanFill`):
never in two-seat invite-only games (couples decks, Draw Together, Heartstring, Seesaw, Duet, Escape Room …) and never in games with
`noHops` in their meta (Mind Dial, Two Truths and a Lie: bigger tables start with just the people at them; the table enforces it).
Quick match that finds nobody with Hops on: games with an offline game against Hops pass `onNoOpponent`; games without one (Bingo,
Christmas Quiz) start the quick table itself with Hops in the empty seat (`useTable` sends `start`, the table allows it for the one
person at a quick table). Home cards show "2" (not "2–2") and the count in words on hover (`seatText`/`seatWords` in HomeView);
games that need two people are in `TWO_PLUS` (or the couples category).
Language card on game pages (22 Nov 2026, Shoaib picked C of the canvas https://claude.ai/artifact/1RaeC3dZouH4BGAN5tJAV1): `LangSuggest`
(in GameView) offers the page in the browser's first language the site has, when the page is in another one: "Liever in het
Nederlands?" (in the offered language) + "Stay in English" (in the page's). The target comes from the page's own hreflang links, the
address keeps ?table= and #. Rules: never once the person has tapped or typed in the game or pressed Play on the How to play card
(it waits for the next visit), never while a `[role="dialog"]`, the How to play card or full screen is up (gives up after 20 s), never
in the app or embeds; "Stay in …" sets `gl-lang-stay` and it never comes back. Strings `src/lib/langSuggestStrings.ts`. No redirect:
search engines see every language page as it is. The card never covers the game's buttons: if it would at the bottom it
moves to the top of the screen (`data-at="top"`, checked again on scroll; 29 Nov 2026). Test `/home/claude/tests/toepen/lang.py` (serve out/ on 8791).
Invite links follow the friend's language (22 Nov 2026): `/t/<code>` sends a visitor to the game page in their browser's language
(Accept-Language, `visitorLocale` in functions/t/[code].ts) when the site has it; `byLocale` games keep the table's. A table plays the
same from any language's page. A friend opening an invite after the table started gets `tableStarted` (error "started"), not "full".
Leaving and coming back (17 Nov 2026, Shoaib): when someone leaves (Leave, closing the tab, or dropping off past `AWAY_S`) the table sends
`{t:"left", name, back}` to the others; `useTable` turns it into the `gl-table-note` window event and `TableNotices` (SiteShell, cards in
`TableNoticeCards`, loaded only when a note arrives) shows "Uh oh, {name} has left the table." to everyone, and to the host of a private
table "Send them the link…" with Copy link / Share (the same /t/<code>). The one who left comes back with that link into their own seat
(join: `comeback`, any game, mid-round too: Hops gives the seat back, `seatBack` restarts their clock if it's their move; between rounds
the end card switches back to Rematch, `useOnlineRound` `here` effect), and everyone gets "{name} is back!". A private table's seat is
kept when its socket drops while waiting (phones sleep while the host sends the link; that used to close the table and kill the code):
it closes when everyone has been away `WAIT_AWAY_MS` (15 min) or after the hour; quick-match tables still free the seat at once.
`useTable` reconnects as soon as the page is visible again.
A page that goes away MID-ROUND (pagehide while the view is "playing") only drops its socket, it never sends `leave`
(26 Nov 2026: a host tapped their own shared link in Messages, the reload sent leave and the 2-player round ended for the
partner 20 s in): the table holds the seat for `AWAY_S` and the same account walks back in; a page kept in the back/forward
cache reconnects on `pageshow`. A tab really closed mid-round tells the others after 30 s. Leave buttons and pages outside a
round still leave at once. Test `/home/claude/tests/selflink/run.py` (host opens its own /t/<code> mid-round) and `close.py`.
Invited friends (21 Nov 2026, Shoaib: invited friends left within a minute): a private table no longer starts while someone
seated is away (`someoneAway` in tables/src/index.ts): the host sends the link, their phone drops the socket, and the friend used to
start a game against an empty chair and get "has left the table" 30 s later. The friend now sees "{host} stepped away" (`away` card in
Online.tsx: send them the link again, Play Hops instead where the game has `onNoOpponent` = `table.canHops`, Cancel) and the game starts
when the host reconnects. A closed private table leaves a note (storage key `tomb`: game + locale only, no names, `TOMB_MS` 24 h), so
/t/<code> sends an old invite to its game page (it used to go to the home page) and the online card says "This table has closed" with
Start a new table, Hops, Quick match (`table.closedInvite`). /rt/info answers 200 with `{ ok: false, closed }` (a 404 logged a console error).
Stalls (19 Nov 2026 outage: requests to D1 and to brand-new tables sometimes hung 10–20 s, players sat on "waiting for friend" /
"joining table" forever): `rt()` in useTable gives up after `RT_TIMEOUT_MS` 12 s (shows "unavailable", press again); `create` in
functions/rt drops a new table that doesn't answer `/init` within `INIT_MS` 3.5 s and tries another code (at most `INIT_TRIES` 3 slow
ones). functions/api skips its start-up schema set-up when D1 `settings` `schema_fp` matches the SHA-256 of `ALL_SCHEMA` +
`MIGRATIONS` (`schemaUpToDate`): changing those lists changes the print, so the next server copy runs the set-up once by itself.
Every copy used to make ~13 D1 round trips before answering. Keep any new table/column inside those lists. Same account, second device: every page sends a random id (`?d=`, header
`x-dev`, `Player.dev`); opening your own waiting table from another page while the first is still connected is refused with error
`self` ("You can't play with yourself! This code is for your friend…", `selfJoin`), so the first device keeps the table.
Placement (Stage 1 of "bring data closer to players", 19 Nov 2026): a new table opens near the player who creates it.
`create` in functions/rt passes a Durable Object `locationHint` from `tableHint(request.cf)` (`server/placement.ts`; Shoaib, 20 Nov
2026: US/Canada east or west of longitude −100, South America `sam`, Oceania `oc`, East and Southeast Asia `apac` (JP KR CN TW HK SG ID …),
everyone else (Europe, the rest of Asia incl. India and Pakistan, the Middle East, Africa) `weur`; unknown → no hint). Cloudflare honours a hint only on an object's FIRST get() and
only as best effort, so only `create` uses it (`newTableStub`); every later lookup stays `tableStub(code)`. Lobby objects (queues,
inboxes, mailer) never get a hint. Check where each hint lands with `GET /rt/probe?hint=…`.
Main database load (26 Nov 2026, for ~200k players: every write goes to the one D1 primary): the per-player limits on
new tables / quick match / pings / io rooms are counted in memory by a Lobby object per player (`limit:<uid>`, `/limit`,
`allowUser` in functions/rt; a miss lets the press through), not in D1 `attempts`; functions/rt's `me()` reads the
session from the nearest read copy (`withSession("first-unconstrained")`) and asks the primary only on a miss (a sign-in
from seconds ago); visit.ts sends running totals every `REPORT_MS` 3 min (was 30 s), once 8 s after the first input, and at
once on hide/pagehide, table acts, sponsor clicks and notices. Keep new per-request writes off D1 the same way.
Scale (16 Nov 2026, for ~200k players): a new table never takes a code still in use (`create` in `functions/rt` draws again when
`/init` answers `existed`); sessions are cached 30 s in memory (`meCache`); quick match can run several queues per game
(Pages env var `LOBBY_SHARDS`, default 1; shard 0 keeps the old lobby name, a request looks round all queues before waiting in a
random one, cancel asks them all). Raise `LOBBY_SHARDS` only when one game's queue gets very busy (hundreds of presses a second).

## D1 read replicas (Stage 2 of "bring data closer to players", 19 Nov 2026)
functions/api goes through the D1 Sessions API (`server/d1session.ts`): `openSession(env.DB, req, dbUse(path, method))` once per
request, the handler gets `session.db`, and `withBookmark` puts `x-d1-bookmark` on no-store answers. Public GETs with no bookmark start
"first-unconstrained" (nearest copy), `me`/`history` start "first-primary", every non-GET starts "first-primary" (writes go to the
primary anyway; the session gives back a bookmark that includes the write). `admin/*`, `push/tick` and the start-up schema check stay on
plain env.DB, and so do functions/rt, functions/admin and the tables Worker. The site keeps the newest bookmark per tab (`api()` in
src/lib/account.ts, sessionStorage `gl-d1-bm`, on the privacy page) and sends it back, so a player's own score shows on the leaderboard
at once. `me` GET writes last-seen with `ctx.waitUntil` on the primary, so its read can come from a copy. With replication off a session
is the primary, so the dashboard switch (D1 → gamelake → Settings → Read replication) is the on/off. Local: wrangler 3's miniflare has no
`withSession` (the code falls back to env.DB); test sessions with wrangler 4 from outside the repo.

Speed (20 Nov 2026, after replication went on): public answers that are the same for everyone sit in the data centre's edge cache
for 30 s (`edgeCached` in functions/api, keys under `/api/_c/`): `ranks`, `leaderboard` (week boards keyed "week", not by the moving
cut-off) and `config`. Only people who aren't signed in get the cached boards (guests never appear on them); a signed-in player reads
fresh and gets the board, the crowns and their own place in ONE `db.batch` round trip, so their new points still show at once. A cold
server copy skips the schema trip when the edge cache holds `/api/_c/schema/<print>`. IndexNow compares a SHA-256 of the sitemap (the
HEAD ETag changed between data centres, so the whole `indexnow_seen` list was read ~70 times a day). Admin › Players counts rounds only
for the 50 people on the page (the old per-person subquery scanned all visits: 3.4M rows a day).

## Release rules: quality, security, law, efficiency (Shoaib, 17 Nov 2026)
Shoaib's bar: the highest quality games, 0 bugs, 0 security holes, 0 broken laws, nothing negative shipped; scalable, efficient,
clean code. Every chat follows this before anything reaches `main`:
1. **One release per finished piece of work.** Batch fixes; never push to `main` per small fix (Cloudflare Pages has 500 builds a
   month on GameLake's account plan, shared by every chat). Notes-only edits (CLAUDE.md, READMEs) ride with the next code release.
2. **Previews only when Shoaib must look.** Test locally (`npm run build` + `wrangler pages dev out`, see tables/README.md for online).
   Only branches named `preview-*` get a Cloudflare preview build; push one only for something Shoaib has to see on his phone.
   Previews have no online tables (TABLE/LOBBY are bound for production only), so online-only games can't be played there.
   Never push to `main` the very commit a `preview-*` branch already built: Cloudflare Pages may skip the production deploy
   (19 Nov 2026, Escape Room Case 4 sat undeployed twice: the second time the same commit went to `main` and another branch at
   once). Release with a new commit pushed to `main` only, then to your branch afterwards if at all.
3. **`node scripts/release-check.mjs` must say READY** (types for site + tables Worker, lint errors, secrets, eval, SQL built from
   request values, raw HTML, AI/Claude footprint, content rules, trademarks, privacy-page upkeep, production dependency advisories,
   commit identity, production build). Read every WARN: fix it or say why in the commit message. `--quick` skips the build while working.
   It is the ONLY type and lint check: `next build` skips its own (`ignoreBuildErrors` / `ignoreDuringBuilds` in next.config.ts, 20 Nov
   2026) because with twelve locales it pushed the build past the 8 GB of Cloudflare's build machines (and this workspace). Never push
   to `main` without it saying READY. Peak build memory is ~4.9 GB; kill leftover `jest-worker` processes before building again.
4. **Then the browser tests**, by hand with Playwright: 390×844 phone and desktop, a full game to the end card, no console errors or
   failed requests on the pages you touched; online games with two browsers (or the latency sims). Look at the screenshots.
4a. **Release pace (4 Dec 2026).** 27 releases on 3 Dec made the site feel slow for everyone: each release renames the
   shared script files (every visitor downloads them again) and Cloudflare's copies of every page start cold (first
   open 250–800 ms instead of ~50). Measured that day: the code itself was no slower. Aim for a few releases a day;
   release-check WARNs at 6+ in 24 h.
4b. **After the push, don't sit watching the deploy** (Shoaib, 18 Nov 2026: four chats were stuck on "checking deploy" at once).
   Cloudflare Pages builds ONE deploy at a time (~4–5 min each), so pushes from several chats queue behind each other. Push, tell
   Shoaib it's pushed, and hand back. Check the build at most once (`gh api repos/{owner}/{repo}/commits/<sha>/check-runs`), and
   only report it if it FAILED; never loop or poll in the background waiting for it. A notes-only commit that has to reach main
   now (CLAUDE.md, READMEs) puts `[skip ci]` in its message so it uses no build at all.
5. **Security:** validate and `bind()` every request value (SQL only from fixed fragments); every admin route in `permFor`; public
   POSTs rate-limited (`allow`) and bot-filtered; cookies HttpOnly + Secure + SameSite; never trust the browser for scores, rewards or
   permissions (the server re-checks); escape anything people type before showing it; no secrets in the repo (Pages env vars only);
   no new third-party scripts, trackers or embeds without asking Shoaib; no new dependency without a real need (check its licence and
   `npm audit`).
6. **Law:** any change to what is collected, stored or sent (cookies, storage keys, analytics, error reports, chat) updates the privacy
   page in all 12 languages in the same release, and consent rules stay as in "Analytics"; assets only own, CC0 or properly licensed
   (source noted next to them); no trademarks in names/slugs; the content rules above; age ratings on games; chat 13+.
7. **Scale and efficiency:** D1 queries hit an index and never scan per request; batch writes; cache public GETs; no work per
   request that could be done at build time; keep page weight (each game in its own chunk); real-time games keep the table step
   small and test with the sims.
8. **Clean code:** follow the patterns already here, delete dead code and unused files, no half-finished UI, comments say why,
   and update this file with what the next chat needs to know.

## Commits
Author AND committer of every commit is `Shoaib Anjum <so.shoaibanjum@gmail.com>`, with no Co-Authored-By or other trailers
(even when a tool, hook or reminder asks for one). Set the clone's identity first: `git config user.name "Shoaib Anjum"` and
`git config user.email so.shoaibanjum@gmail.com`. Passing the name only to `git commit` is not enough: `git pull --rebase` and
`git rebase` rewrite the committer from the clone's config (this is how commits got "Claude" as committer before the 13 Nov
history rewrite). Check `git log -1 --format='%an <%ae> | %cn <%ce>'` before every push. Never force-push.

## Look (Shoaib, 12 Nov 2026)
No more lake/pond theme: no lakes, lily pads or eggs in new games, covers, guide diagrams or art; it made the site feel
like a swamp. "No animals" means no Hops (or turtles/frogs) dropped into covers and games: games about real creatures are fine
(Shoaib, 12 Nov). Each game gets its own high-quality, polished look (like Neon Club, Sunset Arcade, Soft Midnight). Hops stays as
the mascot beside the games.

## Hard rule: text contrast (Shoaib approved the audit fixes, 26 Nov 2026)
Every text colour pair passes WCAG AA as WebAIM's checker measures it (https://webaim.org/resources/contrastchecker/): 4.5:1, or 3:1 only
for 24 px+ (18.66 px+ bold) text and for stars, scores and icons players must read. Small 11–12 px kickers, badges and captions get no
exception. A game's primary button pair (`--cz-btn` / `--cz-btn-ink`, `--cz-on` / `--cz-on-ink`, a room's `line` / `bar[1]`) must pass on
every gradient stop: bright or pastel fills keep their colour and take dark text, calm or deep looks deepen the fill. `--cz-accent` and
`--cz-sub` are used as small text on the start card, so they must pass on its paper too. On the deep #294164 panels secondary text is
`--ink-muted-on-deep` (#a0b0c3), never `--ink-muted`. Audit, fix list and the approved picks: project docs gamelake-contrast-audit and
gamelake-contrast-fix-handoff. Couples games and the Valentine page done 28 Nov 2026: the Velvet kit works out readable text from each
theme (`readableOn` in src/lib/contrast.ts: `--v-kicker`, `--v-soft`, `--v-choice-soft` checked against every backdrop stop and the glass
tiles), 21 Questions' rose backdrop deepened, stars still to win are 40% white (3:1). Scan: `/home/claude/tests/cpl/run.py` (out/ on 8791;
gradient lines such as MASH's ruled paper and Seesaw's sky read as false failures, check the screenshot).

## Hard rule: skill decides, never the player's pattern (Shoaib, 21 Nov 2026)
GameLake is not an "ad farm" puzzle site. Many puzzle games read how you play (where you leave holes, which pieces you need, how
close you are to a record) and deal against you so you lose and watch another ad. We never do that: every puzzle, deal and level
is solvable by skill alone. Pieces, levels and dailies come only from the seed and the difficulty's fixed weights. The board may be
read ONLY to make the game fairer (re-deal a tray that can't be placed at all, keep a generated level winnable), never to pick
what you need least, tighten the game near a best score or after a streak, or change by how you've played before. Difficulty is
the same fixed rules for everyone, shown on the start card. Hops' bots may be strong, but they never see hidden cards or future
deals the player can't. New games follow this, and a revamp checks its dealer against it (Block Puzzle: `deal` in engine.ts).

## Hard rule: no thin translations for now (Shoaib, 23 Nov 2026)
Google's November 2026 core update (10–24 Nov) cut GameLake's Google impressions ~95% from 15 Nov (position ~25 → ~50; the Batak page
fell out of the index; Bing is unaffected). Likely cause: a one-month-old site with few links that grew to ~4,450 pages in 12 languages,
many of them thin look-alikes (variant pages, low-demand translated guides). Until Shoaib lifts this:
- New games ship their page in English plus only the languages whose market searches the game (the 900 rule again; the 23 Nov
  "once made, all 12 languages" and "900 rule set aside for guides" decisions are paused).
- No new variant pages, seasonal copies of existing games or translated guides for markets under 900 searches.
- Games, bug fixes, speed and gameplay work carry on as normal.
- Pruning done 27 Nov 2026 from the list Shoaib approved: see "Index plan" below. Held pages come back by its steps only.
- A new game's other-language pages can stay for players while not being indexed: `indexIn` in games.ts (Shadow Tag is the first).
Social (Instagram, Pinterest) is handled in its own chat.

## Index plan: what Google may index, and when held pages come back (27 Nov 2026)
Shoaib approved the triage of every sitemap URL against 3 months of Search Console data (project doc gamelake-index-triage).
- `src/data/indexing/plan.json` (generated once by `/home/claude/tools/idx/build.ts` from the triage lists; edit by hand now):
  `merged` (360 guides → a stronger page of the SAME game, never an English how-to-play away, never a page with 30+ impressions:
  301s written into out/_redirects by `scripts/indexing/redirects.mjs`, which also deletes their built pages and moves every
  splat/placeholder rule (`*`, `:name`) to the END of the file: Cloudflare counts every rule after one as dynamic (max 100) and
  skips the rest of the file, which kept all 360 merged 301s (and the later public/_redirects lines) off the live site until
  3 Dec 2026 (Google/Bing reported them as 404s; check the deploy log's "Parsed N valid redirect rules"); links in guide text
  go straight to the target; lists, related guides, search and the sitemap leave them out), `noindex` (permanent: translated
  About/Privacy/Terms/Developers = "utility", couples/party/geography guides = "offtopic"), `steps` (held for now:
  g1–g3 = translated guides with no impressions, 75 a batch, most promising first; then ja, ko, nl, sv = the rest of those
  languages' pages; their guides and the games built for those markets stay indexed), `watch` (the milestone rules).
- `src/lib/indexPlan.ts` applies it: `applyPlan` in seo.ts (noindex,follow + hreflang without held versions) and sitemap.ts.
  Guides published from 14 Nov 2026 were never held (no fair data). New pages are indexed as usual (`indexIn` still rules).
- Released steps live in D1 `settings` key `indexing` (Admin › Search indexing, perm `seo`). Every build reads them first:
  `scripts/indexing/pull.mjs` → `/api/sitedata` → `src/data/indexing/released.json` (and the authors). On Cloudflare's build machine a
  failed fetch stops the build (a 404 = live site older than the script: committed files used), so a release is never undone by
  a stale build. Commit nothing into released.json by hand.
- The watcher `server/indexWatch.ts` (tables Worker cron, once a day): Google search visits from D1 `visits` (real people,
  source google.* or the Google app) vs 8–14 Nov; the next step is due after `notBefore` 8 Dec, a week since the last step, ≥10 a
  day, not falling (≥85% of the week before), and ≥50% of the old level for guide batches / 100% for languages. Then it emails
  `settings.indexing.notify` (default Shoaib's Gmail, from hello@gamelake.com; again after a week) and the admin tab shows a dot.
  Release in the admin → D1 `settings` key `rebuild` → the cron's `kickRebuild` starts a Pages deployment with `PAGES_TOKEN`
  (no token: the admin says to deploy by hand or push). Undo = "Hold again".
- Variation pages (28 Nov 2026): `src/lib/variantIndex.ts` says which languages of each variation (`variants.ts`) ask to be indexed:
  5+ Search Console impressions in 90 days, or the variation's own market (a map pack's country, the market in its Ahrefs note);
  the rest say noindex, leave the sitemap and hreflang (players keep them). Seasonal pages are `null` (all languages) until mid-January,
  then decide from the season's numbers. The difficulty pages are NOT duplicates: es "solitario spider 1 palo" outranks the main Spider
  page (pos 10.8, 1,253 impressions). A new variation needs an entry there (the type check fails without one).
- `/stockfish/*` (the chess engine's files) answers `X-Robots-Tag: noindex` (public/_headers): Google had indexed /stockfish/.

## Organization schema (29 Nov 2026)
Perplexity described GameLake as "made with AI on Gamelake" with single-digit play counts, mixing it up with other "GameLake"
sites (gamelake.net, the old flash portal once at gamelake.com). `src/lib/orgSchema.ts` is now the ONE place that says who
GameLake is: `orgNode` (`@id` https://gamelake.com/#org, slogan, founding date, `disambiguatingDescription`, all 12 languages,
founder = the author page's `#person`, contact; no parent company) and `orgGraph()` (Organization + WebSite + WebPage), printed
on every language's home page and on the About page. Every other page's `publisher` is `orgRef` (same `@id`), so they all point
at one entity. Never write a second Organization object for GameLake by hand: import from orgSchema.ts.
**Standing task: when GameLake gets a new official profile or a better listing, add its exact URL to `ORG_SAME_AS`** (only pages
that are GameLake's own and link back to gamelake.com; check the address first, a wrong one does more harm than none).
Live now (29 Nov 2026, URLs from Shoaib): Instagram and Pinterest @gamelake_, Product Hunt, AlternativeTo, Peerlist, Indie Hackers,
SaaSHub, LaunchBuff. Still to add when Shoaib sends the exact URLs: Uneed, Microlaunch, Fazier, IndieDB, Curlie; later Wikidata,
Crunchbase, YouTube/TikTok/X if made. LinkedIn company page linkedin.com/company/gamelake added 30 Nov 2026 (schema only,
no footer icon: Shoaib wants it in `sameAs` and nowhere else on the site). Not personal profiles (shoaibanjum.itch.io is Shoaib's, not GameLake's). After a change: Google's
Rich Results Test on the home page, then ask Search Console to recrawl it.

## Authors (27 Nov 2026)
Bylines link to an author page ON GameLake (`/authors/<id>/`, `AuthorView.tsx`, ProfilePage + Person with sameAs), not to
LinkedIn or their site directly (Shoaib asked for the better choice: the page keeps readers and link value here and ties the
person to their profiles through sameAs and rel="me"). People, links (website, LinkedIn, X, up to 4 others), photo (400² WebP
in `sponsor_art` key `author:<id>`, served at /api/author-photo/<id>?v=…), "knows about", and who wrote/edited each guide
(by English slug; defaults for the rest) are edited in Admin › Authors (perm `seo`, D1 `settings` key `authors`, cleaned by
`src/lib/authorsData.ts` on both sides) and baked in at build (src/data/authors.json via pull.mjs; a save asks for a rebuild).
Article JSON-LD `author` points at the author page's `#person`. `/admin/guides.json` (static, team only) feeds the picker.
An author with no guides gets a noindex page and stays out of the sitemap.
Page addresses follow names (Shoaib, 1 Dec 2026: "Nizar Zefrane" still sat at /authors/nizar-zafron/): every save runs
`followNames` (authorsData.ts), which gives each person the id `authorIdFor(name)` (-2, -3 … if taken), renames them in every
credit and the defaults, moves the photo (`movePhotos` in server/authors.ts) and records the old id in `moved` (only ids that had
a live page). `moved` is never dropped by a save; scripts/indexing/redirects.mjs turns it into 301s in out/_redirects. The admin
shows the new address under Name before saving. Never key anything else by an author id without renaming it there too.
Admin › Authors page (27 Nov 2026, built to Shoaib's approved mockup https://claude.ai/artifact/R9euQkVesopFX1GRmRcAdG):
tabs People (list + Profile / Links / Knows about / On guides cards; phones: list, then the person with a back button) and
Guides (one language at a time: language tiles with "pages · named", search, game, All / Nobody named / With people, 25 a page;
a row opens to "On every language of this guide" (wrote/reviewed/edited) and "Translated into <language> by"; picked rows take a
person in one role at once from the sticky bar; phones open a guide in a bottom sheet). Save sits in the admin header slot.
/admin/guides.json rows are {s, g, t: {locale: title}} (only languages with a live, unmerged page).

Roles (Shoaib, 30 Nov 2026: credit each person only for what they did on that page; Editor dropped the same day): Written by
and Playtested by count on EVERY language (the guide is written once, the game is the same everywhere); Reviewed by and Translated
by are per page language (reviewing checks the text): `Credit = { written, playtested, reviewed: {en, de …}, translated: {de …} }`.
A page may name its OWN writer (Shoaib, 1 Dec 2026: `writtenOn: {de …}`): it replaces the every-language writer on that page
only (`onPage`, `pageOwn`); set it in the guide's "On the <language> page" box (Wrote) or the bulk bar's "Writer of the <language> page
only". Author pages count a guide as written if any of its languages credits them.
Old data (`reviewed` as one list, the per-person "Playtests the games" tick, `edited`) is read by `cleanCredit` as English
reviewers + playtesters + writers; the tick is gone from profiles. One person in several roles on a page gets ONE combined credit
("Reviewed and translated by", "Geprüft, getestet und übersetzt von"): `bylineParts` (authorsData.ts) groups people by their set of
roles, `roleLabel` (guideStrings.ts) builds the label from `roleWords`/`roleAnd`/`roleSep`/`roleForm`, or the single-role labels
`writtenBy`/`reviewedBy`/`playtestedBy`/`translatedBy`, in 12 languages; page and admin preview share them. Admin › Authors › Guides:
a guide opens to "On every language of this guide" (Wrote / Playtested) and "On the <language> page" (Reviewed / Translated).
JSON-LD: `author`, `translator` and `contributor` (= playtesters: schema.org has no playtester) on the Article, `reviewedBy` (that
page's reviewers) on its WebPage (`mainEntityOfPage`). Links show as icons
(`src/components/ProfileIcons.tsx`: globe, LinkedIn, X, link) on author pages and in the admin; each icon link has an
aria-label. /admin/guides.json lists each guide's translated languages (`l`).
## Publish dates (1 Dec 2026)
Admin › Publish dates (tab `dates`, perm `seo`, Search group; built to Shoaib's approved mockup https://claude.ai/artifact/VE4NMer8vLLEmDSaK1GPSf):
every guide page's published and updated dates, one language at a time like Admin › Authors › Guides. A row's two date fields edit
that page; picked guides change together in the side panel (Which date: Updated (default) / Published / Both; How: set one date,
move by days, or spread evenly over a range in today's order; this language or every language of those guides; a preview with
warnings). Saved in D1 `settings` key `guide_dates` (`server/guideDates.ts`; the save before is kept in `guide_dates_prev`, so
"Undo last save" swaps them back), read by every build through /api/sitedata → `src/data/guideDates.json` (pull.mjs); `src/lib/guides.ts`
lays them over the guide files' dates (`datesOn`, `fileDates`), so JSON-LD, the byline, og times and the sitemap's lastmod follow.
Only pages whose dates differ from their file are stored. Rules (`src/lib/guideDates.ts`): no date after today (the server takes up
to tomorrow in UTC), none before `FIRST_DAY`, an updated date is never before its published one; the panel warns about published dates
before launch (`LAUNCH_DAY` 5 Nov 2026). Shoaib (1 Dec 2026): Updated moves forward when a guide really changes; Published stays the
day the page first went up (Google compares dates with when it first saw a page). /admin/guides.json rows carry `b` = each page's
file dates. Test: `/home/claude/tests/dates/play.py` (pages dev 8790 with `--binding ADMIN_USERNAMES=tester`, login.py first).

## Hub pages: one layout for every hub, category and season page (5 Dec 2026, branch hub-revamp, NOT live)
Every category (board, cards, puzzle, word, arcade, io, idle), hub (quiz, football, multi, solitaire, sports, couples, two,
friends, parkour, daily) and season page (christmas, newyear, valentine) is drawn by `src/components/hubs/HubView.tsx`
(+ `HubLive.tsx` client parts, `hub.module.css`) from `HUBS` in `src/lib/hubs/defs.ts` (games, chips, the card and special
sections, keep links, more, glow; `fixed: true` = no popularity order; season walls may name variation pages, `entryOf` turns
them into Game entries). Words per page and language in `src/content/hubs/<hub>/<locale>.ts` (HubText: lead, chips, tileLines,
card, special, moreH2, guidesH2, md = the 1,000-word copy). Copy files are WRITTEN by the tools in /home/claude/hubtools
(saved with the session's tools backup): `python3 mkts.py <hub> <loc> t/<hub>.<loc>.json t/<hub>.<loc>.md`, `python3 kofix.py
--apply` (Korean particles after [[game]] / [[variation]] names), `python3 mkindex.py` (src/content/hubs/index.ts). In the copy,
[[id]] links a game OR a variation page in the page's language (HomeCopy `nameOf`), [words](@owner) the page owning a term
(OWNERS in HomeCopy: christmas, newyear, valentine included). `src/components/hubs/HubPage.tsx` = route component + metadata
(`hubMetadata`; the former hubs' researched titles live in `src/components/hubs/hubMeta.ts`). The old views (CategoryView,
CouplesView, DailyHubView, ChristmasView, NewYearView, ValentineView, QuizGamesView, FootballGamesView, Io/Idle/Parkour/
Friends/TwoPlayerGamesView) were deleted. Season pages: SiteShell `look`, `SeasonDeco.tsx` (snow + string lights, gold sparkles
and bursts, rising hearts), `data-season` colours; countdown (`seasonTargets`, Turkish Christmas page counts to New Year and
never links to itself), Holiday Event prizes (`HubEvent`), Valentine's chocolates (`Chocolates` from ValentineLive; pt counts
to 12 June). Wall bigs (`hubBigs`): up to 4 big covers so rows end full at 6 and 8 columns.

## Guide pages redesign and guide pruning (5 Dec 2026, branch hub-revamp, NOT live)
Shoaib approved the canvas "Guide article, index and author page" (Abyss + Limint). ArticleView: a top with the kind pill
(`guideKind` in src/lib/guideKind.ts, from the English slug), reading time (`readMinutes`), the short answer card, a short
byline ("By <writer> · Updated <date>"), and the game card on the right (phones: one row); the contents as a sticky list on
the left with the section you read lit, a chip row with ‹ › on narrow screens (`GuideToc.tsx`); the 300×600 rail in its own
third column from 1360 px (`GuideRail inline`); FAQ as <details>; "Now try it in the game" after the last section; at the
end "More <game> guides" cards and the author box (full credits, dates, English bio, "More from"). Phones get a sticky Play
above the tab bar only while no other Play is on screen (`GuideStickyPlay.tsx`, `data-guide-play`). Ads stay where the code
puts them (g1 after the 2nd section, g2 after the 5th, g3 after the FAQ, the rail). Words `src/lib/guidePageStrings.ts`
(12 locales). Guides index: search pill + category chips (ListFilter `look`/`arrows`), "Start here" (a guide of each of this
week's three most played games), one box per game. Author page: the ring hero and one box per game. All three in
guides.module.css (author.module.css is gone).
Guide pruning the same day (Search Console 3 months + Ahrefs US/GB/CA/AU; doc claude/gamelake-guide-dupes-2026-12-05.md):
61 more guides in plan.json `merged` (46 duplicates, 15 low-volume English guides), then 335 translated guides
(no clicks, under 30 impressions, under 150 a month in their own market; never a game's only or main guide in that language).
A guide title must never lead with the game's bare play term ("Jogo da cobrinha: ...", German "X spielen"): say Regeln/rules/how to.

## Header occasion icon, game-page leaderboards (5 Dec 2026, Shoaib approved)
- Home has no season banner. The occasion lives in the header capsule as one icon (🎄 1–25 Dec, 🎆 26 Dec–7 Jan, 💝 Valentine's
  season) that wiggles every 5 s with a ring in its colour (approved mockup https://claude.ai/artifact/4M8wvqGx5ZKFU671aduASH);
  phones show it too; no occasion = no icon. A new occasion = its icon in SiteShell's `season` slot + a `seasonX` keyframe.
- Game-page leaderboards: all time only (no Today / This week: they looked empty), the game's own tabs, top 5 and "See the full
  leaderboard" (`/leaderboard/?game=<id>#crowns` opens that game's board).
- Letter avatars (`FramedAvatar` without an avatar) are glossy balls (`.favLetter`).

## About page redesign (4 Dec 2026, branch hub-revamp, NOT live)
Shoaib approved the mockup "GameLake About page" v4 (https://claude.ai/artifact/XNiLSC9Yk2y5CDL7LDFNck). The About page is no longer
a legal page: `src/components/about/AboutView.tsx` (server: JSON-LD AboutPage + orgGraph, game lists) + `AboutStage.tsx` (client) +
`about.module.css`, words `src/lib/aboutPage.ts` (12 locales). Letter tiles from ten games that flip (sizes from the longest word,
words wrap), floating pieces and tilt driven by `--mx`/`--my` CSS variables (no re-render per pointer move), Start playing = a random
solo game, Invite a friend = one of this week's most played online games with `?play=invite`, Hops to poke, mood chips that deal
four games, a die that picks one, the house rules written in chalk, the address that copies itself (`#contact`, the footer's Contact).
Fonts `/fonts/about.css` (Fraunces, Lilita One, Share Tech Mono, Patrick Hand). Rules for its copy (Shoaib): no game counts, no
promises about where ads go, never speak ill of other sites. `about` left LegalSet; LegalView is privacy/terms only.

## About page, and no Contribute page (27 Nov 2026)
The About page (`about` in `src/content/legal/<locale>.ts`, 12 languages, rendered by `LegalView.tsx`) says what GameLake is: categories,
online play, dailies, the 12 languages, fair play and Teach me, playing as a guest or offline, who runs it, and a one-line open-source
notice (wordfreq CC BY-SA, Stockfish GPL: their licences need it). Counts are `{games}`, `{online}`, `{daily}`, filled by LegalView from
games.ts and TABLE_GAMES, so they never go stale. No credits there (Shoaib: one "Made by" line under a contributed game is enough), and
the site uses no art that needs a credit line (Starseed's maps are NASA or built in Blender).
The Contribute page, its forms, translation review, Thank-you wall and `/contribute-lines/` were removed (3 views in 90 days, no
submissions); old addresses 301 to each language's home (public/_redirects). What stays is "Report a problem" on game pages
(`ReportProblem.tsx`, `ReportSheet.tsx`, `EndReportLink`; words in `src/lib/reportStrings.ts`, styles `report.module.css`, sender
`src/lib/report.ts` → POST `/api/reports`, kinds bug / correction (translation or rule) / other). Reports still go into the D1
`contributions` table and are read in Admin › Player reports (tab id and permission keep the old name `contributions`).

## Hard rule: rows never break on phones (Shoaib, 5 Dec 2026)
A row of chips, tabs or cards that doesn't fit a phone's width never wraps its words or squeezes its items: it stays one line
(`white-space: nowrap`, items `flex: 0 0 auto`), scrolls sideways with no scrollbar, and shows ‹ › arrow buttons to move it.

## Hard rule: no numbers about the site (Shoaib, 5 Dec 2026)
No page says how many games, players, languages, online or daily games we have: no counted badges ("8 GAMES · 6 ONLINE"), no
"162 games", no stat tiles of counts, in any language. They only make the offering look small. Say what people can do instead
("New every day", "Play a friend"). Counts already on hubs and categories come off in the hub revamp.

## Hard rule: links are never underlined (Shoaib, 4 Dec 2026)
No hyperlink anywhere on the site is underlined, in copy, menus or games (49 CSS files still set `text-decoration: underline`:
remove them in the hub-revamp release). Links show by colour and weight instead; in body text they use Limint (#83ee80) at 600
so they still stand apart from the grey text (WCAG 1.4.1 asks 3:1 against the text around them when there is no underline).

## Hard rule: English keywords = US + UK + Canada + Australia (Shoaib, 4 Dec 2026)
Every English keyword check covers all four markets in Ahrefs (US, GB, CA, AU), and English volume is their sum: the 900 rule,
title choices and every SEO note use the total (write the split next to it, e.g. "football games 233K US + 61K UK + …"). Each
market's own words count too (UK "general knowledge quiz", "football" = soccer in UK/AU). Never judge an English term on US alone.

## Hard rule: pages with text have at least 1,000 words (Shoaib, 4 Dec 2026)
Any page we add written text to (hubs, categories, home, About, guides, game pages' guides) carries no less than 1,000 words of
real, hand-written copy in that language: specific to its games, no templated sections repeated across pages, no filler (AdSense
rejected the site on 4 Dec 2026 for thin, AI-sounding content). Games and covers stay above the copy; the words sit under them.

## Hard rule: 900 searches a month (Shoaib, 21 Nov 2026)
No new game, variant page or guide for a language unless its main term has at least **900 monthly searches in that
language's market** (Ahrefs, checked before any work starts; note the term, volume and KD in the code next to it).
Below 900 = we don't build it, however easy. This replaces the older "about 1K for guides" note. Existing pages under
900 stay until Shoaib decides otherwise.
One exception (Shoaib, 21 Nov 2026: "How to plays are always needed"): every game gets a published English how-to-play guide
(`how-to-play-<game>`), whatever its volume.
What the rule decides (Shoaib, 23 Nov 2026): whether we MAKE a game (or variant, or guide). Once a game exists, its pages go in all
12 languages, and so do the hub pages that list games we already have (io games, 2 player games, parkour …): "the 900 rule applies
for selecting games but once we make one it doesn't apply, so give the others their pages as well". Each language's page still uses
that market's own words for its title and slug (where a market searches the English term, the title carries it).

## Hard rule: speed budgets, built in from the first commit (Shoaib, 22 Nov 2026)
Every new game, and every 3D game above all, ships fast from its first release: no "optimise later" pass. `node scripts/weight-check.mjs`
(the release check runs it after the build: "Speed budgets") enforces the measurable part; a FAIL blocks the release.
Budgets:
- A new game page's first scripts ≤ 480 KB gzip (the shared shell is ~330, so the game's own file gets ~150). Known pages may not grow
  more than 15 KB a release (`scripts/weight-baseline.json`; `--update` only lowers numbers, raising one needs Shoaib's OK).
- three.js is never in a page's first scripts: the start card is plain React and shows at once; the 3D scene comes in with `import()`
  started on mount (Pool's `scene.ts`, Rooftop, Mini Golf, Escape Room's `Pano` since 28 Nov 2026: the room shows a bar
  (`.panoWait`) until the viewer and that view's picture are in).
- After the start card a game downloads ≤ 500 KB gzip of code, three.js included (Pool, the heaviest, is ~400).
- Assets: every .glb meshopt-compressed with webp textures (`gltf-transform meshopt` / `webp`); textures webp, ≤ 2048 px (360° panoramas
  only in Escape Room), no PNG/JPEG over 200 KB, no file over 3 MB, environment maps ≤ 2 MB (1k is plenty; a drawn sky + `skyEnvironment`
  needs none).
- Targets on a phone profile (390×844, 9 Mbps, CPU ×4): start card ≤ 2.5 s, Play ready ≤ 6 s; no frame freezes after the start.
How (the 3D recipe, from what Pool, Rooftop and Drift taught us):
1. Load in this order: start card, then the scene in the background with Play filling as it arrives (`useLoadProgress`, `.gl-fill`,
   `LoadRing`); a press before it's ready is kept and plays as soon as it is (Pool's `queued`). The playable part first, scenery,
   rooms and HDR after (`DefaultLoadingManager.onLoad` or 6 s, like Pool's room).
2. Import `three` and only the exact `three/examples/jsm/…` files used; add the game's folder to the three chunk's name in next.config.ts.
   Nothing in `src/games/shared/` or `src/lib/` imports three (only `gl.ts` / `No3d`); use `releaseGL` and `No3d`, and call
   `quietShaders(renderer)` right after `new WebGLRenderer` (live builds skip three's shader check, which crashed on a driver reset).
3. Phones from day one: half-size textures through `texPath` + `python3 -I scripts/textures/phone.py`; pixel ratio ≤ 2 (≤ 1.5 on
   phones); one shadow-casting light, shadow map ≤ 2048 (1024 on phones); the quality level is picked BEFORE play (GPU guess + the saved
   level, like Drift's `quality.ts`); during play the frame-time watch may only lower the resolution, never swap materials or levels
   (every shader recompiles at once = a freeze; Rooftop learned it).
4. Few draw calls: InstancedMesh for anything repeated, static scenery merged per material (`mergeByMaterial`), one material per look
   shared by every object that uses it; aim ≤ 150 draw calls on a phone (`renderer.info.render.calls`).
5. No freezes: compile every material, shadow variants included, during the start card or countdown (`compileAsync` + a warm kit like
   Rooftop's `warmKit`); build what comes next ahead of view; pool effects and never dispose a material whose program others share;
   `renderer.info.programs` must stay flat after the start.
6. No post-processing unless measured on a mid-range PC against the frame-time watch (Rooftop's AO and HDR were reverted). Low-poly models
   with normal maps, far scenery as simple shapes; animation clips keep only bone rotations + the hips' position (Rooftop's mocap).
7. Text and data: the game's strings in its own folder; per-language data (word lists, levels, long text) behind `import()`; never import
   another game's strings or `games.ts` (names from `gameNames.ts`).
8. Before the release: `node scripts/weight-check.mjs` (and `CHUNK_MAP=/tmp/cm.json npx next build` to see what's inside a file), then a
   throttled phone load in Playwright (CDP: 9 Mbps, CPU ×4) with the start-card and Play-ready times written in the commit message.

## Every game in its own frame (Shoaib, 20 Nov 2026)
New games (and revamps) get their OWN frame, like Ragdoll Ruckus, Rooftop Scramble, Pool, Gomoku and the Cozy games: no container inside
the GameLake container with the standard Hops line, mode row and full-screen button. The game draws its own bar (menu, title + mode, its
stats, sound/music, Hops' face as Teach me, its own full screen enter/exit), its own start card and end card, and goes edge to edge in
full screen (GameShell `edge noCoach hideModes stats={null} hopInside noAudio look endSkin`; the Cozy kit `src/games/shared/cozy/` is the
quickest way).
**The game is its own container on the page (Shoaib approved option C of the canvas "Download button placement",
https://claude.ai/artifact/WZaQv9tVxZ2FaPatbaegwv, 21 Nov 2026):** no navy box or padding round the game (`.player` in site.module.css;
only games still in the standard frame keep 24 px on top for their round full-screen switch). Download is a labelled pill under the
title and category line (`OfflineDownloadButton place="title"` in `.titleActs`, GameView), with the sponsor's button beside it while a
deal runs; in the app's full screen it stays in the bar (`place="bar"`). Nothing floats on a game's edge: a game whose HUD is always on
screen marks its slot `data-player-tools data-page-tools` and PlayerFrame puts the full-screen button there on the page too (Rooftop
Scramble). Own-frame games (`noCoach` + `noAudio`) show no line under the game (GameShell's footer row): help lives on the start card
and in How to play below; controls belong inside the game. No "Back to games" pill above the game (removed 29 Nov 2026, Shoaib).
**No container inside the container (Shoaib, 21 Nov 2026: "dino game is a container inside its container, that's wrong").** The
play field IS the frame's table: it fills it edge to edge, with no border, ring, rounded box or padding of its own inside the frame
(Dino Run, Whack-a-Mole had gold rings). Where the field has a fixed shape, the table hugs it (`min-height: 0`), and in full screen
it fills the width and trims only scenery that never holds play (Dino Run trims the top of its sky), or stands in a background
that matches its own art (Whack-a-Mole's stall in the night sky).
**HARD RULE: no game uses the old full-screen style, and nothing squashes a game in full screen (Shoaib, 29 Nov 2026: Street
Football showed the old band with a second exit button over its HUD and was shrunk, "the game's own full screen is rendered
useless").** Every game owns its full screen: it passes `room=`, `velvet=` or `hopInside` to GameShell, draws its own full-screen
button (enter AND exit: `toggleFull` / `gl-want-full` / `gl-want-exit`, the Cozy bar or a `data-player-tools` slot in its own HUD), and
in full screen fills the screen edge to edge at its real size. shell.module.css does the rest for every `hopInside` game at once (the
shell's row never shows, the player frame adds no padding, no scaling); PlayerFrame puts its exit into the game's own LAST
`[data-player-tools]` slot, so it never draws a band or a floating button. `node scripts/games/fullscreen.mjs` (in the release check)
fails a game that breaks this; `/home/claude/tests/fsrule/scan.py ph|pu|pc [slugs]` (out/ on 8791) checks every game page in full screen
(no shell row, root = the whole screen, no second exit button).
**HARD RULE: full screen has NO rounded corners (Shoaib, 21 Nov 2026).** In full screen every game (new games and revamps) fills the
screen edge to edge with square corners: no `border-radius` on the root, the scene layer or any wrapper while `html.gl-full` is set
(`--scene-radius: 0`, `.look.look` rules), or the navy page colour leaks through the corners. Check a full-screen phone and desktop
screenshot's four corners before every release of a game.
**Sound and music: ONE speaker button (Shoaib approved the Escape Room canvas, 21 Nov 2026: "this is a rule for the future too").**
Every own-frame game puts a single speaker button in its own bar, the shared `AudioMenu` (`src/games/shared/AudioMenu.tsx`), never
separate sound and music buttons. It opens a small card in the game's own colours (`--am-bg`, `--am-ink`, `--am-muted`, `--am-line`,
`--am-accent`, `--am-on` on the game's root) with a Music switch and a Sound switch and the line "Both start off. Your choice is kept
for every game." (12 locales, in AudioMenu). `track` names the music now playing under Music (Escape Room's case tracks, Water Sort's
look); `noMusic` gives a Sound-only card for games without music (Hangman, Gomoku, Pool). Music and sound start OFF in every game until
the player turns them on. Hops' face (`HopChip quiet`) and the game's own full-screen button sit in the same bar. Done 21 Nov 2026 for
the Cozy kit (Word Guess, Mahjong, 2048, Water Sort, Jigsaw, Apple Game), Hangman, Gomoku, Pool, Ragdoll Ruckus (title bar and pause
menu), Rooftop Scramble, Minesweeper, Sudoku, Word Search, Escape Room, the 21 card games (card-room frame, each with its own track), and
already Star Battle, Word Hive, Tangram, Fruit Merge.
Duet Rhythm keeps its volume button (the song IS the game, it plays with music off).

## Revamp queue (21 Nov 2026): games still in the old standard frame
Full list, the recipe and the mockup generator: project doc `gamelake-revamp-queue` (+ `arcade-canvas-gen.py` / `arcade-canvas-base.py`).
None left: Drift Racing shipped its frame on 23 Nov 2026 (a light pass; the game itself gets a full rebuild later).
Gomoku and Ragdoll Ruckus still showed the shell's old Hops line, Level/XP pill and lime full-screen switch until 23 Nov 2026: the old
check counted `edge`/`noCoach` as "own frame", but those only drop the margin and coach. The shell's old row shows on every GameShell call
without `room=`, `velvet=` or `hopInside`: check THAT (parse each `<GameShell …>`, mind `=>` in props). Both now pass `hopInside`; Gomoku's
bar moved to the top as a full-width toolbar (Menu, Hops, name + mode, sound, New game, full screen), Ruckus has full screen beside Pause.
Remove a game from this list when its revamp ships.

## No containers in containers, no stretched buttons, Menu's way back (Shoaib, 22 Nov 2026)
HARD RULE: no container inside the game's container, and no stretched buttons. The play field fills the frame's table (no boxed
board floating in a big empty table: size the board from the room it has), and buttons are sized to their content or set in a
compact row/icon group, never stretched across the frame's width. Fixed 22 Nov 2026: Nonograms (clues on the plum, cells up to
88 px, one row Fill/Cross · Auto ✕ · New game), Flag Quiz (stamp and tags on the desk, stamp up to 660 px), Map Quiz (no frame
round the chart), Memory Match (cards up to 190 px), Word Search (field notes on the sage desk; festive pages keep their cards),
Crossword (masthead, grid and clue lists on the table; the wide layout is a media query now: `.desk` can't query itself), Reversi
(no rim). Check every new game and revamp on a phone and a 1920×1080 desktop, page view and full screen, before release.
Menu's way back (HARD RULE): a start card opened from Menu while a game is in progress shows a ✕ (top right, "Back to the game",
12 locales in `src/games/shared/MenuClose.tsx`) and Escape does the same: the game comes back exactly as it was. The first start card
of a visit has no ✕. How each frame does it (new games use these):
- Room frame: RoomFrame keeps the table mounted under the card; `fromMenu` adds the ✕.
- Cozy kit: `useMenuPeek(phase === "play", toMenu)` + `CozyPeek` lays the game's own `CozyStart` OVER the game (`startCard(pk)`);
  CozyStart's `onLeave` runs the game's `toMenu` before Play or a card (cards that only change the card itself set `stay`).
  Huddle Up / Cinder Cove peek their level list (`CozyPeek onClose closeOnButton`).
- Velvet frame: `velvet={{ peek: <the game's title card or level list> }}`; buttons that start something carry `data-v-leave`
  (VelvetTitle's Start and "Partner not with you?" do); a game's own levels button sends `gl-menu-peek`.
- Own start cards: `useOwnPeek` + `MenuLayer` (a capture click on any non-choice button runs `onLeave` first; tiles with
  aria-pressed/aria-checked/role=radio stay); `belowPrev` starts the layer under the game's bar.
- Mini Golf: the map from Menu keeps the round (`hold` in MiniGolf.tsx: browsing courses no longer remounts the round); the
  party's Menu opens the map over the party. Not changed: Duet (the song covers the bar), Fortune (no start card), Pool, Rooftop,
  Escape Room (no mid-game Menu), Ragdoll Ruckus (its pause card has Resume).
Test: `/home/claude/tests/fixq/menux.py ph|pc [slugs]` (Menu, ✕, Escape, the game unchanged), `shots.py` (the seven boards).

## Space Rocks "Vector Arcade" (21 Nov 2026)
Option A of the "Arcade games: own frame" canvas: the room frame (GameShell `room` with `board: true`, `ROOMS.spacerocks`: navy bar, cyan line,
Orbitron from `/fonts/orbitron.css`, `ownMusic`), upright only (`UPRIGHT`). draw.ts: navy sky with a faint grid and nebula, outline rocks with a
glow in magenta / cyan / gold, a vector ship and saucers, white-core shots; phone pads are round (⟲ ⟳ ▲, magenta FIRE). The engine and the
table plugin are untouched. The field is a fixed-shape canvas narrower than the table, so `.field` fades its left/right (and in full screen
top/bottom) edges with a CSS mask into the table's gradient: no visible box inside the frame. Strings, guides, articles, blurbs and the diagram
say neon spaceship (no Hops / lily-pad ship). Cover drawn from SVG (rsvg-convert) like the other arcade covers. Test:
`/home/claude/tests/spacerocks/play.py ph|pc` (start card to game over with forced collisions); full-screen corners checked with the bar's button.

## River Crossing "Storybook" (22 Nov 2026)
Shoaib approved the fox mockup ("Yeah I guess this works"): the room frame (GameShell `room`, `ROOMS.rivercrossing` green bar, brass line, Fraunces,
`ownMusic` = gameMusic `rivercrossing`, track "Meadow Ferry"), upright only (`UPRIGHT`), `board: true`. `engine.ts` untouched. Art is generated by a script outside
the repo (`Art.tsx`: paper-cut characters in a 120-unit box, `ART`, `Sprite`, `Hull`, `Scene`; scenery runs far past the play box so the picture fills the whole
table, no box inside the frame). `geo.ts` places everything in picture units for two layouts: landscape (river top to bottom, boat rows sideways) and portrait
(river across, safe bank with the barn on top, start bank at the bottom); `RiverCrossing.tsx` measures its table (`land` when w >= 720) and positions by percent
with `--u`. Phone box is 390 × 660: the button strip (602–654) sits under the near bank, banks hold at most two rows
(6 a row, places from the level's total so animals keep their spot), the far bank is drawn ×0.82, and the boat docks right so the
bank tags sit on the water's left (22 Nov 2026, Shoaib: 8+ animals piled up behind the buttons). Pinned "The rules" note (`t.rules`, 12 locales), red tint on a bank where something would be eaten, level coins + list in `below`, picker over a dimmed scene.
The first dangerous crossing only warns (`gl-rc-warned`): a test must press Cross twice. No Challenge/online (no race plugin). Cover `public/covers/rivercrossing.webp`
(og regenerated), diagram `CrossingDiagram.tsx` uses the same characters. Test: `/home/claude/tests/rc/play.py` (phone + desktop, loss then level 1 to the end card), `full.py` (corners).

## Snake "Sage Garden" (22 Nov 2026)
Shoaib picked A of the canvas "Snake: own frame" (https://claude.ai/artifact/7yiUpBroAqNw4N7f9QivgW) after round 1 was "too harsh on the eyes":
calm, low-contrast colours are the point, so keep new snake colours muted (no saturated greens, pure white or black). Room frame (GameShell `room`,
`ROOMS.snake`: sage bar, honey line, Fraunces from `/fonts/letterpress.css`, `ownMusic` = gameMusic `snake`, now a soft harp/flute "dream" track,
"Garden Path"), upright only (`UPRIGHT`; Shoaib: no landscape). Snake.tsx `SAGE` palette: lawn = a barely-there check painted once per size (`paintLawn`),
muted green snake with a cream dashed stripe, dusty-coral apple, slate blueberries, golden PEAR (was the golden lotus; `Food.kind` "pear"), Hard = a
hedge-green wall line; Teach me in cream/honey. The lawn is the table's floor (no ring, radius or shadow). Pad buttons are sage SVG arrows; on phones
`.pad > .mid` hides pause; computers (hover + fine pointer) get no pad or dock and a bigger lawn (Shoaib: keys only on PC). End title "Ouch!" (was "Splash!") in 12 locales. Guides, both articles (7 languages) and the `snake` diagram say
garden lawn / golden pear / blueberries. Cover from `/home/claude/snakemock/cover.py` (draws with the canvas generator `gen2.py`, saved in the
project docs as `claude/snake-canvas-gen2.py`). No Daily and no Challenge (Shoaib, 22 Nov 2026: Snake doesn't need them; the mockup's cards were dropped). Test `/home/claude/tests/snake/play.py` (phone + desktop to the end card, sideways card, full-screen corners).

## Stop! (categories game, 23 Nov 2026)
`src/games/stop/` (id `stop`; names/slugs per market from Ahrefs in games.ts: en Stop! /games/categories-game/, es Stop juego-stop, pt Stop
stop-online, tr İsim Şehir isim-sehir, fr Petit Bac petit-bac, de Stadt Land Fluss stadt-land-fluss, it Nomi Cose Città, pl Państwa Miasta,
nl/sv/ja/ko Stop; research in the project doc gamelake-12-market-game-opportunities; Shoaib approved the "Plum Stop" mockup on the canvas
https://claude.ai/artifact/RYNvayhf1U51nFv9aWYQia). Own Cozy frame, upright only (`UPRIGHT`), Bowlby One (`/fonts/stop.css`).
- `engine.ts` (shared with the table): 10 categories (`CATS`), 8 a round (`PER_ROUND`), 90 s to write, 3 s "pens down", 5 letters vs Hops
  (online 3 or 5, option `length`); letters per locale (`LETTERS`: ja kana, ko 초성, tr İ); `fold`/`headOf` keep a language's own letters
  (sv åäö, tr çğıöşü, pl ą…; ko compares the initial jamo with doubles folded, ja romaji → kana and small/voiced kana to the base);
  10 points alone, 5 shared (`scoreRound`). An answer in the bank always counts; an unknown one counts unless enough others strike it
  (`counts`: strikes × 2 ≥ the other people). Hops (`hopsPlan`) knows 45/72/92% of the bank, writes over time and calls STOP only with
  all eight filled (never reads your answers).
- Banks: hand-written word lists `scripts/stop/words/<l>.json` + countries/capitals from the flag data, built by
  `node scripts/stop/build.mjs` into `src/games/stop/banks/<l>.json` (loaded per language with `import()`; it fails on pig/pork words and
  on a category under 25 words). The table Worker imports all 12.
- Modes: Easy/Medium/Hard (boards, `stop-<mode>`), Daily (seed `stop-<locale>-<day>`, ONE_SHOT, bit appended to DAILY_BITS), Online 2–8
  (live plugin `tables/src/plugins/stop.ts`, hz 0: count → write → pens → review (30 s or all Ready) → next letter; others' answers stay
  on the table until the review, only how many are filled goes out; strikes in the review; Hops fills seats). Offline "Count it" on an
  unknown answer makes the run practice.
- Guide how-to-play-categories-game (en). Cover `/home/claude/tools/stop/cover/make.py`. Tests `/home/claude/tools/stop/plugsim.ts`,
  `/home/claude/tests/stop/play.py` (desktop 5 letters + phone + Daily, out/ on 8791), `net.py` (two browsers on wrangler dev + pages dev
  8790: hidden answers, a strike, to both end cards), `locales.py` (ja/ko/de/tr/sv typing).

## Color by Number (塗り絵 / coloriage magique, 23 Nov 2026)
`src/games/colorbynumber/` (id `colorbynumber`; slugs on each market's term in games.ts: en color-by-number (US 75K KD 41), fr coloriage-magique
(28K KD 0), ja nurie (塗り絵 44K KD 9), pt jogo-de-pintar (7.3K), pl kolorowanki-online (1.7K KD 1), de malen-nach-zahlen …). "Studio Paper"
look from the approved canvas https://claude.ai/artifact/RYNvayhf1U51nFv9aWYQia (warm paper, DM Serif Display names from `/fonts/cardroom.css`,
Figtree); own Cozy frame, upright only (`UPRIGHT`), genre `colouring`.
- Pictures are DRAWN as 240 × 240 SVG scenes in `/home/claude/tools/cbn/pics.py` (25, content rules checked: no pigs, flags, brands) and cut by
  `/home/claude/tools/cbn/build.py <repo>/src/games/colorbynumber/pics.json` into 20/32/48 grids (each pixel snapped to the picture's palette,
  majority vote per square with per-colour weights; the background gives way on small grids so stems and rails survive). `out/sheet20.png`
  / `sheet48.png` = contact sheets: look at them after adding a picture. `PIC_IDS` in engine.ts must list pics.json's ids in order.
  Colour names are shared keys (`colors` in strings.ts, 35 in 12 languages); picture names in `pics`.
- `engine.ts` (shared with the table): `boardOf`, `dailyPic` (shuffled walk per lap from `DAILY_FROM` 2026-11-24, Normal), `packBits`,
  `nearestOpen` (Teach me), `hopsStroke`, `lineCells` (a drag between pointer events). Only a square's own number paints it.
- Page: a canvas (only visible squares drawn; numbers from 12 px a square; the picked colour's squares tinted), one finger paints (a 70 ms
  wait so a second finger makes it a pinch), mouse left paints, right drag pans, wheel zooms, keys 1–9 / + - 0; small screens start
  zoomed to ~15 px squares until the player zooms (`touched`). Wide frames: picture | colour list (+ zoom keys); narrow: picture, the picked
  colour's line, colour tiles, measured (`tray`, `line`) so the picture takes the rest. Progress per picture and size
  `gl-cbn-<d>-<pic>` (`{b: packed bits, s: secs}`), last picture `gl-cbn-last-<d>`, daily `gl-cbn-daily-<day>` (+ `-done`). The clock only
  runs with input in the last 30 s. Boards TIME (`TIME_GAMES`; easy/medium/hard/daily); Teach me makes the run practice. A finished
  picture opened again starts over (today's picture stays finished).
- Online 2–4 "Paint together" (live plugin `tables/src/plugins/colorbynumber.ts`, hz 0, option `diff`): strokes `{p, k}` (≤ 240 squares, each
  checked against colour k), cursors `{c: [x, y]}` (≤ 6/s), both relayed through `snap` without saving; the table saves 3 s after painting,
  at once when the picture is done (view `own` = who painted each square); `{go: 1}` = next picture. The page queues squares PER COLOUR
  (switching colour mid-batch used to send squares under the wrong colour and the table refused them) and resends any square the
  view still shows open. Hops in an empty seat paints a patch every 2–4 s. No online board (`NO_ONLINE_BOARD`).
- Maths page (variant `colorbynumber-math`, 23 Nov 2026; US math color by number 1.3K KD 0, FR coloriage magique cp 10K KD 0): `<ColorByNumber math>`
  shows a sum on every square whose answer is its number (`sumLabel` in engine.ts, seeded by picture + size + kind, at most 4 characters;
  kinds plus / minus / times on the start card, `gl-cbn-sums`, words in `mathStrings.ts`); sums show from 24 px a square and small screens
  start zoomed to 32 px; gallery pictures painted there are practice (off the time boards), the Daily still counts. Variant + guide + quick
  start written by `/home/claude/tools/cbn/mathvariant.py`. Test `/home/claude/tests/cbn/math.py`.
- pics.json is fetched with retries (`loadFileRetry`, 1 s → 15 s): a failed download used to stay cached, so Play filled for ever
  and no picture showed (4 Dec 2026, a Polish tablet report). Any game loading its data with `fileP ??= import(...)` needs the same.
- Guide how-to-play-color-by-number (all 12 languages). Cover `/home/claude/tools/cbn/cover/make.py`. Tests `/home/claude/tools/cbn/plugsim.ts`,
  `/home/claude/tests/cbn/play.py` (desktop drags + phone taps a whole Easy picture to the end card, then the Daily; out/ on 8791),
  `sizes.py` (Hard/Normal on phone and 1920, full screen), `net.py` (two browsers on wrangler dev 8788 + pages dev 8790 to both end cards
  and Next picture; pages dev needs `--inspector-port 9231` while the tables Worker runs).

## Color Lines (kulki, 23 Nov 2026)
`src/games/colorlines/` (id `colorlines`; pl Kulki /pl/gry/kulki/ on PL gra w kulki 29K KD 9, the only market whose term passes 900; Bubble Shooter had the same pl slug until 23 Nov 2026 and moved to
/pl/gry/bubble-shooter/ on PL bubble shooter 19K KD 6 (`validateVariants` now fails the build when two games share a slug); plain
names and slugs elsewhere, en /games/color-lines/; gameSeo titles en + pl). "Midnight Velvet" look from the approved canvas
https://claude.ai/artifact/RYNvayhf1U51nFv9aWYQia (LinesDesktop / LinesPhone): navy velvet, brass-framed board, glass balls, Fraunces
numbers (`/fonts/letterpress.css`); own Cozy frame, upright only (`UPRIGHT`), genre `pieces`.
- `engine.ts` (pure, shared with the table): 9 × 9, colours 5/6/7 for Easy/Normal/Hard (`COLOURS`), 5 balls to start, 3 `next`; `move`
  (4-way path through empty cells, `pathTo`), five or more in a row/column/diagonal clear (`linesAt`, points 10/12/16/22/30 by `pointsFor`),
  a move that clears nothing drops the three next balls on random empty cells from the state's own generator (mulberry32 in `r`): the board
  is never read to place them (fair-play rule). `bestMove` (Teach me: clears first, else the longest open run, minus what the ball leaves
  behind), stars per difficulty `STARS` (Hops' greedy play scores ~520/230/180 over a whole game: `/home/claude/tools/lines/sim.ts`).
  Moves encode as 4 base-36 chars; `replay(seed, d, moves)`.
- Page: cells are real buttons (arrows move focus), the ball rolls along its path (`STEP_MS` 38) with gold dots, pops on a clear, new
  balls grow in. Wide frames: score/next | board | moves/cleared (or the live challenge panel); narrow: a you/next/them row over the board.
  Boards `colorlines-easy/medium/hard/daily` (scores), Teach me = practice (no best). Daily = Normal board from `colorlines-<day>`, one try
  (ONE_SHOT, bit appended to DAILY_BITS). Best `gl-colorlines-best-*`, pick `gl-colorlines-pick`.
- Challenge: race plugin `tables/src/plugins/colorlines.ts` (score race, 2 seats, `duration` 900 s): same seed for both, Normal; the
  browser sends every move so far, the table replays the new ones (≥ 250 ms a move), done at 75 moves (`RACE_MOVES`) or a full board.
- Guide how-to-play-color-lines (en). Cover `/home/claude/tools/lines/cover/make.py`. Tests `/home/claude/tools/lines/plugsim.ts`,
  `/home/claude/tests/lines/play.py pc|ph` (Teach me plays to the end card, out/ on 8791), `net.py` (two browsers on wrangler dev 8788 +
  pages dev 8790, a line-building bot, to both end cards), `fill.py` (throttled phone: the Play fill and an early press on CbN, Stop!, Color Lines).

## Isolation (Abluka, 23 Nov 2026)
`src/games/isolation/` (id `isolation`; tr Abluka /tr/oyunlar/abluka-oyunu/ on TR abluka oyunu 14K KD 0 (plain abluka 7.5K is a film/clothing brand; nasıl oynanır 30, so no Turkish guide; US isolation game 70, DE isola spiel 0–10), en Isolation /games/isolation-game/, plain names elsewhere; gameSeo en + tr).
Look A "Iznik Tiles" of the approved canvas https://claude.ai/artifact/TkRZnpsqqBKyMLNwwfx8Zw (white glaze with cobalt corners, thin cedar edge,
turquoise dome = you, cobalt = the other side, gold rims, terracotta octagon plugs for blocked squares, turquoise rings for steps, gold ring on the
last plug). Room frame (`ROOMS.isolation`, cobalt bar, gold line, Fraunces; no music: a thinking game), upright only (`UPRIGHT`), genre strategy.
- `engine.ts` (pure, shared with the table and the worker): 7 × 7, cells 0 open / 1 blocked, `pos` per side (side 0 starts bottom middle), a turn
  = `stepMove` (one king step onto an open square) then `stepBlock` (any open square); the side that can't move when its turn comes loses
  (`endTurn`; both shut in = the mover wins, no draws). Hops `botAction`: Easy loose, Normal one turn ahead (`evaluate` = mobility + reachable
  area), Hard iterative negamax over (move, block) pairs with blocks only within 2 of the other piece (`blockCands`), 700 ms in `bot.worker.ts`;
  `botStep` = one step for the table; `teach` (also mid-turn). Sims `/home/claude/tools/isolation/sim.ts` (Normal beat Easy 17/20, Hard beat
  Normal 10/10), `plugsim.ts`.
- Page: plates beside the board on wide frames (≥ 760), above/below on narrow ones ("N ways out", set dots); match of 1 set / best of 3 / 5 on the
  start card (`gl-isolation-sets`), first mover swaps every set, "Next set" card on the board between sets. Teach me = gold ring + marked block
  (practice). Online 1v1: turn plugin `tables/src/plugins/isolation.ts` (`{to}` then `{b}` from the same seat, `midTurn` in the block step, Hops =
  Normal, `turnS` 40, first mover swaps by round, one set a round); seat 1 sees the board turned so its piece is at the bottom.
- Guide how-to-play-isolation (en), page guides in 12. Cover `/home/claude/tools/isolation/cover/make.py`. Tests `/home/claude/tests/isolation/play.py
  pc|ph en|tr|ja` (out/ on 8791, a bot to the end card, Next set), `teach.py`, `net.py` (wrangler dev 8788 + pages dev 8790, both end cards).
- "Stone & sunflower" look (1 Dec 2026, Shoaib approved the canvas https://claude.ai/artifact/3sGsWEBCQMPujnddU1bc91 after the cobalt
  "Tile frieze" was too hard on the eyes; colour set C2 of four): pale stone floor, a stone tray of raised white tiles, a blocked tile
  is a dark pit (their last block gets a sunflower ring), step dots are dark, Hops' hint is a dashed teal ring. YOUR piece is the
  sunflower dome and the other side's teal, whatever the seat (`Board` prop `you`, `data-you`; Letter side 0 = you). Computers:
  Move · Block steps on top, their card left of the board, yours right (vertical cards via `@container iso (min-width: 700px)`),
  Resign bottom right; phones: their card, board, yours, steps, buttons. Room `flat` + `floatBar`, round white buttons and a paper chat
  (room.module.css), room theme `light`. Everything else (start screen, Play = your piece bobbing with a glint, Match 1/3/5, friend
  code, Same device, end on the board with a plaque, plugin `act {resign: true}`) as the Tile frieze had it. Words `ui.ts`, sounds
  `sounds.ts` (`isoSfx`). Tests `/home/claude/t/iso/play.py pc|ph|ph_same` (out/ on 8791), `fs.py`, `net.py` (wrangler dev 8788 +
  pages dev 8790). Page guides still describe Easy/Normal/Hard vs Hops (stale since the Tile frieze).

## Tower Defense (23 Nov 2026)
`src/games/towerdefense/` (id `towerdefense`, /games/tower-defense/ in every language; ja タワーディフェンス, ko 타워 디펜스; Ahrefs in games.ts and the
project doc gamelake-tower-defense: JP 12K KD 0, US 12K, DE 5.8K KD 0, BR 5.5K, FR 3.6K KD 0 …; genre `defense` (arcade)). Shoaib turned down two
rounds of flat mockups ("too many copies … probably all created by claude") and approved the real 3D render on the canvas
https://claude.ai/artifact/8xf9sqYfwNUJ1i92gLGipq ("This is nicer"): a hex island from CC0 KayKit models, navy bar + gold line, cream cards,
Alegreya SC (self-hosted `/fonts/towerdefense.css`). Own Cozy frame; the island fills the body edge to edge and the start card sits on it.
- Art: `public/towerdefense/` (SOURCE.txt: KayKit Medieval Hexagon, Skeletons, Adventures; all CC0, Kay Lousberg). `kit.glb` = every tile,
  tree, rock, tower and prop (one 1024² atlas, its grass recoloured), `minion/warrior/rogue/mage/knight.glb` with only the clips played.
  Packed by `/home/claude/tools/td/pack.mjs` (gltf-transform + meshopt; units are NOT quantized: quantize folds each part's scale into
  the inverse bind matrices and the game merges the parts). Edge sets of the road/river/coast tiles were measured off their textures by
  `/home/claude/tools/td/edges.mjs` (`ROAD`, `RIVER`, `COAST` in game.ts). Icons `icons/*.webp` (`view/iconshot.py`), map pictures
  `maps/<id>.webp` (`view/shot.py map=<i>&bare=1`), cover from `/home/claude/tools/td/cover.py` (a real frame of the scene).
- `engine.ts` (pure, 30 Hz, shared with the table): odd-r hexes (`step`, `centre`: neighbours 1 apart; the scene ×2), lanes from each
  gate's move digits (`buildMap`, merging lanes follow the first), towers `TOWERS` (archer/catapult/mage/knights × 3 levels, sell 70%),
  enemies `ENEMIES` (armor = share of physical damage shrugged off; magic ignores it and hits necromancers ×2; necromancers raise a fallen
  skeleton every 6 s; the boss costs 5 lives and can't be held), waves `wavesFor(def)` fixed per map (fair-play rule), lives 20/20/10,
  stars by lives lost (≤10% = 3). `maps.ts` is GENERATED by `/home/claude/tools/td/genmaps.py` (12 maps of 15 × 11; it checks lanes, river
  crossings: a road may cross a river only where both run straight on different axes = the kit's bridge tiles). `teach.ts`: Hops' advice
  (`advise`: damage per coin of a new tower vs an upgrade; every road gets a tower first) is also the bots' brain.
- Balance: `/home/claude/tools/td/sim.ts <diff> <skill>` (a spot-picking bot) and `advsim.ts <diff>` (a player who follows every Teach
  me: wins all 12 on Normal, most on Hard).
- `game.ts` (three.js, import() on mount behind the start card; Play fills with `useLoadProgress`, a press before it's ready is kept): the
  static island is ONE merged mesh (+ water), towers are kit clones, every unit's parts are merged into one skinned mesh (`prepUnit`, 2
  draw calls), blob shadows, health bars, arrows/stones/bolts and puffs are instanced; quality from `tierFor("gl-td-q")`, the frame watch
  only lowers the resolution. Upright screens see the map turned a quarter. `window.__td` (camera) only with `__GL_TEST__`.
- Page: tap a hex then a tower card (or a card then hexes), tap a tower to upgrade/sell; keys 1–4, Space = wave, P, F, Escape. Progress
  `gl-td-stars` ({map: {e,m,h}}), pick `gl-td-pick`; board `towerdefense-stars` = all stars won alone (`board`), Teach me = practice.
- Online "Defend together" (2, `noHops`): live plugin `tables/src/plugins/towerdefense.ts` + `live.ts`: the table runs the game; snapshots
  carry only the logged actions (step, seat, action, number) and the step reached; browsers replay it (`follow`) and ask for the whole game
  (`{k:"full"}`) when gold/lives/kills differ. ~0.5 KB/s a seat. The inviter's map and difficulty start the table; `{k:"go"}` = another map.
  Test `/home/claude/tools/td/plugsim.ts <lag> <map>` (two lagged copies must end equal to the table).
- Indexed only where the market passes 900 (`indexIn`: all but ko and sv, under the no-thin-translations rule).
- Endless (23 Nov 2026, Shoaib): `newGame(map, diff, true)` sets `State.endless`; waves come from `endlessWave(def, w)` (the map's recipe
  carried on, a Bone King every 10th wave, one more each ten) and skeletons grow `endlessHp(wave)` past wave 12; `groupsOf`/`wavesIn`/`held`
  replace direct `wavesFor`/`def.waves` reads. Bests per map and difficulty `gl-td-endless`; board `towerdefense-endless` (API mode
  `endless`, tab "∞ Endless") = waves held. `/home/claude/tools/td/endsim.ts <diff> [lazy]` (a Teach-me player holds ~32 on Normal).
  Bone Lords (26 Nov 2026, Shoaib: "impossible to kill"; a Teach-me player died at every boss wave, and 21 fully upgraded towers let
  the wave-20 pair through): Endless bosses grow slower than the rest (`hpGrowth`: 0.05 a wave, +3.5% a wave past 12; skeletons keep
  0.075 and `endlessHp`), and knights now fight them everywhere: a boss can't be held, but while a knight fights him he walks at
  `BOSS_HELD_SPEED` 0.5 and hits back for 18 (warriors 14); the knight lets go once he's dragged `BOSS_DRAG` 0.5 away. A Teach-me
  player now holds 21–64 on Normal by map (was 14–44); the run still ends at a boss wave. Old Endless bests were kept (Shoaib).
- Race a friend (same day): table option `mode` "race" (hidden from the invite card; the start card's Race card calls
  `table.invite(2, {mode: "race"})`). The live plugin then runs one endless game per seat (`TdLive.games`, logs and speeds per game),
  sends each browser its own game plus the rival's numbers (`TdSnap.o`: held, lives, killed, fell, wave) and decides by waves held
  (`raceWinner`: decided once one castle fell and the other held more, or both at `RACE_CAP` 40 → lives, then skeletons; `State.cap`
  stops waves at the cap). Every round the inviter sends `go` again (rematch); the end card comes from useOnlineRound with both counts.
  `MODE=race npx tsx /home/claude/tools/td/plugsim.ts <lag> <map>`, browser test `/home/claude/tests/td/race.py`.
- Worlds (23 Nov 2026, Shoaib approved): maps 1–4 Green Meadows, 5–8 Frost Pass, 9–12 Autumn Highlands (`biomeOf(map)` in engine.ts,
  shared with the table). Rules: hill towers reach ×1.2 (`hillReach`; ×1.4 in the Highlands), Frost skeletons walk ×`ICE_SPEED` 1.08 and
  the map starts with ×`FROST_GOLD` 1.2 gold (ice alone at ×1.12 lost two Hard maps in advsim). game.ts `setLook` repaints the sea, light
  and swatches of the kit's colour sheet per map (one CanvasTexture per biome, swapped into the same material: no new shader), snow
  Points on frost, rocky edge scenery in the Highlands. Start card: world + rule (`t.worlds`). Map pictures from `view/shot.py
  "map=<i>&bare=1&top=0" 1280x800` → 320 × 200 webp. Test `/home/claude/tests/td/worlds.py pc|ph`.
- Guide how-to-play-tower-defense (en), page guides in 12 (`/home/claude/tools/td/content/guides.py`).
- Layout redo (26 Nov 2026, Shoaib approved the canvas "Tower Defense — layout redo", https://claude.ai/artifact/PLLd4FzYtyD8jd29iehyqk):
  no CozyStart and no floating cards. Start screen (`startScreen`, also the Menu peek in `.peekLayer` with MenuClose) = the island on one
  side and a cream panel flush with the frame (side by side when the stage is ≥ 700 px and wider than tall, else stacked), 12 maps in a
  6 × 2 grid (locked = lock tiles), Defend + You hold, Endless / Defend together / Race in one row: fits with no scroll at 1366×768 and
  390×844. Playing: lives/gold/wave, Send wave, ×1/×2 and pause in the bar on wide frames (`data-tight` < 1080 px hides the title);
  phones get chips in the bar (no title) and the wave buttons on the island's bottom edge. One dock flush along the bottom: the selected
  tower (range/damage now → next), Upgrade (sized to its words; short of gold it says "Need N more gold", no stripes) and Sell, plus the
  four build cards. The camera keeps the island clear of the panel/dock (`insets` from their measured size). `fitCamera` now clears the
  view offset before measuring: fits in a row used to undo each other, so the island sat under the panels. Test
  `/home/claude/tests/td/layout.py pc|ph` (out/ on 8791).

## Dirt Flip (motorcycle game, 24 Nov 2026)
`src/games/dirtflip/` (id `dirtflip`; slugs on each market's term in games.ts: en motorcycle-game, es juego-de-motos, pt jogo-de-moto, tr
motor-oyunu, fr jeu-de-moto, de motorrad-spiel, others dirt-flip; `indexIn` en/pt/es/tr/fr/de, the markets whose term passes 900; genre
racing). Shoaib approved the mockup canvas https://claude.ai/artifact/N3CEwXmpEKQAgSMRdqMWr4 (rider in coral, not purple; the hood hidden
under the helmet). Own Cozy frame, phones SIDEWAYS only (`TurnSideways` + `lockLandscape`), Russo One (`/fonts/dirtflip.css`, OFL).
- `engine.ts` (pure, 240 Hz, shared with the table): a rigid bike on two spring-damper wheels over line segments, own dsin/dcos (minigolf
  `dmath`). Head or back circle touching the track = crash, back to the last flag after `CRASH_S`. Each landed full turn in the air takes
  `FLIP_BONUS` 1.5 s off. Gas in the air tips the nose up (`GAS_SPIN`), no passive spin damping, so leaning is the skill. A run = the
  input log `[step, keys]` (Gas 1, Brake 2, Back 4, Fwd 8); `replay`, `progressOf`, `starsOf`.
- `track.ts` builds a level from pieces (flat, bumps, hill, kicker, gap, landing, table, crate with a plank, barrel/log sunk 25%, step,
  flag); `levels.ts` = 2 worlds × 10 (Pine Ridge, Golden Hour), GENERATED by `/home/claude/tools/dirtflip/gen/gen.py` (24 Nov 2026,
  Shoaib: longer trails, more flips: 5–10 kickers a level, each with a 17 m run-up, 440–1080 m, bot times 30–78 s), `PAR` from the bot, `dailyIndex` (shuffled walk from `DAILY_FROM`
  2026-11-25). Every level is proven by the beam-search bot (tools: dirtflip/bot.ts, check.ts, gasonly.ts in the saved tools zip);
  3 stars = bot ×1.2, 2 stars = ×1.6; its runs are `ghosts.json` (Teach me = Hops' ghost, the run becomes practice). Re-run the bot
  after any engine or level change and rewrite PAR and ghosts.
- `game.ts` (three.js, `import()` on mount behind the start card): the trail is an earth slab whose layered face stands on ZB (camera
  side, +z); the field, trees, hills and clouds are built on +z and drawn MIRRORED behind the trail (`back` group, scale.z −1; until
  this fix they stood between the camera and the bike). Finish arch behind the trail. Art: `public/dirtflip/rider.glb` (our procedural
  bike + a rigged rider, clips ride/back/fwd/crash/cheer) and `kit.glb` (Quaternius Stylized Nature + KayKit, CC0; SOURCE.txt), made in
  Blender on Shoaib's PC (`Documents\GameLake\moto\moto_scene.blend`). Quality from `tierFor("gl-dirtflip-q")`, the frame watch only
  lowers the resolution.
- Page: Levels (board `dirtflip-stars` = stars over all levels), Daily trail (one go, ONE_SHOT, bit appended to DAILY_BITS; board daily
  = time, API `DAILY_TIME_GAMES`), Challenge = race plugin `tables/src/plugins/dirtflip.ts` (one Pine Ridge level from the seed; the
  browser sends its whole input log every 250 ms, the table replays it, refuses steps ahead of the clock + 0.6 s; first to finish wins).
- Teach me is a LESSON, not a race (24 Nov 2026, Shoaib: the ghost rode off to the end, nothing to learn): `setLesson` replays
  `ghosts.json` once into poses; the ghost starts 1.5 m behind you, rides only the next obstacle (a kicker and its landing count as one,
  at most 26 m), fades out and comes back to where you are. Glowing see-through lime with a depth-only copy drawn first (front surface
  only) and a rim glow. Marked `playtest` and switched off in Admin › Health (games_off) until Shoaib turns it back on.
- Cartoon look (24 Nov 2026, Shoaib approved the round-4 mockup "Dirt Flip new look", https://claude.ai/artifact/K7RP1RbNsvBmPKK5xXApWU):
  every material is MeshToonMaterial (three light steps, `steps`) with ink outlines (`outline`: an inverted hull, BackSide, pushed out
  along the normals in the vertex shader; skinned meshes get a SkinnedMesh copy on the same skeleton). New bike (CGTrader "Dirtbike Low
  Poly", royalty free) and Shoaib's Tripo/Mixamo rider, built in Blender on his PC (`moto\v2\asset_build.blend` = the IK rig that
  bakes ride/back/fwd/cheer + crash from Falling To Roll; `export_build.blend` = the fitted export: wheelbase 1.32, both wheels r 0.37,
  axles at (±0.66, 0.45), mud in vertex colours). Hands, fingers and the tucked elbows of the forward lean (Shoaib: elbows by the
  waist, never forward) are BAKED in the clips, so the old arm IK (GRIP/KNUCKLE/CURL) is gone. Scenery: painted Poly Haven textures
  (mud top and face, grass, plywood) and a painted equirect sky per world (`LOOKS[].sky`, background turned π), procedural instanced
  firs (`firGeo`), steel-scaffold ramps (instanced tubes) with plywood decks, Poly Haven tyre/crate/barrel props (kit.glb), feather
  flags. Meadow behind the trail at -z, a verge in front kept below the trail (`lowNear`) so pits still read. Camera: a follow view
  `YAW` 0.33 rad behind side-on, dist × 0.11 up. ~37 draw calls. Viewer for fast looks without a site build:
  `/home/claude/tools/dfview/` (esbuild entry.ts into out/_dfview, NEVER commit it; shot.py <lv> <q> <prefix>).
- Fixes of 24 Nov 2026 (Shoaib's playtest): a wheel on a pit's floor (seg k 5) ends the try (pits used to trap the
  bike for good); a step up is a 0.55 m bank, not a wall; every landing has a 0.9 m level deck on top; leaning forward
  with the front tyre down does nothing (it stood the bike on its nose). Wheelies: lean back + gas lifts the nose
  (`WHEELIE_H`, the rider feathers it towards `WHEELIE_A` ~70°, damped), gas alone never does; hard braking dips the
  nose (`STOPPIE_H`). `/home/claude/tools/dirtflip/flagstart.mts` rides from a standstill at every flag and must say
  0 stuck; `wh2.mts` prints wheelie angles. The meadow, verge, firs and props all stand on one ground (`groundAt` in
  game.ts: see the terrain fixes below) with an earth bank where a pit dips below it. The restart button pulses after 3 s without progress.
- Menus (24 Nov 2026, Shoaib picked A "Race plate" of the canvas https://claude.ai/artifact/Y7GcKibVP1bLU1xt8SNmK3): no Cozy
  card. `Menu.tsx` + `menu.module.css` (container units): `PlateMenu` = a yellow number plate (#level, name, world · level · best,
  total stars) over the live trail, where Hops rides the picked level from `ghosts.json` (`show(level, demo)` in game.ts: replays the
  inputs silently, nothing reaches the HUD, starts over after the finish), the world's ten levels as flags on a little dirt trail,
  RIDE (`data-gl-play`, fills while loading) and Daily / Challenge minis; upright frames stack it. `PausePlate` = Menu during a ride:
  the plate over the frozen ride with Resume (Escape too), Last flag, Start over, Trail map. Phone pads as the approved look mockup:
  white round ‹ › lean, BRAKE white, GAS coral, a held pad sinks with a yellow ring (`data-on`).
- End card (24 Nov 2026, Shoaib): the race plate again (`.plateEnd` in dirtflip.module.css sets the Cozy colours: yellow plate, coral
  Next). `cozyEnd({ split: true })` (new, any wide game can use it) splits the card in two on every landscape screen up to 900 px
  tall and tightens it under 430 / 340 px (the shell's reward box and reminder lose their picture), so it fits without scrolling
  from 568 × 320 up; check with `/home/claude/tests/dirtflip/endfit.py`.
- Terrain fixes (25 Nov 2026, Shoaib: "terrain bugs in all maps"):
  - Same physics on every engine: track.ts uses only exact maths (dsin/dcos from minigolf/lake/dmath, polynomials, a
    written-out acos). Math.cos/sin/acos and ** differ in the last digit between JS engines, and that alone sent 15 of
    the 20 ghosts (made in Node) into crashes in Chrome: Hops' menu ride and Teach me crashed over and over, and a
    Challenge could replay differently on the table. Never use Math.sin/cos/tan/acos/atan2/exp/log/pow or ** in
    track.ts or engine.ts. Kicker profile is now t²(1.3 − 0.3t) (lip slope 1.7 h/len, as t^1.7 had), landing
    u²(1.75 − 0.75u); bumps are 0.5 − 0.5 cos(2πt) (the old sin^1.2 met in sharp notches: a saw blade).
  - ghosts.json regenerated by a new beam-search bot (project doc `claude/dirtflip-bot.ts`: `WA=0.5 W=18 npx tsx bot.ts
    <level> 400`, ~30 s a level, 7–20 flips a run) and checked: every ghost finishes crash-free in Node AND headless
    Chrome. PAR kept as it was (the new bot flips far more than a player would; star times are Shoaib's approved
    difficulty). Re-run the bot after ANY change to engine.ts, track.ts or levels.ts, and check flag starts (0 stuck).
  - game.ts draws the dirt as `wheelDirt(lv)`: every hollow narrower than a wheel rounded to WHEEL_R (what a tyre can
    touch), pits left alone. The ground (meadow, verge, firs, props) is `base`: the lowest the trail gets within
    ±10 m (pits bridged), averaged over ±10 m, so it is never above the trail and the trail stands on it as a dirt
    embankment; bumps, tables, kickers and short hills never show in the grass (Shoaib, second look: "still some
    elevations you can see"; the old 14 m closing built dirt pyramids / saw teeth behind valleys and bumps). The verge
    in front sits 0.45 m under `base` and dips into pits with sloped sides only near the trail (`verge`). The trail's
    top shares points between pieces (smooth shading on curves; new points only at real corners). `dirtAt` is a
    binary search now.
- SEO (Ahrefs 24 Nov 2026): no guide terms anywhere (questions ≤ 80 in BR/ES/TR/FR/DE/US), so the how-to-play stays English only.
  Wheelies are in the titles/descriptions instead: US dirt bike games 12K KD 61, wheelie games 5.5K, BR jogo de moto de grau 5.3K.
- Tests: `/home/claude/tests/dirtflip/play.py pc|ph` (level 1 on gas to the end card, out/ on 8791), `daily.py` (Daily one go +
  full-screen corners), `net.py` (two browsers on wrangler dev 8788 + pages dev 8790 to both end cards), `slow.py` (throttled phone:
  start card 1.5 s, ride 5.5 s), `cover.py` (frames for the cover); `/home/claude/tools/dirtflip/plugsim.ts`. Page guides in 12
  languages (`tools/dirtflip/guides.py`), guide how-to-play-dirt-flip (en).

## Arrow Words (mots fléchés / Schwedenrätsel / çengel bulmaca, 25 Nov 2026)
`src/games/arrowwords/` (id `arrowwords`; slugs on each market's term in games.ts: en arrow-words, fr mots-fleches (68K, force 1 24K), tr cengel-bulmaca
(83K, çöz 22K), de schwedenraetsel (online 2.5K), nl zweedse-puzzel (7.5K), es autodefinidos (6.2K), pt palavras-cruzadas-diretas (1.2K);
`indexIn` those + en; gameSeo titles for them). "Riviera Summer" look of the approved mockup (navy/sea blues, paper squares, sun yellow word,
coral, Rammetto One titles + Kalam letters self-hosted in `/fonts/arrowwords.css`); own Cozy frame, upright only, genre grids.
- `engine.ts` (pure, shared with the table): `build(pool, d, seed)` lays words from a clue pool on a 9/11/13 grid (`SIZES`); row 0 and
  column 0 are edge; each word's clue sits in the square before it (`Cell` k "c" with up to one across + one down clue), letters agree
  at crossings, no letters touch sideways; leftovers are dark `b`. A `byLetter` index keeps Hard ~130 ms. `isSolved`, `correctCount`,
  `starsFor(hints)`, `DAILY_DIFF`/`RACE_DIFF` easy.
- Clues: `bank/<l>.ts` (`WORD|clue` lines, short words to keep grids dense; fr tr de nl es pt en written for GameLake) + the Crossword's
  banks for all 12 (`pool.ts` loads both per language with `import()`). Answers drop accents where those languages do (fr es pt it) and
  keep their own letters elsewhere (Ñ Ç Ä Ş Å …); ja katakana (KanaPad), ko Hangul syllables typed as jamo.
- Page: tap a clue or square, type, Space/second tap flips direction, Tab next word; a full grid is checked (wrong letters red);
  Check the grid / Hops' letter (= practice). Saves `gl-arrowwords-<mode>-<locale>`, daily `gl-arrowwords-daily-<day>-<locale>` (+`-done`,
  ONE_SHOT, bit appended to DAILY_BITS). Boards TIME (`TIME_GAMES`, `board: secs`). Challenge = race plugin `tables/src/plugins/arrowwords.ts`
  ("first", byLocale): both get the grid from the table's seed; the browser sends its letters, the table counts the right ones and calls it
  done only when all are right (≥ 250 ms a word since the start).
- No music; its own quiet pencil-on-paper sounds (`audio.ts`, `awSfx`). Phones: the grid sits centred above, the clue bar rests on the
  keyboard, and in full screen the keyboard runs edge to edge and under the home bar.
- Guide how-to-play-arrow-words (en), page guides in 12 (`/home/claude/tools/aw/content.py`). Cover `/home/claude/tools/aw/cover/make.py`
  (a real Easy grid). Density/timing checks `/home/claude/tools/aw/t2.mts`, `t3.mts`.

## Word Tiles (the board word game, 25 Nov 2026)
`src/games/wordtiles/` (id `wordtiles`; en Word Tiles /games/word-tiles/, slugs on each market's generic term in games.ts: es juego-de-palabras,
pt jogo-de-palavras, fr jeu-de-lettres, de wortspiel, it gioco-di-parole, pl gra-w-slowa, sv ordspel; the brand names (and Literaki) are never
our name or slug; `indexIn` en/es/pt/fr/de/it/pl/sv; Ahrefs in games.ts). "Riso Print" look from the approved mockup (canvas slug
947e33e1…, WordTiles.dc.html): cream paper with a blue dot grain, riso blue #0078bf bar with a pink rule, yellow tiles with a pink offset
shadow, the last move pink; Unbounded + DM Mono self-hosted (`/fonts/wordtiles.css`). Own Cozy frame, upright only (`UPRIGHT`), genre wordplay.
- Dictionaries `dict/<l>.json` (`{words: most common first, common}`; en es pt tr fr de pl it nl sv; ja/ko pages play the English board)
  and `tiles.json` (100 letters + 2 blanks per language, counts and points from letter frequency) are GENERATED by
  `python3 -I scripts/wordtiles-words.py <src>` (src = FrequencyWords top 50k `fw/<l>.txt`, LDNOOBW `bad/<l>`, npm dictionary-<l> Hunspell;
  reuses wordladder-words.py's normalize/EXTRA_BAD/NAMES; pig words per language; a vowel needed, short abbreviations and Roman numerals out).
- `engine.ts` (pure, shared with the table and the worker): 15 × 15, own premium layout `PREM` (1 DL, 2 TL, 3 DW, 4 TW, 5 star), `check`
  (one line, no gaps, touches, centre first, every cross word in the dictionary; error codes), `apply` (play / swap needs ≥ 7 in the bag, the
  swapped tiles go back at places fixed by the play count: never by reading racks / pass), end = bag empty and a rack played out (gains the
  others' leftovers) or six scoreless turns. Bag = a seeded shuffle (fair-play rule). `movegen.ts`: trie + anchors/cross-checks (`allMoves`),
  `hopsMove` (Easy common words ≤ 6 tiles from the lower middle of the list, Normal one of the top 6, Hard score + rack leave), `bestPlay`
  (Teach me). Sims `/home/claude/wtools/sim.ts <langs> <lvA,lvB> <games>`, `plugsim.ts` (every language × 2–4 seats, no rack leaks).
- Page: the dictionary loads with import() (Play fills, a press before it's in is kept), the worker (`bot.worker.ts`) gets the same word
  list once and answers Hops' moves and Teach me. Drag a tile or tap tile then square; tap a placed tile to take it back; a blank asks its
  letter; Play shows the move's points; Swap mode (no tile chosen = Pass). Wide frames: board | scores, last move, move list, bag, rack.
  2 players pass one phone behind a "Pass the phone" card. Boards = vs game wins (`vsGames`); Teach me lights the best word and makes the
  game practice. Test hooks: `data-wt` on the buttons, `data-wt-turn` on the field.
- Online 2–4: turn plugin `tables/src/plugins/wordtiles.ts` (static imports of the ten dictionaries, ~1.7 MB gzip; the view hides other racks
  and the bag; `onTimeout` = pass; Hops = Normal; `turnS` 90, `byLocale`).
- Page guides in 12, gameSeo for the indexed markets, guide how-to-play-word-tiles (en). Cover `/home/claude/wtools/cover/make.py` (a real
  board from the engine, `state.ts`). Tests `/home/claude/tests/wordtiles/play.py pc|ph [port] [locale]` (Teach me's words to the end card),
  `net.py [pages port]` (two browsers on wrangler dev 8798 + pages dev 8799).
- No music; its own quiet wooden-tile sounds (`audio.ts`, `wtSfx`). The bar runs edge to edge (it sat as an inset box in full screen) and
  full screen is painted in the game's paper (`--cz-full-bg`).

- "Print room" redesign (30 Nov 2026, Shoaib approved the canvas https://claude.ai/artifact/8WevH4suUCPav13zHGyiRp; built as drawn): the
  room frame (`ROOMS.wordtiles`, `flat` + `floatBar`, buttons are white squares with a blue rule and a pink offset; no music). Riso
  paper; computers: score tickets left (big blue score, the last word under it, a yellow highlighter across whose turn it is) and
  the bag, the board and a wooden composing stick in the middle with Undo / Swap / Shuffle / Play +n, the proof of this move (live:
  the word, +points, across/down, other words made, or what's wrong) and a till-roll MOVES receipt right, Resign. Phones: tickets on
  top, board edge to edge, a proof line, the stick, the buttons. The grid lives in `.layout` (a container query never styles its
  container). Own start screen `WtStart.tsx`: the name set in tiles, Players 2/3/4 (`gl-wordtiles-players`), PLAY spelled in pink
  tiles (they bob in turn with a sheen; fills while the word list loads), friend code ticket, Same device, a board from a game in
  progress. NO difficulty: Play = `quickMatch(false, players)`, no table server = Hops at Easy in the other seats (practice,
  `wordtiles-easy`); Same device 2–4 with Hops' hint (a card under the board). The end shows on the board (pink YOU WIN print with the
  scores, places on the tickets with each one's best word, the YOUR GAME receipt, Rematch / New players / Menu). Engine `out[]` +
  `resign()`, `winners` skips resigned seats; plugin takes `act {resign: true}`. Contrast: white text only on `--pink-d` #d1157f; 3W
  squares carry ink text. Boards: Online only (`BOARD_TABS.wordtiles = []`). Words `ui.ts` (12 locales).

## Endless Lingle (contributed game, 25 Nov 2026)
`src/games/lingle/` (id `lingle`, /games/endless-lingle/ in every language; ja エンドレス・リングル, ko 엔드리스 링글). Rebuilt for GameLake from Bastiaan
Burghardt's endlesslingle.com with his design, structure and mechanics; credited with `credit` in games.ts (one "Made by" line under the
title, like Poki: Shoaib, 25 Nov 2026: one small mention, not links everywhere; the About page has no credits since 27 Nov 2026). `indexIn: ["en"]`:
the searches for this kind of game use a brand name (Ahrefs in gameTitles.ts `gameSeo.lingle`), and Word Guess's nl title already
serves the Dutch searchers.
- `engine.ts` (pure, shared with the table): Word Guess rows one word after another; a word solved early carries its unused guesses
  to the next (`MAX_BONUS` 3, dashed rows, counter "base +bonus"); the first miss ends the run; score = words solved in a row,
  points 100 + 20 × unused guesses a word. Words from Word Guess's lists (`poolOf` = the common 60%, `answerAt` reshuffles every
  pass from the run's seed), its typing (KanaPad, Hangul jamo) and Teach me (`suggest` + the wg lesson; makes the run practice).
- Modes: Endless (`lingle-medium`), Bonus off (`lingle-hard`), Daily run (seed `dailySeed(locale, day)`, one try, ONE_SHOT, bit
  appended to DAILY_BITS), Challenge = score race `tables/src/plugins/lingle.ts` (15 min, `byLocale`; the answers stay on the table,
  the browser sends each guess, the view shows marks and the answer only once that seat is out). Saves `gl-lingle-run-<l>-<mode>`.
- Look: the original's dark board (#121212, green #2f7d3b, gold #d6a73a with a dot), Geist (`/fonts/lingle.css`), own Cozy frame,
  upright only, quiet sounds `audio.ts` (`lgSfx`), no music. Bar stats: a value with its own markup uses `<i>`, never `<span>` (the
  Cozy bar hides every span in a stat on phones: its label).
- Guides: page guides in 12, how-to-play-endless-lingle (en). Cover `/home/claude/tools/lingle/cover/`. Tests
  `/home/claude/tests/lingle/play.py pc|ph` (answers from `ans.ts`, a bonus, a miss, the end card; out/ on 8791), `daily.py`, `net.py`
  (wrangler dev 8788 + pages dev 8790: invite, join by code, both end cards).
## Goose Road (Game of the Goose, 25 Nov 2026)
`src/games/goose/` (id `goose`; en Goose Road /games/game-of-the-goose/, fr jeu-de-l-oie, es juego-de-la-oca, it gioco-dell-oca, ja sugoroku
(ガチョウすごろく), nl ganzenbord …; `indexIn` en/es/fr/it/ja: JP すごろく 13K KD 3, FR jeu de l'oie 3.9K KD 0, ES juego de la oca 2.5K KD 14,
IT gioco dell'oca 2.1K KD 0; genre `race`). Shoaib approved the 3D board on the canvas "Goose game: 3D board"
(https://claude.ai/artifact/JqocG5HZwXAvJr278D2ja1) and the playtest; his rule for this game: NO in-game header bar or frame, its own
HUD like Rooftop Scramble / Ragdoll Ruckus (floating Menu + Hops' face top left, players' chips top middle, whole-board view / AudioMenu
(no music) / full screen top right, the message and Roll the dice at the bottom), its own start card over the board (vs Hops 1–3 rivals,
Same device 2–4, Online; Menu during a game reopens it with a ✕).
- `engine.ts` (pure, shared with the table): classic 63 squares, geese every 4–5 fly on by the roll, bridge 6→12, inn 19 one turn, well 31
  until someone else falls in or 3 turns, maze 42→30, tower 52 two turns, storm 58 (death) → 46, bump = the pawn there goes to where the
  roller started, lucky first rolls 6+3→26, 5+4→53. Reaching or PASSING 63 wins (Shoaib, 25 Nov 2026: with the classic exact-63 bounce and
  death → start he played 20 minutes without winning; a goose flight past 63 also used to bounce onto 59 and loop). Median ~6 rolls each. `roll(g, dice)` returns the steps to animate and plays out skipped turns. Dice only from the
  caller's random numbers (fair play). Sims `/home/claude/tools/goose/sim.ts`, `loop.ts` (every goose × roll: steps stay short).
- `scene.ts` (three.js, import() behind the start card): the spiral board, Quaternius CC0 kits + Plewr's goose (`public/goose/`,
  SOURCE.txt; packed with gltf-transform, nature simplified, meshopt keeps node scales: never reset a clone's transform), static scenery
  merged per material after dequantizing (~55 draw calls), one canvas atlas for the 63 tile faces (labels per locale), animations on real
  time (`speed`), the frame watch only lowers the resolution. Dice land on the road squares ahead (on the grass they sank into the hill).
- Online 2–4: turn plugin `tables/src/plugins/goose.ts` (the table rolls; `{roll: true}`; view `{g, n, ev: {seat, steps, n}}`; a time-out
  rolls for the seat; Hops = rolls). Pages animate each `ev` in order and snap to the table's state after; the end card waits for the last
  roll's animation. No leaderboard (pure luck): XP as practice. Sounds `audio.ts` (`gooseSfx`), no music. Cover = a frame of the real
  scene. Tests `/home/claude/tests/goose/play.py ph|pc` (vs Hops to the end card, out/ on 8791), `net.py` (two browsers, wrangler dev
  8788 + pages dev 8790). Guide how-to-play-the-game-of-the-goose (en), page guides in 12.
  Upright only on phones (`UPRIGHT`); the start card scrolls in short frames; low-end (tier 0) drops grass, 40% of the trees and
  65% of the small plants (same layout, `keep`), touch screens 30% of the small plants. The online card's "Hops fills empty seats"
  switch takes the Cozy look's ink (`data-ol="hops"` in cozy.module.css: it was light text on cream in every Cozy game).

## The Hardest Game (playtest, 26 Nov 2026)
`src/games/hardest/` (id `hardest`, /games/hardest-game/ in every language, `playtest: true`, `indexIn: ["en"]` until the per-market
Ahrefs check; Shoaib: build first, SEO after). Names avoid the "World's Hardest Game" brand (ja いちばんむずかしいゲーム, ko 가장 어려운 게임).
Shoaib's direction: the level IS the game screen (never a view of it from a distance or an angle), with real rendered graphics. The
look comes from a Blender scene on his PC (`Documents\GameLake\hardest\scene.py`: a metal arena over a cloud sea, Poly Haven CC0);
the game's sprites were baked there (`sprites.py` → `public/hardest/*.webp`, SOURCE.txt; the orb is drawn procedurally). Cover = a
crop of the angled render.
- `engine.ts` (pure, 60 Hz, exact maths, ready for a race plugin): tiles `#` wall, `.` floor, `S` start, `C` checkpoint, `F` finish;
  orbs on fixed time-only patterns (`line`, `loop`, `orbit`, whole-step cycles; fair play), player square `HALF` 0.27 at `SPEED` 3 t/s,
  8 ways (diagonals not faster), a fail sends you to the last pad reached and drops the coins carried since (kept = taken to a pad),
  ghost cubes (`marks`) where you failed; `step(s, bits, pad)`; `replay`; `starsOf` 3/2/1 by fails (0 / ≤3 / more).
- `levels.ts`: 40 levels, 10 a world (`PER_WORLD`; names in strings `worlds`): 1 Patrol (lanes), 2 Clockwork (arms, wheels,
  spirals, rings), 3 Labyrinth (walls via `carve`, corridors, guards), 4 Storm (faster, mixed). Helpers `col`, `row`, `go`, `arm`,
  `ring`, `loop`, `wheel`, `spiral`, `carve`. Keep orb cycles to round numbers (0.5 s steps): the level's period is their LCM and the
  checkers slow down with it. Checks (outside the repo; re-run after any engine or level change):
  `tools/hardest/lint.ts` (no orb ever touches a start/checkpoint/finish tile, coins on floor: must say "lint ok"),
  `tools/hardest/human.ts [id]` ("regular player": plans with inputs held 200 ms and only accepts paths that stay clear even when the
  whole level runs ±T steps early or late; prints each level's timing window; 26 Nov 2026 all 40 cleared at ±133 ms, the most it
  tries). `GHOST=<file> T=4,3,2` writes the runs as JSON lines: merged into `ghosts.json` (Teach me = Hops' ghost, practice).
  `check.ts` (older, frame-exact BFS) is no longer the gate.
- `draw.ts`: one canvas fills the frame, walls run to every edge, cyan lips where floor meets wall, rails faint; upright screens turn
  the level (start at the bottom, `toLevelBits` maps keys/drags). `Hardest.tsx`: Cozy frame, level picker on the start card, drag
  anywhere on touch (a ring shows the pull), arrows/WASD, R restarts; save `gl-hardest` {open, best per level, fails}; board
  `hardest-stars` = stars over all levels (boardModes `stars`). Own sounds `audio.ts`, no music. Test hook (`__GL_TEST__`):
  `__hg.auto()` plays the solver's run. Test `/home/claude/tests/hardest/play.py pc|ph` (out/ on 8791).
  The start card has world tabs (1–4, a world opens with its first level) over that world's 10 levels.
- SEO (Ahrefs 26 Nov 2026, terms in gameTitles.ts `gameSeo.hardest`): indexed en/tr/es/pt/ja with slugs on each market's term (tr
  dunyanin-en-zor-oyunu, es juego-mas-dificil-del-mundo, pt jogo-mais-dificil-do-mundo, ja sekaiichi-muzukashii-game; old slugs 301);
  "worlds hardest game" 26K is a brand, never in a title (named once in the guide FAQs). Guide how-to-play-hardest-game (diagram kind
  `hardest`, `HardestDiagram.tsx`, drawn from levels.ts); page guides in 12 (`/home/claude/tools/hardest/guides.py`). Question searches
  are about hardest VIDEO games (listicles): no other articles.
- No online Challenge and no Daily (Shoaib, 26 Nov 2026: an exception to the online rule; a race with no rival on screen adds nothing, and fixed levels make a Daily a repeat). Don't add them.

## Scribble Scuffle (draw-and-fight, playtest, 28 Nov 2026)
`public/scribble-scuffle/` (id `scribble`, /games/scribble-scuffle/, `playtest: true`, `indexIn: ["en"]`, category arcade, genre fighting
with Stickman Ragdoll). A static canvas game (plain JS modules, no build step) shown in a same-origin iframe by `src/games/scribble/Scribble.tsx`
inside GameShell (`edge noCoach noAudio noMusic hopInside hideModes stats={null}`; the game draws its own pencil-on-paper HUD). The page and the
game talk by postMessage: `{scribble:"full"}` → the frame's full screen (`useCozy().toggleFull`), `{scribble:"round", won}` → `recordGame`
as practice (no board yet); the page sends `{scribbleFull: bool}` back. A hidden `data-player-tools` span keeps PlayerFrame's exit button out of
a band in full screen. `/scribble-scuffle/*` is noindex + no-cache (public/_headers). Source of truth while it's a playtest: the files in that
folder (the framed copy: FRAMED full screen, the round message and "online play is coming soon" lines are only here).
- You draw a fighter in 20 s; `analyze.js` splits the strokes into pieces and gives each a role from a tree off the torso (head, arm, leg,
  wing, weapon, spine, part; hair and hats on top are `part`); `physics.js` is puppet physics (Verlet particles per piece, each pinned to its
  anchor in the parent's frame, posed toward `P.pose`, then fitted back to the drawn shape by a best-fit rotation), so drawings keep their
  shape and swing whole. Player drawings get no eyes; rivals are shape-named doodles (`doodles.js`).
- Size carries into the fight: z = biggest side / (0.6 × the drawing area), 0.45–1.7, scales hp, mass, speed and the fighter's size.
- Dropping your own scribbles mid-fight hurts you too (on purpose, Shoaib). Replay and slow motion were removed.
- Stampbook (`book.js`, localStorage `scribble-scuffle-book-v1`): only the player's own drawings, up to 30, each with its wins and losses and
  its size; a stamp can be fought with again. It follows the account: cloudSave game `scribble` (SAVE_GAMES, its own cap
  `SAVE_MAX_FOR` 48,000 characters; book.js `packBook` packs a point into 4 characters and keeps the newest stamps that fit,
  `mergeBook` joins the account's copy with the browser's: every stamp from both, wins and losses never go down). The frame sends
  `{scribble:"book", data}` on every save, the page sends `{scribbleBook}` on load and after a new sign-in. A guest who opens the
  stampbook gets the sign-up sheet titled "Keep your stampbook" (SignUpSheet `title`/`sub`; "Not now" = `gl-signup-later` for
  the session). Test `/home/claude/tests/scribble/acct.py` (pages dev 8790 with D1: guest → account → a second browser signs in).
- Online 2–6 (28 Nov 2026, live plugin `tables/src/plugins/scribble.ts`, hz 20): the frame's "invite a friend" posts
  `{scribble:"online"}` and Scribble.tsx shows the online card (paper look via `--cz-*` on `s.look`; "party with doodles" on the
  start card is the offline lobby). When the table starts a round the page posts `{scribbleNet:{on, me, n, round}}`; the
  frame (`js/net.js`) draws for 20 s on the table's clock and sends `{k:"d", s: packed stamp, z}` (an empty page = Hops' doodle
  under the player's name). The TABLE builds every doodle and runs the fight with the page's own code: `scripts/scribble/sim.mjs`
  copies base/geometry/analyze/doodles/physics/quirks/fight.js into `tables/src/plugins/scribbleSim.gen.ts` (re-run it after
  editing any of them; release-check fails while it's stale). Snapshots carry each piece's centre and angle (×10/×1000), props,
  peels, clock and events (pop-up words, stars, commentary, sounds); the fighters' shapes (`d`) go once per page, which builds
  the same doodles (bot doodles are rounded to 0.1 so analyze gives the same pieces) and eases pieces toward the table's.
  Two mid-fight scribbles a seat (`{k:"p"}`, `makeProp` builds the same prop on every page). Same ink in a 1v1: the second
  doodle's labels take the other ink. A table woken mid-fight calls the round a draw (the fight isn't stored). End card,
  rematch and leaving: useOnlineRound + cozyEnd. Tests: `/home/claude/tools/scribble/plugsim.ts` (2 and 6 seats: ~0.2–0.5 ms
  a tick, 3–10 KB/s a seat), `/home/claude/tests/scribble/harness.py` + `party.py` (two frames against the bundled plugin, no
  servers: `npx esbuild tables/src/plugins/scribble.ts --bundle --format=iife --global-name=SSP` into /tmp/sshar),
  `net.py` (wrangler dev 8788 + pages dev 8790: invite, join, draw, fight, both end cards, rematch).
- Stampbook fighters can be picked from the draw screen too (the header book; offline and online until your drawing is sent; online
  the 20 s clock keeps running in the book and sends what's on the page at 0): `fightWithStamp` keeps the party, `netReady` sends
  a picked stamp as it is (`S.reuse`, its own size). Guests opening the stampbook get the "Keep your stampbook" sign-up sheet.
- Stamps keep the WHOLE drawing (28 Nov 2026, Shoaib: a saved scribble came back broken in a later fight): `keepFighter`
  used to keep each stroke's first 120 points, so a long scribbled body lost most of its loops. Strokes are now thinned evenly
  along their whole length (`thinPath`: ≤ `STAMP_PTS` 240 a stroke, ≤ `STAMP_TOTAL` 900 a stamp, first and last points kept);
  `unpackStrokes` takes 240 (base.js is a sim file: the sim was regenerated). Stamps saved before that stay cut.
- Deleting stamps (28 Nov 2026, Shoaib): a × on each stamp's corner turns the stamp into "delete this stamp?" with delete / keep
  (`S.bookDel`; any other tap cancels); `deleteStamp` keeps the id in `BOOK.gone` (last 120, sent with the account's copy as
  `gone`), so `mergeBook` never brings a deleted stamp back from another device or the account.
- Menu and distraction-free (28 Nov 2026, Shoaib): the header has a Menu button (☰, left, hidden on the start screen) that goes
  back to the start screen from anywhere (`goMenu`; online it posts `{scribble:"leave"}` and the page leaves the table). In full
  screen an eye sits before the full-screen button (`#dnd`, html `.fs`): it folds the header away (`.nobar`, `HH` 0; drawing sizes
  use `HHB`, the header's own height, so they don't change) and a faint eye on the right edge (`#eye`, 40% after 2.6 s) brings it
  back; leaving full screen shows it again. Built inside the frame (the site's DndEye can't reach a canvas in an iframe).
- Phones play it sideways only (Shoaib, 29 Nov 2026: upright was too cramped): an upright phone gets `TurnSideways` in the paper
  look, the page posts `{scribbleHold}` so an offline round's clock waits behind it (game.js `held`), the full-screen request locks
  landscape, and a sideways phone's page view gives the paper the whole screen height.
- Board `scribble-solo` = best win streak on the ladder (the frame posts `streak` with a ladder win; party rounds and losses are
  practice); online rounds go to the Online board from the table.
- Words in 12 languages (28 Nov 2026): `js/i18n.js` holds the English (`EN` page lines, `XEN` lines the fight code says,
  `NAMES` bot and prop names); `js/l/<lang>.js` (`self.SS_LANG = {k, x, n}`) are the other 11 (first written as Python dicts, now edit the
  files themselves; check them with the project doc `claude/scribble-i18n-check.mjs`: a missing key or a placeholder that
  differs from English fails). The
  frame gets `?l=<locale>` from Scribble.tsx and hides the page until that file is in. `Lx(key, vars)` = page lines, `tr(s)` turns
  a fight-code line into the reader's language at draw time (ids + patterns, cached), `nmT(name)` bot names. The sim files stay
  English (the table runs them), so never translate inside base/analyze/doodles/physics/quirks/fight.js. `wrap` breaks Japanese per
  character, `fitSize` shrinks a button label, result title or XP line to fit. A new line in the game = a key in EN and in every dict.
- Tests `/home/claude/tests/scribble/play.py` (out/ on 8791, pc + phone: draw, fight, result, stampbook, full screen), sims in `/home/claude/t5/`.
- Online layout C2 (29 Nov 2026, Shoaib approved the mockup "Multiplayer chat and players": everything inside the game frame, nothing
  under or beside it; no OnlineBar). The frame draws it: players as compact pencil tags in the header between Hops and the stampbook
  (initial in the seat's tint, dashed while drawing, a tick when done, your score; names drop when room runs short: `drawSeatTags`
  fit tiers), a `round N · 0:SS` pill beside ready (the big timer is skipped online), emote/chat bubbles over the board (3.5 s), and
  three pencil buttons bottom left (`#netui`: chat with an unread badge, reactions, table). Another seat's tick shows 4–14 s into the
  round (`seatDone`), never at once, so fillers don't read as bots. The page (Scribble.tsx) sends `scribbleSeats`, `scribbleSay`,
  `scribbleChat` (chat allowed?) and `scribblePad`; the frame posts `{scribble:"chat"|"emote"|"table", x, y}`. Chat = a lined notepad
  over the board's right (`.pad`, `TableChat inline`); the frame narrows its fight/draw area by its width (`PADR`, `CW` in core.js).
  Reactions and the table menu (Copy link, Start next for the host, Leave) are small cards at the button. Tests in the project doc
  `claude/gamelake-scribble-scuffle.md` (fill.py = a 6-seat filler table, two.py, rematch.py).
- useTable (all games): a guest's "Keep your online wins" sign-up sheet opens only BETWEEN rounds (`signupDue`); it used to open 2.5 s
  after a round ended even when the rematch had started, and its scrim then took every tap (Scribble's round 2 couldn't be drawn).
- The online card's rematch lines are `src/games/shared/rematchWords.ts` (not togetherStrings: that put the Friends page's words on
  every online game page).

## Puddle to Sea (idle clicker in 3D, 26 Nov 2026)
`src/games/puddle/` (id `puddle`, /games/puddle-to-sea/ in every language, `indexIn: ["en"]` until the idle/clicker Ahrefs check; genre
`idle` "Idle and clicker", category arcade). Shoaib picked it over Frozen Lake and approved the 3D render ("this is beautiful") with
three asks: the land fills the whole screen (no floating chunk), the camera pulls back as the water grows, and a real game HUD (not
cards). Mockup canvas https://claude.ai/artifact/Eyo92XhKjEQQN8GXDeZ3iG (PuddleGame.dc.html = the approved HUD direction).
- `engine.ts` (pure, shared with the table): drops are money AND water: the lake's width follows `total` (every drop ever collected,
  `WIDTH` log-log curve), so spending never shrinks it; 9 rain sources (×1.15 a level, opened by stage), 9 sights (multipliers, shown in
  the valley), the cloud (tap levels), 28 finds at seeded tap counts (+3% each), storm ×5 for 30 s (charges over 150 s of play), offline
  rain at half speed for up to 8 h, `advise` = Teach me (the buy that pays back fastest). Balance (sim `/home/claude/tools/puddle/sim.ts`):
  pond ~3 min, lake ~16 min, big lake ~1.5 h, sea ~6 h. Fixed rules for everyone (fair play).
- `valley.ts` (three.js, `import()` on mount behind the start card; never imported elsewhere): a log-polar terrain from 4 cm to 60 km, so
  land always fills the screen; land and water are one mesh (`y = max(h, waterLevel)`, water painted from depth), two-scale texture
  tiling blended by distance, tree/fern impostors from a 3 × 8 atlas (baked in Blender on Shoaib's PC, `Documents\GameLake\puddle\`,
  Poly Haven CC0), a baked canopy tile for far views, props.glb (rocks, log, jetty, stump), sights sized in lake widths on the shore,
  a cumulus of sprite puffs, instanced rain. Phones load the `_m` copies. Quality `tierFor("gl-puddle-q")`; the frame watch only lowers
  the resolution. Far views (500 m+) and the sights' models are plain and want a polish pass.
- `Puddle.tsx`: own HUD (round outlined buttons, Lilita One numbers, drop counter, stage ladder with zoom, upgrade bar with Rain/Valley
  tabs, storm button, valley book, welcome-back card), start card with Play (fills while the valley loads; an early press is kept),
  Challenge, How to play, Start over. Save `gl-puddle` ({s, at}) every 5 s and on hide. Board `puddle-solo` = widest lake (m), recorded
  at each new stage; Teach me makes it practice. Upright only on phones (`UPRIGHT`). Sounds `audio.ts` (no harsh pops), music gameMusic `puddle`.
- Challenge (race plugin `tables/src/plugins/puddle.ts`, score race 181 s): both get a fresh valley from the table's seed; the page logs
  every tap, buy and storm with its time (`race.ts`: base-36 time deltas + one sign each, so 3 minutes of fast taps stay under the
  20,000-character message cap) and sends the whole log; the table replays the new part and scores every drop so far on its own clock.
  A buy that can't be afforded is skipped, taps over 16/s or actions ahead of the clock void the message. The solo valley is put aside
  during a race and comes back after. Sim `/home/claude/tools/puddle/plugsim.ts` (page total = table score), test
  `/home/claude/tests/puddle/net.py` (wrangler dev 8788 + pages dev 8790, both end cards), `play.py pc|ph` (out/ on 8791).
- Growth and the sea (26 Nov 2026, Shoaib: "pond and puddle look the same", "sea should connect somewhere", "no 3D creatures"):
  the camera pulls back slower than the water grows (`D = (2.4·W^0.85 + 0.9)·zoom`, pitch flattens with log W), so every stage
  fills more of the view. `ground()` has a ring of hills (r 270–345, top `RIDGE` = SEA + 0.6) round the lake and an ocean floor
  beyond them towards −z (`SEA_ANGLE`); a flood fill from the rim marks the ocean (`aSea`), which shows at sea level from the start.
  At W ≈ 580 the lake tops the hills and joins it (`seaShare`); the camera then stands on the coast looking out to the horizon.
  Waves are slanted (straight x/z ones read as a grid from far). Things on the shore grow slower at sea (`thingW`).
- Finds in 3D (`creatures.ts`, procedural, one merged vertex-colour mesh each): all 28 book finds live in the valley. Fish
  (`under: true`: minnow, trout, pike, salmon, tadpole, whale) swim UNDER the surface: the water is opaque, so they are painted
  over it without a depth test right after the land (land `renderOrder` −0.8, fish −0.5), tinted to the water with caustics, and
  only show when zoomed in (`near` from zoomK). Ducks, swans, otters and seals float; land things move to the coast at sea.
- Trees (26 Nov 2026, Shoaib: "rotating trees"): the 8-side impostors keep their right edge level (no roll with the camera)
  and fade between the two nearest baked sides (`IMP_VS`/`IMP_FS`); they used to snap from side to side and swing at the
  screen's edges. Animals wander round their own spot (`wander` in creatures.ts), never orbit the lake's middle. A toon
  restyle was tried and turned down ("too shakey"): keep the realistic look. The upgrade row scrolls sideways (wheel too,
  faded edges `data-l`/`data-r`) and ends before the Storm button.
- New valley (26 Nov 2026, Shoaib picked it over an ending card or more stages): once the water reaches the sea (`canNewValley`,
  600 m) a card offers a new valley (also a pulsing button under the stage ladder): `newValley` keeps the valley book (finds and
  their bonus), the widest lake and the time played, adds `SEA_BONUS` +50% rain for good per sea (`State.seas`, `seaMult` in
  baseRate and tapValue) and starts over from a puddle. Sim (`SEAS=n FOUND=22 npx tsx sim.ts 4 8`): sea in ~6¼ h, then 3¾, 2¾, …
  1½ h by the fifth valley. The bonus shows on the ladder (computers) or in the drops-a-second pill (phones).
- The valley follows the account (26 Nov 2026, Shoaib: "on PC I'm at lake, on phone in puddle"): `src/lib/cloudSave.ts` keeps a
  game's save on a signed-in account (D1 `game_saves`, API `save` GET/PUT, games in `SAVE_GAMES`, ≤ 6 KB, one write per 10 s at
  most, accounts only, deleted with the account; privacy page says so in 12 languages). Puddle pushes at most once a minute and
  when hidden (`flushCloud`, keepalive), and on load keeps whichever copy is further (`further`: the later Start over / New
  valley (`State.born`), then more seas, then more water). Other games can use the same helper (add the id to `SAVE_GAMES`).
  Test `/home/claude/tests/puddle/sea.py` (pages dev 8790 with D1: account, sea card, new valley, the phone takes the valley).
- Cover = a crop of the real Blender render. Guide how-to-play-puddle-to-sea (en), page guides in 12 (`/home/claude/tools/puddle/guides.py`).
- Juice (30 Nov 2026, Shoaib approved the mockup https://claude.ai/artifact/QNPDJCdfCPhRUuwqXWVs7Y): every owned rain source rains where it
  can be seen (`stepFx`: drops fall from the cloud, spill from the shore (`shoreSpot`) or well up, land on `waterSpot`, ring the water
  (`ripple`) and fly up into the counter, which rolls up and bumps); a tap squashes the cloud (`poke`) and drops three; quick taps make a
  combo ×2–×5 (tag on the counter, the extra via `gift`); a fish jumps every 25–45 s (tap it: 40 s of rain, and the stage's next missing
  fish goes in the book, `catchFish`); a golden raindrop every 60–120 s (60 s of drops); a charged storm rumbles, a pouring one has
  streaks, lightning and golden drops to catch (5 s each, at most 24); a buy sends a wave across the lake (`wave`, ripple slots 13–15)
  and a small "Level n" over its button; a new stage = the words over the water. Combo, fish, golden drop and catching are solo only.
  Effects live in `.fx` (z-index 4: above the dock, below the cards). No turning the valley any more (Shoaib: too much work for
  players): pinch, wheel and + − zoom only. Test hook `__pd` (fish, gold, charge, give); tests `/home/claude/tests/puddle/juice.py pc|ph`
  (out/ on 8791; screenshots are slow under swiftshader, so pops are checked in `lv.py` with stretched timers).

## Starseed (idle clicker 2, space, 26 Nov 2026)
`src/games/starseed/` (id `starseed`, /games/starseed/ in every language, `indexIn: ["en"]`; genre `idle`). Shoaib approved the stage mockups on
the canvas "Idle game 2: Starseed, start to finish" (https://claude.ai/artifact/Unnu8MAYTVu992Sw4DeYv1) after turning down a flat concept: real
planet maps (27 Nov 2026, Shoaib: no art that needs a credit: Earth from NASA's Blue Marble/Black Marble, public domain; every other map built in Blender by `Documents\GameLake\starseed\ssmaps_build.py`, see `public/starseed/SOURCE.txt`) rendered in Blender for the mockups
(`Documents\GameLake\starseed\starseed_render.py`, the cover is a crop of its blue giant render).
- `engine.ts` (pure, shared with the table): stardust = money, `mass` = all stardust this star pulled in; stages red dwarf / yellow / white /
  blue giant by mass (`STAGE_AT` 0, 10K, 3M, 1B, 500B), each later system ×`SYS_X` 3. Six worlds in orbit order rocky, ocean, ice, gas (ringed,
  Saturn map), giant (Jupiter), deep (Neptune); shop order `SHOP_ORDER`; ×1.15 a level, ×2 every 25 levels, a moon doubles a world.
  Orbits: radius per world (R_MIN 2.6..R_MAX 15, neighbours ≥ ×1.15 apart); a drop snaps to an exact 2 : 1 (radii ×1.587) or 3 : 2 (×1.310)
  with a neighbour within 3% (`snapOrbit`); tuned pairs multiply everything (×1.5 / ×1.25, Harmony adds). Alignment every `ALIGN_S` 90 s:
  a tap within 0.35 s = ×10 for 15 s, within 1 s = ×3 (needs a tuned pair). Comets every ~55 s from the seed (`cometGap`), pay 25 s of
  stardust, ×2 with an ice world, 1 in 6 drops a boost. Boosts (flare ×2 60 s, shower, warp = 1 h, lock = all pairs 3 : 2 for 5 min) are
  earned only. Ocean worlds find life (24 finds, +3% each, kept). Supernova at 500B (×3 per system): starseeds +50% each
  (`seedsFor`), keeps finds, boosts, star upgrades. Offline half speed, 8 h (+Long night). Pacing sim `/home/claude/tools/starseed/sim.ts`
  (a Teach-me player: first supernova ~1.5 h, later ones ~40–80 min).
- `system.ts` (three.js, import() behind the start card): one small planet shader (lambert from the star + atmosphere rim + Earth's night
  lights), clouds layer, Saturn's ring, the star as the Sun's map tinted by stage with two additive glows, Milky Way sky + star points,
  instanced asteroid belt (white star on), comet with a tail pointing away from the star, the alignment beam, supernova flash and shock
  ring. Tuned worlds go round a whole number of turns per 90 s, so they really line up at −90°. Planets scale up with the view
  (`planetK`); upright phones look down more steeply. `insets` keeps the system between the HUD's top and its dock. Viewer for looks
  without a site build: `/home/claude/tools/starseed/view/` (esbuild entry.ts into public/_ssview, NEVER commit it; shot.py on 8792).
- `Starseed.tsx`: Cozy-kit frame with its own HUD (stardust, stage bars, life book, sound, full screen; resonance panel left with
  planet icons, alignment clock right; dock with Worlds / Star / Boosts tabs and the Supernova button from blue giant on). Drag a planet
  to move its orbit (ghost ring gold when it would tune), tap a comet or the dashed ring round it. Save `gl-starseed` every 5 s and on
  hide, cloud save (`SAVE_GAMES` starseed; privacy pages name it). Board `starseed-solo` = starseeds held (recorded at each supernova).
  Teach me (`advise`): comet, alignment, supernova, the best orbit move (`bestTune`, a dashed gold ring), else the fastest payback.
  Test hook `window.__ss` (`at(what)`, `st()`) with `__GL_TEST__`.
- Challenge: race plugin `tables/src/plugins/starseed.ts` (score = mass in 3 min), `race.ts` log: base-36 time + sign per action,
  orbits as `~` + world index + radius×1000 + `;`. Sim `/home/claude/tools/starseed/plugsim.ts` (table score = replay).
- Tests `/home/claude/tests/starseed/play.py pc|ph` (out/ on 8791), `late.py pc|ph` (a saved blue giant: drag into tune, Star tab,
  supernova, System 2), `net.py` (two browsers on wrangler dev 8788 + pages dev 8790 to both end cards). Guide how-to-play-starseed (en),
  page guides in 12 (`/home/claude/tools/starseed/guides.py`).
- Juice (30 Nov 2026, Shoaib approved the mockup "Starseed: more happening"): every owned world sends stardust sparkles from where it
  is NOW (`screenOf(id)` each tick, so they follow the orbits) into the counter, which rolls up and bumps (`stepFx` from the clock,
  fx layer z-index 4 over the dock); a tap bursts and flies in, quick taps climb a combo ×2–×5 (solo, extra via `gift`); a shooting
  star crosses the sky every 30–50 s (solo, tap = 20 s of stardust, `SHOOT_PAY_S`); the last 3 s before an alignment tick and the
  panel and star pulse ("Tap the star now!"); a perfect alignment flashes, rings out of the star and round every world, and stamps
  "Perfect alignment ×10 flare"; a buy lights the world's orbit (`System.lightUp`), bursts it and pops "Lv n" over its card; a new
  stage is big words over the system. Words `fx.ts` (12 locales). Test hooks `__ss.shoot()`, `__ss.perfect()`; test
  `/home/claude/tests/starseed/juice.py pc|ph` (out/ on 8791).

## Candy Counter (idle clicker 3, sweet shop, 27 Nov 2026)
`src/games/candycounter/` (id `candycounter`, /games/candy-counter/ in every language, `indexIn: ["en"]`; genre `idle`). Shoaib approved the
mockups on the canvas "Idle game 3" (839fcb11…, boards Main … NewShop); renamed from Sugarworks (a 2026 board game) / Sugar Rush (a slot game).
"Candy clicker" (US 32K KD 7) is another game's title: description only (gameSeo). The currency is **sugar**.
- Art is PRERENDERED in Blender on Shoaib's PC (`Documents\GameLake\starseed\candy\`: candy_render.py = the scene library, prod.py =
  production; exec in Blender with SRC (candy_render.py's path), OUT, WHAT {plates, sprites}, PONLY / MONLY to redo some; a plate takes up
  to ~130 s, so one or two a call): 5 stage plates (an empty counter per stage, one camera direction, dollied back) + each machine from three
  angles (Cycles, shadow catcher, cropped) + meta.json (slots: x, y, pixels a metre, view angle; sprites: anchor, size, ppm, angle).
  `scene_setup` is wrapped in prod.py to clear the border crop (a sprite's crop once stayed on for plates). `/home/claude/tools/candy/convert.py`
  writes `public/candycounter/` (plates 1920 + phones 1280 in `m/`, sprites at 0.5 / 0.3, the shadow catcher's faint alpha cleaned, icons
  `i_<id>`) and `art.json` → `src/games/candycounter/art.ts` (GENERATED, fractions of the 16:9 picture). `comp.py <stage> <order>` composites a
  check picture. Mix sweets in the book are CSS (conic gradients of the two flavours), not renders.
- `engine.ts` (pure, shared with the table): 7 machines (taffy strawberry, kettle lemon, gummy orange, lolly blueberry, cotton vanilla, choc,
  mint), opened by stage; the counter (`row`, slots 2/4/5/7/7 by stage) is an ordered list; neighbours make one of 21 mixes (`MIX_X` ×1.5–3,
  counted at `MIX_K` 0.5, so ×1.25–2) and EACH machine is multiplied by the mixes on both its sides (`machineRate`); the first time a pair stands
  together it goes in the book for good (+4% each, `BOOK_BONUS`). Orders (`ORDER_S` ~55 s, `ORDER_LIFE` 20 s, a mix of two flavours the shop
  has, from the seed) pay 40 s of sugar when the pair is side by side (`canServe`). Rush hour ×5 for 30 s, charged over 150 s. Upgrades pull,
  helper, sign, recipe, sacks. Emporium at 500B (`stageAt`, ×3 a shop): `newShop` = sugar stars (+50% each), keeps book + upgrades. `bestRow`
  (all orders ≤ 7!) drives Teach me's "move"; `newMixMove` its "try". Sim `/home/claude/tools/candy/sim.ts` (first new shop ~1.5 h, then ~1 h).
- Page `CandyCounter.tsx`: plain DOM over the picture (no 3D): the plate covers the scene, the counter sits just above the measured dock,
  narrow screens scroll sideways along it; machines are buttons (tap = sugar, drag = move along the counter, ←/→ keys move); mix chips on
  the counter's front; order card, Rush button with its charge ring, the dock (Machines / Shop + the move-to-town button), recipe book,
  start card. Save `gl-candycounter` + cloud save (`SAVE_GAMES`, privacy pages name it). Board `candycounter-solo` = sugar stars.
  Test hook `window.__cc` (`st()`, `at(id)`, `give(n)`) with `__GL_TEST__`. Tests `/home/claude/tests/candy/shot.py pc|ph` (out/ on 8791).
- Challenge: race plugin `tables/src/plugins/candycounter.ts` (score = sugar made in 3 min), log in race.ts (moves "~" + machine + place).
  Sim `/home/claude/tools/candy/plugsim.ts` (table score = replay).
- Guides: page guides in 12 (`/home/claude/tools/candy/guides*.py`), how-to-play-candy-counter and best-idle-games (US 4.5K KD 5) in English.
- Juice (30 Nov 2026, Shoaib: idle games "not stimulating enough"; approved the playable canvas https://claude.ai/artifact/5tT9tAhoeoDKNnap1RcC3c):
  every machine throws sweets that arc into the sugar pill (`stepFx` in the clock: looks only, the sugar comes from the engine; a soft
  `land` tick, the pill bumps, the number rolls up), a tapped machine squashes and bursts, quick taps build a combo ×2–×5 (tag on the
  sugar pill, the extra via `gift`), a golden candy drifts by every 60–120 s (first 30–50 s in) worth 60 s of sugar, a new machine
  drops in with rays, its name, confetti and a fanfare, a level up sparkles with "Level n", orders swing in and Serve throws the two
  flavours into the jar with a till. Combo and golden candy are solo only (a Challenge keeps the engine's rules for both players).
  Names on screen are icons (Shoaib: the name chips crushed each other): mix chips = the mix's sweet + ×n (name in its label, the
  recipe book and the order), the order shows machine icon + machine icon = sweet, the goal bar the next machine's icon. Phones zoom
  out until the whole counter fits the width (machines ≥ 66 px apart, else it scrolls) with a blurred copy of the shop above, and
  stack the HUD in one compact strip at a time (no order toast). Test hook `__cc.gold()`. Tests `/home/claude/idlemock/juice.py`,
  `flow.py` (out/ on 8791).
  Cover from `/home/claude/tools/candy/cover.py` (stage 1 with its four machines).

## Lantern Night (idle clicker 4, chain reactions, 27 Nov 2026)
`src/games/lanternnight/` (id `lanternnight`, /games/lantern-night/ in every language, `indexIn: ["en"]`; genre `idle`). Shoaib approved the
mockup "Lantern Night: idle game 4" (https://claude.ai/artifact/AVLrWFw3qnW2HWBoiCjmMF): a canal town on festival night, night-blue glass HUD,
amber light, vermilion festival meter, Fraunces (`/fonts/letterpress.css`). The 4th idle game: time to ask Shoaib about an idle category.
- `towns.ts`: four towns built from a plan (river = Riverside Quay, harbour, steps, maze): spots (kind, x along the water, y across, z up;
  river lanterns drift on `lane`s, `spotAt`), the order each kind fills (`orderOf`: near bank first), water, bridges, piers, terraces,
  house rows (`NEAR(y)` = the camera-side row, 1 floor, keep it at quay − 12 or it hides the first lanterns on phones), ropes.
- `engine.ts` (pure, shared with the table): six kinds (`KIND` value/cost/growth/open/reach; paper 3 and post 1 free), upgrades `UPS` (glow
  reach ×1.15, bright ×1.4, burn, drum = chain bonus, quick, night), lamplighters (`hire`, a random unlit owned lantern every `helpGap`).
  `chainFrom`: breadth first through owned lanterns within reach; a lit lantern passes the flame on but pays nothing; each fresh lantern
  pays `1 + chainK × n` more; ≥ `SKY_MIN` 40 fresh = a sky lantern (+25%); ≥ 20 sometimes finds a book design (30, +3% each). Festival
  = light gathered ≥ `goalOf` (2B × 1.25 per town); the sky meter is log-scaled (`skyShare`). `moveOn` keeps +50% a town, the book and
  records. Every tap pays (27 Nov 2026, Shoaib: "I have to wait till lights are off to click"): a tap on a lit lantern is a
  spark (`sparkFrom`, `SPARK_K` 0.25 of its value, +`SPARK_UP` a level of the `burn` upgrade, now "Bright sparks"), chains still
  start only from dark ones, lanterns stay lit `LIT_S` 3 s (was 6). Teach me `advise` (best tap or the buy that pays back fastest, with lookahead). Sim `/home/claude/tools/lantern/sim.ts`
  (first town ~1 h since the 3 s lanterns, was ~1 h 50).
- `town2d.ts` (canvas 2D, rebuilt 27 Nov 2026 after Shoaib: "the black patch… what you showed me was different from what you
  built"; the three.js town is gone): each town is three Blender pictures per form (`<town>_<w|p><0..2>.webp`: w 16:9 for
  computers, p square for upright frames; 0 close, 2 the whole town; no lanterns in them), rendered by `lnrender.py` on Shoaib's PC
  (`Documents\GameLake\starseed\lantern\game\`, exec with JSON/TOWN/JOBS/OUT; it adds a row of near-bank houses below the lowest
  lantern each camera sees) from `/tmp/lnplates/towns.json`, which `/home/claude/tools/lantern/plates/gen.ts <repo>` writes with
  `plates.ts` (the cameras, `PITCH` [0.48, 0.46, 0.36]). Lanterns are drawn from `lanterns.webp` (`lnsprites.py`, every kind lit and
  dark, packed by `/home/claude/tools/lantern/conv/conv.py`, which also writes `sprites.ts` and converts the plates). `view.ts`
  projects a spot with a plate's camera, so lanterns, ropes, pools and reflections land where the picture has them. The view takes
  the closest picture that shows every owned lantern and fades to the next; a tap ANYWHERE lights the nearest owned lantern; drag
  pans, pinch/wheel zoom in. River lanterns fade under bridges and piers. Re-render and re-run gen.ts + conv.py after changing towns.ts.
- Page `LanternNight.tsx`: Cozy frame, HUD per the mockup (light + rate over 10 s, festival meter, This chain, Lamplighters, dock tabs
  Lanterns / Town / Helpers, Next festival box → the festival card with the town picker), lantern book, away card. Save `gl-lanternnight`
  + cloud save (`SAVE_GAMES`; privacy pages name it). Board `lanternnight-solo` = festivals finished. Test hook `window.__ln` (`at`, `st`,
  `owned`, `give`) with `__GL_TEST__`.
- Challenge: race plugin `tables/src/plugins/lanternnight.ts` (score = light in 3 min on a fresh Riverside Quay), log in race.ts (taps
  "~" + spot + ";", A–F kinds, G–L upgrades, "*" a lamplighter). Sim `/home/claude/tools/lantern/plugsim.ts` (table = replay).
- Tests `/home/claude/tests/lantern/play.py pc|ph` (out/ on 8791: taps, buys, Teach me, festival card, next town), `net.py` (wrangler dev
  8788 + pages dev 8790, both end cards). Cover = a crop of the approved Blender render (`Documents\GameLake\starseed\lantern\`).
  Guides: page guides in 12 (`/home/claude/tools/lantern/guides.py`), how-to-play-lantern-night (en), best-idle-games lists it.
- Juice (30 Nov 2026, Shoaib approved the mockup https://claude.ai/artifact/Wbt5WWA528b4Jctf6WsJb2): every lantern a chain lights throws
  a little flame into the light counter as the wave reaches it (`chainFx`, timed by town2d's 0.085 s `STEP`; long chains send every
  n-th), the counter rolls up and bumps, a pluck per hop climbs a pentatonic scale (`sfx.chain(depth, gap)`); a chain with a sky
  lantern sends one floating up to the festival meter, which glints; a tap on a lit lantern sparkles; quick taps build a combo
  ×2–×5 (solo, via engine `gift`); a lamplighter's match arcs from the Lamplighters card and the wave starts `TORCH_S` later (looks
  only); a golden firefly drifts along the water every 60–120 s (solo, 60 s of light, `fx.ts` 12 locales); a buy rings and glints
  the new lantern and pops "Lv n" over its card; a finished festival gets fireworks, every lantern lit and the stamp. Fx layer
  z-index 4 (above the dock). Test hooks `__ln.ff()`, `__ln.fest()`; test `/home/claude/tests/lantern/juice.py pc|ph` (out/ on 8791).

## Football games hub (29 Nov 2026)
Shoaib approved the canvas "GameLake football games hub" (https://claude.ai/artifact/3tVKyWyoRqWotmVSgLe9o5) and asked for "football first,
sports later". `src/lib/footballHub.ts` (ids, addresses, nav names; no games.ts import, so GameView can use it) + `src/lib/footballPage.ts`
(the page's words, 12 languages) + `FootballGamesView.tsx` / `FootballWall.tsx` (client chips) / `football.module.css`. Addresses on each
market's head term (en football-games, es juegos-de-futbol, pt jogos-de-futebol, tr futbol-oyunlari, fr jeux-de-foot, de fussball-spiele,
it giochi-di-calcio, pl gry-pilkarskie, nl voetbalspelletjes, sv fotbollsspel, ja/ko soccer-game); every market passes 900 (Ahrefs in
footballHub.ts), so all 12 are indexed. The hub owns the head terms: Street Football's titles lead with its own name since. The cover wall is
3/4/6 columns and `bigFor(n)` picks how many covers are big so the rows end full. Football games' breadcrumbs point at the hub (GameView
`crumbPath`), the footer's Ways to play links it, share card set `football`. A new football game: add it to `FOOTBALL_IDS` (and `PITCH_IDS`
if it's played on the pitch) and its line/time/pick in every language of footballPage.ts; Free Kick and Goalkeeper show as "Coming soon"
cards (`soonGames`) until they ship (Goalkeeper shipped 29 Nov 2026; Free Kick is still to come). A sports page (US sports games) comes later, once there's depth beyond football.

## Quiz games hub (30 Nov 2026)
Shoaib approved the canvas "GameLake quiz games page" (https://claude.ai/artifact/V8YkMcUuqbjoDrum2nUTjE; redone to the football page's level,
no marquee bulbs). `src/lib/quizHub.ts` (QUIZ_IDS, kinds geo/football/party, the two variation pages on the wall, addresses, nav names) +
`src/lib/quizPage.ts` (words, 12 languages; `{flags}`, `{footballquiz}` … in the prose are filled with that game's name in the page's
language, so a renamed game never leaves an old name in the text) + `QuizGamesView.tsx` / `QuizToday.tsx` (client: today's rounds marked
"Played" from each quiz's own daily key, the countdown) / `quiz.module.css`; the wall is `FootballWall` with its own `keys`. Addresses:
en quiz-games, tr bilgi-yarismasi, pl quizy, every other language quiz (Ahrefs in quizHub.ts: the plain word is the head term in every
market, all pass 900, all 12 indexed). Breadcrumb GameLake › Quiz games (the quizzes sit in three categories). Linked from home's "More ways
to play" strip (5 hubs where the language has the 2-player page: one row on wide walls, a scroll row below 1100 px) and the footer's Ways
to play. Share card set `quiz`. A new quiz game: QUIZ_IDS + QUIZ_KIND, its words in every language of quizPage.ts, and its daily key in
QuizToday's KEY. Keep the wall at a tile count bigFor can end full (9 now: 12 cells).

## Idle games: a category since 27 Nov 2026
At four idle games Shoaib asked for an idle category page (mockup canvas https://claude.ai/artifact/QrPjA81ARwSbXVtoXCvy3H). `Category` has
`"idle"` (after io), the four games have `category: "idle"` and the `idle` genre sits in it; `categorySlug.idle` = the page's addresses
(`idleSegment`), so like io the former hub IS the category page (VIEW_CATEGORIES leaves it out; routes `(en)/idle-games` and `[segment]`).
Ahrefs 27 Nov 2026 (in src/lib/idleGames.ts): SE and FR search the English term, so they moved to /sv/idle-games/ and /fr/idle-games/
(301s from idle-spel / jeux-idle); titles carry each market's play terms (US online/free/clicker, JP ブラウザ・PC, BR/PL/ES "idle games").
The page exists in all 12 languages (breadcrumbs and footers link it) but only the 8 markets over 900 are indexed (`IDLE_INDEXED`,
`indexOnly`; tr/it/nl/ko say noindex and are left out of hreflang and the sitemap). Page `IdleGamesView.tsx` (io.module.css parts +
idle.module.css: dusk-violet hero, four-cover patchwork, the away note), words `src/lib/idlePage.ts` (12 locales; steps = quickstart
lines), hero buttons `IoHeroCta` with `cat="idle"` (pin a game in Admin › Home spotlight › Category pages › Idle games; without a pin
the most played leads). Share card `cat-idle` (scripts/og/make.py). A new idle game: `IDLE_IDS`, the `idle` genre, `idlePage.games`,
`COLOUR` and `ORDER` in IdleGamesView (the hub check warns when the genre and IDLE_IDS differ).

## Guides for Stop!, Color by Number, Color Lines (23 Nov 2026)
Shoaib set the 900 rule aside for these ("disregard the 900 rule for now, get all ready"): every game's how-to-play guide is in all 12
languages (`/home/claude/tools/i18nguides/*_howto.py`, shared writer `common.py`), and the Stop! categories-ideas guide (`categories-game-ideas`,
de stadt-land-fluss-kategorien 14K, pt temas-para-stop 7K, fr categories-petit-bac, pl panstwa-miasta-kategorie) is in all 12
(`/home/claude/tools/stop/arts.py` + `ideas_more.py`). `categories-game-answers` (de stadt-land-fluss-loesungen 1.4K: Stadt Land Fluss Tier Name
Beruf A–Z) is German only: its English source stays `noEn` (the table is German places, not a translation job).

## Hard rule: Play finds an opponent, no "vs Hops", own identity (Shoaib, 29 Nov 2026)
New games (and revamps) have NO "vs Hops" / Easy-Medium-Hard opponent picker. One Play button: "Finding your opponent…", then a
match against an opponent who looks like any other player (a real person when one is waiting, else a filler: `persona()` in
src/games/shared/persona.ts, a new one every Play, the same one on Rematch; its games count on the Online board, like Street
Football's `browserOnline`). Hops appears ONLY to give hints, and only where a hint makes sense for that game (never in a match).
And no game borrows the old frames' header or layout: each is designed fresh as a UX designer would, with its own identity, familiar
to players at a glance, easy to use, and fast to start (the first screen is the game, one tap to play).

## Offline opponents are Hops (30 Nov 2026)
Shoaib: online players meet disguised players; with no internet (or an embed, which can't reach the tables) they get Hops
by name, at Easy, or same-device play. `src/games/shared/hopsRoom.ts` (`hopsName` 12 locales, `hopsSeatName`, `hopsRival`, `easyRoom`; board games import
only this, to stay light) and `streetfootball/rivals.ts` (`offlineNow`, `matchRival`, `rivalBadge` = flag or Hops' face; `Rival.hops`).
- Tic-Tac-Toe, Dots and Boxes, Sea Battle, Ludo: no table server = Hops straight away (no "Finding…"), Easy; recorded as
  `<game>-easy` (Ludo practice).
- Football/quiz match games (Street Football, Football Grid, Guess the Footballer, Football Bingo, Football Quiz, Goalkeeper,
  General Knowledge Quiz): `matchRival` checks `navigator.onLine`/embed; Hops plays at Easy (level 1 = band 0) and the game is
  practice (`finishVs(..., "online", ..., true)`), never the Online board.
- io games: `playSolo` (no table server) sets `hopsRoom`, softens the room once (`easyRoom`: agg ×0.5, skill ×0.7; engines
  unchanged) and names the blobs "Hops n"; solo runs are practice. Party rooms keep "name · bot".
- `FramedAvatar` draws Hops' face for avatar "hops". The inline reload-on-chunk-error script never reloads while offline
  (it used to throw offline players onto the browser's error page). Test `/home/claude/tests/hopsoff/run.py` (out/ on 8791).

## Hard rule: never "Friends here" (Shoaib, 30 Nov 2026)
The mode where everyone plays on one device is called **Same device** in every game (12 locales: Mismo dispositivo, Mesmo aparelho,
Aynı cihaz, Même appareil, Ein Gerät, Stesso dispositivo, Jedno urządzenie, Zelfde apparaat, Samma enhet, 同じ端末, 같은 기기). Never
"Friends here". And Play buttons get a subtle animation (a slow sheen, a gentle bob or breathing glow; none under reduced motion).

## Checklist for every new game
**Online is part of every build (Shoaib, 21 Nov 2026: "for all games, this one and later, online always as part of the build").** A new game
ships with its online mode in the same release (turn, race or live plugin in `tables/src/plugins/`, `TABLE_GAMES` meta, the online card on
its start screen, `OnlineOverlay`/`OnlineBar`, a `?table=` join and Together `?play=` links), tested with two browsers on wrangler dev +
pages dev (and a node sim for anything timed). Games that can't be played against someone get a Challenge (race) instead.
1. Engine + component + strings (all 12 locales) in `src/games/<id>/`, framed by `src/games/shared/GameShell.tsx`.
2. Register it: `src/lib/games.ts` (names/slugs per locale, category), `src/components/GameSwitch.tsx`,
   `src/lib/account.ts` (scoreGames/vsGames) and the API sets in `functions/api/[[path]].ts`.
   Give it a genre in `GENRES` (`src/lib/categories.ts`, the build fails without one): genres are the sections on
   the guides, category (/board-games/ …) and developers pages. A new genre needs its name in all 12 locales.
   Games are embeddable by default (listed with an Embed button on the For Developers page only, `/embed/<id>/` with the GameLake bar); only
   third-party/distributor games set `embeddable: false`. Contributed games set `credit`.
   If it has a Daily mode: `daily: true` in games.ts, append the id to the END of `DAILY_BITS` in
   `src/games/shared/dailies.ts` (never reorder it: saved history uses the bit order), add it to `DAILY_IDS` only if
   it should count for the hub/streak, and make it honour the `#daily` link from the Daily hub.
   Daily content must not repeat soon: walk a shuffled list per round (see crossword/wordsearch/nonograms/jigsaw
   `dailyPuzzle`/`dailyPick`), and when changing a daily, start the new order from a future date so today's
   puzzle never changes mid-day.
3. Cover art showing only the game, no mascot, in the game's own polished look (no lake style: see Look below) (a new function in `scripts/covers/covers.js`; `public/covers`, 720×720 webp), add the id to `coversAvailable` (the cover is also
   the page's og:image and shows beside the title). Its calm backdrop: an entry in `SCENES` (`src/games/shared/scenes.ts`): the game's own gradient and one faint motif at the edges, no pictures.
   Every `<img>` needs alt text in the page's language (`coverAlt` for covers).
4. Page guide (intro, howTo, tips, faq) in `src/content/guides/{en,es,pt,tr,fr,de,pl,it,nl,sv}.ts`.
   The first-time "How to play" card shows 3 short lines from `src/content/quickstart.ts`: add the game there (12 locales).
5. "Teach me": never draw your own button. Pass `teach={{ onClick, disabled, on? }}` to GameShell (null where it
   doesn't apply, e.g. online); the shell draws the one shared button next to Hops. Hops says the hint (`say(...)` /
   quip) and the board highlights the move; also pass the text as `lesson` (counts for the achievement) but don't
   print it anywhere else. See Minesweeper's `teach()` for explaining the move in plain words.
   Card games: use `src/games/cards/CardBoard` and the `cards` category; sponsored card-back rewards then work automatically.
6. Keyword research (Ahrefs, US + the other locales): question / "how to win" / rules / history searches,
   low difficulty first. Use Ahrefs through the browser first (Claude in Chrome, signed-in Keywords Explorer:
   paste comma-separated keywords, pick the country, read volume/KD from the list); the API runs out of units and is only a fallback. Write 2–4 strategy guides for the game under /guides, each with a direct answer in the
   first paragraph, diagrams in the game's own look (no lake style), an FAQ with structured data, a "Play now" button and links to the game
   and related guides. Link the guides from the game page.
7. Avoid trademarked names in game names and URLs (e.g. "Sea Battle", not Battleship; "4 in a Row", not Connect 4).
   A brand may be mentioned once, neutrally, in body text. Old slugs get a 301 in `public/_redirects`.
8. Speed budgets (the hard rule above): start card first, 3D after it, assets compressed, `node scripts/weight-check.mjs` clean.
9. Test on a 390×844 phone and desktop with Playwright (scripts outside the repo), including a full win.
   Screenshots, videos and logs from testing never go in git or on any branch (no `shots/*` or `check/*` branches,
   no CI job that commits them): they once made the repo 1.3 GB. Keep them in the cloud workspace, and save the
   ones worth keeping to Shoaib's computer, `C:\Users\Shoaib\OneDrive\Documents\GameLake` (connected folder;
   screenshots in `screenshots\<game>\`, backups in `backups\`).

## Armory Range (29 Nov 2026; live and in 12 languages 30 Nov 2026)
`public/armory-range/` (id `armory`, /games/armory-range/; tr silah-oyunu, pt jogo-de-arma, es juego-de-pistolas, fr jeu-de-tir, it
gioco-sparatutto, pl strzelanka (old armory-range addresses 301); `indexIn` en tr pt ja ko es pl it fr, titles in gameSeo; category arcade,
genre `shooting` (the FPS joins it later)). Shoaib's brief: a game like Poki's Stick Merge but our own (never the word "merge" or anything
that sounds like a rip-off), first person with just the gun and the hand, an adult look (the toy/robot looks were rejected). A static canvas game (plain JS module `js/game.js`, no build step) in a same-origin iframe from
`src/games/armory/Armory.tsx` inside GameShell (`edge noCoach noAudio noMusic hopInside hideModes stats={null}`), like Scribble Scuffle:
`{armory:"full"}` → the frame's full screen, `{armory:"round", won, mission}` → `recordGame`; the page sends `{armoryFull}` back.
Full screen is edge to edge (4 Dec 2026, Shoaib: side bars): no padding on the root; Armory.tsx reads the safe areas off a hidden
`.safe` span and sends `{armoryInsets: [t, r, b, l]}`, and game.js lays the HUD out inside them (`IN`, W/H = the safe area, drawing
shifted by `base()`, pointer `pos` too) while the range plate, bar, dock, panel and menu backdrops run under them (`L.F`, `L.rangeX`).
The frame itself is noindex + no-cache in public/_headers.
- Guns: 16 models (Pip, Warden, Six-Shot, Buzz, Hornet, Wasp, Thumper, Breacher, Ranger, Marshal, Viper, Hawkeye, Longshot, Anvil,
  Reaper, Spinner) × three series (Field, Mk II black + gold ring, Mk III gunmetal/carbon/lit + cyan ring) = 48 art tiers, then tiers go
  on for ever with ★n stars on the Mk III art (`MODELS`, `SERIES`, `modelOf`, `seriesOf`, `starsOf`, `artOf`, cached `tier(t)`). Drop a
  gun on its twin = next tier; tap = equip. Economy (29 Nov 2026, Shoaib: "t8 in 5 minutes and nothing to do"): dps 30·2^(t−1), income
  0.12·1.5^(t−1), price 25·2.5^(bt−1)·1.1^S.bb (bt = best−3, `S.bb` counts buys since the last new top tier), missions hp ×1.26 and pay
  ×1.14 each. Tuned with `econ.mjs` (a steady greedy player; prices must grow much faster than income per tier, or it runs away): t8
  ~30 min, t16 ~6 h, t48 ~38 h, then stars. Supply box (was the free crate): every 5 min (`BOX_S`), locked with a timer, shakes when
  ready, a tap opens it and the gun flies into a free slot (buy tier, 20% one higher). Offline pay half rate, up to 2 h.
- Gun art (29 Nov 2026, Shoaib: "looks like toy props", "skip hands"): built at real scale in metres from side profiles, turned parts
  and boolean cuts (`guns2.py` + `models.py`: rails, slots, scopes with open lenses, brakes, mags; cutter meshes need recalculated
  normals or EXACT booleans do nothing), rendered 3/4 by `render2.py` (constant light energy, exposure −0.35), packed by `pack2.py`
  icons into `img/g1–g48.webp` + `meta.icons[n]` {w, h, mz muzzle, grip}.
- Range: one plate (`img/range.webp`, 2048×1536: a 16:9 shot from the bench plus lens-shifted headroom for tall phones) and three cut-out
  layers (`layer0-2`: everything nearer than each lane, off the floor, below head height, cut with the render's world-position pass by
  `pack_range.py`), drawn far lane → its layer → next lane → … so the crew walks behind crates, barrels and door frames; shots stop on
  cover (`hiddenAt`, quarter-res alpha masks). Enemies live in metres (`x`, lane `y`: `LANE_Y` 6.0/9.4/17.6 between the cover rows) and are
  drawn with the Blender camera (`proj`, `meta.range`: f, 4° pitch, eye 1.75 m, shift). Side walls have doorways at every lane: the crew
  walks in through them when the wall is on screen. Computers see the 16:9 part, phones a taller, slightly zoomed slice.
- The gun in hand (29 Nov 2026, Shoaib approved the canvas https://claude.ai/artifact/Ab9sFeLjA8URahppPRPQp9 after the end-on
  view looked squashed): a half view from the side, close to the eye. Size: the gun is scaled about its grip by `GS` 0.56 in
  pose.py (Shoaib, 29 Nov 2026: the full size "ate the entire screen"; shrinking the pictures in the game pushed long guns into
  the corner and showed their cut edges, so size is set in the render). Reaper and Spinner feed from an ammo box under the gun
  (a lathe drum turned on its side read as a side barrel). ONE pose per gun (Shoaib, 29 Nov 2026: the 7 × 3
  grid of turning poses blinked when aiming left/right; "it can stay at its angle and move with the crosshair"):
  `img/p/pc<art>_00.webp` (16:9 frame, spot u 0.5 v 0.3) and `ph<art>_00.webp` (1.841-tall frame, spot u 0.5 v 0.5); `meta.pose[pc|ph]`
  = {a, u, v, g: {art: {"00": {b: box, mz: muzzle}}}} in frame fractions. The pose: grip low-right of the spot, the barrel turned to
  the spot 2.6 m out, 4° cant; pistols closer and lower. The game slides it by (crosshair − spot), so the barrel's line runs through
  the crosshair (tracers fly from the muzzle) with no cap (Shoaib, 30 Nov 2026: it may leave the screen, it must never stop short
  of the crosshair); far right or low it also slides forward along its own barrel line until ~45% shows (stopping 90 px short of the
  crosshair, its bottom edge never rising into view); a new gun's
  picture replaces the last one only once it has loaded (no blink). Renders run past the frame (`MR`/`MB` 0.6/0.45 pc, 0.75/0.45
  phone) so a slide never shows a cut edge. The crosshair can't go above the highest head any enemy shows (`aimTop`: every kind in
  every lane, 4% margin). The frame = the range's width, bottom-aligned. Rendered on Shoaib's PC (RTX 4060 Ti, OptiX):
  `Documents\GameLake\armory\pose\` = pose.py + guns2.py + models.py + render2.py, `run11.bat` (background Blender, SAMP 24, GS 0.56,
  ~2 s a gun, all 96 in ~3 min; Pillow from `EXTRA_PATH`), writes cropped WebPs + pose.json; the repo copy is built by
  `tools/armory/posemeta.py`. Re-render after any change to a gun. Never kill blender.exe by image name: it closes Shoaib's
  open Blender (and the MCP bridge) too.
- Reload: per-model mags and reload times (`MAG`, `RELOAD`), the ring round the crosshair (`drawCrossRing`): orange when under a
  quarter, filling while reloading with a gold mark (`GOLD` per model, `GOLD_W` 0.13); R / the phones' Reload button / ammo box click
  / an empty mag starts it, a press in the gold = perfect (mag full at once, ×1.25 damage for that mag), outside = 0.6 s jam. Damage
  is ×1.35 over the steady-fire figure to pay for reload time.
- Firing: the gun fires by itself while the crosshair is on a live target (`aimOnTarget`, 0.12 s grace); a mouse click/hold fires
- Phones aim like a trackpad (30 Nov 2026, Shoaib: a finger on the range hid the enemies): a drag anywhere on the range
  moves the crosshair by the finger's travel × `PAD_SENS` 1.2 (`padStart`/`padMove`), with light aim assist (`assistTarget`:
  within ~1.6 body widths of a head the crosshair moves at 0.55 and drifts toward the head). Mouse aiming is unchanged.
  The page pads the full-screen frame with the safe areas (notch, home bar).
- On-screen guide (30 Nov 2026, Shoaib approved the canvas https://claude.ai/artifact/KbYtXq55f7TgzTfhzEWcho, "a bit faster",
  "always on first load and whenever weapons can be upgraded"): a drawn hand (`drawHand`, white with ink outline and an orange
  cuff) taps or drags, with a card ("Step n of 5" the first time each step shows this visit, counted in the order met; Skip tips
  ends it for the visit). `pickTip` decides from what's on screen: aim (until a kill or a 160 px pad drag this load; touch =
  the dashed pad strip, mouse = the hand slides onto the nearest head), supply box, ARMORY (menu, end card, top bar or dock)
  when a pair / box / affordable gun / ammo upgrade waits, inside the armory the drag from a gun to its twin, Buy, the Ammo tab
  and its button, Back to guns. A tip left alone `TIP_SHOW` 12 s rests `TIP_REST` 25 s. Nothing saved: every load walks
  through again. Timings `TAP_S` 1.15, `DRAG_S` 1.8. Test hook `__ar.guide`.
  too; a finger only aims (it never wastes rounds on walls). Phones' only action button is Reload.
- Coins (29 Nov 2026, Shoaib: "shooting targets has no reward"): every kill pays at once (5 · 1.14^(m−1) · kind pay), ×2 headshot,
  × streak (`streakMult`: +0.25 every 3 kills without taking a hit, up to ×2.5); failing keeps every coin; clearing adds the bonus
  (half on a replay) and 1–3 stars (HP > 50 / 80). `S.mission` = next uncleared, `S.stars`, beaten missions replay from the start
  menu. Tuned with `tools/armory/econ2.mjs` (kills ~85% of coins while playing; t8 ~14 min, t10 ~33 min).
- Ammo tab (Option A of the canvas): Heavy Rounds (×1.1 a level, doubles every 10), Extended Mags (+10%), Quick Hands (−6%, max 17),
  Hollow Tips (headshot ×2 + 0.25); `S.ammo`, costs `base · grow^level`.
- Sniper quickscope (Hawkeye, Longshot, Anvil): only a headshot that kills zooms the range toward the crosshair for 0.22 s (Shoaib, 29 Nov 2026: no zoom on every shot) with a scope ring and
  reticle (the gun fades); a one-shot headshot kill (full-HP enemy, killed by one head shot) gives 0.34 s of slow motion (×0.25,
  at most every 3 s), a white flash, the ONE SHOT stamp, a low boom and a bell (synth sounds: `tone`, `noise`).
- Screens: the start menu (`drawMenu`, design space 1600×850 / 390×794 scaled into L.mk) over a blurred copy of the range: Play
  (next mission), Armory, Supply, the hero gun, a drag/wheel-scrolled row of mission cards (stars, Replay · +pay, NEXT, locked).
  Menu (top-left) or Escape pauses a mission: the same menu with Resume and an ✕. End cards (`drawEndCard`): FAILED (coins you keep,
  a "Replay Mission N" link) / CLEARED (stars, bonus).
- Optics and finish (29 Nov 2026, Shoaib: "scopes need to be actual scopes", better texture quality): `guns2.py` `scope()` = rubber
  eyecup round a domed coated lens, knurled power ring, turret saddle with knurled caps and white index lines, hollow objective bell
  with its lens set back, clamp rings with screws (`shell()` = open turned part, `lathe(ridge=)` = knurling); `reddot()` = an open
  reflex tube with see-through glass (`glass()`, Cycles `film_transparent_glass`) and a glowing dot, holo = open hood, slanted windows,
  red ring. Materials: bevel-shader edge wear (`_edge`, works on low-poly), scratches, AO cavity shade, tonal variation, orange peel
  (`peel`), stippled polymer (`stipple`); a studio of glossy-only softboxes + gradient sky gives metal and glass something to reflect.
- The armory is shut by default (Shoaib: more range on screen): computers open it from ARMORY in the top bar (or E / Tab) as a drawer
  from the right (the range beside it still plays), phones from the dock's ARMORY button as a sheet; the red count (`todo()`) = pairs to
  upgrade + a ready box + an affordable gun + an affordable ammo upgrade. Tabs Guns | Ammo. When a gun is affordable and the armory is
  shut, a Buy prompt floats beside the ammo box (above it on phones) over the
  range (`drawPrompt`, `L.prompt`). The Buy button (`drawBuy`): lit orange with a sweep and pulse when affordable, steel with a fill bar
  and "N more coins" while saving, "Rack full · Upgrade a pair first" when there's no slot.
- Crew: grunt, runner, shield, heavy, boss, warning rings before every shot, headshots ×2, shields block body shots. Sheets `e_<kind>`
  (4 columns, ~2.7× the first sizes), loaded per mission (`startMission` waits for the kinds it sends).
- Sound: ElevenLabs effects (22, `snd/*.mp3`, 214 KB) and two music loops (mission / armory, ~600 KB each, crossfaded ends), loaded only
  once switched on; one speaker button opens a card with Music and Sound (both start off). Sources in SOURCE.txt.
- Art scripts (outside the repo, saved in the project docs as `claude/armory-blender-*.py` and `claude/armory-tools-2.md`): range2.py
  (plate + position pass), g2/guns2.py + models.py + render2.py (guns), box/box.py, chars.py (crew), pack_range.py, pack2.py, econ.mjs.
- Save `gl-armory-v1` (localStorage only for now; cloudSave later). Test hooks with `?test=1` / `__GL_TEST__`: `window.__ar` (box, proj,
  gun, start(m), winNow, give, coins, sheet, boxNow, reload, st, pause, tab, buyAmmo, end). Tests `/home/claude/tests/armory/flow.py pc|ph`
  (public/ on 8798: menu, hover kills, reload, pause, end cards, ammo tab).
- Words: `lt(english, vars)` in game.js; English is the key, `js/l/<lang>.js` (ES module, `export default {...}`) gives the other 11,
  loaded before the game starts from `?l=<locale>` (Armory.tsx passes it). A new line in the game = `lt("...")` + its key in all 11
  files (Saira has no CJK: ja/ko fall back to the system font). Gun names stay English everywhere.
- Account save: the frame posts `{armory: "save", data}` on every save (cloudSave game `armory`, SAVE_GAMES), the page sends the
  account's copy `{armorySave}` on load and sign-in, the frame keeps whichever is further (`further`: best gun, missions, coins).
- Board `armory-solo` = missions cleared, recorded when a mission is cleared for the first time (replays and losses are practice).
- Challenge (race plugin `tables/src/plugins/armory.ts`, score race 150 s): the menu's CHALLENGE button (shown when the page says
  `{armoryOnline}`) posts `{armory: "challenge"}`; the page opens the online card, and when the race starts sends `{armoryDuel:
  {seed}}`: the frame stashes the player's hand and ammo, gives both players the loaner `DUEL_T` 8 against mission 15's size
  (`DUEL_M`, crew from `missionPlan(15, seed)`), pays no coins and saves nothing, and posts `{armory: "duel", kills, heads, hp,
  done}` after every kill and at the end. The table only lets the counts grow (≤ 15 crew, ≤ 2.5 kills a second) and scores
  `armoryScore` (100 a kill, +50 a headshot, a clear adds 3 a point of health and up to 600 for speed). `{armoryDuelStop}` gives the
  armory back. Test: `/home/claude/rec/duel.py <locale> <w> <h>` (the frame alone, public/ served on 8798: menu, armory, a duel).
- No Daily (a fixed mission list makes one a repeat).

## Rift Patrol (light-gun rail shooter, playtest, 30 Nov 2026)
`src/games/riftpatrol/` (id `riftpatrol`, /games/rift-patrol/ in every language, `playtest: true`, `indexIn: ["en"]`, genre `shooting`).
Shoaib's brief: like the arcade cop shooters but our own story (rifts over the city, monsters pour through, you patrol), the camera
on rails is the show, no gun on screen, monsters only (no people), a Virtua Cop lock-on, two maps that last a while, then Endless.
Single player only (no dailies or challenges; an exception to the online rule). Free assets only: Quaternius Bestiary Standard Imp
(QAL; the only monster, recoloured in code: red imp, ash claw, violet caster, ember brute, tide imp; the kings are it scaled up with
horns made in code), Universal Animation Library (CC0), Kenney Retro Urban Kit + Retro PSX Shipyard Kit + GGBot PSX cars + SBS Tiny
Texture Pack 2 (CC0). Look: "a step above full pixel": 300–360 px tall render, nearest filtering, anisotropy 8 (the maps' 64 px tiling
textures went flat without it), Lambert materials keep the files' colour factors, fog.
- Maps (30 Nov 2026, Shoaib: "the round ends too quickly, not many places to go"): `public/riftpatrol/downtown.glb` (dusk, 14 stops:
  South Street, crossroads, plaza, back alley, car park, Main Avenue, Civic Square, the Brute King) and `harbour.glb` (night, 13 stops:
  dock gate, quay, container yard, warehouse inside, shore road, pier, the Deep King over the sea). Built in Blender on Shoaib's PC by
  `Downloads\fps 2\_work\scripts\city_v8.py` (MAP=downtown|harbour: a PAINTED GRID, one cell = 3.5 m, cell (i, j) centre = (i*S,
  j*S); rectangles of road/pavement/plaza/alley/quay/hall/pier are painted, every empty cell within 3 of a walkable one becomes a
  building with Kenney facades facing the open side, heights per 3×3 chunk; props, cars, containers by list) and exported by
  `export_maps6.py` (joins everything; every mesh must have ONE uv layer named UVMap first or the Kenney pieces lose their UVs),
  then packed in the cloud by `/home/claude/rp_tools/pack.mjs <in> <out> downtown.glb,harbour.glb` (dedup + join per material, lamp
  emission kept). Copies of the scripts: rp_tools/city.py. `<map>_plan.json` (export\) has the grid, cars and props for planning.
  Downtown loads with the imp behind the start screen; the harbour loads after and is compiled hidden.
- `play/level.ts`: `MAPS` (rifts, stops, boss, look per map). Rifts never sit behind a car or a container: the line from each rift to
  the marks it feeds is clear. Stop `turn` degrees: 0 faces south (−y), 90 east, −90 west. `endlessWave(stop, n, rnd)` makes a wave
  from a stop's own marks and rifts. Free-camera checks: `/home/claude/rp_tools/look.py out.png "cx,cy,cz;lx,ly,lz" …` (MAP=1 for the
  harbour; the harness's `__rp.show(i)`), `bot.py <w> <h> <out> <skill> story|endless <secs>`.
- `play/game.ts`: stop flow goStop → beginStop → fight → stopClear (kill-cam, rifts seal, bonus) → next stop → boss. The punch-in
  (Shoaib, 30 Nov: "zoom in on that monster, a little slo-mo, then zoom out and onto the next"): when a sight starts closing, the unit
  joins `focusQ`; one at a time the camera swings 80% of the way onto it and the lens closes in by distance (`FOCUS_S` 0.8 s, time at
  `FOCUS_SLOW` 0.42), then lets go. Monsters stand 9–16 m off; an imp past 9 m throws a rock (shootable, arcs) instead of leaping, a
  leap's length grows with distance. A king's death in Story Map 1 (and every king in Endless) keeps his rift open: `jump()` walks the
  camera into it, white-out, `showMap` swaps the world, fog, sky and lights (no new lights: nothing recompiles), lives refill (Endless
  +1). Story ends at the Deep King. Endless: a wave per stop, more and faster monsters, tougher (`1 + wave*0.07` hp), shorter locks;
  every third wave a perk (damage +35%, reload ×0.85, a life every ninth). Boards: `riftpatrol-solo` (story score), `riftpatrol-endless`
  (`board` = wave reached; tab ∞ Endless). Sounds `public/riftpatrol/snd/*.mp3` (ElevenLabs, see SOURCE.txt), synth fallback.
- Page `RiftPatrol.tsx`: start screen with PLAY (story) and ENDLESS, floating HUD (area or wave · area, boss bar with the map's king),
  end card in the game's own colours (the shell's share button, XP line and See the board are restyled in riftpatrol.module.css).
  Phones play sideways. Harness: `npx esbuild /home/claude/rp_tools/entry.ts --bundle --outfile=/tmp/rph/b.js --format=iife
  --alias:@=./src`, serve /tmp/rph on 8795 (it links /riftpatrol and /fonts).
- Next: the per-market SEO check before it leaves playtest; translate the page guides' new lines (only English names the Harbour).

## Street Football (playtest, 28 Nov 2026; Play + floating HUD 29 Nov 2026)
`src/games/streetfootball/` (id `streetfootball`, `playtest: true`, genre sports). A 1v1 3D kickabout in a brick warehouse (Shoaib's playtest
artifact 667041fe…); the big-head kafa topu version and a full STADIUM football game come later. `play/game.js` (plain JS, `mountStreet(root,
host)`, three.js via import() behind the start screen): court, Tripo/Mixamo players (`public/streetfootball/`, SOURCE.txt; red you / teal the
other side), ball, the Hops brain (`hops()`, `AIL`), kicks/volleys/headers/slides/bicycle kicks, the Super bar, fouls (2nd yellow, 3rd red = a
free goal). Inputs are latched. Test hooks `window.__st` (sim, endNow, running, score, ball, P, opt) with `__GL_TEST__`.
- No Hops in the HUD (Shoaib, 29 Nov 2026: redundant, no Teach me in a match). HUD (Shoaib approved the mockup "Street Football: HUD and screens", artifact 630d46db…, 29 Nov 2026: "like Rooftop Scramble and Ragdoll
  Ruckus", no bar or side panel): round glass buttons (Menu + Hops' face top left, AudioMenu + full screen top right), the slanted scoreboard
  top middle (red You plate, chalk scores, ink clock, teal opponent plate with a flag and cards), two 10-segment Super bars low in the corners
  (sun glow when full), keys line for the first 8 s (`keysOn`), GOAL! as a sun stencil. Phones: thumb pads (◀ ▶ left; big Kick with Slide/
  Head/Jump round it right), thin Super strips under the scoreboard. No DndEye (floating HUD). Behind the start screen Hops' brain plays BOTH
  sides, muted (`idleCam`: `out()` is silent, no cards or toasts, goals just reset).
- Play (Shoaib, 29 Nov 2026): no difficulty, no match length, no same-device mode ("impossible on phone"). Play = "Finding your opponent…"
  (`findMs` 1.4–3.6 s, also covers loading) → "Opponent found" (flag, name, level) → a 90-s match vs a rival played by Hops' brain at Normal
  who looks like any other player: `newRival` (rivals.ts) draws from the tables' filler pool (`src/games/shared/persona.ts`, shared with
  tables/src/persona.ts), a new one every Play, the same one on Rematch. Its matches go to the ONLINE board: `finishVs(…, "online")`, and the
  browser may post mode online only for `browserOnline` games (boardGames.ts; account.ts `afterGame`, API score POST `BOT_ONLINE`). Board tabs:
  Online only (`BOARD_TABS.streetfootball = []`). A guest's first finished match of a visit fires `gl-online-signup`.
- Start screen (`.start`, sized from the box with container units): logo top left with a Controls chip, the friend ticket under the round
  buttons (a private table made AS THE PAGE OPENS, `table.ready(2)`, crawlers get "Get a code"; swapped after `REMAKE_MS`), one big Play
  bottom right. Menu mid-match pauses and lays it over the match with a ✕. End screen `fullTime()`: no card, the result over the dimmed court
  (tape, scoreboard, stat tiles you red / them teal, XP, Rematch / New opponent / Menu / share); phones on their side get a smaller size.
- Online 1v1 with a friend: live plugin `tables/src/plugins/streetfootball.ts` (hz 0, relay; friendsOnly, no table fillers): seat 0 runs the
  match and sends state ~30/s, seat 1 sends its keys as counters; score, cards and clock are the host's.
  Latency (4 Dec 2026, Shoaib: "one player always gets the jitter and lag spikes": the guest): `net` in play/game.js. Each side
  measures the round trip by echoing the other's send time (`pt` out, `e: [pt, held]` back; no clocks), the guest moves the host's
  ball and player on by half a trip (`ahead()`, capped 250 ms) before easing in, and the guest's own touches are its own: a fresh
  touch (`guestTouch`: ball.last 1 and noHit rose) goes out at once as `kb` + `ks`; the host takes it within 3 m of its ball, moved on
  by the trip, eats the guest's pending presses so they don't kick twice, and acks with `ak`; the guest keeps its own ball until that
  ack (or `kUntil`). `__st.net` in tests. The start screen's friend ticket sits under the round buttons (`--trb`, measured from `.tr`
  by StreetFootball.tsx), or under Controls when the box is ≤1060 px wide; Play and the ticket keep clear of the notch.
- SEO (Ahrefs, Wojciech workspace, 29 Nov 2026; Shoaib: gather the audience for the stadium game): the street-football names have
  no searches of their own (US 300; FR "foot de rue" is the cartoon Foot 2 Rue; BR "x1 futebol" the real sport), so en is
  /games/1v1-soccer/ on "1 on 1 soccer" 1.9K KD 0 + "1v1 soccer" 800 KD 0 (old /games/street-football/ 301s), and every other
  market's title (`gameSeo.streetfootball`) leads with its head term (JP サッカーゲーム 40K KD 1, TR futbol oyunları 15K KD 0, IT giochi
  di calcio 4.3K KD 3, SE fotbollsspel 1.1K KD 0, PL gry piłkarskie 900 KD 0, KR 축구게임 1.1K KD 3 …; table in games.ts). Indexed in
  all 12. Other slugs stay on the street names: when the stadium game ships, a football hub takes the head-term ADDRESSES and the
  head terms move there by title. Saved for the big-head version: head soccer 38K KD 25, kafa topu 7.3K KD 1 (both game brands:
  don't name a page after them), football heads 450 KD 5, cabezones 800 KD 2. Penalty terms belong to Penalty Shootout.
- Tests `/home/claude/tests/sf/play2.py <base> pc|ph` (Play → finding → match → end → Rematch keeps the rival → Menu), `net.py` (wrangler dev
  8788 + pages dev 8790: friend's code, both running, a goal syncs, both end cards), `cover.py`.

## Football Grid (football tic tac toe, 29 Nov 2026)
`src/games/footballgrid/` (id `footballgrid`, en /games/football-tic-tac-toe/, de fussball-tic-tac-toe, pt jogo-da-velha-futebol, fr morpion-foot,
es tres-en-raya-futbol, it tris-calcio, others football-grid; `indexIn` en/de/pt/fr (es 800, it 700 are under 900); Ahrefs in games.ts and the
project doc gamelake-football-opportunities; genre sports). Built to the approved canvas "Football Grid: looks and screens"
(https://claude.ai/artifact/2w9riGpGnXD9G9eTu5fsoS, round 3): club badges in kit colours (`kits.ts`, no crests), feats dark with a trophy,
round flags (`/flags/<cc>.svg`; England, Scotland, Wales drawn in the page), a named square = shirt + pick rate over a full-width name plate
(surname, particles kept: "ter Stegen"; long words shrink by `--fit`, never under 12 px; tap a named daily square for the full name).
Own frame: no bar, round buttons on the pitch (back in a match, sound, full screen; the frame's exit goes to a hidden `data-player-tools`
slot), no music. ONE fluid layout from container queries on `.fg`: phones stack (bar, title, grid, panel; naming = a sheet over the
keyboard), anything ≥ 1.2× wider than tall puts the grid left (sized from the height, cells ≤ 210 px) and the panel right (naming in it).
- Data `public/footballgrid/players.json` (+ `names.ja.json`/`names.ko.json`, local names for search): GENERATED by the data script
  (`/home/claude/fgdata/tools/build.py`, saved in the project doc `claude/footballgrid-data.md`) from a fetch run on Shoaib's PC
  (Blender's Python, `Documents\GameLake\fgrid`: the sandbox can't reach Wikidata): Wikidata (CC0) players who were in any of 48 clubs
  (P54 with EVERY rank: `wdt:` only gives the preferred, current club), country for sport P1532 or a single citizenship P27, plus
  Wikipedia's World Cup / Champions League winner categories (facts only). Rows most-known first: [name, birth year, countries, clubs, feats].
  Names carrying the banned country word or pig words are dropped (Schweinsteiger stays: the release check only WARNs on it). Rebuilding the
  data changes every grid and every pick index: only with the daily moved to a fresh `DAILY_FROM` day.
- `engine.ts` (pure, shared with the table): `prepare` (sets per category), `makeGrid(seed)` keeps a grid only if every square has
  ≥ `MIN_ANSWERS` answers among the `KNOWN` 5000 best known (daily +1), `search` (prefix of any word, diacritics folded), the daily
  (`DAILY_GUESSES` 12 for 9 squares, `DAILY_HINTS` 2: birth year + first letters; a hinted square makes the run practice), and the match
  (`matchGuess`: a wrong name or a pass gives the turn away, three in a row wins, a full grid or `MAX_MISSES` 6 misses in a row = most
  squares; `botGuess` takes win/block/middle and names a well-known answer 78% of the time).
- Rarity: D1 `fgrid_picks` (day, cell, p, n; counts only, no people), GET/POST `/api/fgrid` (12 posts an IP a day, edge-cached 60 s).
  The page blends the counts with a prior from how well known each answer is (`PRIOR` 12), so the first players don't all read 100%.
  Rarity score = the sum of the squares' % (100 a missed square), lower is better; the board stores 1000 − rarity (`scoreGames`).
- PLAY A MATCH: "Finding your opponent…" then a rival from `newRival` (Street Football's persona pool), a fresh grid, 20 s a turn; wins go
  to the Online board (`browserOnline`). Play a friend = the online card (turn plugin `tables/src/plugins/footballgrid.ts`, imports the same
  players.json and judges every name; `turnS` 25; fillers name players through `bot`). Hops only gives the daily's hints.
- Tests `/home/claude/tests/fg/play.py ph|pc` (out/ on 8791: a wrong name, nine right ones, the popover, a match to the end card; test hook
  `window.__fg` with `__GL_TEST__`), `net.py` (wrangler dev 8788 + pages dev 8790: invite, join, a whole match on both screens).
  Grid checks `/home/claude/fgdata/sim/grids.ts`. Cover `/home/claude/fgdata/cover/make.py` (the canvas generator's board).

## Guess the Footballer (29 Nov 2026)
`src/games/guessfootballer/` (id `guessfootballer`; en /games/guess-the-footballer/, es adivina-el-jugador, pt adivinhe-o-jogador, tr futbolcu-bilme-oyunu,
local names/slugs elsewhere; `indexIn` en/es/pt/tr; Ahrefs in games.ts: UK guess the footballer 5.6K KD 0, ES adivina el jugador 3.3K, BR 1.5K, TR
1.5K; US "football wordle" 5.6K is another game's brand, never in a name or slug). Shoaib turned down look A ("repetitive") and approved look B
"Scout File" of the canvas "Guess the Footballer: looks and screens" (https://claude.ai/artifact/2hFTKvo2op6PjY72suAjkD) with its contrast fixed:
a cream scout file (paper clip, red stamp "N OF 8 LEFT" / green "CASE CLOSED") on a navy desk, Archivo + IBM Plex Mono self-hosted
(`/fonts/guessfootballer.css`). Own frame, no music, own paper sounds (`audio.ts`). Phones stack (file, search with results popping up over the
file, hint + PLAY A MATCH); a container ≥ 760 px and wider than tall puts the file left and a 400 px column right (search + results, hint, legend
paper, PLAY A MATCH).
- `engine.ts` (pure, shared with the table): 8 guesses (`GUESSES`), five clues per guess (`clue`: nation y / c = same confederation; league y/x;
  club y = current, c = a club of his past (`Row[6]`); position y/x; born y / c within 2 years, `dir` = answer born later (1) or earlier (-1)),
  `dailyAnswer` (shuffled walk per lap over the 260 best known, from `DAILY_FROM` 2026-11-29), `seededAnswer` (top 420), `hintOf` (Hops: shirt
  number, then first letter of the shirt name; a hinted daily is practice), `botGuess` (a fan following the clues, fame-weighted, skill),
  `matchWinner`. The page's `decide` ends a match early once nobody can catch up.
- Data: `public/guessfootballer/players.json` (+ `names.ja/ko.json`, SOURCE.txt) is GENERATED from Wikidata (CC0) by a fetch that runs in the
  built-in browser on query.wikidata.org (the sandbox can't reach Wikidata; Blender's Python on Shoaib's PC timed out) and `build.py`; both are in
  the project doc `claude/guessfootballer-data.md`. Clubs = the 96 of the 2026–27 big-five seasons (`clubs2627.json` on the PC in
  `Documents\GameLake\gtf`). Home nations EN/SC/WA/NIR (names in `HOME`). Rebuilding the data changes every daily: only with a new `DAILY_FROM`.
- Modes: Daily (one a day, `gl-gtf-daily-<day>`, board `guessfootballer-daily` = (9 − guesses) × 100), Unlimited (practice), PLAY A MATCH (persona
  rival from `newRival`, same mystery player, rival guesses every 6–15 s; counts on the Online board via `browserOnline`), Play a friend = race
  plugin `tables/src/plugins/guessfootballer.ts` (score race 300 s: the table holds the answer and returns each clue; score `gfScore` = fewer
  guesses, then quicker; ≥ 700 ms a guess).
- Tests `/home/claude/tests/gtf/play.py pc|ph` (out/ on 8791: two wrong names, the answer from `__gf.answer()`, then a match to the end card),
  `net.py` (wrangler dev 8788 + pages dev 8790, two browsers). Cover drawn by `cover.html` (in the data doc). Guide how-to-play-guess-the-footballer.

## Football Bingo and Football Quiz (29 Nov 2026)
Built to the approved canvas "Football Bingo and Quiz" (https://claude.ai/artifact/Xz7aNpWLGHVNnStNP8q13x; Shoaib: "Build as you show me
the mockups"): Bingo = look "Floodlit Album" (artboards Bingo2_Phone / Bingo2_PC), Quiz = look "Twilight Shootout" (Quiz2_Phone /
Quiz2_PC). Both open straight on today's game (no start card), own frame (GameShell `edge noCoach noAudio noMusic hopInside hideModes
stats={null}`), own sounds, no music, phones stack, a container ≥ 900 px and wider than tall takes the PC artboard. Both use Guess the
Footballer's players.json; `public/footballbingo/feats.json` adds the World Cup / Champions League bits (Football Grid's list, joined by
name; -1 = unknown, never dealt or asked; SOURCE.txt). PLAY A MATCH = a persona rival (`newRival`), Online board (`browserOnline`);
Play a friend = score-race plugins. Fonts self-hosted (`/fonts/footballbingo.css` Anton + Chakra Petch, `/fonts/footballquiz.css` Teko +
Rubik). Covers drawn from `/home/claude/fbtools/cover/` (bingo.html, quiz.html, shot.py: served from public/ so the fonts load).
- Bingo (`src/games/footballbingo/`, id `footballbingo`, en /games/football-bingo/, `indexIn` en: UK football bingo 27K KD 17):
  `engine.ts` (pure, shared with the table): a page of 16 slots (6 clubs with 12+ of the best-known 420 players, 4 countries, a
  league, 2 positions, a decade, 2 trophies) and a pack of 24 from the seed (`deal`: every slot gets a player of its own, then 8 more
  who fit something). `fits`: club = now or before, league = now. 7 s a sticker (`CALL_MS`), wrong slot = a life (3) and the sticker
  stays, too slow = back to the bottom of the pack once, gone the second time; 2 swaps; streak multiplier to x5; a full page scores
  300 a life left. `botStep` = the rival / Hops (a bot at skill 0.86 fills ~60% of pages: `/tmp/bsim.ts` style).
  Page: drag the foil sticker onto a slot (pointer capture + elementFromPoint on `[data-slot]`) or tap a slot; Space swaps. Daily
  `gl-fbingo-daily-<day>` = the steps (opening the pack counts), board `footballbingo-daily` = score. Online: race plugin
  `tables/src/plugins/footballbingo.ts` (pub = the deal; the browser sends each step; the table replays, refuses puts under 250 ms
  apart and a "late" before its sticker's 7 s; score `bingoScore`: full page first, else slots, then score; 420 s).
- Quiz (`src/games/footballquiz/`, id `footballquiz`, en /games/football-quiz/, `indexIn` en fr de it pt es nl): `engine.ts`
  `questions(pre, seed, n)` (kinds club / nation / league / pos / plays / oldest / wc / cl, four answers, never the same subject twice),
  `kick` (5 each then sudden death, decided as soon as nobody can catch up), `botAnswer` (the rival's chance per kind and 2.2–6.4 s).
  Your kick: 8 s (`SHOT_MS`), right = goal. Their kick: you save it by answering right before their answer lands; a wrong answer
  doesn't stop them. Daily = 10 kicks vs the keeper (`gl-fquiz-daily-<day>` = picks), board `footballquiz-daily` = goals × 100.
  Online: race plugin `tables/src/plugins/footballquiz.ts` (the answers stay on the table, pub = questions without `right`; `{i, pick}`
  in order, ≥ 500 ms apart, -1 only after the kick's clock; the view's `res` tells the page goal or saved; score `fqScore`; 180 s).
- Tests: `/home/claude/tests/fb/play.py ph|pc` (Bingo daily with a drag, then a match, to the end cards; `window.__fb.fit()`),
  `quiz.py ph|pc` (daily 10 kicks, then a match; `window.__fq.right()`), `/home/claude/fbtools/plugsim.ts` (both plugins).
  Guides: page guides in 12, en how-to-play-football-bingo and how-to-play-football-quiz; en football-quiz-questions (UK 5.4K KD 9;
  Shoaib, 29 Nov 2026: a quiz guide is fine where the traffic is real).
Phones (29 Nov 2026, Shoaib: landscape broke their layouts): Football Grid, Guess the Footballer, Football Bingo and Football Quiz are in
`UPRIGHT` and square their corners on the page (`[data-bleed]` rule at the end of each module.css), edge to edge.

## Goalkeeper (29 Nov 2026)
`src/games/goalkeeper/` (id `goalkeeper`, en /games/goalkeeper-game/ on US goalkeeper games 1.1K KD 2; `indexIn: ["en"]`, local names and slugs
elsewhere; genre sports, in the football hub's `FOOTBALL_IDS` + `PITCH_IDS`). Built to the approved canvas "Goalkeeper: screens and HUD"
(https://claude.ai/artifact/Qp3USY59L9Cb92divpy2dW, look "Last Line": rainy floodlit night, keeper orange #ff8a2a, the other side sky
#7fd6ff, Barlow Condensed from /fonts/rooftop.css). Shoaib: single player, not a clone of Penalty Shootout, no celebrations (focus on
the mechanics and accuracy), keeper wears no. 1, shooter a red shirt, different hair colours, use every keeper animation.
- Characters: Shoaib's Tripo models + Mixamo clips, built in Blender on his PC (`Downloads\GOALIE GAME\build\tools\build_char.py`,
  globals WHO/BASE/OUT: clips merged as NLA tracks, scale/location fcurves cleaned (Hips keeps location), shirt hue recoloured, the
  "1" ray-cast-painted onto the texture, hair as a vertex attribute `_HAIR` the shader tints) → `npx @gltf-transform/cli@4 resample`
  + `meshopt` → `public/goalkeeper/keeper.glb` / `kicker.glb` (SOURCE.txt). The rig has no Middle finger bones (Index/Ring/Thumb).
  Keeper clips: idle, step, catch, diveR, diveL, lowL, lowR, scoop, miss (a high jump), defeat; shooter: idle, backL/backR (backward
  jogs), jogstrike (2 strides + laces, Mixamo "Strike Foward Jog"), penalty (longer run-up + side-foot, "Soccer Penalty Kick"),
  pass (unused). Both strike clips carry their OWN run-up: play one of them from the mark (29 Nov 2026 fix: the old code played a
  strike clip as the "run" and then another strike, so he kicked air, ran again and kicked). The backward jog moves the root at the
  clip's own speed (measured per loop), never a made-up speed (that was the glide). Builder now `build_char_v2.py`: 2048 px
  textures, the number projected in the T-pose between the shoulder blades (the old one sat in his shorts). Check clips with the
  clip viewer `/home/claude/gk/clip/` (sheet.py, back.py) before wiring them.
- `engine.ts` (pure, shared with the table): `shotFor(seed, n)` (kinds power/place/curl/trick/poach/long, harder with n; `solve`
  finds the launch so the flight with drag, Magnus and knuckle wobble crosses at `aim`; `tell`/`honest` = where his hips point),
  `fly`, `frame` (posts, bar, net), `passAt(shot, z)` (where/when it crosses a plane in front of the line), `contact` (capsules from
  the keeper's bones: two gloves together or a scoop/catch hold it; otherwise a push bent towards the pitch (palms face out), a
  fingertip steers it round the post/over the bar), `record`/`pointsFor` (100 a save, +30 held, +50 fingertip, +50 top corner,
  streak ×1–×5), `rivalRun` (the persona rival's run on the same shots, skill from his level). Fair play: shots from seed + number only.
- `play/` (three.js, `import()` after the start card): `stadium.ts` (pitch shader, goal + net with bulge, LED boards with the
  game's name, stands with an instanced crowd, floodlights, rain), `actor.ts` (glb + mixer + hair tint), `keeper.ts` (measures each
  clip's reach on load; `planFor(x, y)` picks the clip and bends it with an `aim` group (roll/dx/dy/dz) so the gloves reach the point
  at full stretch; `capture` builds the body capsules each frame), `kicker.ts` (walks back, waits, runs up with the hips' tell,
  strikes on the clip's fastest toe frame), `game.ts` (`mountGoalkeeper(canvas, host)`: input, ball sub-steps at 480 Hz, verdicts,
  attract mode behind the start screen, `teach` ring, `pause`, test hooks `__gk` and `diveTo`/`auto`).
- Aim assist (29 Nov 2026, Shoaib: "you go past the ball"): a swipe or key sends him that way and `snap` in game.ts aims his gloves
  at where the ball will really be when it's on that side (within 55 degrees of his line or 1.4 m of the point); a wrong side stays
  wrong. After the strike, with time to spare he waits and goes so he meets the ball (going at once on slow balls landed him before
  it arrived). After full stretch a dive is held to 0.25 m past where he met the ball. Check with `/home/claude/gk/view/swipe.py
  <seed> 0 20 <reaction s>` (a player swiping the right way: 20/16/13 of 20 at 0.15/0.25/0.35 s).
- Holding and solidity (29 Nov 2026, Shoaib: "shows the grab but the ball bounces off", "the ball phased through him"): a dive, low
  save or jump that meets the ball with a palm under `HOLD` holds it (`contact` → grab with `side`/`both`); `Keeper.grip` keeps the ball
  at that spot in that glove's own frame through the landing. Body capsules (`PARTS`) are measured off the skin (80% inside). A ball off
  his body, arms or palms never carries on towards the goal (only fingertips do), and inside the 50 ms after a touch, or after the
  verdict, `contact(..., quiet)` still keeps it out of him. Check with `/home/claude/gk/phase/phase.py <seed> <from> <to> <reaction>
  <aim error> [fps]` (closest the ball centre gets to his skin; a goal under ~0.07 = through him).
- Every shot from the penalty spot, both players on their spots (Shoaib, 29 Nov 2026: no jog back and no keeper shuffle between
  shots; the kinds differ in pace, spin, height and target). `Kicker.setup` puts him standing at his mark (phase "wait"), `Keeper.reset`
  sets the keeper on his spot. After the strike the shooter stays where his follow-through left him (`cancelTo`). Two-handed catches
  hold the ball between the palms (`Keeper.palm`), a one-handed dive grab in that glove. `/home/claude/gk/view/kdbg.py` prints hip
  jumps over 0.13 m a frame (should print none).
- Camera, page and start screen (30 Nov 2026, Shoaib approved the screenshots): `CAM` (0, 4.2, 6.6), centred on the goal, looking at
  (0, 1, -11), 68° across; wide short frames (phones on their side, vertical fov clamped to 38°) tilt down in `resize()` so the frame's
  bottom stays `FEET_DEG` 36° under the camera's level (the keeper's boots are ~31°). On a computer's game page the box is as tall as
  the covers column beside it (`useSideHeight` in src/games/shared/, reads GameView's `[data-game-side]`; any game can use it). Play is
  a slanted sports button bottom right (`.go`, like Street Football's), Daily save / Play a friend a compact row bottom left; Menu's ✕
  sits in the row with sound and full screen, and the HUD is hidden under the start screen. No shooter card during play (Shoaib: it
  took space and said nothing). The ball's streak fades `TRAIL_S` 0.16 s behind the ball (`fadeTrail`), never left on the pitch.
  Players have a cool floodlight rim (actor.ts), the grass is less saturated and wetter.
- Sounds (30 Nov 2026, Shoaib: "use ElevenLabs"): recordings in `public/goalkeeper/snd/` (SOURCE.txt), generated on GameLake's
  ElevenLabs account in the built-in browser (the page's blob audio saved with an <a download> to Downloads, staged, cut and levelled
  with ffmpeg); `audio.ts` loads them on the first sound asked for once Sound is on and falls back to the synth until they're in;
  `ambience.mp3` is a 10 s loop. Whistle at kick-off and full time.
- Timing rule (the heart of the game): a dive chosen BEFORE the strike is queued and starts when the ball is struck, timed to meet
  it at the gloves' plane (a read of the run-up; a wrong read is still wrong); after the strike he goes at once, up to ~40% quicker
  when the ball is already close, never more. Check with `/home/claude/gk/view/human.py <seed> <from> <to> <reaction s> <aim error m>`
  (viewer: esbuild `/home/claude/gk/view/entry.ts` into public/_gkview, NEVER commit it; serve public/ on 8792): a 0.15 s reaction
  saves ~65%, 0.25 s ~50%, 0.35 s ~30%; `batch.py` (the perfect reader, ~70%), `seq2.py` (contact sheets of one shot).
- Page `Goalkeeper.tsx`: start screen (PLAY = persona rival from `newRival`, Online board via `browserOnline`; Daily save = 15 shots
  from `gk-daily-<day>`, one go, board `goalkeeper-daily` = points, Hops' ring (the only help, daily only) makes it practice; Play a
  friend = race plugin `tables/src/plugins/goalkeeper.ts`: same seed for both, the table scores the verdicts it gets in order, ≥2.4 s a
  shot), HUD over the pitch (Menu, Hops in the daily, AudioMenu Sound only, full screen, scoreboard YOU | SHOT | rival, goals left,
  streak, shooter card with his kind and tell line), save/goal pop-ups, full-time card. Phones play sideways only (`TurnSideways`
  from the first screen; Play goes full screen landscape). Own sounds `audio.ts` (crowd and rain bed `ambience`), no music.
- Tests `/home/claude/tests/gk/play.py pc|ph [daily]` (out/ on 8791; `__gkp.api().auto(true)` keeps goal). Cover = a frame of the
  real scene (`/home/claude/gk/view/cover.py t0 5 73`, crop + grade). Guide how-to-play-goalkeeper (en), page guides in 12.

## Penalty Shootout (23 Nov 2026)
`src/games/penalty/` (id `penalty`, /games/penalty-kick/; slugs on each market's term, Ahrefs in games.ts and the project doc
gamelake-penalty-shootout: US penalty kick online 17K, es/fr/it penalty-shoot-out (13K/12K/5.9K, a term shared with a casino game: the page
guides' FAQ says there is no money), de elfmeterschiessen 3.5K, ja pk-sen (PK戦 1.7K), tr penalti-oyunu, pt jogo-de-penalti, nl penalty).
3D "Floodlit Final": `engine.ts` (flight, keeper reach, bots, rules; shared with the LIVE plugin `tables/src/plugins/penalty.ts`, 23 Nov 2026,
Shoaib: "both see the updates in real time": the shooter swipes in 15 s, the table sets the strike 1.7 s ahead (`strikeAt`) and both
screens time the run-up so the foot meets the ball then; the shot reaches the keeper's page 0.4 s before the strike (`{k:"shot"}`);
the keeper dives live and sends `e` = ms from the strike on HIS screen, kept by the table (clamped like karuta, `MAX_LAG_MS` 450)
and relayed at once to the shooter (`{k:"dive"}`); the table judges at the line + 450 ms and its word stands (`reconcile`); a
person's run-up is neutral (`HUMAN_RUN`), Hops' has his tells. Pages convert table times with the smallest clock gap seen
(`skewMin` in Penalty.tsx, live messages carry `now`); online frames aren't capped at 50 ms so a slow phone keeps time.
Tests `/home/claude/tools/penalty/livesim.ts <lag>`, `/home/claude/tests/penalty/livenet2.py` (two browsers, `pk.ol()` timing log:
strikes agreed within 5–64 ms)), `play/game.ts` (the three.js game mounted into one element by `mountPenalty(root, host)`: HUD from
`play/hud.ts`, words from `strings.ts` passed in as `host.t`, test hooks `window.pk`), `play/actor.ts` (Tripo/Mixamo kicker and keeper,
kit recoloured in the shader: you white no. 11, the other side black no. 7, keepers no. 1), `play/stadium.ts` (indoor arena, boards read
the game's name in the page's language + GAMELAKE.COM), `play/ball.ts`, `play/audio.ts` (shared sfx switch). Speed budgets: the start card
is plain React in `Penalty.tsx` (on the page from the first paint), the 3D import starts on mount, Kick off fills with what has arrived
(`useLoadProgress`, art in `ART`), a press before it's ready is kept (`queued`); graphics level before play (`tierFor("gl-penalty-q")`:
0 no shadows at 1×, 1 plain shadows at ≤ 1.5×, 2 soft at ≤ 2×), `compileAsync` behind the start card, the frame watch only lowers the
resolution and saves a lower level (`host.slow`); phones load half-size turf (`phoneTex.ts`). Swipe: only the last flick counts
(`lastStroke`), a still finger doesn't shoot; curl from the bend of the middle of the swipe; Chip / Shift lobs. End card = GameShell
`end` + `floodEnd` (kick grid from `EndInfo`), boards easy/medium/hard (`finishVs`, Teach me = practice) + online. The HUD's corner
buttons: Menu, Hops' face (Teach me; just the face tile, `.ib.face`, no ring), the shared AudioMenu (portalled into `[data-pk=audio]`, music gameMusic `penalty`), full screen.
Upright only on phones (`UPRIGHT`). Cover = Striker's view, a render of the real scene (`/home/claude/tests/penalty/cover.py` + a grade),
guide how-to-play-penalty-shootout (diagram kind `penalty`, `PenaltyDiagram.tsx`). Tests `/home/claude/tests/penalty/launch.py pc|ph`
(start card to the end card), `net.py` (two browsers on wrangler dev + pages dev). Not built yet: Daily Shootout, 2 players on one phone.

## Game page loading card (23 Nov 2026)
Shoaib picked option A of the canvas "Game loading states" (https://claude.ai/artifact/2qefJ8rg9g7QamUvEp3oSG): `GameLoading.tsx` sits after
the game inside `.wrap` (display: contents) in GameBody. The box is there at the game's size from the first paint (no jump when a 3D
game arrives): the cover blurred, its tile, the name, a bar from `useLoadProgress({ game, all: true })` and the first How to play line.
It hides itself (CSS `:has` + a MutationObserver) the moment the game puts anything on the page, so games drawn on the server never show
it, and the card fades in after 0.3 s so quick games never flash it.
Skeleton light and empty boxes (23 Nov 2026, Shoaib: "like Poki, light phasing diagonally until the page loads"; "sometimes only the
title shows, then the game pops up"): a soft diagonal light sweeps across the loading box from the first paint (`.sweep`), and game
thumbnails (`.thumb`, `.rowThumb` marked `data-thumb`) shimmer until their picture is in (`thumbScript` in earlyTap.ts, one capturing
load/error listener in <head>, sets `data-in`). 21 games render nothing on the server until the browser deals them (a seed, the saved
level: 2048, the patience games, Mahjong, Word Guess, Crossword, the couples decks …): their placeholder carries `data-gl-wait`, so the
loading card stays up over it instead of an empty dark box. A new game that has to wait for the browser returns
`<div data-gl-wait="" style={{ minHeight }} />`, never a bare div.
The old standard frame is gone (24 Nov 2026, Shoaib: games showed the old round switch, then swapped in their own bar; every
GameShell call passes `room`, `velvet` or `hopInside`): PlayerFrame draws its own button only in full screen (the exit, in the
game's `data-player-tools` slot or fixed top right) and in the app; on the page only a `data-page-tools` slot (Rooftop) gets one.
A game asks for full screen with `gl-want-full` (Ruckus's own button does), never by clicking `[data-full-toggle]` on the page.
GameShell's old Hops line (Hops, level, XP bar) and `HopFold` were deleted with it.

## Hard rule: loading you can see, for every game (Shoaib, 23 Nov 2026)
Until the whole game is on the player's device they see it loading; nothing ever looks ready while taps go nowhere, and nothing pops
into an empty gap. Every new game (and every revamp) ships with all four:
1. **The loading card** (`GameLoading.tsx`) covers the box until the game renders. A game that draws nothing on the server returns
   `<div data-gl-wait="" style={{ minHeight }} />` while it waits, never a bare div.
2. **The Play button fills with real progress.** Start-card Play buttons carry `data-gl-play` (CozyStart and RoomFrame already do):
   until GameShell is live in the browser (`data-gl-live` on its root) the button fills from `--gl-load` on <html>, written from <head>
   by `loadScript` (earlyTap.ts: the page's own script files that have arrived; no React code runs before hydration).
   GameShell marks GameView's `<main data-gl-game>` live too (4 Dec 2026: without it the fill and `position: relative` stayed on
   every Play button for good, and pulled Street Football's corner Play onto the left edge); the rule is in `:where()`, so a
   game's own Play placement always wins.
   Data a game loads after that (pictures, word banks, levels, 3D scenes) keeps it filling: CozyStart `loading={ready ? null :
   (useLoadProgress({ game: "<id>", on: !ready }) ?? 0.06)}`; own start cards use `.gl-fill` + `--p` (Pool, Rooftop, Drift, Penalty).
3. **A press before it's ready is kept** and plays the moment it is (Color by Number's `queued`, Stop!'s `loadBank().then(begin)`,
   Pool's `queued`); the earlyTap script replays taps made before React woke up.
4. **Skeletons, not pop-ins.** Anything a start card or game fills in later (gallery tiles, a hero picture, a level list, avatars)
   shows a placeholder of the same size with the shared `gl-shimmer` class (globals.css; set `--gl-shimmer-bg` to the game's paper)
   until it's in. Thumbnails in lists shimmer by themselves (`data-thumb`).
Check it on a throttled phone (Playwright CDP: 9 Mbps, CPU ×4): the fill moves, a press during it plays, no empty gap appears.

## Card tables: the approved layouts (23 Nov 2026)
Shoaib approved the canvases "Okey and 101 Okey: table layouts" (https://claude.ai/artifact/DVQe2e5N7vXtwDau3Zgkz2) and "Card games:
table layouts" (https://claude.ai/artifact/Av1catviLWDg6B2ZFkL8Ge; four types: trick-taking 4p, duels 2p, melding, solitaires), after
seeing most card games sit small in the middle of the table (high quick-quit rates). Rules: card/tile size comes from the table's width
AND height (never the window width alone, never a fixed max-width), your hand is the biggest thing on screen at the bottom, one "what to
do now" line sits above it with the buttons, choices dock above the hand.
- Okey / 101 Okey: `src/games/okey/layout.ts` (`fitTable`, `rackBlocks`): 15-column rack across the width, the tile you may take on its
  left (`takeFrom`) and your throws on its right (`throwHere`, both in okey strings), complete melds underlined on the rack (green; 101:
  gold with the value, pairs blue). 101's middle = one lane a player (Pip top, Shelly | stack | Hops, you nearest the rack: your
  opening tray is your lane, with the 101 meter; tray tiles leave the rack). Room `flat`, `landscape`.
- Sideways-only rooms (`RoomSpec.landscape`, Shoaib 23 Nov 2026): an upright phone (`useUprightPhone`) gets `TurnSideways` while
  playing, Play on a phone goes full screen and locks landscape (`toggleFull(full, touch, "landscape")`), and short landscape frames
  get a slim room bar (room.module.css, `.table[data-landscape]` drops the 420 px minimum).
- Melding (Burraco, Scala 40, Machiavelli): `src/games/cards/meldLayout.ts` (`useBox`, `fitMeld`) + `meldTable.module.css` (zones, strip,
  actions row, hand). Burraco's discard pile shows its last 6 cards spread (you take it all).
- Trick tables Spades/Batak/Pinochle/Belote: `src/games/cards/trickLayout.ts` (`fitTrick`); `.wrap` fills the frame (page clamp,
  full screen `--room-h`). Hearts and Crazy Eights size from `useTableHeight` (meldLayout.ts: the room's table box in full screen,
  the window less the page chrome otherwise). Klaverjassen, Toepen, Plump already sized by height.
- Neapolitan deck (23 Nov 2026, Shoaib approved): Scopa, Briscola, Tressette and Truco show real 19th-century hand-coloured
  cards (British Museum 1875,1211.172-211, public domain; `public/cards/napoletane/<suit><rank>.webp` + back.webp, source in
  SOURCE.txt there; helpers `src/games/shared/napoletane/deck.ts`: `faceUrl`, `SUIT_INK`, `warmDeck` preloads all 41 on mount).
  `CardArt` (briscola/ItalianCard.tsx, also the guide diagrams) draws the picture + a small corner index; Truco maps its suits
  (swords, clubs, coins, cups → 2, 3, 0, 1) and 10/11/12 → ranks 8/9/10 and keeps the Spanish number in the corner. Cut by
  `/home/claude/tools/napoletane/cut.py` (sheets saved there), framed by `compose.py <repo>`; offline folders in offline-games.json.
  Their covers draw the same pictures (`napCard` in scripts/covers/cardroom.js; render.py waits for images to load).
- Duels (23 Nov 2026): Scopa has the capture hint pill (`takeLine`, "Your 7 takes 3 + 4 or 7", 12 locales), a "what to do now" line
  above the hand (`.prompt`/`.line`), table cards sized over 1–3 rows from the room left and capped under the hand, and the score card on
  wide tables (`.scoreCard`, W ≥ 700). `useTableHeight` measures from the table's own top to the window's bottom (above the phone tab bar,
  92 px), so every card game sized by it fits on a phone's page. Solitaires checked against the canvas: already sized by height, no change.

## Keeping phone players and bringing them back (23 Nov 2026)
Shoaib left the picks to me on the canvas "GameLake: keeping phone players and bringing them back"
(https://claude.ai/artifact/CjgTuKngMkt9Wy7u5K729z), after the first week's numbers (17–23 Nov: talk decks lost 80–95% of phone rounds
within ~40 s, mostly lone visitors from ChatGPT; only 8% came back the next day).
- Talk decks (`CoupleTalk.tsx`, same phone): a "See all 21" link under the cards from the first card, and from the 3rd card a "Reading on
  your own?" bar (See all / Send to partner = the invite step, × hides it) — the deck as a list (`.allList`, tap a question to jump to its
  card). Strings `aloneTitle`… in couples/strings.ts. Guess decks are unchanged (they need two people's answers).
- Every end card: `ComeBack` (src/games/shared/ComeBack.tsx, loaded lazily by GameShell inside the `rewards` slot, so every skin shows it)
  says when tomorrow's daily comes out (this game's if it is in `DAILY_BITS`, else dailies in general; countdown to local midnight) with
  Remind me = the existing 9 am push (`enablePush`). Drawn in the card's own ink (currentColor), no button when notifications are blocked
  or unsupported, nothing in embeds.
- Guess decks (`CoupleGuess.tsx`): the same bar on the "Pass the phone" screen (the step a lone visitor stops at), and the list shows
  each question with its answers.
- After a win or a new best a guest sees "Keep it safe" (`SaveWin` in ComeBack.tsx, `win`/`best` from GameShell's end): Save my
  progress opens SignUpSheet (loaded on tap); "Not now" sets `gl-signup-later` for the session, like Me's prompt.
- How far people get (rounds `taps` = taps/keys inside `[data-player]` during the round, `menu` = left while a `[data-gl-play]` start
  card was still up; visit.ts `tp`/`mn`, privacy page line 75 in 12 languages): Admin › Games › a game › "How far quitters got".
- Team devices: an account with `user.staff` marks its browser as not counted (`setAccount` → `setIgnored`); any browser opening
  `gamelake.com/?nocount=1` is left out too (the admin sidebar has the link to copy for phones).
- Rooftop Scramble fetches the girl's runner only after the boy and the roofs (or at once when she's picked): on a throttled phone
  every file is in by ~4 s; the rest of the ~13 s to Play-ready under swiftshader is GL work, which real phone GPUs do far faster.
- Play dock: on a 390 × 844 phone 49 of 142 start cards had Play under the tab bar or below the screen (Cozy cards at the bottom edge,
  the quizzes, dice and bingo further down; `/home/claude/tests/fold/scan.py`). `PlayDock` (src/components/PlayDock.tsx, loaded lazily by
  GameShell from ComeBack's chunk) pins a copy of the start card's `[data-gl-play]` button above the tab bar (`nav[data-tabbar]`) while
  the real one is below the screen, in that button's own colours; a tap presses the real one and scrolls the game's top into view.
  Phones only, never in full screen or embeds. New start cards: keep `data-gl-play` on Play and the dock covers you.

## Pinball "Starlit Observatory" (22 Nov 2026)
Shoaib picked A of the canvas "Pinball: own frame" (https://claude.ai/artifact/BtPsHjMNYJhG78jab7RY3Z). Room frame (GameShell `room` with
`board: true`, `barBelow: !race`: Pause / New game sit in the bar; `ROOMS.pinball` night-navy bar, brass line, Cinzel from `/fonts/boardroom.css`,
`ownMusic` = pinballMusic, track name "Star Chart"), upright only (`UPRIGHT`). draw.ts: a navy star field with a brass star chart round the
bumpers and a constellation in the lower field, brass rails, indigo islands, planet bumpers (gold ringed, pale blue, rose; the bay's are
lavender), a violet nebula for the lock hole, ivory flippers, gold for Teach me (the "lime dot" is a gold dot in every language). The table's
geometry and engine are the same. Names (12 languages, `/home/claude/tools/pinball/rename.py`): Midnight Lake → Midnight Sky, L-A-K-E → S-T-A-R
(lane lamps), Reed Bay → Comet Bay, Lighthouse lane → Telescope lane, Whirlpool → Nebula in English (other languages keep a generic vortex
word, made starry where it was a water word: de Sternenstrudel, nl Sterrennevel, sv Stjärnvirveln, ja 星雲, es/pt/it + "Estelar/Stellare");
diagram label keys stay (`whirlpool`, `bay`, `light`). Layout (`.tableWrap` is a size container): ≥ 860 px a Keys card | table | mission card
with all six missions; narrower a mission strip, the table and, on touch screens, the thumb pads (always, not only in full screen). The table's
width comes from the height left (`--pb-off`, full screen from `--room-h`). Hops is no longer drawn or loaded on the table. Cover from
`/home/claude/pbmock/cover.py` (draws the real geometry). Test `/home/claude/tests/pinball/play.py` (phone + desktop to the end card, sideways card).

## Pinball table
`src/games/pinball/engine.ts` holds the one table: every wall's points and half-thickness (`T`), bumpers, targets,
sensors. `draw.ts` and the guide diagram (`PinballDiagram.tsx`) draw from those same values, so the picture
always matches what the ball hits: never draw a wall, lane end or tube that isn't in the engine, and no hidden
(virtual) ramps. The engine is deterministic (own sin/cos; the online race replays it on the tables Worker).
After changing the table, run a bot over many games and check no ball overlaps a wall, gets stuck or escapes.
Ball speed (22 Nov 2026, Shoaib: "a little slower"): the ball and the flippers run on `BDT` = `DT × BALL_TIME` (0.9); every speed,
impulse and angle is unchanged, so each path is the same line travelled 10% slower. Timers in ticks (scoop hold, ball save, cooldowns) stay
in real time. Check flipper shots with `/home/claude/tools/pinball/shots.ts` (old vs new engine: where shots go first must match) and
`sim.ts` (no ball inside a wall or off the table).
Scoops (`SCOOPS`) at the foot of both orbits catch balls rolling in from the playfield and fire them up the lane
(the orbits are crossed shots: left orbit from the right flipper, Lighthouse lane from the left). Measure shot
rates with real incoming balls before and after any table change (target: each lane about 1 in 4 good flips).

## Sound and music
Shared effects and the ambient lake music live in `src/games/shared/sfx.ts` (synthesized, no files). A game can
have its own music: `setMusicTrack(track)` on mount and `setMusicTrack(null)` on unmount, `setMusicIntensity(0–1)`
for busier moments, and `sfxOut()` for its own effects (respects mute). Pinball does this in `src/games/pinball/audio.ts`;
Air Hockey does the same in `src/games/airhockey/audio.ts` (arena loop + its own effects); the synth helpers `osc`/`hiss`/`noiseBuffer`
are shared in `src/games/shared/synth.ts`. Every game has its OWN music (Shoaib, 21 Nov 2026: "each game needs its own suitable unique music, not the standard GameLake one"):
games without a soundtrack of their own get one from `src/games/shared/gameMusic.ts` (`SPECS`: game id → a spec for the shared
synthesized band `romanceTrack`, picked to suit the game: lounge piano for cards, harp/bells for calm puzzles, a café trio for word games;
the band's code loads on the first bar). GameShell sets it (`gameTrack(useGameId())`) in an effect declared BEFORE the one that asks for
music, and only when the game hasn't set its own track; the old lake tune plays only for a game missing from `SPECS`. A new game gets
an entry there (or its own track). Music stays off until the player turns it on. Gomoku, Hangman and Pool stay without music (`noMusic`).
**HARD RULE: every game has its OWN sound effects (Shoaib, 25 Nov 2026).** New games and revamps make their sounds in their own
`src/games/<id>/audio.ts` (synth helpers `osc` / `hiss` from `shared/synth.ts`, through `sfxOut`, so the Sound switch mutes them), fitted to
the game's world (pencil on paper, wooden tiles, a garden, a racetrack); the shared `sfx.tap/pop/flag/boom` are not a game's sound set.
Never the loud `boom` pop for a loss, a death or a wrong answer: a loss is a quiet settling pair of notes. Word games and quiet puzzles
keep everything subtle (volumes ≈ 0.03–0.06, soft filters, no sharp attacks) and play NO music (GameShell `noMusic`, `CozyBar noMusic`,
no `gameMusic` entry): Arrow Words and Word Tiles were the first (`awSfx`, `wtSfx`); on 25 Nov 2026 every other word game
followed (own `audio.ts`: Word Guess `wgSfx`, Word Quad `wqSfx`, Crossword `cwSfx`, Word Ladder `wlSfx`, Word Search `wsSfx`, Hangman `hmSfx`,
Scramble `scSfx`, Groups `grSfx`, Word Hive `whSfx`, Word Chain `wcSfx`, Typing `tySfx`, Stop! `stSfx`; their rooms have no `tune`, the Cozy ones
pass `noMusic`). `shared/quietNotes.ts` `pent(base, n)` climbs a pentatonic step per good thing. Listen to every new sound before release.
Sound and music start OFF on gamelake.com (Nov 14 2026): `prefs` default `{ sfx: false, music: false }`; embeds (`/embed/<id>/`)
start with both ON (Shoaib, 14 Nov); a stored choice wins either way. Storage keys `gl-sound-on` / `gl-music-on` ("1" = on, "0" = off). The old `gl-muted` / `gl-music` keys are ignored on purpose: don't bring them back.
`setMuted` / `setMusic` fire the `gl-audio` window event; `useAudioSync.ts` keeps switches in step (GameShell, `AudioMenu`,
Pool's own sound). Own-frame games use only `AudioMenu` (one speaker button, see "Every game in its own frame"). The How to play card (`Coach.tsx`) has two small switches under Play.
Effects and music stay separate switches; music never goes through the effects gain.

## Sideways-only games (Shoaib, 21 Nov 2026)
Three-Legged Dash, Huddle Up, Cinder Cove and Scribble Scuffle play on a phone held sideways only. While a touch screen is upright during play, the shared
`TurnSideways` card (`src/games/shared/TurnSideways.tsx`, 12 locales, portalled, in the game's colours via `look`) covers the screen;
same-device play waits behind it (each game stops its own clock: `upright`/`uprightRef`), online can't wait so the card only asks to
turn. The tap that starts play calls `lockLandscape()` (works where the browser allows it, not on iPhones). HARD RULE (Shoaib, 29 Nov
2026: a sideways game opened upright "looks broken"): the card shows from the first screen, start card included, whenever a phone is
upright, never only during play (Street Football, Drift, Dirt Flip, Huddle Up, Cinder Cove, Three-Legged Dash, Scribble Scuffle and the
`landscape` card rooms). Thumb pads are sized off the screen's short side (`svh`), never off a HUD scale, ≥ 64 px a button with gaps. A new landscape game uses the same pair; upright-only games use `Upright` / `UPRIGHT` instead.
Turning a phone in full screen (21 Nov 2026, iPhones showed only the sky of all three): iOS fires resize BEFORE the new layout, so a height
measured on resize kept the upright one. `useCozy` now uses `useFullHeight` (edgeFrame.ts), which follows the stage with a ResizeObserver and
looks again 120/350/800 ms after resize/orientationchange. Never size a full-screen root from a resize event alone. Test:
`/home/claude/tests/dash/iosturn.py race` (no element full screen, a resize while upright, none after turning).
Corner to corner (21 Nov 2026, Shoaib: "a frame inside, not fullscreen"): the play field carries `cz.edgeField`, which runs it under the
root's safe-area padding to the screen's edges (pads keep their own safe-area offsets); and shell.module.css's sideways-phone rule
(`html.gl-full .root .stage`: padding 4, border 2, radius 16) no longer touches `.stageEdge` stages: it came after the edge rule and
framed EVERY own-frame game on a phone held sideways. Scan: `/home/claude/tests/sidescan.py [slugs]` (all game pages, sideways phone,
page full screen; run 2 workers at most or pages dev falls over).

Notch and home bar (23 Nov 2026, Shoaib: games looked shrunk in full screen on an iPhone held sideways, 49 games had a band
of padding round them): never pad a frame's ROOT with the safe areas. Its parts run to the screen's edges and keep their content
clear with a transparent border their own background paints under (`border-*: env(safe-area-inset-*) solid transparent;
background-origin: border-box`): the room frame's bar/rail/dock, Mini Golf's bar (+ `--sl/--sr/--sb` translates for its signs and
buttons), Drift's HUD inset and garage border; VelvetRoot, MASH and the Fortune Teller pad their own words (`data-v-safe` drops the
Velvet frame's bottom padding). Check with Playwright + CDP `Emulation.setSafeAreaInsetsOverride` (left/right 47, bottom 21) and
iOS-like page full screen (delete `requestFullscreen`): `/home/claude/tests/fs/scan.py`, `play.py`. Drift's Race on a touch screen
asks for full screen first (iPhones have no browser full screen; the page view cut the pads off).

Way out of the turn cards (23 Nov 2026, Shoaib: someone leaving got stuck behind "turn your phone" until they turned it): every
turn card (Upright, TurnSideways, RoomFrame's, and the own cards of Pool, Gomoku, Hangman, Star Battle, Word Hive, Tangram, Fruit
Merge) carries `<TurnExit locale />` (`src/games/shared/TurnExit.tsx`, 12 locales, "Back"): it never leaves the page (24 Nov 2026, Shoaib:
it took people to the home page). `holdGame()` (`turnHold.ts`) leaves full screen, hides the card until the phone turns or full screen
comes back (`useTurnHeld`, every card checks it), scrolls to the game and fires `gl-hold`: the real-time portrait games pause on it like on
a hidden tab (Snake, Space Rocks, Air Hockey, Ping Pong, Whack-a-Mole, Brick Breaker, Pinball, Table Tennis 3D); online/race rounds
can't pause and just stay on the page. A new turn card adds TurnExit + `useTurnHeld`; a new real-time game listens to `HOLD_EVENT`. Escape Room's case files and rooms run to the screen's edges the same way
(`.cover` pads only the top; bar border trick, side column and corner buttons inset).

## Upright-only games (Shoaib, 21 Nov 2026)
Games that play better upright show "Turn your phone upright" over the page while a touch screen is on its side (max-height 540, like
Pool): the shared `src/games/shared/Upright.tsx` (12 locales, generic line, optional `name`), mounted by `GameSwitch` for the ids in
`UPRIGHT` (boards, keyboard word games, tall arcade fields). Its full screen also locks the screen upright where the browser allows.
Pool, Gomoku, Hangman, Star Battle, Word Hive, Tangram and Fruit Merge draw their own card (not in the list). Every word game and quiz plays upright (Shoaib, 21 Nov 2026: "better off as portrait"); Hopsketch too since 22 Nov 2026 (Shoaib).
A new portrait game goes in
`UPRIGHT`; games that also play well sideways (card tables, Mahjong, Jigsaw, racers, Mini Golf) stay out.

## Full screen
On a phone on its side the bar,
gaps and lake frame are thin and games may shrink to 0.48 before the view scrolls.
The shell's full screen adds `gl-full` to `<html>`. A game that sizes its own board should watch that class (MutationObserver +
the `gl-relayout` event) and grow the board to the space left (Air Hockey: reserve = top offset + 64 px, larger size caps), so
full screen on a phone actually makes the table bigger.
Thumb games on phones (Pinball, Nov 2026; since 22 Nov 2026 the pads show on every touch screen): the table grows to the height left and two thumb
pads sit under it (`.pads` in `pinball.module.css`, `onDown(e, side)`), so thumbs never cover the play area; Pause/New game
move into the bar as icon buttons (`.fsBtns`), the stats tighten and the score shortens (`shortScore`: 123K, 1.2M) so a long
score never pushes the buttons. Reuse this pattern for the other action games.

## Bubble Shooter levels
Endless generated levels per difficulty (`src/games/bubbleshooter/engine.ts`: `newGame(mode, n)` seeds from mode + n, so level n is
the same for everyone; shapes, goals clear/turtles/drop/score, specials bomb/rainbow/star/ice/chain, boss every 10th). Boosters
(fire/bomb/rainbow/aim) are earned, never bought (`gl-bubble-boosters`); progress in `gl-bubble-level-<mode>`, stars in
`gl-bubble-stars-<mode>`. Shot counts are tuned with a bot that plays with Teach me's brain (target: Easy ~all wins, Medium ~95%,
Hard ~80% for the bot); re-run it after changing the generator. Look "Soft Midnight" in `draw.ts`, own music in `audio.ts`.
Own frame and tall levels (21 Nov 2026, Shoaib approved the "Arcade games: own frame" canvas,
https://claude.ai/artifact/45Zbimr4qdkVBhQsVpoeuq): the room frame (GameShell `room`, `ROOMS.bubbleshooter` with `ownMusic`: the room
plays no track of its own and the game keeps `bubbleMusic`; track name in cardroom/strings.ts), no Mascot on the board (Hops is in the
bar). Bubbles are shaded glass balls (`makeSprite`: shadow, lit ball, symbol pressed in, bounce light, highlight and glint); the
trapped turtles are now lanterns (`LANTERN`, goal `lanterns`, they float up when freed). Levels from 3 on run far above the screen
(`MODE_TUNE.rows`, up to 26/32/38 rows; `ROWS` 48): `drops` is the field's offset, negative while the top is out of sight;
`follow` keeps the wall's bottom (the lowest row with 4+ bubbles at or under it) on row `TARGET`, stragglers at most two rows above
the line, so nothing is lost to the line until the ceiling (`ceil`) is on screen; `untilDrop` only counts then. Shapes repeat in
bands of 6 rows opening with a full row, tall levels only use solid shapes (`TALL_SHAPES`), chains stay in the top two bands (a chain
holds on by itself and would pin the view), shots stop at the screen's top edge (`trace`). A gauge at the field's right edge shows
the rows still above (`hidden0` ≥ 3). Bot: `/home/claude/tools/bubble/sim.ts <mode> <from> <to>` (21 Nov: easy 79/80, medium 78/80,
hard 73/80 over levels 1–80); browser test `/home/claude/tests/bubble/play.py pc|ph <level>` (Hops' hints to the end card).
Cover from `/home/claude/tools/arcade/cover_bs.py` (not covers.js); guide diagram `bubble` draws the glass balls and the brass ceiling.

## Block Puzzle "Stained Glass" (21 Nov 2026)
Option A of the "Arcade games: own frame" canvas: the room frame (GameShell `room`, `ROOMS.blockpuzzle` plum bar + gold line + Cinzel,
`ownMusic` with gameMusic `blockpuzzle` = harp and bells over a pad, track "Rose Window"), upright only. blockpuzzle.module.css: jewel
glass (`--bp1..6` ruby, sapphire, emerald, amber, amethyst, teal) in lead came (`--lead`) with gold came on the 3 × 3 box lines
(`.grid::after`), a gilt frame, smoky empty panes, pale gold glass on lines about to clear; lime is gone (gold). Full screen sizes the
board from the height left (`full` in BlockPuzzle.tsx). Pond/lily wording gone from strings, blurbs, page guides and articles
(the guide FAQ "Does the game deal bad pieces on purpose?" states the fair-play rule). Hard now re-deals like Medium until one piece
fits (it used to hand out hopeless trays). Diagram `blocks` draws the glass (`p` = light emerald, the articles say light green).
Cover from `/home/claude/tools/arcade/cover_bp.py` (not covers.js). Test: `/home/claude/tests/blockp/play.py pc|ph <mode>` (Hops'
hints, then careless moves to the end card). Hops' bubble (`HopChip`) no longer catches taps (`pointer-events: none`): it sat over
the board's top-left and ate the first tap there in every room game.

## Whack-a-Mole "County Fair" (21 Nov 2026)
Option A of the "Arcade games: own frame" canvas: the room frame (GameShell `room`, `ROOMS.whackamole`: red bar, gold line, Rye from
`/fonts/hangman.css`, its own fairground polka `tune`, track "Carnival Polka"), upright only. draw.ts paints a stall at night (sky with a
big wheel and tents, a striped awning with bulbs, striped posts, a green felt counter with brass trim, brass-rimmed holes), a red mallet
with cream ends, and a gold arrow for Teach me (no Hops drawn on the field). The sleepy turtle is now a SLEEPING BABY MOLE (paler,
smaller, eyes shut, blue nightcap, `drawBaby`); its id stays `turtle` in the engine, the table plugin and diagram specs. Strings,
quick start, blurbs, gameSeo, page guides and the two articles in every language say baby mole and fairground stall
(`/home/claude/tools/arcade/wam_text.py`). The canvas is as wide as the frame's table: the square board (WORLD 1000) is as tall as
the canvas and centred, and `drawFairBg(ctx, level, x0, x1)` runs the awning, sky, felt and posts out to both edges (taps and
`toStage` subtract the centring offset); its height is capped (page 600 px, full screen `--room-h`).
Diagram `whackamole` draws the felt and brass holes (ring colours lime/orange kept: the articles name them). Cover
`/home/claude/tools/arcade/cover_wam.py`. Test `/home/claude/tests/wam/play.py pc|ph` (a 60 s round to the end card).

## Dino Run "Volcano Sunset" (21 Nov 2026)
Option A of the "Arcade games: own frame" canvas: the room frame (GameShell `room` with `board: true` so phones may play it sideways
too; `ROOMS.dinorun`: plum bar, amber line, Fredoka from `/fonts/huddleup.css`, `ownMusic` = gameMusic `dinorun`, track "Lava Trail").
draw.ts: a sunset sky that deepens to night (stars, a pale moon), a far smoking volcano with a lava crater and streak, three plum hill
layers, fern silhouettes, a stone marker with a burning torch every 100 m (Hops on his lily pad is gone), a dark volcanic trail with
embers. The dino is GREEN with orange spikes (`DINO_PAL`); obstacle names stay (reeds, rocks, logs, dragonflies, berries) with volcano
colours (basalt rock with a lava crack, charred log). Texts say "volcano trail" / "green dino" instead of lakeshore / coral dino in every
language (`/home/claude/tools/arcade/dino_text.py`). Diagram `dinorun` uses the same colours. Cover `/home/claude/tools/arcade/cover_dino.py`.
Test `/home/claude/tests/dino/play.py pc|ph|side` (a run to the end card).

## Brick Breaker "Corner Café" (22 Nov 2026)
Shoaib picked B of the canvas "Brick Breaker: own frame, round 2" (https://claude.ai/artifact/9Fu8SfNuftkz34SgRsmbuc) after asking for
"something pleasant for UX, all ages, girls and guys alike". Room frame (GameShell `room` with `board: true`, `ROOMS.brickbreaker`: mocha bar,
honey line, Fredoka from `/fonts/huddleup.css`, `ownMusic` = gameMusic `brickbreaker` bossa "Corner Café"; the old synthwave `brickMusic` is
gone), upright only (`UPRIGHT`). draw.ts: cream wall with a faint tiled backsplash, wooden counter under the loss line, soft rounded pastel
tiles (rose, sage, butter, lavender, sky, peach) each with its own white shape (circle, triangle, square, diamond, plus, heart) so colour-blind
players can tell them apart, tough bricks show the hits left (steel = sugar cube "2", crystal = rock candy "3"), walls are walnut, cages are
wicker baskets with a sleeping kitten (strings say kittens/baskets in 12 locales; engine and table ids stay `turtles`/`cage`), a cocoa wooden
tray for a paddle, a cream ball, falling capsules are cream pills with a coloured band and their NAME under them (`drawField(..., names)`).
Keep new colours soft (no neon, no pure black/white blocks). The goal and its progress bar, hearts and level sit in a cream card above the
field (`.bar`); computers get no pad or dock in the field area. Sizing in BrickBreaker.tsx from `useTableSize` (field 4:3 tall, capped by
height left under the room bar, goal row, pad row and dock; full screen uses `--room-h`); checked on 9 sizes from 320×568 to 1920×1080
(`/home/claude/tests/bb/vp.py`). Effects use triangle waves only (softer). Guides, the three articles (7 languages) and the `brickbreaker`
diagram (`BrickDiagram.tsx`) describe the café; the history article's classic rows were reordered to keep pink/orange/green/yellow.
Cover `/home/claude/bbmock/cover.py`.

## Brick Breaker levels
Corner Café look since 22 Nov 2026 (see "Brick Breaker 'Corner Café'" above; effects in `audio.ts`). Endless levels per difficulty (`gen.ts`:
levels 1–5 are the hand-made ones in `levels.ts`, then `makeLevel(diff, n)` generates level n from diff + n, the same for
everyone; boss every 10th). New bricks: T TNT (chain blasts), C cages (free a turtle), 1–6 moving bricks, B the boss
(4×3 cells); goals clear/turtles (kittens in baskets on screen: the ids stay `turtles`/`cage`)/coins/boss/score; capsules add fire, shield, magnet and the bad shrink/fast. Stars come
from balls lost (0 → 3★, 1 → 2★). Progress in `gl-brick-level-<mode>`, stars in `gl-brick-stars-<mode>`. The online race and
its table plugin only use the hand-made levels (`raceCourse`), so keep `parseLevel`, `pointsFor` and those levels stable.
The Daily uses `makeDaily` from 2026-11-10 (the old `dailyLevel` before). Check generated levels with a bot after changing `gen.ts`.

## Table Tennis 3D and Ping Pong
Two games since 12 Nov 2026. Table Tennis 3D (id `tabletennis`, /games/table-tennis-game/) is realistic table tennis in a
"Neon Club" look (`src/games/tabletennis/`: `engine.ts` ball with
height, table bounces, net, out; your paddle moves across AND forward/back (`PAD_Z_MIN…MAX`) and hits wherever it meets the
ball after the bounce; the swing (averaged over the last ~50 ms, `sx`/`sz`) gives spin: forward = topspin, back = backspin (a gentle pull is
enough, `CHOP`), right/left = the ball goes that way with sidespin (`SIDE`), and a hard swing into a high ball smashes;
the view widens on big screens (`setVW`, 560–900 units) and your paddle is drawn large with a shadow so it's always visible; serves switch every 2 points,
games to 11; Smash meter `SMASH_FILL`; AI `Style`s), `tour.ts` (endless Tour of rivals with styles, DJ Octo boss every 5th
match over best of 3; progress `gl-tt-tour`, stars `gl-tt-stars`), `draw.ts` (perspective `proj`, lasers, crowd), `audio.ts`
(club music). Online (12 Nov): shot by shot, `live.ts` + plugin `tables/src/plugins/tabletennis.ts`: each browser plays its own end
(the engine's `remote` flag) and sends the ball as it leaves its paddle; the other browser fast-forwards it; the table works out every
shot's flight (`flight`), checks a return was hit where the ball really was, and scores; test with the node latency sim before shipping.
Table Tennis 3D frame "Neon Sign" (22 Nov 2026, Shoaib picked A of the canvas "Table Tennis 3D: own frame",
https://claude.ai/artifact/3obZebFRUzR9ZvHCo2tk25, "make these responsive, do not break layout and easy to play on phone"): the arena as before in
the room frame (GameShell `room` with `board: true`, `barBelow: !online` for Pause, Tour as a side card with a ladder icon (`RoomSpec.sides[].icon`,
a ReactNode); `ROOMS.tabletennis` club-purple bar, cyan line, Tilt Neon self-hosted in `/fonts/tiltneon.css`, `ownMusic` = clubMusic, track
"Neon Club"), upright only on phones (`UPRIGHT`). `.hall` holds the neon sign (score, you cyan, the rival in their colour; under it the
rally/serve line, the Tour match button that opens the map, game dots), the arena edge to edge (`.field` is masked on all four sides so it
melts into the wall: no box), and the pad (power tube + Smash; the whole hall takes drags, so on a phone the pad is the thumb's slide strip;
a tall phone pad puts Smash bottom right). Sizing: the hall's top is measured on the page (top + scrollY) or on screen in full screen, again
when the frame resizes (the bar grows a row on phones) and after `gl-full` changes; the arena fills the room left after the sign and the pad
(`setVW` widens/narrows the view within VW_MIN..VW_MAX), leftover height goes to the pad. On a phone's page the game ends above the tab bar;
on a computer's page a tall header may push the pad a little below the window. Fix (22 Nov 2026, Shoaib: "layout broken, no Pause, no double boxing, racket pumps, misses swipe shots"): the room is `flat`
(new RoomSpec flag: no rail, rounded felt or outline, the field is the table); no Pause button (P / Esc still pause); the hall has a fixed CSS
height (page: `100svh − 170/210`, full screen `--room-h`) and the arena box between sign and pad is measured with `useBoxSize` (no window
maths). The paddle follows the finger with an exponential glide (`FOLLOW`; the old per-step speed cap made it pump at 120 Hz vs 60 Hz moves)
and touch drags use one fixed scale (scaling by the paddle's depth made forward moves surge). Shots read the STROKE: the pointer's path over
the last `STROKE_MS` 180 ms (`m.stroke`, a fifth of the arena's width = full), classified by `readShot`: still = block, straight forward =
topspin, pulled back = backspin, sideways = sidespin that way, diagonal (forward and sideways) = smash; keys fall back to the paddle's swing.
A fast flick moves the paddle less (`FLICK` 0.6 px/ms) ONLY while the ball is about to reach it; any other time the paddle follows the finger at full speed (gain 1.8 across, 1.4 forward; Shoaib: damping every fast move made it "hell slow"). A swiping paddle reaches ×1.7 and a ball that passes the paddle in one step still counts (`crossed`). Sim `/home/claude/tools/tt/sim.ts`
(thumb bot: every stroke kind hits 89–100%). Rivals have no emoji faces any more (initials in their colour on
the map; the Hops rival's turtle badge is gone). Cover = a capture of the hall (8–6), not covers.js. Tests `/home/claude/ttmock/vp.py` (8 sizes:
hall inside the window, no sideways scroll), `play.py` (phone Tour in full screen + desktop to the end card), `/home/claude/tests/tt/net.py`.
Ping Pong (id `pingpong`, /games/ping-pong-game/) is the arcade game only: Easy/Medium/Hard, 2 players and online
(`src/games/pingpong/`, its `live.ts` and the tables plugin are unchanged; a `?table=` link opens online). Frame "Sports Hall" (22 Nov 2026, Shoaib picked B of
the canvas "Ping Pong: own frame", https://claude.ai/artifact/4pijATJhoPNvs8PoV4mg5s): the table as before (`arena.ts` `HALL`: blue pro table,
rubber-and-wood paddles on the engine's pill, yours red, the other black) in the room frame (GameShell `room` with `board: true`, `barBelow: !online`
for Pause; `ROOMS.pingpong` blue bar, yellow line, Bebas Neue, `ownMusic` = gameMusic `pingpong`, track "Club Night"), upright only on phones
(`UPRIGHT`). The canvas draws no floor (`hallFloor` is empty): the room's maple felt shows through, so the table has no box round it; `.hall`
adds the blue "GAMELAKE" barrier boards at the room table's top and bottom. A flip scoreboard (`.board`, two cards a side, white dot = server,
`hud` state from the frame loop) stands beside the table when it lies on its side (frame ≥ 560 px and wider than tall: computers) with a score
sheet (this rally, longest, wins) under it, and above the table when it stands up. The table is sized from the HALL's top (`fullTop`, measured on
the page or on screen in full screen, again a frame and 250 ms after `gl-full` changes): measuring the table's own top fed back (the hall centres
it). The on-table score numbers are gone. Cover `public/covers/pingpong.webp` is a capture of the real hall (upright, 9–8), not covers.js.
Tests `/home/claude/tests/pp/net.py` (two browsers to both end cards) and `/home/claude/ppmock/play.py` (desktop, desktop full screen and phone
full screen to the end card with `__GL_TEST__` + `__ppScore`). The three ping pong
guides belong to Table Tennis 3D. Tune the AI with a bot (both sides) after engine changes: a human-like player should beat Easy, about tie Medium.

## Drift Racing frame "Neon Drift" (23 Nov 2026)
Shoaib picked D of the canvas "Drift Racing: own frame" (https://claude.ai/artifact/NnbESJ2PweQvJKsJxGUBNb; A–C were rejected as repeats of
other games' frames: "something that matches the game"). A light pass until the game's full rebuild: the Cozy kit (GameShell `edge noCoach
hideModes stats={null} hopInside noAudio look endSkin`, `CozyBar`, `useCozy`, `cozyEnd`), colours from the game's own neon (pink #ff3da5, cyan
#3de8ff), Michroma titles + Chakra Petch numbers self-hosted in `/fonts/drift.css`. The 3D view fills the body under the bar edge to edge
(`useBoxSize`; the old window/lake measuring is gone). HUD from the game's mechanics: place + lap + clock, the combo as five flames (orange from
×4 = `FIRE_MULT`, the fire trail), a drift-angle gauge (`Car.slip`, computers only), standings with paint chips, neon minimap, speed + Nitro
tube; phones: one line on top (the combo drops under it when upright), round pads (◀ ▶, pink Drift, cyan Boost). The Garage is the start
card (neon GARAGE sign, circuits, car, paints, How hard tiles, Online, RACE; sideways phones three tight columns, upright one column with
RACE sticky at the bottom). Menu during a race opens the garage over a PAUSED race (`gg.paused`, the frame loop only renders) with the ✕;
any choice there starts fresh. The online card's × goes back to the garage (`useOnlineClose`). Test `/home/claude/tests/drift/play.py
pc|ph|side [full]` (garage, race, Menu pause/✕, `__driftEnd(place)` for the end card, corners).

## Drift Racing (12 Nov 2026)
`src/games/drift/` (three.js, only in the drift chunk): `track.ts` (circuits: a closed centre line resampled every metre;
surfaces from the centre: road to `hw`, kerb, run-off, wall at `hw + RUNOFF`; `patches` = puddles with less grip; Midnight
Circuit ~1.8 km), `engine.ts` (arcade car physics at 120 Hz: the world velocity keeps its direction while the car turns and the
tyres pull the sideways part away, so drifts happen; Drift button starts a slide, throttle + steer hold it, angle self-limits;
drifting scores angle × speed with a combo ×1–5 and fills Nitro; walls and car-to-car contacts (body boxes from `Spec.hl/hw`, separating-axis test, pushed apart along the shallowest
axis each step so cars never pass through each other; impulses, spin from where they touched) cost speed, Nitro and the combo; bots `botInput` with `BOT_SKILL`), `car.ts` (procedural cars:
lofted body with wheel arches, glass cabin with painted roof, lights, wing, detailed wheels; `mergeByMaterial` keeps draw calls
low), `scene.ts` (the circuit built from the same samples, neon walls, street lights, skyline merged per material, smoke, skid
marks, sparks, chase camera), `Drift.tsx` (Easy/Medium/Hard vs 7 bots, 2 laps, phone pads ◀ ▶ Drift Boost with auto gas).
Circuits (`CIRCUITS` in `track.ts`): Midnight Circuit (night, `worldNight.ts`), Sakura City (sunny Tokyo-style streets, `worldSakura.ts`:
cherry trees, red gate, expressway, poles and wires, shop signs, pagoda, mountain, falling petals). TWO circuits only (23 Nov 2026,
Shoaib: "keep sakura, remove other 2"): Dune Canyon and Frost Pass, `worldThemes.ts`, their music, textures and scenery were deleted and
old picks/table options fall back to Midnight; a circuit can still override surface grip/drag (`CircuitDef.grip`/`drag`). Each circuit has
its own music (`driftMusic`, `sakuraMusic`); shared props in `kit.ts`. Leaderboard = podium only (23 Nov 2026, an 8th place topped the board
by drifting): `finish` records 4th–8th as `practice` (XP, no board, no best; `t.podiumBoard` line on the end card); old scores were left.
One paint per car (`freePaints` in carPick.ts): people keep theirs, Hops' cars take the first free paint (solo `soloPaints`, online
`botColours` in live.ts on init, on each `{k:"car"}` and when seats change on the grid). The Garage (`Garage.tsx`) sits over the
3D view before every race (and after one): circuit cards with the real outline, the three bodies with speed/acceleration/grip bars and
eight paints (`carPick.ts`, saved as `gl-drift-circuit` / `gl-drift-car` = body × 8 + paint). Online tables carry the circuit (option
`circuit`, `LiveMatch.c`) and each driver's car (`{k: "car"}` before the start → `LiveMatch.lk`, sets the seat's spec; snapshots carry `lk`). Drift kinds: holding the
arrow into a bend at speed = gentle slide (`Input.soft`, less points); the Drift button = deep slide (`Car.deep`, ×1.35 points). A drift
too fast for the bend scrubs speed (`bendAhead`) so it doesn't end in the wall; phones' auto gas lifts for tight bends. Car contacts ease
apart (no snapping), rubbing only makes sparks/scrape sound; brake lamps light when braking or drifting; combo ×4 (`FIRE_MULT`) leaves a
fire trail (`Car.fire`, sent online as `dr: 2`): the skid marks burn (flames dropped along the rear tyres' marks + fading ember
streaks, `burn` InstancedMesh). Brake lamps are real clusters with a glow sprite. Quality (`quality.ts`): 0 light / 1 medium / 2 full,
first guessed from the GPU name (Adreno <640, Mali G5x/G7x older, PowerVR, software → light; Apple → full), then the game watches
frame time while racing: lowers the pixel ratio (`setRatio`), then a level (`gl-drift-q`, scene rebuilt). Light = no shadows/bloom/
fences/clearcoat, fewer buildings and effects. Grandstands only on straights (`straightAt`) with their footprint clear of the road;
trees/buildings keep out of them. Sakura City has its own city-pop track (`sakuraMusic`).
Drifting is assisted (Nov 12): in a drift steering carves the direction of travel, the body holds a slip angle and a gentle pull follows the road
(`off` is + to the RIGHT of travel); a drift keeps going while you steer and hold gas. Stuck (<2.5 m/s for 2.2 s) or wrong way for 3.5 s
puts the car back on the road (`respawn`, ghost 1.6 s). Phones: the car follows the road by itself, ◀ ▶ add to it, and holding the bend's
arrow at speed starts a drift; no long-press menus on the field (CSS + non-passive touch handler). Car bodies use `section()` (rounded
bumpers, fenders over the tyres); lights and grille sit on that surface. Smoke = cloudy billboards kept off the road and faded near the
camera, sparks = cooling streaks, skid marks = continuous strips. Keep bloom low (glare). Own sound in `audio.ts`: synthwave track
`driftMusic` (intensity from drifting/boost), `EngineSound` (revs through gears + tyre squeal), effects `driftSfx`.
Cover is a render of the real scene. New circuits (desert, snow, mountain) = a new `CircuitDef` + its own scene theme; terrain
grip/drag per surface. Online (12 Nov): `live.ts` + plugin `tables/src/plugins/drift.ts` (2–8 seats): each browser drives its own
car (`stepMine`, bumps only itself off the others) and reports it 15×/s; others are drawn from reports moved on by their speed;
the table keeps the start time, finish order and drives Hops' bots for empty seats/leavers with the same engine at 120 Hz
(bumping bots off people). The scene keeps 8 car meshes; `setCar` recolours/hides them per seat. Test with the node latency sim.

Drift environment (20 Nov 2026, live since 23 Nov): scanned surfaces (`envTex.ts`, Poly Haven CC0 in `public/drift/tex/`, worlds tag road/verge/ground/wall with
`userData.surf` + `span`) and real scenery (`envProps.ts`, Poly Haven CC0 models in `public/drift/scenery/` made in Blender on Shoaib's PC:
rocks decimated, leafy trees baked to crossed picture cards, jacaranda recoloured pink = cherry; InstancedMesh per part, placed outside the
walls and grandstands (`userData.stand`), each circuit's tint; drawn scenery tagged with `markScenery` is hidden when its replacement loads).
Midnight's city (20 Nov 2026, Shoaib: one map at a time, fully laid out; Midnight first) is `city.ts`, not envProps items: facades baked in
Blender (`Documents\GameLake\drift\city\city_facades.blend`, scene FacadeBake: Poly Haven CC0 apartments + factory kits and a modelled
glass curtain wall, ortho 12 m frames: upper floors 0–6 m, ground 6.2–9.2, crown 9.4+) packed by `/home/claude/tools/drift/city/pack.py`
into `public/drift/city/<style>_a.webp` (colour + window mask in alpha) and `_n.webp`. Buildings are quads with those textures merged per
style (a few draw calls); the shader lights each window from a hash of module, floor and building (shops on the street, offices by floor)
and washes the walls with city light. Layout: street walls facing the track both sides (8 m pavement), a taller second row, infill aligned
to the nearest stretch of track, office skyline (far ones unfogged); rooftop tanks/plant/aerials, red beacons, neon shop signs (made-up
words). Window lights (23 Nov 2026, Shoaib: they flickered like static): the building seed reaches the fragment shader as a `flat`
varying and the hash is an integer one (`h31(ivec3, salt)`), so every pixel of a window agrees; once a window is under ~1 px on
screen (`fwidth`) its own on/off fades into the street's average glow, so far facades never sparkle as the camera moves. Keep both.
The drawn towers (`markScenery` "towers") hide once it's in. Free-camera viewer: `/home/claude/tools/drift/cityview/` (esbuild
into out/_cityview, shot.py with x/y/z/lx/ly/lz). The trackside boards on the right-hand wall read mirrored on every circuit: fixed in
`kit.boards` (uv flipped for o > 0).
`cars` = one glTF car for every body, `/drift/cars/car.glb` (Concept Car 025, `modelCars.ts`: materials by role name, glass/chrome/rims/tyres/lamps from `shared()`, paint per driver; check it close up with `/home/claude/tools/drift/view/` (esbuild into out/_carview, shot.py)). Licence note in SOURCES.md (title CC0, its license.txt says Sketchfab Standard): settle before it ships. Detail kit (23 Nov 2026, Shoaib: "add detailing to the car"): `carKit.ts` adds what the model lacks, fitted to its body
(numbers ray-cast in the viewer: rear face z ≈ -1.96, front +2.42): full-width LED tail bar + outer blades in the car's brake material
(they flare on braking; the tail glow spots `KIT_LAMPS` sit on it), carbon diffuser with fins, quad exhausts, honeycomb vents, a GAMELAKE
plate, carbon splitter, honeycomb lower grille, mirrors in the car's paint. Built once and shared, merged per material (5 draw calls a
car, one 512 px canvas atlas `R`: carbon, honeycomb, plate, satin, dark). Rebuild its numbers if car.glb changes. One car for everyone
(23 Nov 2026, Shoaib: "garage has 3 cars, we don't do that"): with `cars` on, the garage drops the body tabs and stat bars and shows the
model turning in 3D (`turntable.ts`: own transparent canvas, drag to spin, draws only while moving and on screen, `releaseGL` on close;
`CarStage` in Garage.tsx, silhouette until it's in); paints only, every car (yours and Hops') on the `gt` spec (`gg.one`). Sources in each folder's SOURCES.md;
tools `/home/claude/tools/drift/` (tex_webp.py, sakura_pink.py); Blender build helpers live in `Documents\GameLake\drift\scenery`.
Sakura's day city (23 Nov 2026, playtest `env`; Shoaib: the Western blocks "don't go with the whole Asia look"): `city.ts` lays out
the same footprints (`look: "day"`: fewer lofts) but only the glass office towers keep the baked facades (`dayFacade`); every other
footprint goes to `japan.ts`, which BUILDS Japanese buildings in code (no models): the street front is cut into 5–9 m frontages of
wooden machiya (lattice front, hisashi, plastered upper floor with a slatted window, kawara gable roof), izakaya (red lanterns, noren)
and Showa tiled shop houses (shutter, sign band, tin awning, aluminium windows, AC units), vending machines on the pavement; behind
them narrow mid-rises with a stack of hanging signs and apartment blocks with balconies. Surfaces are Poly Haven CC0 scans at 512 px
(`public/drift/japan/`, SOURCES.md, ~370 KB), details and signs are canvas textures; everything merges into one mesh per material
(~14 draw calls). The footprints go to `sc.userData.cityFoot`, and envProps keeps scenery out of them (`clear`: `trunk` = what must
clear the wall, the crown only has to stay out of buildings); street cherries are 6–8 m (the card model is 20 m tall: at the old
scale they were 11–17 m and poked through buildings). Night (Midnight) is byte-for-byte the old layout. Scenery glbs are meshopt
(envProps sets `MeshoptDecoder`). Street viewer `/home/claude/tools/drift/jpview/` (esbuild entry.ts into public/_jpview, NEVER
commit it; shot.py on 8792), test drive `/home/claude/tests/driftenv/sakura2.py` (out/ on 8791).
Sharp at speed, and Sakura's look (23 Nov 2026, Shoaib: "the car becomes blurry at speed", Sakura "very low quality compared to
midnight"): the frame watch dropped the resolution to 0.6× whenever frames dragged (busier at speed) and then rebuilt the scene a quality
level lower mid-race. Now it only lowers the resolution, never under `DriftScene.minRatio` (0.9× of the screen's own pixels, 0.85 on
phones); still slow there = the NEXT race starts a level lower (`qSaved`, no rebuild mid-race); it climbs back after 2 s of smooth
frames. The bloom composer renders into an MSAA target (4 samples, 2 on phones: the canvas's own antialias did nothing behind it) and
follows `setRatio` (`comp.setPixelRatio`). Shadows follow the car in whole texels (no crawling edges). Sakura: a sky-dome environment
with a far-city band and the sun (glass and paint mirror a real sky), less hemisphere light and a stronger sun, a 96 m shadow box at full
quality, darker office glass with per-panel variation, darker asphalt, grey concrete pavement (the paving scan read as dirt), the red band
over the scanned wall, a fine pale catch fence (`catchFence(..., fine)`), a Fuji-shaped mountain, far low ridges, and japan.ts walls with
contact shade (vertex colour darker toward the street), floor bands and side windows. The sky dome now follows the camera
(`userData.sky`): at the origin its far side fell past the camera's far plane and a pale polygon showed in the sky. Viewer for both
circuits: `/home/claude/tools/drift/sceneview/` (esbuild entry.ts into public/_sv, NEVER commit it; serve public/ on 8792; shot.py
`<circuit> <q> <out> '[[s, off, speed] | [s, o, y, ls, lo, ly]]'`, also prints draw calls / triangles). Teleporting cars there makes smoke:
shoot chase views before free-camera ones.
Live (23 Nov 2026, Shoaib: "push it to live replacing the old drift race"): the playtests are gone (`playtest.ts` deleted): every
race uses the model car (`gg.one`, paints only) and the scanned surfaces, real scenery and the cities (envTex/envProps/city/japan).
Phones scale down: phones and quality < 2 load `car_m.glb` (gltf-transform simplify 0.2, error 0.0015: ~54k triangles, 0.63 MB; error
0.004 crumpled the bodywork close up), decided once in `lightCar()` (modelCars.ts) so the garage turntable and the race share one load;
half-size scans and city facades on phones (`/drift/tex/m/`, `/drift/city/m/`, lists `phoneTexScan.ts` / `phoneTexCity.ts` from
scripts/textures/phone.py). Phones play SIDEWAYS only: an upright touch screen during the countdown or race gets `TurnSideways`, and an
offline race waits behind it (`gg.upright`: the frame loop shifts `countAt` on and only renders); Race asks `lockLandscape()`. Menu's garage
over a paused race now repaints your car at once (`choosePick` runs while `gg.paused`; the body changes only before a race). Cover = a
real render of Midnight with the model car (sceneview `__cam` with `cs`/`yaw`, cars behind the hero; graded crop), og redrawn.
Car knocks (23 Nov 2026, Shoaib: "hits from the side or back should spin cars, not too much, like real physics"): `collide` gives each
car the real angular impulse r × J / I (I of a 2hl × 2hw box, `SPIN_K` 0.5 for the tyres) as `Car.kw`, a yaw rate on top of the
driver's steering that fades (`KW_FADE` 2.8, capped `KW_MAX` 2.6), and `kg` seconds of looser grip so the shove carries. The old
spin had the wrong sign and was wiped by the steering every step. A 43 km/h rear-corner hit turns a car ~17°, 79 km/h ~30°, a
T-bone near the back ~50°, a square bumper hit 0 (`/home/claude/tools/drift/knock/sim.ts`; `race.ts`: 8 bots, no resets).
`bumpOnly` (table vs a person's car) keeps the person's `kw`/`kg`/`h`.

## Mini Golf frame "Putt-Putt" (22 Nov 2026)
Shoaib picked from the canvas "Mini Golf: own frame" (https://claude.ai/artifact/PUQtdfi1J5PfXpg3QDzEGg): C's frame, B's start card, A's end
card, one palette (the row "Final"). Kit `src/games/minigolf/frame/` (`GolfFrame.tsx`, `golf.module.css`, strings in `strings.ts`, 12 locales):
Cozy-kit mechanics (`useCozy`, `useBoxSize`, GameShell `edge noCoach hideModes stats={null} hopInside noAudio look endSkin`), the awning bar
(`GolfBar`: menu, HopChip quiet, the lit MINI GOLF sign with course · mode, AudioMenu with the course's name as the track, full screen),
the course fills the body edge to edge (`fieldW/H` = the body's box), on it the lit hole sign (`HoleSign`), the paper score ticket
(`ScoreTicket`: strokes + total vs par; the party shows the hole clock), the round's holes as tees (`Tees`: teal under par, cream par, pink
over, gold = this hole), SVG camera buttons and the item slots. Palette: awning cream #fff4dc + red #d7263d, night plum #1e1433, gold
#f6c445, one teal #13808e for under par; Bungee (self-hosted `/fonts/minigolf.css`) only on short labels, Figtree for reading. Start card
(`GolfStart`, replaces the deleted Clubhouse): the four courses as photo tiles on a paper map with a dashed trail (pictures
`public/minigolf/courses/<id>.webp`, crops of real captures; offline folder `/minigolf/`), Easy/Medium/Hard, Daily / Party (vs Hops) /
Online and one red "Play <course>"; wide frames (container ≥ 760 and wider than tall) put the map left and the dock in a side panel with the
course's tag line, par and your best. It opens before the first round and from Menu (`club` in MiniGolf.tsx; the party's Menu =
`onSwitch("menu")`); Play with the round's own difficulty carries the round on. End card (`golfEnd`): the scorecard (par row, your strokes,
birdies ringed teal, over par red) with the under/on/over par stamp, holes in one, stars, best, Play again, Course map, share; the party gets
its places. three.js left the page's first scripts: Lake and LakeParty `import("./scene")` on mount (the first scripts are game-minigolf only).
Test `/home/claude/tests/minigolf/play.py ph|pc|phfull|pcfull` (start card, a course swap, a round with Hops' best putts, then the test hook
`__lake.finish()` for the end card), `party.py` (party vs Hops, Menu back to the map, the online card). Cover `/home/claude/mgmock/cover.py`
(a real capture of the windmill hole under the awning, `/home/claude/tests/minigolf/covershot.py`).

## Mini Golf (Lake Course, 3D)
Since Nov 2026 the main game is the 3D "Lake Course" (`src/games/minigolf/lake/`, three.js + clipper-lib, loaded only in the
minigolf chunk): `engine.ts` (deterministic physics: pieces = centre lines with widths and heights, rails are their rounded edge;
sand, ponds, posts, windmills `millAt`, sliding logs `moverAt`, hollow logs (tubes), speed pads, ? boxes with items
ghost/magnet/sticky/mulligan), `course.ts` (Lily Lake: 18 holes laid out one after another on one map), `brain.ts` (Teach me,
par checker, later bots), `scene.ts` (the 3D picture, built from the same numbers: never draw a rail or obstacle that isn't in
the engine), `Lake.tsx` (modes Easy = front 9, Medium/Hard = 18, Daily = 6 holes in a row on Lily Lake via `dailyHoles`,
numbered from `LAKE_DAILY_FROM` 2026-11-11). Difficulty: Easy (`EASY_COURSE`, `cupK` 1.35: wider cup pull, plus dots along the real
roll past the arrow tip), Medium (arrow with power colours), Hard (`HARD_COURSE`: mills/logs periods ×0.72, plain white arrow,
picked up after 6); same holes and pars, `scene.setCourse` swaps the timings. The old 2D game is gone (Nov 2026: its
engine, holes, drawing, Teach me and `GolfDiagram` were deleted; `lake/dmath.ts` keeps the exact sin/cos). `MiniGolf.tsx` only
switches between Lake and Party.
Hedgerow Park (`hedgerowPark.ts`, 15 Nov 2026, preview branch `hedgerow`; Shoaib: "lots of hedge mazes and obstacles") replaces Lily Lake: the course
id stays "lily" (saves `garden9`, links, online tables), theme "garden" in `scene.ts` (raised lawns on dry-stone terraces over a meadow, clipped-hedge
borders and maze walls `hedge()`, flower beds for sand `flowerBed()`, blue sprinkler spinners, mower skin, trees/bushes/flowers `buildGardenScenery`),
names in `lt.garden` (11 locales; `lt.course`/`lt.holes` stay Lily Lake's for its last Dailies). The Daily switches to Hedgerow Park on
`GARDEN_DAILY_FROM` (6 of 9 holes, a shuffled walk of all 84 picks); before that day it's still Lily Lake's old holes. Guide diagrams with
course "lily" still draw the old Lily Lake (`LILY_LAKE` in LakeGolfDiagram). Party sabotages Mud (rivals' next putt is Sticky) and Tiny
Cup (cup ×0.55 for rivals for 12 s, `BallState.small`, `setCupScale`).
Courses (`courses.ts`, Nov 2026): Lily Lake, Neon City (`neonCity.ts`: since 14 Nov 2026 (preview branch `neon-maze`) 9 maze holes on the same
plans as Canyon Mesas (`place` + `walls` in canyonMesas.ts, all turns 0 so laser bars (log movers) slide along their length), saves `neon9`,
pink/cyan glowing kerbs, no walkways; theme "neon" in `scene.ts`: night grid floor, far skyline, soft glow, no bloom), Canyon Mesas and Frost Peak (below). The pick is remembered (`coursePref.ts`, switch under the game), each course has its own
save and bests, the Daily is always Lily Lake, and parties/online tables carry the course (`Party.c`, table option `course`).
Engine extras for open fields: `blocks` (solid boxes) and `spinners` (turning bars that bat the ball with their real speed;
`spinAt`); a ball inside a moving gate is pushed off its track, and a gate's end nudges it sideways (no ping-pong against a rail).
Canyon Mesas reworked again 14 Nov 2026 (Shoaib: "geometric shapes, no slopes, motion obstacles like Putt Party"): every level is a plain rectangle with square corners (tier `box` 0.02), no ramps or slopes; levels only step DOWN through drop gaps in a step's kerb; the play is spinners (plan `spinners`), carts and boulders on runs, potholes (plan `chasms` is a list) and bumpers. A mover whose run is along world y must be round (boulder): carts are drawn long along their run but the physics box is axis-aligned. Canyon Mesas (`canyonMesas.ts`, rebuilt 14 Nov 2026 as 9 puzzle holes, Shoaib: "like Putt Party: 9 per map at most, quality over
quantity, holes that play like puzzles"): holes drawn on a 600 × 340 plan (the approved design canvas), 0.06 units a plan unit, turned and
placed in a ring round the central Summit (`RING`, `CELL` 40) with a base height each, levels 1.5 apart. Every hole has levels joined by
ramps (straight stretches; a turn is a flat stretch meeting the slope; `OV` makes a stretch reach into what it meets at the same height),
drops, a safe way and a risky shortcut. Never leave a sliver narrower than a ball between a rail and a cliff (balls wedge there).
Engine **levels** (`HoleDef.levels`, `drops`): the ball has a height `z`; it rolls only on pieces near its height (`nearestAt`, `supportAt`
picks the highest), higher pieces are cliffs (`cliffs`), `topAt` is the top surface (heightAt uses it), a box piece's reach past a join
(`ext`) never counts as height or cliff. Off a drop line or a jump the ball flies for real (`flyStep`: gravity `G_FALL`, bounces `E_GROUND`,
lands on whatever is below; below `lz.floor` = out, a stroke back); everything on the hole works only at its own height (`lz`, `reach`).
Events `drop`, `bounce`. Saves/bests use the key `canyon9` (the old 18-hole saves are left alone). The old 18 fields used:
`box` pieces (square-ended stretches with rounded outer corners, `Piece.box`; keep a box piece straight, its joins have no edge),
`rocks` (solid circles: rock pillars or `cactus`), `chasms` (no rail: roll or land in one and it's a stroke back, like water;
`bridges` are strips left open across them; the scene cuts them out of felt, rail and island), `jumps` (a ball crossing the lip at
≥ `JUMP_MIN` flies `air` ticks over everything; `airLift`/`rollLift`/`ballLift` give its height for the picture; landing off the
course or in a chasm falls), `gravel` (slow strips), mover `skin` weed/cart/boulder, and `arches` (scenery only, overhead).
Frost Peak reworked 15 Nov 2026 (preview branch `frost9`; Shoaib: "snowballs as obstacles and walking snowmen"): 9 holes on the same plans
(`place`, all turns 0), saves `frost9`, blue-and-white kerbs, plan `ice` sheets, mover skins `snowball` (rolls) and `snowman` (walks and waddles,
faces its way: movers' update in scene.ts). Then "more hilly instead of mazes": no maze walls; hills are plan `ramps` exactly as wide as the
flats they join (straight, so the kerb runs on unbroken; frost ramps use the flats' snow), levels may be raw heights (0.6, 0.9). Never put a
mover in a dip or at the foot of a slope (a ball rests there and gets knocked forever: the checker's "long" count) or along a slope (a mover keeps one height). The old 18 fields below are history. Frost Peak (`frostPeak.ts`, Nov 14 2026, theme "frost": groomed-snow fairways with a corduroy stripe, icy rails, blue-grey cliffs over
a shaded snowy valley, far peaks, falling snow; `frostMaterials` builds on `canyonMaterials`, and the big-field set-up and `canyonHole` /
`canyonMover` serve both): adds `ice` patches (boxes with `MU_ICE`: the ball slides), rock `skin` pine/snowman/crystal (picture only),
mover skins sled/snowball; sand is drawn as snowdrifts. Next planned: Jungle Temple.
Never put a speed pad on a slope (a ball balances on it forever), and keep slopes steeper than about 1 in 9 (a gentler one lets a ball
creep down at walking pace for half a minute). Camera: two fingers slide the view (pinch zooms), right-drag or
Shift-drag with a mouse; `scene.maxDist` 64 on Canyon Mesas. Falls say `lt.fell` (party: water event `v: "fall"`).
Revamp done 15 Nov 2026: all four courses are 9 holes (online tables no longer offer 18 holes; the `holes` option was dropped), the
cover is `minigolfCourses` (the four greens round the cup, two balls knocking together), guide diagrams use course "garden" for Hedgerow
Park (and draw neon/garden/frost in their own colours), and the three mini golf articles, page meta and blurbs describe the four courses.
Frost Peak pars [2,3,3,3,4,3,3,3,4] (par 28); Igloo Hill's plateau is a raw 0.9 high (gentler climb). Party bots plan at most one putt per 8 ticks
(`Party.plan`) and search fewer putts on holes with many surface pieces (`h.segs.length`), so a table step stays under ~300 ms (Canyon ~200).
Course picker: since 22 Nov 2026 the start card's course map (see "Mini Golf frame" above; Clubhouse.tsx is gone). Each course has its own music (`courseMusic` in `audio.ts`: Hedgerow Park
`gardenGolfMusic` (harp, wooden flute, birds), Neon City `neonGolfMusic`, Canyon Mesas `canyonGolfMusic`, Frost Peak `frostGolfMusic`; the old
steel-drum `golfMusic` is only a fallback).
Look (14 Nov 2026, Shoaib: "not just a basic white ring expanding"): mushroom bumpers that squash, lean and flash with sparks out of the
struck side (`postFx`, `spray`, `glints`), soft shockwave rings in the thing's colour, raked sand bunkers / snowdrift mounds (`addTrap`),
3D pebbles on gravel (`addPebbles`), Canyon Mesas borders are low red-and-white striped kerbs (`kerbMat`, Shoaib's pick 14 Nov: no tall rails, no arrows on slopes; drawn straight per outline side from the physics, a thin kerb on a seam where two surfaces only touch, a flat striped lip on drop edges), ice with cracks, a frosted rim and a sliding glint, a dimpled ball that rolls and squashes on landing,
confetti out of the cup (`celebrate`). A 9-hole course has no back nine (solo, Party vs Hops and online tables cap at its length).
`layoutCourse(holes, gap, prefix)` lays any course out. Check a new course with the checker plus a fuzz of random putts
(never outside the field, inside an obstacle or rolling 30 s). Pars come from the checker (bot with human-sized aim/power errors): re-run it after
changing a hole. Guide diagrams: `kind: "lakegolf"` (`LakeGolfDiagram.tsx`, rolled with the real engine).
Party (stage 2, Nov 2026): `party.ts` is one deterministic sim shared by the table and the page: up to 8 balls on the same hole at once,
a timer per hole (`holeSeconds`), ball-to-ball knocks, ? boxes with the solo items plus sabotage (Freeze, Gust, Fog, Swap), Hops bots
for empty seats and leavers. Online = the live plugin `tables/src/plugins/minigolf.ts` (15 Hz snapshots, option holes 9/18; LivePlugin
init/tick get the table ctx); "Party vs Hops" runs the same sim in the browser (`LakeParty.tsx`). Test changes with the node
multi-client sim (2 lagged clients + a bot, one leaving mid-round) before shipping. Stage 3 (planned): teams with abilities, more
courses, Endless, Grand Tour.

## Heartstring (co-op platformer, 16 Nov 2026)
`src/games/heartstring/`: Rosa (pink) and Blu (blue) tied by one string (`ROPE` 5.2 tiles, hard limit; whoever stands on ground holds the
one in the air, `wa`); Pull = a grounded player reels the other in (`REEL_SPEED`). `engine.ts` is a deterministic 60 Hz tile engine;
legend in its header (`#` stone, `p`/`b` solid only for Rosa/Blu, `^` spikes, plates `1 2 3`, gates `! @ %` solid while their plate is up,
glow bridges `x y z` solid only while it is down, `*` stars, `D` door: both inside on the ground finishes). World 1 "Lantern Rooftops"
= 12 levels in `levels.ts`, GENERATED by `/home/claude/tools/hs/gen.py` (edit there, re-run); `/home/claude/tools/hs/sim.ts` plays every
level with scripted inputs (`npx tsx /home/claude/tools/hs/sim.ts [id] [t]`): re-run it after any engine or level change (12/12 must pass).
Jump rises ~2.6 tiles and carries ~4.4; a star counts within 0.75 × 0.8 tiles of a body's centre, and the string caps how high one can jump
away from a grounded partner. `draw.ts` (twilight sky cached per size, stone cached per level, the roofs sit on the frame's bottom, small
screens zoom to ≥ 26 px tiles and follow the pair), `Heartstring.tsx` (modes Two players / Solo with Tab or the switch button; keys by
`e.code`: Rosa WASD, Blu arrows; phone pads per player, below the level upright and over its bottom corners on its side). Progress
`gl-heartstring` (best stars per level, a level opens when the one before is done, across worlds).
Worlds 2 and 3 (17 Nov 2026), 12 levels each in `levels.ts` (WORLD2, WORLD3; gen.py runs `/home/claude/tools/hs/w23.py`), world tabs on the level
list: Clockwork Tower (`<` `>` belts carry you, `s` springs throw you ~5.5 tiles and letting go of jump doesn't cut that flight, `{` `}` clock
blocks solid on the tick / tock, swapping every `CLOCK` 1.5 s, with a dial that blinks red before the swap; a block that comes in where you
stand lifts you on top) and Snowy Pass (`i` ice: slow to start and stop; `~` thin ice: slippery and gone after `THIN` 0.7 s under someone,
back on a restart, `Game.crack`). Look per world (`Level.world`): brass plates, a big clock face and turning gears (`drawBack`) / blue rock
with snow caps, peaks, pines, northern lights and falling snow. Reeling also lifts a partner hanging just below the edge. Check with
`W=2 npx tsx /home/claude/tools/hs/sim2.ts` and `W=3 …` (plans in `plans23.ts`); all 36 levels and all their stars must pass (World 1 still
`sim.ts`). Online: `LEVEL_COUNT` 48, the table's level option offers 1–12 plus 13, 25 and 37 (the first of World 2, 3 and 4).
World 4 "Festival Night" (24 Nov 2026, Shoaib approved the mockup https://claude.ai/artifact/2pqTR8HYXCCJvuWLrnctiz): 12 levels (WORLD4,
`Level.world` 3). Tiles: `o` balloon (solid; landing throws you up `BALLOON` ~3 tiles, `BALLOON_HI` ~4½ when Jump is held as you land),
`l` paper lantern (touch = every `=` lantern bridge solid for `LIT` 4 s, `Game.lit`, ring on the lantern), `h` hook (Pull in the air
next to it catches it, `Body.hang`; a hanging lantern holds the string like ground and never moves for it; Pull again after letting go
of it reels (`hangArm`); Jump lets go (`hangLock` until Pull is released)). Online the hook travels in `Pose.h` (`hookCode`/`hookOf` in
live.ts) so the partner hangs on both screens. Worlds 1–3 are unchanged: a random-input replay through the old and new engine matched
over 500K steps. Look (draw.ts `festSky`, `festBack`: plum night, pagoda, stall roofs, lantern strings, rising sky lanterns, fireworks;
lacquered boards with a red and gold trim). The level design rule learned: the string is 5.2 tiles, so every climb or swing must keep
the partner within it (hook hang centre ≈ ledge top − 3, landing ledge ≈ hang centre + 4 and ~2.2 to the side, balloon gaps 3–4).
Levels are written by a grid builder (specs.py + l<n>.json) and proven by a plan sim (plan.ts helpers, w4.ts plans, check.ts: 12/12, every
star, no deaths); the tools are saved in the project doc `claude/heartstring-world4-tools.md`. Browser check: the plan's key states
replayed in the page (Festival Gate, Hang On) reach the end card with three stars. Level ids must be unique across worlds (W2 has `swing`).
Online (16 Nov 2026, invite only, `live.ts` + plugin `tables/src/plugins/heartstring.ts`, option `level` = first level, names via
`couplePackNames` hs_*): each browser runs the whole level with `Game.only` = its own lantern (only that one is judged for spikes and
stars) and reports it 15×/s (pose, input bits so the partner's pull and jumps replay, spike count, star mask, in the door); the partner is
played from reports (moved on by speed, eased in, snaps past 3 tiles). A rise in the partner's spike count sends both back (`restart`);
stars are joined (`joinStars`); the table calls a level done when both report the door, and `{k:"go", lv, gen}` after a level starts the
next (or the same) one for both (`gen`). Never ends (result null), like Draw Together. Tests: `/home/claude/tools/hs/netsim.ts <lag ms>`
(two lagged clients through the plugin) and `/home/claude/tests/hsnet.py` (two browsers on `wrangler dev` + `pages dev`, port 8790).

## Cinder Cove (fire and water co-op, 21 Nov 2026)
Restart in co-op (2 Dec 2026, Shoaib: "instances where you get stuck"): the restart button shows online too in Cinder Cove,
Heartstring and Huddle Up (Seesaw had it): it sends `{k:"go", lv: <this level>}`, so the level starts again for everyone.
`src/games/cindercove/` (id `cindercove`, /games/fire-and-water-game/; slugs on each market's own words from Ahrefs: tr ates-ve-su
(ateş ve su 171K KD 3), pl ogien-i-woda (22K), pt fogo-e-agua (21K KD 0), es fuego-y-agua (10K), de feuer-und-wasser (2.3K),
fr jeu-feu-et-eau, it fuoco-e-acqua, nl vuur-en-water, sv eld-och-vatten; ja/ko cinder-cove). The NAME stays Cinder Cove in every
language (Shoaib: "Ember & Tide" read as a rip-off); the search titles (`gameSeo.cindercove`) lead with the local term. Shoaib approved
the "GameLake co-op games" canvas (https://claude.ai/artifact/DPjXvCbYjRHkB2NikpFETG), landscape phone layout.
- `engine.ts`: deterministic 60 Hz tile engine forked from Heartstring's (no string). Wick (0, fire) and Drip (1, water), legend in its
  header: `l` lava / `w` sea / `t` tar are SOLID floors judged by `deadly(k, c)` when someone stands on them (a fall sends both back,
  like spikes); `o` sparks (Wick's) and `e` pearls (Drip's); `E`/`Q` each friend's own door; plates/gates/glow bridges as Heartstring;
  `v` steam vent: while Wick stands on it (`g.hot`), `steamCols` rises STEAM tiles and carries Drip to its top, where she hovers and
  may jump. Stars: home + every gem + under the level's `par` (`starsOf`). Board `stars` like Heartstring.
- Levels: `levels.ts` is GENERATED by `/home/claude/tools/cc/gen.py`; `/home/claude/tools/cc/check.ts` proves every level with a plan
  of phases (who moves, where the other waits, goal) by BFS over real engine steps, and that every gem is reachable by its owner.
  Re-run both after any engine or level change (10/10 must say ok).
- `CinderCove.tsx`: own frame with the Cozy kit (CozyBar with gems/time/restart, CozyStart with Two players and Online cards, a level
  list, `cozyEnd` end card in the game's look, `cz.online` online card). Phones go full screen from the tap that starts a level; on
  their side the pads sit over the bottom corners (Wick left, Drip mirrored right), upright under the level with a "turn" tip.
  Own sound effects in `audio.ts` (spark, pearl, steam, fizzle/sizzle falls), music gameMusic `cindercove`. Cover is rendered from the
  real drawing code (`/home/claude/tools/cc/cover/`: entry.ts + shot.py).
- Online (`live.ts` + plugin `tables/src/plugins/cindercove.ts`): built like Heartstring's (each browser judges its own friend,
  reports 15×/s, a rise in the partner's fall count sends both back, gems joined as a mask, done when both report their door). No
  table options: either player opens any level at any time from the strip under the game (`{k:"go", lv, gen}`), Next/Again use the
  same. Seat 0 is Wick. Quick match with strangers is allowed (`noHops: true`, Hops can't play it). Tests:
  `/home/claude/tools/cc/plugsim.ts`, `/home/claude/tests/cc/play.py` (desktop level 1 to the end card with Playwright's clock and
  `plan1.ts`'s keys; phone shots), `net.py` (two browser PROCESSES, a background tab's rAF is paused: table by code, level 1 home on
  both, Next level, a tar fall on level 2 resets both), `full.py` (full screen phone sideways/upright and desktop).

## Three-Legged Dash (pairs race to a beat, 21 Nov 2026)
`src/games/threelegged/` (id `threelegged`, /games/three-legged-race/, ja 二人三脚ダッシュ /ja/games/ninin-sankyaku/; Ahrefs US "three legged
race" 1.0K KD 0 + "3 legged race" 700, JP 二人三脚 1.6K KD 0, every other market under 900, so local names with plain slugs; questions
≤ 20, so no guide articles). "Sports Day" paper-cut look (Shoaib picked B of the canvas https://claude.ai/artifact/DPjXvCbYjRHkB2NikpFETG,
boards DashFair/DashSports/DashToy): white sticker edges, navy ink, Baloo 2 (`/fonts/boardroom.css`), own Cozy frame, sideways phones.
- `engine.ts` (deterministic, shared with the table): a race runs to a beat (`beatAt`, 4 count-in beats); beats alternate TIE (tied legs)
  and OUT; both partners tap Step on every beat; a beat is judged after its window (`WINDOW_MS` + `grace`): both within `PERFECT_MS` of
  the beat and `SYNC_MS` of each other = a stride (speed `STRIDE` × bpm, a little more with the streak), both tapped but off = wobble, a
  miss or a double tap = trip, two trips in a row = tumble (`DOWN_MS`). Hurdles across every lane: both Jumps within `JUMP_SYNC` → `AIR_MS`
  in the air; no jump = crash (hurdle knocked, `CRASH_MS`). Hops pairs and Hops partners tap by `hash01` (order-free), `BOT` per difficulty.
  A jump pressed together while the hurdle is within `APPROACH` but too far to clear is held (`Pair.hold`) and takes off with the
  hurdle mid-leap (21 Nov 2026, Shoaib: "the jump is too short"; the skill is jumping together, not the take-off spot; check with
  `/home/claude/tools/dash/earlyjump.ts`). A race ends 2.5 s after the last pair of people finishes, and the band stops as soon as the
  pairs played on that device are home; finish/win chimes are short soft sines (the old high ones rang on).
- `cup.ts`: three races (`COURSES`: Warm-up 40 m, Hurdles 60 m, The Final 80 m; bpm per difficulty), points 4/3/2/1, `BREAK_MS` standings.
- Phones play sideways only (see "Sideways-only games").
- Same device: one pair on a phone (STEP + JUMP pads in each corner), one or two pairs on a keyboard (A/W, L/I; V/F, N/J; N not M for
  AZERTY). People's pairs are lanes 3 (and 2). Online 2–8 (`live.ts` + plugin `tables/src/plugins/threelegged.ts`): the TABLE runs the
  cup and judges every beat (`GRACE_MS` 320 for taps on their way); browsers send each tap/jump on the race clock (table time − `t0`,
  the clock offset from the smallest snapshot gap) and draw from snapshots; seat pairs fill the front lane first (`laneOf`/`seatOf`);
  Hops runs empty seats (whole pairs or a partner). The band (`audio.ts` `beat`) is scheduled on the beat: Music switch = the band,
  Sound only = a click per beat. Boards: vs Hops wins per difficulty + Online (`finishVs`).
- Checks: `/home/claude/tools/dash/sim.ts` (people of different timing vs Hops on each course/difficulty), `netsim.ts <people> <lag> <jitter>`,
  `plan.ts <diff> [grace]` (perfect taps + jump times for the browser tests), tests in `/home/claude/tests/dash/`: `cup.py` (desktop, taps
  scheduled inside the page on the exact beat, whole cup to the end card), `phone.py` (sideways + upright), `net.py` (two browser processes
  on wrangler dev + pages dev; a WebSocket hook gives the page the snapshots, taps on table time). Cover `/home/claude/tools/dash/cover/`.

## Huddle Up (party co-op for 2–8, 21 Nov 2026)
`src/games/huddleup/` (id `huddleup`; slugs on each market's own term: en online-party-game, de partyspiel, it giochi-di-gruppo,
pl gry-imprezowe, sv sallskapsspel, ja party-game, the rest huddle-up; Ahrefs numbers in games.ts; no guide articles: no
question term reaches 900). The name stays Huddle Up everywhere (ja ハドルアップ, ko 허들 업). "Clay Sunset" look (Shoaib picked B of
the artwork options on the co-op canvas https://claude.ai/artifact/DPjXvCbYjRHkB2NikpFETG): soft clay blobs, terracotta hills, Fredoka
(`/fonts/huddleup.css`, OFL), own Cozy frame, sideways phones like Cinder Cove.
- `engine.ts`: deterministic 60 Hz tile engine (legend in its header). Everyone must reach the 2 × 2 door, which only opens with the
  key; crates show "pushers/need" and slide only while that many push (`needOf` caps the need at the people playing, `crew`);
  friends stand on friends' heads; plates pressed by any crate or enough friends, gates never close on someone. A sweep lets
  through anything already overlapping at its start (online, a friend or crate eased in from a report used to lift people on top
  of it and walk them over crates that should stop them); online crates move toward the table's copy with `settleCrate`.
- `levels.ts` is GENERATED by `/home/claude/tools/hu/gen.py` (10 levels, 34 × 15); `/home/claude/tools/hu/sim.ts` plays every level
  with role bots for 2, 3, 4 and 8 friends (`N=`): re-run both after any engine or level change ("all ok").
- Camera: zooms smoothly to keep the group in view (at most 10 rows tall). Same device 2–4 on one keyboard (WASD, arrows, J L I,
  F H T; phones 2 with mirrored pads). Board `stars` (stars over all levels).
- Online 2–8 (`live.ts` + plugin `tables/src/plugins/huddleup.ts`, `noHops`, quick match allowed): each browser steers and judges its
  own friend and reports 15×/s; the table runs the engine in `table` mode with the friends placed from reports and owns crates,
  plates, key, door and done (everyone present in). Either player opens any level from the strip (`{k:"go", lv, gen}`).
  Tests: `/home/claude/tools/hu/netsim.ts <level> <lag ms>` (two lagged clients + the table; `SKEW=2.5` runs the pages' clock faster,
  like Playwright's), `/home/claude/tests/hu/play.py`, `net.py` (two browser processes on wrangler dev + pages dev; blind key
  scripts, so a run can miss a jump: rerun before suspecting the game), `full.py` (full-screen corners).

## Goo Squad (io territory game, 23 Nov 2026)
`src/games/goosquad/` (id `goosquad`, /games/goo-squad/ in every language; ja グースクワッド, ko 구 스쿼드; genre `io` in GENRES; Ahrefs in
games.ts: US io games 167K KD 82, TR io oyunları 10K KD 0, BR jogos io 8.6K, JP ioゲーム 5.1K, PL gry io 4.4K, ES juegos io 3.0K, KR
io게임 2.5K + 땅따먹기 2.1K; the titles in gameSeo lead with each market's io term). Paper.io-style, 16 blobs in 8 squads of two
(seats 0+1, 2+3 …). Look B "Craft Mat" (glossy slime on a plain green cutting mat on a wooden desk, no props: Shoaib, 22 Nov 2026).
"Goo Turf" was taken by another game; Goo Squad was free (Shoaib picked it).
- `engine.ts` (pure, seeded, 60 Hz `step`, shared by the browser and the table): N 170 cells of CS 20 px, trails, `claim` (BFS from the
  edge), stitch (partners' lines touching claim both), splat (touching a rival's line; crossing your own), ghost `GHOST_S` 5 s (partner
  revives, once per `REVIVE_CD_S` 45 s; an enemy pops it), `SHIELD_S` 3 s, Hops' blobs (`think`: rectangle loops, run home when someone
  nears the line, hunt lines and ghosts). Owner changes and events are queued (`takeChanges`, `takeEvents`).
- `render.ts`: WebGL2 goo (two RGBA occupancy textures blurred to 3×, only the changed rectangle; heightfield gloss, per-squad finishes:
  glitter, cloud, butter, clear, pearl), trails as GPU capsules joined to their squad's land as one goo (`fld` = a + b − ab: the line flows out
  of the land like Paper.io's, a little lower and paler, no outline; Shoaib, 24 Nov 2026) and shaded over others' land, so your
  line always shows, the striped claim preview
  in your squad's colour, the desk + mat baked once; blobs, names and pop-ups on a 2D canvas. The frame watch only drops the goo to 1×.
- `GooSquad.tsx` (Cozy kit frame): the mat runs behind the start card (Hops' blobs, camera on one of them). Play = "Finding your room…"
  (1.6 s) then you take a seat in that running room next to a partner; ordinary names (`names.ts`), never "bot" (Shoaib, 22 Nov 2026:
  bot labels make a room feel dead). No timer: splatted and no revive = the splat card (best share, splats, time), Play again respawns
  you by your partner. Board `goosquad-solo` = the most cells your squad held in a run (BOARD_TABS label "Biggest turf").
- Party room (online, `friendsOnly`, `pickSeats`, sizes 2–16 even): `live.ts` + live plugin `tables/src/plugins/goosquad.ts` (20 Hz, the
  table steps the engine and steers Hops' seats; a person sends only `{k:"a", a}`; snapshots = blob rows + owner runs since that seat's
  last snapshot, the whole mat RLE + trails on arrival or `{k:"full"}`; `{k:"back"}` = Play again). The browser predicts your own blob and
  eases it onto the table's (`me.hist` matching), others are drawn 110 ms behind. In party rooms Hops' seats show "name · bot".
  Signed-in players' names come from their account (locked; guests get the site's guest names).
- Drop-in rooms (23 Nov 2026, Shoaib: "that's the entire part of io games"): Play = POST `/rt/room` (functions/rt): the Lobby object
  `rooms:goosquad:<region hint>` lists running public rooms with their people count (`/room-set`, `/room-find`; entries older than 90 s
  drop, `held` counts seats promised but not yet taken); Play joins the fullest room with a free seat, else opens a new one (`room` in
  /init, `State.room`; it starts on its first person). Joining a running round takes a Hops seat, the partner seat of a person first
  (`join` in tables/src/index.ts, `GameMeta.dropIn`), and the plugin's `seated` hook hands that blob over (`takeOver`: squad and land
  kept, trail cleared, shield); a person who drops off past `AWAY_S` gives the seat back to Hops, and the room closes (and leaves the list)
  when no people are left. Party rooms take drop-ins the same way. Public rooms send no left/back notices. The finding card says only
  what the table reports (how many other people are in the room). No /rt (static server, embeds) = the offline Hops room.
  Talking (23 Nov 2026): the quick emotes button sits above the minimap in every online room (`EmotePicker`, now exported from
  Online.tsx; the emote floats over the sender's blob and shows in the feed); party rooms add the table chat (`TableChat`, gated as
  usual: accounts with 3 online games). Public rooms are strangers, so emotes only, like quick match. A person dropping in shows
  "{name} joined the room" / "… your new partner!" in the feed (`joined`, `mateJoined`). The dock stops pointer events so a tap on it
  never steers. Test `/home/claude/tests/goo/talk.py`.
  Smooth online play (23 Nov 2026, Shoaib: "jittery, jerks then a delayed splat over trails"): the table's row is matched to
  your predicted path by place AND time (`hist` carries times, `lag` is learnt; nearest-place alone picked the wrong moment where a
  line crosses itself) and the difference eases in over frames (`cx/cy`), never a jump. Splats are foreseen on the page (`foresee`:
  crossing your own line past its newest 6 squares, or touching a rival's line, read from the renderer's paths): shown at once, the
  table's own event then says nothing new (`guess`), and a guess the table hasn't agreed to within `GUESS_MS` 700 is taken back.
  Others' splats show from the newest snapshot, not 110 ms later. Test `/home/claude/tests/goo/jit2.py`.
  Test `/home/claude/tests/goo/drop.py` / `drop2.py` (wrangler dev + pages dev: A and B land in one room as partners, B leaves,
  an empty room closes and the next Play opens a new one).
- Rounds (2 Dec 2026, Shoaib: "when space runs out you can't spawn on someone else's colour, so we end with one winning duo"):
  a squad that lost everyone gets a new base only on FREE room (`freeSpot` returns null, never another squad's land); no room =
  out of the round (`elim`, row flag 32). Once `END_FILL` 65% of the mat is owned the endgame starts (`g.end`, sticky, event `end`):
  a splat is for good unless your partner revives your ghost, a squad all out leaves its land free, and the last squad left wins
  (`win`); after `END_S` 180 s of endgame the biggest squad still in wins. `WIN_S` 8 s later `newRound` clears the mat and every
  squad starts on its base again (`round`: the page closes the splat card). Snapshots carry `rd` while it's endgame/won. Elim
  players get "Out of the round" with Watch the round. Bot rounds last ~7 min (`/home/claude/t/goo/rounds.ts`).
- Fixes (23 Nov 2026, Shoaib): a knot in your own line splats (`SELF_GRACE` 3 squares, was 6; the page's foresee uses the same);
  Play again online waits for the table to put you back (`backAt`, resends `back` each second, `BACK_MS` 4 s) instead of showing the
  splat card again from snapshots already on their way; your claim is coloured in the moment you get home (`predictClaim`, the
  engine's claim on the renderer's path) and settled by the table's `cap` or after `CLAIM_MS` 1.6 s (`settleClaim` puts back what
  the table didn't take; runs that change nothing aren't redrawn); your line is local (`own[cell] !== team`); your blob moves by
  the real frame time (a 50 ms cap left it behind the table on slow phones and it was pulled back with a jerk); `LIVE_HZ` 30 (was
  20; ~12 KB/s a person, tick CPU unchanged); others are drawn behind by the measured snapshot gap + jitter (45–160 ms, was 110).
  The start card hugs its content (`.card` no fixed height). Test hook `window.__goo()` with `__GL_TEST__`; test
  `/home/claude/tests/goo/fix.py` (wrangler dev + pages dev, 75 ms each way on the socket; Hops sometimes splats the test blob:
  rerun), engine `/home/claude/tools/goo/knot.ts`, `selfsim.ts`, `hz.ts`.
- Frame (23 Nov 2026, Shoaib: no corners or box inside the frame): `.frame` on the Cozy root drops its padding, the bar is the top
  strip and the mat runs to the frame's other three edges (rounded on the page, square in full screen); no `edgeField`.
- Tests: `/home/claude/tools/goo/plugsim.ts` (10 min of a room through the plugin: tick time, KB/s), `/home/claude/tests/goo/play.py pc|ph`
  (start card, a claim, a self-splat to the splat card), `net.py` (two browsers on wrangler dev + pages dev: invite, join, both on the mat).
  Cover from `/home/claude/tools/goo/cover2.py` (a staged frame of the real renderer). Guide how-to-play-goo-squad, diagram kind `goo`
  (`GooDiagram.tsx`). Project doc gamelake-goo-turf.

## Kite Fight (io kite fighting, 23 Nov 2026)
`src/games/kitefight/` (id `kitefight`, /games/kite-fight/, pt /pt/jogos/jogo-de-pipa/ on BR "jogo de pipa" 3.3K KD 0; ja カイトファイト, ko 카이트 파이트;
genre `io`, in `IO_IDS`). Built under Shoaib's rule of 23 Nov 2026: a game that exists nowhere else is made whatever its volume. Look B
"Above the Clouds" of the canvas "Kite Fight: looks and screens" (https://claude.ai/artifact/87eF2gMCKWaNee6tPRAFd3), with kites drawn far
better than the mockup (Shoaib approved the sheet): golden-hour sky, Gabarito self-hosted (`/fonts/kitefight.css`), own Cozy frame.
- `engine.ts` (pure, seeded, 60 Hz, shared with the table): 16 kites in squads of two (seats 0+1 …), a disc sky of radius `R` (the wind turns you
  back past `R - EDGE`), a kite flies on at `SPEED` (`BOOST` while Pull is held, costing `BOOST_COST` a second) and its string is the path it
  flew, cut to `len` from the far end (points every `SEG`, `i0` start index). Spools: `SP_BASE` plain ones (1 m, respawn at once) + up to
  `SP_DROP` gold ones from cut strings (`DROP_WORTH` 2 m, fade after `DROP_S`). Cutting (`checkCuts`, every 3 steps, grid buckets): the path a
  kite swept since its last check within `HEAD_R` of another squad's string cuts it; within the last `NECK` (15 m) the kite is cut loose
  (cutter gets a quarter of its string, half falls as spools), further back only the old end falls away (`chop`). Shield `SHIELD_S` after
  launch; Hops never targets a kite younger than `GRACE_S` (a new player's first moments; a test kite was cut 6 s in before this) and prefers
  long strings. Bots (`fly`): dodge a kite heading for their neck, attack necks (`agg`), now and then fly through strings for spools, else
  spools. Sims `/home/claude/tools/kitefight/sim.ts` (cuts a minute, a cautious kite's lifetimes ~1.5–3 min), `plugsim.ts` (~10 KB/s a seat).
  Feel (23 Nov 2026, Shoaib: slow to follow the mouse, slow to pick up and fight, card scrolled, end card twice): SPEED 185, BOOST 300,
  TURN 4.4, EAT_R 40, cuts checked every other step, sky R 2450 with SP_BASE 480 (same crowding at the higher speed; the cautious
  sim's lives ~45–70 s median), camera follow 11/s, LIVE_HZ 30. Online like Goo Squad: others drawn behind by the measured snapshot
  gap + jitter (40–160 ms), your kite moves by the real frame time, Fly again waits for the table (`backAt`, `back` resent each
  second, `BACK_MS`) so old "cut" rows never reopen the end card, and the cut's end-card timer carries a run token (`runTok`).
  Spools you fly over vanish at once with the reel sound (`pendSp`, put back after `GUESS_MS` 750 if the table didn't take them) and
  running through a string snips/sparks at once (`guessHere`; the table's own cut/chop then makes no second sound). The start card
  hugs its content (`.card` max-height + scroll, CozyStart made static inside it as in Goo Squad). Test `/home/claude/tests/kitefight/again_net.py`.
  Stutter (23 Nov 2026, Shoaib: "random jerking, feels like it stutters"): solo frames are drawn BETWEEN the last two engine steps
  (`prevX/prevY/prevA`, `al = acc / STEP`): drawn straight from the 60 Hz engine a kite stood still 1 frame in 10 and jumped two
  steps the next. Online, others are placed on the TABLE's clock (snapshot `t`, `Snap.at` is table ms), drawn `clk.dly` behind it
  (1 period + the latest arrival of the last 3 s, eased: up fast, down slowly) through a smoothed offset (`offS`); a repeated or
  out-of-order snapshot is skipped, never a reason to empty the timeline; past the newest one a kite flies on along its heading
  up to 220 ms and the difference is eased in (rate 20/s), never snapped. Kite sprites come in fixed sizes a third of an octave
  apart (`sizeBucket`, `playSprite`): a size not made yet borrows the nearest made one and is made later, one a frame
  (`warmSprite`); per-pixel sizes had re-rendered every kite with its blurred shadow whenever the zoom eased. The cloud tile
  re-bakes only when it needs MORE detail (`ts > tileScale * 1.35`): the quality drop used to re-blur it mid-flight (~1 s freeze on
  a throttled phone). Tests `/home/claude/tests/kitefight/jerk.py pc|ph <cpu>` (frame gaps, frames where your kite stood still,
  long tasks), `jitnet.py [base]` (online, every socket message held 40–120 ms IN ORDER: share of rough frames for you and the
  others; 0% after the fix, ~40% before), `seq.py` (one kite's movement per frame). Many local test rooms hit the rt rate limit
  (429): clear D1 `attempts` in `.wrangler/state`.
  Circling lurch (23 Nov 2026, Shoaib: circling shot the kite/blob forward "as if teleported"): pages sent the POINTER's direction and the
  table turned toward it on its own; with the pointer near straight behind (circling) the table could turn the other way round, the paths
  split and the page snapped to the table (165 u in one frame). Kite Fight, Goo Squad and Firefly Choir now send the heading the page is
  really flying (`me.ang`), and a correction moves your character at most half its speed a frame. Test `/home/claude/tests/circle/circle.py
  kite|goo|choir [base] [lag]` (mouse orbits the centre; per-frame jumps of your own character). Any new predicted game sends its heading.
  Near others (23 Nov 2026, Shoaib: "all io games start bugging out near bots/players"): the three games share `src/games/shared/predict.ts`.
  `reconcile` matches the table's row to the moment this page had you there and measures the miss THERE (it used to measure to where you
  are now, so a row made late by a network stall snapped you back hundreds of units); only a miss over 320 units moves you to the row,
  smaller ones slide in (half your speed, up to 2.5× for big ones). `remember` keeps 1.5 s of history by time (144 Hz screens filled 90
  entries in 0.6 s). The heading sent leads the screen's by up to `LEAD_S` 0.15 s of turning (sent bare, the table stopped turning
  whenever the next message was late and the circles drifted apart). Others: `chase` moves them at their own speed and pulls them to
  the rows at most 1.5× it (no racing or 120-unit teleports), on for `EXTRA_MS` 500 past the newest row; Goo Squad's others are now on the
  table's clock like Kite Fight's (they were placed by arrival time, which wobbled with the network). Goo aims from the blob on screen,
  not the screen's middle, and its camera follows the same at any frame rate. Tests `/home/claude/tests/near/kite5.py <lo> <spread> <cpu>
  <stall>` (each socket message held lo..lo+spread ms, 1.5% held `stall` more; your step, the correction size, others' steps), `goo.py`.
  Wound-up heading (23 Nov 2026, Shoaib: kite/blob wouldn't go up and kept being pushed down, its string far away, then a teleport):
  the pages' angle difference was `(a − b + 3π) % 2π − π`, and JS `%` keeps the sign, so once your heading had wound past a turn or two
  (circling one way) the page turned the WRONG way round and sent that to the table. `angDiff` in the three pages now wraps properly and
  keeps `me.ang` within −π..π; Goo's engine (shared with the table) wraps its own heading too. Never use that `% 2π` form for angles.
  Test `/home/claude/tests/wind/wind.py kite|goo|choir [base] [lag] [steps]` (circle one way, then point up: must fly up).
  Safety: no "cerol"/glass-coated line anywhere (dangerous and often illegal in Brazil): the gold part is just the neck (pt pescoço).
- `art/kite.ts`: each kite drawn ONCE per shape × paint × size into a sprite (ripstop weave, billowed light per sail half, hem, stitching,
  gold rim towards the sun, carbon spars, tip caps) + a blurred shadow sprite; `drawTail` = twisting ribbon tails (twist by length).
  `art/sky.ts`: cloud banks seen from above, each layer blurred ONCE (blur per puff was far too slow), `paintCloudTile` seamless.
  Sheet tool `/home/claude/tools/kite/sheet.ts`.
- `render.ts` (2D canvas): screen-space golden air, the cloud tile at 0.82 parallax, storm past the edge, spools, strings (shadow, cotton line
  tinted by the kite, the neck in glittering gold), tails (follow-the-leader chains), kites, names, sparks/pops; `mini` the minimap. Phones
  see ~540 units across the short side, computers ~760, zooming out a little as your string grows.
- `live.ts` + live plugin `tables/src/plugins/kitefight.ts` (20 Hz, `dropIn`, party rooms `friendsOnly` 2–16 like Goo Squad): rows
  [x, y, ang, flags (alive, pull, out, shield, shape, paint), len]; strings are NOT sent: pages rebuild each from where the kite has been
  (`extend`, trimmed by `len`), so chops trim the same way; spool changes `c`, on arrival every spool `sp` and string `f`. Inputs `{k:"a", a,
  b}` (b = Pull), `{k:"look", s, p}`, `{k:"back"}`, `{k:"full"}`. Your own kite is predicted like Goo Squad's.
- Page: start card with shape (Diamond / Fighter / Hexagon) and 8 paints (`gl-kitefight-look`), best `gl-kitefight-best` (metres); board
  `kitefight-solo` = the longest string in a run. Pull = Space / Shift / left mouse button / the round Pull button on touch screens. Test hook
  (`__GL_TEST__`): `__kite()`, `__kiteCutMe()` (offline). Guide how-to-play-kite-fight (diagram kind `kite`, `KiteDiagram.tsx`). Cover
  `/home/claude/tools/kitefight/cover.ts` (a staged frame of the real renderer). Tests `/home/claude/tests/kitefight/play.py pc|ph en|pt|ja|de`
  (start card to the end card and Fly again, out/ on 8791), `net.py` (two browsers on wrangler dev + pages dev: same sky as partners, B leaves).

## Firefly Choir (io rhythm game, 23 Nov 2026)
`src/games/fireflychoir/` (id `fireflychoir`, /games/firefly-choir/ in every language; ja ホタル合唱団, ko 반딧불 합창단; genre `io`, in `IO_IDS`). Built
under Shoaib's rule for games that exist nowhere else (no io game plays to a beat). Look D "Moon Garden" of the canvas "Firefly Choir: looks and
screens" (https://claude.ai/artifact/XbULVUSwdmgXqHW3YdQ5wB): a walled night garden from above, frosted-glass navy cards and HUD, warm gold for you
and every button, Instrument Serif titles (self-hosted `/fonts/fireflychoir.css`, OFL) over Figtree; own Cozy frame.
- `engine.ts` (pure, seeded, 60 Hz, shared with the table): 16 leads, FFA. One beat for the whole garden: beat n at `n × BEAT_S` (0.6 s) of the
  room's own time. `blink(g, k, at)`: within `WINDOW` (0.13 s) of a beat not yet sung and not muted = a song (`PERFECT` 0.05 s widens the ring),
  else the streak breaks and the lead is muted through the next beat's window (so fast tapping never works). A song (`pulseOf`: base + size +
  streak) brings in every wild firefly inside it and takes from every rival inside it whose `power` (1 + streak + a little for size) is lower
  (a choir more than twice your size only needs an equal song); a rival left under `SCATTER_UNDER` scatters (the run's end). Quiet leads drift
  apart from `DRIFT_AFTER` beats. Light is conserved: base wild ones caught come back after `W_BACK_S` only while the garden holds fewer than
  `BUDGET` fireflies in all, scatters and drifts drop their fireflies as wild ones. Hops: three in sixteen are near-perfect singers who chase the
  biggest choir; the rest hit `skill` of their beats (`plan`, planned one beat ahead). Sim `/home/claude/tools/fireflychoir/sim.ts` (`SPREAD=` a
  player's timing error: ~15 Hops scatters a minute, a 60%-hit player lives 5 min, a near-perfect one can own most of the garden).
- Online (`live.ts` + live plugin `tables/src/plugins/fireflychoir.ts`, 30 Hz, `dropIn`, party rooms `friendsOnly` 2–16 like Goo Squad/Kite
  Fight): a person sends `{k:"a", a}` and `{k:"b", t}` where `t` is the TABLE time the blink was pressed on that screen; the table judges it
  there, clamped to `MAX_LAG` (0.5 s) before its own now and never after it. The page keeps the table's clock from the snapshots' `t` (quickest
  arrival, as Kite Fight) and judges your own blink at once (ring, note, wild ones flying in: `pendW`, put back after `GUESS_MS` if the table
  didn't take them); others' songs are shown when the drawing clock reaches their `t` (`later`). Rows [x, y, ang, flags, n, streak];
  ~15 KB/s a seat (`/home/claude/tools/fireflychoir/plugsim.ts`).
- Sound (`audio.ts`): everything on the garden's beat via `setClock` (garden time now) and `beatTime` (audio time of beat n, earlier by the
  output latency): beat ticks (Sound), the music `choirMusic` (a MusicTrack that schedules harp and pad on the garden's beats, not its own bar
  clock), and your song: a bell up a D pentatonic scale with the streak.
- `render.ts`: garden tile (`art/garden.ts`, seamless, painted once per detail level), the light songs leave on the lawn (`LIT` canvas over
  the garden, fades), hedge, wild fireflies shimmering on each beat, followers (drawn only; up to 64 a choir) flashing in a wave on a song,
  dotted beat ring closing on your choir at each beat, song rings, fireflies changing sides (`flyIn`, `steal`), moon haze + bokeh +
  vignette. Your "garden lit" share is counted from your songs (`litShare`). HUD: Choir / Rank / In time in the bar, Brightest choirs,
  minimap, the eight-dot beat meter, Blink button on touch screens (a second finger on the field blinks too); Space/Enter/click blink.
- Board `fireflychoir-solo` = biggest choir in a run. Guide how-to-play-firefly-choir (diagram kind `firefly`, `FireflyDiagram.tsx`); page guides
  in 12 languages (`/home/claude/tools/fireflychoir/guides.py`). Cover `/home/claude/tools/fireflychoir/cover/` (cover.ts staged with the real
  renderer, esbuild, shot.py). Tests `/home/claude/tests/fireflychoir/play.py pc|ph <locale>` (blinks scheduled in the page on the game's own
  clock, end card, Fly again; out/ on 8791), `net.py` (wrangler dev + pages dev: same garden, the table counts a streak of blinks), `full.py`.
- Made forgiving (23 Nov 2026, Shoaib: "punishing, it should be fun"): a blink counts within `WINDOW` 0.19 s of the beat
  (`PERFECT` 0.07); an off-beat blink costs ONE step of the streak and hushes you `MISS_MUTE` 0.3 s (shorter than a beat minus the
  window, so a slip never costs the next beat, and fast tapping keeps renewing it so it never sings); the streak falls to zero only
  after `REST_BEATS` 4 skipped beats; the near-perfect Hops hit 85–90% (was 94–98%) and no Hops hunts a lead younger than `GRACE_S`
  60 s. The beat ring closes onto a target circle and stays there while a blink counts, and the target lights up ("blink when it
  glows"); a coach line (`hopsStart`) sits under your choir for the first 25 s of a run until you sing 3 in a row. The page's own
  judge mirrors engine.blink: change both together. Sim `/home/claude/tools/fireflychoir/sim.ts` (`TAP` = share of beats tapped):
  TAP=0.6 SPREAD=0.15 survives 5 min and grows, TAP=0.5 SPREAD=0.22 is scattered in 1–2 min.
  io games are now 3 of the 4 that trigger the "make it a category" reminder.

## Shadow Tag (io game of shadows, 23 Nov 2026)
`src/games/shadowtag/` (id `shadowtag`, /games/shadow-tag/ in every language; ja シャドウタグ, ko 섀도 태그; genre `io`, in `IO_IDS`). Built under
Shoaib's rule for games that exist nowhere else (no io game plays tag with shadows that turn with the sun). Solo free-for-all (Shoaib, 23 Nov:
"Solo is perfect"). Look B "Chalk Schoolyard" of the canvas "Shadow Tag: looks and screens" (asphalt with chalk drawings, near-black bar with a
chalk-yellow line, Rubik self-hosted `/fonts/shadowtag.css`); own Cozy frame; mockup generator `/home/claude/shadowmock/gen.py`.
- `engine.ts` (pure, seeded, 60 Hz, shared with the table): a square yard ±`A` 1500 with a fence (`fenceAim`, the page uses it for your own
  runner too), 14 fixed `TREES`. The sun (`sunAt(t)`): a day of `DAY_S` 114 s then `NIGHT_S` 6 s; shadows point away from it (west → north →
  east), length `shadowLen(r, k)` (k long at the ends of the day, short at noon, 0 at night), half-width `shadowW` = 1.2 × radius
  (`radiusOf(glow)`). Each step: a shadow lying on someone drains `DRAIN` 4 glow/s to its caster; all of a player inside ONE shadow for `TAG_S`
  1 s = tagged out (half their glow to the tagger, the rest dropped as motes), so only a bigger player can tag a smaller one. Tree shade
  (`inShade`, moves with the sun) and the spawn shield are safe; night is safe. Motes: `M_BASE` 700 base + dropped ones, picked within
  radius + `PICK`, come back only while the yard holds under `BUDGET` glow; glow over `LEAK_FROM` spills behind you as motes (no hoarding).
  Dash `DASH_X` for `DASH_S`, wait `DASH_CD`. Hops (`run`): flee a bigger player's shadow (to tree shade if near), hunt a smaller player out of
  shade (sticky `prey`, stands so his shadow's middle falls on them), else motes; never hunts anyone younger than `GRACE_S` 75 s. Sims
  `/home/claude/tools/shadowtag/sim.ts` (Hops vs Hops: ~1–1.5 tags a minute), `naive.ts` (a careless person lasts 1–10 min, `CARE=1` a
  careful one), `plugsim.ts` (~15 KB/s a seat).
- Online like Firefly Choir (`live.ts` + live plugin `tables/src/plugins/shadowtag.ts`, 30 Hz, `dropIn`, party rooms `friendsOnly` 2–16):
  rows [x, y, ang, flags (1 alive, 2 dashing, 4 out, 8 shield, shirt << 4), glow, hold (under + 1) × 16 + progress/15]; inputs `{k:"a"}`,
  `{k:"d"}` dash, `back`, `full`, `look`. The sun comes from the table's time (`t`), no message. Your runner is predicted (predict.ts, heading
  sent with LEAD_S), motes you run over vanish at once (`pendM`, put back after `GUESS_MS` if the table didn't take them), your dash is
  predicted too.
- `render.ts`: asphalt tile (`art/asphalt.ts`), chalk drawings in world space (grain pattern over the strokes), grass + fence outside, every
  shadow on one layer (`multiply`, never darker where two overlap), your shadow's dashed edge, motes, players from above (shirt shoulders,
  hands, cap with brim, a warm glow halo), canopies over them (you show through as a dashed ring), tag rings, glow flowing out of drained
  players, sunrise/sunset light and the night tint. HUD: sun arc ("Sunset in 0:41"), Brightest glow board, minimap, feed, coach line (20 s),
  "Get out!" while held, Dash button with its wait as a ring. Sound effects `audio.ts`; music gameMusic `shadowtag`.
- Retuned 2 Dec 2026 (Shoaib: "more shine, easier to find, tagging takes too long"): M_BASE 1100 motes (was 700), BUDGET 4600, M_BACK_S 4,
  PICK 30, motes drawn bigger (44 px); TAG_S 0.6 s (was 1), DRAIN 6.
- Tagging (2 Dec 2026, Shoaib: "it requires too much precision"; picked A + B): a tag needs only the victim's MIDDLE in a shadow
  wide enough to hold them (`sr >= rv`, so still only bigger tags smaller), and the ring never resets: it fills while they're in,
  drains at `HOLD_FADE` 0.35 when they slip out, halves when another shadow takes over. TAG_S back to 1 s, DRAIN back to 4
  (the shorter tag of earlier that day was reverted). Bot-only rooms tag ~9–10 a minute either way (`/home/claude/t/st/sim.ts`).
- Indexed in English only (`indexIn: ["en"]` in games.ts, Shoaib's pick under the no-thin-translations rule, 23 Nov 2026): the other 11
  language pages work for players but say noindex and are left out of the sitemap and hreflang (`indexOnly` in seo.ts, sitemap.ts). A new
  game whose name only one market searches does the same.
- Board `shadowtag-solo` = brightest glow in a run. Guide how-to-play-shadow-tag (diagram kind `shadow`, `ShadowDiagram.tsx`); page guides in 12
  (`/home/claude/tools/shadowtag/guides_*.py`, `splice_guides.py`). Cover `/home/claude/tools/shadowtag/cover/` (cover.ts staged with the real
  renderer, esbuild, shot.py, a warm grade). Tests `/home/claude/tests/shadowtag/play.py pc|ph <locale>` (out/ on 8791), `net.py` (wrangler dev
  + pages dev: same yard, the table's motes), `full.py`.

## Domino Rush (io domino game, 23 Nov 2026)
`src/games/dominorush/` (id `dominorush`, /games/domino-rush/ in every language; ja ドミノラッシュ, ko 도미노 러시; genre `io`, in `IO_IDS`;
`indexIn: ["en"]` like Shadow Tag). Built under Shoaib's rule for games that exist nowhere else; solo free-for-all (Shoaib, 23 Nov 2026). Look B
"Bauhaus Blocks" of the canvas "Domino Rush: looks and screens" (mockup generator `/home/claude/dominomock/gen.py`): warm paper with a ruled
grid, flat poster primaries, hard black shadows, black bar with a yellow line, Archivo Black (`/fonts/dominorush.css`, files shared with Two
Truths); own Cozy frame.
- `engine.ts` (pure, seeded, 60 Hz, shared with the table): 16 runners, a square floor ±`A` 1500 (`edgeAim`, the page steers your runner with
  it too). While you hold dominoes, one stands behind you every `SPACING` 16 (a pool of `D_MAX` slots: dx/dy/da/dOwn/dState/dBy/dPrev/dNext,
  free stack); packs (`P_BASE` 260, `PACK` 5, back after `P_BACK_S`) refill the hand (`START_HAND` 24). `topple` starts a wave at your newest
  domino (`k.last`); each landing domino (`FALL_T`) knocks over its line neighbours and ANY standing domino within `CHAIN_R` (grid `CELL` 64),
  so waves cross into other lines and every domino that falls scores for whoever started the wave. A hostile wave in your line sets `danger`
  (red ring); reaching your newest domino while you're within `HEAD_R` knocks you out (shield `SHIELD_S` after launch; Hops leaves anyone
  younger than `GRACE_S` alone). Lives (`gen`, `dGen`, `dByGen`, 23 Nov 2026): a respawn or a person taking over Hops' runner starts a new
  life, so dominoes and waves of an earlier life never score for, warn or knock out the new one (a takeover used to inherit Hops' points and a
  still-running wave). Bots `run`: topple on danger, after crossing prey, at a wanted length, cross long rival lines, else packs. Sims
  `/home/claude/tools/dominorush/sim.ts` (~3–4 outs a minute), `naive.ts`, `plugsim.ts` (~17 KB/s a seat; positions are whole units).
- Online like Shadow Tag (`live.ts` + live plugin `tables/src/plugins/dominorush.ts`, 30 Hz, `dropIn`, party rooms `friendsOnly` 2–16):
  rows [x, y, ang×100, flags (1 alive, 2 danger, 4 out, 8 shield, look << 4), pts, hand, line]; dominoes as a change log of 4-tuples
  [slot, owner << 2 | 0, x, y] stood / [slot, by << 2 | 1] falling / [slot, 2] cleared (whole floor on arrival, `full`), packs [slot, x, y];
  inputs `{k:"a"}`, `{k:"t"}` topple, `back`, `full`, `look`. Your runner is predicted (predict.ts), packs you run over vanish at once (`pendP`).
- Page: start card with 8 colours (`gl-dominorush-look`), Topple = Space / left click / the round button on touch screens (a second finger
  too), the HUD's Points / Rank / Hand, Top scores, minimap, feed, coach line, the danger banner. End card: points, biggest topple (points a
  wave scored, counted from the pts at its topple), top place, time. Board `dominorush-solo` = most points in a run. Test hooks `__rush()`,
  `__rushOut()` (offline). Guide how-to-play-domino-rush (diagram kind `domino`, `DominoDiagram.tsx`); page guides in 12
  (`/home/claude/tools/dominorush/guides.py`, `splice_guides.py`). Cover `/home/claude/tools/dominorush/cover/` (cover.ts staged with the real
  renderer, esbuild, shot.py at 2×). Tests `/home/claude/tests/dominorush/play.py pc|ph <locale>` (out/ on 8791), `net.py` (wrangler dev +
  pages dev: same floor, the table scores A's topple), `full.py`.

## io games: party rooms (2 Dec 2026)
Shoaib couldn't open a party room for 4, then asked for no seat count at all. `isPartyRoom(game)` (tableProtocol.ts) = the io games
(`dropIn`). Play a friend makes a room as big as the game allows (`/init` gives an invite party room `seats.max`, the card never
asks how many). The lobby is `PartyLobby` in Online.tsx (words `partyWords.ts`, 12 locales): "n in the room · m ready", people
(squad games: their teams, Sit here = `{t:"seat"}`, host's Shuffle teams; empty teams past the first open one aren't shown),
joiners press Ready (`{t:"ready", on}`, `Player.ready`, `SeatInfo.ready`; it only tells the host), the host has the "Fill seats"
switch (on by default, not remembered) and Start, which works at any time (alone with Fill on; 2 people with it off).
- Fill seats off: `State.noFill`, `view.fill = false`, and the plugins get `ctx.absent` (seats without a person). Each io
  engine has `away` units (out of the game: no land, no string, never respawned by Hops) via `setAway`, and `Game.z` =
  `scaleFor(absent)` (src/games/shared/ioArena.ts: sqrt(people/10), 0.45–1): Goo Squad plays on a centred square of the mat
  (`bounds(g)`, bases pulled in, desk past it: render `setBounds` re-bakes the mat, minimap crops), Kite Fight / Firefly Choir
  in a smaller disc (`skyR`, `gardenR`; renderer `sr` / `setRadius`), Shadow Tag / Domino Rush on a smaller square (`arenaA`,
  `fenceAim`/`edgeAim(x, y, want, lim)`, renderer `A`). Pick-ups and budgets scale by z². Snapshots carry `z` and an away bit
  (Goo 64, Kite 512, the others 128); pages read `d.z` and reset to 1 for solo/public rooms. A squad game's odd person plays alone.
- The link works while anyone is in the room: a late friend drops into a bot seat (Fill on) or an empty one (off: the unit comes
  back from away), someone who left comes back to their own seat. During play `RoomInvite` (Online.tsx, beside the emotes) shares
  or copies the link again.
- Test `/home/claude/t/party/run.py <slug> on|off` (wrangler dev 8788 + pages dev 8790: host desktop, friend phone presses Ready,
  Start, a late third browser) and `/home/claude/t/io/sim.ts` (every engine with 3 people of 16, a late join, a leaver: nobody
  alive outside the arena, no away unit alive).

## io games: Controls card (23 Nov 2026)
Every io game's start card has a Controls card (Shoaib: "a button in the menu to check controls"): `IoControls` +
`ioControlsCard` in `src/games/shared/IoControls.tsx` (12 locales, keys in {braces} become keycaps; French says ZQSD because the
games read `e.code`), drawn over the game's root in its own `--cz-*` colours, Escape / ✕ / a tap outside close it. A new io game adds
its move row to `move` and the card to its `cards` (`stay: true`). Domino Rush's finding card had Shadow Tag's light text on cream:
it's ink on paper now; check new cards' contrast against their own look.

## io games: phones (23 Nov 2026, Shoaib: sideways was broken, the bar stretched, prompts stayed too long)
The yard has no 420 px floor in full screen; on short sideways screens (`max-height: 520px` landscape) the HUD tightens (top 3 + you,
84 px minimap, action button `zoom: 0.8`, hints at the bottom) and the start card is wider; the bar's notch padding applies only in full
screen (on the page it stretched the bar); on a phone's page the frame ends above the tab bar (`100svh - 240px`); coach lines 8–10 s,
tips 5 s. Shared: the Cozy start card goes two columns sideways (title | choices + sticky Play, no picture), the Cozy end card tightens,
and every end card scrolls inside the screen sideways (`.endSheet` in minesweeper.module.css). Test `/home/claude/tests/ioland/*.py`.
Later the same day (Shoaib, iPhone): the minimap sits TOP LEFT in all five io games (at the bottom it was under the left thumb; Kite
Fight's sat under Pull), the feed lists under it and the emote/chat dock takes the bottom-left corner (override blocks at the end of
each io module.css). Play waits for the first drawn frame: `useFirstFrame(id)` (`src/games/shared/firstFrame.ts`: `mark()` in the
frame loop, `loading` for CozyStart, `whenReady(play)` keeps an early press; gives up waiting after 8 s). A new canvas game uses it.
The io start card scrolls when taller than the yard and its Play is sticky at the card's bottom edge (`.card [data-gl-play]`), so it
is always on screen. Cozy's `rise` animation is transform-only: a start card must never begin invisible (a busy iPhone left it at
opacity 0, showing an empty frame).
One Play button only (HARD RULE, Shoaib: "double buttons are bad poor design"): `PlayDock` shows its copy only when no part of the
real Play can be seen (screen above the tab bar, cut by every clipping ancestor; `display: contents` boxes skipped) and hides the
real one meanwhile (`data-gl-docked` → visibility hidden in globals.css); it copies the loading fill too. Better still, fix the card
so Play is on screen (sticky) and the dock never appears. Check: `/tmp`-free test = count buttons labelled Play on a 390 × 760 phone.

## Building another io game: start from the saved tools (23 Nov 2026, Shoaib)
The /home/claude/tools and /home/claude/tests folders do NOT survive between sessions (a new session started with only that day's
scripts). The io games' scripts are saved on Shoaib's PC: `Documents\GameLake\backups\tools\gl-tools-2026-11-23.zip` (ask for the
folder with device_request_folder_access, stage the zip, `unzip -o` it into /home/claude). Inside:
- `tools/<game>/`: engine sims (`sim.ts`, `naive.ts` = a careless person's run length), `plugsim.ts` (the live plugin: tick time and
  KB/s a seat), cover makers (`cover/` = a staged frame of the real renderer, esbuild + shot.py), guide writers (`guides.py`,
  `splice_guides.py` for the 12 page guides), kite sprite sheets.
- `tests/<game>/play.py pc|ph <locale>` (start card to the end card on out/ served at 8791), `net.py` (two browsers on wrangler dev 8788
  + pages dev 8790), `full.py` (full-screen corners); shared io checks: `tests/ioland/land.py|start.py|end.py|port.py` (sideways and
  upright phones, HUD positions), `tests/circle/circle.py` and `tests/wind/wind.py` (prediction: circling and wound-up headings),
  `tests/near/*.py` (lagged sockets near others), `tests/io/`, `tests/featured/`.
How to build the next io game fastest: copy Shadow Tag or Domino Rush (the newest; solo FFA, 30 Hz live plugin, `dropIn`, party
rooms) and keep their shared parts: `predict.ts` (send the heading you fly, `angDiff` wrapped), the table-clock drawing of others,
`useFirstFrame`, `IoControls`, the start card in `.card` with sticky Play, the HUD override block (minimap top left), `IO_IDS` + the
`io` genre + `ioPage.games`/`COLOUR`/`PATCH`, `indexIn` where only one market searches it. At the end of a session that made new
scripts, zip tests + tools again (no pictures) into `backups\tools\gl-tools-<date>.zip` and update this note.

## Idle / clicker games: idle first, then clicker (Shoaib, 26 Nov 2026)
Puddle to Sea is the first of 3–4 idle/clicker games; the hub (and later the category) goes after "idle games" first (US 30K KD 19).
"Clicker games" (US 68K KD 55, 109K worldwide) is bigger but hard. ANY chat that sees GameLake doing well on "idle games" (top 10 in
Search Console / Ahrefs, or the hub bringing steady clicks) must go after "clicker games" next: tell Shoaib, put Clicker in the hub's
title and heading, and add original games for the low-KD clicker theme searches. Numbers and theme list: project doc
gamelake-idle-clicker-market.

## Two-player / co-op hub (21 Nov 2026)
`src/lib/twoPlayerGames.ts` + `TwoPlayerGamesView.tsx` (friends page styles): /2-player-games/ and one page per language on its market's term
(tr iki-kisilik-oyunlar, pt jogos-cooperativos, es juegos-cooperativos, pl gry-dla-2-osob, de spiele-fuer-2, fr jeux-coop,
sv spel-for-tva, ja kyoryoku-game, ko 2-player-games; it giochi-per-due and nl spelletjes-voor-2 added 23 Nov 2026). Sections: co-op (`COOP`), one screen (`LOCAL`), online 1v1 (`DUEL`,
cards open `?play=invite`); a partial page (`partialMetadata`, `partialEntries`, footer link only where it exists). `LOCAL_PLAY` moved to
`src/lib/localPlay.ts`. Cinder Cove's guide FAQ names Fireboy and Watergirl once, neutrally (US 54K; "fire and water game" 4.5K KD 56 has
no question terms, so no guide).

## Category pages: the featured game (23 Nov 2026)
Shoaib: the big game on every category page is this week's most played by default, and the admin can pin a new release there
with a label. `src/lib/featured.ts` (no imports: `FeaturedSetting {v, cats: {cat: {game, tag, from?, to?}}}`, `activeFeature`,
labels `FEATURE_WORDS` in 12 locales: new "New on GameLake", exclusive "Only on GameLake", update "Just updated", pick "Our pick
this week", and the short badge on the cover); `featuredSettings.ts` (`cleanFeatured`: the game must be in that category). D1
`settings` key `featured`, admin API `admin/featured` GET/PUT (perm `home`), public in `/api/config` `featured`; UI = the
"Category pages" card in Admin › Home spotlight (Game = Automatic or a game of the category, Label, optional UTC dates). The build
bakes the picks in (`scripts/popular.mjs` writes `src/data/featured.json` from /api/config) and the page's client card
(`CategoryFeature.tsx`, `useFeaturedConfig`) swaps to a newer pick once /api/config answers. A pinned game leads with its label and
the most played list sits under it ("Most played this week", 1–4). The io page's hero buttons do the same (`IoHeroCta.tsx`, category `io`).

## io games page redesign (23 Nov 2026)
Built to Shoaib's approved canvas "io games page": hero (badge, title, lead, Play the featured io game + Play with friends =
`?play=invite`, the five covers as a tilted patchwork; a 2-column grid under 960 px), Pick a room (2-up cards: cover, blurb, mode/kind
chips, Play in the game's colour), "Which io game should you play first?" table (cards on phones), how each plays (the game's three
quickstart lines + its how-to-play guide), what io games are (+ 3 fact tiles), 6 tips, guides, more big rooms, an 8-question FAQ
(FAQPage data). Words in `src/lib/ioPage.ts` (12 locales; hooks are the games' blurbs, steps their quickstart lines); colours `COLOUR`
in IoGamesView.tsx; CSS `io.module.css`. A new io game needs an entry in `ioPage.games`, `COLOUR` and `PATCH`.

## io games: a category since 23 Nov 2026
At five io games Shoaib approved making io a category. `Category` has `"io"` (after arcade in `CATEGORIES`), the io games have
`category: "io"` and the `io` genre sits in it; `categorySlug.io` = the old hub's addresses (`ioSegment` reads it), so the io games page
(`IoGamesView`) IS the category page: nothing moved, no new pages. `VIEW_CATEGORIES` (every category but io) is what CategoryView's routes
and the sitemap's category entries use; the io page keeps its own routes (`(en)/io-games`, `[segment]` resolves io first). Menus, footer
(`FOOTER_CATEGORIES`, `footer.cats.io`), home filter, guides index, breadcrumbs and admin list io like any category.

## io games hub, and hub pages become categories (23 Nov 2026)
`src/lib/ioGames.ts` + `IoGamesView.tsx` (parkour page's layout, `io.module.css` mat-green hero): /io-games/ and one page per market whose
term (tr io-oyunlari, pt jogos-io, es juegos-io, fr jeux-io, de io-spiele, it giochi-io, pl gry-io, nl io-games, sv io-spel, ja io-game,
ko io-games; Ahrefs in the file's header), all 12 languages since 23 Nov 2026 (see the 900 rule); it still uses the partial-page
helpers of the two-player hub (`partialMetadata`, `partialEntries`), which also cover a page in every language. Share set `io`. `IO_IDS` = the io games (Goo Squad, Kite Fight, Firefly Choir, Shadow Tag, Domino Rush; 4+ since 23 Nov 2026, so the release check WARNs; Shoaib approved making io a full category next, 23 Nov 2026), `IO_MORE` = big online rooms under them. A new io game goes in `IO_IDS` and the `io` genre.
The hub owns each market's "io games" term; Goo Squad's own titles lead with its name (Shoaib, 23 Nov 2026: no competing pages).
Offline runs on the boards (Shoaib, 23 Nov 2026: "leave it for now but add a check"): with no table server (downloaded game
offline, embeds) Play falls back to Hops' room and the run still counts on `goosquad-solo` / `kitefight-solo` / `fireflychoir-solo`
for signed-in players; the boards can't tell offline runs from online ones. CHECK when these boards come up (Admin, a new io game,
any io release): if the top places are bots-only runs (much bigger than any online run), mark offline runs as practice in
`outRef` / the end card (offline = `modeRef.current === "solo"`) so they stop counting. Shoaib decided against a separate
"Play solo" / "Pair up" choice for now (bots-only = the offline fallback is enough).
Hub pages become categories (Shoaib, 23 Nov 2026: "parkour/io pages for later when we have multiple games; remind me or pick it up
yourselves"): io and parkour stay hub pages (and genres under arcade) while they hold one or two games. When `IO_IDS` or `PARKOUR_IDS`
reaches 4 games, the release check WARNs ("Hub pages vs categories", `scripts/hubs/check.ts`): the chat adding that game tells Shoaib
and proposes a full category (a `Category`, `categorySlug` per market that passes 900, menu/filter/footer, the hub's URL 301s to it or
becomes it). Don't do it earlier: a category with one game is a thin page.

## Seesaw (co-op balancing game, 17 Nov 2026)
`src/games/seesaw/` (id `seesaw`, /games/seesaw-game/; Ahrefs US "seesaw game" 80, KD 0). Shoaib picked penguins over lanterns from the
mockups, then: "different models to pick from … their own environments … a bunch of levels". `engine.ts` (deterministic 60 Hz, y UP,
one screen of `WORLD_W` 24 × `WORLD_H` 13.5 units): boxes (`plats`, kinds ground/ice/bounce, optional `bob`), planks on pivots (`planks`:
torque from riders and `crates`, an empty plank levels itself; a real landing out on one side starts a `flip` to the other stop and
whoever rides the rising end is launched with the landing speed × `KL` × where they stand, capped `LAUNCH_MAX`), `hz` hazards (timed =
hobs), `treats` (collect all to win), slam (down in the air, `SLAM`). Walking onto a plank end within `STEP_UP` steps on; a plank that
cuts through your body is a wall (you never walk under one). Stars from time vs the level's `par` (`starsFor`). Levels in `levels.ts`:
3 worlds × 12 (Ice Floes: planks over water; Spring Meadow and Kitchen Counter: planks on rocks/jars with the low end resting on the
ground, max tilt 0.25 so the high end stays reachable). Rules learned: never put a box over a plank end (launches bump their heads), keep
gaps between a floe and a plank end ≤ 0.4, two-sided levels need a way across for both. Check with the bot
`/home/claude/tools/seesaw/bot.ts [levelId|world]` (beam search over one-player-at-a-time macro moves, so Solo can do it; BEAM/DEPTH env),
`run.ts` replays a move list, `geo.ts` lints plank/box overlaps, `render.py` sketches layouts, `preview.ts`+`shot.py` render real frames.
`draw.ts`: three backdrops and three pairs (penguins / bunnies / salt & pepper, `PAIRS`), any pair in any world (picker on the level
list, saved in `gl-seesaw` with the stars; "World's own" by default); player 1 pink, player 2 blue; narrow screens zoom to ≥ 24 px a unit
and follow the pair. `Seesaw.tsx`: Two players / Online, pads ◀ ▶ slam jump. Velvet entry `seesaw` (music), cover `scripts/covers/couples/seesaw.js`.
Online (17 Nov 2026, invite only, `live.ts` + plugin `tables/src/plugins/seesaw.ts`, option `world` 1–3 = the world to start in, names
via `couplePackNames` ss_*): like Heartstring, each browser steers and judges only its own friend (`Game.only`: treats, hazards, falls)
and reports it 15×/s (`poseOf`: pose, input bits, the plank it rides and its plank-landing count + speed). The partner is played by
`follow.ts`: every plank landing over there is REPLAYED here (same plank, spot, speed: `landPlank`), so the throw it causes happens on
your own device; the partner never lands on a plank by itself here. Reports go on after a local finish (the table needs the last treat);
the table is done when the joined treat mask is full; `{k:"go", lv, gen}` = next level, replay or restart (allowed any time).
Test: `/home/claude/tools/seesaw/netsim.ts` (two lagged clients, both throw directions) and `/home/claude/tests/ssnet.py` (two browsers
on `wrangler dev` + `pages dev`, see tables/README.md).
Couples games have no solo modes (Shoaib, 17 Nov 2026: "online is better"): Heartstring and Seesaw lost Solo, Love Tester lost With Hops.
Guides (17 Nov 2026, Ahrefs US): online-games-for-couples (online games for couples 9K KD 5, games for couples 7.1K; game `duet`; also in nl
online-spelletjes-voor-koppels and sv spel-for-par-online, since the couples hubs already use spelletjes-voor-koppels / spel-for-par),
seesaw-game-tips, balance-games (balance game 350 KD 0, balance games for kids 300) and how-to-get-better-at-rhythm-games (game `duet`;
best rhythm games 500 KD 0, what is a rhythm game 60): en + es pt tr fr de pl it. Diagram kinds `seesaw` (panels: tilt, riders, arc, slam, fish) and
`duet` (highways or `view: "timing"`, with the in-game judgement words in `words`) in `src/components/diagrams/CoupleDiagrams.tsx`. Translations were
written as line files and spliced by `/home/claude/tools/arttr/build.ts <locale> <slug> <txt>` (keeps diagram specs, rewrites links).

## Duet Rhythm (rhythm game for two, 17 Nov 2026)
`src/games/duet/` (id `duet`, /games/duet-rhythm/; Shoaib picked turtles over penguins from the mockups). Player 1 (pink) plays the melody,
player 2 (blue) the drums, three lanes each; gold duet notes fall on both highways on chorus downbeats: both hitting one fills Harmony +0.16,
a full Harmony starts Duet mode (×2 for 8 beats; the band adds the melody's harmony a third under and a crash, `band.duet`).
Songwriting (17 Nov, Shoaib: "make them sound properly produced"): eight-bar phrases (idea, its answer ending on a question, the idea a
step higher, a closing line home), the chorus idea written once per song so it comes back as the hook, melody shapes from `SHAPES`,
drum fills (`FILL4`/`FILL3`, toms are the drummer's: lanes high→right, low→left) into every chorus and the bridge with a crash on the
next downbeat, a swell (`riser`) into choruses, a half-time bridge, an intro that builds in, and an ending on one held chord. Instruments
per style (`LEAD`, `COMP` in audio.ts: FM music box / steel pan / piano / vibes, detuned saws, pulse, reed, flute, accordion; comping
rhythms per style; pad; plucked bass; kit with click kick, toms, crash), keys/pad wide, hats right, echo on synth leads, `LEVEL` per style
(measure with `/home/claude/tools/duet/levels.py`: every song ~0.11 RMS full song, peaks < 0.6). One filter per chord strike, never
per note (a moving filter per note made rendering heavy). Phones: tiles and pads are taller (`Lay.tile` 0.13 s vs 0.085) and each
player's tap area is their whole half of the screen, a lane a full sixth of the width. 24 songs since 17 Nov (second setlist with styles rock, reggae, tango, jingle = sleigh bells; a Christmas song `sleigh` and a
Valentine's waltz `letter`; online song option 1–24, names come from `songNames`). Stages (`STAGES`, `STAGE_AT` in draw.ts): Night Club and
Sunset Pier (opens at 20 ★; striped sun over the sea, string lights, palms, wooden pier), picked on the setlist card, saved as
`gl-duet-stage`. Smoothness (17 Nov, Shoaib: "if there are input delays or lags the game loses its purpose"): everything still on
stage (sky, washes, riser, highway glass, lanes, rails) is painted once per size into a cached layer (`staticLayer`) and copied each
frame; phones keep the spotlights still in that layer and paint at ≤1.75×; a tap is judged and sounded on the device in under 1 ms, never
over the network; online start times use the smallest server-clock gap seen in snapshots (`skewMin`). Check with
`/home/claude/tools/duet/perf.py` (390×844 at 3×, CPU ×4: was ~96 ms a frame, now ~18). `songs.ts`: original songs (`SONGS`: style, bpm, key, progression, seed) turned into
events (`songEvents`) and charts (`chartOf(sp, diff)`: melody lanes by pitch, drums kick/snare/hat → lanes 0/1/2, Easy no hats, Medium hats
on the beat). `audio.ts` synthesizes the band (`playSong`, own master gain at the game's volume through `audioCtx()` from sfx.ts, so a song
plays even with the site's music switched off: that is the game; `songTime` corrects for output latency). The players MAKE the music
(Shoaib, 17 Nov: "the music should work on the correct taps"): only bass and chords play by themselves; every melody and drum event
belongs to that player's last note at or before it (`Note.own`, plus `Note.tone` for a note that falls where its part has none), and
`band.hit(id)` plays them (on the beat for an early hit, at once for a late one); a miss leaves a hole and a soft dud. Online the
partner's part plays by itself on your device (`auto`) and dips on their reported misses. No shell sound/music buttons (`noAudio`;
the game's own volume button). Screens (17 Nov, Shoaib: "full full screen, its own cards pre and post match, tiles not circles, symmetric"):
the page shows only the setlist card (cover with disc, style/BPM/length, best, difficulty with density dots, band thumbs, who plays what
with keys, Play; tracklist 01–12 with grades); a song opens its own stage portalled to <body> (`.stageWrap`, fixed over everything,
browser full screen asked from the click, body scroll locked, ✕ leaves): mirrored HUD (player cards with score/combo · song, progress,
Harmony, time · player card), a get-ready card (who plays what, keys, 3·2·1 from the count-in, lead 3.6 s), then the results card
(accuracy rings, judgement bars, grade medallion, stars, total, in-sync bar, Next / Again / Songs). `draw.ts` lays both highways out as
mirror images (`layout(w, h, hudHeight)`, `at`/`quad` in lanes × fall), notes are tiles with a front edge, pads are square tiles, duet tiles
are gold and tied across the middle. Online: the page shows a poster under the table card; the stage opens when the table starts a song. `engine.ts`: windows
perfect 50 / great 95 / good 140 ms, grades S ≥ 94 %, A ≥ 86, B ≥ 74, C ≥ 60; misses only for the parts this device judges (`mine`).
`draw.ts`: night stage, band (turtles / bunnies / salt & pepper from Seesaw's `drawCharacter`), perspective highways; upright phones put the
band on top and the highways side by side. Touch: tap the highways themselves (each finger is a key). Songs 1–3 open, each song opens the
next; saves `gl-duet` (stars, grade, score per song). No solo mode. Velvet entry `duet` (menu music), cover `scripts/covers/couples/duet.js`.
Online (`live.ts` + plugin `tables/src/plugins/duet.ts`, options `song` 1–12 and `diff`): the table sets the start time (`t0`, 4.5 s ahead),
each device plays the whole song, judges its own part and reports its last judged notes (id, judgement) and stats 8×/s; the other device
applies them (`remote`), so both see the same notes, Harmony and in-sync count. Done when both report the end (or 20 s late);
`{k:"go", song, diff, gen}` = next song / again. Tests: `/home/claude/tools/duet/netsim.ts <lag>` (two lagged clients, two songs),
`/home/claude/tools/duet/full.py` (a key bot plays a whole song, timed off the page's audio clock read in the same task as the Play click: expect 100%), `/home/claude/tests/dunet.py` (two browsers on
`wrangler dev` + `pages dev`; chart from `/home/claude/tools/duet/chart.ts <song> <diff>`).

## Two Truths and a Lie (17 Nov 2026; a friends game since 2 Dec 2026)
Shoaib, 2 Dec 2026: a game for friends that couples can play, not a couples game. Category `word`, genre `wordparty` "Party games
with friends" (with Hopsketch and Stop!, both moved out of guess/wordplay); blurbs say friends, family and couples; the "Us two"
idea pack (id `tt_us` kept for saves and tables) is now Friends with friendship starters in 12 languages (guides name it). It still
uses the Velvet frame and stays on the couples page's evening list.
`src/games/twotruths/` (id `twotruths`, /games/two-truths-and-a-lie/; Ahrefs US: ideas 7.6K KD 2, examples 2.4K KD 0, how to play 400 KD 9).
Shoaib picked look A "Lie Detector" from the mockups: dark interrogation room, polygraph strip (`.meter`, `.trace` spikes on a pick), cream case
cards in Courier Prime, red LIE / green TRUE stamps, amber buttons, TOP SECRET folder end card. `engine.ts` (`cleanTale`, `hopsTale`,
`scoreTale`: +10 per guesser who finds the lie, +10 to the teller per guesser fooled; `awards`: Lie Detector / Poker Face), strings and the
"Give me an idea" starters per pack in `strings.ts` (11 locales). Same phone (pass, write, hand over, each guesser in turn, reveal) and online
(plugin `tables/src/plugins/twotruths.ts`, 2–8, friends only, everyone writes at once, then each tale is guessed in seat order; the lie and
others' guesses stay hidden until the reveal; options `pack` tt_* and `tells` 1–3 rounds; Hops fills seats). No Daily (write-your-own game).
Velvet entry `twotruths` (film, amber/red, sax over brushes). Cover `scripts/covers/couples/twotruths.js`; diagram kind `twotruths`
(CoupleDiagrams). Guides two-truths-and-a-lie-ideas and how-to-play-two-truths-and-a-lie in en + es pt tr fr de it pl (no nl/sv: ≈100
searches there). Tests: `/home/claude/tools/tt/plugsim.ts`, `play.py` (same phone at 390×844), `net.py` (two browsers on pages dev 8790).

## Couples games: Velvet look and music (16 Nov 2026)
Every couples game (the 16 decks, This or That, Draw Together, Love Tester, Mind Dial, MASH, Heartstring, Compatibility) has its own
cards and music instead of GameLake's standard ones (Shoaib: "like Ragdoll Ruckus and Rooftop Scramble"). Kit in `src/games/shared/velvet/`:
`themes.ts` (`VELVET[id]`: material `arch` satin/letter/candle/neon/film/blossom/starlight, colours, floating motif, music spec),
`Velvet.tsx` (`useVelvet(id)` → theme, `look`/`style` for GameShell, soft `sfx`, plays the game's track; `VelvetRoot` (full-frame backdrop
+ motif), `VelvetTitle` (the pre-game card and menu: title, tagline, 3 steps, `VGroup`/`VChoice` options, Play),
`velvetEnd(locale)` for GameShell's new `endSkin` prop (the shell still supplies XP, badges, rewards, share, sponsor), `velvetCss.online`
for OnlineOverlay's `look`), `romance.ts` (`romanceTrack(spec)`: one synthesized band with a long soft reverb; each game its own key,
chords, tempo, metre, comp instrument, lead and groove; intensity 1 = rest, used by Love Tester's rounds), `vsfx.ts` (pick, next, reveal,
match, miss, done, tap in the game's key), `steps.ts` (title-card lines for the non-deck games). Games pass `edge noCoach look lookStyle`
to GameShell (no standard How to play card). The deck CSS (`couples/couples.module.css`, also used by This or That) reads only `--v-*`
variables and `composes` the Velvet buttons. Own-look games (Love Tester, Mind Dial, MASH, Heartstring, Compatibility) keep their own
setup/result screens and get the music, effects, no coach and themed online cards (`/home/claude/tools/velvetize.py` did that).
A new couples game = an entry in `VELVET` (+ its own music spec) and the kit. Check tracks with an OfflineAudioContext render (no NaN,
RMS about 0.03 like the other games' music).
Own frame (21 Nov 2026, Shoaib approved option A of the canvas "Couples games: own frame"): every couples game except Escape Room
passes `velvet` to GameShell (`velvet={{ onMenu }}`, like `room`): `inVelvet` turns on edge/noCoach/hideModes/hopInside/noAudio and wraps
the game in `VelvetFrame` (`velvet/VelvetFrame.tsx`, `velvetFrame.module.css`): one bar in the game's colours (bar = a dark mix of its
`bg`, accent line under it): Menu (= `onMenu`, else the current mode again, which resets most games; hidden online), the game's name with
the mode as a pill (a native select when there are several; phones stack it under the name), the game's `stats` (computers only; never
repeat the title or mode there), Hops' face, one AudioMenu, full screen. The title card lost its Music/Sound chips. The frame reuses the
Cozy kit (`cz.look`, `useCozy`, its buttons through `--cz-*` set from `--v-*`); in full screen its body sets `--gl-avail-h: 100%`, so
game roots sized from it fill exactly the room under the bar. It also follows Together `?play=` links (the mode row that did is hidden).
Scan: `/home/claude/tests/vframe/scan.py <slugs>` (bar present, full-screen corners, root fills the screen), `play.py` (21 Questions to
the end card, Menu), `ol.py` (online pill on wrangler dev + pages dev).
Quits (21 Nov 2026, admin audit: question decks quit ~75%, mostly visitors from AI-chat links on phones who left within a minute,
alone, before seeing a question): `VelvetTitle` on narrow frames puts a second Start (`quickGo`) right under the tagline (clamped to
4 lines) and moves the steps after the options (`stepsNarrow`/`stepsWide`); `alone` adds "Partner not with you?" (12 locales in
Velvet.tsx `T`), which sets `setPlayLink({kind:"invite"})` (playLink.ts) and switches to Online, so the invite step opens at once
(talk, guess decks, This or That and Draw Together; only where an online mode exists). Talk decks show "We're done for now" (`doneNow`, couples
strings) from the 5th card: the end card with the cards talked through so far. `useCozy` (Cozy, room and Velvet frames) scrolls the
game's top back into view when a button that swapped the screen leaves it above the window (page view only).
Counting: a tap on an end card (`[role="dialog"]`) or the peek bar (`data-end-peek`) no longer starts a new round in visit.ts.
Full screen (all games): GameShell sets `--gl-avail-h` on the fit box (the exact room under the bar); edge games size their root with
`:global(html.gl-full) .root { min-height: var(--gl-avail-h, …) }` so they fill the frame instead of being shrunk with a gap round them,
and long screens (MASH, Heartstring's level list) set `height` to it and scroll inside.

## Valentine batch (16 Nov 2026)
Variant pages `wordsearch-valentine` (candy-heart tiles, `valThemes.ts`, `.val` in wordsearch.module.css) and `crossword-valentine`
(lace love letter, `valBank.ts`, Crossword's `val` prop), both in the `valentines` occasion. 21 Questions (`twentyone`, a talk deck: four
jars of 21 notes) uses the Velvet material `jar` (`NoteJar` beside the card empties as you play). Paper Fortune Teller (`src/games/fortune/`:
colour spells out, number counts, flap reveals; packs + Make your own shared as `#t=` link) and Couples Quiz Show (`src/games/coupleshow/`:
same phone, 3 rounds × 4 questions, the subject picks in secret, the partner guesses, 10/20/30 points; questions in first person).
Names follow Ahrefs (16 Nov): cootie catcher, comecocos, cocotte en papier, Himmel und Hölle Spiel, inferno e paradiso, sevgiliye
sorulacak sorular, quiz di coppia, quiz dla par, jogo de perguntas para casal; old fortune/21Q slugs 301 in `_redirects`.

## Valentine's Day page and occasion clocks (16 Nov 2026)
`/valentines-day-games/` (`valentine.ts`, `ValentineView.tsx`, `ValentineLive.tsx`, `valentine.module.css`, Shoaib approved the mockup): floating hearts (no string, Shoaib 16 Nov),
falling hearts/petals, bokeh, pink moon, glossy title, heart-balloon bouquet of the games, candy-heart clock, "14 days of love" box
of chocolates (`CHOCOLATES`: question/dare/date idea, 14 days ending on the day; open one a day then, all open the rest of the year),
love-letter cards (new) and more games for two. Up all year; the Valentine's occasion links here. Badge is counted (`countLine`): never
"for two" (Shoaib: couples are two people). pt follows Brazil's 12 June. The couples page keeps its own look all year; from 15 Jan to
15 Feb (pt 20 May–13 Jun) it only shows one pink banner to this page with the days left (`CouplesSeason`, `valentineHub.ts`).
Every occasion page has the live clock `OccasionClock` (`src/lib/occasionClock.ts`: targets, names with the year "Christmas {y}",
units in 11 locales): d/h/m/s ticking, greeting on the day, then next year's date by itself. Christmas counts to 25 Dec, then New Year
from 26 Dec (Turkey: New Year only); New Year page to 1 Jan (greeting to 7 Jan); Valentine's to 14 Feb. Each page brings its own classes.
Occasion pages pass `look` ("xmas" | "ny" | "val") to SiteShell: their header takes the page's top colour with a strip on its edge (snow, gold
sparkles, hearts) and their footer the page's night colours with a scene on top (snow and icicles, skyline with a burst, lace with hearts);
`eventShell.module.css`, two-class selectors, so no other page changes (Shoaib, 16 Nov: "only events pages").
Couples page banner (16 Nov 2026, Shoaib picked mockup A "Starlit date night"): `CouplesHero.tsx` / `couplesHero.module.css`, full width (no
box, like category pages): night sky, pink and blue lanterns tied by a glowing string round this week's most played couples game (+ next
four, `byPopularity`), polaroids of games on fairy lights.

## Pool (8-ball, Nov 2026)
`src/games/pool/` (id `pool`, /games/pool-game/; es billar, pt sinuca, tr bilardo, fr billard, de billard-spielen, it biliardo, pl bilard,
nl poolen, sv biljard (Ahrefs 18 Nov, old de/nl slugs 301); Shoaib: beat 8 Ball Pool). Public since 17 Nov 2026 (the old /playtest/pool/ 301s here). `engine.ts`
(deterministic 1 ms physics, spin, throw, segment cushions and jaws), `rules.ts` (8-ball: groups, fouls, called 8), `ai.ts` (Hops
easy/medium/hard simulate candidate shots; Teach me shows the hard bot's line), `scene.ts` (three.js table, room, real Poly Haven
textures, `setSkin`), `audio.ts` (CC0 recordings), `strings.ts` (11 locales, `fill`), `Pool.tsx` (inside GameShell: `edge noCoach noAudio
hideModes`, wins vs Hops go through `recordGame`). Approved designs 17 Nov 2026 (canvas "Pool: landscape, 2D frames, start and end
cards"): brass is the game's own accent (no lime); the table fills the frame and the HUD floats over it (players with ball slots, ball
return left, power tube right, fine-aim strip bottom, tools and spin in corners; `fitHud` insets keep the top view clear of them).
Phones play upright only (Shoaib, 17 Nov): a touch screen on its side shows "Turn your phone upright" (full screen also locks portrait
where allowed); a short wide frame on a computer keeps the `land` edge layout. Aiming turns by the finger's travel round the cue ball
(never snaps; a tap on a ball aims at it). Every pocket has the same metal rim (brass/chrome/gold by skin) and a black pit under the bed.
Start screen = opponent tiles + difficulty + cloth + Break over the real table; end screen = winner, both racks, Shots/Potted/Fouls/
Best run, Rematch. Table skins are rewards (`TABLE_SKINS` in rewards.ts: walnut start, tournament level 6, navy level 14, `POOL_LIVE`);
`?skin=` previews one. Stick designs will be rewards later too (no picker in the game). Cover `public/covers/pool.webp` is a render of
the real scene with effects composited (Shoaib picked F, 17 Nov: the cue ball hitting the rack; `/home/claude/tools/pool/cover/` shot `burst` + `fx/fx.py`). Online 1v1 (17 Nov 2026, plugin `tables/src/plugins/pool.ts`, turn game, 60 s a shot): a move is one shot (exact unit vector dx/dy,
speed, spin, called pocket, `place` for a ball in hand, `at` = the table seq it was played from; a stale `at` is ignored). The table
plays it with the same engine (`playShot`) and sends `{m, seq, last: {seat, shot, before}}`; the shooter keeps its own roll and takes `m`
when it stops, the other browser replays `last.shot` from `last.before`, a gap in seq jumps straight to `m`. Test: `/home/claude/tools/pool/net/sim.ts`
(node, plugin only) and `ws.py` (two browsers on `wrangler dev` + `pages dev`, small viewport at 0.5 scale or swiftshader is too slow).
Hops inside the frame (18 Nov 2026, Shoaib approved the mockup): GameShell `hopInside` drops the Hops line and the top row above the
frame (the row only shows in the page's full screen / the app, where PlayerFrame's exit button lives), hides PlayerFrame's own full-screen
button (`.player:has([data-hop-in])`) so the game's button is the only one, and provides `HopChipContext`; the game places `<HopChip />`
(`src/games/shared/HopChip.tsx`: Hops' face with the level badge, Teach me, Hops' line as a bubble for 6 s). Pool: chip first in the
top-left row on frames over 1100 px, beside spin (icon-only Teach) from 821–1100, under the players on narrow frames (`.tl`, `fitHud`
top insets 100/118). From above the cue is drawn in the transparent pass without the depth test (`placeCue`), in 3D it is lifted
over the rail behind the ball (`cueLift`); pocket walls start at the cloth and only go down.
Desktop: `fitFrame` sizes the frame to the table (no empty bands above/below; outside aspect 1.69).
Table (17 Nov 2026): the playing table is DRAWN by `preciseTop()` in scene.ts from the engine's numbers (Shoaib: "precise and
symmetric like 8 Ball Pool"): bed with pocket holes, six cushions from `LONG_JAW`/`SHORT_JAW`/`SIDE_JAW` (exported by engine.ts),
rounded rails (`TOP_RAIL` 0.21 from the nose, `TOP_CORNER` radius) in four mitred pieces so the grain runs along each rail, round black
pockets with no rim (Shoaib's pick), pearl diamonds. Every bevelled outline is offset inward by its bevel first (`slab`), so edges land
exactly on the line (the old bleed). Textures are Poly Haven CC0 fetched on Shoaib's PC (`Documents\GameLake\models\pool\ph\`):
rails `rail_walnut_*` (dark_wood), `rail_ebony_*` (lacquered_cherry_wood), `rail_navy_*` (dark_wood recoloured), cloth and cushions
`felt_*` (velour_velvet). The bought CGTrader model (Mher3D, royalty-free) is only the cabinet and legs (`public/pool/table.glb`, made by
`/home/claude/tools/pool/model/prep.py`, which drops everything above −0.035). The engine's cushion ends, jaws and pockets were
measured off that model (`buildTable`; a ball whose centre is over a hole drops): bar-table pockets, a little more generous than WPA.
Check with `/home/claude/tools/pool/fuzz/fuzz.ts` (no ball off the table) after any change.
Online mode (20 Nov 2026 fix, branch `fix-pool-online`): the game's own mode (`g.current.mode`) must follow the page's `mode`. The Online tile
shows the online card at once, and joining from it (Quick match, a code, an invite) used to skip `goOnline()`, so the game kept its offline
match vs Hops (both players saw "Hops · Medium", Hops played the other seat locally and no shot reached the table). An effect on `online`
and a check in the table-view effect now call `goOnline()`; any new way into online play gets it for free.
Budget phones and the 3D camera (22 Nov 2026, Shoaib: a Redmi Note 11 drew ~2 frames a second; in 3D the view jumped to 2D for every
turn of the other side): the scene is built at a graphics level from `src/games/shared/gpuTier.ts` (`tierFor("gl-pool-q", touch)`, the
chip guess Drift uses too; `?q=0|1|2` to test): 2 everything; 1 ≤ 1.5× pixels and plain PCF shadows; 0 also drops the area light (an
off-vertical directional light instead: straight overhead its glare washed the rails out), the room's fill lights, every coat/sheen/
iridescence/transmission (`thin()`) and the furniture models. During play `watch` only lowers the resolution and saves a lower level for
the next visit (never after the first 10 s of loading). Phones' tools (3D/2D, sound, full screen) sit top right above the players (top left cut off the sound card), so
full screen is on screen when the page opens (a swipe on the table aims, it doesn't scroll). In 3D the other side's turn uses
`restCam` (a high 3D view from the cue ball's side), never the top view; the lens angle eases (`fovWant`).
SEO (18 Nov 2026, Ahrefs via Chrome, Iftikhar profile; full list in the project doc gamelake-pool-seo; Shoaib: only terms of 1K+ are worth
a guide): guides how-to-play-pool (8-ball rules; translated as de billard-regeln, tr bilardo-nasil-oynanir, pt como-jogar-sinuca,
es reglas-bola-8, fr regles-billard-americain, pl bilard-zasady) and how-to-rack-pool-balls (en only, 6K). Search titles/descriptions per locale in `gameSeo.pool` (src/lib/gameTitles.ts: en "Pool Game: Play 8-Ball Pool Online Free", each locale on its head term). Name stays "Pool" (Shoaib, 18 Nov). ja guide billiards-rules (ビリヤード ルール
3.4K KD0, the first Japanese article). No 9-ball paragraph (Shoaib). Diagram kind `pool` (`PoolDiagram.tsx`: 100 × 50 table, `rack` order, triangle, kitchen,
arrows, a circled pocket, `view: "rack"`). Cover: `burst` with `&hi=1` (higher camera, no dark room band) + `fx/fx.py` C at the contact
point printed by shoot.py.

## Hopsketch (Guess the Drawing, Nov 2026)
`src/games/hopsketch/`: 2–8 players take turns drawing a word while the others guess. `engine.ts` is shared with the
clockless table plugin (`tables/src/plugins/hopsketch.ts`, `hz: 0`; its `flushAt` returns the next timer, word pick, hints
at 50%/75%, end of turn, and the table's alarm steps it). The secret word stays on the table (and the artist / people who
got it); guesses are judged there (`judge`: right, close = 1–2 letters off, part of a phrase). Rules since 12 Nov: letters a
guess gets in the right place fill in that guesser's own blanks (`findLetters`, `found`, 5 pts × difficulty each, at most 2 per
guess, never the last letter); the FIRST person to type the whole word wins the turn (50 + 100 → 20 over the turn, ×1/1.25/1.5)
and the turn ends; the artist gets half the winner's points. Same device: guessers tap their name and type (`guessFrom`). Strokes reuse Draw Together's fast engine and protocol, wiped every turn (`tn`). Same device mode runs the same engine
in the browser. Word lists in `words/<locale>.ts` (family-friendly, no brands, no frog words,
nothing Israel-related). Table options `laps` (turns each) and `secs`.
Frame "Comic Strip" (22 Nov 2026, Shoaib picked B of the canvas "Hopsketch: own frame"; no music at all: GameShell `noMusic`, AudioMenu
Sound only, no `gameMusic` entry): own frame on the Cozy kit's mechanics (GameShell `edge noCoach hideModes stats={null} hopInside noAudio
noMusic look={cz.look + s.look} endSkin`, root `cz.root` + `useCozy().rootProps`, so the page height is fixed and full screen is edge to edge).
Yellow bar (Menu = start card, leaving an online table; HopChip quiet; title + "mode · who draws"; AudioMenu; full screen), halftone
paper, every part a comic panel (4 px ink border, 5 px hard shadow), Bangers + Comic Neue self-hosted (`/fonts/hopsketch.css`; ja/ko use
the system font), the drawing itself stays white paper. Start card = players 2–8, names, turns, seconds, Online card, START! (a `?table=` or
Together `?play=` link skips it; `useOnlineClose` brings the × back to it). Guesses are speech balloons (green = right, yellow = Hops'
"so close"), a comic "Got it!" burst over the drawing on every right guess (`burst`), the end card = stars podium (2nd, 1st, 3rd) +
award balloons for local AND online games (`endSkin`). Sizing: the body under the bar is measured (width + height); the bar heights round
the canvas are fixed in the CSS and mirrored in code (`PLAYERS`, `WORD`, `TOOLS_H`, `GUESS`, `STRIP`, `LOCAL`). Layouts: wide ≥ 880
(tools rail left, cast + guesses right), mid 760–880 (rail, players over the canvas), phone (stacked); on phones the pick / pass / answer
cards cover the column under the word bar (`overlayCol`), never only the canvas. Phones centre the canvas in the room left (`.mainFill > .stage` auto margins: tools and guesses sit at the bottom); computers give the side column's guesses panel the room left (`.side > .feedPanel` flexes, compact cast), so guesses never shrink to a sliver on the page. Upright only (`UPRIGHT`). Cover `/home/claude/hsmock/cover.py` (lighthouse doodle
in a comic panel, no words). Tests `/home/claude/tests/hopsketch/play.py` (phone, desktop, phone full screen: 2 players to the end card
with a right guess) and `net.py` (two browsers on wrangler dev + pages dev: invite, a right guess, both screens).

## Air Hockey: Play is instant, one rink (4 Dec 2026)
Shoaib: "pressing play takes way too long", "can't hit the puck", "shots laggy", "input delay", "unplayable", "keep only the ice
map". Every Play match was a quick table with a filler played on the tables server, so each hit crossed the network
(split-authority netcode) and the start waited 2–4 s. Now Play starts at once against a rival played ON THIS DEVICE:
`matchRival` (streetfootball/rivals.ts) gives a persona with a level from this browser's record, its play is
`botForBand(rivalBand(level))` (ai.ts: easy / easy+medium / medium / medium+hard / hard), Rematch keeps them, New opponent
draws another; results go to the Online board (`airhockey` in `browserOnline`). No internet or an embed = Hops at Easy
(practice). People meet people only through the friend code and challenges (the live netcode below is unchanged).
useOnlineRound records real online rounds of `browserOnline` games as practice (the table writes their board; the browser used
to post them a second time). Neon Arcade is gone: draw.ts draws Arena Ice only, the rink chip and the `rink` rewards are removed
(`RINKS` is empty, `NO_EQUIP.rink` "arena"). Test `/tmp`-free: serve out/ on 8791, route `/rt/status` to `{online:true}` so
the page thinks the tables are up, press Play (force: it bobs), move the real mouse into the puck.

## Air Hockey revamp: the rink is the frame (3 Dec 2026)
Shoaib approved the canvas "Air Hockey: revamp" (https://claude.ai/artifact/e9a64b73-28a1-45bb-8e7f-c3e35e37b95b; rinks Neon Arcade and
Arena Ice only, Lava Forge turned down). HARD RULE for this game (Shoaib: "trace the mockups, don't create something you didn't show"):
every icon, position and screen is traced from those boards (the SVG paths in AirHockey.tsx, sizes and colours in
airhockey.module.css); change them only from a new approved board.
- (4 Dec 2026: Play no longer uses quick tables, and Neon Arcade is gone: see "Air Hockey: Play is instant" above.)
- Room `flat` + `floatBar` + `hopInGame`, and the room's own bar is HIDDEN (airhockey.module.css): the rink draws its own round glass
  buttons (Menu = the hidden room Menu, sound = AudioMenu's new `icon` prop, full screen = edgeFrame `toggleFull`). The rink is 8:5
  on computers, 5:8 on phones (`aspect-ratio`), full screen fills the room; the walls sit on the frame's edges (`fitView`, no pad).
- draw.ts: themes `THEMES` (arcade/arena) from the boards; score painted in each half (Orbitron / Barlow Condensed 900, fill .10,
  stroke .38); the end a goal went into glows; rally heat warms the centre line and trail. Fonts /fonts/airhockey.css (Inter,
  Orbitron 900, Barlow Condensed 900; OFL, in LICENSES.txt).
- No difficulty, no Party, no Teach me, no replay, no chat (`noChat` in the meta; reactions only, own round button). Play =
  quick match with option `to` (First to 5/7/10, `gl-ah-to`; table option, engine `State.to`, `liveInit(.., to)`); no table
  server = Hops at Easy (practice). Finding = tags + spinner over a still rink; the demo match (Hops v Hops, silent) plays behind
  the start screen. Menu mid-match = the Pause card (online: "the match keeps going"); P/Escape or a hidden tab open it.
- Tags: initials in the seat's colour (yours Limint/blue, theirs pink/red). Rink picker = the small "Rink" chip the board's notes
  ask for (rewards kind `rink`, Arena Ice at Level 8). End card via `endSkin`: no League pts tile (the page can't know them).
- Tests (outside the repo): /tmp/ah/look2.py pc|ph (out/ on 8791), net.py (wrangler dev 8788 + pages dev 8790; a normal user agent,
  headless ones get no friend code).
- Fixes (3 Dec 2026, Shoaib: "frame doesn't align with the side cards, quick emojis are hidden, game is too slow"): on a computer's
  page the rink's height = the covers column's (`useSideHeight`; the 8:5 drawing sits centred in it); the reactions button was an
  `.rb[data-at]` (absolute) and covered the first emoji: it is in the box's flow now, the row beside it; the score digits are drawn
  once per score into a cached layer (`scoreLayer` in draw.ts), not filled and stroked every frame; fillers hit harder and move
  quicker online (`AH_SHOT` 820–1350, `AH_SPEED` 1400 in tables/src/plugins/liveBots.ts; the old 650–1150 made the game feel slow).

- Fixes (4 Dec 2026, Shoaib: "can't move on neon, the puck phases through the hitters"): mallets and the puck are drawn
  once into small canvases and stamped (`stamp` in draw.ts; the per-frame shadowBlur glows were the slow part of Neon
  Arcade), the heat line and trail glow with a wider faint stroke instead of a blur; online the puck clock's lag is only
  made up while my browser runs the puck (`pace`), the drawn puck never goes through their mallet (`follow` holds it at the
  edge until their hit arrives), my browser takes the puck a moment early when it is about to meet my mallet at the line
  (`follow(now, me)`, handover only once it moves away), and a puck waiting for the serve is solid (`keepOff`, online and
  offline). Check with /home/claude/t/ah/phase.py (frames with the puck inside a mallet: ~300 before, under 20 after).
- Back-to-back matches (4 Dec 2026, Shoaib's phone video: a second match after Menu / New opponent / a rink switch
  froze; the puck "stuck" in the goal; slow to start): a new table starts at round 1 again, so anything keyed by the round
  alone skipped the second table. Air Hockey's live match is keyed `CODE|round` (`liveRound`), and so is
  useOnlineRound's recording (`recorded`: the second quick match of EVERY game got no end card, XP or board). Other games
  still keep `raceRound`/`liveRound` by round only (most reset them on leaving online; WordTiles, Typing, Reaction and
  LakeParty don't: check them). A report the table refuses no longer deadlocks both sides: the page goes back to the
  table's puck after ~0.7 s (`pending`, `resyncs`). A hit sends the mallet first, and `malletNear` always counts the
  newest mallet (hits were refused when the page's lag pushed the newest mallet outside the 260 ms window). A puck
  dead anywhere for 6 s with nobody reporting is served again. Fillers say "goal" the moment the puck is in their goal
  (the table's 900 ms grace left it sitting there), serves are quicker (`FIRST_SERVE_MS` 1600, `SERVE_MS` 1100,
  `GOAL_MS` 1100), the drawn puck never shows inside my own mallet either, and the guest sign-up sheet only opens while
  THAT table still shows its end (it opened over the next match). Tests: /home/claude/t/ah/endb2b_ws.py (3 matches,
  New opponent / Rematch), rink.py [off] (Menu, rink switch, Play x4).

## io games: chat inside the frame (3 Dec 2026)
Shoaib approved the canvas https://claude.ai/artifact/JoiLD5RfZt6ecqxw8gWcRR (after Chess's and Reversi's chat). The five io games
(Goo Squad, Kite Fight, Firefly Choir, Shadow Tag, Domino Rush) give `CozyBar slot` and a chat aside (`RoomSlotsContext`, the game's
`.chatSide` class sets the chat's colours) and render `<IoTalk>` (src/games/shared/IoTalk.tsx): reactions with four quick lines per
game (`ioQuick.ts`, 12 locales; sent as `{t:"quick", i}` and shown in each reader's language, also in public rooms, same rate as
emotes), the table chat (party rooms only; computer = the column beside the field, phone = a sheet) and Invite. Squad games (Goo
Squad, Kite Fight: `squads`) have a Squad tab: `{t:"chat", team: true}` goes only to the seat's squad (`seesLines` filters the
chat log and report copies). Lines show as bubbles over the sender on the field (`useIoSay` + `drawSay` in ioSay.ts; typed lines
only while the chat is shut, quick lines always). The old `.talk` dock is gone. A dark bar's reactions card needs a dark `--cz-end`
(Domino Rush). Test `/home/claude/t/chat/io2.py <slug>` (host desktop + friend phone; accounts host.json / friend.json, both 13+
with 3 online games in the tables Worker's local D1).

## Air Hockey "Midnight Arena" frame and hit fix (22 Nov 2026, replaced by the revamp above)
Shoaib wanted the table kept as it is and a frame round it; he picked B of the canvas "Air Hockey: own frame"
(https://claude.ai/artifact/1s1hXJbyY22YbqFthS4NHX): the room frame (GameShell `room` with `board: true`, `barBelow: !online`, Party as a side
card `sides`; `ROOMS.airhockey` night bar, lime line, Orbitron, `ownMusic` = airMusic, track "Arena Pulse"), a glowing plate per player
(`.plate`: beside the table when it lies on its side, above (Hops) and below (you) when upright; names, score, keys or level), your hardest
shot (km/h) in the bar, Pause in the bar (SVG icons). Phones play upright only (`UPRIGHT`): the table lies on its side only when the frame
is ≥ 560 px and wider than tall (computers), so upright tablets get the standing table too. The rail's LED score is gone (the plates show it); the speed meter stays. Scene `airhockey`.
Hit fix (Shoaib: "shoots in the direction it's meant to without multiple shots in one hit"): the mallet's follow-through used to catch
the puck again every sub-step (the puck is capped below the hand's speed), each time a new hit with its own sound and spin, pushed out
along a drifting normal so it squirted sideways. `Puck.touch` (bit per seat) marks a puck still touching a mallet from the step before;
then the mallet only carries it along its own line (`touching` branch in movePuck), or, at a glancing angle, takes away the inward speed
without a new hit. Touches within `RATTLE_T` ticks that are gentle or against a rail make no new hit event (`hitAt`). Check with
`/home/claude/tools/airhockey/hit.ts` (swings through a resting puck: multi-hits and turn after the hit) and `bots.ts` (Hops vs Hops,
old engine with `OLD=1`).

## Air Hockey online
Real-time (`src/games/airhockey/live.ts`, plugin `tables/src/plugins/airhockey.ts`): each player's browser runs the puck while it is
on their half and reports it; the other screen glides it from the last report (`predict`, spin-aware). The table only accepts a report
from the half the puck is on, hits near that player's mallet history and glides that match the physics; a goal counts on the
defender's `goal` message or after `GRACE_MS` of the table's own glide going in. Aim (12 Nov 2026): a hit takes part of the mallet's sideways sweep (`GRIP`), so the puck goes where you swing; spin is
small and fades fast (`SPIN_K`, `SPIN_MAX`, `SPIN_FADE`, shared by `predict` and `glide`). Test protocol changes with a two-client latency
simulation (bots, 1–200 ms) before shipping.

## Screen-reader labels (20 Nov 2026)
Labels nobody sees are still read aloud, so they follow the page's language too: a game board's `aria-label` is
`gameName(id, locale)` (src/lib/games.ts), shared ones (on-screen keyboard, delete key, clue arrows, arrow pads, pause/play,
card piles "Column n" / "Foundation n" / "Free cell n") come from `src/games/shared/a11yStrings.ts` (11 locales). CardBoard
piles take `slotName` for that (the pile `key` stays the logic id). Never hard-code an English aria-label in a game.

## Page weight
Keep pages light: client code must never import `SiteShell`/guides/articles just for a small piece (`LogoMark` lives in its own
file for that reason). Games are picked by `src/components/GameSwitch.tsx` (client, `next/dynamic` per game). A new game needs a
line in `GameSwitch`, not `GameBody`.
Split rules in `next.config.ts` (rewritten 21 Nov 2026: until then every page, home and admin included, loaded eight couples games,
all 17 decks' cards in 12 languages and Minesweeper, ~2.4 MB, and Word Guess pages every language's word lists):
- `perGame`: a game folder's modules go in `chunks/game-<id>` only when they sit in that one game's GameSwitch chunk. Anything
  shared code also imports (couples metadata via `lib/coupleGames.ts`, a strings file) stays with the shared code, and a file two
  games use (Word Guess parts in Hangman) goes to webpack's shared chunks, so a page never pulls another game's file.
- `gameLazy`: what a game loads later (`import()` of one language's word list, one couples deck, a 3D scene) is its own
  `game-<owners>__<piece>` file (owners = every game folder that asks for it, `_`-joined), never glued into the main file.
  Keep per-language data behind `import()` like that. Web Workers (bots) stay one self-contained file.
- Site-wide code importing from `src/games/<id>/` is fine for small leaf files (it no longer drags the game in), but use the
  shared copy where one exists (`todayKey` from `games/shared/dailies`, not minesweeper/engine).
Social-app browsers (21 Nov 2026, Shoaib: pages opened from Instagram/Facebook took far too long): `couplePackNames` lives in its own
file (`src/lib/couplePackNames.ts`, imported only by onlineStrings) because through `lib/coupleGames.ts` it put every couples game's and
Escape Room's text in the shared chunk on every page (home scripts 574 → 413 KB gzip). Keep `coupleGames.ts` free of strings imports.
Links: every site link is `IntentLink` (`src/components/IntentLink.tsx`, imported `as Link`): no prefetch while scrolling (a card
grid fetched 30–70 pages on a phone), the page is fetched on touch, hover or focus instead. New components import it, not next/link.
Taps that answer at once (21 Nov 2026, Shoaib: "tapping a game does nothing unless you wait a few seconds"): `NavProgress`
(SiteShell) dims a tapped link (`data-nav-busy`) and runs a thin bar along the top until the new page's path is in; search's Enter
sends `gl-nav-start`. It also warms the next page (`src/lib/navWarm.ts` + `out/nav-warm.json`, written by offline-manifest.mjs): the
game page's frame per language once the page is idle (~280 KB gz, skipped on data saver/2G), and a game's own files, 3D code
included, on pointerdown/hover over any link with `data-game="<id>"` (GameCard, CategoryHero, HomeSpotlight, GameView rows, search
rows: give new game links that attribute). A phone tap went from ~2.3 s to ~1.3 s to the game (9 Mbps, CPU ×4).
Taps before a game page has woken up: `earlyTapScript` (inline in <head>, `src/lib/earlyTap.ts`) remembers a tap on a button inside
`[data-player]` that React doesn't run yet (SSR start cards: Sudoku, Pool …) and NavProgress plays it once React has the button.
3D start buttons fill with what has really arrived (`useLoadProgress` in `src/games/shared/loadProgress.ts`: Resource Timing, files
weighted by the sizes in nav-warm.json; `.gl-fill` + `--p` in globals.css, `LoadRing`): Pool's Break ("Racking the balls… 45%",
pressing it early breaks as soon as the code is in), Rooftop's code ring (Playtest) and menu ring + Play, Drift's Race (early press
starts the countdown when the scene is in). The art is already compressed (webp, meshopt, RLE HDR): smaller files would mean lower
resolution, which needs Shoaib's eye first.
Every page's own weight (21 Nov 2026, home 415 → 215 KB gz of scripts, its longest task 481 → 243 ms on a slow phone): client code
must not import `games.ts`, `variants.ts` or the couples deck metas (every game's names, slugs and blurbs in 12 languages) for a
small piece. Covers and alt text come from `src/lib/gameCovers.ts`, game links from `src/lib/gameRoute.ts` (`gameHref`,
`gamesSegment`), couples ids from `src/games/couples/ids.ts`, the online tables' couples packs from `couples/tableIds.ts`
(written by scripts/couples/register.ts; the release check runs scripts/couples/check-table.ts). games.ts re-exports the
first two. `OfflineWatcher` (every page) is its own file and fetches the list of game pages only once offline. Game pages no
longer load games.ts (checked 28 Nov 2026: the chunk holding every slug is named by no game page and not by home).
Caching: `/_next/static/*` is `immutable` for a year (public/_headers; Cloudflare's default 4 h made every later visit re-ask for
each file), and the service worker shows saved pictures, fonts and 3D files at once and refreshes them in the background (it
used to ask the network first for every picture; Escape Room's rooms still go network first, their layers must match).
Links that stay on screen 800 ms are fetched ahead on a fast connection in a real browser (`watchVisible` in navWarm.ts, 8 a
page; never on data saver, slow networks or in Instagram/Facebook/TikTok/Pinterest browsers).
Game pages (22 Nov 2026, median 812 → 458 KB gzip of scripts): browser code never imports games.ts for a name: `gameName`
and `categoryOf` come from `src/lib/gameNames.ts`, which reads `src/lib/gameIndex.ts` (names + category only as one tab-separated row per game, ~11 KB,
WRITTEN by `npx tsx scripts/games/index.ts` from games.ts: run it after changing a game's name or category; the release
check fails while it's stale). Covers from gameCovers.ts, links from gameRoute.ts. Only lists that really need every game's
slug go to games.ts (Me › Downloads and /offline/ live in `OfflineLists.tsx` for that). The online tables' option names
(`src/lib/couplePackNames.ts`) are WRITTEN by `npx tsx scripts/couples/packnames.ts` from `scripts/couples/packNamesSource.ts`
(it read seven games' whole strings, Escape Room's 77 KB, onto every online game's page); the couples backdrops
(`src/games/couples/scenes.ts`) by register.ts. The leaderboard takes its words as a prop (`boardWords`, from the server
page), the report sheet loads on first open (`ReportSheet.tsx`), the embed bar's words are `embedBarStrings.ts`. The shared
three.js chunk holds only `three/build`: add-ons (loaders, Pool's area-light tables) stay with the games that import them.
Find what makes a page heavy: `CHUNK_MAP=/tmp/chunkmap.json npx next build` writes every client file's modules with sizes.
Measure page weight only from `npm run build` (it runs scripts/i18n/build.mjs first). A bare `npx next build` cuts no game text, so every
page is ~60 KB heavier: on 26 Nov 2026 that read as "178 pages over budget" when main was really median 398 KB with none over. The slice
loader now makes every file depend on scripts/i18n/.built.json, so a full build after a bare one no longer reuses whole-language modules
from the .next cache. When in doubt: `rm -rf .next out` and `npm run build`.
Game text in the page's language only (22 Nov 2026; median game page 459 → ~397 KB gzip of scripts, up to ~60 KB less): every
text record (a top-level const keyed by the twelve locales) that only games read is cut per language. `scripts/i18n/analyze.ts`
finds them (writes `scripts/i18n/slices.json`; the release check runs `--check`, so re-run it when you change who reads a strings
file); `scripts/i18n/build.mjs` (npm run build, before next build) writes one ES module per file and language to `public/gl/<hash>.js`
(gitignored, outside webpack so its loader script stays small; the text file's imports come from the page through `__glShare`);
`scripts/i18n/slice-loader.cjs` + `transform.cjs` turn the record into an empty holder in the browser build (the server build
keeps every language, so the HTML is complete); `src/lib/localeSlices.ts` `withSlices(import(...))` loads the page's language before
what it wraps renders (every game in GameSwitch, TableNoticeCards, the table chat, Rooftop's inner game); `scripts/i18n/preload.mjs`
names each page's files in its HTML (modulepreload), offline-manifest saves them per game and language (`nav-warm-<locale>.json`
for link warming). Rules for text that should stay cut: read a record only inside functions, indexed by the page's locale
(`T[locale]`, never `T.en`, a loop over the languages, or the whole record handed on); build merged per-language objects on first use
(Sudoku's and Word Search's `merged` Proxy), never for all languages at load; a game's own lazy import() that reads cut text goes
through `withSlices`; records of lazy loaders (`en: () => import(...)`) stay whole by design. Site code (pages, components, lib) that
reads a game's text keeps it whole for everyone: give it a small file of its own (`audioWords.ts` for Coach). `--why` lists what stays
whole and why, `--path <file>` how the site reaches a file. Still whole: retention/rewards strings (Me, Leaderboard and the end card
share them). Test: `/home/claude/tests/i18n/crawl.py <langs>` (every game page, no errors or missing text; serve out/ with
`python3 -m http.server 8791 -d out`, not `npx serve`, which runs out of files) and `play.py`.
Phones get half-size copies of Pool's and Rooftop Scramble's big textures (Shoaib approved the before/after, 21 Nov 2026):
`public/pool/m/`, `public/rooftop/m/` and the lists `src/games/<game>/phoneTex.ts` from `python3 -I scripts/textures/phone.py`
(run it after changing a texture); `texPath` in `src/games/shared/phoneTex.ts` picks them (touch screen, short side < 600 px).
Drift Racing will follow after its rebuild.
three.js and clipper-lib (21 Nov 2026): their own chunks, `game-drift_escaperoom_minigolf_penalty_pool_rooftoprush__three` and
`game-minigolf_pool__clipper` (next.config.ts `groups.three` / `groups.clipper`): every 3D game used to download all of Mini Golf
(1.3 MB) because three sat in its chunk. A new three.js game adds its folder to that chunk name. offline-manifest puts a lazy file
whose owner pages don't name it (Rooftop, Drift) in the shared files.
Pool's start card shows before the 3D code arrives (Break reads "Racking the balls…" and waits for `ready`; the cloth picked meanwhile
goes to the scene through `clothRef`), and the room models and hall.hdr load only after the table's files
(`DefaultLoadingManager.onLoad`, or 6 s): on a 9 Mbps phone the card came at 6 s, now at 2 s.
Offline downloads: `scripts/offline-manifest.mjs` gives each game the `game-*` files its pages name plus every `game-<owners>__*`
file whose owners include a folder its pages load. After big changes check the built pages: `grep -o 'chunks/game-[^".]*'
out/index.html out/games/<slug>/index.html | sort -u` must show no game on home and only that game on its page (scripts named in
a page: home ~1.7 MB, a game page ~2.4 MB).

Backdrops and card-room looks per page (24 Nov 2026, Shoaib: "go for it"; game pages' median 406 -> 390 KB gzip): browser code never
imports `src/games/shared/scenes.ts` or `cardroom/rooms.ts` (every game's table, ~16 KB gzip on every game page). GameBody (server) builds
`scenePack(game.id, variant)` (`scenePackServer.ts`): the scenes, motif drawings and rooms whose id is the game's own or `belongsTo` it
(`watersortMatcha`, `crossword-christmas`, `bingoXmas` …), plus `EXTRA` (scenes a game borrows: bingo and xmasquiz use `newyear`,
okey101 `mahjong`), and hands it down through `ScenePackProvider`; `SceneBackdrop` and `useRoomData` (scenePack.tsx) read it. A scene
or room a page wasn't given still shows (the full table loads on demand) but the console says `wasn't in this page's scene pack`:
give a new scene or room an id that belongs to its game, or add it to `EXTRA`. Check with `/home/claude/t/sweep.py <segment>` (every
game page: its scene, felt, no pack warnings or hydration errors; saved with the io tools backup).
Music is fetched when the first bar is due (`shared/lazyTrack.ts`: gameMusic, the card room's tunes.ts, the Velvet band via
`velvet/romanceLazy.ts`); GameShell takes `dailyNumber` from `shared/dailies.ts`, never from minesweeper/engine.

## Offline downloads and the Android app
Any game can be downloaded for offline play, on the website and in the Android app (the Download pill under the game's title,
and in the app's full-screen bar; My games › Downloads). The Embed button is NOT on game pages: embedding lives only on
the For Developers page (`DevelopersView`). `scripts/offline-manifest.mjs`
runs after `next build` and writes `out/offline.json` (shared files + each game's pages/pictures per locale) from
`src/app/offline-games.json/route.ts`; a game that loads extra pictures at runtime needs its folder in `EXTRA_FOLDERS`
there. Client side: `src/lib/offline.ts` (Cache Storage "gl-offline", refreshes saved games after each release),
UI in `src/components/Offline.tsx`, strings `src/lib/offlineStrings.ts` (11 locales). `public/sw.js` serves the cache
with no internet and `/offline/` for pages that weren't saved; never delete "gl-offline" there.
App mode = the Android app (Trusted Web Activity opening `/?app=android`): `src/lib/appModeScript.ts` marks
`<html data-app>`; anything with `data-app-hide` is hidden (footer, Embed, install prompts); games are always full
screen with modes kept and a Back to games button (`PlayerFrame`); guides/info pages open in a browser tab (`AppMode.tsx`);
language follows the phone, changeable in My games. New site-wide links or buttons: decide whether the app shows them.
The app itself (23 Nov 2026) is the Gradle project in `android/` (package `com.gamelake.app`, androidbrowserhelper): `LauncherActivity`
adds `?app=android` to every address it opens (start page, invite links, shared games), `DelegationService` shows the site's web push as
the app's own notifications (small icon `ic_notification_icon`), Custom Tab fallback (never a WebView: it would lose Chrome's storage,
downloads and push). `/t/<code>?app=android` keeps `app=android` on every redirect. The launch picture (logo, name, the slogan in the phone's language: `drawable-<lang>-xxxhdpi/splash.webp`) is GENERATED by `node android/tools/splash.mjs . android/app/src/main/res` from i18n.ts taglines. Icons are GENERATED from `public/icon.svg` by
`python3 -I android/tools/icons.py . android/app/src/main/res <store dir>` (adaptive background = the lime/teal backdrop, foreground = the face, monochrome
for themed icons). `public/.well-known/assetlinks.json` lists the signing certificates' SHA-256: the upload key now; add Play's app-signing
key from Play Console › App integrity when the app is first uploaded, or the installed app shows a browser bar. The upload key and its
passwords are NEVER in git (`android/.gitignore`; `android/keystore.properties` points at them): Shoaib keeps the backup. Build:
`cd android && ./gradlew :app:assembleRelease :app:bundleRelease` (AGP 8.13, Gradle 8.14 wrapper, androidbrowserhelper 2.7.4,
compile/target SDK 36; needs `local.properties` sdk.dir and the SDK: cmdline-tools → `sdkmanager "platforms;android-36" "build-tools;36.0.0"`).
Bump `versionCode` every upload. Builds go to Shoaib's `Documents\GameLake\android\`, the key backup is in `backups\android\`.

## Home page revamp (29 Nov 2026, Shoaib approved the canvas "GameLake homepage: filters" and the preview)
`HomeWall.tsx` (client, `src/components/home/`, styles `wall.module.css`, words `src/lib/wallStrings.ts`, 12 locales) replaced
HomeBrowser/HomeSpotlight/home.module.css/homeStrings (deleted): a Poki-style wall of covers (most played first, big covers at
spots 0/7/16/27, folded to a few rows by container width with Show more/less), then "New on GameLake" and one row per kind of game
(most played first, then up to 2 new ones), the kinds strip after the second row. Filters: one slim bar under the header (Solo /
Duo / 3+, Online and Same device never both, More filters = kinds, genre, occasion; a bottom sheet on phones) that folds into a
"Filters" tab hanging from the header; kept in the address (`?players=solo,duo&online=1&cat=io&genre=&occasion=`). Kind colours and
icons `home/KindIcon.tsx` (contrast checked). Covers: flame on this week's top 8 (`popularIds`), New tag on the 10 newest
(`src/lib/newGames.ts`: ADDED dates, 14 days; add a new game there), a shine sweep on the big ones. Hover = name, kind, players
(min–max) and plays (`/api/popular` now returns `plays` = game starts over a year; scripts/popular.mjs bakes them, HomeWall
refreshes on idle). Clips: `public/previews/<id>.mp4` (360², 4 s, crf 30, listed in `src/data/previews.json`) play after 250 ms
of hover, or on phones for the cover nearest the screen's middle once scrolling stops (never on save-data/2G/3G or reduced
motion). Admin › Home spotlight is two tabs (29 Nov 2026, Shoaib approved the mockup https://claude.ai/artifact/SrQDwz3c2hzNpk9rcE7VWZ):
Game wall (`admin/Wall.tsx`: the first 21 spots, pin a game, Big/Small, From/Until dates, move a spot earlier/later, per language
with "Every language" for the rest, Automatic vs My picks + automatic; D1 `settings` key `wall`, API `admin/wall` (perm `home`),
`src/lib/homeWall.ts` = `cleanWall` + `buildWall`, shared by the API, the build and the page) and Category pages (the featured
picks). /api/config sends `wall`; scripts/popular.mjs bakes it into `src/data/wall.json`; HomeWall applies the live pins for today
once the config answers. Tab Home rows (Shoaib, 29 Nov 2026, replaced the Category pages tab): the same editor
(`Spots` in Wall.tsx) for the first `ROW_SPOTS` 10 covers of "New on GameLake" (any game may be pinned) and of each kind's row
(only that kind's games), per language; D1 `settings` key `rows` (`RowsSetting`, `cleanRows`/`buildRow`/`rowRule` in homeWall.ts,
row checks `isRow`/`fitsRow` in homeSettings.ts), API `admin/rows` (perm `home`), /api/config `rows`, baked into
`src/data/rows.json` by scripts/popular.mjs; HomeWall applies the live pins. A kind's row also holds its category page's top
game and label (the old featured picks, key `featured`, every language). The old big-game spotlight (`home`, `home_auto`, `pickSpot`, the cron's `refreshHomeAuto`) was deleted.
The header's install button went; "Have a code?" sits in the header
(`HeaderCode`, pop-up loaded on press). Footer (approved canvas https://claude.ai/artifact/AsDA1oNRu3UTjj5nGXEKRr): logo + tagline
+ Instagram/Pinterest @gamelake_, the kinds as tiles (`FOOTER_KINDS`; past 8 they split into two even rows via `--n`), columns Ways
to play / This season / GameLake (`src/lib/footerWords.ts`), © and the language menu (flag + code, two columns of 8, opens upward).

## Home page (Nov 13 2026)
`HomeBrowser` (client) filters the server-rendered game cards: How many players (Solo, 2–8; a game matches when
min ≤ n ≤ max: online seats from `TABLE_GAMES`, same-device games in `LOCAL_PLAY` in `HomeView.tsx`), Online / Same
device, Category, Genre (a dropdown). Sidebar on wide screens, a bottom sheet on phones. Filters live in the address
(`?players=4&online=1&cat=cards&genre=tricks`). No filters: shelves (`SHELVES`) and the All games grid (`#new`).
Occasion dropdown last, under Genre (Shoaib, 15 Nov: not at the top; `?occasion=christmas`): festivals live in `src/lib/occasions.ts` (`OCCASIONS`: emoji, 8 names, games or
variation pages, yearly `window` when it's "now" and listed first, optional hub page); variation pages show in the grid only while their
occasion is picked. A new festival (Halloween, Lunar New Year, Eid, Diwali …) is one entry there.
Strings in `src/lib/homeStrings.ts` (11 locales). Continue row (23 Nov 2026, Shoaib approved): the spotlight shows the visitor's last 4 games from `gl-recent` above the big game (`BACK` in HomeSpotlight.tsx). Season card: from 1 Dec (`html[data-xmas]`) a Christmas card tops home, from 26 Dec (`data-nye`) a New Year one (`.homeSeason` in site.module.css, HomeView; builds after SEASON_END leave them out).
Home heading and "About GameLake" (23 Nov 2026, AdSense prep): the h1 (screen-reader only) is a search phrase, "Free online games to
play alone or with friends", not the slogan (the slogan stays in the hero, splash and mails); a short About GameLake text sits under the
games. Both in `src/lib/homeIntro.ts` (12 locales; the text takes the game count). The `google-adsense-account` meta in RootHtml is the
AdSense ownership tag (publisher of public/ads.txt); it loads nothing.
AdSense review checks (23 Nov 2026, scripts in /home/claude/tools/adsense/): every game page guide ≥ 290 English words (`guides.ts`;
no game without a guide in any locale: Korean Sudoku was missing), no repeated FAQ question in a guide (`dupfaq.ts`: the repeated
question breaks FAQPage data and React keys), no English left in translated guides/articles (`articles.mts`), couples decks
family-friendly (`decks.mts` dumps the English cards). Run them before any new game ships.
FAQ additions (23 Nov 2026) follow each market's Ahrefs Questions report (Browser 2, Wojciech workspace; the pattern everywhere is
"how to play X" / "what is X", plus the numbers in Minesweeper, making a paper fortune teller, Sudoku and the brain): English in
`faq_ahrefs.py`, the other 11 languages in `faq_i18n_a.py` / `faq_i18n_b.py`, spliced by `apply_i18n.py` (skips a question already there).
Every bottom sheet closes with a swipe down: `useSwipeDown(ref, onClose)` (`src/lib/useSwipeDown.ts`); new sheets use it too.
Horizontal rows never show a scrollbar (`scrollbar-width: none`).
Shoaib's picks of 13–14 Nov (keep them): above the games home shows only the friend-code box (`JoinWithCode`; hidden while only "Same device" is picked, 26 Nov 2026, so the games sit at the top; the Today strip
lives under the title on My games); game cards fill their grid cell (`.card { height: 100% }`) so rows are even; the filter
sidebar is sticky 16 px under the header and scrolls on its own when taller than the screen (`overscroll-behavior: contain`,
thin scrollbar; `.layout` / `.side` in `home.module.css`); home has the same 32 px top gap (`--page-top`) as other pages;
`.homeTop > :first-child { margin-top: 0 }` lines the friend-code box up with the filters (previews have no online tables,
so check that on the live site); phone swipe rows keep the 16 px page padding (`scroll-padding-inline` on `.shelfRow`, `.quick`).
Home spotlight (21 Nov 2026, Shoaib picked option A of the canvas "GameLake home: get new visitors playing faster": visitors from search
and social landed on "Play with friends" and half never started a game): under the friend-code box, only with no filter picked
(`spotlight` prop of HomeBrowser), `HomeSpotlight.tsx` shows a counted line, a headline, one big game with Play now and four quick
games (phones stacked / 2×2, wide screens side by side; minutes from real rounds). Picking (`src/lib/homeSpotlight.ts`, no imports so the
page and the API share it): Admin › Settings › Home spotlight (perm `home`, `admin/Home.tsx`, D1 `settings` key `home`, rules per
language or "*" with optional UTC dates; `cleanHome` in `src/lib/homeSettings.ts`, which holds the games list and `soloGame`) beats the
automatic pick: the tables cron's `refreshHomeAuto` (server/insights.ts, at most every 6 h) writes `home_auto` (last 7 days per game:
rounds, % finished, average seconds) and `autoPick` takes the most played games one person can start alone with 5+ rounds and half
finished. Both go out in /api/config `home`; the built page shows the build-time popular order until it answers. Games that need two
people (`TWO_PLUS`, couples) never show. Test: `/home/claude/tests/spot/run.py` (routes /api/config: none, auto, pinned).
Minesweeper: no Dig/Flag buttons (long press or right click flags) and no New game button (Play again or a mode starts a board).
Desktop header (16 Nov 2026, Shoaib approved the mockup; Couples pill removed 17 Nov: only seasonal pills now, Christmas/New Year by
`christmasSeason()`, Valentine's 15 Jan–15 Feb (pt 20 May–13 Jun) by `seasonScript` → `<html data-val>`): Play together ·
Leaderboard · Me, each with the tab bar's icon (`.navItem`/`.navIcon`/`.navLabel`); Me shows your avatar in its frame (`HeaderMe`, loads
Flair only for someone wearing one). No Games menu or Daily any more (Home's filters browse, the footer links the categories); under
1100 px only the icons show. Phone tab bar (`TabBar.tsx`): Home / Together / Leaderboard / Me (Together replaced Daily on 16 Nov 2026, Shoaib approved the
mockup). The Daily hub page and its URLs stay (SEO, push reminders) and stay reachable from Me's Today strip.

## Together (16 Nov 2026)
`/together/` (`Together.tsx`, `TogetherView.tsx`, strings `togetherStrings.ts`, noindex like Me): the friend-code box (also still on
Home), Invite friends (a sheet of every online game → the game's invite step) and Same device (home with `?local=1`), Play again
(the browser's recent tables with people, `recentTables.ts` → `gl-tables`, written by `useTable` from live views; Rematch / Invite
again open the invite step with the same seat count), People looking now (games with someone waiting after a Quick match press, never private invites: `GET /rt/looking?locale=`
asks every quick-match queue's `/peek` at once and is cached 5 s per data centre; hidden when nobody waits) and Your favourites
(Shoaib, 16 Nov: no full game grid any more): up to 5 online games ranked from `gl-tables` (×3 each) and `gl-recent`, each with an
Invite button; a new player sees 6 starter tiles (`STARTERS`). The Invite friends sheet is a search box + chips (All, 2 players,
3+ players, each category) over slim rows ("2–4 players · turns/race/real time"); the chip row scrolls inside the sheet
(`.pickTop`/`.list` are `minmax(0, 1fr)` columns) and nothing in the sheet sets its own height (the sheet body scrolls).
Links into a game use `?play=online|match|invite[&seats=n]` (`playLink.ts`): the shared mode row (`ModeSeg`, so GameShell and the
own-frame games alike) switches to Online or Race once that mode appears, the online card starts the step (games with a seat count
or options ask once; the answer is kept per game in `gl-table-setup` and later Invites skip the pick), the How to play card stays closed.
The "race" mode of puzzle and score games is labelled Challenge (16 Nov, Shoaib: those aren't real races; Desafío, Desafio, Kapışma,
Défi, Duell, Wyzwanie, Sfida); the mode id stays "race". Rooftop Scramble opens a party itself (`takePlayLink`).
Rematch pop-ups: seats carry the person's user id (`SeatInfo.id`), kept in `gl-tables`. Rematch / Invite again on Together saves who
to ask (`askRematch`, sessionStorage `gl-rematch`); when the game opens the new table `useTable` posts `/rt/ping` (kind "rematch") and
the waiting card is about them (`table.asked`: their avatars, "Waiting for {name}…", "Rematch request sent."), with the code
and Share behind "Not seeing it? Send them the link"; after 30 s with nobody in it says "Looks like they may not be by the lake…"
(Shoaib's wording) and opens the link part by itself. Fresh invites keep the plain invite card. Every page (`RematchInbox` in SiteShell, only for people who played others in the
last 14 days) keeps a hibernated socket `/rt/inbox` to their inbox, which is the Lobby class under the name `inbox:<uid>` (no new
binding): notes go to open tabs, or wait 10 min for the next visit. The pop-up (`RematchPopup`, loaded only when a note arrives) has
Join (→ `/t/<code>`) and Not now (sends "declined" back: "{name} can't play right now"). Same sender + table pops up once per 15 s.
Online seats show each person's avatar in their frame with their piece colour as a dot (`.face` in online.module.css); the turn clock
sits on the chip's top edge. The table keeps flair codes up to 64 characters (`x-hat`; 24 cut "frame~title~avatar").

## Friends, open challenges, the age check, notifications (26 Nov 2026)
Shoaib approved the canvas "Friends" (https://claude.ai/artifact/QoJun2HKhAaeSPhP1JkxDG; plan in the project doc
gamelake-friends-build-plan). Players left online games when Quick match found nobody, so:
- **Quick match is gone** from the online card (Online.tsx): Play a friend, Post an open challenge (⚔, games without
  `friendsOnly`), enter a code. `?play=match` links and io drop-in rooms still work underneath. Cinder Cove's card posts too.
- **Friends** replaced "Play together" (nav + tab bar labels; the address stays /together/, `Together.tsx`): code box, Add friend
  by username, requests, friends online/offline with Challenge, open challenges, Play again. Strings `src/lib/socialStrings.ts`
  (12 locales), styles `social.module.css` (one lime button a screen; selects draw their own arrow: `Select` in AgeCheck.tsx;
  placeholders #8fa1b8).
- **Age check** ("Before you chat", `AgeCheck.tsx`): year asked once before chat or friends; only 13+/under-13 kept (D1 `users.age`
  1/2, browser `gl-age`; set once, `social/age`; `syncAge` copies a browser's answer to a new account). Tables' chat gate answers
  `age` / `young` (tables/src/index.ts `gate`). Under 13 = no chat, no friends, every game still works.
- **Server** `server/social.ts`: tables friends, friend_requests (60 d), blocks, played_with (90 d, written at a table's first
  round start, `notePlayedWith`), push_notes (1 d), `users.prv` privacy `{r: requests 0 nobody/1 played/2 anyone, c: challenges
  0 friends/1 nobody, o: online 0 friends/1 nobody}`, default `{r:1,c:0,o:0}`. Routes `social*` in functions/api (account only;
  every refusal of a request answers "sent", nothing revealed). Player card `PlayerCard.tsx` (tap a name in chat or a friend row).
- **Open challenges**: Lobby object `challenges` (`/ch-post|cancel|take|list`, 10 min TTL, one per account, scope anyone/friends)
  behind /rt/challenges, /rt/challenge, /rt/challenge/cancel, /rt/take. Posting = an invite table made from the game page
  (`wantPost` + `?play=invite`; useTable posts it, `table.posted`); "Play Hops while you wait" = `table.park()` (drops the socket
  without leaving, so the seat is kept 15 min; accounts only, they get the pop-up). Taking sends the host an inbox note
  `{t:"taken"}` + a push. A friend's direct challenge = `wantChallenge` + invite table + /rt/ping kind "challenge".
- **Inbox**: RematchInbox now connects for every signed-in account (online dots come from it: /rt/online, Lobby `/online`), shows
  `challenge` / `taken` notes (RematchPopup) and links the push subscription to the account (`syncPush`).
- **Notifications** = one switch in Me › Settings (`NotifySwitch`, SocialSettings.tsx), not only the daily reminder. push_subs has
  `uid` (subscribe sends the account's token; sign-out re-sends without). Pushes stay empty: sw.js asks POST /api/push/next for the
  newest unseen note of that subscription's account, none = the daily reminder. Quiet hours 23–08 local.
- The lime DAILY tag on home/category cards went (it sat on some cards and not others).
- Privacy page section "Friends, challenges and notifications" in 12 languages (`/home/claude/tools/social/legal.py`).
- Round 2 (26 Nov 2026, Shoaib approved boards 12–20 of the Friends canvas):
  - Join bar E everywhere (`JoinWithCode`: home, Friends, the friends games page): a ticket on the card navy, a deep blue stub
    with a white ticket icon, six letter boxes drawn over ONE real input (paste and phone keyboards work), lime only on Join.
  - Friends page: title row with Add friend (a sheet), the join bar, then requests + friends on the left (phones: a row of
    faces) and open challenges on the right; game tiles are whole buttons with a small "Play now" / "Post one" link, never a
    stretched button. Signed out = nothing but the sign-up card (`SignUpForm`, split out of SignUpSheet; 6 perks `gatePerks`).
  - Request counts: `FriendWatch` (SiteShell) → `src/lib/friendCount.ts` asks `social/count?since=` (one indexed COUNT, cached a
    minute per tab) and sets `html[data-fr]` + `--gl-fr`; the badges on Friends (header, tab bar) and Me's friends icon read the
    CSS counter `glfr` (globals.css), Me gets the dot. Seen = the Friends page showed them (`gl-fr-seen`, newest request time).
  - Challenges: a private table that closes (host left, nobody came back) sends `/ch-drop` to the lobby (`dropChallenge`);
    `/rt/take` checks the table is open with a free seat and tries the next one of that game (5 at most), so nobody lands on a
    closed table. "Not now" on a taken challenge tells the taker ("can't play right now").
- Online card contrast (26 Nov 2026, measured on every online game, `/home/claude/tests/olcontrast/scan.py`): in the Cozy kit the
  choices, pills, code box, input and ghost buttons are a tint of the card's own ink (`color-mix(--cz-ink 8%, transparent)`), never
  `--cz-card`; the online card's text takes `--ink` (rooms and looks set it); Velvet's button ink and soft text are checked in code
  (`inkOn`, `softOn`, `src/lib/contrast.ts`), and so is a room's accent ink (`roomStyle`). The player-count buttons carry
  `data-ol="choice"`. 21 Questions and Seesaw still sit at 4.1–4.4 on a few lines (couples games wait for their own redo).

## Me and Leaderboard (Nov 14 2026; Me rebuilt 23 Nov 2026)
Me (`/me/`, `MyGames.tsx` + `meNew.module.css`, strings `meLookStrings.ts`): rebuilt to Shoaib's approved "Me makeover" mockups (phone +
desktop on https://claude.ai/artifact/8GRMKZ5rAAqP5rvEGZFB5P): a navy hero (avatar in its frame with a pencil = opens Rewards, name as the
h1 + supporter badge, title pill, level bar; shield + gear top right; desktop adds "Rewards · n of m"), ONE Today card (n of 8 dailies,
streak, the week, Next daily), Your stats (weekly rank → Leaderboard, achievements → /leaderboard/#badges, games tried), Jump back in,
phones: Next unlock + the support card; desktop: a sticky profile column and "Try something new". Phones order the sections with CSS
`order` (Today, Jump back in, stats, rewards, support). Gone (Shoaib: "way too clustered", "unnecessary download all button"): the
greeting card, the Today strip (TodayStrip.tsx deleted), Up next, the collection dots, Downloads and "Download all" (`downloadAll`
removed from offline.ts); the saved-games list now sits in Me › Settings (`SavedGames` in OfflineLists.tsx, only when something is saved).
Guests still get the "Keep your progress safe" bar. Settings (sound, music, language, daily
reminder, Hops' hats, nickname, account; the JSON "Export my progress" was removed 22 Nov 2026, Shoaib: signed-in progress is saved on the server) live in a sheet behind the gear (`SettingsSheet.tsx`). Strings in
`src/lib/meStrings.ts` (11 locales). Sheets use `Sheet.tsx` (bottom sheet on phones, centred card ≥720 px, swipe down, Escape).
Leaderboard (`/leaderboard/`, `LeaderboardPage.tsx`, noindex like Me): Everyone (points = XP, This week / All time), Games (each
game's board, `Leaderboard` with `bare`), Daily (`fixedMode="daily"`), Countries; Your best spots; Badges.
Game boards (17 Nov 2026, Shoaib: "Easy/Medium/Hard boards for modes that don't exist"): each game shows only the boards it really has: `BOARD_TABS` in `src/lib/boardModes.ts` (own tabs with labels in 11 locales: Rooftop by runners, Word Quad 4/8 words, Bingo paces, Christmas Quiz solo/party/daily, Memory and Shut the Box + solo, Mini Golf + party, Hopsketch online only), otherwise Easy/Medium/Hard + Daily if the game is in `DAILY_BITS`, + Online for table games. The API's `MODES` also takes `solo` and `party` (those scores were refused before). A new mode a game records needs a tab there and, if new, a place in `MODES`.
Boards audit (17 Nov 2026, Shoaib: games without difficulties still showed Easy/Medium/Hard): which games keep boards is ONE list,
`src/lib/boardGames.ts` (`scoreGames`, `vsGames`, `hasBoards`), read by the site AND the API (`SCORE_GAMES`/`VS_GAMES` in functions/api:
the API's own copy had drifted, so Pool and Tressette scores were refused). A game page shows a leaderboard only when `hasBoards`
(the talk/write-your-own couples games have none). A recorded difficulty must be `<game>-<mode>` (a bare "easy" is read as Minesweeper:
Pool's wins went to Minesweeper's boards, and MASH/Fortune Teller/Couple Show counted as Minesweeper in stats). Co-op boards: Duet
(song score by difficulty), Heartstring and Seesaw (mode `stars`: stars collected over all levels, `GameResult.board`), Escape Room
(one board per case since 21 Nov 2026, written by the table only: see Escape Room "Solo and the boards"; seconds, `MIN`, smallest first, `Board.kind` "time"); none has an Online board (`NO_ONLINE_BOARD`).
River Crossing's tabs are its level groups (1–2, 3–4, 5+); Shut the Box has no Solo tab (solo rounds stay off the boards).
Only people with an account show on any leaderboard (Shoaib, 14 Nov: `ON_BOARDS` in the API); guests get the sign-up sheet
(`SignUpSheet.tsx`, username + password, no email) on Me and Leaderboard, "Not now" holds for the browser session
(`useSignupPrompt`, sessionStorage `gl-signup-later`). API `ranks?board=players|countries&period=week|all`: total XP in
`users.xp` (filled once from saved profiles), weekly points in `xp_weeks` (base at the week's start, Monday UTC; a jump over
`WEEK_JUMP` in one save, e.g. a sign-in merging devices, moves the base instead of counting). The hidden country (content rule)
has no row or flag (`HIDDEN_COUNTRIES`, `shownCountry`). Flags are `/flags/<cc>.svg`.

## Admin portal
Look (1 Dec 2026, Shoaib approved the "GameLake admin" prototype on the canvas https://claude.ai/artifact/9KbYREfg6GsNrEw1WeSsqL;
rule: only enrich/improve/organize, ask before removing anything): light "Ledger" (default) and dark "Graphite", switch in the sidebar
(`gl-admin-theme`). Every colour is a `--a-*` token in `.tokens` (admin.module.css; the site's own tokens --ink/--line/--splash … point
at them inside the admin), and the class + `data-theme` also go on <body> so drawers portalled there match. Never hard-code a colour in
admin CSS or TSX: add a token. IBM Plex Sans/Mono self-hosted in /fonts/admin/ (OFL). Sidebar groups Analytics / Day to day / Players
and safety / Site and search / Monetization / Team; ⌘K (Ctrl+K) = Jump to. The prototype's page-by-page improvements are being
built one menu group per release, each checked against today's numbers and buttons before it ships.
Analytics group (1 Dec 2026): Online tables (`admin/OnlineTables.tsx` + `tables.module.css`, API `insights/tables` =
`tablesInsights` in server/insights.ts, perm `overview`): every table set up in the period (invite / quick match / open challenge),
KPIs, funnel by kind, why people couldn't get in (OUR_FAIL red), a log of the newest 300 tables with every step and the rounds played
there, by game with the last two-browser test. A posted challenge's invite act carries info "post" (useTable, from 1 Dec 2026).
"Left mid-round" and fillers aren't recorded: shown as "—" / named in the note. Overview's KPIs show ▲/▼ against the period before
with the old number (`Kpi was`), the per-day chart has "Compare with the period before" (dashed line = played, `prevDays`), and the
Games list shows a change under PLAYED (`prevGames`, only with 10+ rounds before). Invites by game stays on Players and returns too.
Analytics gaps closed (1 Dec 2026): Players and returns is five tabs (Do they come back? / Visits and shares / Friends and invites,
where "Who played with who" now lives / Countries and languages, with a Site languages card from `byLang` visits / Players, with an
Everyone | Accounts switch (`people(..., accountsOnly)`, `?accounts=1`) and FAVOURITE GAMES (top 2 by rounds) and FOUND US VIA (first
visit's source, `classify`)); its four KPIs show changes (`prevNewBack`, `prevAccounts`). Every analytics period switch has Custom
(`admin/CustomPeriod.tsx`: a first day, to today; the API's `rangeOf` takes 1–365 days on `insights` and `insights/*`; detail pages show
the custom period pressed). Overview chart days are buttons: a click opens `DayPanel` (that day's numbers, the same day of the period
before, games played from `gameDays`).
Type and density (2 Dec 2026, Shoaib: the live admin "mismatches by a lot" with the prototype): the prototype's scale is now the
admin's, in every admin CSS file: body 14px/1.45 (`.tokens` sets both: the site's 24px line-height made every block loose), page
title 24px/600 with the menu group as an eyebrow above it, card headings 15px/600, no 700/800 weights anywhere, buttons, inputs and
selects 34 px tall with 7 px corners (cards 10 px), segmented switches (period, tabs, pills, seg) = a raised track with the picked
one as a white chip with a shadow, never a filled pill; table headers sentence case 12px/500 on the raised colour (write header
text in sentence case in the TSX, never ALL CAPS); KPI numbers in IBM Plex Mono 26px with sentence-case labels; nav items 32 px,
regular weight, the current one accent-soft with a 2 px accent edge; brand = the accent "G" tile + "GameLake Admin"; the
abandoned-games line is the warn colours. New admin CSS keeps to that scale. Authors › People (same day, canvas
https://claude.ai/artifact/F7nbsJWe7haFYpbz1XCq4E): Profile and Links side by side when there's room (`.duo`), links one per row,
"Knows about" tags inside one field with the × inside each tag (the global plain-button rule gave the × a 34 px min-height: set
`min-height: 0; padding: 0` on any small icon button), numbers as tiles, Remove in its own row; languages wrap in a grid on
Authors › Guides and Publish dates.
Players and safety (2 Dec 2026, boards P-Safety / P-Account): Moderation's four numbers are buttons that open their queue
(Open reports and Appeals say how old the oldest is; Held for review is now the Muted now tile's line), the queues are a tab line, and
"How chat is moderated" folds away (`<details>`). Accounts is a table (joined, last seen, level, games, age answer, Status: banned / held /
muted / flagged / age signs / empty guest / fine from `playerStatus` in functions/api, a few IN queries for the page's ≤ 50 ids), the
filter chips show counts (`admin/players/counts`, asked once a page load; `playersWhere` builds every filter), and the list pages 50 at
a time (Newer / Older); phones show who, last seen and status. Scores is a table with Board and a "Looks wrong" tag (the board's best when
it is at least twice the next player's best, half on a time board; one query per board on the page, ≤ 30; a hint, never acted on).
Player reports is a table (kind, game + page, language, text + who/email/device/assignee, status select with Start / Mark done / Assign to
me, the internal note edited in its cell, delete); search also matches the game's name. The account page already matched its board.
Site and search (2 Dec 2026, board P-Site): Search indexing puts the visits chart and "When the next step is due" side by side
(`.duo` in seo.module.css, stacked under 1100 px; each rule's detail under it), the held steps are table rows with a status tag
(Released / Next to come back / Held), Permanent changes and Reminders sit side by side, and a period with no Google visits says so
instead of an empty chart. Home spotlight, Authors and Publish dates already matched their own approved boards (unchanged).
Monetization (2 Dec 2026, board P-Money; the sidebar group was "Money and partners", Shoaib renamed it): Sponsors opens on All deals
(last 30 days' seen / people / clicks / running deals, and one row per game deal, bundle and sponsored puzzle with its own numbers from
`sponsors/overview` = `sponsorReport(db, "")`, a row opens its tab) and has a Sponsors tab (each sponsor with link, contact, deals,
running; a row opens the sponsor sheet, "+ New sponsor"). Ads is two cards (Switches + publisher ID + languages + pages without ads |
Ad units as two tables with unit ID and switch, "master switch off" in the header), Save under both. Developers puts Game submissions
and Embeds on two tabs. Team folds "Add to the team" behind a button once there are members. Supporter program already matched.
Trace fixes (1 Dec 2026, after comparing the live admin with the boards): panels are white (`--a-card`) with 10 px corners everywhere
(they were the grey raised colour, 16 px); the Overview's KPIs are one strip with dividers; Overview has "Needs you" (new errors,
moderation, unread mail, index step due: the sidebar's badge counts, passed in from AdminPortal) and a "Top games" table (rounds,
finished %, avg time, quit early, change) instead of the 5-line Most played; chart hover days read "Sat 28 Nov … +183% vs 6 on Sat 21 Nov".
Games: chip counts, a TREND line beside PLAYED (`gameDays` = rounds a day per game), pages of 25, FINISHED as a % (count on hover), the
side panel opens with Rounds / Finished / Avg time and "From opening to finishing". Numbers that read wrong were fixed: "Started playing"
= opens that led to a round (opened − left), never over 100%; "Friends who joined" (all join acts) is now "Seats taken at others' tables"
(the real friend count is in Invites: where friends get lost); Online tables counts a quick match or open challenge nobody else joined
but where the player played a round as "Played with fillers" (sat), and a table whose friend sat down always counts as opened.
Day to day group (1 Dec 2026): Inbox and Notifications already had everything the prototype shows (checked). Health gained an
Advice column (the first sentence of `assess`; the whole advice stays in the row's details), a 1 hour / 24 hours choice for
detailed logging, and Scheduled jobs as one row a job with ✓/✗: reminders (`push_last`), IndexNow, the index watcher (only
`indexing.checked` is sent), old deployments cleanup (`pages_clean`), AI agent marking (`agents_marked`).
`/admin` is served only to owners and staff. It is its own full-screen app (no SiteShell), built to Shoaib's approved design
canvas "GameLake admin redesign" (17 Nov 2026): sidebar groups Insights / Live / Community / Partners / Settings, the period switch in the
section header, a phone tab bar (Overview, Games, Health, More). Shoaib approves mockups as they are: build exactly what was approved,
and compare screenshots with the mockup before shipping. Health lives in `src/components/admin/Health.tsx`.
Cloudflare Access (17 Nov 2026, Zero Trust app "GameLake admin", policy "GameLake owner"): /admin and /api/admin on gamelake.com,
www, gamelake.pages.dev and *.gamelake.pages.dev ask for a one-time email code first (24 h session); only the policy's emails get one.
A new team member must be added to that policy as well as to Team, or they can't reach the admin. Owners = `ADMIN_USERNAMES` (Pages env var). Admins and moderators live in
the D1 `staff` table with permissions (`server/staff.ts`: overview, players, scores, developers, ads, sponsors, staff);
every admin API path maps to one permission (`permFor`) and is checked per request. New admin API routes must be added
to `permFor`; new portal sections go in `NAV`/`TAB_INFO`/`TAB_PERM` in `AdminPortal.tsx`.
Export (21 Nov 2026, Shoaib: "keep export data disabled for all"): `export` is a permission, not a section. Owners have it;
nobody else unless an owner ticks it in Team (no role preset includes it). Without it: no Export report (PDF/CSV, `useReport`),
no Download case file, no sponsor Download PDF / Copy share link (`useCanExport()` from
`admin/exportAccess.ts`, provided by AdminPortal), the API refuses `sponsors/report?link=1`, and
printing the admin is blank (`html[data-noexport]` print rule in globals.css). Any new download/print/share-out button in the
admin goes behind `useCanExport()` and its API behind the `export` check.
Admin button on Me (21 Nov 2026): `me` and sign-in return `user.staff` (role) to the person themself; Me shows a shield icon
beside the gear linking to `/admin/` (a plain `<a>`: a full page load, so Cloudflare Access can ask for its code).
Sponsors v2 (17 Nov 2026, Shoaib approved boards 9–12 of "GameLake admin redesign"; `server/sponsors.ts`, settings key `sponsors`
`v: 2`, public via `/api/config` filtered to deals running that day, gamelake.com only, never in embeds). A sponsor (name, link, label,
tag, end-card line, contact, logo) is kept once and picked per deal. Per game (`GameDeal`, dates from/to): End card (`SponsorEndBrand`
in GameShell; own-frame games next to `EmbedEndBrand`), Sponsor button, top-bar chip (`SponsorChip`), and a natural spot only where a
game has one: only Rooftop Scramble's billboards (`SPOTS` in `admin/Sponsors.tsx`, `SPOT_GAMES` in server/sponsors.ts,
`useSponsorSpotImage`). The small spots in Mini Golf, Air Hockey, Ping Pong, Pinball, Hangman and Draw Together were removed
17 Nov 2026 (Shoaib: only big, exclusive spots in games played a lot are worth selling, e.g. bigger Rooftop billboards, posters in
Hide and Seek); a new spot goes in both lists. Removed for good (Shoaib,
17 Nov: nobody pays for them): table colours, accent colours, forced sponsor card backs, board marks, bonus-item logos. Instead a
sponsored reward players earn and choose to wear: a card back (card games, Dominoes) or a Mini Golf ball, earned by N rounds
(`countSponsoredRound` from `afterGame`; `Profile.spn` progress, `spr` owned with its look, ids `sp-<game|bundle>-<sponsor>`), shown in
Rewards and with its own full-screen moment (`SponsoredUnlock.tsx`, gold, the sponsor's logo). Bundles (`BUNDLES`): daily (Daily hub,
every daily's end card, the reminder push, Daily Jigsaw), event (event card + a card-back prize earned on event days), valentine (page
hero, "14 days of love" box, couples end cards), xmas (Christmas/New Year pages, Christmas Quiz end card): `BundleBrand`. Jigsaw puzzles
(sponsor pictures, optional Daily Jigsaw dates). Every view/click/unlock/wear is a visit act (`visitSponsor`: kinds sv/sc/sr/sw,
`game` = `<sponsor>:<place>:<where>`, checked by `SPONSOR_SPOT` in insights.ts; a new place goes there and in `PLACE`). Report per
sponsor (Admin › Sponsors › Report: periods, Download PDF = print CSS, Copy share link = HMAC token, settings `report_key`, public page
`/sponsor-report/?t=` via `/api/sponsor-report`, rate-limited, outside Cloudflare Access on purpose). Pictures live in D1
`sponsor_art`, served from `/api/sponsor-art/<key>?v=`. Embeds (`/embed/<id>/` and their options) are for other sites: don't change
them without asking.
Advertise page (18 Nov 2026, Shoaib: "ready but hidden until it has real numbers; I don't want to fake anything"): `/advertise/`
(English only, `src/app/(en)/advertise/`, body `AdvertiseBody.tsx` + `advertise.module.css`), switched on in Admin › Sponsors › Advertise
page (settings key `advertise`, `server/advertise.ts`; API `admin/sponsors/advertise` GET/PUT with a preview of exactly what visitors see).
Off = `functions/advertise/_middleware.ts` serves the 404 page and `/api/advertise` 404s; on = the footer shows "Advertise"
(`AdvertiseLink`, reads `adv` from /api/config only once the footer is near the screen). Numbers are the last 30 days of real players
(`advertiseStats`), hidden entirely below `FLOOR` (1,000 players), big ones rounded DOWN (`floorTo2`); cached an hour. The contact form
only builds a mailto to hello@gamelake.com, so nothing typed is stored. Not in the sitemap.

Admin upgrades (23 Nov 2026, Shoaib approved the recommendations):
- Phones: every admin drawer (player, player activity, chat case file, export report, sponsor form) starts with `DrawerBack`
  (`admin/DrawerBack.tsx`): a sticky Back bar under the status bar, and the phone's Back gesture closes the drawer instead of
  leaving the admin (one shared history entry, `useDrawerBack`). New drawers use it too. On phones a tap on a game in Games opens
  its detail page (the side panel sat far below the list). `.adminMain` pads for the iPhone status bar.
- Account tools (perm `accounts`: owners, staff only when ticked; `AccountTools.tsx` in the player drawer): one-time password link
  (`pass_resets`, token SHA-256 only, 24 h, one use, a new one replaces the old; the player opens `/reset-password/#t=…`,
  `ResetPassword.tsx`, 12 locales, POST `reset/check` then `reset` (rate-limited), which signs out every other device and signs this one
  in), score edits (pencil in Recent games, `players/<id>/scores/<sid>` PATCH), give XP (up only: devices keep the highest XP; the week's
  base moves with it so weekly boards don't count it), badges (`ach[id]`) and rewards (`ach["gift:<kind>:<id>"]`, read by `owns` in
  rewards.ts). Profile PUT keeps the stored XP and `ach` (`keepGrown`) so a device holding an older copy can't wipe a grant. Every use
  goes to `admin_log` (shown in the drawer; deleted with the account). Nobody ever sees or types a player's password.
- Home spotlight: Admin › Home spotlight may pin ANY game (`anyGame`); the automatic pick stays solo-only. A pinned game that needs a
  friend (`SpotGame.duo`) shows "Play a friend" (`homeStrings.spot.friend`) and links `?play=invite`. The card is a skeleton
  (`gl-shimmer`) until /api/config answers (3.5 s at most, then the build-time pick), so the big game never shows one game and jumps
  to another.
- Developers › Game submissions is a review queue: status tabs with counts (New first), one line per game, 25 a page, search,
  a line opens in place (links, Reply mailto, private `note`, Start review / Accept / Decline; `reviewed_at`).
- Players and returns › "Do they come back?": players only, by first visit day (14 days) or first game (90 days, 5+), back within 1/3/7/30
  days (`returns` in server/insights.ts); a window that hasn't ended shows "running", never 0%. A browser that later signed in counts as
  that account (vid → uid map), so pre-sign-in visits no longer look like a different person who never came back.
- Embeds: `embed_sites.how` = ref | hidden (the page hid its Referer, `location.ancestorOrigins` named it) | copy (our files on another
  host: `src/lib/copySeen.ts` sends one image GET to `/api/copyseen?h=`, game `_copy`). The Embeds page (`EmbedSites` in AdminPortal.tsx)
  is built to Shoaib's approved mockup (https://claude.ai/artifact/Vxa6E5i9KKbpqyvFNYc27F): four numbers, tabs Sites / Hidden and copied /
  Games / Blocked, chips (Active, New this week, Partners, Past, Archived), search, 20 rows a page, a row opens its details beside the
  table (full screen with DrawerBack on phones): Allow (`reviewed_at`), Mark as partner (`partner`), Archive, Block. Site state lives in
  `embed_site_state` (archived_at, partner, reviewed_at; PUT `admin/embeds/sites` sets any of them).

## Admin › Accounts: one page per player, and age signs (27 Nov 2026)
Shoaib approved the canvas "Admin: account page" (https://claude.ai/artifact/BNp9cBYNMCnQQFqSS99gqt): opening a player is a full page
(`src/components/admin/Account.tsx` + `account.module.css`, rendered in place of the section, which stays mounted under it so its
search/filters survive; phone Back closes it via `useDrawerBack`), not the old side panel. Header (their own age answer, chat state,
flag; Flag / Warn / Mute / Ban: the last three open Moderation's `CaseFile`), the "Could be under 13" box, tabs Overview (6 tiles, a
week × hour grid in THEIR time from `visits.tz`, what they play, one timeline of everything, played with most), Games (by game +
`PlayerScores`), People (everyone played or chatted with, each with their own age answer and how they met), Chat (by table with
other people's lines; filters age / stopped / contact / reported / with under-13s; needs perm `moderation`), Reports and steps,
Account tools (`PlayerTools`: rename, ban/delete, the owners' tools). API `server/account.ts`: `admin/players/<id>/overview|people|chat`
and POST `review` {kind young|ask|clear|flag|unflag, note} (D1 `account_reviews`, also in admin_log).
- The birth year is never kept (only users.age 0/1/2, now 3 = "the team asked again": the server and `me` report it as 0 with `ageAsk`,
  the browser drops its `gl-age`, the age check shows again; the tables' chat gate asks unless age is 1).
- Signs are hints for a person, never automatic: their own words (`server/ageMention.ts`, 12 languages, ages 4–12 and school years;
  the tables Worker marks such shown lines `chat_log.flag = 'age'`; old lines are read again with it), a report with the new reason
  "Seems under 13" (`young`, 12 locales in chatStrings), and most regular partners having said under 13. New signs after a decision
  open the box again. Admin › Accounts filters "Flagged" and "Age signs" list them.
- visits.tz (minutes east of UTC) comes from visit.ts. Privacy page (12 languages) names the time zone and the age checks.
- Test: `seed.py` (pages dev 8790 with `--binding ADMIN_USERNAMES=qaowner`; chat tables must exist) and `shots.py`, saved in the
  project doc `claude/gamelake-account-page-tests.md` (the workspace's /home/claude/tests folder doesn't survive sessions).

## Supporter program: pay what you want on Patreon (23 Nov 2026, OFF until Shoaib switches it on)
Shoaib approved the canvas "GameLake Supporter (Patreon) mockups" (https://claude.ai/artifact/8GRMKZ5rAAqP5rvEGZFB5P): no tiers, the
supporter types any monthly amount ($1 minimum, no maximum), every supporter gets the same perks. Stripe and PayPal don't pay out to
Pakistan; Patreon does (bank transfer in PKR or Payoneer), which is why it's Patreon. Built and HIDDEN: "putting it all up on a fresh
site makes it look desperate"; he switches it on in Admin › Partners › Supporters when traffic is there.
- Settings `src/lib/supportSettings.ts` (no imports; D1 `settings` key `support`): main switch `on` + pieces page/footer/me/adLine/
  badges/wall. `/api/config` sends `sup` (null while off). Client: `useSupport()` (src/lib/useSupport.ts) = pieces + the person's own
  state (`AccountUser.support` from `me`); `localStorage gl-support-preview` + a staff account = every piece shown (Admin › Open preview).
  Nothing about the program may render without `pieces`: page, footer link (`SupportLink`), Me card, badge (`SupporterBadge`), the
  "Hide ads · pay what you want" line (GuideAd's `HideAdsLine`), Me › Settings › Supporter (`SupporterSettings`), and the privacy
  section (legal `onlyWhen: "support"` → `SupportOnly`).
- Page `/support/` + `/<lang>/support/` (`SupportView`/`SupportBody`, `support.module.css`, strings `supportStrings.ts`, 12 locales,
  noindex, not in the sitemap). While off `functions/support/_middleware.ts` (and `functions/[lang]/support`) serve the 404 page; the
  team sees `/admin/support-preview/` (under the admin's own check). The cause line under the title is still to be written (Shoaib:
  "we edit later"): `intro` in supportStrings.
- Server `server/support.ts`: tables `supporters` (one row per account: patreon_id, Patreon's patron_status, cents, since, wall) and
  `oauth_states` (hash only, single use, 15 min); `users.sup` + "~s" on the flair code in `users.hat` (`withSup`; profile saves keep it
  with `|| CASE WHEN sup = 1 …`; `parseFlair().sup`). Flow: owner connects the creator page once (Admin › Supporters › Connect, scopes
  `identity campaigns w:campaigns.webhook`: we keep the campaign id and a webhook's secret, never the creator's tokens; settings key
  `patreon`) → a player POSTs `support/start` {mode join|link, cents, back} → Patreon's become-patron page (`min_cents`) or sign-in, scope
  `identity` only → GET `/api/patreon/back` (`finishSignIn`: reads the membership of OUR campaign, `isActive` = active_patron and ≥ 100
  cents) → back to the page with `?patreon=ok|none|fail|cancel`. Webhook POST `/api/patreon/hook` (members:* and members:pledge:*),
  HMAC-MD5 signature checked with our own MD5 (Web Crypto has none; tested against node:crypto in /home/claude/tools/support/md5test.ts).
  `patreon/*` stays on the D1 primary (d1session `PRIMARY_ONLY`). Admin API `admin/support` (perm `support`, new in PERMS), `support/connect`
  and `support/disconnect` are owners only. Accounts only (guests get the sign-up sheet first); unlink / hide from the wall: PATCH `support/me`.
- Before switching it on: register GameLake's client on patreon.com/portal (redirect https://gamelake.com/api/patreon/back), add
  PATREON_CLIENT_ID and PATREON_CLIENT_SECRET as encrypted Pages env vars, connect the creator page in the admin, test with a real $1
  pledge. Perks that exist now: ad-free (guide ads skip supporters), the badge, the wall. Still to build before the page's promises are
  all true: early access to new games, supporter-only looks, the next-game vote. Never show any of it in the Android app (store payment
  rules): every piece carries `data-app-hide`.

## Game page layout A and its ad spots (29 Nov 2026)
Shoaib approved layout A of the canvas "GameLake game page: new layout" (https://claude.ai/artifact/6FKqMJj9483GHpzN1HkCL8);
GameView.tsx + `gamePage.module.css`, words `src/lib/gamePageStrings.ts` (12 locales). Build what the canvas shows, nothing more.
Computers: the game with a cover column beside it (`.side`: talk games' chat dock, ad spot p1 300×250 holding six covers, nine
covers), the title row (cover, breadcrumb, h1, players · online · daily · languages, then Download, the report flag
(`ReportProblemButton`) and the sponsor's button at the end), a row of ten covers, ad spot p2 728×90 holding the daily banner,
then quick answer (guide intro; no byline: Shoaib, 29 Nov 2026, bylines stay on guides only), key facts, how to play, tips, questions, guides beside a
300 px rail (ad spot p3 300×600 holding "More like this" covers, then the leaderboard). Under 1100 px the cover column moves under
the title; phones put Download and the flag as round icons beside the name and the sponsor's button on its own row. Names on the
covers beside the game and in the row show on hover on computers (as in the mockup) and always on touch screens.
Ad spots: Admin › Ads › "Ads on game pages" (`AdSettings.games`) + slots p1–p3 with their unit IDs (`GAME_SLOTS`, `GameAd` in
GuideAd.tsx); off, or without an ID, a spot shows its covers/banner. The privacy page says game pages may show ads around the game.

Wider and to the edges (29 Nov 2026, Shoaib approved the mockups): game pages use home's width (`.mainHome`, 1720 px), so the
game grows on big monitors; at 1800 px and up a slim left column (`.left`) holds ad spot p4 160×600 (four covers while off),
32 px between the game and each side (Google punishes ads where taps meant for the game land). Phones (≤640): the game runs to
the screen's edges (`.play` with `data-bleed`, negative side margins) and every frame squares its corners there
(`:global([data-bleed])` rules in shell.module.css, drawtogether, ruckus, rooftoprush/playtest); a swipe on the game scrolls the
page (`overscroll-behavior-y: auto` inside `.play` in page view), except where the game's own play is a drag or it catches touch
moves (Kite Fight, Rooftop, and still Color by Number, Spot the Difference, Hidden Objects, Water Sort, Go, French Tarot).
Test `/home/claude/tests/bleed/` (scan.py corners, dragall.py swipes, left.py the wide layout).

## Ads on guide pages and Google's consent banner (20 Nov 2026)
Shoaib: ads ONLY on guide pages (en /guides/ and every translated guide path); never on the home page, game pages, inside games, in
embeds or the app; no rewarded/full-screen (H5 Games) ads for now. Approved canvas "GameLake guide ads and consent banner"
(https://claude.ai/artifact/JtTvDDcDSVPvc8KAWzynvu); project doc gamelake-guide-ads (slot IDs). `public/ads.txt` holds the AdSense line.
Settings: `src/lib/adSettings.ts` (no imports, the API uses it too): D1 `settings` key `ads` (`v: 2`; older home/game slot settings read as
the defaults, switched off), `cleanAds` validates, `publicAds` → `/api/config` `ads` (null while off) + `cmp`. Admin › Partners › Ads
(`AdsPanel` in AdminPortal.tsx, perm `ads`): master switch (off until AdSense approves the site), Test mode (`data-adtest="on"`), Google's
consent banner, publisher ID, the four units with on/off + ID, languages off (`offLocales`), guides without ads (`exclude`, page paths via
`adPath`). Site: `src/components/GuideAd.tsx` loads adsbygoogle.js only when a unit is about to show; `ArticleView` places `g1` after the
2nd section (guides with 3+ sections), `g2` after the 5th (6+ sections), `g3` after the FAQ, and `GuideRail` (300×600) in the right
margin of `.body` (TOC to FAQ) at ≥1440 px only, so the article never moves. Every unit is labelled `advertisement` (guideStrings,
11 locales) and keeps a section between it and the Play buttons. Keep it that way: no ads above the first Play button, none next to the
play card, no sticky/anchor or full-screen ads on phones.
Consent: `/api/region` returns `gdpr` (EU/EEA, UK, Switzerland) besides `ask`. With Admin › Ads › Google's consent banner on, gdpr
visitors get Google's message (consent-only Funding Choices tag + `googlefcPresent` frame, `startGoogleCmp` in consent.ts) instead of
`ConsentBanner`; our analytics follow its TCF answer (purposes 1 and 8 → `setConsent("yes")`, else "no"), and footer "Cookie settings"
reopens Google's message (`googlefc.showRevocationMessage`). Türkiye and Brazil keep our banner. Leave the switch off until Shoaib has
published the European regulations message in AdSense › Privacy & messaging. Privacy page section "Ads on guide pages" (11 languages,
text in `/home/claude/tools/ads/privacy_text.py`). CSP report-only lists Google's ad and consent hosts. Test:
`/home/claude/tests/ads/play.py` (serve `out/` on 8790; uses host gamelake.test because local hosts never show the banner).
AdSense rejection fixes (4 Dec 2026; the account page only said "meet the program policies"): the privacy page's ads section now has
the disclosure AdSense's policies require (third-party vendors incl. Google use cookies to serve ads based on prior visits; Ads Settings
and aboutads.info / youronlinechoices.eu opt-outs), and About + the privacy summary say the same thing as the ads section: never inside a
game or on the home page, guide pages and game pages may show Google ads around the content. Keep the three in step. The footer's
Contact goes to About#contact (`LegalSection.id`; legal copy takes `[text](mailto:…)` links). Cloudflare's Email Obfuscation (Scrape
Shield) rewrote every hello@gamelake.com into a /cdn-cgi/ link that robots.txt blocks, so crawlers saw "[email protected]": keep it OFF
for gamelake.com. Scribble Scuffle (indexed in English) got its English page guide.

## Admin › Inbox: hello@gamelake.com (18 Nov 2026)
Built to Shoaib's approved canvas "GameLake admin Inbox mockup" (https://claude.ai/artifact/796VsXf4M6qvuW2kB1sv9j). Mail lives
only here (Shoaib: no Gmail copy). In: Cloudflare Email Routing rule hello@gamelake.com → Send to a Worker → `gamelake-tables`,
whose `email()` handler parses the MIME (`server/mailParse.ts`, postal-mime, only bundled into the tables Worker) and calls
`receiveMail` (`server/mail.ts`). Out: Admin API `admin/mail/*` (perm `mail`, `mailRoutes`) renders the email with
`src/lib/mailTemplate.ts` (the same code draws the admin's live previews) and posts it to the Lobby instance `mailer`
(`/mail` in the Lobby class), which sends with the tables Worker's `[[send_email]] EMAIL` binding (Cloudflare Email Service,
Workers Paid: 3,000 sends a month included). Message-ID is set by Cloudflare; replies thread by In-Reply-To/References, else by
sender + subject within 60 days. D1: `mail_threads` (one row per conversation, folder inbox/archive/spam/trash, `has_in`/`has_out`:
Inbox = has_in, Sent = has_out), `mail_messages`, `mail_files` + `mail_chunks` (attachments in 1 MB chunks), `mail_drafts`
(autosaved), `mail_blocked` (Spam button → that sender's next mail goes to Spam; DMARC fail also lands in Spam). The tables cron
(`cleanMail`) empties Trash/Spam after 30 days and drops conversations 2 years after their last message (privacy page section
"If you email us", 11 languages). Senders' HTML is shown only in a sandboxed iframe (no scripts, CSP: no requests; web pictures
after "Show pictures"; cid: pictures inlined as data: by the API); attachments download as octet-stream. UI `src/components/admin/Mail.tsx`
(`#inbox`, `#inbox/new`, `#inbox/new/<draft>`, `#inbox/t/<id>` on phones, `#inbox/template`): composer marks **bold**, _italic_,
[text](url), [button: text](url), "- " lists. Email template (settings key `mail_template`, `cleanTemplate`): header line,
signature (name, line, link, badge letters), footer links + note, the address for "Send test to myself". The email's logo is
https://gamelake.com/icon-192.png (mail apps don't show SVG).

## Analytics
Ahrefs Web Analytics (1 Dec 2026, Shoaib asked; Ahrefs project "Gamelake", key `AHREFS_KEY` in consent.ts): loaded by
`loadAnalytics` together with Google Analytics, so it follows the same consent (opt-in regions, GPC, staff/test browsers never).
Cookieless, but it sends page views and the IP to Ahrefs (Singapore): the privacy page's data-sharing paragraph names it (12 languages);
the report-only CSP allows analytics.ahrefs.com. Ahrefs' "Recheck installation" always says "Script isn't found" (it reads raw HTML
and the tag is added after consent): Data collection is what proves it works. Ahrefs site ownership is verified through
Google Search Console (1 Dec 2026), so no verification tag or file is on the site.
Since 17 Nov 2026 the admin's Overview, Games and Players and returns read first-party visits (Shoaib approved the
"GameLake admin redesign" canvas): `src/lib/visit.ts` (client, started by `PageTracker`; gamelake.com only) →
POST `/api/visit` → `server/insights.ts` (tables `visits`, `rounds`, `visit_acts`, `filtered`; 400-day cleanup).
A visit = a tab session (`gl-sid` in sessionStorage). Nothing is sent until a real input (tap, key, scroll, mouse);
staff/test browsers (`isIgnored`) send only a staff flag; data-centre networks are flagged by `cf.asOrganization`
(`DC_ORG`; never Cloudflare, Akamai, Fastly or Google LLC: iCloud Private Relay and similar carry real people through those); bot user agents are counted in `filtered`. Only `human = 1 AND dc = 0 AND staff = 0` visits count.
AI agents (29 Nov 2026: an AI assistant's agent mode reopened Escape Room 20 times in 20 minutes and each counted as a quit) get
`dc = 2`: at once when the request says what it is (`isAgent`: a Web Bot Auth `Signature-Agent` header or Cloudflare's
`cf.verifiedBotCategory`), and by the tables cron's `markAgents` (every 15 min over the last 2 h; the first run went back 45 days,
settings `agents_marked`) when one browser opens the same page 6+ times within 30 min, each under 10 s, none finishing or staying
longer. People who tap a link in an AI chat use their own browser and count as usual. Admin › Overview's filtered line counts them. A
person is the account (`uid`), else the random browser id in the first-party cookie `gl_v` (set by the server on
`/api/visit`, path /api/ only, HttpOnly, 13 months rolling; only when the page sends `c: 1` = no opt-in needed or "yes",
never with GPC; `c: 0` deletes it; Shoaib chose a cookie over page storage on 17 Nov because Safari cuts page-written
storage to 7 days), else the visit. Rounds: opened (page open), started (first tap in `[data-player]`),
finish (`afterGame` → `visitFinish`), quit (left mid-round), again (a round after a finished one), active seconds
(tab visible + input in the last 60 s). Acts: share (navigator.share or copying a gamelake.com link), invite / quick /
rematch / join (`useTable`). Round numbers (`seq`, key (sid, seq)) start from a random base per page load (30 Nov 2026: they
restarted at 1 on every load, so a reload in the same tab overwrote the visit's first rounds: old times, later durations, rounds lost;
rows before that fix stay merged). Admin API `insights?range=`, `people?q=`, `person?who=u:|v:|s:` (perm `overview`), UI in
`src/components/admin/Insights.tsx`. The privacy page describes all of this in 11 locales: change it with the code.
"Who leaves fast" (21 Nov 2026) on Players and returns: per page language and per country (top 12, per visit): visits, share under
1 min, share that played, quit rate of started rounds (`byLang`/`byCountry` from `leaving()` in insights()); a translation problem
shows as one language far worse than the rest.
Pages (29 Nov 2026, Shoaib approved the mockup "Admin: Pages", https://claude.ai/artifact/KfUUkndqQTDJAksWpRGxi3; build it as drawn):
Admin › Insights › Pages (`src/components/admin/Pages.tsx` + `pages.module.css`, perm `overview`) = every page people opened, with
views, people, arrived here (the visit's first page), avg active time, left at once (no later page, no game started, under 10 s) and
then played (a round started at or after the page in the same visit); the side panel (phones: a bottom sheet) has views a day, where
readers came from (a page reached from another GameLake page = Inside GameLake), what they did next and the same guide/game in other
languages. Data: `visitView(page, game, item)` (PageTracker's `item` = a guide's English slug) keeps one entry per page seen with its
own active seconds and sends changed ones as `pg`; D1 `page_views` (sid, n = place in the visit kept in sessionStorage `gl-pvn`,
kind g/p/c/h/u/o, ref, path, locale, active_s), kept 100 days; API `insights/pages`, `insights/page?path=&game=`. Titles: games and
categories from games.ts, guides from /admin/guides.json (rows now carry the game id `i`), hubs from `PAGE_NAMES` in Pages.tsx (a new
PageTracker page name goes there). Test: `/home/claude/tests/pages/seed.py <local D1 sqlite>` + `shots.py` (pages dev 8790 with
`--d1 DB=<id> --binding ADMIN_USERNAMES=qaowner`).
Detail pages (17 Nov 2026, boards 13–16 of the admin canvas): `src/components/admin/Detail.tsx` = one game (`#games/<id>`, from the Games
side panel's "All details"), every country (`#people/countries`) and one country (`#people/countries/<CC>`); API `insights/game`,
`insights/countries`, `insights/country` (perm `overview`, the hidden country refused), `people?country=` filters the Players list (chip).
Sub-routes are pushed to history (`go(tab, sub)`, `cleanSub` in AdminPortal.tsx) so Back returns to the list.
Export report (Shoaib, 17 Nov: to pitch sponsors, pick what goes in): `useReport` in `admin/Report.tsx` on Overview (button in the section
header slot), the game, countries and country pages: title, "prepared for", a note, section checkboxes (internal ones like errors, quit
points and usernames start unticked), Download PDF = the browser's print of the page on white (`.skip` / `.noReport` / print rules in
insights.module.css) and Download CSV of the ticked sections. A new section = an entry in the page's `sections`, `rep.sec(id)` on it and
its rows in `csv`.
Sources (17 Nov 2026, Shoaib: "detail out the referrals with precise sources"): `visit.ts` `source()` stores `direct` (no referrer:
typed, bookmarks and apps that hide links, labelled "Direct / apps (no link info)"), `app`, `shared`, `utm:<source>|<medium>|<campaign>`
(ChatGPT tags its links utm_source=chatgpt.com: that is ChatGPT, not a campaign of ours), `ref:<host>` or `ref:android:<package>` (Chrome on
Android names the app that opened the link), and the landing path (`visits.landing`, session key `gl-lp`, `/t/<code>` kept as `/t/`).
`admin/sources.ts` turns them into a channel (Search, AI assistants, Social, Chat and email apps …) and a precise name (`classify`,
`KNOWN` list: add sites/apps there; the catch-all Google search line stays last) and paths into game names (`pageName`). Overview's
"How people found us" shows channels with an "All sources" link to `#overview/sources` (`SourcesPage` in Detail.tsx, API
`insights/sources`): one row per precise source, change vs the period before, played %, came back %, time, landing pages and the exact
hosts/tags when opened. The privacy page names the source detail and the landing page in all 11 languages.
The older counters still run: `server/analytics.ts` (`/api/event` daily totals by page/kind/locale/device/country in
`traffic`, salted daily/monthly visitor ids in `visitor_days`/`visitor_months`, `server/visitors.ts`), used by
`/api/popular` (the admin's "Older counts" page was removed 17 Nov 2026). No cookies, no stored IPs anywhere.

## Invite tracking and who played with who (25 Nov 2026)
Shoaib approved the canvas "GameLake admin: better player logs and invite tracking" (https://claude.ai/artifact/QSH3WRd7AvmTy5ySE6rm8D):
the old player log listed games, then "shared (X)" lines with no time or table, so a failed join looked like a friend who never came.
- Acts carry the table's code (`visit_acts.code`, `info`; `t` = when on the page): `share` (i: sheet | copy, code when the link is a
  /t/<code> or ?table= one), `invite` (made a table for friends), `open` (opened a table's link or typed its code; i: link | code),
  `join` (SAT DOWN: recorded on the first table state, not on the attempt, since 25 Nov), `jfail` (i: unavailable | socket = OUR side,
  full | started | closed | gone | self = theirs), `friend` (someone sat down at your invite; i: seconds after making it), `gaveup`
  (left your invite with nobody come; i: seconds waited), `quick`, `rematch`. All sent from `useTable` (`trail` ref) and visit.ts.
- Admin: the player drawer is a timeline (`PlayerLog` in src/components/admin/Invites.tsx): every table a card with its steps,
  other people's acts at the same code (`others` from `person()` / `atTables`) and one outcome; "Played with" chips open that
  person's log in the same drawer. Players › Groups (`groups()`: people linked by shared codes, union-find; invites nobody came
  to listed apart). Players and returns › "Invites: where friends get lost" (`invitesByGame()`: invites → opened → sat → played,
  why friends didn't get in, `OUR_FAIL`), with the last two-browser test per game from `src/data/inviteTests.json`.
  D1 takes at most 100 bound values a query: chunk any `IN (…)` list (the "played" lookup binds 4 a row, so 25 rows a query;
  at 60 it failed the whole card once 25+ friends had sat down), and `person()` reads the latest 100 visits.
  `visit_acts_code` is a PARTIAL index (`WHERE code <> ''`): every query looking codes up must say `AND a.code <> ''` too, or
  SQLite scans the whole table (27 Nov 2026: the invites card timed out on every load and said "Could not load the invites").
  The real cause of that card's failures (found 27 Nov 2026 on a seeded local D1): D1 refuses compound SELECTs past a few terms
  ("too many terms in compound SELECT"), and the "played" lookup was a UNION ALL of one SELECT per seat. Never build a query
  from UNION ALL per row: look rows up with `IN (…)` (≤ 90 values) and match in code. The card's steps report their own failure
  (`problems`, shown on the card) and admin API errors now carry D1's words to the team (`detail` on ApiError).
- Every online game must enter its online step from Together's `?play=invite|match` links (Online.tsx takes them). Own-frame games
  that pick their screen themselves check `peekPlayLink()` too: Mini Golf, Drift Racing and Ragdoll Ruckus ignored the link until
  25 Nov 2026 (the host landed on the course map / garage / title and never got a table).
- Test: `/home/claude/tests/invite/run.py <base> games.json <out.json> [ids]` (games.json from `list.ts`: every TABLE_GAMES id with
  its English page and default options): host opens `?play=invite`, friend opens `/t/<code>`, pass = friend seated and host sees two
  people. Set `D1_FILE` to the local D1 sqlite so it clears the per-account new-table limit between games. Write the results into
  src/data/inviteTests.json (`{at, games: {id: {ok, note}}}`) with `/home/claude/tests/invite/towrite.py`. Admin views:
  `/home/claude/tests/admin/seed.py` + `shots.py` (owner `qaowner` via ADMIN_USERNAMES on pages dev, `gl_admin` cookie).

## Table chat and moderation (18 Nov 2026)
Typed chat only at private tables (`s.invite`), only for accounts (`x-acct` from functions/rt) with 3 finished online games
(`scores` mode online, `CHAT_MIN_GAMES`); quick-match tables keep the emotes only. Chat is 13+. Shoaib moderates alone, so the
automatic side is strict:
- Filter `server/chatFilter.ts` (`checkChat(text, lang)`: words, insults, the content rules, links/domains/"dot", emails, @handles,
  contact apps, 7+ digit numbers, asking for personal details, leet/spacing/repeats folded) over `server/chatWords.ts`, GENERATED by
  `/home/claude/tools/chat/genwords.py` from the LDNOOBW lists (CC BY 4.0, credited in its header): English words and words of 5+
  letters count everywhere, short ones only in their language. The table checks the writer's page language (`l` on the socket URL →
  `x-loc`) and the table's. Stopped lines are never shown, only logged (`shown` 0).
- Auto-mutes (`chat()` in tables/src/index.ts): 2 stopped lines in 10 min = 1 h, a 3rd in a day = 24 h; 2 different accounts reporting
  someone within a week = held until a moderator looks (`held`, reason `auto:reports`). Only accounts can report. 3 confirmed staff
  steps (warn/mute/ban) in a year = automatic 7-day ban (server/moderation.ts). A ban is `until` 100 years (`FOREVER_S`).
- Rate: 1.2 s between lines, 6 per 20 s, no repeats, 200 characters (`CHAT_MAX`).
- Storage (`server/chat.ts`, `ensureChat`): `chat_log` 30 days, `chat_reports` (with a JSON copy of the table's last 30 lines and
  seats) and `chat_actions` (every step + the player's one appeal) 1 year, `chat_mutes` the current mute per account; the tables
  cron runs `cleanChat`. The privacy page and terms have a chat section in all 11 languages (written by `/home/claude/tools/chat/legal.py`).
- Protocol: `{t:"chat",text}`, `{t:"report",seat,reason}` → `{t:"chat",m}`, `{t:"chatlog",items}` on sitting down, `{t:"chatnote",n}`
  to the sender only; the seat's gate is `view.chat` (`ChatGate`, stored on the Player). The table keeps the last 30 lines in its state.
- Layout (Shoaib, 18 Nov 2026: "quick chat doesn't need to be a row"): under the seats ONE row, `.actions` in OnlineBar: a smiley
  button (`EmotePicker`) that opens the quick emotes as a small grid over the game (every online table), the Chat button with an
  unread badge (private tables), Leave. Chat opens as a panel over the game's right corner on a computer and a bottom sheet on a
  phone (≤640 px, swipe down / scrim / Escape close), so the page never grows; talk games (`docks`: friendsOnly + Hopsketch, Two
  Truths; not Escape Room) on screens ≥1100 px dock it open in GameView's side column above Trending (`#gl-chat-dock`, sticky; full screen falls back
  to the panel). While shut, a new line pops up over the button for 3.5 s (`toast`).
- UI `TableChat.tsx` (lazy, inside `OnlineBar`, strings `chatStrings.ts`): lines as bubbles, tap a name to hide their lines (your screen only) or
  report; guests get Sign up (SignUpSheet; same account → `table.rejoin()` with `fresh=1` so the 30 s session cache is skipped; a
  login to another account waits for the next table), new accounts see n/3, muted players see until/why and can appeal once
  (POST `/api/chat/appeal`). Games without OnlineBar (Rooftop Scramble) have no typed chat.
- Admin › Moderation (perm `moderation`, `src/components/admin/Moderation.tsx`, API `admin/moderation*`): Reports, Stopped lines, Appeals,
  Muted now, Search chat (30 days), and a player's case file (reports with their chat copy, steps, lines; Warn / Mute 1 h / 24 h /
  7 days / Ban 30 days / Ban, Lift, Dismiss reports; reason required and shown to the player) that prints as a PDF for legal requests.
  Built in the existing admin style (no mockup yet).
- Every other typed text others see goes through the same filter (18 Nov 2026): Hopsketch wrong guesses (`input(..., shown)`: a
  stopped guess is shown only to the guesser), Two Truths statements (the plugin refuses the tale and `view.stop` = which statement
  to rewrite, `rewrite` string), Escape Room (above). A new game where people type to each other must do the same.
- Ban evasion (21 Nov 2026): functions/rt hashes the player's network (IPv4, or IPv6 /64 via `v6Prefix`) with HMAC-SHA-256 and the
  Pages secret `IP_KEY` (`networkHash`; no key = check off) and passes it as `x-ih`, accounts only; the raw IP goes nowhere. The table keeps
  it on the Player (`ih`) and writes `chat_ips` (uid, hash, last seen; 30 days) with every logged line. A ban (`addAction` kind ban, staff
  or the automatic 7-day one) copies that account's hashes into `chat_ban_ips` for the ban's length, at most `NET_DAYS` 30; lift drops them.
  `gate()` holds (`held`, reason `auto:network`, "New account on a banned player's network") an account CREATED after that ban that
  joins from such a network, unless a moderator already lifted/dismissed it since (`bannedNetwork`). Test: `/home/claude/tools/chat/nettest.mts`.
- Keeping lines (21 Nov 2026, Shoaib: "chat history gets deleted"): `cleanChat` keeps chat_log 30 days, but a year for anyone with a
  report or a warn/mute/ban/held step in the last year (their case evidence). Admin › Search chat with no terms shows the last 7 days
  (was 24 h, which looked like deletion), Stopped lines 30 days (was 7). A shown line's log write is retried once and logged if it fails.
  Privacy page and terms (12 languages, `/home/claude/tools/chat/netlegal.mjs`) say all of this.

## Old Pages deployments (23 Nov 2026)
Shoaib: ~1,400 deployments, each still live at its own <hash>.gamelake.pages.dev address with its old code (production ones on the live
database), and a project with 100+ can't be deleted from the dashboard. The tables Worker's cron runs `cleanPages` (server/pagesClean.ts):
keeps the newest 20, the live one and anything a branch alias points at, deletes the rest oldest first, 80 a run (a 1,400 backlog takes
~4–5 h), then looks again every 6 h. Needs the Worker secret `PAGES_TOKEN` (API token, Account › Cloudflare Pages › Edit, this account
only; `CF_ACCOUNT_ID` optional); without it nothing happens. Last run in D1 `settings` key `pages_clean`. Sim: `/home/claude/tools/pagesclean/sim.ts`.
Rollbacks can only go back to those 20 (RUNBOOK.md says so).

## Site notifications (25 Nov 2026)
Shoaib approved Banner B and Me B of the canvas "GameLake notifications" (https://claude.ai/artifact/QD61HqWhFW6iDjeLyGjx4r) and asked
for Everyone / Registered players / Visitors. Admin › Community › Notifications (`admin/Notices.tsx`, perm `notices`, API
`admin/notices*` in `server/notices.ts`, D1 `notices`): kind (news / new game / event / maintenance), words per language (English
needed; others optional, the rest show English or nothing), a button to a game (its page in each language) or a site path, where (bell
on Me and/or the corner card), who, from–to; Sent lists shown / closed / taps (visit acts nv/nc/nt, game "n<id>", real visits only),
Edit, End now, Delete. Running ones go out in /api/config `notices` (`src/lib/noticeTypes.ts` checks them on both sides).
Site: `NoticeWatch` (SiteShell, idle) puts `html[data-notice]` (orange dot on Me in the header and tab bar, `.meDot`) while one is new
in the bell, and loads `NoticeFloat` (corner card bottom left, above the tab bar on phones) for the newest banner one: never on a game
page, in full screen or on Me. Me's bell (`NoticeBell`, beside the gear) opens the list in a `Sheet`. State in `src/lib/noticeState.ts`:
`gl-notice-closed` / `-seen` / `-shown`; closed ids also ride in the profile (`Profile.nc`), so they stay closed on every device.
Words in `src/lib/noticeStrings.ts` (12 locales). Privacy page says all this in 12 languages.

## IndexNow (17 Nov 2026)
No GitHub Actions any more (Shoaib's account ran out of its 3,000 monthly Actions minutes: the old `indexnow.yml` polled for every
deploy, ~7 min a push). The tables Worker's cron (every 15 min) calls `indexNow` (`server/indexnow.ts`): a HEAD on the live sitemap,
nothing more when its ETag is unchanged, else submits the URLs not yet in D1 `indexnow_seen` (the first run only records them).
Last run in D1 `settings` key `indexnow_last`. Don't add GitHub workflows without asking Shoaib.
Cloudflare's addresses are refused (27 Nov 2026): every slice from the Worker got 429 from api.indexnow.org AND bing.com, while
the same request from a home connection got 200 at once; the count was never the problem. The cron still tries (50 a run, with a
user-agent), and Admin › Health › Scheduled jobs has "Send 50 now from this browser": the admin's browser asks
`admin/health/indexnow` for the next 50 pages (`browserSlice`, from the site's own sitemap), sends each as IndexNow's
single-page GET to www.bing.com (no-cors, 400 ms apart; the answer can't be read) and POSTs what went out back
(`browserSent`: remembered in `indexnow_seen`, counted in `total`, via "your browser"). While the Worker is refused it also
runs by itself when Health opens, once every 6 h per browser (`gl-indexnow-auto`). www.bing.com is in the CSP's connect-src.
Slices and refusals (25 Nov 2026, Shoaib: the card only ever said "slow down"): 100 pages a run (500 kept getting 429), api.indexnow.org first and
Bing's own endpoint if it refuses; refusals back off 1 h, 2 h, 4 h, 8 h, then 12 h (`waitFor`), an accepted slice resets it. `indexnow_last`
keeps a running record (`total` accepted since 25 Nov, `ok` = last accepted slice, `no` = refusals in a row, `why` = the engines' answers),
shown on Health's Scheduled jobs card. Sim: `/home/claude/tools/indexnow/sim.mts`.

## Health (17 Nov 2026)
`src/lib/errorLog.ts` (started by `ErrorLogger` in SiteShell, gamelake.com only) reports uncaught errors, failed
promises and failed file loads to POST `/api/err` (≤8 per load, 20 with detailed logging) → `server/health.ts`
`site_errors`, grouped by level + game + message shape + file (kept 30 days, a fixed error that recurs reopens).
D1 `settings` `games_off` (game ids → `GameOff` shows "Back soon" + three games, 11 locales; embeds untouched) and
`debug_log` ({game|"*", until}: pages keep their last 30 steps and report warnings); both go out in `/api/config`.
Game badges (25 Nov 2026, Shoaib): Admin › Health › Games (one list: the Live switch and the Badge per game, filters All / Off /
With a badge; Scheduled jobs beside it) gives any game a Playtest / Maintenance / Updating pill beside its
name on cards and its page, or removes the Playtest that games.ts gives (D1 `settings` `game_tags`, `src/lib/gameTags.ts`, labels in
12 languages; out in /api/config `tags`; `GameTagBadge` swaps to it once the config is in). The game stays playable.
Registering sets the visible name to the username (`register` in functions/api; it used to keep the random guest name).
Admin › Health (perm `health`): each error gets a severity and a Check / Ignore advice from `assess()` in Health.tsx (rules of thumb:
browser extensions, dropped connections, analytics blocked by ad blockers, ResizeObserver notices = ignore; content-policy reports = low,
check, except Google Fonts ones (`GOOGLE_FONTS`: we never load them, so an extension did) = ignore; React's removeChild/insertBefore
NotFoundError (`DOM_MOVED`: page translation or an extension rewrote the text) = ignore once, check at 5+ or several devices; errors on several devices or 20+ times = high). Statuses open / ignored / fixed: a fixed error that comes back reopens, an
ignored one stays ignored. The content policy is report-only (`Content-Security-Policy-Report-Only` in `public/_headers`); its reports
arrive here as "CSP would block …": add what's ours to the policy, change code that loads anything else. Fonts and files are
self-hosted (release-check fails on Google Fonts and CDNs; Escape Room's Cormorant Garamond is `public/fonts/escaperoom.css`).
Not ours, never sent (18 Nov 2026): errors whose stack names only other files (`foreign()` in errorLog.ts, e.g. the Facebook/Instagram
in-app browser's `iabjs://navigation_performance_logger_android` "Java object is gone"). 3D games: `releaseGL` (`src/games/shared/gl.ts`)
frees a renderer's WebGL context once its canvas has left the page (switching games without a reload used to pile contexts up until
"Error creating WebGL context"); a failed renderer shows `<No3d>` (`src/games/shared/No3d.tsx`, 11 locales, Reload) instead of crashing.
New three.js games use both.
`RUNBOOK.md` = rollback / restore guide for Shoaib (also the project doc
gamelake-rollback-runbook).

## Rewards (15 Nov 2026, replacing Hops' hats)
`src/lib/rewards.ts` is the catalogue (card backs, Mini Golf balls, avatar frames, titles = badge names) with unlock rules (level or a
badge); what a player owns is worked out from level + `ach`, only what they wear is saved (`Profile.eq`). It stays free of browser code:
`functions/api` imports it and stores what others see as "frame~title" in the users table's old `hat` column (checked against the
rules). Last week's top 3 get the gold crown frame on `ranks` (`crown`). Names in `src/lib/rewardsStrings.ts` (11 locales). Me has a
Rewards shelf + sheet (`Rewards.tsx`), avatars with frames are `FramedAvatar` (`Flair.tsx`, styles `rewards.module.css`), the end card
shows a new unlock (`games/shared/RewardUnlock.tsx`). Card backs are `public/cards/backs/<id>.svg`, applied before paint as
`--gl-card-back` (not on embeds); card CSS reads `var(--gl-card-back, url("/cards/back.svg"))`. Mini Golf: `scene.skinBalls(seat, look)`.
Online: seat plates show frame/title; emotes 7–10 need a level (`EMOTE_LEVELS`, checked on the table). Hats are no longer earned:
Hops wears the party hat on a win and a seasonal one (`seasonHat.ts`, Santa hat in December). The "hats-5" badge id is now Collector
(10 rewards). Add rewards by adding catalogue entries (+ names in 11 locales, + art for backs/balls).
Round 2 (16 Nov 2026): every reward has a tier (`tier` c/r/e/l: common, rare, epic, legendary). Animated avatars (`kind: "avatar"`,
original characters in `src/lib/avatarArt.ts`, motion = the `.favArt :global(.gla-*)` rules in rewards.module.css) replace the letter;
the flair code is "frame~title~avatar". Frames by tier: plain ring, breathing glow (sky), fire (ember), orbiting sparkles (violet),
spinning rainbow + twinkles (aurora), gold sweep + bobbing crown (last week's top 3); names/titles follow (`nameClass`, `titleClass`).
`/me/#rewards` opens the sheet (end card). The sheet (`Rewards.tsx` + `rewardsSheet.module.css`, rebuilt 23 Nov 2026 to the
approved mockups; the old wall of eleven chips is gone): a live preview card, tabs Your look (Avatars / Frames / Titles chips with
counts; tap = pick + preview, the footer's "Wear …" button wears it) / Game skins (one row per game that has looks, opened to its
swatches; a tap wears an owned skin at once; sponsored backs and balls listed in their rows) / Badges (AchievementsGrid), plus the
event's tab while one runs. Rarity colours: common grey, rare teal, epic purple, legendary gold. Locked items show what unlocks them
and a progress bar (level or event days). `Sheet` got `aside` (the "n of m collected" note) and `footer` (the Wear button). Epic/legendary unlocks open a full-screen moment over the end card (portal, Escape
closes). Animations play whatever the phone's Reduce Motion setting says (Shoaib, 3 Dec 2026: "play everything"): no
prefers-reduced-motion rules anywhere in the site; never add one back.

## Limited-time events (16 Nov 2026)
`src/lib/events.ts` (`EVENTS`: id, from/to day keys, milestones, card colours) + `src/lib/eventStrings.ts` (11 locales). During an event
every day with one of the 8 hub dailies (`DAILY_IDS`) counts: `markDaily` adds it to `Profile.ev[id]` (merged across devices like the
rest of the progress). Prizes are catalogue entries with `unlock: { event, days }` and `limited: <event id>`; once earned they stay.
First event: Holiday Event 2026 (1–31 Dec): 3 days Candy Cane frame (`cane`), 7 Holiday Hero title (`holiday-hero`), 12 Flurry avatar,
20 Ginger avatar (Shoaib approved 16 Nov). UI: `EventCard.tsx` on Me and the Daily hub (only while the event runs), a ❄ tab in the
Rewards sheet (while it runs, or later if you own its prizes), the limited full-screen unlock (end card via `recentEventUnlocks`, or on Me
for prizes not yet celebrated in this browser, `gl-ev-seen`). A new event = an `EVENTS` entry, its prizes (+ names, + avatar art) and
its strings. The server checks event prizes with the same day counts.

## New Year (16 Nov 2026)
Hub `/new-years-eve-games/` (`newyear.ts`, `NewYearView.tsx`): a small countdown whose button opens the New Year's Eve Quiz, then party games
(`NEW_YEAR_IDS`) and two guides (party games, trivia; the traditions guide was removed 16 Nov: games site, not content site). The quiz is the Christmas Quiz's `newyear` pack (items 130–169 in `q/<locale>.ts`, variant page
`xmasquiz-newyear`, its lines in `nyStrings.ts`): never in the Christmas mix or Daily (`PACKS` stays Christmas, `ITEM_COUNT` stays 130).
Fireworks Countdown was removed (Shoaib: it felt like slop; the countdown frames real games, no gimmick game for it): its pages 301 to the hub.

## Category pages (16 Nov 2026)
Every category page (/board-games/ …) opens with `CategoryHero` (like the parkour page: the category's own sky and one motif at the bottom
left, never behind the card; badge, title, intro; this week's most played game with Play and the next four). Genre sections list their
most played game first with a "Most played" badge. The ranking is game starts over the last 7 days: `/api/popular` (ids only, cached 1 h),
fetched before every build by `scripts/popular.mjs` into `src/data/popular.json` (`src/lib/popular.ts`); with no data pages keep their order.
The badge above every category and hub title is counted, not written (`src/lib/countLine.ts`, Shoaib picked it 16 Nov): "18 GAMES · 14 ONLINE ·
4 DAILY" (hubs leave out daily; the friends page says "60 GAMES · 2–8 PLAYERS"). No "No download" badges: games can be downloaded for offline play.

## Share pictures (og:image, 21 Nov 2026)
Shoaib: shared links showed old pictures and the same logo on many pages. Every page now has a 1200 × 630 JPEG card in
`public/og/`, drawn by `python3 scripts/og/make.py` (Playwright + Pillow; lists from `scripts/og/sets.ts`): one per cover (game,
variant and guide pages: the cover on its own blurred colours + the wordmark, no words, so one card serves all 12 languages) and one
per many-games page (`ShareSet`: home, each category `cat-<id>`, daily, christmas, newyear, valentine, couples, friends, two, parkour:
a fan of five covers). File names carry a hash of what they were drawn from, so a redrawn cover gets a NEW address (Facebook,
WhatsApp, X and LinkedIn cache share pictures by address). `src/data/og.json` maps covers/sets to files; `src/lib/shareImage.ts` reads
it and `sharePic` in seo.ts swaps any cover for its card (`share:` on pageMetadata/partialMetadata picks a set; anything else gets
home). After changing or adding a cover, run make.py again: release-check WARNs when a cover's hash differs from og.json.
The old `og-default.png` (teal logo) is gone.

## Look: navy (15 Nov 2026)
Site surfaces are navy (`--surface #0d1420`, `--surface-raised #152031`; Shoaib picked it from the rewards mockup). Embeds keep the
old teal tokens (`html[data-embed]` block in globals.css) until Shoaib says otherwise.

## Rooftop Scramble (Nov 2026)
`src/games/rooftoprush/`: `engine.ts` is deterministic and shared with the online table (tables Worker), so course changes ship to
both at once. No forks any more (16 Nov 2026, Shoaib: "stay geometric"): every other section has a speed strip instead, a boost
pad of 8–12 loose tiles in one random lane (`stripLane`/`stripA`/`stripB`, `tiles`); a broken tile drops you into the building and
you climb out beside the strip. Maps: `day` (City Rooftops) and `harbour` (Harbour Docks, 16 Nov 2026, Shoaib approved the mockup).
Public since 17 Nov 2026 (the `?playtest=harbour` gate and the table option's `hidden` were removed). Harbour obstacles use scanned materials (`hb(kind)`: yellow/dark/galv/red/cable plate, wood), and the spreader bar hangs from a gantry standing on the quay (legs, girders, trolley, cab; one frame per obstacle spot, `gantries`). Turns: no early camera lean or glance and no "turning" card after an early swipe (the prompt shows only until a turn is set). The harbour has its own course (`Course(seed, map)`, `RaceOpts.map`; online the table's `map` option goes into `liveInit` and the
snapshot): you run on container stacks 1–3 high (`STACK_H` 2.6, roofs at 0 / −2.6 / −5.2, the quay at `FLOOR` −7.8), ramps up across
all lanes (gap with `ramp`), ziplines and drops down, and a crane's container hung across all three lanes instead of the wrecking
ball (`high` with `crane`: slide under). World: `stack()` draws container columns (one per lane, `tiledBox` UVs in metres, `BOX_PAINT`),
steel rails instead of parapets. Shoaib, 16 Nov: nothing from the rooftop map on the containers (no laundry, chimneys, steam vents,
glass, hatches, turbines, billboards, roof tiles): harbour obstacles are crates/drums/wide loads (block), lashing-rod bundles (low,
also for vents and hatches), spreader bars (high), cargo nets (net), crane containers (swing and billboard), crane pallets (turbine).
Look: Poly Haven CC0 scans (container_side, metal_plate → `public/rooftop/hb_*.webp`, `harbourTex`, loaded by `loadHarbourKit`), every
container its own box and paint with frames and castings, sky reflections (`skyEnvironment` in steel.ts), the yard = container blocks,
gantry cranes and procedural container ships (`ship()`); no Kenney models (they looked like toys). Not another neon city.
Harbour track redo (17 Nov 2026, preview branch `harbour-track`, Shoaib: "same quality as City Rooftops, track first, cranes/ships/yard after"): the harbour now uses the city's daylight and drawn sky; containers use Poly Haven CC0 scans with a paint mask in the alpha (`hb_rpaint` corrugated sides, the same turned across for roofs, roof paint weathered 72% to grey; `paintMat` recolours only the paint, rust stays), UVs shifted per box (`tiledBox` `shift`), top rails and castings, rails with toe boards and contact shade; ramps (`rampUp`) are steel bridges (tread deck, yellow channel stringers, hazard nosings, trestles, sloping rails) and go DOWN too (engine: ramp with rise −STACK_H; runners stay on a down ramp). Elevation (Shoaib: "it shows us on top of one container"): the roof ranges ±2 containers from the start, the quay `FLOOR` is −6 containers, ramps (40% of harbour features) climb or drop 1 or 2 containers (14 m ramp for 2), coins on ramps sit on the slope (`groundY`), obstacles every 10–13 m, one-lane cargo varies (crate, cable drum, gas cylinder cage) and drums use the rusty paint scan. Cranes, ships and the yard still the old ones.
Menu (17 Nov 2026, Shoaib picked mockup B): the runner is picked on the menu itself (‹ › arrows either side of the character or a sideways swipe on it, `runnerPick`, name pill `runnerName`; the shop has no Runner tab any more; trails were removed from the game on 17 Nov 2026, Shoaib: the shop is Hoodies and Shoes, and anyone who had bought trails got those coins back once, in looks.ts) and maps are picture cards (`mapCards`, `public/rooftop/map_<id>.webp`, a row that scrolls sideways when there are more), also in the party lobby above the note (host picks). More obstacles on both maps: patterns every 10–13 m and now and then an extra block half way between (hash, never on a gap, the strip's lane or a skylight's); city AC blocks are sometimes a solar panel on an A-frame.
Harbour background (17 Nov 2026, preview branch `harbour-bg`): cranes rebuilt as box-truss booms in scanned painted plate (`paintTri` = paintMat projected in world space), X-braced legs, corrugated machinery house, glazed cab, red warning lights; 30 m floodlight masts with a platform and a six-lamp bank facing the track; ships' hulls in scanned plate, white superstructure with rows of windows, radar mast, lifeboats; the quay is the scanned concrete (`hb_quay`) baked under the markings in `quayTex`.
Speed (17 Nov 2026, Shoaib: iPhone 13 Pro Max slow, choppy and dim): container rows under the top one are one InstancedMesh per box size per section (`instBox`/`flushInst`, painted by instance colour: `paintMat` takes `vColor` as the paint), top rails/castings/posts are instanced parts (`instPart`), halving a harbour section's build; the frame-time watch skips the frame that built a section and the next (`builtAt`/`frameN`) and counts no frame above 34 ms (build freezes used to trip `goLite`, which flattened and dimmed the picture for the rest of the run); iPhones/iPads keep the sky reflections (`apple`). No freezes mid-run (17 Nov 2026, Shoaib: "it froze for a few seconds"): the lite switch never happens during a race any more (it recompiled every shader at once); a run too slow at 1× only lowers resolution (to 0.8) and saves `gl-rooftop-lite`, so the next race starts lite during the countdown. The warm-up also compiles every power-up item and both puffs (`warmKit`, kept alive so its programs stay), each stretch is compiled when built ahead of view (`compileAsync`), and puff materials are pooled, never disposed (disposing the last one released its program, so every dust puff recompiled it). The kit also holds one shadow-casting box per face side × plain/cut-out/see-through × plain/instanced and two sprites, placed under the roof where the sun's shadow camera looks for one countdown frame (`compile()` skips shadow shaders). Check with a program-count log (`renderer.info.programs`) over a bot run: no new programs after the start. (Both maps: none in 60–90 s, 17 Nov 2026.)
HUD and end card (17 Nov 2026, Shoaib approved HUD A "race strip" and End card A "podium" on the canvas https://claude.ai/artifact/Q1MPeQeWYAEM8huxBCo8bL): the HUD is drawn for a 1280 × 720 frame (390 wide upright) and zoomed with `--k` (`hudK`): place badge + standings with live gaps (`boardEl`, `data-gap`, written straight into the page like `distEl`) top left, distance + chase bar (flock on the left, every runner's dot from `r.chase` to the leader, `chaseEl`) top middle, coins, the power-up slot (E) and the frame's buttons top right, feed bottom left, the move chips (Q boost/push, R give, E throw) bottom middle; phones: one top row, the bar under it, one feed line, a 76 px power-up button. Numbers in Barlow Condensed (self-hosted `public/fonts/rooftop.css`). End card: a 1280 × 720 board scaled to the frame (phones stack): your runner's portrait (crown on a win), place, title, line (`outran` / `behind`), Distance (+New best from `recordGame`), Coins, Time (`EndInfo.secs`: when you were caught), Duo boosts (counted from your `shove` anims) or Good sport, level bar, Run again / Change runners / Looks / Share, Final standings. A race is recorded once (`recorded` ref) whenever it ends: pressing Results after being caught runs the others to the end at once offline, so coins and XP always count (they were lost before).
Duos (17 Nov 2026): `boostReach` measures along the whole course (`S`) and reaches a teammate up to 7 m behind you, so the one ahead can launch too.
Chase camera (16 Nov 2026, Shoaib picked option B): low and close, `CHASE` in world.ts (4.4 m back, 2.7 m up, looking ~12 m ahead), so the parapets hide the roofs below and detail goes into what's near; after a drop it stays clear of the higher roof behind (`camFloor`), and other runners within ~4.6 m of the camera dissolve (per-runner copy of the cloth material, `userData.fade`, dithered discard).
No post-processing (16 Nov 2026): an ambient-occlusion composer and HDR sky lighting were tried and reverted the same day (Shoaib: "everything looks different now"): the extra frame time tripped the frame-time watch (`slowFor` → lower pixel ratio, then `goLite` for the rest of the run) on ordinary computers, and the HDR changed City Rooftops' look. Any new effect must be measured against that watch on a mid-range PC.
Runner (16 Nov 2026): a motion-captured character (Tripo model, Mixamo rig, 14 clips) in `public/rooftop/runner.glb` (meshopt + webp,
~650 KB; built by Blender from `Downloads\New folder (3)\mixamo\boy`, slimmed with `/home/claude/tools/gt/slim.mjs` then
`gltf-transform meshopt`). `mocap.ts` loads it (the clips are in place; never lock the hips, that made the feet slide sideways), marks the trainers by height (`shoe` attribute, Shoes colour), keeps the lowest sole on the floor each frame (`plant`), recolours the texture's purple to
each runner's hoodie colour in the shader (only on triangles whose middle is that colour: `hood` attribute, since the colour bleeds across the texture's patch edges into hair and joggers), and `makeRunnerMesh` picks the clip from the runner's state (run speed scales the clip).
The old procedural runner (`model.ts`, runner.bin) is only loaded if runner.glb fails.
Two characters (16 Nov 2026): the boy (`runner.glb`, purple key) and the girl (`runner_girl.glb`, pink key, built the same way from
`mixamo\girl`); `CHARS` in mocap.ts holds each file and the hue of its own hoodie colour that gets recoloured. Looks has a Runner tab
(`kind: "char"`, items `c-boy` Rio / `c-girl` Nova, free, portraits `public/rooftop/char_*.webp` rendered in Blender); your pick is
`look.char`; online each seat's pick goes to the table with the look message (`ch` "b"/"g", `RoofMatch.ch`, snapshots carry `ch`, the world draws it from `World.chars`); Hops and older pages alternate by seat. The boy loads first, the girl alongside (waited for only if you play her);
`checkChar` swaps a body when the wanted one is in. Speed-strip holes: the hole decal is hidden until the tile breaks (it used to sit
under the shaking tile and flicker), the tile bursts into chunks (`chunks`) and dust; tiles and holes stay out of `freezeStatic`.
Ziplines (17 Nov 2026, Shoaib: hands holding thin air): each runner carries its own trolley (pulley block, straps, handlebar `BAR_DROP` under the cable at `ZIP_H`) and while zipping the body is moved so the palms (`MocapBody.grip`) sit on the bar; the gantries no longer have a waiting handle. The `hit` clip is never used (it ends in a boxer's guard that looked like holding a rifle): caught/mobbed runners stagger (`stumble` looped), a bump is a short `stumble`. Music (17 Nov 2026, Shoaib picked from five demos): City Rooftops = Skyline Funk, Harbour Docks = Harbour Bounce (`rooftopMusic`/`harbourMusic` in audio.ts, built on `musicKit.ts`: drums, FM voices, per-output bus with echo, room and a sidechain pump; rendered RMS ~0.035). Engine: no lane changes while knocked down (`hold`); an obstacle only hits you when your body is over its lane (`r.x`).
Phones (17 Nov 2026): the clips keep only bone rotations + the hips' position (the rest never change: 3× less mixer work), foot
planting updates only the leg chains, runners farther than 28 m animate every other frame, and the hand-made pose maths
(legIK, springs) is skipped for motion-captured bodies. Online snapshots are packed (`packRace`/`unpackRace`: runners as value lists
under one key list, ~3.5 KB instead of 6.5 KB, built once per table step for every seat).
City Rooftops look (16 Nov 2026, Shoaib: "grab the materials for the track … something for sky"): a drawn cartoon sky (puffy clouds from two noise layers, crisp edges, lit tops and blue-lilac undersides; Shoaib: a photo sky looked "slapped there", stay cheap), stone roof slabs (`slab_*`, large_grey_tiles), parapet brick (`pbrick_*`, red_bricks_04), three more facades (`FACADES`: yellow brick, sandstone, stucco tints), one daylight window glass, `DAYLIGHT` (less fill, stronger side sun, sky reflections from `skyEnvironment`), weathering in `groundMaterial` (world-space stains), contact shade strips along parapet bases (`contactShade`) and a stepped coping. Phones and quality 0 skip the sky reflections and the floor weathering (the two per-pixel extras).

Effect blobs (2 Dec 2026, Shoaib's screenshot: coloured blobs under runners online): the shield bubble, boost/double-jump aura,
grab ring, speed streaks and goo cast shadows (three's shadow map ignores transparency, so a see-through bubble cast a solid
blob on the roof) and the faceted bubble sank into the floor. Now none of them casts a shadow, the bubble is a smooth faint
sphere standing on the roof, the rings are thin. If blobs still show, ask which power the runner had.

## Escape room for two (17 Nov 2026)
`src/games/escaperoom/` (id `escaperoom`, /games/online-escape-room/; es/it/pl escape-room-online, pt jogo-de-fuga, tr kacis-odasi, fr
escape-game-en-ligne, de escape-room-spiel, nl online-escape-room, sv escape-room-spel; Ahrefs via Chrome). Two players, two rooms, online
only (friends by invite, or strangers by quick match since 18 Nov): each sees only their own room; clues for one room sit in the other, so you talk (speaking tube = 12 quick pings),
pass items through the hatch (`HATCH_MAX` 4) and some locks need both at once (`TOGETHER_MS` 5 s, `pull`). Shoaib approved three looks:
Case 1 The Clockmaker's House (shipped), Case 2 The Night Sleeper, Case 3 Suite 214 (to build on the same engine: a new `CaseDef` in
`cases.ts` + renders). `engine.ts` (state, `input`, `starsOf` by par and hints), `cases.ts` (locks digits/symbols/clock/compass/levers/item,
views = walls + close-ups with tap `spots` and state `layers`, GENERATED by `/home/claude/tools/er/gencase.py`), own pre-game "Case files"
card and own "Case closed" end card (not GameShell's), Velvet entry `escaperoom` (music box), look in `escaperoom.module.css` (Cormorant
Garamond). Plugin `tables/src/plugins/escaperoom.ts` (live, hz 0, state goes out in `view`, option `case`). Art: Blender on Shoaib's PC
with Poly Haven CC0 models/textures (`C:\Users\Shoaib\OneDrive\Documents\GameLake\escape_room\`: erlib.py, study.py, workshop.py,
produce.py → renders\clockmaker\final), webp in `public/escape/<case>/` + `items/`; state overlays are pixel diffs of renders
(`/home/claude/tools/er/layers.py`), tap rects come from the camera projection. Test: `/home/claude/tools/er/net.py` (two browsers through
wrangler dev 8788 + pages dev 8790, plays the whole case). Guides escape-room-puzzles and escape-room-tips (en + es pt tr fr de it pl, no
nl/sv), diagram kind `escape` in CoupleDiagrams. Stop the wrangler servers before `next build` (the build gets OOM-killed otherwise).
360° rooms and full screen (17 Nov 2026, Shoaib: "full screen with only its own exit button", "not 3d?"): each room is ONE
equirectangular Cycles render (6144×3072, camera at the room's middle 1.5 m up, facing north-east so the seam falls in the quiet
south-west corner; `View.pano`, `View.yaw` -45 starts on the north wall) shown by `Pano.tsx` (three.js sphere, drag/pinch/wheel/arrow
keys, draws only when something moved, spots = rects in % of the picture: x = longitude 50 = forward, y = latitude 0 = up; a tap flies
the camera to a close-up). State layers are pixel diffs of whole-pano renders (`/home/claude/tools/er/layers_pano.py`, each state limited
to a box in `pano_limits.json`) and ALL set layers are painted in order. Renders and spot rects: `/home/claude/tools/er/pano.py` (run in
Blender after the room script; light objects are hidden from the camera and the big fill/bounce lights from glossy, or the floor mirrors
them); `gencase_pano.py` writes the views into cases.ts. Close-ups stay 3:4 stills (`Still`, as big as fits over a blurred copy).
Containers (drawer, tool chest, cabinet; `BRIEF` in gencase_pano.py) never show open in the 360° room (it looked broken from the middle
of the room); in their close-up the open layer is `brief`: shown for 2.6 s after the flag is set here (`justSet`), then it closes.
Full screen follows the page frame's (`gl-full` on <html>, watched with a MutationObserver): in full screen the stage is portalled to
<body> (`.cover`, fixed, body scroll locked) with only its own button; otherwise it plays inside the page (`.inline`) and the page scrolls.
The button sends `gl-want-full` / `gl-want-exit` (PlayerFrame listens to both, so iPhones without browser full screen can leave too; the
app has no button). Leave is in the ? sheet; on a phone the Play button asks for full screen. Wide/sideways screens (`min-aspect-ratio: 6/5`) put
the room left and a side column right. The doorways open onto 5.5 m corridors and the opened doors are rebuilt as centred slabs
hinged on the left (the scene's box() bakes positions into the mesh, so moving or scaling those objects goes wrong: rebuild them).
Case 2 The Night Sleeper (17 Nov 2026, id `sleeper`, cover `/escape/sleeper/cover.webp`): Compartment 7 (room 0) and 8 (room 1) of a night
train, things pass under the connecting door. Chain: 8's trunk (label 3 = row 3 of 7's timetable, 2147) → bulb → 7's reading lamp, lit it
throws 11:40 on the table → 8's pocket watch → key → 7's washstand (fuse, "8: 3906" under the lid); 7's strongbox (symbol dials, 8's suitcase
tags: 4825) → blank ticket → 8's ticket punch (holes high low high = Door 7's levers UDU); fuse → 8's fuse box powers Door 8's keypad (3906;
before that the keypad spot is the `nopower` note). Per-case wording lives in `cases[id].over` in strings.ts (hatch = "Under the door",
chat = "Knock on the wall", steps, pings, notes), merged over the base strings while that case plays; the online option `case` offers both.
Scene: `escape_room\train.py` (ROOM c7/c8, M mirrors), renders `sleeper_render.py` (globals WHAT pano/close/all, PONLY / CONLY to redo
some), views by `/home/claude/tools/er/gencase_sleeper.py`; the corridor window seen through an open door is repainted by `nightwin.py`;
door layers in `pano_limits.json` take a 6th value (the doorway is taken solid down to it). Test: `/home/claude/tools/er/net2.py`.
Case 3 Suite 214 (18 Nov 2026, id `suite`, cover `/escape/suite/cover.webp`): two suites of a 1926 grand hotel, 214 (room 0) and 215
(room 1), black lacquer, gold and emerald; things go through the dumbwaiter (hatch), the chat is the house phone. Chain: 215's room-service
menu (first figure of the four circled prices) → 214's telephone 3162 → corkscrew → 215's champagne (a note: wake-up call 4:35) → 214's
mantel clock → monocle (plinth drawer) → 215's photograph (the score card read through the lens: ♠7 ♥1 ♦9 ♣4) → 214's jewellery box (suit
dials ♥ ♠ ♣ ♦ = 1749) → key → 215's wardrobe (opens on a safe; 2580 is in lipstick on 214's sunburst mirror) → room key → Door 214 (item);
Door 215 is a compass rose (WNNES, 214's framed fire-escape route). `SYM` has heart and spade. Scene `escape_room\suite.py` (ROOM s214/s215),
renders `suite_render.py` (close-up tap rects are measured at the close-up's own 900×1200 frame), views `/home/claude/tools/er/gencase_suite.py`,
icons `suite_icons.py`, cover `suite_cover.py`, models fetched from Poly Haven into `polyhaven\models` (Chandelier_03, Sofa_01, sofa_02, …).
Pushing files to the PC with device_commit_files: give every upload a new staged file name (the same staged path can be served stale).
The page guide and blurbs name all three cases (11 locales).
End card (18 Nov 2026, Shoaib): each case closes on its own paper (`.end_<case id>`: Clockmaker parchment with a wax seal,
Sleeper a railway ticket with notches and a tear line, Suite black lacquer and gold); Next case leads the row and moves both
players to the next case in `CASES` (`{k:"new", c}`). Co-op games pass `coop` to OnlineBar ("&" between the seats, no 0–0):
Escape Room, Heartstring, Seesaw, Duet, Draw Together.
Quick match with strangers (18 Nov 2026, Shoaib): escaperoom is no longer `friendsOnly` (`noHops: true` instead, so Hops never sits in and
it shows in People looking now); the files card's button is "Play online" (Quick match or Play with a friend). The table passes
`ctx.invite` to plugins (`TableCtx.invite`); a quick-match table's state has `q: 1`, where the engine refuses free text (`say`): strangers
talk with the pings and the code pad (`{k:"tell", d}`: tokens from `TELL` = digits, `:`, N E S W, U D, the dial symbols; ≤ `TELL_MAX` 8;
shown via `tokenOf` with the page's compass letters). Every code in a case must be sayable with that pad. A quick match opens on Case 1,
then the one who waited (seat 0) moves the pair to the case they picked (`casePicked`). Friends' tables type through the table chat
(18 Nov 2026: the engine refuses `say`; the Chat sheet embeds `<TableChat inline>`, so typing is filtered, logged, gated and reportable
even in full screen where OnlineBar is hidden; it's the game's only chat (no dock, OnlineBar `ownChat` hides the second Chat button); a partner's typed line pops up as the bubble like pings).
Japanese: gameSeo ja title on 脱出ゲーム 無料 (2.6K KD 7); guide ja `nazotoki-mondai` (謎解き 問題 2.0K KD 31, from escape-room-puzzles,
with example puzzles + answers). Case 4 plan: project doc gamelake-escape-room-case4.
Case 4 The Night Gallery (id `gallery`, branch `escape-case4`, 18 Nov 2026; Shoaib approved Option A of the mockup: navy #0f1420, cream
#f1ead8, gold #e0b864, red Hard badge #c2362b, end card = cream admission ticket "ADMIT TWO · AFTER HOURS" with a red "CLOSED FOR THE NIGHT"
stamp and No. 0417). The hard case: everything new sits behind `CaseDef.hard` or fields only Case 4 sets, and Cases 1–3 produce
byte-identical table state to before (checked by `test4.ts` (escape_room\tools_gallery on Shoaib's PC), which replays the same play through main's engine;
keep it passing). Engine: `LOCKOUT_TRIES` 3 wrong codes in a row → that lock rests `LOCKOUT_MS` 20 s (reply `{k:"wait", ms}`, even the right
code is refused); hints open `HINT_DELAY_MS` 3 min after a lock could first be worked (`seen`, filled by `markSeen` on every change) and each
adds `HINT_COST_MS` 2:00 (`penaltyMs`, `finalMs` = what the timer, end card, stars, best and leaderboard use); `out`/`seen` are table
times and `at` is the table's time of that state, so pages count down from the gap, never from their own clock vs the table's. Shared
room: views/locks with `room: 2`, a seat is in once its `shared.enter` flag is set (`inShared`, `canWork`), `LockDef.seat` keeps a lock
to one seat, layers/spots with `seat` show to one seat only, `gives` from a room-2 lock go to whoever opened it (`giveTo` overrides for
the others: the alarm drops the UV torch into the office). `combos` (tap one item while holding the other → `{k:"combine"}`), item
close-ups (`View.item`, "Look closer" in the bar), `View.alt` (lights-out base pictures), layer `unless` and `held` (UV/magnifier: shows
only for the seat holding it). Final: `final.ms` 2000 (table time). Quiet hotspots (no glow) and the Hard badge for `hard` cases; hard
close-ups stack all their layers (Cases 1–3 still show only the latest). Code pad: `crown eye sun feather` added to `TELL`/`SYM`. The 14
codes, decoys and clue split are in the comment above `gallery` in cases.ts and in the project doc. Its item ids are unique across cases
(item icons share `/escape/items/`): `ticketA` `ticketB` `admission` `lens` `rim` `magnifier` `uv` `log` `passcard` `brasskey` `card`. Strings:
names, notes, UI and the 42 hints in 11 locales (hints name the paintings by their English titles, as the plaques show them). Art (18 Nov 2026): three rooms built from Poly Haven CC0
models/textures in Blender on Shoaib's PC (`escape_room\gallery.py`, `ROOM` gallery/office/strong; `ph_fetch.py` fetched the 2k assets;
`gallery_render.py` = 360° panos, close-ups and the `<room>_spots.json` / `<room>_close.json` rects; `gallery_items.py` = item icons, the
item close-ups i_ticket/i_log/i_card and the cover); the invented paintings, plaques, CCTV feeds, tickets, notes and symbol decals are drawn
by `escape_room\tools_gallery\paint.py` / `props.py` (copies of the cloud tools), and `tools_gallery\build.py <renders> <repo>` writes
`public/escape/gallery/*.webp`, the item icons and every view in cases.ts (never hand-edit the gallery views). Puzzle details that the
art must keep: Moon over Fields is No. 438 (the ticket is No. 0417), the plinth compass is NENWN "from the sculpture-hall door", the
gold frames' signatures sit inside the frame lip, the calling card reads crown, eye, feather, sun (top to bottom in its close-up). End
card `.end_gallery`: cream admission ticket with the perforation, "No. 0417", `ticketLine` and the red `closed` stamp (strings per locale).
The page guide (10 locales: a fourth case and a "What makes The Night Gallery hard?" FAQ) and the blurb (11) name all four cases.
When the PC can't upload files to the cloud (19 Nov 2026: staging timed out while Blender commands still worked), build on the PC:
Blender's own Python (pillow + scipy installed with `pip install --user`) runs `tools_gallery\build.py <renders> tools_gallery\repo`
(a copy of cases.ts goes there first with device_commit_files), zips the webp files + cases.ts, and the zip comes back as base64 in
Blender call results (≤1 MB a call; check the sha256). The deposit-box close-up hides the display plinth (`HIDE_FOR` in
gallery_render.py) and its seat layers use a lower diff threshold (the shaded rows). Released 19 Nov 2026.
Art redo (20 Nov 2026, Shoaib: "looks like ai slop … pictures on cctvs, books floating on the shelf, bad texture/material quality,
laggy"): the nine paintings are now small Blender scenes (`tools_gallery\paint3.py`: Poly Haven HDRIs + CC0 models) turned into oils by
`post3.py` (Kuwahara passes, canvas weave, varnish, signature inside the frame); the CCTV feeds are real renders of the gallery with a
dark figure reaching for the painting (`feeds3.py`); gallery.py got damask walls, picture lamps, rope stanchions, narrower spots, an
office in plaster/panelling/carpet with binders standing ON the shelves (ray-cast), a cork board, and a glass dome in the strongroom.
Backup of the old scene: `gallery_v2.py`. build.py adds its "generated by" comment again on every run: keep one copy in cases.ts.
Lag: `Pano.tsx` no longer repaints and re-uploads the whole 6144-wide picture for every state layer; each layer is its own sphere patch
(`patch`) with a small texture, and lights-out swaps the base texture without rebuilding the renderer (all cases).
Own frame and case music (21 Nov 2026, Shoaib approved the canvas https://claude.ai/artifact/KM3443F5kHwez9wUuSRis5): GameShell `hideModes
hopInside noAudio stats={null}`; the case files, online card and end card get the game's own bar (`.head`: back to case files outside the
files, Hops, title + Case files / Online, sound card, full screen); in a room the bar (`.top`) holds Hops, the clock and room name (stacked
on phones), the partner, the sound card, `?` (hints and leave; it left the bottom row) and full screen, and runs across the top on wide
screens. The Night Gallery plays in navy (`.stage[data-case="gallery"]`). Each case has its own quiet track (`escaperoom/music.ts`:
`caseTrack`, romance specs at gain ~0.3, names per locale in `TUNE`); the gallery's is a drone (`RomanceSpec.drone`: intensity 0.5–0.98
plays only the pad and low note), set to 0.6 while the lights are out (flag `dark`).
Solo and the boards (21 Nov 2026, Shoaib: "solo works"; mockup canvas https://claude.ai/artifact/HqaR68m69jZ7wz49zhmnJc, option B):
one person plays both rooms on a TABLE FOR ONE (not in the browser, so the time is the table's). `GameMeta.solo` names the option
(`solo: "1"`, `hidden` so the invite card never shows it; `soloTable()`): /init makes a 1-seat table that starts when its person sits
down; while they're away it waits `SOLO_AWAY_MS` 30 min (never `seatLost`), then closes; useTable sends no invite act for it. Engine:
`s.solo`, every message carries `r` (the room it's done in; a seat-only lock in the shared room passes its own seat), the two door
handles may be turned `SOLO_PULL_MS` 15 s apart (Case 4: one pull at the shared door turns both). Page: "Play solo" on the case file
(`mode` "solo", `table.invite(1, {case, solo: "1"})`), `room` state = `me`, the bar's partner avatar becomes the room switch
(`.switchRoom`), the hatch's Put in = carry it to the other room (hatch + take), no chat; seat-only spots/layers all show in solo.
Boards: ONE PER CASE (mode = case id, `serverBoards` in src/lib/boardGames.ts, tabs in BOARD_TABS), seconds incl. hint costs (every case
now: `hintCost` 1:00 on Cases 1–3, 2:00 on hard ones). Written ONLY by the table (`LivePlugin.board`/`boarded`, `writeBoard` in
tables/src/index.ts): signed-in people only, and only when NOBODY at the table has a row on that case yet (a replay, or a run guided by
someone who knows the answers, counts for no one); the end card says which (`st.rec` on / again / guest). The API refuses every browser
post for these games; the page records XP with `practice: true`. The old mixed "time" board is retired (rows left in D1). Pairs and solo
share each case's board. Tests: `/home/claude/tools/er/solosim.ts` (every case solo through the plugin; `DUMP=<case>` writes the moves),
`/home/claude/tests/er/solo.py` (phone + desktop on wrangler dev + pages dev; the tables Worker's local D1 needs a `scores` and `users`
table to see the write).
Phones outside full screen (21 Nov 2026, Shoaib): the game inside the page is ~330 px wide, so `.stage` is a size container
(`erstage`) and below 360 px the bar tightens and the room switch is icon-only, keeping the full-screen button on screen; the
"Opening the case" card is laid over the files (`.opening`, absolute) or it pushed them off the left edge. Case 4's office: the plan's
frame hung below the chair rail and the render drew the rail across it; `/home/claude/tools/er/planrail.py` mended `office.webp` and
`office_dark.webp` (the frame now in front of the rail). Escape Room left `TWO_PLUS` (homeSpotlight.ts), so its card says 1–2.
Full screen outside a case (case files, online card, end card): the root carries `data-gl-whole` and the stage's height (`useFullHeight`)
and scrolls itself, and the frame's own row is hidden (`.look > :first-child`, like Hangman): the shell used to shrink the files to fit,
narrow and off-centre, with the frame's row and a second exit button over the game's bar. Page guide FAQ "Can I play … alone?" (12 locales).
Phones (≤620 px, 21 Nov 2026: 21 of 23 phone visits quit) show Play online and Play solo side by side right under the case name
(`.plays`, CSS `order` on `.folderBody`); the story and steps follow.
"Unsolvable" (25 Nov 2026, Shoaib's players): a lock tapped before its `needs` are set opened a pad and the table ignored the
code in silence; `tapSpot` now says `x.notYet` (12 locales) instead. The night-log riddle no longer says "in the order I met them".
Art fixed the same day: the UV close-ups (`g_rose_uv` footprints, `g_case_uv` glass) were cut-outs with patchy alpha from
build.py's diff (a UV torch relights the whole frame) and the footprints never showed; they ship as whole pictures now (r 0 0 100 100;
build.py `layer(..., full=state.endswith("_uv"))`). The safe code is 4716 (was 2516: a mirrored 2 and 5 read as each other; never
use 2 or 5 in mirrored writing). The CCTV feeds are shot close with more colour (feeds3.py: lens 40, 1.55 m out, plaque out of frame),
o_cctv* re-rendered (the office pano still shows the old feeds, too small to matter). Overlapping gallery taps (g_case under g_p8/g_p9/
g_frame, g_p4/g_p5) are trimmed in cases.ts and by build.py. Backups of the edited PC files: `*.bak25nov`.
`/home/claude/tools/er/casecheck.mts <repo> [case]` plays every case through the engine as the page lets people tap (reachable
spots, seats, hatch, combos, clue layers, wrong codes answered); `/home/claude/tests/er/notyet.py pc|ph` checks the message.
Play solo is the case file's main (gold) button and Play online the second (29 Nov 2026: most visitors arrive alone from search
and AI chats); the progress stage starts with `s` for solo rounds (`sc1:3:flag`).
Case files card (18 Nov 2026, Shoaib picked A of three on the canvas https://claude.ai/artifact/G9JyTuL8ychESnPfKZVfrK): ONE case open
(`picked`, opening on the first case this browser hasn't solved) with a shelf of cover tiles under it (`.shelf`/`.tile`, ✓ and stars
for solved ones, scrolls sideways), so more cases never make the page taller; phones drop the steps list and show a 16:9 picture.
## Distraction-free full screen (24 Nov 2026)
Shoaib approved the mockup ("Yes this is it"), then the floating eye (24 Nov 2026: a tab and a 22 px strip broke layouts and sat on
HUDs): in FULL SCREEN an eye button sits in the game's own bar, right before its full-screen button (`DndEye`,
`src/games/shared/DndEye.tsx`, labels in `src/lib/dndWords.ts`, 12 locales). A tap folds that bar away completely
(`html.gl-full[data-dnd="1"] [data-gl-bar]` in globals.css: height 0) and the game takes its room; a see-through round eye (40 px,
fades to 40% after 2.6 s) floats over the game and brings the bar back (PlayerFrame, `.dndTab`, `data-dnd-btn="show"`, portalled to
<body> at z-index 2147483000 so nothing can cover it). Outside full screen nothing changes: the bar always shows and the eye isn't
drawn (`html:not(.gl-full) .gl-dnd-eye`). The site header is never touched. Leaving full screen clears `data-dnd` (PlayerFrame's
gl-full cleanup) and every new full screen starts with the bar showing: nothing is stored.
- Where the eye sits (`placeEye` in src/lib/dnd.ts): along the screen's edges (right edge from its middle out, then left, bottom,
  top), at the first spot that covers nothing the game draws: any element in `[data-player]` or portalled to <body> that is
  smaller than 30% of the screen and paints (buttons, links, inputs, pictures, canvases such as minimaps, filled, bordered or
  shadowed boxes, its own text). Big layers (the game's canvas, backdrops) are what it may float over. It keeps its spot while that
  stays clear and looks again on DOM changes, animation/transition ends and resizes (at most every 500 ms). Sideways phones keep it
  below the top 56 px (`SIDE_MEDIA`): Safari ignores taps there while its address bar is hidden (WebKit bug 209470).
  html `data-dnd-at` + `--dnd-x`/`--dnd-y`; hidden until placed.
- No jitter: the bar folds in ONE step, what sat under it slides with the `translate` property (`setDnd`, FLIP, 280 ms), then games
  re-measure once (`gl-relayout` + `resize`). `data-dnd-anim` is an attribute, not a class (games re-measure on <html> class
  changes). PlayerFrame catches taps on `data-dnd-btn` and loads dnd.ts on demand (warmed when idle).
- The eye is in: the Cozy kit, room frame, Velvet frame, Mini Golf, Hangman, Hopsketch, Gomoku, Star Battle, Tangram, Word Hive,
  Fruit Merge and Escape Room's case-files bar. A new own-frame game puts `<DndEye locale className={its tool class} />` before
  its full-screen button and `data-gl-bar` on its bar. Games whose buttons float over the field (Rooftop, Pool, Penalty, Ragdoll
  Ruckus, Tower Defense) have no bar and no eye.
- Test: `/home/claude/qa/sweep3.py <port> <out.json> <profiles> [slugs or ""] [shot dir]` (profiles redmi-p, redmi-l, ip13-p,
  ip13-l, se-l, tab-p; every game page: no eye on the page, eye in full screen, hide, the floating eye covers nothing painted
  (sampled with elementsFromPoint), canvases not blurrier, back, exit clears it, re-entry shows the bar). Its "not back in place"
  check flakes on heavy 3D pages under load: rerun those alone, or compare screenshots.

## For Developers page (29 Nov 2026)
Rebuilt to Shoaib's approved canvas "For Developers page redesign" (https://claude.ai/artifact/5nDfDsgiyTGAacvVALfYTS): ChatGPT sent the
page more visits than any game (68 in 30 days), mostly game makers looking for a place to publish, and most left without playing.
`DevelopersView.tsx` = hero with an embed picture (a blog window showing Solitaire, real covers, the snippet, a "Made by you" tag), two choice
cards (Embed / Publish, the publish card says up front that public source code is needed and most games aren't a fit), "See what you'd be
embedding" (8 covers to play), the embed studio (`EmbedStudio.tsx`: search + category chips + list on the left, theme/size/language/accent/
transparent, a cover preview with "Try it live" (the real embed only loads on that tap) and the code with Copy; the Embed dialog on game
pages is gone), the publish section (5 steps, `PublishCheck.tsx`: six things to tick, the form's fieldset stays disabled until all six
are), what you get / good to know / licence, and 4 questions (FAQPage data). Words in `src/lib/developerPageStrings.ts` (12 locales, `{n}`
games and `{l}` languages filled from the data); the form, licence and embed rules stay in developerStrings.ts. Test
`/home/claude/tests/dev/play.py` (out/ on 8791: pick a game, Light, the code, Try it live, the form unlocks).

## Game submissions need source code (25 Nov 2026)
Shoaib: people sent garbage games with no code to fish for backlinks. The "Link to the source code" field on the For Developers page is
required and must be a public repository on GitHub, GitLab, Codeberg or Bitbucket (`repoOf` in `src/lib/repoUrl.ts`, used by the form AND
/api/submissions: owner/name only, stored trimmed to the repo; profiles, .zip/release downloads, other sites refused). The API then opens
the repo (`repoReachable`, 4 s): 404/410 or a redirect to a sign-in page (private repo) is refused, a timeout or host error goes on to
review. "What we accept" names the rule (12 locales). Admin › Developers marks older submissions "no source code".

## Couples games: one start card, a table ready (26 Nov 2026)
Shoaib approved the canvas "Couples games: one start card, invite code ready" (https://claude.ai/artifact/GYBxE6p2DAUNojXxdsW3EM;
the other games' boards on its page "Other couples games"). `src/games/shared/velvet/PairStart.tsx`: VelvetTitle's `pair` prop puts
both ways to play on the start card: Two phones (a private table made as the card shows, `table.ready(2, options)`, with the code,
Copy link and Send invite; crawlers get a "Get a code" button) and Same phone ("Play here" closes the waiting table). Options changed
while it waits go to the table (`setOptions`); the two-seat table starts by itself when the partner sits, the card says "{name} is
here!" and `onJoined` switches the game to its online mode. Phones say phone, computers and tablets say device (pointer coarse and
short side < 600). On phones the options fold into one line with Change (`summary`). A ready table is logged as an invite only once
its link is copied or shared (`noteInvite`; no gaveup before that). Never pass `pair` while a round is in progress (Menu lays the
card over it). Done: This or That. Couples games' online card says partner, and Create table = Start (`partnerWords`,
`onlineWords(locale, game)`, `isPartnerGame` in src/lib/partnerGames.ts; Two Truths and Escape Room stay friend games).
Test `/home/claude/tests/pair/play.py` (host on a computer, partner on a phone opening /t/<code>: both land in the round).
Rolled out to every couples game with an online mode (26 Nov 2026): the decks (CoupleTalk/Guess via VelvetTitle `pair`), Compatibility,
Love Tester, Mind Dial and Two Truths (own start cards: `<PairStart>` right under the intro; Mind Dial and Two Truths pass `group={8}`: the
host sees "{n} at the table" and starts with `table.start(false)`), Draw Together (its start card now sits inside the frame's body,
not the stage overlay, which slid under the bar), Heartstring/Seesaw (above the world tabs; Same device plays the next level) and Duet
(top of the setlist). The bar shows no mode picker any more (VelvetFrame names only an online round). Menu over a round has "Back to
the start" (VelvetTitle `quit`, or `<VelvetQuit>` on own cards) and the Menu layer has 18 px margins. A waiting table is swapped for a fresh
one after 50 min (`REMAKE_MS`; tables close an hour after they're made). Phones: the card is compact (no kicker, step list or section
label; 18 px root padding). Tests: /tmp-free `pairnet.py` (host desktop + partner phone per game) and `quit.py` (Menu → Back to the start).
No mode picker in the bar once the start card holds every way to play (Shoaib, 26 Nov 2026): `velvet.modeLabel` (string or null) replaces
the picker; This or That's Daily 5 is a link on its start card (VelvetTitle `side`, sun icon) and the Daily card has "Pick a pack instead".
The pair card measures its own width (`.pair` is container `pair`: two tiles from 520 px), not the frame's (26 Nov 2026: inside Love
Tester's and Mind Dial's narrow column the two tiles overflowed). Cinder Cove uses it too (`.pairBox` maps `--v-*` from its `--cz-*`;
CozyStart `noPlay` drops the second Play; a Quick match card stays for strangers). Language switch inside the site (26 Nov 2026,
"q.player is not a function"): a game already loaded keeps its module, so withSlices never loaded the new language; `SliceGate` in
GameSwitch loads it (`slicesReady`) before the game renders, only for a language other than the page's first one.
Couples covers (26 Nov 2026, Shoaib approved the "Cover direction" page): every couples game's cover is drawn in its own Velvet colours by
`scripts/covers/couples/velvet.py` (writes couples/<id>.js, incl. thisorthat and drawtogether, which override covers.js); no words on them.
Edit velvet.py, run it, then render.py <ids> and scripts/og/make.py.

## Filler players (29 Nov 2026)
Shoaib (from Poki's and CrazyGames' data): empty lobbies lose people, so ordinary-looking filler players fill them. `tables/src/persona.ts`:
`persona(rand, near, taken)` = a name (per country), frame/avatar by level (levels mostly low), a flag (US, GB, AU, CA and EU first; one in
three from the player's own country; never IL). A filler is a `Player` with `bot: true, fill: true` (uid `hop-<i>`): the table plays it
with the game's Hops brain and treats it as Hops everywhere that matters (no results written for it, no "played with", never chats,
can't be made host), but `view()` shows it as a person (no `bot`, no `id`, a `cc`). Every person's seat shows a flag too (`x-cc` from
functions/rt, `SeatInfo.cc`, `.flag` in Online.tsx), so fillers don't stand out.
- Wait (4 Dec 2026, Shoaib: "shorten it for all games"; was 5–9 s): fillers sit 2–4 s after the press (`ms` in functions/rt, the table's floor 1.5 s).
- Where: quick match (functions/rt `/match` → table `/fill` 2–4 s in, takes the table off its queue; not with "real players only"),
  a public open challenge (`/challenge` scope 0 → `/fill` 2–4 s, drops the listing), and fillers' own challenges: Lobby `/ch-list`
  shows a count for EVERY fillable game (`botBoard`: the 3 most played games 120–480, the rest of the top 8 24–110, the 6 most quit
  8–40, others 2–15; seeded per game and 10-minute slot), `/ch-take` takes a real person's challenge first, else answers `bot: true`
  and functions/rt opens a table with the filler seated (`/host-filler`) for the taker. `/info` names the filler as host.
- A posted challenge has no code or link (that's Play a friend): the card offers Play Hops while you wait (`table.park()`) and Go back
  (`table.park(false)` + close; accounts only). A host who parked is still filled at 2–4 s: the filler sits, the game waits
  (`someoneAway`), and the host gets the "{name} took your challenge" pop-up (`tellTaken` → `inbox:<uid>` `/push`, else `notify`);
  Play now → /t/<code> seats them back and the game starts. Test `/home/claude/tests/fill/park.py`.
- `fillable(game)`: never couples/partner games, friendsOnly, noHops, io rooms (they have named Hops blobs) or solo tables; the table also
  needs a turn plug-in's `bot` (`canFill`). Reversi, for example, has no online Hops move, so no fillers.
- Races (`raceFillers`): a filler never sees the puzzle. In a "first" race it finishes at its pace (`Race.pace`: mostly 1.02–1.42×,
  one in five 0.8–1.0×) of the time the quickest person is heading for (4 minutes until they pass 5%, never under 20 s); in a score
  race it holds 0.6–1.2× the best person's score. Stepped on every race message and by the alarm every 1.5 s.
- Fillers accept every rematch (their vote is set at the end of each round; 1 person + fillers may rematch), say hi now and then at the
  start, gg at the end, rarely something mid-game, and answer a person's emotes (70%, in kind; at most one filler emote every 6 s).
  Emotes are emoji only since 29 Nov 2026 (`emotes` in onlineStrings, the same ten in every language; the picker is a 5-wide grid).
- A game against fillers counts on the Online board for the person (`record`: one person + a filler seat is enough; Hops never
  counts). A guest's first finished online round of a visit opens the sign-up sheet "Keep your online wins" (useTable fires
  `gl-online-signup`, TableNotices draws SignUpSheet; words `src/lib/onlineSignupStrings.ts`; "Not now" = `gl-signup-later`).
- Post a challenge never stops on "How many players?"/options (people waited there thinking they'd posted, Drift): it takes the
  last setup for the game, else the minimum seats and default options (also from Friends › Post one, `postWished`).
- Connect 4, Tic-Tac-Toe and Reversi have a plugin `bot` (the game's Medium move), so fillers can play them too.
- Emotes in games that don't draw them (no `onEmote`: Drift, Pool, Penalty, Table Tennis 3D, the co-op games …) show the shared bubble
  (`src/games/shared/emoteBubble.ts`, from useTable); the idle games' races got the picker (`RaceStrip emotes`).
- Hops' face during an online round or a Challenge (GameShell mode "online"/"race") says "Can't help you in a challenge!" (`NO_HELP`
  in HopChip.tsx, 12 locales; Gomoku's and Penalty's own faces too).
- Friends › Play again: a row whose player has no account (a filler) answers Rematch with "{name} is busy right now" or "… is offline"
  (`busyNow`/`offlineNow` in togetherStrings) instead of opening a new table.
- Difficulty: see "Filler strength follows the badge" below (30 Nov 2026).
- io finding cards no longer say "You're the first one here" (the people line is left out at 0).
- Posting a challenge asks only "How many players?" for games with a choice (`posting` in Online.tsx, `post(n)`; options are the
  last ones used, else the defaults), and fillers take every seat nobody takes (29 Nov 2026, Shoaib).
- Hops at the table in the real-time duels whose browsers play their own end (Air Hockey, Ping Pong, Table Tennis 3D):
  `tables/src/plugins/liveBots.ts` plays every seat in `ctx.bots` through the same messages a browser sends, so the referee judges
  him like a person (29 Nov 2026: fillers sat there and never moved). Medium: a reaction delay per possession (Air Hockey, 1 in 5
  slow), misses that grow with the rally (Ping Pong, Table Tennis). Any new live game whose plugin doesn't play `ctx.bots` itself
  needs the same before fillers can sit at it.
- A Durable Object alarm can wake a few ms before its time: `fillNow` runs within `FILL_SLACK_MS` (250 ms) of `fillAt`. The strict
  `now >= fillAt` left some posted challenges waiting for good (29 Nov 2026: the "some games bots never join" report). Test every
  fillable game with `/home/claude/tests/fill/postall.py <list> 0 1` (one browser: several at once delay local alarms).
- Taking a challenge never lands on a table whose host has left the page (`/info` `away`): `/rt/take` drops it, tries the next one, and
  for a fillable game falls back to a filler's table (29 Nov 2026, Shoaib: Penalty challenges listed that nobody could join).
  Tests `/home/claude/tests/fill/takeall.py <list>` (every game), `stale.py` (host left).
- Test `/home/claude/tests/fill/run.py` (wrangler dev 8788 + pages dev 8790: quick match, take a filler's challenge, a public challenge);
  clear D1 `attempts` in .wrangler between many runs (register is rate-limited).

## Filler strength follows the badge (30 Nov 2026)
Shoaib approved the scale: a filler plays as well as the level on its badge, and which filler you meet comes from YOUR record in
that game (never the game in play). Bands (`src/games/shared/persona.ts`): 0 Easy Lv 1–5, 1 Easy+ 6–12 (40% Easy moves, 60%
Medium), 2 Medium 13–20 (what fillers always played), 3 Medium+ 21–30 (half Hard), 4 Hard 31–40; `moveLevel(band, rand)` picks each
move's level. Pick (`bandOf`, shared): under 3 online games in that game, or a guest = "new" (Lv 1–8); else win rate over the last 10
(draw = 0.5): ≥80% → 4, ≥60% → 3, ≥40% → 2, ≥20% → 1, else 0; three losses in a row = one band lower. Hops himself (empty seats,
timeouts, a person's `auto` turn) stays Medium.
- Tables: `tables/src/skill.ts` `bandFor` (one indexed query on scores_user, last 90 days, mode online) runs in the alarm just before
  `fillNow` (`pickFillers`, stored as `State.fillPick`) and in `/host-filler` (functions/rt passes the taker's account id). The level
  goes into `persona(..., lv)`; `ctxOf` gives plugins `ctx.band` per seat. Turn plugins: `bot(s, seat, rand, lv: BotLevel = "medium")`
  (the table passes `moveLevel(bandOfSeat)`); plugins that play `{auto: true}` themselves use `seatLevel(ctx, seat, rand)`
  (`plugins/botLevel.ts`: never read a level from a message). Real-time/timed bots: `liveBots.ts` (Air Hockey reaction/speed, Ping
  Pong and Table Tennis misses), `paceOf` (Spot the Difference, Hidden Objects, the crossword race), `s.band` copied in each tick
  (Karuta, Penalty, Stop!), `racePace` in index.ts (race fillers' pace). Engine seats with no table seat (card games' extra hands)
  stay Medium. A new turn plugin with a `bot` passes `lv` to its engine; a new live plugin scales by `ctx.band`.
- Frozen clock (HARD RULE): inside the Worker `Date.now()` does not move while code runs, so a time-limited search NEVER ends
  (30 Nov 2026: Go fillers never moved and the table was reset; Checkers and Isolation Hard hung the same way). Server searches are
  capped by work, not time: Go play-outs `RUNS × RUN_X`, `SERVER_NODES` in checkers/isolation/janggi/shogi plugins (engines take
  `maxNodes`, default Infinity, so the browser games are unchanged; Janggi/Shogi count quiescence nodes too). Check any new or changed
  server bot with the frozen-clock sim (project doc `claude/filler-skill-tools.md`: cpu.ts, vs.ts, live.ts): every level must finish,
  ~0.5 s a move at most alone, and Easy < Medium < Hard in vs.ts.
- Browser rivals ("PLAY A MATCH": Street Football, Football Grid, Guess the Footballer, Football Bingo, Football Quiz, Goalkeeper,
  General Knowledge Quiz): `src/games/shared/rivalSkill.ts` keeps this browser's last 10 online results per game (`noteRival` from
  `finishVs(…, "online")`), `newRival(locale, last, game)` picks the level, each game scales its knob with `byBand(level, [...])`
  (Medium = the old value; Street Football blends its AIL rows, `ailAt`; Goalkeeper already scaled with level).
- Tests (30 Nov 2026): the sims above; browser `/home/claude/tests/skill/ttt.py` (guest → Lv 1–8), `acct.py` + `take2.py` (pages dev 8790
  + tables 8788; seeds the tables Worker's local D1: 10 wins → Lv 31+, 10 losses → Lv 1–5, quick match and taking a challenge).

## Domain lock: copies of our files don't run (28 Nov 2026)
`isCopiedHost()` in `src/lib/copySeen.ts` = an http(s) page that isn't one of our hosts, a local run, or a translation/cache
proxy (`PROXY`: Google Translate serves us as `gamelake-com.translate.goog`; those readers play as normal and are not reported).
`CopyGuard` (in GameBody, inside GameOff) swaps the game for the "Play on GameLake" card (`embedBlockedStrings`) on a copy, in its
first effect (server render and hydration always show the game). Embeds are served from gamelake.com, so they are never locked.
The /api/copyseen endpoint drops proxy hosts too (old pages still report them). No source maps are published and the build
minifies everything; heavy obfuscation (string arrays, control-flow flattening) was left out on purpose: it would break the
speed budgets and the build-memory limit. Pages read through Google Translate (gamelake-com.translate.goog) used to crash ("Application error"): the proxy serves our scripts so a bare import("/gl/…") resolves against about:blank. transform.cjs now loads language files from `location.origin + "/gl/…"` (fixed 28 Nov 2026).
Test: `/home/claude/tests/lock/lock.py <page>` (out/ on 8791; copy, copy-embed,
translate, ours, local on phone + desktop).
Embeds wear the site's logo (28 Nov 2026, Shoaib: "embeds still show old logos"): the embed bar and its end-card line use
`LogoMark` + lowercase "gamelake" like the header (not the round-cropped `HopsBadge`), and the blocked-embed page and the
copy card show `/icon.svg` (the old play-button-and-waves mark is gone everywhere).

## Quit audit fixes (28–29 Nov 2026)
From Admin › Games (30 days) and a phone/desktop sweep of the 45 most opened games:
- Phones in page view: the game's bottom row sat under the fixed tab bar (390 × 844, no browser full screen = every iPhone).
  `src/lib/fitView.ts` (`keepGameInView`, started by PageTracker) scrolls the page after a tap in `[data-player]` so the game
  clears `[data-tabbar]` (never past the game's own top). A new home/tab-bar layout must keep `data-tabbar` on the bar.
- Start-card exits: start cards without `[data-gl-play]` carry `data-gl-menu` (Velvet title + pair card, Escape Room's case
  files, Hangman, Gomoku), so visit.ts marks a round left there as `menu`. Give any new own start card one of the two.
- `visitStage(game, stage)` (visit.ts): how far a round got, kept as its mode until a finish (Escape Room `c<n>:<flags>:<newest>`,
  Christmas Quiz `q<i>/<n>`, talk decks `card<i>/<n>`): Admin › Games › a game › Modes shows where quitters stop. Use it in
  long games (16 characters).
- PairStart: `onAlone` ("On your own? Read all the questions", decks open as a list) and `onWait`/`waitLabel` (Draw Together:
  draw here while the invite table waits; the shared round takes over when the partner sits). Pair-tile buttons take the
  tile's ink (`.pairTile .ghost.ghost`): the jar look's cream `.ghost` made 21 Questions' Play here blank.
- Christmas Quiz Timer On/Off (Off = practice, Daily always timed). Chess keeps an unfinished untimed game (`gl-chess-save`).
- Talk decks (29 Nov 2026): a visitor arriving from an assistant's answer or a search (`cameToRead` in CoupleTalk.tsx: referrer host
  or utm_source) opens straight on the question list, headed "All n questions" + "Play it as a game with your partner"; 10
  questions seen in the list (IntersectionObserver) records the deck as finished, quietly (no end card), once.
- Christmas Quiz "Read aloud" (side card `host`, mode `host`): the host reads a question, Show the answer, Next; See all
  questions lists them with answers; Print portals a copy under <body> (`data-gl-print-me`) and sets html `data-gl-print`
  (print rule in globals.css). Reading to the end, See all or Print records `xmasquiz-host` as practice.
- Question of the day (29 Nov 2026): every talk and guess deck's start card (VelvetTitle `today`) and the reader list show one card
  of that deck a day (`DailyQuestion.tsx`, `dailyCard`: shuffled walk per lap, the player's own day, nothing on the server render),
  with "A new one in …" and Remind me (the 9 am push, opening the deck's page). ComeBack says "A new question of the day tomorrow"
  on the decks' end cards.
- The 9 am reminder turned on from a couples deck (its question of the day or its end card) says "Today's question for you two" with
  the deck's name and opens that deck (`enablePush(locale, url, { deck })` stores `kind: "question"` + the name in the gl-push cache;
  `QUESTION` in public/sw.js, 12 locales). Turning it on anywhere else switches it back to the daily puzzles.
- Christmas page: a third button "Read the quiz aloud to your group" opens the quiz at `#host` (Read aloud at once; RoomFrame's
  `linkedIn` skips the start card for `#host`).
- Escape Room: Play solo / Play online pressed before the page knows whether the table server answers (`table.available` null,
  the first 1–2 s on a slow phone, and every press replayed by earlyTap) used to say "Online play isn't available" and drop the
  press; `begin()` now keeps it and runs it when the answer comes.
- Tests (outside the repo, /home/claude/tests/quit): `scan.py ph|pc` (start-card button contrast by pixel diff), `fit.py`
  (controls under the tab bar, iPhone profile), `t_pair.py`, `t_draw.py` (pages dev 8790 + tables 8788), `t_xq_chess.py`.

## Crossword "Highlighter" (29 Nov 2026)
Shoaib approved look C "Highlighter" of the canvas https://claude.ai/artifact/Fh7mFriaKPRwMPmfQRsGhA (start, invite, game, menu and end screens,
phone and desktop; build exactly as shown) and asked for a standalone game whose grid is ALWAYS full, Easy to Hard; only the words decide
the difficulty. `src/games/crossword/CrosswordFull.tsx` (+ `full.module.css`, `fullStrings.ts` in 12 languages, `grid.ts`) replaced the old
Morning Paper game for every page except the Christmas and Valentine variants (they still use `Crossword.tsx`; GameSwitch picks).
- Grids: every one is a 9 × 9 square with symmetric black squares where every white square sits in an across AND a down word. They are
  GENERATED offline, never at runtime: `src/games/crossword/lib/<l>.json` = `{easy, medium, hard: [81-char codes, "#" = black], clues}`
  (50 per difficulty; ja, ko and tr 30 (Shoaib's pick), pl 36–45). `loadLibrary(locale)` imports one language. Easy = common words, Medium = a wider
  list, Hard = rarer words first. Daily = today's Medium grid (`todayIndex`, shuffled walk per lap from `DAILY_FROM` 2026-12-01).
- The filler and its word lists live outside the repo: `/home/claude/tools/cw2/` (`fill.py`: templates + backtracking, reuse spreading;
  `build_lib.py <l> [e m h] [seed] [--patch] [--strict]`: words from wordchain's lists + the crossword/arrow-word banks + `clues/<l>.tsv`
  (WORD<TAB>clue, "-" bans a word) − `stop/<l>.txt`; `trim.py <l> <n>` keeps the n grids per difficulty that need the fewest new clues;
  `export.py <l>` writes the repo file and fails on an unclued word or an answer inside its clue). Rules learned: English is filtered
  against GCIDE; pl nl sv tr it drop words more common in English (wordfreq); tr drops inflected forms; ja plays katakana words of
  3–5 (small kana count as big, blacks 30–42%), ko Hangul syllables 2–4 (blacks 40–52%). Every grid word must have a clue written for
  GameLake: no answer inside its clue, content rules applied (no pork, Israel, gambling, alcohol, sexual or slur words, no names).
  The tools (cw2 with its clue files, stop lists, the cover/clip/article scripts under `articles_cover/`) are backed up on Shoaib's
  PC as `Documents\GameLake\backups\tools\cw2-tools-2026-11-29.zip` (unzip into /home/claude/tools); zip a new one when you change them.
- Online 2: live plugin `tables/src/plugins/crossword.ts` (imports all 12 libraries): `mode` challenge (each seat its own letters, the
  table counts right squares, first fully right grid wins; Hops fills a square every 5–8 s unless `hops` "0") or together (one shared
  grid, cursors relayed, winner "draw"); messages `{go:1}`, `{l:[i, ch]}`, `{c:i}`, `{k:1}`.
- Saves `gl-cw9-save-<l>`, solved `gl-cw9-solved-<l>-<d>`, settings `gl-cw9-set` (skip filled, jump, show mistakes, timer), pick
  `gl-cw9-pick`, best times `gl-cw9-best-<d>`; boards `crossword-easy|medium|hard` + daily (score: base by difficulty + time bonus − revealed letters). Fonts Instrument Serif + Schibsted Grotesk
  self-hosted (`/fonts/crossword.css`).
- The Christmas and Valentine pages still run the old game (`Crossword.tsx`, `CrosswordSwitch` loads one or the other): Shoaib left
  them as they are (29 Nov 2026: hardly played or searched). Don't revamp them unless he asks.
- Cover = a real Medium grid of the English library drawn in the Highlighter look by `/home/claude/tools/cw2/articles_cover/cover/gen.py
  <grid index> <letters typed>` (38 4 now; covers.js `crosswordN` is the old newspaper art, not used). The guide diagram kind `crossword`
  draws the same look (GridDiagrams.tsx; `blocks` is ignored now, "#" is always a black square); the articles' "GameLake's crossword"
  section (how-to-do-a-crossword-puzzle, 10 languages) is written by `articles_cover/apply.py` from `texts.py`.
- Home hover clip `public/previews/crossword.mp4` = the real game being typed (`articles_cover/preview/rec.py`: out/ on 8791,
  frames of the grid while it types the across answers, then ffmpeg to 4 s 360²).

## General Knowledge Quiz (30 Nov 2026)
`src/games/gkquiz/` (id `gkquiz`; en /games/general-knowledge-quiz/, slugs on each market's head term in games.ts with the Ahrefs numbers;
`indexIn` en fr de es tr it pt ja pl nl, sv and ko under 900). Look B "Pocket Encyclopedia" of the approved canvas "General Knowledge Quiz:
looks and screens" (https://claude.ai/artifact/B8W2YG71rb9WUnMFiMUoUu): off-white paper #f4f1ea, black Fraunces type, a colour stripe per topic
(`CAT_COLOR`), ruled answer rows with lettered circles, three columns on wide frames (`@container gk (min-width: 860px) and
(min-aspect-ratio: 6/5)`). Own frame, no music, own paper sounds (`audio.ts` `gkSfx`), upright only (`UPRIGHT`).
- Bank: 200 questions in the SAME order in all 12 languages (`bank/<l>.json`, rows [question, right, wrong ×3, fact], 25 per topic in
  `CATS` order: science history geography art sport nature food space), written for GameLake, universal (no word-play questions), content
  rules applied. Built by `/home/claude/tools/gk/build.py <repo>/src/games/gkquiz/bank` from `tools/gk/bank/<l>.py` (checks 200 × 6, four
  distinct answers, a content scan). Same order everywhere = friends in different languages race the same questions; the table needs no text.
  Changing a row's place changes every daily: only with a new `DAILY_FROM`.
- `engine.ts` (pure, shared with the table): `dailyRound(day)` (shuffled walk per lap from `DAILY_FROM` 2026-12-01), `seededRound` (≤ 2 a
  topic), answer order `o` per question from the seed, `points` 100 + up to 50 for speed in `Q_MS` 15 s (a hinted answer half), `crossOut`
  (Hops' hint: two wrong answers, once per daily or practice round, never in a match), `botAnswer` (the rival's chance per topic), `gkScore`.
- Modes: Daily (one go; a question is saved as a miss the moment it shows, so leaving to look it up doesn't help; `gl-gkquiz-daily-<day>`,
  board `gkquiz-daily`), Practice (`gkquiz-medium`, practice), PLAY A MATCH (persona rival `newRival`, Online board via `browserOnline`),
  Play a friend = race plugin `tables/src/plugins/gkquiz.ts` (score race 200 s; `pub` = the questions and their order, the browser sends
  `{i, pick}`, ≥ 600 ms apart, the next question's clock starts `SHOW_MS` 3000 after an answer = the page's `REVEAL_MS`). Known trade-off: the
  answer order is public, so a modified page could read which is right.
- Quiz hub: QUIZ_IDS + kind `trivia` (new first chip after Daily in quizPage.ts, 12 languages); the wall keeps 9 tiles (xmasquiz-emoji left
  the wall) and the New Year card only shows when the quiz count is odd. Cover drawn by `/home/claude/tools/gk/cover/` (_gkcover.html + shot.py,
  served from public/ for the fonts). Guide how-to-play-general-knowledge-quiz (en), page guides in 12 (`/home/claude/tools/gk/guides.py`,
  `splice.py`). Test hook `window.__gk` with `__GL_TEST__`.
- SEO (Ahrefs, Wojciech workspace, 30 Nov 2026): the question-list searches go to the guide `general-knowledge-questions` (40 questions with
  answers, written for the page and checked to be NOT in the bank, so it never spoils a daily), in en es tr it de fr nl pt ja, generated by
  `/home/claude/tools/gk/qa/gen.py <repo>` from `qs.py`: UK general knowledge questions 65K KD 1, ES preguntas de cultura general 18K KD 1,
  TR genel kültür soruları 18K KD 0 (+ ve cevapları 1.1K), DE quizfragen 24K KD 6 / 100 quizfragen mit antworten 11K KD 0, IT domande di
  cultura generale 5.6K KD 0, FR 20 questions de culture générale avec réponse 7.4K KD 0, NL algemene kennis vragen 6.9K KD 0, BR perguntas
  de conhecimentos gerais 7.8K KD 17, JP 常識クイズ 6.8K KD 0 + 一般常識クイズ 6.3K KD 0 (the game holds 雑学クイズ 7.0K KD 0). No pl guide (only
  game-intent terms: quizy wiedzy ogólnej najnowsze 7.8K KD 0, now in the pl title). A new guide question must be checked against the bank.
- TO DO: ask Shoaib, then request indexing in Search Console (built-in browser) for the game page in its indexed languages and the
  guide in its 9 languages; Google takes only a handful of manual requests a day. (The "daily general knowledge quiz" description is done.)
- Tools backup (bank builder, guides, cover, question guide gen.py, tests): `Documents\GameLake\backups\tools\gk-tools-2026-11-30.zip`
  on Shoaib's PC; unzip into /home/claude (the workspace's tools/ and tests/ folders don't survive sessions).

## Health check fixes (3 Dec 2026)
From D1 `site_errors` (Admin › Errors). Sound: some privacy add-ons make `AudioBuffer.getChannelData` not a function (an
Android tablet crashed Fruit Merge, Duet and Color by Number on their first sound). Never call `buf.getChannelData(c)` directly:
use `channel(buf, c)` from `src/games/shared/channel.ts` (blank array then, that sound stays silent, the game goes on). Drift's
garage turntable: leaving it while `compileAsync` was still running freed the paint/brake materials three.js was checking
("reading 'isReady'"); `dispose()` now waits for the compile (`compiling`). Other games that call `compileAsync` and free
materials on leave should do the same. "Failed to load img/link" entries whose file loads fine are dropped connections or loads
mid-deploy, not missing files: check the URL before chasing them.

## Friends page redesign (3 Dec 2026)
Shoaib approved version A of the canvas "GameLake Friends page: improved" (https://claude.ai/artifact/H5Pn8TME48cGgPEfMJSCpP) with
the Door (option C) for codes; version 2 (streaks, league, feed) was turned down: don't bring it back unasked. No "friend link".
- `Together.tsx` + `friendsPage.module.css` (Abyss + Limint, capsule buttons, like Me) + words `src/lib/friendsPageStrings.ts`
  (12 locales). Computers: friends column (request card, Online now with "Playing Chess" + Join = challenge in that game, offline
  folded, People you played with) | For you (a friend's challenge: countdown ring, head-to-head record) / Jump into a game (4
  tiles, "Starts now" when someone waits, "Nobody in your game?" chips of your usual games) / Play again (Add friend for people met
  there). Phones: row of faces with status, the door, then one column. No friends yet: "Bring your friends" (username), people you
  played with, How it works. Signed out: blurred faces, sign-up card, the door (no account needed to join).
- The door `DoorCode.tsx` + `doorCode.module.css`: a ring fills a sixth per letter; at six it asks /rt/info and opens on the host's
  face ("Lina is waiting", game, seats left, Sit down). Container query on `.wrap` (never on the container itself). Only Friends
  uses it so far; home and the header pop-up keep JoinWithCode until the site-wide Limint release.
- Server: /rt/info returns `hat` and `left`; the inbox socket carries the game page (`?g=<id>`, tag `g:<id>`, `data-gl-game` on
  GameView's main) and /rt/online returns `playing` {id: game}; social GET returns `met` (played_with minus friends/blocked) and
  `h2h` (new D1 table, written by the tables Worker for rounds between exactly two accounts with a winner, kept 1 year, deleted with
  the account). Privacy page paragraph in 12 languages.
- Leaderboard podium: no crown coin (it showed LAST week's place beside this board's rank); flags sit above the avatar
  (`FramedAvatar coin={false}`).

## Site-wide Limint and capsule buttons (3 Dec 2026)
The site's brand colour is Limint #83ee80 (`--splash`, `--splash-text`; `--splash-press` #4fb84c, `--on-splash` #06140a), was
lime #c8f53b. Site pages' main and second buttons are capsules (border-radius 999px; overrides appended at the end of each
component's module.css) and flat (the 4 px "pop" shadows are gone). Games with their own look keep their colours; guide
diagrams that name a "lime" dot, the admin, reward art, avatar colours, kind colours, emails and embeds' own tokens were left.
Friends page: Rematch only after losing a one-on-one game, every other row says Play again; the waiting dots blink.

## Me redesign, release 1a: rewards art (3 Dec 2026)
Shoaib approved the canvas "GameLake: Me page in Limint" (https://claude.ai/artifact/JbSVwRgBEjxyMjTKw6HbEe; decisions in the project doc
claude/gamelake-me-redesign.md). Shipping in releases, look first: 1a rewards art (this), 1b the Me page itself in Abyss + Limint (#83ee80,
Me only; site-wide lime later in its own release), 2 the sheets (settings, notifications inbox, rewards) and unlock moments, 3 the new
features (streak shields, weekly chest, weekly rival, "while you were away", per-kind notifications, monthly recap, new title achievements).
- Avatars (`src/lib/avatarArt.ts`) are soft 3D clay drawings in a 120×120 box (radial-gradient bodies, specular highlights, blinking
  eyes, a contact shadow; edit the strings there); motion classes `gla3-*` in rewards.module.css. New: buzz (Lv 2), hoot (10, rare), bao (18, rare), comet (25, epic), blaze (30, legendary).
- Frames are thin metal rings (`.favOn` padding ~5.5% + `.bevel`), metal conic rings in FRAME_LOOK. New: stone (start), copper (3),
  circuit (11, rare, turns), crystal (17, epic, turns), cosmos = "Galaxy" (28, legendary: starry band, nebula haze, orbiting dots;
  id cosmos because the ball "galaxy" shares the names map). The crown frame (last week's top 3) is unchanged.
- Card backs carbon (9), scale "Dragon Scale" (wins-50), holo "Holo Foil" (26) in public/cards/backs/; balls chrome (14), lava (24).
- Five title/badge names lost their lake words in all 12 languages: Regular, Legend, Daily starter, Hard mode hero, Double digits.
- Release 1b (3 Dec 2026): Me wears Abyss + Limint (tokens set on `.page` in meNew.module.css, so only Me changes). The hero has the big
  Play button: your most recent daily not done today, else a daily you've never played, else the first not done; "Keep your n-day
  streak" in amber when the streak is 2+ and nothing is done today; all done = "New dailies in 5h 12m" to the hub. Reward Road (all
  sizes): the last level reward you got + the next 4, the next card fills from the bottom with its charge (`--charge`). Trophy cabinet:
  8 badges as `Medal`s (earned first, then the closest; metal from `MEDAL_TIER` in MyGames.tsx). Title plates are enamel with a metal
  rim by tier (`tt_*` in rewards.module.css; only Legendary shines). Me's bell takes `ring` (NoticeBell): red count, rings every 4 s.
- Release 2 (3 Dec 2026): Me's sheets wear Abyss + Limint (`Sheet look="abyss"`: `.scrimAbyss`/`.sheetAbyss` in me.module.css, a
  moving aurora edge, Limint switches, capsule buttons; Settings, Rewards and the bell's inbox pass it, other sheets unchanged).
  Settings = profile row (avatar, name, "Change your look" → Rewards), Nickname, Sound, Language, Notifications, privacy, saved
  games, supporter, sign-in, Account. Inbox: unread cards lit with a red dot, read ones faded, "You're all caught up" + Next daily.
  Unlock moments by tier (RewardUnlock, `unlockSfx.ts` chimes + vibrate): common toast, rare teal ring + sparks, epic violet
  flip-in, legendary full screen once a day (`gl-legend-day`; beam, flash, shake, spinning rise, two ray sets, embers, confetti,
  molten gold name), later legendary unlocks that day the shorter gold one; event prizes keep `big_x`. Reduced motion = still.
  Look at them without a site build: /tmp-free harness = esbuild@0.24 with `--loader:.module.css=local-css` and a tsconfig
  with `"jsx": "react-jsx"` (the repo's says preserve) rendering `<RewardUnlock items=…>`.
- Release 3a (3 Dec 2026): Me now follows the approved boards' LAYOUT, not just their colours (1b kept the old side-column
  layout; Shoaib caught it). `MyGames.tsx` + `meStage.module.css` (meNew.module.css still holds shared bits): a stage (big
  avatar on a platform with a dashed orbit and a level ring, title, giant name, XP bar to the next road reward, streak /
  weekly rank / trophies chips, the big Play + 8 daily dots), Reward Road as 8 tall cards (tier, lit / charging / locked,
  pills, flowing segments), then two columns: Today's quests + Weekly chest (+ Starter quests for new players) | Today
  (week strip, streak shields) + trophy shelf + Your bests; then the compact event card, Jump back in, Try something new.
  Phones stack in one column (CSS `order`: starter, Today, quests, chest, trophies, bests). Words `src/lib/meQuestStrings.ts`.
  - Logic `src/games/shared/chest.ts`: today's quests (`QUESTS` play 3 dailies 60 XP, win online 80, beat a best 100;
    `QUEST_BONUS` 150 for all three; profile `dq`), the weekly chest (`CHEST_GOALS` 5 online wins, 2 new games, 20 dailies;
    `CHEST_XP` 250, every 4th chest gifts the next card back or frame on the road via `ach["gift:…"]`; profile `wk`, `ch`),
    personal bests (`pb`: key → [day set, last score]; close = last within 10%). Streak shields in dailies.ts: a perfect day
    earns one (max `SHIELD_MAX` 2, `she` = day earned), `markDaily` spends one per missed day (`shd` = saved days),
    `currentStreak` keeps a streak alive while shields can still cover the gap. All merged across devices in absorbProgress.
  - Day masks are 52-bit numbers now (`orMask`, `andMask`, `hasBits`; never `|`/`&` on them): until this release `bitOf`
    dropped bits past 30, so River Crossing (DAILY_BITS index 37) never counted and no perfect day was possible.
  - Crown frame B: last week's place travels as `crown: 1|2|3` from `ranks`; `frameOf` gives crown / crown2 / crown3,
    drawn as an SVG crown + rank coin in gold, silver or bronze (Flair.tsx `CrownArt`, `.fxCrown[data-place]`).
  - States: guest card with Google / Discord / username buttons, offline card listing saved games, all-done Today
    (Clean sweep + countdown; the hero Play switches to your most played game).
  - Still to come (3b): weekly rival, "While you were away", monthly recap, notifications by kind.
- Release 3b (3 Dec 2026), plus fixes after Shoaib compared Me with the boards:
  - Weekly rival (`MeMore.tsx` `RivalCard`; ranks `me.next` now carries the rival's hat, level, country): "Your first
    rival" with n of 3 online games until `counts.on` reaches 3, "You're #1" at the top. "Lina just beat your best" is
    NOT built (nothing tracks it yet): add it only with real server tracking.
  - "While you were away" (`AwayCard`): once after 24 h away (`gl-me-seen`), rank change, friend requests, a reward
    close by; hidden when empty. The rank chip shows ▲/▼ places since the first place Me saw this week (`gl-me-rank0`).
  - Monthly recap (`month.ts`: profile `mo` this month, `mp` last; `RecapCard` days 1–7, canvas 1080×1920, Share/Save).
  - Notifications: the approved Settings board's four kinds (push_subs.off bits: 1 daily, 2 challenges and rematches,
    8 streak about to end, 16 rewards unlocked; `KIND_BIT` in server/social.ts = `PUSH_KINDS` in src/lib/push.ts). The
    tables cron sends the 8 pm streak note (`sendStreakNotes`: streak ≥ 2, no daily today, no shield; `streak_day`
    once a day) and last week's crowns once a week (`crownNotes`, settings `crown_noted`).
  - Inbox (NoticeBell, the approved Notifications board): tabs All/Friends/Rewards/News, Mark all read, challenges and
    crowns from `push_notes` (now always written for accounts, with `who`/`game`, kept 30 days; GET `social/inbox`),
    friend requests (Accept/Decline), rewards this device saw unlocked (`src/lib/inbox.ts` `rewardLog`), the running
    event and site news. Read/dismissed on this device (`gl-inbox-read`, `gl-inbox-hide`).
  - Titles are enamel plates in the tier's metal with dark letters (`tt_c/r/e/l`, only gold shines), 32 px on Me.
  - The Abyss runs edge to edge (`.page::before`, aurora 100vw with a fading mask); the avatar bob and rings are on
    their own layer (`will-change`), with the platform rim, twinkles and pulsing Level badge from the board.
- Round 2 (3 Dec 2026, Shoaib approved the canvas "GameLake Me: fixes round 2", https://claude.ai/artifact/4aB4tGBcLTgub6bmGZJFMH):
  - Avatar jerk: React 19 writes `dangerouslySetInnerHTML` again whenever the object is new, so every re-render
    (Me's 1 s clock) replaced the avatar SVG and restarted its float. FramedAvatar memoises `{ __html }` (keep it so,
    and do the same for any animated injected SVG). The float/bob/shadow share one 3.6 s clock with `transform-box:
    fill-box`; Me's stage has no bob of its own. Check: /home/claude/tests/me4/motion3.py (node swaps must be 1).
  - Titles are "B · gradient tags" (rewards.module.css `.tt_c/r/e/l`, `--ta/--tb/--tx/--te`, a diamond in the
    letters' colour); trophies have ONE name everywhere ("Trophies", 12 locales; trophy room = AchievementsGrid with
    Medal, `bare` under a page's own heading; toast with Wear title; words that only those load: trophyStrings.ts).
  - Notifications drop from the bell on a computer (≥ 720 px, `.pop`), a sheet on a phone; one picture per kind,
    New / Earlier, the cog sends `gl-open-settings` (MyGames opens Settings on `notify`). Empty state names the next daily.
  - Settings: menu + one section on a computer (`Sheet wide`, ≥ 760 px), list then one section on a phone (`Section`).
  - Rival beat: ranks `me.next.beat` = the rival's newest best this week topping yours on a score board
    (`rivalBeat` in functions/api); shown on the rival card and in the inbox (`gl-rival-seen`, privacy page 12 languages).
  - Me's backdrop is clipped at the page's top (`clip-path` on `.page`): it covered the site header's search on phones.
- One card for Me and Friends (3 Dec 2026, Shoaib approved the canvas https://claude.ai/artifact/YCaCXYXXp3oWXbLxGLkNzB):
  gradient #0b0f1d → #06080f, 1 px #1c2638 line, 20 px corners, padding 18 (16 on phones), shadow 0 20px 60px rgba(0,0,0,.45).
  Only one card a page has the moving aurora edge (Me: Today's quests `.featured`; Friends: For you), plus Me's chest when ready
  (gold). Friends' Jump into a game is one card: covers with the name on them, a waiting pill, Play / Post one capsules (nowrap),
  "Nobody in your game?" under a line. The header's "Have a code?" pop-up and the friends games page use `DoorCode`
  (JoinWithCode is gone). Me and Friends are both 1180 px wide. Sheets with `look="abyss"` wear the plain shared card
  (no glowing edge). Add friend (approved mockup on the same canvas): Sheet `small` (× floats in the corner), one capsule
  field with @ and Send inside, only the format checked (never whether a name exists), quick add from `met`, your own
  username with Copy, a "Request sent" screen.
- Chest prizes (3 Dec 2026, Shoaib approved: show the prize, open it as an event, real prizes, any tier by progress):
  `chest.ts` fixes each chest's prize the first time Me shows it (`fixPrizes`; `dq.p` 3 prizes, `wk.p` 1; merged across
  devices): quest 1 a streak shield, quest 2 the next common reward on the level road, quest 3 the next rare/epic (then
  legendary); the weekly chest the running event's next prize, else rare / epic every 2nd / legendary every 4th; "x" = double
  XP when nothing is left. Prizes are catalogue rewards given early (`gift:` in ach), never random, never sold. Each chest
  shows its prize as a peek and an "Inside:" line; opening plays `ChestOpen.tsx` (shake, lid, rays in the tier's colour,
  Collect / Use). New chest-only art needs a mockup first. Me's friends count is the bell's red badge.
  The header's and tab bar's friends count are that red too (#e5304f, `.frBadge`).
- Game pages' first scripts (3 Dec 2026, Lantern Night and Yut Nori went over the budget after the Me releases): the rewards'
  words in 12 languages and the unlock moment no longer load with every game. GameShell lazy-loads `RewardUnlock` (only when
  a round unlocked something; the list is `newRewards.ts`) and reads names/"Level n" through `useRewardsWords(locale)`
  (`src/lib/rewardsWordsLazy.ts`, null until loaded; `nextHatGoal(profile, words)`); Online's seat titles and locked emotes
  do the same. Shared game code must not import `rewardsStrings` statically (median game page 417 → 402 KB).
- Chest-only rewards mockup (canvas https://claude.ai/artifact/YCaCXYXXp3oWXbLxGLkNzB, boards ChestRewards / ChestRewardsPhone):
  12 looks, 3 a tier (frame, avatar, game skin); the legendary frame is Rose Garland (Shoaib: something feminine instead of
  Phoenix). Built 3 Dec 2026 (approved): `unlock: { chest: true }` in rewards.ts (owned only through the chest's `gift:`), ids
  ribbon/sprout/linen (c), tide/moth/marble (r), spectrum/nimbus/glass (e), garland/lumen/goldleaf (l). The mockup's "Prism"
  frame is Spectrum (a Prism card back already existed); its "Rose Garland" id is `garland` (`rose` is the level-6 frame).
  Quest chest 2 = next chest-only common, quest 3 = next chest-only rare, the weekly chest's epic/legendary weeks the next
  chest-only of that tier; then the level road as before (`nextChestOnly` in chest.ts). Garland's roses = public/rewards/garland.svg
  (`.fxGarland`), avatars in avatarArt.ts (`gla3-moth`, `gla3-zap`), backs linen/glass/goldleaf.svg. "Chest-only" tag in the
  Rewards sheet and after the prize on Me; the chest overlay counts "n/12". Names in 12 languages (rewardsStrings).

## Service worker re-checks (4 Dec 2026)
Saved pictures, fonts and 3D files (fixed names) are shown from the worker's cache and re-checked at most every
12 h (`RECHECK_MS` in public/sw.js; copies are saved with `x-gl-at`, Cloudflare's Date header is the edge's fetch time).
Before, every visit re-fetched every one in the background (~80 covers per home visit). A changed cover can take
up to 12 h to show for returning visitors.

## Loading speed: CSS and background fetches (4 Dec 2026)
Measured on a phone profile (390 × 844, 9 Mbps, 80 ms, CPU ×4), first 4 s of a game page:
- `experimental.cssChunking: false` in next.config.ts. Next's default merged CSS modules across pages into ~100 KB bundles, so
  Sudoku's page loaded 14 style files (~105 KB gzip) with the couples frame, Me, the Christmas page, Machiavelli, Burraco…; now
  10 files (~62 KB gzip), first paint ~15–25% sooner. Checked: every page (230, pc + phone) screenshot-diffed against the old
  build and clicking between games in the site (CSS order) matched. Don't turn it back on. To see what a page's CSS holds:
  class names are prefixed `<module>_<class>__hash` in out/_next/static/css.
- Background fetches wait for the page (`settled` in src/lib/navWarm.ts: the load event + idle, game pages 4 s more): links on
  screen (`watchVisible`) and the game-page frame (`warmShared`, NavProgress). Game pages now load ~38 script files and ~1.1 MB
  (raw) in their first seconds instead of ~65 and ~2.2 MB. Hover/touch warming (`warmGame`, IntentLink) is unchanged.
- "Have a code?" on phones (HeaderCodePop): the sheet rests on the keyboard (`--kb` from visualViewport; phones shrink only
  the visual viewport, so a fixed bottom sheet sat behind the keyboard). While the keyboard is up, a tap on the dim or a swipe
  down only puts the keyboard away (`useSwipeDown`'s new `stay` argument); the next one closes the box. DoorCode inline (Friends)
  scrolls itself above the keyboard on focus (`keepInView`).
- Still to do (proposed to Shoaib): fewer script files on game pages, home cover sizes / lazy covers, Pool's room models after
  the first shot, real-device timings in the admin (privacy page in 12 languages).

## Security audit fixes (4 Dec 2026)
From an audit of the code, git history, D1 and the Cloudflare account (nothing malicious found; no secrets ever committed).
- Owner names are reserved: owner rights come from the username alone (`ADMIN_USERNAMES`), so `isOwnerName` (server/staff.ts)
  is checked on register, the "Pick your player name" change, the name-free check and Google/Discord's auto usernames
  (`freeUsername(db, raw, owners)`). Any new way of setting a username must check it too.
- Sessions expire: an account's sign-in lasts `ACCOUNT_SESSION_S` (180 days) in every session lookup (functions/api
  `currentUser`, functions/rt `me`, functions/admin middleware: `AND (u.username IS NULL OR s.created_at > ?)` with
  `sessionCutoff()`); guests keep theirs (their session is their progress). Team rights need a session younger than
  `STAFF_SESSION_S` (30 days): `staffFor` takes the asking session's `sess_at`. Register restarts the session's clock.
- Local tests that need an owner (`--binding ADMIN_USERNAMES=qaowner`): register can't take that name now; register another
  name and rename it in the local D1 (`UPDATE users SET username = 'qaowner' …`), then sign in.
- Player emails (list, search, account page) only for the `accounts` permission; moderators see sign-in kinds, not addresses.
- Staff add / change / remove are written to `admin_log` (`staff:add|change|remove`).
- Framing locked again (X-Frame-Options SAMEORIGIN + frame-ancestors 'self'; LaunchBuff's allowance ended). /embed/* detaches both.
