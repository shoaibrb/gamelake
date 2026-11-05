# GameLake tables (online seats)

The table server for online play: 4 in a Row against another person, and the Crossword race.
It's a small Cloudflare Worker with two Durable Object classes:

- `Table`: one per table. Holds the seats, checks every move, runs the turn clock, decides the winner,
  and talks to both players over WebSockets.
- `Lobby`: one per game (per language for crossword races). Pairs up quick-match players.

The site reaches them through `functions/rt/[[path]].ts`. Until the bindings below exist, `/rt/status`
reports offline and the games simply don't show the Online / Race buttons.

## One-time setup (Cloudflare dashboard)

1. **Create the Worker from this repo.** Workers & Pages → Create → Import a repository → `shoaibrb/gamelake`.
   - Project name: `gamelake-tables`
   - Root directory: `/` (leave as the repo root)
   - Build command: *(empty)*
   - Deploy command: `npx wrangler deploy -c tables/wrangler.toml`
   - Production branch: `main`

   After the first deploy, every push to `main` redeploys it.

2. **Bind it to the site.** Workers & Pages → the `gamelake` Pages project → Settings → Bindings → Add →
   Durable Object namespace, twice:
   - Variable name `TABLE` → Worker `gamelake-tables` → class `Table`
   - Variable name `LOBBY` → Worker `gamelake-tables` → class `Lobby`

   Then redeploy the Pages site (Deployments → latest → Retry deployment) so the bindings take effect.

That's all: open a game, the Online tab appears.

## Free plan limits

Durable Objects on the Workers Free plan allow 100,000 requests a day (each move, emote and connection counts).
A typical online game uses 40–60. If the limit is hit, online play stops until the daily reset at 00:00 UTC;
nothing is billed. The Workers Paid plan raises this a lot when traffic needs it.

## Develop locally

```bash
npx wrangler dev -c tables/wrangler.toml --port 8788          # the table server
npm run build && npx wrangler pages dev out --port 8790 \
  --d1 DB=gamelake-local \
  --do TABLE=Table@gamelake-tables --do LOBBY=Lobby@gamelake-tables
```

## Adding a game

Server (`tables/src/plugins/<id>.ts`, registered in `plugins/index.ts`):
- Turn games implement `TurnPlugin` (see `connect4.ts`): `init`, `turn`, `move` (return null for an
  illegal move), `result`, and `view(s, seat)`, which must hide anything that seat may not see
  (ships, hands). `turn` may return null while everyone acts at once (placing ships) with `pending`
  listing who still has to act. `bot` lets Hops play a seat: empty seats at a bigger table, and timeouts.
- Races implement `RacePlugin` (see `crossword.ts`): `setup` returns `pub` (what every player gets) and
  `secret` (answers that never leave the server). `act` handles a player's message and returns progress,
  a score, `done` (finished) or `out` (knocked out), and an optional private `reply`.
- Real-time games implement `LivePlugin` (see `pingpong.ts`): the table runs `tick` `hz` times a second
  while the round is on and sends each seat `snap` as a `live` message; player `live` messages go to
  `input` and are never saved or broadcast on their own (state is saved only when `tick` says something
  changed, e.g. a point). The browser gets them through `useTable({ onLive })`. Ping Pong's referee and
  its lag handling are in `src/games/pingpong/live.ts`.
- Turn games may also use the table's context (`ctx`: who Hops plays, the host's seat, the table's
  options and language; `init` also gets the previous round), `onTimeout` (their own rule for a seat that
  runs out of time, e.g. Hangman passes the word on) and `points` (round points added to the table score,
  instead of one per round won). See `hangman.ts`.
- Add the game's meta to `TABLE_GAMES` in `src/games/shared/tableProtocol.ts`. Settings the host picks
  when inviting (Chess: the time control) go in its `options`; quick match always plays the defaults,
  and the table checks every value (`checkOptions`).

Every table has a host: the person who made it, shown in the player list. The host starts a bigger table
early, starts the next round at a bigger table without waiting for everyone, changes the options between
games at a private table, and can hand the role to someone else ("Make host"). When the host leaves (or
Hops takes over their seat), the role moves to the next person round the table.

Browser (see `Connect4.tsx` for a turn game, `Crossword.tsx` for a race):
- `useTable({ game, locale, onNoOpponent, onEmote, onReply })`, then `useOnlineRound(...)` for the
  narration, end card and rematch; `useRaceClock` for races.
- An `online` (turn) or `race` mode via `onlineMode(...)`, `<OnlineOverlay game=…>` as the overlay
  (plus `<RaceCountdown>` for races), `<OnlineBar>` and, for races, `<RaceStrip>` below the board,
  and `<EmoteBubble>` over it.
- Honour `?table=CODE` on load (open that mode and `table.join(code)`).
