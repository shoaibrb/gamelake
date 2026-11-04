# Translating a strategy guide

English guides in `en/<slug>.ts` are the source. A translation is one typed file per guide
and language; pages, hreflang, sitemap, footer links, game-page lists and the language
switcher pick it up automatically. Worked examples: `es/how-to-play-dominoes.ts` and
`es/how-to-win-tic-tac-toe.ts`.

## 1. Create the file

`src/content/articles/<locale>/<english-slug>.ts` (locale: `es`, `pt`, `tr`, `fr`, `de`).
Start from a copy of the English file, then:

```ts
import type { TranslatedArticle } from "../types";

const article: TranslatedArticle = {
  source: "how-to-play-dominoes",   // English slug = the file name. Never translated.
  slug: "como-jugar-domino",        // localized URL slug (rules below)
  game: "dominoes",                 // same game id as the English file
  title: "…",                       // H1, in the language's natural search phrasing
  seoTitle: "… | GameLake",         // ≤ 60 characters, ends with " | GameLake"
  description: "…",                 // ≤ 155 characters
  published: "YYYY-MM-DD",          // the day the translation is published
  updated: "YYYY-MM-DD",
  answer: "…", sections: [ … ], faq: [ … ],
  related: [ … ],                   // ENGLISH slugs, same list as the English file
};

export default article;
```

## 2. Register it

Add an import and an entry in `src/content/articles/<locale>/index.ts` (order doesn't
matter; pages follow the English order). Touch only your locale's index.

## 3. Slug rules

- Lower-case ASCII words joined by `-`: no accents (`como-jugar-domino`, not `cómo-jugar-dominó`),
  no `ı`, `ß`, `ç`, apostrophes or spaces.
- Match the main search phrase in that language ("como jugar domino", "domino nasil oynanir",
  "domino spielregeln"…), 2–6 words. Unique within the locale.
- Never a trademark (see CLAUDE.md rule 7): "4 en raya", not "Conecta 4".
- The URL becomes `/<locale>/<segment>/<slug>/`, segments are defined once in
  `guidesSegment` (`src/lib/guides.ts`): es `guias`, pt `guias`, tr `rehberler`, fr `guides`, de `ratgeber`.

## 4. What must stay identical to English

- Facts, numbers, rules, game settings, and the order/number of sections, blocks, list items and FAQ entries.
- Every `diagram` / `diagrams` spec: `kind`, positions, cells, tiles, highlights — copy them verbatim.
  Only `alt`, `caption` and text fields inside the spec (e.g. `handLabel`, Reversi `labels`,
  Nonogram `rowClues` when they are words) are translated.
- `game`, `source`, `related`.

Localize sensibly: idiomatic wording for searchers in that language (Spanish "cómo jugar dominó",
not a word-for-word "cómo jugar dominós"), local names of the game (you may mention regional
names once), and the in-game labels exactly as the game shows them in that language (look in
`src/games/<id>/strings.ts`, `src/games/minesweeper/strings.ts` for Easy/Medium/Hard/Teach me,
and `src/content/guides/<locale>.ts`). Hops keeps his name. Use the same register as the site
(`tú` in es, `você` in pt, `sen` in tr, `vous` in fr, `du` in de) and avoid strongly regional words.

## 5. Text markup and links

Inline text supports `**bold**` and `[text](/path/)` only. Rewrite every link to the page in
your language:

- Game pages: `/<locale>/<gamesSegment>/<game slug>/` from `src/lib/games.ts`
  (e.g. `/games/dominoes/` → `/es/juegos/domino/`, `/de/spiele/domino-spiel/`).
- Other guides: the translated guide if it exists in your language, else keep the English
  `/guides/<slug>/` link.

The build fails if a link points to a page that doesn't exist.

## 6. Diagram words

Diagrams draw fixed words (Solitaire pile names, Checkers side labels, Jigsaw piece kinds)
from `src/components/diagrams/strings.ts`, already in all six languages. Card ranks/suits stay.
If you find English text drawn inside a diagram that is neither in the spec nor in
`strings.ts`, add it to `strings.ts` for all six languages and pass it into the diagram
component in `Diagram.tsx` (never hard-code text there). Check that longer words still fit.

## 7. Related guides

`related` keeps English slugs. On the page each one links to the same-language translation
when it exists; otherwise it links to the English guide, labelled "(en inglés)" etc.

## 8. Checks

```
npx tsc --noEmit && npm run lint && npm run build
```

`next build` runs `validateTranslations()` (in `src/lib/guides.ts`): unknown `source`,
mismatched `game`, bad or duplicate slugs, unknown `related` slugs and broken internal
links all fail the build with the file name. Then serve `out/` and open
`/<locale>/<segment>/<slug>/` on a 390×844 phone and on desktop: no horizontal scroll,
diagrams readable, the language switcher goes to the English guide and back, the game page
`/<locale>/<gamesSegment>/<game slug>/` lists the guide, and `out/sitemap.xml` has the URL
with hreflang alternates.
