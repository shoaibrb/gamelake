#!/bin/sh
# Fill in Dutch and Swedish for strings other chats added since the last run (run from the repo root, after a rebase).
# 1) inline locale objects  2) per-locale constants (const en / const it blocks)  3) page guides missing in nl.ts / sv.ts
set -e
W=/home/claude/tools/lang/work; P=scripts/locales/pipeline
node $P/extract.mjs $W/items.json
node $P/extract_blocks.mjs
python3 - <<'PY'
import json, re
W = "/home/claude/tools/lang/work"
it = json.load(open(f"{W}/items.json"))
inline = [i for i in it if not i["shorthand"] and not re.fullmatch(r"[A-Za-z_$][\w$]*(\.[\w$]+)*", i["en"]) and i["file"] != "src/components/LangFlag.tsx"]
json.dump(inline, open(f"{W}/cu_inline.json", "w"), ensure_ascii=False)
print("inline", len(inline))
PY
for L in nl sv; do rm -f $W/res_cu_$L.json $W/res_blocks_$L.json; done
for L in nl sv; do python3 $P/translate.py $L $W/cu_inline.json $W/res_cu_$L.json & done; wait
for L in nl sv; do python3 $P/translate.py $L $W/blocks.json $W/res_blocks_$L.json --chunk 9000 & done; wait
FROM_DISK=1 INLINE=cu_inline.json RES=res_cu node $P/apply.mjs
