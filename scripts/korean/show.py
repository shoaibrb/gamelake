#!/usr/bin/env python3
"""Print an item: id, file, key path and the English TS expression.
Usage: show.py <id> […]   (inline items)   |   show.py b<id> […]   (blocks: whole locale objects)"""
import json, sys, os
W = os.path.join(os.path.dirname(os.path.abspath(__file__)), "work")
d = {str(x["id"]): x for x in json.load(open(f"{W}/inline.json"))}
b = {"b" + str(x["id"]): x for x in json.load(open(f"{W}/blocks.json"))}
for i in sys.argv[1:]:
    x = (b if i.startswith("b") else d)[i]
    print(f"=== {i}  {x['file']}  {x['keyPath']}  ({x['enLen']} chars)"); print(x["en"]); print()
