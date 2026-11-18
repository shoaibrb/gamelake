#!/usr/bin/env python3
"""
Word Hive puzzles, built offline: seven letters (the first is the centre), and every word of four or more letters
(three kana in Japanese) that uses only those letters and always the centre.

Writes src/games/wordhive/words/<locale>.json:
  {"words": [...], "puzzles": [["CENTRE+6 LETTERS", [word indexes]], ...]}
The Daily walks the puzzles in a shuffled order (see dailyIndex in ../engine.ts), so changing a list should start
its order from a future date.

Sources (see src/games/wordhive/words/SOURCES.md): Hunspell dictionaries (wooorm/dictionaries), word frequencies
from wordfreq (Robyn Speer et al., CC BY-SA 4.0), LDNOOBW (CC BY 4.0) and the short lists in
scripts/wordladder-words.py to leave words out, plus GameLake's content rules.

Run: python3 -I scripts/wordhive-words.py <wordsrc dir> [locales]
where <wordsrc dir> holds dic/ (wooorm/dictionaries) and bad/ (LDNOOBW).
"""
import importlib.util
import json
import os
import random
import re
import sys
import unicodedata
from collections import defaultdict

from wordfreq import zipf_frequency

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "src", "games", "wordhive", "words")
spec = importlib.util.spec_from_file_location("wl", os.path.join(ROOT, "scripts", "wordladder-words.py"))
wl = importlib.util.module_from_spec(spec)
spec.loader.exec_module(wl)

LOCALES = ["en", "es", "pt", "tr", "fr", "de", "pl", "it", "nl", "sv"]
MINLEN, MAXLEN = 4, 12
# how common a word must be to count (wordfreq zipf), and to be the puzzle's seven-letter word
ZIPF = {"en": 2.6, "tr": 2.4, "pl": 2.3}
PANZIPF = 3.0
KEEP = 420
# content rules (pig/pork words, nothing Israel-related) in every language, matched inside words too
BAN_IN = {
    "en": ["pig", "pork", "bacon", "ham", "sausage", "salami", "pepperoni", "chorizo", "israel", "hog", "swine", "boar", "piglet", "sow"],
    "es": ["cerdo", "puerco", "cochino", "jamon", "jamón", "tocino", "beicon", "salchich", "chorizo", "salami", "israel", "marrano", "lechon", "chancho", "jabali"],
    "pt": ["porco", "porca", "bacon", "presunto", "salsich", "linguica", "linguiça", "chourico", "salame", "israel", "leitao", "javali", "toucinho"],
    "tr": ["domuz", "jambon", "israil", "salam", "pastırma_"],
    "fr": ["cochon", "porc", "jambon", "lard", "bacon", "saucisse", "saucisson", "chorizo", "salami", "israel", "truie", "goret", "sanglier", "porcelet"],
    "de": ["schwein", "speck", "schinken", "wurst", "salami", "israel", "ferkel", "eber", "sau"],
    "pl": ["swin", "świn", "wieprz", "boczek", "szynk", "kielbas", "kiełbas", "salami", "pepperoni", "izrael", "prosi", "dzik", "slonin", "słonin"],
    "it": ["maiale", "porco", "porci", "prosciutt", "pancett", "salsicc", "salame", "salami", "pepperoni", "lonza", "israel", "cinghial", "maialin", "suino"],
    "nl": ["varken", "spek", "ham", "worst", "salami", "israel", "zwijn", "big", "biggen"],
    "sv": ["gris", "fläsk", "skinka", "bacon", "korv", "salami", "israel", "galt", "svin", "kultingar"],
}
# exact words to leave out (whole words; ham/big/sau etc. are fine inside other words like "hamster")
BAN_WORD = {"de": ["sau", "eber", "speck"], "nl": ["ham", "big", "spek"], "sv": ["galt"], "en": ["ham", "lard", "hog", "hogs", "sow", "sows", "boar", "boars", "pig", "pigs"]}
WHOLE_ONLY = {"ham", "big", "sau", "eber", "sow", "hog", "boar", "galt", "spek", "speck", "lard", "porc", "salam"}


# abbreviations, slang and words that read badly in a puzzle (the dictionaries list them as ordinary words)
EXTRA = {
    "en": "innit attn acct choc hons seduce seduced seduces seducing seduction titian dept govt asst mgmt intl natl sexist sexism ".split(),
}


def banned(w, locale):
    lw = w.lower()
    if lw in EXTRA.get(locale, ()) or lw in getattr(wl, "CRUDE", {}).get(locale, ()) or lw in getattr(wl, "NAMES", {}).get(locale, ()):
        return True
    if not any(c in wl.VOWELS[locale] for c in lw.upper()):
        return True
    if lw in {x.lower() for x in BAN_WORD.get(locale, [])}:
        return True
    for b in BAN_IN.get(locale, []):
        b = b.lower().rstrip("_")
        if b in WHOLE_ONLY:
            if lw == b or lw == b + "s":
                return True
        elif b in lw:
            return True
    return False


def read_dic(locale, src):
    """Every form (MINLEN..MAXLEN letters) of a lowercase dictionary entry; German nouns too."""
    base = os.path.join(src, "dic", "dictionaries", locale)
    aff = wl.Aff(os.path.join(base, "index.aff"))
    lower_re = re.compile(r"^[a-zàâäåçéèêëíìîïñóòôöúùûüığşœæąćęłńśźż]+$")
    cap_re = re.compile(r"^[A-ZÄÖÜ][a-zäöüß]+$")
    forms, rude = set(), set()
    with open(os.path.join(base, "index.dic"), encoding="utf-8", errors="replace") as f:
        next(f)
        for line in f:
            if not line.strip() or line[0] in "\t#":
                continue
            tok = line.split()[0].replace("\\/", "\u0002")
            stem, fl = (tok.split("/", 1) + [""])[:2] if "/" in tok else (tok, "")
            stem = unicodedata.normalize("NFC", stem.replace("\u0002", "/"))
            if len(stem) > MAXLEN + 2:
                continue
            is_low = bool(lower_re.match(stem))
            is_cap = locale == "de" and bool(cap_re.match(stem)) and fl not in ("", "S", "Sm", "m", "SM")
            if not (is_low or is_cap):
                continue
            flags = aff.flags(fl)
            fs = wl.expand(aff, stem, flags, MAXLEN)
            if aff.nosuggest and aff.nosuggest in flags:
                rude |= fs
            forms |= fs
    return forms, rude


def build(locale, src):
    forms, rude = read_dic(locale, src)
    bad = wl.read_bad(locale, src) | {wl.normalize(w, locale) for w in rude}
    zmin = ZIPF.get(locale, 2.5)
    words = {}
    for w in forms:
        if not (MINLEN <= len(w) <= MAXLEN) or banned(w, locale):
            continue
        u = wl.normalize(w, locale)
        if not u or u in bad or len(u) < MINLEN:
            continue
        z = zipf_frequency(w, locale)
        if z < zmin:
            continue
        if any(b and len(b) >= 4 and b in u for b in bad):
            continue
        words[u] = max(words.get(u, 0), z)
    ranked = sorted(words, key=lambda u: -words[u])
    sets = {u: frozenset(u) for u in ranked}
    pangrams = [u for u in ranked if len(sets[u]) == 7 and words[u] >= PANZIPF]
    seen = set()
    cands = []
    by_letters = defaultdict(list)
    for u in ranked:
        if len(sets[u]) <= 7:
            by_letters[sets[u]].append(u)
    for pw in pangrams:
        L = sets[pw]
        if L in seen:
            continue
        seen.add(L)
        inside = [u for s, us in by_letters.items() if s <= L for u in us]
        for centre in L:
            ans = [u for u in inside if centre in u]
            if 18 <= len(ans) <= 55:
                cands.append((centre + "".join(sorted(L - {centre})), ans))
    rnd = random.Random(f"wordhive-{locale}")
    rnd.shuffle(cands)
    # one centre per letter set, varied centres
    used_sets = set()
    picks = []
    for letters, ans in cands:
        k = frozenset(letters)
        if k in used_sets:
            continue
        used_sets.add(k)
        picks.append((letters, ans))
        if len(picks) >= KEEP:
            break
    vocab = sorted({u for _, a in picks for u in a}, key=lambda u: -words[u])
    ix = {u: i for i, u in enumerate(vocab)}
    data = {"words": vocab, "puzzles": [[l, sorted(ix[u] for u in a)] for l, a in picks]}
    with open(os.path.join(OUT, f"{locale}.json"), "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
    sizes = [len(a) for _, a in picks]
    print(locale, "words", len(words), "pangrams", len(pangrams), "puzzles", len(picks), "vocab", len(vocab),
          "answers avg", round(sum(sizes) / max(1, len(sizes)), 1), "kb", os.path.getsize(os.path.join(OUT, f"{locale}.json")) // 1024)


def main():
    src = sys.argv[1]
    for loc in sys.argv[2:] or LOCALES + ["ja"]:
        if loc == "ja":
            build_ja(src)
        else:
            build(loc, src)


# ---------------------------------------------------------------- Japanese (kana)
# Seven hiragana, words of three or more kana; small kana count as their big ones (ゃ → や), as in the other kana games.
SMALL_TO_BIG = str.maketrans("ぁぃぅぇぉっゃゅょゎ", "あいうえおつやゆよわ")


def build_ja(src):
    spec2 = importlib.util.spec_from_file_location("jw", os.path.join(ROOT, "scripts", "japanese", "words.py"))
    jw = importlib.util.module_from_spec(spec2)
    spec2.loader.exec_module(jw)
    bad = set()
    path = os.path.join(src, "bad", "ja")
    if os.path.exists(path):
        for line in open(path, encoding="utf-8"):
            line = line.strip()
            if line:
                bad.add(line)
                bad.add(jw.kana(line))
    lex = jw.lexicon(bad)
    rude = set("ちんちん ちんこ ちんぽ まんこ おっぱい うんこ うんち しっこ おしっこ じじい ばばあ くそじじい きんたま いじめ しり けつ へんたい".split())
    words = {}
    for r, (rank, noun) in lex.items():
        if r in rude:
            continue
        u = r.translate(SMALL_TO_BIG)
        if not (3 <= len(u) <= 8):
            continue
        if u not in words or rank < words[u]:
            words[u] = rank
    ranked = sorted(words, key=lambda u: words[u])
    common = set(ranked[:14000])
    sets = {u: frozenset(u) for u in ranked}
    # few Japanese words use seven different kana, so a puzzle's letters are a common word of five or six kana
    # plus the most-used kana to make seven (no pangram needed in Japanese; the longest word scores the bonus)
    freq = defaultdict(int)
    for u in ranked[:6000]:
        for ch in set(u):
            freq[ch] += 1
    top = sorted(freq, key=lambda ch: -freq[ch])[:14]
    pangrams = [u for u in ranked[:9000] if len(sets[u]) == 7]
    rnd0 = random.Random("wordhive-ja-seed")
    for u in ranked[:7000]:
        if 5 <= len(sets[u]) <= 6:
            extra = [ch for ch in top if ch not in sets[u]]
            rnd0.shuffle(extra)
            sets[u + "*"] = sets[u] | frozenset(extra[: 7 - len(sets[u])])
            pangrams.append(u + "*")
    by_letters = defaultdict(list)
    for u in ranked:
        if len(sets[u]) <= 7 and u in common:
            by_letters[sets[u]].append(u)
    cands, seen = [], set()
    for pw in pangrams:
        L = sets[pw]
        if L in seen:
            continue
        seen.add(L)
        inside = [u for s, us in by_letters.items() if s <= L for u in us]
        if not pw.endswith("*") and pw not in inside:
            inside.append(pw)
        for centre in L:
            ans = [u for u in inside if centre in u]
            if 12 <= len(ans) <= 55:
                cands.append((centre + "".join(sorted(L - {centre})), ans))
    rnd = random.Random("wordhive-ja")
    rnd.shuffle(cands)
    used, picks = set(), []
    for letters, ans in cands:
        k = frozenset(letters)
        if k in used:
            continue
        used.add(k)
        picks.append((letters, ans))
        if len(picks) >= KEEP:
            break
    vocab = sorted({u for _, a in picks for u in a}, key=lambda u: words[u])
    ix = {u: i for i, u in enumerate(vocab)}
    data = {"words": vocab, "puzzles": [[l, sorted(ix[u] for u in a)] for l, a in picks]}
    with open(os.path.join(OUT, "ja.json"), "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
    sizes = [len(a) for _, a in picks]
    print("ja words", len(words), "pangrams", len(pangrams), "puzzles", len(picks), "answers avg", round(sum(sizes) / max(1, len(sizes)), 1))


if __name__ == "__main__":
    main()
