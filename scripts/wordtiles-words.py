#!/usr/bin/env python3
"""
Word Tiles dictionaries and tile sets, built offline.

Writes src/games/wordtiles/dict/<locale>.json = {"words": [...], "common": N}: every word the game accepts,
most common first (so the first N are the "common" words Hops plays on Easy), and
src/games/wordtiles/tiles.json = {locale: {"letters": [[letter, count, points], ...], "blanks": 2}}.

A word is accepted when it is 2–15 letters of the language's alphabet (after the same normalising as the
other word games: accents dropped except where a language keeps its letters) and either
- one of the 50,000 most frequent subtitle words (FrequencyWords, hermitdave, CC BY-SA 4.0) that the Hunspell
  dictionary (wooorm/dictionaries via npm dictionary-<l>) accepts in lower case (German nouns capitalised), or
- already in the site's filtered word lists (Word Chain, Word Hive, Word Guess, Word Ladder),
and it is not on the profanity lists (LDNOOBW, CC BY 4.0), the extra lists in scripts/wordladder-words.py,
a name, or a pig/pork word (content rule).

Tile counts come from letter frequencies over the accepted words weighted by how often they are used; points
from how rare the letter is. 100 lettered tiles + 2 blanks in every language.

Run: python3 -I scripts/wordtiles-words.py <src dir> [locales]
where <src dir> holds fw/<l>.txt (FrequencyWords 50k), npm/node_modules/dictionary-<l>/ and bad/<l>.
Needs: pip install spylls.
"""
import importlib.util
import json
import os
import re
import sys
from collections import Counter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
spec = importlib.util.spec_from_file_location("wl", os.path.join(ROOT, "scripts", "wordladder-words.py"))
wl = importlib.util.module_from_spec(spec)
spec.loader.exec_module(wl)

OUT = os.path.join(ROOT, "src", "games", "wordtiles", "dict")
GAMES = os.path.join(ROOT, "src", "games")
LOCALES = ["en", "es", "pt", "tr", "fr", "de", "pl", "it", "nl", "sv"]

# Content rule: no pig or pork words. Exact words (and plain plurals), and stems that never start another word.
PIG_EXACT = {
    "en": "pig pigs piggy piggies piglet piglets hog hogs sow sows boar boars swine pork ham hams bacon sausage sausages salami pepperoni chorizo hotdog hotdogs lard porky porker",
    "es": "cerdo cerdos cerda cerdas puerco puercos cochino cochinos marrano marranos jamon jamones tocino chorizo chorizos salchicha salchichas salami lechon cochinillo",
    "pt": "porco porcos porca porcas leitao bacon presunto presuntos linguica linguicas salame toucinho chourico suino suinos",
    "tr": "domuz domuzlar domuzu jambon",
    "fr": "porc porcs cochon cochons truie truies jambon jambons lard lardon lardons saucisse saucisses saucisson saucissons porcelet goret sanglier",
    "de": "schwein schweine schweinchen ferkel sau saeue speck schinken wurst wurst wuerste salami eber keiler",
    "pl": "świnia świnie świni wieprz wieprzowina schab boczek szynka szynki kiełbasa kiełbasy prosię prosiak",
    "it": "maiale maiali porco porci scrofa prosciutto salame salami pancetta cinghiale suino suini mortadella",
    "nl": "varken varkens big biggen zwijn zwijnen spek ham worst worsten bacon salami ever",
    "sv": "gris grisar griskulting svin fläsk skinka korv korvar bacon salami galt sugga",
}
PIG_STEM = {
    "en": ["piglet", "pork", "bacon", "sausage", "salami", "pepperoni", "swine"],
    "es": ["cerdo", "puerco", "jamon", "salchich", "chorizo"],
    "pt": ["porco", "linguic", "presunto", "toucinh"],
    "tr": ["domuz"],
    "fr": ["cochon", "saucis", "jambon"],
    "de": ["schwein", "ferkel", "schinken"],
    "pl": ["świn", "wieprz", "kiełbas", "szynk"],
    "it": ["maial", "prosciut", "salam"],
    "nl": ["varken", "zwijn"],
    "sv": ["gris", "fläsk", "svin"],
}


# Short words that read like abbreviations, or are only ever names
SHORT_BLOCK = {
    "en": {"OZ", "CA", "CO", "TV", "UK", "US", "OK", "EU", "UN", "GI", "DJ", "LP", "ET", "AL", "EA", "YE", "ST"},
    "fr": {"OK", "TV", "UE", "ET", "CA", "CI", "OS"}, "de": {"OK", "EU", "TV", "AG", "UN", "CA"},
    "es": {"OK", "TV", "EE", "UE", "EU", "CA"}, "pt": {"OK", "TV", "UE", "CA"}, "it": {"OK", "TV", "UE"},
    "nl": {"OK", "TV", "EU", "AD", "CA"}, "sv": {"OK", "TV", "EU", "CA"}, "pl": {"OK", "TV", "UE", "CA"}, "tr": {"OK", "TV", "AB", "AK"},
}
# Abbreviations the word lists let through (checked against every built dictionary, 25 Nov 2026)
ABBREV = {
    "en": {"INCL", "ETC", "MISC", "DEPT", "GOVT", "CORP", "EXCL", "ASST", "ATTN", "CAPT", "INC", "JUN", "ESP", "CONT", "EST", "QTY", "HWY", "EXT", "AV", "VOL", "TEL"},
    "es": {"INCL", "ETC", "APROX", "AV", "SRA", "SRES"}, "pt": {"ETC", "JUN"}, "fr": {"ETC", "CONF", "ENV"},
    "pl": {"ETC", "JUN", "EXT"}, "it": {"ETC", "ECC", "CA"}, "nl": {"DEPT", "ESP", "JUN"},
}
# Content rules for every language: nothing about that state or its language, no pork words, no AI names (release-check)
RULE_BLOCK = re.compile(r"^(ISRAEL|ISRAIL|IZRAEL|HEBRE|HEBRA|EBREO|EBREI|EBRAIC|IBRANI|SIONIS|ZIONIS|SJONIS)|^(CLAUDE|ANTHROPIC|CHATGPT|OPENAI)$"
                        r"|^(PIGS?|PIGLETS?|PIGGY|PORK|BACON|SALAMI|PEPPERONI|CHORIZO|COTECHINO|PROSCIUTTO|MAIALE|SCHWEIN\w*|CERDOS?|PORCOS?|COCHONS?)$")
KEEP_ROMAN = {"MIX", "MID", "DIM", "LID", "MILD", "CIVIC", "DID", "MIL", "VID", "CID", "DI", "MI", "LI", "XI", "MIC", "MILL", "ILL", "DILL", "VIVID"}


def load(path):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def site_words(locale):
    out = set()
    for p in (f"wordchain/words/{locale}.json", f"wordhive/words/{locale}.json", f"wordguess/words/{locale}.valid.json"):
        fp = os.path.join(GAMES, p)
        if not os.path.exists(fp):
            continue
        d = load(fp)
        ws = d["words"] if isinstance(d, dict) else d
        out |= {w for w in ws if isinstance(w, str)}
    for L in (3, 4, 5):
        fp = os.path.join(GAMES, f"wordladder/words/{locale}{L}.json")
        if os.path.exists(fp):
            out |= set(load(fp)["words"])
    return out


def pig(u, locale):
    lo = u.lower()
    ex = {wl.normalize(w, locale) for w in PIG_EXACT.get(locale, "").split()} | {wl.normalize(w, "en") for w in PIG_EXACT["en"].split()}
    if u in ex:
        return True
    stems = [wl.normalize(s, locale) or s.upper() for s in PIG_STEM.get(locale, []) + PIG_STEM["en"]]
    return any(u.startswith(s) for s in stems if s)


def main():
    from spylls.hunspell import Dictionary

    src = sys.argv[1]
    only = sys.argv[2:] or LOCALES
    os.makedirs(OUT, exist_ok=True)
    tiles_path = os.path.join(ROOT, "src", "games", "wordtiles", "tiles.json")
    tiles = load(tiles_path) if os.path.exists(tiles_path) else {}
    for locale in only:
        dic = Dictionary.from_files(os.path.join(src, "npm", "node_modules", f"dictionary-{locale}", "index"))
        bad = wl.read_bad(locale, src.rstrip("/")) if False else set()
        bp = os.path.join(src, "bad", locale)
        if os.path.exists(bp):
            for line in open(bp, encoding="utf-8", errors="replace"):
                u = wl.normalize(line.strip(), locale)
                if u:
                    bad.add(u)
        for w in wl.EXTRA_BAD.get(locale, []) + wl.NAMES.get(locale, []):
            u = wl.normalize(w, locale)
            if u:
                bad.add(u)
        rank = {}
        weight = {}
        with open(os.path.join(src, "fw", f"{locale}.txt"), encoding="utf-8", errors="replace") as f:
            for i, line in enumerate(f):
                p = line.split()
                if len(p) != 2:
                    continue
                w, n = p
                if not (2 <= len(w) <= 15) or not w.isalpha():
                    continue
                lw = w.lower() if locale != "tr" else w.replace("I", "ı").replace("İ", "i").lower()
                ok = dic.lookup(lw)
                if not ok and locale == "de":
                    ok = dic.lookup(lw[:1].upper() + lw[1:])
                if not ok:
                    continue
                u = wl.normalize(lw, locale)
                if not u or u in rank:
                    continue
                rank[u] = i
                weight[u] = int(n)
        extra = {w for w in site_words(locale) if 2 <= len(w) <= 15}
        def clean(u):
            if u in bad or pig(u, locale) or u in ABBREV.get(locale, set()) or RULE_BLOCK.search(u):
                return False
            for suf in ("S", "ES", "ED", "ER", "EN", "E"):
                if u.endswith(suf) and u[: -len(suf)] in bad and len(u[: -len(suf)]) >= 3:
                    return False
            if not all(c in wl.ALPHABET[locale] for c in u):
                return False
            # abbreviations and numerals the spell-checkers let through: no vowel, Roman numerals, AA/MM pairs
            if not any(c in wl.VOWELS[locale] for c in u):
                return False
            if len(u) <= 4 and re.fullmatch(r"[IVXLCDM]+", u) and u not in KEEP_ROMAN:
                return False
            if len(u) == 2 and (u[0] == u[1] or u in SHORT_BLOCK.get(locale, set())):
                return False
            return True
        common = [u for u in sorted(rank, key=rank.get) if clean(u)]
        rest = sorted(u for u in extra if u not in rank and clean(u))
        words = common + rest
        # Easy Hops plays only the 6,000 most common words (or fewer, when the list is shorter)
        n_common = min(6000, len(common))
        with open(os.path.join(OUT, f"{locale}.json"), "w", encoding="utf-8") as f:
            json.dump({"words": words, "common": n_common}, f, ensure_ascii=False, separators=(",", ":"))
        # tile set from letter frequency (each word weighted by how often it is used, damped)
        cnt = Counter()
        for u in words:
            wgt = (weight.get(u, 1)) ** 0.35
            for c in u:
                cnt[c] += wgt
        total = sum(cnt.values())
        alpha = wl.ALPHABET[locale]
        share = {c: cnt.get(c, 0) / total for c in alpha}
        letters = [c for c in alpha if share[c] > 0.0004]
        raw = {c: share[c] * 100 for c in letters}
        counts = {c: max(1, round(raw[c])) for c in letters}
        # nudge the total to exactly 100: add to or take from the most common letters
        order = sorted(letters, key=lambda c: -raw[c])
        i = 0
        while sum(counts.values()) != 100 and i < 1000:
            c = order[i % 6]
            if sum(counts.values()) > 100 and counts[c] > 1:
                counts[c] -= 1
            elif sum(counts.values()) < 100:
                counts[c] += 1
            i += 1
        def pts(s):
            p = s * 100
            if p >= 5.5:
                return 1
            if p >= 3.6:
                return 1 if p >= 4.5 else 2
            if p >= 2.4:
                return 2
            if p >= 1.5:
                return 3
            if p >= 0.9:
                return 4
            if p >= 0.5:
                return 5
            if p >= 0.25:
                return 8
            return 10
        tiles[locale] = {"letters": [[c, counts[c], pts(share[c])] for c in letters], "blanks": 2}
        print(locale, len(words), "words,", n_common, "common,", sum(counts.values()), "tiles", flush=True)
    tiles = {k: tiles[k] for k in sorted(tiles)}
    with open(tiles_path, "w", encoding="utf-8") as f:
        json.dump(tiles, f, ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
