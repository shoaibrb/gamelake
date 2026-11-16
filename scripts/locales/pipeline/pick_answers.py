#!/usr/bin/env python3
"""Pick 450 Word Guess answers from the frequency-ordered candidates (cands_<lang>.json). Usage: pick_answers.py <nl|sv>"""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import translate as T
lang = sys.argv[1]; name = T.LANG[lang]["name"]
c = json.load(open(f"/home/claude/tools/lang/work/cands_{lang}.json"))
folder = {"nl": "dutch", "sv": "swedish"}[lang]
rules = f"""You curate answer words for a {name} five-letter word guessing game (like the daily word game) on a family games site.
From the candidate list (ordered most common first), keep ONLY everyday {name} base words that a typical adult knows:
singular nouns in their basic (indefinite) form, adjectives in their basic form, and verbs in the infinitive.
Leave out: inflected or conjugated forms (plurals, past tenses, {"definite forms ending in -en/-et, " if lang == "sv" else ""}3rd-person forms),
function words (pronouns, conjunctions, prepositions, adverbs like 'ook'/'också'), names of people or places, brands, abbreviations,
English loanwords, interjections, anything crude, sexual, violent, about drugs/alcohol, religion or death, and pig/pork words.
Reply with a JSON array of exactly the kept words (capitals, spelled exactly as in the list), in the list's order. Aim for about 520 words."""
text, stop = T.call(rules, " ".join(c), max_tokens=30000, tag=f"answers-{lang}")
print(stop, text[:300]); print(text[-300:])
m = re.search(r"\[.*\]", text, re.S)
picked = [w for w in json.loads(m.group(0)) if w in set(c)]
json.dump(picked, open(f"/home/claude/gamelake/scripts/{folder}/wordguess-{lang}-answers.json", "w"), ensure_ascii=False, indent=0)
print(lang, len(picked), " ".join(picked[:60]))
