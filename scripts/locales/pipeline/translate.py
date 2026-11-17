#!/usr/bin/env python3
"""Write Dutch (nl), Swedish (sv) or Japanese (ja) versions of extracted locale items with the API.

Usage : translate.py <nl|sv|ja> <items.json> <results.json> [--only failures.json] [--chunk N]
Items : [{id, file, keyPath, gameId, en, ...}]   Results: {id: "<TypeScript expression>"}
The API key is read from KEY_FILE and never printed. Spend (both languages) goes to USAGE_LOG; runs stop at HARD_CAP_USD.
"""
import json, os, re, sys, time, threading, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor

KEY_FILE = "/home/claude/tools/lang/.key"
USAGE_LOG = "/home/claude/tools/lang/usage.jsonl"
ROOT = "/home/claude/gamelake"
MODEL = os.environ.get("MODEL", "claude-sonnet-5-5")
PRICE_IN, PRICE_OUT = 3.0, 15.0
BATCH = os.environ.get("BATCH") == "1"  # Message Batches API: half price, results within the hour
HARD_CAP_USD = float(os.environ.get("CAP", "38"))
WORKERS = int(os.environ.get("WORKERS", "8"))
lock = threading.Lock()

LANG = {
 "nl": dict(name="Dutch", glossary=f"{ROOT}/scripts/dutch/glossary.json", style="""
- Informal 'je/jij' throughout (Speel, Kies, Tik, Sleep). Natural Dutch for the Netherlands and Flanders; no word-for-word calques.
- Common gaming words are fine in Dutch (online, level, score, hint), but use normal Dutch where Dutch players would.
- Use Dutch quotation marks “…” or ‘…’ inside double-quoted strings, never a bare ".
- Card suits: harten, ruiten, klaveren, schoppen. Dice: dobbelsteen/dobbelstenen."""),
 "sv": dict(name="Swedish", glossary=f"{ROOT}/scripts/swedish/glossary.json", style="""
- Informal 'du' throughout (Spela, Välj, Tryck, Dra). Natural everyday Swedish; no word-for-word calques.
- Use Swedish quotation marks ”…” inside double-quoted strings, never a bare ".
- Card suits: hjärter, ruter, klöver, spader. Dice: tärning/tärningar. Swedish compounds are written as one word (no split compounds)."""),
 "ja": dict(name="Japanese", glossary=f"{ROOT}/scripts/japanese/glossary.json", style="""
- Natural Japanese for players in Japan, written the way a Japanese game site writes it (not a translation).
- Sentences polite and friendly (です/ます); buttons, chips and labels short, in dictionary or noun form (遊ぶ, もう一度, 次へ, 決定).
- Katakana loanwords where Japanese players use them (スコア, レベル, オンライン, ヒント, ランキング); otherwise normal Japanese.
- Japanese punctuation (。、！？「」（）), no spaces between Japanese words; quotes inside strings are 「…」, never a bare ".
- No plurals: `${n}ゲーム`, `${n}人`, `${n}回`; use the right counter. If the English builds a plural with a ternary, keep the code shape but both branches may be the same.
- Card suits: ハート、ダイヤ、クラブ、スペード; ranks A K Q J stay as letters. Dice: サイコロ.
- Never use the trademarks オセロ, 上海, 数独, ピクロス, テトリス, ワードル, UNO in names, titles or slugs.
- Word-game data: Word Search theme words are written in katakana only (3–8 kana, no spaces, no ・, no kanji), each word a real
  Japanese word that fits the theme (a theme may change to one that suits Japan). The Japanese word games count kana (文字), not letters:
  Word Guess is 5 hiragana, Hangman and Word Ladder use hiragana."""),
}

RULES = """You write {name} for GameLake, a casual browser games portal. You are NOT translating word for word: you write
what a native {name} speaker who loves these games would write for {name} players.

Style:{style}
- UI strings (buttons, labels, chips, hints) must stay short: choose the shortest natural wording; never longer than needed.
- SEO titles and descriptions (keys like gameSeo, seo, seoTitle, title, metaTitle, description): write them for {name} Google searches,
  using the glossary game name and the way people actually search, keeping the same length limits as the English
  (variant SEO titles ≤ 49 characters, descriptions ≤ 155).
- Couples questions and prompts: warm, natural, conversational; must work for any partner (avoid gendered forms where possible).
- Use the glossary game names and terms exactly. Never translate Hops, Shelly, Pip, GameLake, character names or emoji.
- Content rules: never mention Israel; no pig/pork words (pig, pork, bacon, ham, salami, pepperoni…) — if the English has one,
  write a neutral alternative of the same kind.
- If the English builds a plural from a number (e.g. `${{n}} games`), keep the same code shape and write wording correct for every number.

Code rules (the output is spliced into TypeScript source):
- Output the {name} version of the same TypeScript expression: same kind (string, template literal, array, object, arrow function).
- Keep everything that is code: ${{...}} placeholders, function parameters, object keys, identifiers, numbers that are data,
  \\n escapes, HTML tags, emoji, and quoting style (use backticks only if the English did).
- Arrays keep the exact same number of elements in the same order; objects keep the same keys in the same order.
- Strings that are clearly identifiers/data (ids, CSS, URLs, file names, colour codes, key names) stay unchanged.
- URL slugs (keys named slug, or path-like strings): ASCII lower-case words joined by '-', from the glossary when one exists.
- Inside single-quoted strings escape apostrophes (\\') ; inside double-quoted strings never use a bare ".
- Keep the indentation style and line breaks of multi-line expressions. No comments. No code fences."""

FORMAT = """Reply with one block per item, exactly:
@@ITEM <id>
<the {name} TypeScript expression>
@@END
No text outside blocks."""


def key():
    return open(KEY_FILE).read().strip()


def spent():
    if not os.path.exists(USAGE_LOG):
        return 0.0
    return sum(json.loads(l)["cost"] for l in open(USAGE_LOG))


def call(system, user, max_tokens=32000, tries=6, tag=""):
    for attempt in range(tries):
        if spent() >= HARD_CAP_USD:
            raise SystemExit("Hard cap reached.")
        body = json.dumps({"model": MODEL, "max_tokens": max_tokens, "thinking": {"type": "between_tools"},
                           "system": [{"type": "text", "text": system, "cache_control": {"type": "ephemeral"}}],
                           "messages": [{"role": "user", "content": user}]}).encode()
        req = urllib.request.Request("https://api.anthropic.com/v1/messages", data=body, headers={
            "x-api-key": key(), "anthropic-version": "2023-06-01", "content-type": "application/json"})
        t0 = time.time()
        try:
            with urllib.request.urlopen(req, timeout=900) as r:
                data = json.load(r)
        except urllib.error.HTTPError as e:
            msg = e.read()[:300]
            if e.code in (429, 500, 502, 503, 529):
                time.sleep(8 * (attempt + 1)); continue
            raise SystemExit(f"API error {e.code}: {msg!r}")
        except Exception as e:
            time.sleep(8 * (attempt + 1)); continue
        u = data["usage"]
        cin = u["input_tokens"] + u.get("cache_creation_input_tokens", 0) * 1.25 + u.get("cache_read_input_tokens", 0) * 0.1
        cost = (cin * PRICE_IN + u["output_tokens"] * PRICE_OUT) / 1e6
        with lock:
            with open(USAGE_LOG, "a") as f:
                f.write(json.dumps({"tag": tag, "in": u["input_tokens"], "out": u["output_tokens"], "cost": cost,
                                    "secs": round(time.time() - t0, 1), "stop": data.get("stop_reason")}) + "\n")
        return "".join(b["text"] for b in data["content"] if b["type"] == "text"), data.get("stop_reason")
    raise SystemExit("API kept failing.")


def batch_run(system, prompts, tag="", max_tokens=32000):
    """prompts: {custom_id: user text}. Submits one batch, waits, returns {custom_id: (text, stop)}. Logs cost at half price."""
    if spent() >= HARD_CAP_USD:
        raise SystemExit("Hard cap reached.")
    hdr = {"x-api-key": key(), "anthropic-version": "2023-06-01", "content-type": "application/json"}
    reqs = [{"custom_id": cid, "params": {"model": MODEL, "max_tokens": max_tokens, "thinking": {"type": "between_tools"},
             "system": [{"type": "text", "text": system, "cache_control": {"type": "ephemeral"}}],
             "messages": [{"role": "user", "content": txt}]}} for cid, txt in prompts.items()]
    r = urllib.request.Request("https://api.anthropic.com/v1/messages/batches", data=json.dumps({"requests": reqs}).encode(), headers=hdr)
    b = json.load(urllib.request.urlopen(r, timeout=300))
    bid = b["id"]
    open("/home/claude/tools/lang/work/batches.log", "a").write(f"{tag} {bid} {len(reqs)}\n")
    print(f"[batch {tag}] {bid}: {len(reqs)} requests", flush=True)
    while True:
        time.sleep(30)
        g = urllib.request.Request(f"https://api.anthropic.com/v1/messages/batches/{bid}", headers=hdr)
        b = json.load(urllib.request.urlopen(g, timeout=120))
        if b["processing_status"] == "ended":
            break
        print(f"[batch {tag}] {b['request_counts']}", flush=True)
    out = {}
    g = urllib.request.Request(b["results_url"], headers=hdr)
    with urllib.request.urlopen(g, timeout=300) as resp:
        for line in resp.read().decode().splitlines():
            if not line.strip():
                continue
            d = json.loads(line)
            res = d["result"]
            if res["type"] != "succeeded":
                continue
            m = res["message"]; u = m["usage"]
            cin = u["input_tokens"] + u.get("cache_creation_input_tokens", 0) * 1.25 + u.get("cache_read_input_tokens", 0) * 0.1
            cost = (cin * PRICE_IN + u["output_tokens"] * PRICE_OUT) / 1e6 / 2
            with lock:
                with open(USAGE_LOG, "a") as f:
                    f.write(json.dumps({"tag": tag, "in": u["input_tokens"], "out": u["output_tokens"], "cost": cost, "batch": bid,
                                        "stop": m.get("stop_reason")}) + "\n")
            out[d["custom_id"]] = ("".join(x["text"] for x in m["content"] if x["type"] == "text"), m.get("stop_reason"))
    return out


def parse(text):
    out = {}
    for m in re.finditer(r"@@ITEM\s+(\S+)[^\n]*\n(.*?)\n\s*@@END", text, re.S):
        body = m.group(2)
        body = re.sub(r"^```[a-z]*\n|\n```$", "", body.strip("\n"))
        out[m.group(1).strip('"\'|,')] = body
    return out


def system_for(lang, extra=""):
    L = LANG[lang]
    glossary = json.load(open(L["glossary"], encoding="utf-8"))
    return RULES.format(name=L["name"], style=L["style"]) + extra + "\n\nGlossary (JSON):\n" + json.dumps(glossary, ensure_ascii=False)


def run_items(lang, items, results_path, hints=None, chunk_chars=6000, extra="", prompt="Write these items.", tag=""):
    """items: list of {id, en, file, keyPath}. Writes results incrementally."""
    hints = hints or {}
    L = LANG[lang]
    results = json.load(open(results_path)) if os.path.exists(results_path) else {}
    todo = [it for it in items if str(it["id"]) not in results or str(it["id"]) in hints]
    chunks, cur, size = [], [], 0
    for it in todo:
        n = len(it["en"])
        if cur and size + n > chunk_chars:
            chunks.append(cur); cur, size = [], 0
        cur.append(it); size += n
    if cur: chunks.append(cur)
    print(f"[{lang}] items to write: {len(todo)} in {len(chunks)} requests", flush=True)
    system = system_for(lang, extra)

    def run(chunk):
        parts = []
        for it in chunk:
            h = f"\n(Previous attempt was rejected: {hints[str(it['id'])]}. Fix it.)" if str(it["id"]) in hints else ""
            ctx = f" | {it.get('file','')} | {it.get('keyPath','')}"
            parts.append(f"@@ITEM {it['id']}{ctx}{h}\n{it['en']}")
        text, stop = call(system, prompt + "\n" + FORMAT.format(name=L["name"]) + "\n\n" + "\n".join(parts), tag=tag or lang)
        got = parse(text)
        if len(got) < len(chunk):
            with lock:
                open("/home/claude/tools/lang/work/raw_fail.txt", "a").write(f"\n=== {tag} {[it['id'] for it in chunk]}\n" + text[:3000] + "\n...\n" + text[-1500:])
        with lock:
            results.update(got)
            json.dump(results, open(results_path, "w"), ensure_ascii=False)
        return len(got), [it["id"] for it in chunk if str(it["id"]) not in got], stop

    if BATCH and chunks:
        prompts = {}
        for i, chunk in enumerate(chunks):
            parts = []
            for it in chunk:
                h = f"\n(Previous attempt was rejected: {hints[str(it['id'])]}. Fix it.)" if str(it["id"]) in hints else ""
                parts.append(f"@@ITEM {it['id']} | {it.get('file','')} | {it.get('keyPath','')}{h}\n{it['en']}")
            prompts[f"c{i}"] = prompt + "\n" + FORMAT.format(name=L["name"]) + "\n\n" + "\n".join(parts)
        got_all = batch_run(system, prompts, tag=tag or lang)
        for i, chunk in enumerate(chunks):
            text, stop = got_all.get(f"c{i}", ("", None))
            got = parse(text)
            results.update(got)
            if len(got) < len(chunk):
                open("/home/claude/tools/lang/work/raw_fail.txt", "a").write(f"\n=== {tag} c{i} stop={stop}\n" + text[-1500:])
        json.dump(results, open(results_path, "w"), ensure_ascii=False)
        print(f"[{lang}] batch done: {len(results)} results, spent=${spent():.2f}", flush=True)
        return results

    done = 0
    with ThreadPoolExecutor(WORKERS) as ex:
        for n, missing, stop in ex.map(run, chunks):
            done += 1
            print(f"[{lang}] chunk {done}/{len(chunks)}: {n} items, missing {len(missing)}, stop={stop}, spent=${spent():.2f}", flush=True)
    return results


def main():
    lang, items_path, results_path = sys.argv[1], sys.argv[2], sys.argv[3]
    items = json.load(open(items_path))
    glossary = json.load(open(LANG[lang]["glossary"], encoding="utf-8"))
    hints = {}
    if "--only" in sys.argv:
        hints = json.load(open(sys.argv[sys.argv.index("--only") + 1]))
        items = [it for it in items if str(it["id"]) in hints]
    chunk = int(sys.argv[sys.argv.index("--chunk") + 1]) if "--chunk" in sys.argv else 6000
    results = json.load(open(results_path)) if os.path.exists(results_path) else {}
    rest = []
    for it in items:
        last = it.get("keyPath", "").split(".")[-1]
        g = glossary["games"].get(it.get("gameId") or "")
        if g and last in ("name", "slug") and str(it["id"]) not in hints and it.get("file") == "src/lib/games.ts":
            results[str(it["id"])] = json.dumps(g[last], ensure_ascii=False)
            continue
        rest.append(it)
    json.dump(results, open(results_path, "w"), ensure_ascii=False)
    run_items(lang, rest, results_path, hints, chunk)
    r = json.load(open(results_path))
    print(f"[{lang}] results: {len(r)} of {len(json.load(open(items_path)))}; spent ${spent():.2f}")


if __name__ == "__main__":
    main()
