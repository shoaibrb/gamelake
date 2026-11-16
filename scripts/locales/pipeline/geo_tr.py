#!/usr/bin/env python3
"""Capitals and region names in Dutch / Swedish (exonyms where the language has them). Usage: geo_tr.py <nl|sv>"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import translate as T
lang = sys.argv[1]; name = T.LANG[lang]["name"]; W = "/home/claude/tools/lang/work"
src = json.load(open(f"{W}/geo_src.json"))
sysmsg = f"""You give the standard {name} names of places, as a {name} atlas or school geography quiz writes them.
Use the {name} exonym where one is in common use (e.g. Moscow -> {'Moskou' if lang=='nl' else 'Moskva'}); otherwise keep the local/English name.
Reply with JSON only, the same object shape and keys, values replaced by the {name} names."""
out = {"capitals": {}, "packs": {}}
t, _ = T.call(sysmsg, json.dumps(src["capitals"], ensure_ascii=False), max_tokens=20000, tag=f"geo-{lang}")
out["capitals"] = json.loads(re.search(r"\{.*\}", t, re.S).group(0))
for f, names in src["packs"].items():
    if not names:
        continue
    t, _ = T.call(sysmsg, f"Regions of the map {f}:\n" + json.dumps(names, ensure_ascii=False), max_tokens=20000, tag=f"geo-{lang}")
    out["packs"][f] = json.loads(re.search(r"\{.*\}", t, re.S).group(0))
json.dump(out, open(f"{W}/geo_{lang}.json", "w"), ensure_ascii=False, indent=1)
print(lang, len(out["capitals"]), {k: len(v) for k, v in out["packs"].items()}, f"${T.spent():.2f}")
