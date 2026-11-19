#!/usr/bin/env bash
# Dry run of the database move, entirely LOCAL (never touches the Cloudflare account):
# export a local copy of the site's database, import it into a fresh local "gamelake-test-weur", compare every table,
# so the same commands can be trusted on the night (scripts/d1-move.md).
#
#   bash scripts/d1-move/dry-run.sh <state-dir> [old-db-name]
#
# <state-dir>: the wrangler state folder that holds the local database (e.g. .wrangler/state after
# `wrangler pages dev out --d1 DB=gamelake-local`). old-db-name defaults to gamelake-local.
# WRANGLER can point at another wrangler (e.g. WRANGLER=/path/to/wrangler4); default `npx wrangler`.
# Afterwards serve the site on the copy with:  wrangler pages dev out --d1 DB=gamelake-test-weur --persist-to <state-dir> …
# and empty it afterwards with:  bash scripts/d1-move/dry-run.sh <state-dir> --clean
set -euo pipefail
STATE="${1:?state dir}"
OLD="${2:-gamelake-local}"
NEW="gamelake-test-weur"
W="${WRANGLER:-npx wrangler}"
HERE="$(cd "$(dirname "$0")" && pwd)"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
cat > "$WORK/dry.toml" <<EOF
name = "d1-move-dry-run"
main = "noop.js"
compatibility_date = "2025-07-18"
[[d1_databases]]
binding = "OLD"
database_name = "$OLD"
database_id = "$OLD"
[[d1_databases]]
binding = "NEW"
database_name = "$NEW"
database_id = "$NEW"
EOF
echo "export default {}" > "$WORK/noop.js"
# wrangler finds local databases in .wrangler/state next to where it runs (d1 export has no --persist-to)
mkdir -p "$WORK/.wrangler" && ln -s "$(cd "$STATE" && pwd)" "$WORK/.wrangler/state"
cd "$WORK"

if [ "$OLD" = "--clean" ]; then
  # empty the local copy: drop every table and index it has (the local file stays, empty)
  sed -i "s/database_name = \"--clean\"/database_name = \"unused\"/; s/database_id = \"--clean\"/database_id = \"unused\"/" "$WORK/dry.toml"
  $W d1 execute "$NEW" --local -c dry.toml --json \
    --command "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%'" \
    | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const r=JSON.parse(s.slice(s.indexOf("[")))[0].results;
        process.stdout.write(r.map(x=>`DROP TABLE IF EXISTS "${x.name.replace(/"/g,"\"\"")}";`).join("\n"))})' > "$WORK/drop.sql"
  if [ -s "$WORK/drop.sql" ]; then $W d1 execute "$NEW" --local -c dry.toml --file="$WORK/drop.sql" -y > /dev/null; fi
  echo "$NEW emptied ($(wc -l < "$WORK/drop.sql" | tr -d ' ') tables dropped)."
  exit 0
fi

DUMP="$WORK/$OLD.sql"
echo "1. export $OLD (local)"
$W d1 export "$OLD" --local -c dry.toml --output="$DUMP"
echo "   $(wc -c < "$DUMP") bytes, $(grep -c '^INSERT' "$DUMP") INSERT lines, $(grep -c '^CREATE' "$DUMP") CREATE lines"
echo "2. import into $NEW (local)"
$W d1 execute "$NEW" --local -c dry.toml --file="$DUMP" -y > "$WORK/import.log" 2>&1 || { cat "$WORK/import.log"; exit 1; }
echo "3. compare"
WRANGLER="$W" node "$HERE/compare.mjs" "$OLD" "$NEW" --local --config dry.toml
