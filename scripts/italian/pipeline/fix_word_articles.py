#!/usr/bin/env python3
"""Write/repair the Italian articles that draw real words (Word Guess, word search, ladders, hangman, crossword, groups).

Usage: fix_word_articles.py <english-slug> ...   (works on /tmp/claude-0/it/word/<slug>.ts, then copies to src when clean)
Every diagram word is checked against the Italian word lists; the errors are sent back to the model (up to 3 rounds).
"""
import json, os, re, subprocess, sys, glob, shutil
sys.path.insert(0, os.path.dirname(__file__))
import gen_articles as G
from concurrent.futures import ThreadPoolExecutor

ROOT = G.ROOT
WORK = "/tmp/claude-0/it/word"
os.makedirs(WORK, exist_ok=True)
G.OUT = WORK  # this script only writes into the work folder


def words():
    W = set()
    for f in glob.glob(f"{ROOT}/src/games/wordguess/words/it.*.json") + glob.glob(f"{ROOT}/src/games/wordladder/words/it*.json"):
        W |= {w.upper() for w in re.findall(r"[A-Za-z]+", open(f).read())}
    W |= {w.upper() for w in re.findall(r"[A-Za-z]{2,}", open(f"{ROOT}/src/games/crossword/bank/it.ts").read())}
    for line in open("/tmp/claude-0/wordsrc/dic/dictionaries/it/index.dic", encoding="utf-8", errors="ignore").read().split("\n")[1:]:
        w = line.split("/")[0].strip()
        if w.isalpha() and w.isascii(): W.add(w.upper())
    return W


def score(g, a):
    m = ["x"] * len(g); left = {}
    for i, c in enumerate(g):
        if c == a[i]: m[i] = "G"
        else: left[a[i]] = left.get(a[i], 0) + 1
    for i, c in enumerate(g):
        if m[i] == "G": continue
        if left.get(c, 0) > 0: m[i] = "P"; left[c] -= 1
    return "".join(m)


def diagrams(o, out):
    if isinstance(o, dict):
        if "kind" in o and isinstance(o["kind"], str): out.append(o)
        for v in o.values(): diagrams(v, out)
    elif isinstance(o, list):
        for v in o: diagrams(v, out)
    return out


def trace(rows, a, b):
    r1, c1 = map(int, a.split(",")); r2, c2 = map(int, b.split(","))
    n = max(abs(r2 - r1), abs(c2 - c1)) + 1; dr = (r2 > r1) - (r2 < r1); dc = (c2 > c1) - (c2 < c1)
    return "".join(rows[r1 + dr * i][c1 + dc * i] for i in range(n))


BAD = re.compile(r"\.\.\. ?no\b|\? No,|meglio sotto|in realtà la|ricontroll|controlla il conteggio|aspetta,|= [A-Z]+\? |\.\.\. meglio|\.\.\. in realtà|-style", re.I)


def strings(o, out):
    if isinstance(o, str): out.append(o)
    elif isinstance(o, dict):
        for v in o.values(): strings(v, out)
    elif isinstance(o, list):
        for v in o: strings(v, out)
    return out


def check(art, W):
    errs = []
    for t in strings(art, []):
        if BAD.search(t): errs.append("stray self-correction / unfinished reasoning in text, rewrite cleanly: " + t[:160])
    for d in diagrams(art, []):
        k = d["kind"]
        if k == "wordguess":
            ws = [d["answer"]] + d["guesses"]
            for w in ws:
                if w.upper() not in W: errs.append(f"wordguess word {w} is not a valid Italian word in our lists")
            marks = [score(g.upper(), d["answer"].upper()) for g in d["guesses"]]
            errs.append(f"INFO wordguess answer {d['answer']}: correct marks (G=orange/right spot, P=teal/elsewhere, x=dark) " + ", ".join(f"{g}={m}" for g, m in zip(d["guesses"], marks)) + " - the alt text and caption must state exactly this")
        elif k == "wordsearch":
            rows = d["rows"]
            if len(rows) <= 8 and len(set(map(len, rows))) == 1 and len(rows[0]) <= 5 and len(rows) != len(rows[0]):
                for i, r in enumerate(rows):
                    if r.upper() not in W: errs.append(f"ladder row {r} is not a valid Italian word")
                    if i and sum(x != y for x, y in zip(r, rows[i - 1])) != 1: errs.append(f"ladder step {rows[i-1]}->{r} must change exactly one letter")
            else:
                for a, b in d.get("found", []):
                    w = trace(rows, a, b)
                    if w.upper() not in W and w[::-1].upper() not in W: errs.append(f"grid word traced from {a} to {b} is '{w}', not an Italian word")
                    else: errs.append(f"INFO grid word {a}->{b} = {w}")
        elif k == "letters" and d.get("slots"):
            sl = d["slots"]; used = {d["tiles"][i] for i in d.get("used", [])}
            errs.append(f"INFO letters diagram slots {sl}, missed letters {sorted(used)}: any example word cited in the caption/text must fit the slots slot by slot and contain none of the missed letters")
        elif k == "crossword":
            rows = d["rows"]; H = len(rows); Wd = len(rows[0])
            def run(cells):
                s = "".join(cells)
                for w in re.findall(r"[A-Z]{2,}", s.replace(".", "#")):
                    if w not in W: errs.append(f"crossword fill {w} is not a valid Italian word")
            for r in rows: run(list(r.upper()))
            for c in range(Wd): run([rows[r][c].upper() for r in range(H)])
    return errs


def dump(paths):
    out = subprocess.run(["tsx", "/tmp/claude-0/it/val/dump.mts", *paths], capture_output=True, text=True, cwd=ROOT)
    return json.loads(out.stdout) if out.stdout.strip() else {}


def one(slug, eng, plan, gm, W):
    path = f"{WORK}/{slug}.ts"
    if not os.path.exists(path):
        G.write_one(slug, eng, plan, gm)
    for rnd in range(4):
        art = dump([path]).get(path, {})
        if "__error" in art or not art:
            errs = ["file does not load: " + str(art)[:300]]
        else:
            errs = check(art, W)
        hard = [e for e in errs if not e.startswith("INFO")]
        if rnd == 3 or not hard and rnd > 0:
            return slug, len(hard), hard[:8]
        info = [e for e in errs if e.startswith("INFO")]
        if not hard and rnd == 0:
            # still send once with the truth tables so alt texts are right
            if not info: return slug, 0, []
        msg = ("Fix this Italian guide. Problems found by a checker (hard errors) and verified facts (INFO):\n" + "\n".join(errs) +
               "\n\nRewrite the WHOLE file fixing every hard error and making all alt texts, captions and prose consistent with the verified facts. Remove any stray thinking text, "
               "ellipses or self-corrections from the prose: the text must read as finished Italian. Same output rules as before.\n\nCURRENT FILE:\n" + open(path).read())
        txt, stop = G.call(G.RULES, msg)
        txt = re.sub(r"^```[a-z]*\n|\n```\s*$", "", txt.strip())
        if stop != "max_tokens" and "export default article" in txt: open(path, "w").write(txt + "\n")
    return slug, -1, []


if __name__ == "__main__":
    eng = G.english(); gm = G.games_map(); plan = json.load(open(G.PLAN)); W = words()
    slugs = sys.argv[1:]
    with ThreadPoolExecutor(5) as ex:
        for slug, n, e in ex.map(lambda s: one(s, eng, plan, gm, W), slugs):
            print(slug, "remaining hard errors:", n, e, flush=True)
    print("spent", round(G.spent(), 2))
