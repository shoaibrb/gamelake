# GameLake — working notes

Poki-style browser games portal at gamelake.com. Next.js 15 static export on Cloudflare Pages
(Pages Functions in `functions/`, D1 bound as `DB`). Six locales: en, es, pt, tr, fr, de.
Site operator (legal pages): Escenders (escenders.com). Contact: hello@gamelake.com.

## Online tables
Live seats (4 in a Row online, Crossword race) run on the `gamelake-tables` Worker in `tables/` (Durable Objects,
bound to Pages as TABLE and LOBBY; site side in `functions/rt/`). Shared messages: `src/games/shared/tableProtocol.ts`;
client hook `useTable`, UI `Online.tsx`, strings `onlineStrings.ts`. See `tables/README.md` to add a game.

## Commits
Author every commit as `Shoaib Anjum <so.shoaibanjum@gmail.com>` with no Co-Authored-By or other trailers.

## Checklist for every new game
1. Engine + component + strings (all 6 locales) in `src/games/<id>/`, framed by `src/games/shared/GameShell.tsx`.
2. Register it: `src/lib/games.ts` (names/slugs per locale, category), `src/components/GameBody.tsx`,
   `src/lib/account.ts` (scoreGames/vsGames) and the API sets in `functions/api/[[path]].ts`.
   Games are embeddable by default (Embed button, `/embed/<id>/` with the GameLake bar); only
   third-party/distributor games set `embeddable: false`. Contributed games set `credit`.
   If it has a Daily mode: `daily: true` in games.ts, append the id to `DAILY_IDS` in
   `src/games/shared/dailies.ts`, and make it honour the `#daily` link from the Daily hub.
3. Cover + scene art in the lake/Hop style (`public/covers`, `public/scenes`), add the id to `coversAvailable`.
4. Page guide (intro, howTo, tips, faq) in `src/content/guides/{en,es,pt,tr,fr,de}.ts`.
   Its howTo steps also feed the first-time "How to play" card.
5. Harder games (logic, cards, tiles): add "Teach me" — highlight the move AND explain why in plain words
   (GameShell `lesson` prop). See Minesweeper's `teach()` for the pattern.
6. Keyword research (Ahrefs, US + the other locales): question / "how to win" / rules / history searches,
   low difficulty first. Write 2–4 strategy guides for the game under /guides, each with a direct answer in the
   first paragraph, lake-style diagrams, an FAQ with structured data, a "Play now" button and links to the game
   and related guides. Link the guides from the game page.
7. Avoid trademarked names in game names and URLs (e.g. "Sea Battle", not Battleship; "4 in a Row", not Connect 4).
   A brand may be mentioned once, neutrally, in body text. Old slugs get a 301 in `public/_redirects`.
8. Test on a 390×844 phone and desktop with Playwright (scripts outside the repo), including a full win.
