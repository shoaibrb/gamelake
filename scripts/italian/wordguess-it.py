#!/usr/bin/env python3
"""Build src/games/wordguess/words/it.answers.json and it.valid.json.

valid  : 5-letter Italian dictionary forms (Hunspell, wooorm/dictionaries) seen at least MIN_F times in subtitle word
         counts (FrequencyWords, hermitdave), minus profanity, crude words and names. Accents are dropped (CITTA).
answers: 450 everyday base words (singular nouns, adjectives, infinitives) picked from the 2,600 most used valid words
         (scripts/italian/wordguess-it-answers.json, curated for GameLake: family friendly, no names, no inflected verb forms).
Run: python3 -I scripts/italian/wordguess-it.py <wordsrc dir>
"""
import importlib.util, json, os, sys

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
spec = importlib.util.spec_from_file_location("wl", os.path.join(ROOT, "scripts", "wordladder-words.py"))
wl = importlib.util.module_from_spec(spec)
spec.loader.exec_module(wl)

src = sys.argv[1] if len(sys.argv) > 1 else "wordsrc"
MIN_F = 2
loc = "it"
low, cap, propers, stems, rude = wl.read_dic(loc, src)
freq = wl.read_freq(loc, src)
en_freq = wl.read_freq("en", src)
en_total = sum(en_freq.values()) or 1
total = sum(freq.values()) or 1
bad = wl.read_bad(loc, src)
crude = {wl.normalize(w, loc) for w in wl.CRUDE[loc]} | {wl.normalize(w, loc) for w in rude}
na = {wl.normalize(w, loc) for w in wl.NOT_ANSWER[loc]}
names = {wl.normalize(w, loc) for w in wl.NAMES[loc]} | {wl.normalize(n, loc) for n in propers}
names.discard(None)
stems = {wl.normalize(w, loc) for w in stems} - {None}
en_low = {w.upper() for w in wl.read_dic("en", src)[0]}

forms = set()
for w in low:
    u = wl.normalize(w, loc)
    if u and len(u) == 5:
        forms.add(u)
vowels = wl.VOWELS[loc]
valid = [w for w in forms if w not in bad and w not in crude and any(c in vowels for c in w) and freq.get(w, 0) >= MIN_F and w not in names - set(stems)]
valid.sort(key=lambda w: (-freq.get(w, 0), w))

def loan(w):
    return en_freq.get(w.lower(), 0) / en_total > freq.get(w, 0) / total * 0.8

cands = [w for w in valid if w not in na and w not in names and w not in crude and not loan(w) and not any(c in w for c in "JKWXY")][:2600]
cur = os.path.join(os.path.dirname(os.path.abspath(__file__)), "wordguess-it-answers.json")
if os.path.exists(cur):
    picked = json.load(open(cur, encoding="utf-8"))
    vs = set(valid)
    answers = [w for w in picked if w in vs][:450]
else:
    json.dump(cands, open("/tmp/claude-0/it/cands.json", "w", encoding="utf-8"), ensure_ascii=False)
    print("candidates written:", len(cands))
    sys.exit(0)
out = os.path.join(ROOT, "src", "games", "wordguess", "words")
json.dump(sorted(set(valid)), open(os.path.join(out, "it.valid.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
json.dump(sorted(answers), open(os.path.join(out, "it.answers.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("valid", len(valid), "answers", len(answers))
print(" ".join(answers))
