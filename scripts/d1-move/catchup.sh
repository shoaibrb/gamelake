#!/usr/bin/env bash
# Database move (scripts/d1-move.md), step "catch up": copies the CURRENT rows of a few tables from the old database into
# the new one, replacing rows with the same primary key. For rows written to the old database after the export (an online
# game that finished, an email that arrived, the cron's notes), before anything is switched over.
#
#   bash scripts/d1-move/catchup.sh <old-db> <new-db> <table> [table …] [--local]
#
# Only tables with a primary key are accepted (others would get duplicate rows); rows deleted in the old database are not
# deleted in the new one. Run compare.mjs again afterwards. Writes only to <new-db>; reads <old-db> with `d1 export`.
# WRANGLER can point at another wrangler; default `npx wrangler`. The .sql file it makes holds player data: it is deleted.
set -euo pipefail
OLD="${1:?old db}"; NEW="${2:?new db}"; shift 2
WHERE="--remote"; TABLES=()
for a in "$@"; do [ "$a" = "--local" ] && WHERE="--local" || TABLES+=("$a"); done
[ "${#TABLES[@]}" -gt 0 ] || { echo "name at least one table"; exit 2; }
W="${WRANGLER:-npx wrangler}"
CONF="${D1_MOVE_CONFIG:-tables/wrangler.toml}"
WORK="$(mktemp -d)"; trap 'rm -rf "$WORK"' EXIT

for t in "${TABLES[@]}"; do
  [[ "$t" =~ ^[a-z_][a-z0-9_]{0,62}$ ]] || { echo "bad table name: $t"; exit 2; }
  pk=$($W d1 execute "$NEW" $WHERE -c "$CONF" --json --command "SELECT COUNT(*) AS n FROM pragma_table_info('$t') WHERE pk > 0" \
    | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>process.stdout.write(String(JSON.parse(s.slice(s.indexOf("[")))[0].results[0].n)))')
  [ "$pk" -gt 0 ] || { echo "$t has no primary key in $NEW: copy it by hand or leave it (see d1-move.md)"; exit 2; }
done

# one table per export (wrangler 3 takes a single --table)
: > "$WORK/rows.sql"
for t in "${TABLES[@]}"; do
  echo "export $t from $OLD"
  $W d1 export "$OLD" $WHERE -c "$CONF" --no-schema --table "$t" --output="$WORK/$t.sql" > /dev/null
  cat "$WORK/$t.sql" >> "$WORK/rows.sql"
done
# same rows, but replacing what the new database already has under the same key
sed -E 's/^INSERT INTO /INSERT OR REPLACE INTO /' "$WORK/rows.sql" > "$WORK/replace.sql"
echo "$(grep -c '^INSERT OR REPLACE' "$WORK/replace.sql") rows → $NEW"
$W d1 execute "$NEW" $WHERE -c "$CONF" --file="$WORK/replace.sql" -y > "$WORK/import.log" 2>&1 || { cat "$WORK/import.log"; exit 1; }
echo "done: run compare.mjs again"
