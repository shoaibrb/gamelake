#!/usr/bin/env python3
"""Word data written natively per language: Hopsketch drawing words, crossword bank. Usage: gen_words.py <nl|sv>"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import translate as T
ROOT = "/home/claude/gamelake"; W = "/home/claude/tools/lang/work"
lang = sys.argv[1]; name = T.LANG[lang]["name"]
en_words = open(f"{ROOT}/src/games/hopsketch/words/en.ts").read()
obj = en_words[en_words.index("= {") + 2: en_words.rindex("};") + 1]
letters = "A–Z (no accents)" if lang == "nl" else "A–Z plus Å, Ä and Ö (no other accents)"
items = [
  {"id": "draw", "en": obj, "file": "hopsketch/words", "keyPath": "drawing words e/m/h"},
] + [
  {"id": f"bank{i}", "en": f'"Write 110 {name} crossword entries, one per line, as WORD|clue. Theme hint for variety: {t}."', "file": "crossword/bank", "keyPath": "bank"}
  for i, t in enumerate(["home, food and drink, everyday objects", "nature, animals, weather, places", "people, jobs, sports, hobbies, school", "verbs and adjectives, time, music, travel"])
]
extra = f"""
Item "draw": the Hopsketch drawing-game word lists (e = easy, m = medium, h = hard). Write a {name} object with the same keys
and roughly the same number of words per list: everyday {name} words people can draw and guess, lower case, family friendly,
no brands, no frogs, no pigs or pork (no bacon/ham/sausage), nothing about Israel. A word may be two words if that's the normal name.
Items "bank…": crossword entries for {name} players. Output a template literal string (backticks) holding the lines WORD|clue.
WORD: one common {name} word (no names, no brands, no abbreviations), 3–11 letters, written in capitals with letters {letters}.
Clue: short, natural {name}, max about 40 characters, does not contain the word itself. Family friendly; no pigs/pork; nothing about Israel.
Every line distinct; no other text."""
T.run_items(lang, items, f"{W}/words_{lang}.json", chunk_chars=1, extra=extra, prompt="Write each item.", tag=f"words-{lang}")
r = json.load(open(f"{W}/words_{lang}.json"))
if all(i["id"] in r for i in items):
    open(f"{ROOT}/src/games/hopsketch/words/{lang}.ts", "w").write(f'import type {{ WordList }} from "../words";\n\nexport const {lang}: WordList = {r["draw"].strip().rstrip(";")};\n')
    lines, seen = [], set()
    pig = re.compile(r"VARKEN|BIGG|ZWIJN|SPEK|HAM\b|WORST|SALAMI|BACON|GRIS|SVIN|FLÄSK|SKINKA|KORV|ISRAEL")
    for k in sorted(x for x in r if x.startswith("bank")):
        for ln in r[k].strip().strip("`").split("\n"):
            if "|" not in ln: continue
            w, c = [x.strip() for x in ln.split("|", 1)]
            w = w.upper()
            ok = re.fullmatch(r"[A-Z]{3,11}" if lang == "nl" else r"[A-ZÅÄÖ]{3,11}", w)
            if ok and w not in seen and not pig.search(w) and not pig.search(c.upper()) and w.lower() not in c.lower():
                seen.add(w); lines.append(f"{w}|{c}")
    lines.sort()
    head = "Nederlandse woorden voor de kruiswoordpuzzel" if lang == "nl" else "Svenska ord för korsordet"
    open(f"{ROOT}/src/games/crossword/bank/{lang}.ts", "w").write(f"/** {head}: «WORD|clue» per line. */\nconst bank = `\n" + "\n".join(lines) + "\n`;\n\nexport default bank;\n")
    print(lang, "bank lines", len(lines))
