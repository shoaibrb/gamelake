#!/usr/bin/env python3
"""Guides for the four daily puzzles (Star Battle, Word Hive, Tangram, Fruit Merge) in es pt tr fr de it pl (+ ja where Japan
searches the term), written from the English source with the API. Slugs follow Ahrefs (18 Nov 2026, project doc
claude/gamelake-four-puzzles-seo.md). Usage: gen_puzzle_guides.py [locale ...]   (skips files that exist)
"""
import json, os, re, sys
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import translate as T

ROOT = "/home/claude/gamelake"
TODAY = "2026-11-18"
EN = f"{ROOT}/src/content/articles/en"

PLAN = {
  "how-to-solve-star-battle": dict(es="como-resolver-star-battle", pt="como-resolver-star-battle", tr="star-battle-nasil-cozulur",
      fr="comment-resoudre-star-battle", de="star-battle-loesen", it="come-risolvere-star-battle", pl="jak-rozwiazac-star-battle"),
  "logic-puzzles-for-adults": dict(es="juegos-de-logica", pt="jogos-de-logica", tr="zeka-oyunlari", fr="jeux-de-logique",
      de="logikraetsel", it="giochi-di-logica", pl="gry-logiczne", ja="logic-puzzle"),
  "what-is-a-tangram": dict(es="que-es-el-tangram", pt="o-que-e-tangram", tr="tangram-nedir", fr="qu-est-ce-qu-un-tangram",
      de="was-ist-ein-tangram", it="cos-e-il-tangram", pl="co-to-jest-tangram"),
  "tangram-shapes": dict(es="figuras-tangram", pt="tangram-figuras", tr="tangram-sekilleri", fr="figures-tangram",
      de="tangram-figuren", it="tangram-figure", pl="tangram-wzory", ja="tangram-mondai"),
  "what-is-a-pangram": dict(es="pangrama", pt="pangrama", fr="pangramme", de="pangramm", it="pangramma", pl="pangram"),
  "word-hive-tips": dict(es="colmena-de-palabras-trucos", pt="colmeia-de-palavras-dicas", tr="kelime-turetme-ipuclari",
      fr="ruche-de-mots-astuces", de="buchstabenwabe-tipps", it="alveare-di-parole-trucchi", pl="slowa-z-liter-porady"),
  "watermelon-game-tips": dict(es="juego-de-la-sandia-trucos", pt="jogo-da-melancia-dicas", tr="karpuz-oyunu-taktikleri",
      fr="jeu-de-la-pasteque-astuces", de="wassermelonen-spiel-tipps", it="gioco-dell-anguria-trucchi", pl="gra-w-arbuza-porady",
      ja="suika-kotsu"),
  "fruit-merge-fruit-order": dict(es="orden-frutas-juego-sandia", pt="ordem-frutas-jogo-melancia", tr="karpuz-oyunu-meyve-sirasi",
      fr="ordre-fruits-jeu-pasteque", de="wassermelonen-spiel-reihenfolge", it="ordine-frutta-gioco-anguria",
      pl="kolejnosc-owocow-gra-w-arbuza", ja="fruit-junban"),
}
NAMES = {"es": "Spanish", "pt": "Brazilian Portuguese", "tr": "Turkish", "fr": "French", "de": "German", "it": "Italian", "pl": "Polish", "ja": "Japanese"}
STYLE = {
  "es": "Informal 'tú', neutral Spanish for Spain and Latin America. Quotes «…».",
  "pt": "Brazilian Portuguese with 'você'. Quotes “…”.",
  "tr": "Turkish with 'sen'. Quotes “…”.",
  "fr": "French with 'vous'. Quotes « … » with non-breaking spaces as usual.",
  "de": "German with 'du'. Quotes „…“.",
  "it": "Italian with 'tu'. Quotes «…».",
  "pl": "Polish with informal 'ty'. Quotes „…”.",
  "ja": T.LANG["ja"]["style"],
}
TEACH = {"es": "Enséñame", "pt": "Me ensina", "tr": "Öğret", "fr": "Apprends-moi", "de": "Zeig's mir", "it": "Insegnami", "pl": "Naucz mnie", "ja": "教えて"}
GAME_DIR = {"starbattle": "starbattle", "wordhive": "wordhive", "tangram": "tangram", "fruitmerge": "fruitmerge"}
HIVES = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "puzzle_hives.json")))
games_ts = open(f"{ROOT}/src/lib/games.ts").read()

def rules(lang):
    name = NAMES[lang]
    return f"""You write {name} game guides for GameLake (gamelake.com), a friendly browser-games portal. You receive an English guide as a TypeScript
file and return the {name} version as a COMPLETE TypeScript file of type TranslatedArticle. Not word for word: write what a native {name}
games writer would publish for people searching Google in {name}, with natural phrasing and short sentences. {STYLE[lang]}

Keep identical to the English: the section/block/list-item/table-row/FAQ counts and order, every number, rule and fact, and every diagram spec
(kind, rows, stars, dots, places, fruits, ring, focus, lines …) copied verbatim. Translate only alt, caption and table text.
WORD HIVE diagrams ("kind": "wordhive"): letters and word are English examples. Replace them with a real {name} hive: seven different letters
(the first is the centre), a pangram that uses all seven, and other example words from those letters that contain the centre letter, all
common {name} words of 4+ letters ({'3+ kana, written in hiragana' if lang=='ja' else 'upper case, written with the language letters'}).
Adjust the text around them (word examples, points arithmetic: 4-letter word 1 point, longer = 1 per letter, pangram +7) so every claim stays true.
Famous pangram sentences: use the well-known pangrams of {name} instead of the English ones, with their real letter counts (count carefully,
or drop the count rather than guess). In-game names: use the game's {name} name and its in-game labels from the strings file below
(level names, fruit names, rank names, Shuffle, Next, Daily …). "Teach me" is «{TEACH[lang]}». Hops keeps his name.
Links: keep every link target exactly as in the English (code rewrites them); translate the link text.
A brand may appear once at most, neutrally (Suika Game, Spelling Bee); never in title, seoTitle, description or slug.
Content rules: never mention Israel; no pig or pork words or examples anywhere (no ham/jamón/presunto/jambon/Schinken/prosciutto/szynka, bacon, sausage, salami): if a famous pangram contains one, pick another pangram.

Header fields: source = the English slug, slug = the {name} slug given, game = same as English, title = H1 in natural {name} search phrasing
(aim at the search phrase the slug names), seoTitle ends with ' | GameLake' and is at most 60 characters in total, description at most 155
characters, published and updated = "{TODAY}", related = the same ENGLISH slugs as the English file. Count characters exactly (shorten rather than risk going over).
Text markup: only **bold** and [text](/path/). Quote style: double-quoted TS strings; never a bare " inside a string.
Import line: `import type {{ TranslatedArticle }} from "../types";` then `const article: TranslatedArticle = {{...}};` and `export default article;`.
Output only the TypeScript file, no code fences, no commentary."""

def one(job):
    lang, src = job
    out = f"{ROOT}/src/content/articles/{lang}/{src}.ts"
    if os.path.exists(out):
        return job, "skip"
    eng = open(f"{EN}/{src}.ts").read()
    gid = re.search(r'"game": "(\w+)"', eng).group(1)
    strings = open(f"{ROOT}/src/games/{GAME_DIR[gid]}/strings.ts").read()
    m = re.search(r'\n  \{\n    id: "' + gid + r'",.*?\n  \},', games_ts, re.S)
    hive = ""
    if gid == "wordhive" and lang in HIVES:
        h = HIVES[lang]
        hive = (f"\nUSE THIS {NAMES[lang]} HIVE from the game itself (every word must come from its answer list): letters {h['letters']} "
                f"(centre {h['letters'][0]}), pangram(s) {h['pangrams']}, answers {h['words']}\n")
    user = (hive + f"{NAMES[lang]} slug for this guide: {PLAN[src][lang]}\nEnglish slug (source): {src}\n\nGame entry (names, slugs per locale):\n{m.group(0)}\n\n"
            f"Game strings (use the {lang} block):\n{strings}\n\nENGLISH FILE:\n{eng}")
    txt, stop = T.call(rules(lang), user, max_tokens=48000, tag=f"puzzleguide-{lang}")
    txt = re.sub(r"^```[a-z]*\n|\n```\s*$", "", txt.strip())
    if stop == "max_tokens" or "export default article" not in txt:
        return job, f"bad:{stop}"
    open(out, "w").write(txt + "\n")
    return job, "ok"

if __name__ == "__main__":
    langs = sys.argv[1:] or ["es", "pt", "tr", "fr", "de", "it", "pl", "ja"]
    jobs = [(l, s) for s, p in PLAN.items() for l in langs if l in p]
    with ThreadPoolExecutor(8) as ex:
        for j, r in ex.map(one, jobs):
            print(j, r, f"${T.spent():.2f}", flush=True)
