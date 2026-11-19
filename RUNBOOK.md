# GameLake: when something breaks

A short guide for the site owner and any developer. You do not need to read code to follow the first three steps.

## 1. One game is broken

Admin › **Health** › *Switch a game off*. Untick the game. Players then see "Back soon" with three other games
to play. The rest of the site keeps running, and embeds on other sites are left alone. It reaches players within
about a minute. Tick it again once the game is fixed.

Health also lists the errors players ran into, grouped and counted, with the devices they happened on. If you need
more detail, choose *Detailed logging* for that game for an hour. The next errors then come with the last steps the
player took.

## 2. The whole site went wrong after a release

Put the previous version back. It takes about a minute and changes no data:

1. Go to dash.cloudflare.com and sign in.
2. In the left menu open **Workers & Pages**, then the project **gamelake**.
3. Open the **Deployments** tab. Production releases are listed newest first, each with its time and a short note
   saying what changed.
4. Find the last one that worked (usually the one just below the newest). Click its **⋯** menu and choose
   **Rollback to this deployment**, then confirm.
5. Reload gamelake.com (pull down on a phone) and check.

The next change pushed to `main` goes live on top of the rollback. So get the problem fixed before anything else is
pushed.

Online play runs separately, on the worker **gamelake-tables**. If only online tables broke, open that worker in
Workers & Pages, go to **Deployments** (or **Versions**) and roll back to the previous version the same way.

## 3. Data looks wrong (scores, accounts, settings)

The database (D1 `gamelake-weur`, id `<gamelake-weur id>`, in Western Europe since the move of
<move date>) can be put back to any minute in the last 30 days. On the free Workers plan it's the last 7 days.
Its history starts at the move: for a time before it, the old database `gamelake` (Asia-Pacific) still has it
until it is deleted, 30 days after the move. This needs a developer's computer:

```
npx wrangler d1 time-travel info gamelake-weur                                  # current point, for safety
npx wrangler d1 time-travel restore gamelake-weur --timestamp=2026-11-17T08:00:00Z
```

A restore replaces everything written after that time, including new accounts and scores, so pick the time
carefully. The `info` output gives a bookmark that undoes the restore if needed.

Planned next: a weekly copy of the database on the owner's computer, in `Documents\GameLake\backups`.

## 4. The site doesn't open at all

- Check cloudflarestatus.com. If Cloudflare itself is down, wait.
- The domain is registered at Hostinger. Its nameservers must point to Cloudflare. Make sure the domain hasn't
  expired, and keep auto-renew on.
- If a release caused it, see step 2.

## Where everything lives

| What | Where |
|---|---|
| Code | GitHub, private repo `shoaibrb/gamelake` (`main` = live site) |
| Website hosting | Cloudflare Pages project `gamelake` (builds every push to `main`; other branches get preview links) |
| Online play | Cloudflare Worker `gamelake-tables` (Durable Objects) |
| Database | Cloudflare D1 `gamelake-weur` (Western Europe), bound as `DB` to the Pages project AND in `tables/wrangler.toml`: change both together (see `scripts/d1-move.md`). Old `gamelake` kept until <move date + 30 days> |
| Domain | Hostinger (DNS on Cloudflare) |
| Email | hello@gamelake.com, Cloudflare Email Routing to Gmail |
| How the code works | `CLAUDE.md` in the repo (detailed working notes), `tables/README.md` for online play |

## Keep the keys safe

Turn on two-factor sign-in for Cloudflare, GitHub, Hostinger and the Google account. Keep the recovery codes
printed or offline, outside those accounts. Losing one of these accounts is the one problem nothing in this guide
can fix.
