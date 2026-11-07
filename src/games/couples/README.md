# Couples question games

One engine, many decks. A deck is **data**: three files in `decks/` plus a cover. Two kinds:

- **guess** (`CoupleGuess`): both answer privately, then each guesses the other's answer, then the reveal. Answers are 2 to 4
  options. Decks whose answers never change (Red Flag / Green Flag) give the labels once in `meta.opts` and an item is just
  its prompt. Otherwise an item is `[prompt, answer A, answer B, (C, D)]`.
- **talk** (`CoupleTalk`): one card at a time, read aloud, both answer out loud. An item is `[text]`.

Same phone and online (invite link only, `friendsOnly`) work for both: the table plugin is `tables/src/plugins/couples.ts`
(one factory per kind); nothing to write per game.

## Files of a deck `<id>`
| File | What |
|---|---|
| `decks/<id>.meta.ts` | `export const <id>: DeckMeta`: names, slugs, blurb, quickstart, intro, hint, packs, rounds, scene. See `redgreen.meta.ts` (guess) and `fallinlove.meta.ts` (talk, fixed order). |
| `decks/<id>.items.ts` | `export const ITEMS: Item[]`: cards in all six languages (`t: { en, es, pt, tr, fr, de }`, same array length in each). |
| `decks/<id>.guide.ts` | `export const GUIDE: Record<Locale, DeckGuide>`: the text under the game (intro, howTo, tips, faq). |
| `scripts/covers/couples/<id>.js` | The cover, drawn as SVG (`(window.COUPLE_COVERS ||= {}).<id> = function () {…}`), rendered to `public/covers/<id>.webp`. |

Then it is registered in: `decks.ts` (DECKS), `registry.ts`-side `serverDecks.ts` (the Worker), `src/content/guides/couples.ts`.
Everything else (game list, genre, scene, quick-start card, online options and pack names) is derived from the meta.
`npx tsx scripts/couples/check.ts <id>` checks a deck's files.

## Rules
- Tone: warm, positive, connecting. Curious, never shaming, no "winners". Playful is welcome; sweet is the ceiling for
  flirty content (no explicit sex). Inclusive: "partner", no assumptions about gender, orientation, kids, religion or marriage.
- Pack ids are `<xx>_<name>` and unique across all decks (they appear in invite links and the online pills).
- Never use trademarked names in names or slugs.
- Cards are short: guess prompts under about 80 characters, answers under 28; talk cards under about 140.
- Never reorder an existing deck's items once live (nothing is saved by index, but keep it stable anyway); append.
