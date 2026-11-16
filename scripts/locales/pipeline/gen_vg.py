#!/usr/bin/env python3
"""Variant-page guides (src/content/guides/variantGuides.ts): one item per variant id. Usage: gen_vg.py <nl|sv>"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import translate as T
W = "/home/claude/tools/lang/work"
lang = sys.argv[1]
items = json.load(open(f"{W}/vg_items.json"))
extra = """
These are the on-page guides of variation pages (a game with a theme or setting, e.g. a Christmas version, a region map).
Write them for people searching in this language. Keep facts, counts and features exactly; never invent features.
Keep the object keys and the same number of entries in every array."""
T.run_items(lang, items, f"{W}/files_vg_{lang}.json", chunk_chars=7000, extra=extra, prompt="Write the version of each item in this language.", tag=f"vg-{lang}")
