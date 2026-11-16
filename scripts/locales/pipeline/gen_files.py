#!/usr/bin/env python3
"""Per-language files written from their English source:
  guides   src/content/guides/en.ts           -> <lang>.ts   (one item per game page guide + labels)
  legal    src/content/legal/en.ts            -> <lang>.ts   (one item per top-level key)
  ruckus   src/games/stickragdoll/dict/keys.ts -> <lang>.ts  (string array, same order)
  xmas     src/games/xmasquiz/q/en.ts         -> <lang>.ts   (QuizItem array, same order)
  tot      src/games/thisorthat/questions.ts  -> q/<lang>.ts ([A, B] text pairs, same order)
Usage: gen_files.py <nl|sv> <job> [--write]
Translation results are cached in /home/claude/tools/lang/work/files_<job>_<lang>.json; --write assembles the file.
"""
import json, os, re, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import translate as T

ROOT = "/home/claude/gamelake"
W = "/home/claude/tools/lang/work"
lang, job = sys.argv[1], sys.argv[2]
OUT = f"{W}/files_{job}_{lang}.json"


def node_json(script):
    return json.loads(subprocess.check_output(["node", "-e", script], cwd=ROOT))


TS = "const ts=require('typescript');const fs=require('fs');"


def props_of(file, path_expr):
    """Top-level properties of the object initializer of the first variable (or of a nested key)."""
    return node_json(TS + f"""
const f={json.dumps(file)};const t=fs.readFileSync(f,'utf8');const sf=ts.createSourceFile(f,t,ts.ScriptTarget.Latest,true);
let obj=null;for(const s of sf.statements){{if(ts.isVariableStatement(s)){{obj=s.declarationList.declarations[0].initializer;break;}}}}
const nm=p=>p.name.text??p.name.getText().replace(/['"]/g,'');
for(const k of {json.dumps(path_expr)}){{obj=obj.properties.find(p=>nm(p)===k).initializer;}}
const out=obj.properties.map(p=>({{id:nm(p),en:p.initializer.getText()}}));
process.stdout.write(JSON.stringify(out));""")


def array_of(file, var):
    return node_json(TS + f"""
const f={json.dumps(file)};const t=fs.readFileSync(f,'utf8');const sf=ts.createSourceFile(f,t,ts.ScriptTarget.Latest,true);
let arr=null;for(const s of sf.statements){{if(ts.isVariableStatement(s)){{for(const d of s.declarationList.declarations) if(d.name.getText()==={json.dumps(var)}) arr=d.initializer;}}}}
process.stdout.write(JSON.stringify(arr.elements.map(e=>e.getText())));""")


def chunked(elems, n):
    return [{"id": f"c{i // n}", "en": "[\n" + ",\n".join(elems[i:i + n]) + ",\n]", "count": len(elems[i:i + n])} for i in range(0, len(elems), n)]


GUIDE_EXTRA = """
These are the on-page guides under each game (intro, how to play, tips, FAQ). Write them for {name} people searching in {name}:
- The intro's first sentence says what the game is and that it is free in the browser, using the glossary name of the game,
  then one or two sentences on what makes this version good.
- FAQ questions are phrased the way people really search in {name}.
- Keep what is true of THIS game on GameLake (modes, Teach me, daily, Hops) exactly as in the English; never invent features.
- Use the local name of the game where the glossary gives one (and its note), mentioning a well-known brand at most once neutrally.
- Keep the object keys and the same number of howTo steps, tips and FAQ pairs as the English."""

LIST_EXTRA = """
The item is a TypeScript array of entries in a fixed order. Return an array with exactly the same number of entries in the same order,
each entry translated in place (same inner shape: strings stay strings, tuples keep their length, numbers and ids unchanged)."""


def run():
    L = T.LANG[lang]
    if job == "guides":
        src = props_of(f"{ROOT}/src/content/guides/en.ts", ["games"])
        labels = props_of(f"{ROOT}/src/content/guides/en.ts", [])
        items = [{"id": "labels", "en": next(p["en"] for p in labels if p["id"] == "labels")}] + src
        extra, chunk = GUIDE_EXTRA.format(name=L["name"]), 7000
    elif job == "legal":
        items = [p for p in props_of(f"{ROOT}/src/content/legal/en.ts", [])]
        extra, chunk = "\nThese are the site's legal and about pages. Keep facts, dates, names, e-mail addresses and links exactly; plain clear wording.", 5000
    elif job == "ruckus":
        items = chunked(array_of(f"{ROOT}/src/games/stickragdoll/dict/keys.ts", "KEYS"), 60)
        extra, chunk = LIST_EXTRA + "\nThese are short lines said by cartoon stickman fighters (a bunch of friends) or shown on a fighting-game canvas: funny, punchy, family friendly. No swearing; no 'babe', 'honey', 'darling', 'I love you'.", 1
    elif job == "xmas":
        items = chunked(array_of(f"{ROOT}/src/games/xmasquiz/q/en.ts", "items"), 25)
        extra, chunk = LIST_EXTRA + "\nEach entry is [question, right answer, wrong 1, wrong 2, wrong 3, fun fact?] of a Christmas / New Year trivia quiz. Keep the right answer in position 2. Facts must stay true; keep names as they are known locally.", 1
    elif job == "tot":
        rows = array_of(f"{ROOT}/src/games/thisorthat/questions.ts", "QUESTIONS")
        pairs = []
        for r in rows:
            a = json.loads(json.dumps(eval(r.replace("\n", " "))))  # [pack, A, picA, B, picB]
            pairs.append(json.dumps([a[1], a[3]], ensure_ascii=False))
        items = chunked(pairs, 50)
        extra, chunk = LIST_EXTRA + "\nEach entry is a 'This or That' choice pair for couples: [option A, option B]. Short and natural.", 1
    else:
        raise SystemExit("unknown job")
    if "--write" not in sys.argv:
        T.run_items(lang, items, OUT, chunk_chars=chunk, extra=extra, prompt="Write the " + L["name"] + " version of each item.", tag=f"{job}-{lang}")
    res = json.load(open(OUT)) if os.path.exists(OUT) else {}
    missing = [i["id"] for i in items if str(i["id"]) not in res]
    print(job, lang, "done", len(items) - len(missing), "of", len(items), "missing", missing[:10])
    return items, res


items, res = run()
if "--write" in sys.argv:
    import importlib
    if any(str(i["id"]) not in res for i in items):
        raise SystemExit("not complete")
    var = lang
    if job == "guides":
        body = ",\n".join(f"    {json.dumps(i['id']) if not re.fullmatch(r'[a-z_][a-z0-9_]*', i['id']) else i['id']}: {res[i['id']]}" for i in items[1:])
        text = f'import type {{ GuideSet }} from "./types";\nconst {var}: GuideSet = {{\n  labels: {res["labels"]},\n  games: {{\n{body},\n  }},\n}};\n\nexport default {var};\n'
        path = f"{ROOT}/src/content/guides/{lang}.ts"
    elif job == "legal":
        body = ",\n".join(f"  {i['id']}: {res[i['id']]}" for i in items)
        text = f'import type {{ LegalSet }} from "./types";\n\nconst {var}: LegalSet = {{\n{body},\n}};\n\nexport default {var};\n'
        path = f"{ROOT}/src/content/legal/{lang}.ts"
    else:
        elems = []
        for i in items:
            e = res[str(i["id"])].strip()
            inner = e[e.index("[") + 1: e.rindex("]")]
            elems.append(inner.strip().rstrip(","))
        joined = ",\n".join(elems)
        if job == "ruckus":
            text = f"/** Ragdoll Ruckus canvas text ({lang}), in the same order as keys.ts. */\nconst L: string[] = [\n{joined},\n];\nexport default L;\n"
            path = f"{ROOT}/src/games/stickragdoll/dict/{lang}.ts"
        elif job == "xmas":
            text = f'import type {{ QuizItem }} from "../types";\n\n// Christmas Quiz, {T.LANG[lang]["name"]}. Same order as en.ts.\nexport const items: QuizItem[] = [\n{joined},\n];\n'
            path = f"{ROOT}/src/games/xmasquiz/q/{lang}.ts"
        else:
            text = f"export const texts: [string, string][] = [\n{joined},\n];\n"
            path = f"{ROOT}/src/games/thisorthat/q/{lang}.ts"
    open(path, "w").write(text)
    print("wrote", path)
