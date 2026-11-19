# Moving the database to Western Europe (Stage 3)

The D1 database `gamelake` was created from Pakistan, so its primary (the copy every write goes to) lives in
Asia-Pacific. A primary's place is fixed when the database is created, so moving it means: a new database
`gamelake-weur` in Western Europe, a copy of the data, and the site and the online server pointed at it.
Shoaib decided on Western Europe on 19 Nov 2026 (Europe is the biggest market; after Stage 2 US players read
from a nearby copy, so only their writes cross the Atlantic).

**Run it on a quiet night, after Stages 1 and 2 have run cleanly for a few days.** Players see about 15–20
minutes of "offline" play: games keep working on their device, but sign-in, leaderboards, saving to the account,
online tables and the admin are paused. Nothing they do in that time is lost: progress stays on the device and
is saved to the account once the site is back.

Everything below is done from a computer with the repo, signed in to the GameLake Cloudflare account
(`npx wrangler@4 login`, then `npx wrangler@4 whoami` must show that account).

Use **wrangler 4** for the database steps (`npx wrangler@4 …`, nothing to install in the repo). The repo's own
wrangler 3.114 mis-handled a large `--file` import in the local dry run; wrangler 4 did it cleanly.
The scripts take it from the `WRANGLER` variable:

```bash
export WRANGLER="npx wrangler@4"            # PowerShell: $env:WRANGLER = "npx wrangler@4"
```

The export file holds every account, password hash and email: keep it in `Documents\GameLake\backups\`,
never in the repo, and delete it with the old database after 30 days.

## Before the night

- [ ] Stage 1 and Stage 2 are on `main` and Admin › Health has shown nothing new for them for a few days.
- [ ] Nobody else will push to `main` during the move (each push queues a 4–5 minute Pages build; the move needs
      its own two builds to go through at once). Tell the other chats.
- [ ] The branch `stage3-switch` is up to date with `main` (`git rebase origin/main` on it if not). It holds the
      new `tables/wrangler.toml` binding, the RUNBOOK and CLAUDE.md changes, and nothing else.
- [ ] Note down how the Pages project binds the database now: Workers & Pages → **gamelake** → Settings →
      **Bindings**: variable `DB` → D1 `gamelake`, for Production (and Preview, if it is set there too).
- [ ] Read "If a check fails" at the end, so you know the way back before you start.

## 1. Create the new database (players notice nothing)

```bash
npx wrangler@4 d1 create gamelake-weur --location=weur
```

Copy the `database_id` it prints. Then confirm where the primary landed: a query reports which region answered.

```bash
npx wrangler@4 d1 execute gamelake-weur --remote --json --command "SELECT 1 AS ok"
```

In the JSON, `meta.served_by_region` must be `WEUR` and `meta.served_by_primary` `true`. The dashboard shows it
too (D1 → gamelake-weur → its location). If it landed anywhere else: delete it
(`npx wrangler@4 d1 delete gamelake-weur`) and stop here; a location hint is best effort, try another night.

Put the id into the switch commit (do not push yet):

```bash
git checkout stage3-switch
# tables/wrangler.toml: database_name = "gamelake-weur", database_id = "<the id>"  (replace the REPLACE-… placeholder)
# RUNBOOK.md: the same id where it says <gamelake-weur id>
git commit -am "Database: gamelake-weur (Western Europe) id"   # author Shoaib Anjum, as always
```

## 2. Pause (≈ 5 minutes to take effect) — write down the time: ________

The pause takes the database away from the website, so nothing can write to the old one while it is copied:
sign-ups, scores, profile saves, analytics, the admin. (Admin › Health's game switches can't do this: they hide
whole games, solo play too, and leave sign-ups and saves running.)

1. Workers & Pages → **gamelake** → Settings → **Bindings** → `DB` (D1 `gamelake`) → **Remove**. Production only
   is enough (previews have no online tables anyway); leave Preview as it is.
2. **Deployments** → the newest Production deployment → **⋯** → **Retry deployment**. Wait until it shows
   *Success* and is the live one (about 4–5 minutes).
3. Check that the pause is live:
   - https://gamelake.com/api/config answers `{"error":"accounts_offline"}`.
   - https://gamelake.com/rt/status answers `{"online":false}`.
   - A game page still loads and plays (on the phone too).
4. Wait **5 more minutes**: online tables that were already running finish and save their results (no new
   ones can start). The online server (`gamelake-tables`) still has the old database: its results, emails to
   hello@gamelake.com and its 15-minute cron keep writing there. Step 5 picks those up.

## 3. Export the old database

```bash
npx wrangler@4 d1 export gamelake --remote --output="%USERPROFILE%\OneDrive\Documents\GameLake\backups\gamelake-before-move.sql"
```

(On macOS/Linux use a path of your own outside the repo.) Check the file: it is several MB or more, starts with
`PRAGMA defer_foreign_keys` / `CREATE TABLE` lines and has `INSERT INTO` lines for `users` and `scores`. If the
export fails or times out, nothing has changed: go to "If a check fails" (before the switch).

## 4. Import into the new database

```bash
npx wrangler@4 d1 execute gamelake-weur --remote --file="%USERPROFILE%\OneDrive\Documents\GameLake\backups\gamelake-before-move.sql" -y
```

It prints the number of queries run and the database size at the end. Any error: stop, see "If a check fails".

## 5. Compare every table

```bash
node scripts/d1-move/compare.mjs gamelake gamelake-weur
```

It lists every table and index in both databases and the row count of each table, and ends with
`✓ Same tables, indexes and row counts.` (exit code 0). It only reads.

If it shows differences:

- **The old database has MORE rows** in tables the online server writes (`scores` from finished online games,
  `mail_threads`, `mail_messages`, `mail_files`, `mail_chunks`, `chat_log`, `chat_reports`, `settings`,
  `push_subs`, `indexnow_seen`): those arrived after the export. Copy their current rows across, then compare
  again:

  ```bash
  bash scripts/d1-move/catchup.sh gamelake gamelake-weur scores settings   # the tables that differed
  node scripts/d1-move/compare.mjs gamelake gamelake-weur
  ```

  `catchup.sh` re-exports just those tables and replaces rows with the same key in the new database; it refuses
  tables without a primary key. (On Windows run it from Git Bash.)
- **`attempts`** (rate-limit notes, no key) may differ by a few rows: that is harmless, they expire within a day.
- **Anything else** (the new database has more rows, a table or index is missing, a big gap in `users` or
  `sessions`): do not switch. "If a check fails" (before the switch).

## 6. Switch (≈ 5 minutes)

Both the website and the online server use the database, and both must switch together:

1. Workers & Pages → **gamelake** → Settings → **Bindings** → **Add** → D1 database: variable name `DB`,
   database **gamelake-weur** (Production). It takes effect with the next deployment, which is the push below.
2. Push the switch commit to `main` (the only push tonight):

   ```bash
   git checkout main && git pull
   git merge --ff-only stage3-switch        # or cherry-pick its commits
   git log -1 --format='%an <%ae> | %cn <%ce>'   # Shoaib Anjum both times
   git push origin main
   ```

   This redeploys `gamelake-tables` with the new database (Workers Builds, about a minute) and builds the site
   with the new binding (4–5 minutes). The online server switches first; the site is still paused until its
   build is live, so nothing reads the old database in between.
3. Wait for both: Workers & Pages → **gamelake-tables** → Deployments shows a new version from this commit;
   **gamelake** → Deployments shows *Success* for it. If a build fails, see "If a check fails" (after the switch).

## 7. Check the live site (the pause ends by itself when the build is live)

- [ ] https://gamelake.com/api/config answers with ads/sponsors (not `accounts_offline`).
- [ ] https://gamelake.com/rt/status answers `{"online":true}`.
- [ ] Sign in to your own account on the PC: Me shows your level, XP and rewards.
- [ ] Finish a quick game (e.g. a Daily) and open its leaderboard: your score is there.
- [ ] Online game on two devices (phone + PC): create a table, join with the code, play to the end card.
- [ ] Admin › Health opens (Cloudflare Access code as usual) and shows no new errors; Admin › Inbox opens.
- [ ] Writes land in the new database and not the old one:

  ```bash
  npx wrangler@4 d1 execute gamelake-weur --remote --json --command "SELECT MAX(created_at) AS last_score FROM scores"
  npx wrangler@4 d1 execute gamelake --remote --json --command "SELECT MAX(created_at) AS last_score FROM scores"
  ```

  The new one moves on as people play; the old one stays at the move.
- [ ] Turn read replication on for the new database (Stage 2's switch belongs to each database): D1 →
      **gamelake-weur** → Settings → **Enable Read Replication**.
- [ ] Watch Admin › Health for a day.

## 8. Afterwards

- The old database `gamelake` stays untouched for 30 days as the way back. Don't write to it and don't delete it.
- Time Travel (RUNBOOK step 3) starts again on `gamelake-weur` at the move: points in time before it are only
  on the old database (`npx wrangler@4 d1 time-travel restore gamelake …` would restore the OLD one, which the site
  no longer uses).
- After 30 days, if all is well: `npx wrangler@4 d1 delete gamelake`, and delete the export file from backups.

## If a check fails

**Before the switch (steps 1–5):** players are only paused; the old database is unchanged.

1. Workers & Pages → **gamelake** → Settings → Bindings → **Add** → `DB` → **gamelake** (Production).
2. Deployments → newest Production → **⋯** → **Retry deployment**; wait for *Success*. The site is back as before.
3. `npx wrangler@4 d1 delete gamelake-weur` (it held only a copy). Don't push `stage3-switch`.

**After the switch (steps 6–7), within the checks:** go back to the old database, which is still there.

1. Pages binding `DB` back to **gamelake** (remove `gamelake-weur`, add `gamelake`).
2. `git revert <switch commit>` on `main` and push: the online server goes back to `gamelake` and the site builds
   with the old binding.
3. Whatever was written to `gamelake-weur` since the switch (a few minutes of scores and sign-ups) is not in the
   old database. If it matters, copy it back the same way as step 5:
   `bash scripts/d1-move/catchup.sh gamelake-weur gamelake users sessions scores xp_weeks`.

If only the website build failed but the online server switched, retry the Pages deployment first; if it fails
again, roll back both as above.

## Dry run (done 19 Nov 2026, local only)

`bash scripts/d1-move/dry-run.sh <state-dir>` copies a local database (the one `wrangler pages dev --d1 DB=…`
uses) into a fresh local `gamelake-test-weur` with the same export/import commands, then runs `compare.mjs`.
`--clean` empties the copy afterwards. On 19 Nov 2026 it copied a local database with 20,000+ scores, a 3 KB blob
attachment chunk and Japanese/emoji/quote text: all 35 tables and 33 indexes matched, every row identical (checked
row by row), autoincrement counters carried over; the site served from the copy (sign-in, score → leaderboard,
admin load and save, a two-browser Gomoku game with rematch); and `catchup.sh` brought rows written to the old
copy after the export (a new score, a changed user, a new setting) across. A remote dry run (a throwaway
`gamelake-test-weur` on the account) needs the Cloudflare login; if you want one, run steps 1, 3 (`d1 export
gamelake --remote` only reads), 4 and 5 against `gamelake-test-weur`, then delete it.
