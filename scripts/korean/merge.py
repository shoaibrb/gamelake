#!/usr/bin/env python3
"""Merge a chunk of Korean results into work/res_<kind>_ko.json. Usage: merge.py inline|blocks chunk.json
chunk.json = {"<id>": "<TypeScript expression in Korean, same shape as the English>"}"""
import json, sys, os
W = os.path.join(os.path.dirname(os.path.abspath(__file__)), "work")
kind, chunk = sys.argv[1], sys.argv[2]
rp = f"{W}/res_{'inline' if kind == 'inline' else 'blocks'}_ko.json"
done = json.load(open(rp)) if os.path.exists(rp) else {}
new = json.load(open(chunk)); done.update(new)
json.dump(done, open(rp, "w"), ensure_ascii=False, indent=0)
print(f"merged {len(new)}; total {len(done)}")
