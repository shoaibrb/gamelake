#!/usr/bin/env python3
"""Print an inline item: id, file, key path and the English TS expression. Usage: show.py <id> [<id>…]"""
import json, sys, os
W = os.path.join(os.path.dirname(os.path.abspath(__file__)), "work")
d = {str(x["id"]): x for x in json.load(open(f"{W}/inline.json"))}
for i in sys.argv[1:]:
    x = d[i]; print(f"=== {i}  {x['file']}  {x['keyPath']}  ({x['enLen']} chars)"); print(x["en"]); print()
