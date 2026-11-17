#!/usr/bin/env python3
"""
Japanese word lists for the word games, built offline (run: python3 -I scripts/japanese/words.py <ldnoobw ja file>).

Japanese word games play in hiragana (src/games/shared/kana.ts). Words come from wordfreq's Japanese list
(Robyn Speer et al., data CC BY-SA 4.0), read with UniDic (unidic-lite, BSD) through fugashi (MIT): a word counts
when it is a single dictionary word (noun, verb or adjective in its dictionary form, adverb), not a name, and its
reading is plain hiragana (no ー). Answers are everyday common nouns. Bad words: LDNOOBW (CC BY 4.0) plus the
short lists below (and GameLake's content rules: no pig/pork words, nothing Israel-related).

Writes:
  src/games/wordguess/words/ja.answers.json, ja.valid.json   five-kana words
  src/games/wordladder/words/ja3.json, ja4.json, ja5.json      ladders (same format as the other languages)
"""
import importlib.util
import json
import os
import random
import sys
from collections import defaultdict

import fugashi
from wordfreq import top_n_list

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
WG = os.path.join(ROOT, "src", "games", "wordguess", "words")
WL = os.path.join(ROOT, "src", "games", "wordladder", "words")

BASIC = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわん"
VOICED = "がぎぐげござじずぜぞだぢづでどばびぶべぼぱぴぷぺぽ"
SMALL = "ぁぃぅぇぉっゃゅょ"
HIRA = set(BASIC + VOICED + SMALL)

# content rules and words nobody wants as a puzzle answer
NOT_WORDS = set("""
ぶた ぶたにく とんかつ べーこん はむ そーせーじ さらみ いのしし ぶたじる ぶたどん ちゃーしゅー ぽーく
いすらえる ゆだや
しね ころす ばか あほ くそ きちがい ぶす でぶ はげ ちび ひとごろし ばくにゅう うつびょう よっぱらい さつじん
しけい じさつ ばくだん せんそう しんだ たいほ はんざい ごうかん みなごろし ちくしょう あくりょう しゅっけつ
とうにょう ぼうりょく くつじょく しゅうじん とりしらべ しにがみ ころしや
""".split())


def kana(s):
    return "".join(chr(ord(c) - 0x60) if "ァ" <= c <= "ヶ" else c for c in s)


def lexicon(bad):
    """{reading: (rank, is_answer_noun)} for every usable word, most common first."""
    t = fugashi.Tagger()
    out = {}
    for rank, w in enumerate(top_n_list("ja", 100000)):
        toks = list(t(w))
        if len(toks) != 1:
            continue
        m = toks[0]
        f = m.feature
        if any("\u30a0" <= c <= "\u30ff" for c in w):
            continue  # katakana loanwords read oddly in hiragana
        if f.pos1 not in ("名詞", "動詞", "形容詞", "副詞", "形状詞"):
            continue
        if f.pos2 in ("固有名詞", "数詞", "助数詞") or f.pos2 is None:
            continue
        if f.pos1 in ("動詞", "形容詞") and (f.lemma or "").split("-")[0] != w:
            continue  # dictionary forms only
        r = kana(f.kana or "")
        if not r or any(c not in HIRA for c in r) or r[0] in SMALL:
            continue
        if r in bad or w in bad or r in NOT_WORDS:
            continue
        noun = f.pos1 == "名詞" and f.pos2 == "普通名詞" and f.pos3 == "一般"
        if r not in out:
            out[r] = (rank, noun)
        elif noun and not out[r][1]:
            out[r] = (out[r][0], True)
    return out


def ladder_tools():
    spec = importlib.util.spec_from_file_location("wl", os.path.join(ROOT, "scripts", "wordladder-words.py"))
    wl = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(wl)
    return wl


def main():
    bad = set()
    if len(sys.argv) > 1:
        for line in open(sys.argv[1], encoding="utf-8"):
            line = line.strip()
            if line:
                bad.add(line)
                bad.add(kana(line))
    lex = lexicon(bad)
    by_len = defaultdict(list)
    for r, (rank, noun) in sorted(lex.items(), key=lambda x: x[1][0]):
        by_len[len(r)].append((r, rank, noun))
    print({L: len(v) for L, v in sorted(by_len.items()) if L <= 7})

    # Word Guess: five kana
    five = by_len[5]
    valid = [r for r, _, _ in five]
    answers = [r for r, rank, noun in five if noun][:520]
    with open(os.path.join(WG, "ja.valid.json"), "w", encoding="utf-8") as f:
        json.dump(sorted(valid), f, ensure_ascii=False, separators=(",", ":"))
    with open(os.path.join(WG, "ja.answers.json"), "w", encoding="utf-8") as f:
        json.dump(answers, f, ensure_ascii=False, separators=(",", ":"))
    print("wordguess", len(answers), "answers", len(valid), "valid")

    # Word Ladder: 3, 4, 5 kana, puzzles as for the other languages
    wl = ladder_tools()
    for L in (3, 4, 5):
        rng = random.Random(f"wordladder-ja")
        accepted = [r for r, _, _ in by_len[L]]
        share = {3: 0.6, 4: 0.5, 5: 0.4}[L]
        n_common = max(150, int(len(accepted) * share))
        common = accepted[:n_common]
        common_set = set(common)
        index = {w: i for i, w in enumerate(accepted)}
        answers = [r for r, _, noun in by_len[L][:n_common] if noun][: max(150, int(n_common * 0.65))]
        ans_set = set(answers)
        nb_all = wl.neighbors_fn(set(accepted), None)
        nb_common = wl.neighbors_fn(common_set, None)
        lo, hi = wl.PAR[L]
        pars = list(range(lo, hi + 1))
        by_par = defaultdict(list)
        starts = answers[:]
        rng.shuffle(starts)
        used = defaultdict(int)
        per = wl.KEEP[L] // len(pars)
        for s in starts:
            if all(len(by_par[p]) >= per * 2 for p in pars):
                break
            dc = wl.bfs(s, nb_common, hi)
            reuse = 4 if L == 3 else 2
            cands = [t for t, d in dc.items() if lo <= d <= hi and t in ans_set and used[t] < reuse]
            cands = [t for t in cands if sum(a == b for a, b in zip(s, t)) <= (1 if L <= 4 else 2)]
            if not cands:
                continue
            da = wl.bfs(s, nb_all, hi)
            cands = [t for t in cands if da.get(t) == dc[t]]
            rng.shuffle(cands)
            for p in pars:
                for t in [t for t in cands if dc[t] == p][: 2 if L == 3 else 1]:
                    by_par[p].append((s, t, p))
                    used[t] += 1
        keep = []
        for p in pars:
            keep += by_par[p][:per]
        left = [x for p in pars for x in by_par[p][per:]]
        keep += left[: max(0, wl.KEEP[L] - len(keep))]
        rng.shuffle(keep)
        data = {"words": accepted, "common": n_common, "answers": sorted(index[w] for w in answers),
                "puzzles": [[index[s], index[t], d] for s, t, d in keep]}
        path = os.path.join(WL, f"ja{L}.json")
        with open(path, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
        print(f"ja{L}: {len(accepted)} words, {n_common} common, {len(answers)} answers, {len(keep)} puzzles "
              f"(per par {({p: len(by_par[p]) for p in pars})}), {os.path.getsize(path) // 1024} KB")


if __name__ == "__main__":
    main()
