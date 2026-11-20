#!/usr/bin/env python3
"""Merge every <id>.ts in a folder (each file = one Korean TS expression) into work/res_<kind>_ko.json.
Usage: mergedir.py inline|blocks <folder>"""
import json, sys, os, glob
W = os.path.join(os.path.dirname(os.path.abspath(__file__)), "work")
kind, folder = sys.argv[1], sys.argv[2]
rp = f"{W}/res_{'inline' if kind == 'inline' else 'blocks'}_ko.json"
done = json.load(open(rp)) if os.path.exists(rp) else {}
n = 0
for f in sorted(glob.glob(os.path.join(folder, "*.ts"))):
    done[os.path.basename(f)[:-3]] = open(f, encoding="utf-8").read().strip(); n += 1
    os.remove(f)
json.dump(done, open(rp, "w"), ensure_ascii=False, indent=0)
print(f"merged {n}; total {len(done)}")
