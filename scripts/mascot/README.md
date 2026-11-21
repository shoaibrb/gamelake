# Hops, the GameLake turtle

Hops changed from a frog to a turtle (decided by Shoaib, 5 Nov 2026). The name stays **Hops**: never "Hop", never translated. The joke is a turtle called Hops who doesn't hop.

## Character
- Dry, deadpan, a little smug, unbothered, good at board games. For all ages, adults and couples included: no baby-talk, blush or sparkles.
- Running joke: his slowness. Sample lines: "They call me Hops because I can… uhh." / "Hops? Really? What were my parents thinking…" / "Slow and steady. Told you." / "I'll be in my shell." / "A timer? Nobody mentioned a timer." / "I don't rage quit. I rage… retreat." / "Your turn. Take your time. I always do."
- **No frog anywhere:** no "frog", "ribbit" or "croak", no 🐸 (use 🐢), no hopping or lily-pad-leaping jokes, in all six languages.
- **Shelly the turtle is now Shelly the snail**; her token symbol is a spiral.
- **Covers don't show the mascot**; they show only the game.

## Files
- `hops_art.py`: the turtle in every mood and seasonal shell, as SVG (lime head #c8f53b, teal hexagon shell #1fd1c1). `hops_face_icon.py`: the app icon (his bored face on a lime tile, shell arch on top). `export_hops.py`: mood and seasonal parameters, plus SVG/PNG export for other uses.
- `hops_logo_faces.py`: Hops as the logo tile in each mood for inside the games (`public/hop/face-<mood>.svg`, shown by `HopFace`).
- `render.py` writes the site files: `public/hop/<mood>.webp` (idle, happy, think, win, lost, nervous; 512 px, transparent, cropped to the turtle) and `public/icon.svg`, `apple-icon.svg`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`. Run `python3 scripts/mascot/render.py` (needs Python Playwright and Pillow).
- `src/games/shared/Mascot.tsx` shows the poses. Its `HEAD` table (hat brim and eyewear positions) is measured in render.py's pose crop, so re-measure it if the art moves.
- `src/games/shared/hopsDraw.ts`: canvas drawings of Hops for games that draw him themselves (`drawHopsPeek`, `drawHopsTop`, `drawHopsKnob`). Use these instead of drawing your own.

## Status of the switch (branch `mascot-turtle`)
Done: poses, hats and motion, icons and header logo, Hops drawn in Ping Pong, Air Hockey, Whack-a-Mole, Space Rocks, Dino Run and Brick Breaker, Shelly's spiral symbol, mascot removed from covers, and 8 covers redrawn.

Still to do, after the current batch on `main` has shipped (it edits the same text files):
1. Rebase on the latest `origin/main`.
2. Words in all 6 locales: "Hops the frog" and other frog wording in guides, articles, `gameTitles`, `gameStrings`, `llms.txt`, legal pages, achievements ("Tough frog", "Big frog"), game strings (Word Search "frog eyes", Block Puzzle "frog-tastic", the online emote "🐸 Ribbit!"/"¡Croac!" etc., Brick Breaker "Laser frog" → "Laser turtle", Air Hockey's "lily pad" mallet lines), and "Shelly the turtle" → "Shelly the snail" (pt "o caracol", es "el caracol", fr "l'escargot", de "die Schnecke", tr "salyangoz"). Rewrite per language natively; mind grammatical gender (pt "a tartaruga", de "die Schildkröte"). Generic pond words (FROG in word lists, crossword clues, the pond category) can stay.
3. 🐸 → 🐢 in UI and share texts (GameShell, Online, Leaderboard, AdminPortal, accountStrings hat "none", achievements, daily share texts, `public/sw.js` push titles), and the low "frog croak" in `shared/sfx.ts`.
4. Find any frog added by the batch: `grep -rniE "frog|ribbit|croak|kurbağa|grenouille|frosch|\brana\b|\bsapo\b|🐸" src public functions`.
5. Ask Shoaib before changing the embed favicon (`src/app/(en)/embed/[id]/page.tsx` uses `/icon.svg`, so it already changed with the icon) and the logo in the embed bar (`EmbedFrame.tsx`).
6. Build, test (390×844 and desktop, a full game with Teach me), ship in one deploy, then update the logo on Peerlist, Product Hunt, AlternativeTo, SaaSHub, Uneed and LaunchBuff.
