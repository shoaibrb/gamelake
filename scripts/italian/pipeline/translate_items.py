#!/usr/bin/env python3
"""Translate every extracted locale site (items.json) into Italian with the Claude API.

Input : items.json (from extract.mjs), glossary.json
Output: results.json  {id: "<Italian TypeScript expression>"}
Usage : translate_items.py [--only failures.json]
The API key is read from KEY_FILE and never printed. Spend is tracked in usage.jsonl and the
run stops at HARD_CAP_USD.
"""
import json, os, re, sys, time, threading, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor

KEY_FILE = "/tmp/claude-0/it/.env"
GLOSSARY = "/home/claude/gamelake/scripts/italian/glossary.json"
ITEMS = os.environ.get("IT_ITEMS", "/tmp/claude-0/it/items.json")
RESULTS = os.environ.get("IT_RESULTS", "/tmp/claude-0/it/results.json")
USAGE_LOG = "/tmp/claude-0/it/usage.jsonl"
MODEL = "claude-sonnet-5-5"
PRICE_IN, PRICE_OUT = 2.0, 10.0
HARD_CAP_USD = 22.0
CHUNK_CHARS = 6000
WORKERS = 8
lock = threading.Lock()

RULES = """You write Italian for GameLake, a casual browser games portal. You are NOT translating word for word: you write
what a native Italian speaker who loves these games would write for Italian players.

Style:
- Informal 'tu' (imperatives: Gioca, Scegli, Tocca). Short natural sentences. No calques from English.
- UI strings (buttons, labels, hints) must stay short: choose the shortest natural wording.
- SEO titles and descriptions (keys like gameSeo, seo, title, description): write them for Italian Google searches, using the
  glossary name of the game and the way Italians actually search (e.g. "Campo minato gratis online"), same length limits as the English.
- Use the Italian names of card games and terms as Italians know them (carte francesi vs napoletane: GameLake uses a standard
  52-card deck, so say "carte" / "mazzo da 52 carte"; semi: cuori, quadri, fiori, picche).
- Couples questions: warm, natural, conversational. The question may be asked of any partner, so avoid gender-marked forms
  (past participles, adjectives) where Italian allows; rewrite so it works for anyone. Use 'tu'.
- Use the glossary game names and terms exactly. Never translate Hops, Shelly, Pip, GameLake or card/die symbols.
- Italian has two plural forms (1 / other). If the English builds a plural from a number (e.g. `${n} games`), keep the same
  code shape and write wording correct for every number (singular only for 1 if the English already special-cases it).
- Elisions and apostrophes: Italian uses ' (as in "l'amore"). Inside single-quoted strings escape it, or better keep the
  quoting style of the English and use \u2019 (typographic apostrophe) for apostrophes.

Code rules (the output is spliced into TypeScript source):
- Output the Italian version of the same TypeScript expression: same kind (string, template literal, array, object, arrow function).
- Keep everything that is code: ${...} placeholders, function parameters, object keys, numbers that are data, \\n escapes, HTML tags,
  emoji, and quoting style (use backticks only if the English did). Arrays must keep the exact same number of elements in the same order.
- Inside double-quoted strings use Italian typographic quotes «» for quotation, never a bare ".
- Keep the original indentation style and line breaks of multi-line expressions.
- Do not add comments. Do not wrap in code fences."""

FORMAT = """Reply with one block per item, exactly:
@@ITEM <id>
<the Italian TypeScript expression>
@@END
No text outside blocks."""


def key():
    return open(KEY_FILE).read().split("=", 1)[1].strip()


def spent():
    if not os.path.exists(USAGE_LOG):
        return 0.0
    return sum(json.loads(l)["cost"] for l in open(USAGE_LOG))


def call(system, user, max_tokens=16000, tries=5):
    for attempt in range(tries):
        if spent() >= HARD_CAP_USD:
            raise SystemExit("Hard cap reached.")
        body = json.dumps({"model": MODEL, "max_tokens": max_tokens, "system": system, "thinking": {"type": "between_tools"},
                           "messages": [{"role": "user", "content": user}]}).encode()
        req = urllib.request.Request("https://api.anthropic.com/v1/messages", data=body, headers={
            "x-api-key": key(), "anthropic-version": "2023-06-01", "content-type": "application/json"})
        t0 = time.time()
        try:
            with urllib.request.urlopen(req, timeout=900) as r:
                data = json.load(r)
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503, 529):
                time.sleep(5 * (attempt + 1))
                continue
            raise SystemExit(f"API error {e.code}")
        except Exception:
            time.sleep(5 * (attempt + 1))
            continue
        u = data["usage"]
        cost = (u["input_tokens"] * PRICE_IN + u["output_tokens"] * PRICE_OUT) / 1e6
        with lock:
            with open(USAGE_LOG, "a") as f:
                f.write(json.dumps({"in": u["input_tokens"], "out": u["output_tokens"], "cost": cost,
                                    "secs": round(time.time() - t0, 1), "stop": data.get("stop_reason")}) + "\n")
        return "".join(b["text"] for b in data["content"] if b["type"] == "text"), data.get("stop_reason")
    raise SystemExit("API kept failing.")


def parse(text):
    out = {}
    for m in re.finditer(r"@@ITEM (\d+)\n(.*?)\n@@END", text, re.S):
        out[int(m.group(1))] = m.group(2)
    return out


def main():
    glossary = json.load(open(GLOSSARY, encoding="utf-8"))
    items = json.load(open(ITEMS))
    hints = {}
    only = None
    if "--only" in sys.argv:
        fails = json.load(open(sys.argv[sys.argv.index("--only") + 1]))
        only = {int(k) for k in fails}
        hints = {int(k): v for k, v in fails.items()}
    results = json.load(open(RESULTS)) if os.path.exists(RESULTS) else {}
    results = {int(k): v for k, v in results.items()}

    todo = []
    for it in items:
        i = it["id"]
        if only is not None and i not in only:
            continue
        if only is None and i in results:
            continue
        last = it["keyPath"].split(".")[-1]
        g = glossary["games"].get(it.get("gameId") or "")
        if g and last in ("name", "slug") and only is None:
            results[i] = json.dumps(g[last], ensure_ascii=False)
            continue
        todo.append(it)

    chunks, cur, size = [], [], 0
    for it in todo:
        if cur and size + it["enLen"] > CHUNK_CHARS:
            chunks.append(cur)
            cur, size = [], 0
        cur.append(it)
        size += it["enLen"]
    if cur:
        chunks.append(cur)
    print(f"items to translate: {len(todo)} in {len(chunks)} requests", flush=True)

    system = RULES + "\n\nGlossary (JSON):\n" + json.dumps(glossary, ensure_ascii=False)

    def run(chunk):
        parts = []
        for it in chunk:
            h = f"\n(Previous attempt was rejected: {hints[it['id']]}. Fix it.)" if it["id"] in hints else ""
            parts.append(f"@@ITEM {it['id']} | {it['file']} | {it['keyPath']}{h}\n{it['en']}")
        text, stop = call(system, "Translate these items.\n" + FORMAT + "\n\n" + "\n".join(parts))
        got = parse(text)
        with lock:
            results.update(got)
            json.dump({str(k): v for k, v in results.items()}, open(RESULTS, "w"), ensure_ascii=False)
        missing = [it["id"] for it in chunk if it["id"] not in got]
        return len(got), missing, stop

    done = 0
    with ThreadPoolExecutor(WORKERS) as ex:
        for n, missing, stop in ex.map(run, chunks):
            done += 1
            print(f"chunk {done}/{len(chunks)}: {n} items, missing {len(missing)}, stop={stop}, spent=${spent():.2f}", flush=True)
    json.dump({str(k): v for k, v in results.items()}, open(RESULTS, "w"), ensure_ascii=False)
    print("results:", len(results), "of", len(items))


if __name__ == "__main__":
    main()
