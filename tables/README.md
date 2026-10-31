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

1. Add the id to `TABLE_GAMES` in `src/games/shared/tableProtocol.ts` and its state to `TableView`.
2. Handle its messages in `Table.webSocketMessage` (server checks the rules; import the game's engine).
3. In the game component: `useTable({ game, locale, … })`, an `online` mode, `<OnlineOverlay>` as the
   overlay and `<OnlineBar>` below the board. 4 in a Row is the reference.
