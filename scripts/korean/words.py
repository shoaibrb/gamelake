#!/usr/bin/env python3
"""Korean word lists (built offline), like scripts/japanese/words.py:
  src/games/wordguess/words/ko.valid.json, ko.answers.json   Word Guess / Word Quad / Hangman (Medium): words of 5 jamo
  src/games/wordladder/words/ko3.json, ko4.json, ko5.json    ladders of 4, 5, 6 jamo (change one jamo a step: 사랑 → 사람);
                                                             named by level like the other languages (Easy = ko3)
  src/games/wordhive/words/ko.json                           Word Hive: seven jamo, nouns of 2+ syllables (4+ jamo) made of them
Words are stored as basic jamo (src/games/shared/hangul.ts toJamo; hangul.py here is the same split).
Sources: wordfreq (Apache-2.0 code, CC BY-SA 4.0 data) for frequency, Kiwi (kiwipiepy) to keep common nouns (NNG) only,
LDNOOBW (CC BY 4.0) and the content rules to leave words out; the Word Guess answers were picked by hand from those nouns
(scripts/korean/wg_answers.json).
Run: PYTHONHASHSEED=0 python3 scripts/korean/words.py <LDNOOBW ko list>   (fixed hash seed: the same lists every run)
"""
import json, os, random, sys, importlib.util
from collections import defaultdict
from wordfreq import top_n_list
from kiwipiepy import Kiwi
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from hangul import jamo, is_hangul

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
WG = os.path.join(ROOT, "src", "games", "wordguess", "words")
WL = os.path.join(ROOT, "src", "games", "wordladder", "words")
# content rules (no pig/pork, nothing about Israel) on top of the profanity list
BLOCK = ["돼지", "햄", "베이컨", "소시지", "살라미", "페퍼로니", "족발", "삼겹살", "순대", "돈가스", "돈까스", "이스라엘", "유대"]


def nouns(bad):
    k = Kiwi()
    out = []
    for w in top_n_list("ko", 60000):
        if not is_hangul(w) or not 2 <= len(w) <= 5 or w in bad or any(b in w for b in BLOCK):
            continue
        t = k.tokenize(w)
        if len(t) == 1 and t[0].form == w and t[0].tag == "NNG":
            out.append(w)
    return out


def main():
    bad = set()
    if len(sys.argv) > 1:
        bad = {l.strip() for l in open(sys.argv[1], encoding="utf-8") if l.strip()}
    ns = nouns(bad)
    by_len = defaultdict(list)
    for w in ns:
        by_len[len(jamo(w))].append(jamo(w))
    print({L: len(v) for L, v in sorted(by_len.items()) if L <= 8})

    picked = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "wg_answers.json"), encoding="utf-8"))
    answers = []
    for w in picked:
        j = jamo(w)
        if len(j) == 5 and w not in bad and not any(b in w for b in BLOCK) and j not in answers:
            answers.append(j)
    valid = sorted(set(by_len[5]) | set(answers))
    json.dump(valid, open(os.path.join(WG, "ko.valid.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    json.dump(answers, open(os.path.join(WG, "ko.answers.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print("wordguess", len(answers), "answers", len(valid), "valid")

    hive(ns)
    spec = importlib.util.spec_from_file_location("wl", os.path.join(ROOT, "scripts", "wordladder-words.py"))
    wl = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(wl)
    for L in (4, 5, 6):
        P = L - 1  # tuning of the other languages' lengths 3, 4, 5
        rng = random.Random("wordladder-ko")
        accepted = by_len[L]
        n_common = max(150, int(len(accepted) * {3: 0.6, 4: 0.5, 5: 0.4}[P]))
        common = accepted[:n_common]
        index = {w: i for i, w in enumerate(accepted)}
        answers_l = common[: max(150, int(n_common * 0.65))]
        ans_set = set(answers_l)
        nb_all = wl.neighbors_fn(set(accepted), None)
        nb_common = wl.neighbors_fn(set(common), None)
        lo, hi = wl.PAR[P]
        pars = list(range(lo, hi + 1))
        by_par = defaultdict(list)
        starts = answers_l[:]
        rng.shuffle(starts)
        used = defaultdict(int)
        per = wl.KEEP[P] // len(pars)
        for s in starts:
            if all(len(by_par[p]) >= per * 2 for p in pars):
                break
            dc = wl.bfs(s, nb_common, hi)
            cands = [t for t, d in dc.items() if lo <= d <= hi and t in ans_set and used[t] < (4 if P == 3 else 2)]
            cands = [t for t in cands if sum(a == b for a, b in zip(s, t)) <= (1 if P <= 4 else 2)]
            if not cands:
                continue
            da = wl.bfs(s, nb_all, hi)
            cands = [t for t in cands if da.get(t) == dc[t]]
            rng.shuffle(cands)
            for p in pars:
                for t in [t for t in cands if dc[t] == p][: 2 if P == 3 else 1]:
                    by_par[p].append((s, t, p))
                    used[t] += 1
        keep = []
        for p in pars:
            keep += by_par[p][:per]
        keep += [x for p in pars for x in by_par[p][per:]][: max(0, wl.KEEP[P] - len(keep))]
        rng.shuffle(keep)
        data = {"words": accepted, "common": n_common, "answers": sorted(index[w] for w in answers_l),
                "puzzles": [[index[s], index[t], d] for s, t, d in keep]}
        path = os.path.join(WL, f"ko{L - 1}.json")
        json.dump(data, open(path, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
        print(f"ko{L}: {len(accepted)} words, {n_common} common, {len(keep)} puzzles {({p: len(by_par[p]) for p in pars})}")


HIVE_OUT = os.path.join(ROOT, "src", "games", "wordhive", "words", "ko.json")
# words a puzzle should never ask for even when the noun list has them
HIVE_SKIP = set("낙태 사탄 마약 자살 살인 시체 총기 테러 도박 섹스 성기 음란 변태 강간 폭행 학대 범죄 감옥 사형".split())


def hive(ns):
    words = [w for w in ns[:9000] if w not in HIVE_SKIP]
    rank = {jamo(w): i for i, w in reversed(list(enumerate(words)))}
    ranked = sorted(rank, key=lambda u: rank[u])
    sets = {u: frozenset(u) for u in ranked}
    by_letters = defaultdict(list)
    for u in ranked:
        if len(sets[u]) <= 7:
            by_letters[sets[u]].append(u)
    cands, seen = [], set()
    for pw in ranked[:4000]:
        L = sets[pw]
        if len(L) != 7 or L in seen:
            continue
        seen.add(L)
        inside = [u for s, us in by_letters.items() if s <= L for u in us]
        for centre in L:
            ans = [u for u in inside if centre in u]
            if 15 <= len(ans) <= 55:
                cands.append((centre + "".join(sorted(L - {centre})), ans))
    rnd = random.Random("wordhive-ko")
    rnd.shuffle(cands)
    used, picks = set(), []
    for letters, ans in cands:
        if frozenset(letters) in used:
            continue
        used.add(frozenset(letters))
        picks.append((letters, ans))
        if len(picks) >= 420:
            break
    vocab = sorted({u for _, a in picks for u in a}, key=lambda u: rank[u])
    ix = {u: i for i, u in enumerate(vocab)}
    data = {"words": vocab, "puzzles": [[l, sorted(ix[u] for u in a)] for l, a in picks]}
    json.dump(data, open(HIVE_OUT, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print("wordhive ko puzzles", len(picks), "vocab", len(vocab), "avg", round(sum(len(a) for _, a in picks) / max(1, len(picks)), 1))


if __name__ == "__main__":
    main()
