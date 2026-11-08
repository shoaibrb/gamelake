#!/usr/bin/env python3
"""Italian strategy guides: plan slugs, then write each article from the English source.

Usage: gen_articles.py plan | write [slug ...] | link
The API key is read from /tmp/claude-0/it/.env and never printed; spend is tracked in usage.jsonl.
"""
import json, os, re, sys, glob, time, threading, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor

ROOT = "/home/claude/gamelake"
EN = f"{ROOT}/src/content/articles/en"
OUT = f"{ROOT}/src/content/articles/it"
WORK = "/tmp/claude-0/it"
PLAN = f"{WORK}/art_plan.json"
USAGE = f"{WORK}/usage.jsonl"
MODEL = "claude-sonnet-5-5"
CAP = 40.0
SKIP = {"halloween-word-scramble", "thanksgiving-word-scramble", "christmas-word-scramble"}
lock = threading.Lock()


def key():
    return open(f"{WORK}/.env").read().split("=", 1)[1].strip()


def spent():
    return sum(json.loads(l)["cost"] for l in open(USAGE)) if os.path.exists(USAGE) else 0.0


def call(system, user, max_tokens=20000):
    for attempt in range(5):
        if spent() >= CAP:
            raise SystemExit("cap")
        body = json.dumps({"model": MODEL, "max_tokens": max_tokens, "system": system,
                           "thinking": {"type": "between_tools"},
                           "messages": [{"role": "user", "content": user}]}).encode()
        req = urllib.request.Request("https://api.anthropic.com/v1/messages", data=body, headers={
            "x-api-key": key(), "anthropic-version": "2023-06-01", "content-type": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=900) as r:
                d = json.load(r)
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503, 529):
                time.sleep(5 * (attempt + 1)); continue
            raise SystemExit(f"API {e.code}")
        except Exception:
            time.sleep(5 * (attempt + 1)); continue
        u = d["usage"]
        c = (u["input_tokens"] * 2 + u["output_tokens"] * 10) / 1e6
        with lock:
            open(USAGE, "a").write(json.dumps({"in": u["input_tokens"], "out": u["output_tokens"], "cost": c, "stop": d.get("stop_reason")}) + "\n")
        return "".join(b["text"] for b in d["content"] if b["type"] == "text"), d.get("stop_reason")
    raise SystemExit("API failing")


def english():
    out = {}
    for f in sorted(glob.glob(f"{EN}/*.ts")):
        s = os.path.basename(f)[:-3]
        if s in SKIP: continue
        t = open(f).read()
        out[s] = dict(src=t, title=re.search(r'\n  "?title"?:\s*["`](.*?)["`],?\n', t, re.S).group(1), game=re.search(r'"?game"?: "(.*?)"', t).group(1))
    return out


def games_map():
    """English slug / game id -> (Italian name, Italian slug) read from games.ts."""
    s = open(f"{ROOT}/src/lib/games.ts").read()
    m = {}
    for blk in re.finditer(r'id: "([a-z0-9-]+)",.*?name: \{(.*?)\},\s*slug: \{(.*?)\}', s, re.S):
        gid, names, slugs = blk.groups()
        n = re.search(r'it: "(.*?)"', names); sl = re.search(r'it: "(.*?)"', slugs); en = re.search(r'en: "(.*?)"', slugs)
        if n and sl and en: m[en.group(1)] = (n.group(1), sl.group(1), gid)
    return m


HINTS = """Italian search demand (Ahrefs, Italy, monthly): giochi online gratis 66K; campo minato 23K; tris 22K; parole crociate 15K; 2048 14K;
indovina la parola 4.2K; impiccato 3.4K; regole burraco 3.8K; trova le differenze 1.9K; forza 4 1.8K; giochi di parole 1.7K;
come si gioca a solitario 1.6K; regole poker 1.6K; regole dama 900; giochi da fare in coppia 700; come giocare a scacchi 600;
backgammon 200; mahjong 150; battaglia navale 100. Italians search with 'regole di ...', 'come si gioca a ...', 'come vincere a ...',
'trucchi ...', 'strategia ...', 'domande per ...' (couples)."""


def plan():
    eng = english()
    gm = games_map()
    plan = json.load(open(PLAN)) if os.path.exists(PLAN) else {}
    todo = [s for s in eng if s not in plan]
    sysmsg = ("You choose Italian URL slugs for GameLake strategy guides. Each slug is the main Italian search phrase for that guide: lower-case ASCII, "
              "words joined by '-', no accents/apostrophes, 2-6 words, unique, no trademarks (say 'forza-4', not Connect 4; 'battaglia-navale' is a trademark-free common name; "
              "avoid Monopoly/Cluedo-type brand names). Prefer the phrasing Italians actually type.\n" + HINTS +
              "\nReply with JSON only: {\"<english-slug>\": \"<italian-slug>\", ...}")
    for i in range(0, len(todo), 40):
        chunk = todo[i:i + 40]
        user = "\n".join(f"{s} | game {eng[s]['game']} | {eng[s]['title']}" for s in chunk)
        txt, _ = call(sysmsg, user, 8000)
        d = json.loads(re.search(r"\{.*\}", txt, re.S).group(0))
        plan.update({k: v for k, v in d.items() if k in eng})
        json.dump(plan, open(PLAN, "w"), indent=1, ensure_ascii=False)
    # uniqueness
    seen = {}
    for k, v in plan.items(): seen.setdefault(v, []).append(k)
    dup = {v: ks for v, ks in seen.items() if len(ks) > 1}
    print(len(plan), "planned; duplicates:", dup)


RULES = """You write Italian strategy guides for GameLake (gamelake.com), a friendly browser-games portal. You receive an English guide as a TypeScript
file and return the Italian version as a COMPLETE TypeScript file of the same shape (type TranslatedArticle). You are not translating word for word:
write what a native Italian games writer would publish for Italians searching on Google, with natural phrasing, informal 'tu', short sentences.

Keep identical to the English: the section/block/list-item/FAQ counts and order, every number, rule and fact, every diagram spec (kind, positions, cells,
highlights) copied verbatim. Translate only the diagram's alt, caption and word-like text fields (handLabel, labels, theme names...).
If a diagram draws real words (kinds letters, wordsearch, wordguess, crossword, groups, nonogram clues made of words) or the guide lists words
(hangman words, word ladder steps, starting words, scramble words), use REAL, common Italian words that make the same teaching point: same lengths and
same letter positions, grid words must really be in the grid, ladders must change one letter per step, ASCII letters only (no accents) in diagram words
and in 5-letter game words. MANDATORY for word diagrams: do NOT leave English letters or words in a diagram spec. Re-invent every word diagram with Italian words of the same
shape. Before answering, check each one: for kind letters the caption's example words must match the slots pattern exactly (slot by slot) and must not
contain any 'used' (missed) letter; for wordsearch every listed word must be traceable in the grid in the stated cells; for wordguess every row's marks must be
exactly what the real rules give against the answer; for crossword fills the crossing letters must agree. Any example word you cite in the prose must be a real,
common Italian word that really fits. Write in the text the numbers that are true for Italian (letter frequencies of Italian: E, A, I, O are the most common letters;
common Italian endings -ARE, -ERE, -IRE, -ZIONE, -MENTE, -ONE; Q is always followed by U). Adapt English-only advice (English letter frequency, English
spellings, American holidays, 'Y' words) to Italian equivalents instead of translating it.

Use these exact in-game labels where the guide names them: Facile / Medio / Difficile, Insegnami (Teach me), Gioca ora (Play now), Nuova partita, Annulla,
Suggerimento, Classifica, Sfida un amico (Play a friend), Sullo stesso telefono, Ogni giorno. Hops, Shelly, Pip and GameLake keep their names.
Use the Italian game names given in the table below as link text and in prose. For couples guides: warm, natural, works for any partner (avoid
gender-marked adjectives/participles when Italian allows), and never 'win' wording.

Header fields: source = the English slug (file name), slug = the Italian slug given, game = same as English, title = H1 in natural Italian search phrasing,
seoTitle ends with ' | GameLake' and is at most 60 characters in total, description at most 155 characters, published and updated = "2026-11-08",
related = the same ENGLISH slugs as the English file. Count characters exactly for seoTitle and description (shorten rather than risk going over).
Text markup: only **bold** and [text](/path/). Keep every link target exactly as in the English (they are rewritten by code); translate only the link text.
Quote style: use double-quoted TS strings and escape inner double quotes as \\" or use «» for quotations. Apostrophes are fine inside double quotes.
Import line: `import type { TranslatedArticle } from "../types";` and `const article: TranslatedArticle = {...}; export default article;`.
Output only the TypeScript file, no code fences, no commentary."""


def write_one(slug, eng, plan, gm):
    path = f"{OUT}/{slug}.ts"
    if os.path.exists(path): return "skip"
    table = "\n".join(f"{en} -> {n} (link /games/{en}/)" for en, (n, sl, gid) in gm.items())
    guides = "\n".join(f"{k} -> {v}" for k, v in plan.items())
    user = (f"Italian slug for this guide: {plan[slug]}\nEnglish slug (source): {slug}\n\nItalian game names:\n{table}\n\n"
            f"Slugs of the other Italian guides (for your reference only; keep links as in English):\n{guides}\n\nENGLISH FILE:\n{eng[slug]['src']}")
    txt, stop = call(RULES, user)
    txt = re.sub(r"^```[a-z]*\n|\n```\s*$", "", txt.strip())
    if stop == "max_tokens" or "export default article" not in txt:
        return "bad:" + str(stop)
    open(path, "w").write(txt + "\n")
    return "ok"


def write(only):
    eng = english(); gm = games_map(); plan_ = json.load(open(PLAN))
    todo = only or [s for s in eng if s in plan_]
    os.makedirs(OUT, exist_ok=True)
    with ThreadPoolExecutor(6) as ex:
        for s, r in zip(todo, ex.map(lambda s: write_one(s, eng, plan_, gm), todo)):
            print(s, r, flush=True)
    print("spent", round(spent(), 2))


def link():
    """Rewrite English link targets to Italian pages and build the registry."""
    eng = english(); gm = games_map(); plan_ = json.load(open(PLAN))
    have = {os.path.basename(f)[:-3] for f in glob.glob(f"{OUT}/*.ts") if not f.endswith("index.ts")}
    bad = []
    extra = {}
    for f in glob.glob(f"{ROOT}/src/games/**/*.ts", recursive=True):
        for m in re.finditer(r'"?slug"?: \{[^}]*?"?en"?: "([^"]+)"[^}]*?"?it"?: "([^"]+)"', open(f).read()):
            extra[m.group(1)] = m.group(2)
    for s in sorted(have):
        p = f"{OUT}/{s}.ts"; t = open(p).read()
        def g(m):
            e = m.group(1)
            if e in gm: return f"](/it/giochi/{gm[e][1]}/)"
            if e in extra: return f"](/it/giochi/{extra[e]}/)"
            bad.append((s, m.group(0))); return m.group(0)
        t = re.sub(r"\]\(/games/([a-z0-9-]+)/\)", g, t)
        def gd(m):
            e = m.group(1)
            if e in have and e in plan_: return f"](/it/guide/{plan_[e]}/)"
            return m.group(0)
        t = re.sub(r"\]\(/guides/([a-z0-9-]+)/\)", gd, t)
        inv = {v: k for k, v in plan_.items()}
        t = re.sub(r"\]\(/it/guide/([a-z0-9-]+)/\)", lambda m: m.group(0) if inv.get(m.group(1)) in have else f"](/guides/{inv[m.group(1)]}/)", t)
        t = t.replace("](/couples-games/)", "](/it/giochi-per-coppie/)")
        open(p, "w").write(t)
    names = sorted(have)
    lines = ['import type { TranslatedArticle } from "../types";']
    ids = []
    for s in names:
        v = "t_" + s.replace("-", "_"); ids.append(v)
        lines.append(f'import {v} from "./{s}";')
    lines += ["", "/** Italian guides, written for the Italian market (slugs from the Italian searches). */",
              "export const translations: TranslatedArticle[] = ["] + [f"  {v}," for v in ids] + ["];", ""]
    open(f"{OUT}/index.ts", "w").write("\n".join(lines))
    print(len(names), "articles linked; unknown game links:", bad)


if __name__ == "__main__":
    c = sys.argv[1]
    if c == "plan": plan()
    elif c == "write": write(sys.argv[2:])
    elif c == "link": link()
