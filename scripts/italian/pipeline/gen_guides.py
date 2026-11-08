#!/usr/bin/env python3
"""Write the Italian game-page guides (src/content/guides/it.ts) from the English source guides.

Reads guides_items.json (from guides_extract.mjs). Writes guides_results.json {gameId|labels: expression}.
Reuses the API caller and spend tracking from translate_items.py.
"""
import json, os, re, sys
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, "/tmp/claude-0/it")
import translate_items as T

OUT = "/tmp/claude-0/it/guides_results.json"
SRC = json.load(open("/tmp/claude-0/it/guides_items.json"))
glossary = json.load(open(T.GLOSSARY, encoding="utf-8"))
short = {k for k, v in glossary["games"].items() if v.get("shortGuide")}

EXTRA = """
These are the on-page guides under each game (intro, how to play, tips, FAQ). Write them for Italians searching in Italian:
- The intro's first sentence says what the game is and that it is free in the browser, using the glossary name of the game
  (e.g. "Gioca a campo minato online gratis ..."), then one or two sentences on what makes this version good.
- FAQ questions are phrased the way Italians really search ("Come si gioca a ...?", "Quali sono le regole di ...?", "... è gratis?").
- Keep what is true of THIS game on GameLake (modes, Teach me, daily, Hops) exactly as in the English; do not invent features.
- Where the English explains terms that Italians know under another name (e.g. Solitario/Klondike, Dama, Tris, Forza 4), use the Italian name.
- Keep the object keys: intro, howTo, tips, faq (faq = array of [question, answer] pairs). Same number of howTo steps, tips and
  FAQ pairs as the English unless this is a SHORT guide (see below).
"""
SHORT = """
SHORT guide (low Italian search demand): intro of two sentences, at most 4 howTo steps, at most 2 tips, at most 2 FAQ pairs.
Cover only the basic rules and how it plays on GameLake."""


def parse(text):
    return {m.group(1): m.group(2) for m in re.finditer(r"@@ITEM (\S+)\n(.*?)\n@@END", text, re.S)}


def main():
    res = json.load(open(OUT)) if os.path.exists(OUT) else {}
    todo = [g for g in SRC["games"] if g["id"] not in res]
    if "labels" not in res:
        todo.insert(0, {"id": "labels", "en": SRC["labels"]})
    chunks, cur, size = [], [], 0
    for g in todo:
        if cur and size + len(g["en"]) > 6000:
            chunks.append(cur)
            cur, size = [], 0
        cur.append(g)
        size += len(g["en"])
    if cur:
        chunks.append(cur)
    print(f"guides to write: {len(todo)} in {len(chunks)} requests", flush=True)
    system = T.RULES + EXTRA + "\n\nGlossary (JSON):\n" + json.dumps(glossary, ensure_ascii=False)

    def run(chunk):
        parts = []
        for g in chunk:
            tag = " [SHORT guide]" if g["id"] in short else ""
            name = glossary["games"].get(g["id"], {}).get("name", "")
            parts.append(f"@@ITEM {g['id']} | game id: {g['id']} | Italian name: {name}{tag}\n{g['en']}")
        user = "Write the Italian version of each item.\nReply with one block per item, exactly:\n@@ITEM <id>\n<Italian TypeScript object>\n@@END\n\n" + "\n".join(parts)
        if any(g["id"] in short for g in chunk):
            user += "\n" + SHORT
        text, stop = T.call(system, user)
        got = parse(text)
        with T.lock:
            res.update(got)
            json.dump(res, open(OUT, "w"), ensure_ascii=False)
        return len(got), stop

    with ThreadPoolExecutor(T.WORKERS) as ex:
        for i, (n, stop) in enumerate(ex.map(run, chunks), 1):
            print(f"chunk {i}/{len(chunks)}: {n} guides, stop={stop}, spent=${T.spent():.2f}", flush=True)
    print("done:", len(res), "of", len(SRC["games"]) + 1)


if __name__ == "__main__":
    main()
