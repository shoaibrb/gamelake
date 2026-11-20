#!/usr/bin/env python3
"""MAXLEN=n skips items longer than n characters (do big ones one at a time).
Show the next untranslated Korean items. Usage: next.py inline|blocks [N] [maxchars]
Prints `id<TAB>en` (the English TypeScript expression), skipping ids already in work/res_<kind>_ko.json."""
import json, sys, os
W = os.path.join(os.path.dirname(os.path.abspath(__file__)), "work")
kind = sys.argv[1]; n = int(sys.argv[2]) if len(sys.argv) > 2 else 40; cap = int(sys.argv[3]) if len(sys.argv) > 3 else 12000
items = json.load(open(f"{W}/{'inline' if kind == 'inline' else 'blocks'}.json"))
rp = f"{W}/res_{'inline' if kind == 'inline' else 'blocks'}_ko.json"
done = json.load(open(rp)) if os.path.exists(rp) else {}
maxlen = int(os.environ.get("MAXLEN", "999999"))
left = [i for i in items if str(i["id"]) not in done and len(i["en"]) <= maxlen]
print(f"# {len(done)} done, {len(left)} left")
tot = 0
for i in left[:n]:
    s = f'{i["id"]}\t{i["file"]}:{i.get("keyPath","")}\t{i["en"]}'
    tot += len(s)
    if tot > cap and tot != len(s): break
    print(s)
