#!/usr/bin/env python3
"""Dutch / Swedish guides: ONLY the articles with real search volume in that market (Ahrefs, 16 Nov 2026), written from
the English source. GameLake is a games site first, so the rest of the English articles are not translated.
Usage: gen_articles.py <nl|sv> [--index]
"""
import json, os, re, sys
from concurrent.futures import ThreadPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import translate as T

ROOT = "/home/claude/gamelake"
lang = sys.argv[1]
L = T.LANG[lang]; name = L["name"]
EN = f"{ROOT}/src/content/articles/en"
OUT = f"{ROOT}/src/content/articles/{lang}"
TODAY = "2026-11-16"

# English slug -> local slug (main search phrase; Ahrefs volume per month in the comment)
PLAN = {
  "nl": {
    "drawing-prompts": "wat-kan-ik-tekenen",              # wat kan ik tekenen 2.1K, tekenideeen 100
    "how-to-unscramble-words": "anagram-oplossen",        # 1.8K
    "how-chess-pieces-move": "schaakstukken",             # schaakstukken 1.7K, schaken regels 700
    "crazy-eights-rules": "pesten-regels",                # pesten regels 1.3K + spelregels 300
    "good-hangman-words": "galgje-woorden",               # 900
    "how-to-play-ludo": "ludo-spelregels",                # mens erger je niet regels 800 (brand: name once)
    "castling-en-passant-stalemate": "rokeren-en-passant-pat",  # en passant 700
    "how-to-play-backgammon": "backgammon-regels",        # 700
    "how-to-set-up-backgammon": "backgammon-opstelling",  # 200
    "how-to-play-hearts": "hartenjagen-regels",           # 700
    "how-to-play-klaverjassen": "klaverjassen-regels",    # klaverjassen regels 1.2K, spelregels 200, hoe werkt 200, uitleg 160 (hand-written)
    "klaverjassen-scoring": "klaverjassen-punten-telling",  # punten 600, puntentelling 400, roem 320 (hand-written)
    "how-to-play-toepen": "toepen-regels",                # toepen regels 1.4K, spelregels 490, hoe werkt 200 (hand-written)
    "how-to-play-oh-hell": "boerenbridge-regels",         # boerenbridge spelregels 150, regels 90, uitleg 80 (hand-written)
    "how-to-play-dominoes": "domino-spelregels",          # 600
    "checkers-rules-jumps-kings": "dammen-regels",        # 500
    "how-to-play-yatzy": "yatzy-regels",                  # yahtzee regels 500
    "christmas-party-games": "kerstspelletjes",           # 450
    "best-starting-words": "beste-startwoord",            # wordle tips 250
    "how-to-do-a-crossword-puzzle": "kruiswoordpuzzel-oplossen",  # 250
    "how-to-play-sudoku": "sudoku-uitleg",                # sudoku uitleg 100, regels
    "sudoku-when-stuck": "sudoku-tips",                   # 250
    "how-to-play-solitaire": "patience-uitleg",           # uitleg 200, regels 150
    "central-american-countries": "landen-midden-amerika",  # 200
    "countries-of-africa": "landen-van-afrika",           # 100
    "christmas-trivia-questions": "kerstquiz-vragen",     # 200
    "how-to-win-chess-in-4-moves": "herdersmat",          # 200
    # 17 Nov (hand-written): online-games-for-couples -> online-spelletjes-voor-koppels (spelletjes voor koppels 150, voor 2 personen online 100)
  },
  "sv": {
    "how-to-play-oh-hell": "plump-regler",                # plump regler 1K, regler plump 100, hur spelar man plump 100 (hand-written)
    "drawing-prompts": "saker-att-rita",                  # 2.3K + vad ska jag rita 600
    "how-to-play-yatzy": "yatzy-regler",                  # 1.8K + yatzy poäng 700
    "how-chess-pieces-move": "schackpjaser",              # 1.1K + schack regler 1K
    "castling-en-passant-stalemate": "rockad-en-passant-patt",  # rockad 1K, en passant 800
    "how-to-play-solitaire": "lagga-patiens",             # lägga patiens 1K, regler 400
    "how-to-play-mancala": "kalaha-regler",               # 1K
    "countries-of-africa": "afrikas-lander",              # 700
    "south-american-countries": "sydamerikas-lander",     # 200
    "how-to-play-ludo": "fia-regler",                     # fia med knuff regler 700
    "how-to-play-backgammon": "backgammon-regler",        # 600
    "how-to-set-up-backgammon": "backgammon-uppstallning",  # 600
    "christmas-party-games": "jullekar",                  # 600
    "new-years-eve-party-games": "nyarslekar",            # 500
    "christmas-trivia-questions": "julquiz-fragor",       # 400
    "christmas-riddles-with-answers": "julgator",         # 200
    "crazy-eights-rules": "vandatta-regler",              # 400
    "how-to-play-dominoes": "domino-regler",              # 350
    "how-to-play-chinese-checkers": "kinaschack-regler",  # 350
    "how-to-solve-nonograms": "nonogram",                 # 300
    "how-to-play-sudoku": "sudoku-regler",                # 150
    "sudoku-when-stuck": "sudoku-tips",                   # 300
    "how-to-do-a-crossword-puzzle": "losa-korsord",       # 300
    "good-hangman-words": "hanga-gubbe-ord",              # 250
    "how-to-play-shut-the-box": "shut-the-box-regler",    # 200
    "how-to-drift": "drifta",                             # 200
    "how-to-play-sea-battle": "sanka-skepp-regler",       # 150
    "best-starting-words": "basta-startord",              # wordle tips 150
    "how-to-play-reversi": "reversi-regler",              # 150
    "how-to-play-spider-solitaire": "harpan-regler",      # 100
    # 17 Nov (hand-written): online-games-for-couples -> spel-for-par-online (spel för par 300, parspel 150, online 70)
  },
}[lang]

LABELS = {"nl": "Makkelijk / Gemiddeld / Moeilijk, Leer het me (Teach me), Speel nu, Nieuw spel, Ongedaan maken, Hint, Ranglijst, Speel tegen een vriend, Op één telefoon, Dagelijks",
          "sv": "Lätt / Medel / Svår, Lär mig (Teach me), Spela nu, Nytt spel, Ångra, Ledtråd, Topplista, Spela mot en vän, På samma telefon, Dagligen"}[lang]
LETTERS = {"nl": "Dutch letter frequencies: E, N, A, T, I, R, O are the most common; IJ is written as the two letters I and J in the games; common endings -EN, -ER, -HEID, -LIJK",
           "sv": "Swedish letter frequencies: E, A, N, R, T, S are the most common; Å, Ä and Ö are separate letters at the end of the alphabet; common endings -AR, -ER, -NING, -ARE"}[lang]

RULES = f"""You write {name} game guides for GameLake (gamelake.com), a friendly browser-games portal. You receive an English guide as a TypeScript
file and return the {name} version as a COMPLETE TypeScript file of type TranslatedArticle. You are not translating word for word:
write what a native {name} games writer would publish for {name} people searching on Google, with natural phrasing, informal address, short sentences.
{L['style']}

Keep identical to the English: the section/block/list-item/FAQ counts and order, every number, rule and fact, every diagram spec (kind, positions, cells,
highlights) copied verbatim. Translate only the diagram's alt, caption and word-like text fields (handLabel, labels, theme names...).
If a diagram draws real words (kinds letters, wordsearch, wordguess, crossword, groups, nonogram clues made of words) or the guide lists words
(hangman words, starting words, scramble words), use REAL, common {name} words that make the same teaching point: same lengths and letter positions,
grid words really in the grid, word-guess rows marked exactly as the real rules give. Do NOT leave English words in a diagram spec.
{LETTERS}. Adapt English-only advice (English letter frequencies, American holidays) to {name} equivalents instead of translating it.
Local game names and rules: if {name} players know the game under another name or with house rules (see glossary notes), say so naturally,
but describe GameLake's game exactly as the English does; a brand name may appear once at most, neutrally.

Use these exact in-game labels where the guide names them: {LABELS}. Hops, Shelly, Pip and GameLake keep their names.
Content rules: never mention Israel; no pig/pork words or examples (replace with another example).

Header fields: source = the English slug (file name), slug = the {name} slug given, game = same as English, title = H1 in natural {name} search phrasing,
seoTitle ends with ' | GameLake' and is at most 60 characters in total, description at most 155 characters, published and updated = "{TODAY}",
related = the same ENGLISH slugs as the English file. Count characters exactly for seoTitle and description (shorten rather than risk going over).
Text markup: only **bold** and [text](/path/). Keep every link target exactly as in the English (code rewrites them); translate only the link text.
Quote style: double-quoted TS strings; escape inner double quotes as \\" or use typographic quotes.
Import line: `import type {{ TranslatedArticle }} from "../types";` then `const article: TranslatedArticle = {{...}};` and `export default article;`.
Output only the TypeScript file, no code fences, no commentary."""

glossary = json.load(open(L["glossary"], encoding="utf-8"))


def one(src_slug):
    path = f"{OUT}/{src_slug}.ts"
    if os.path.exists(path):
        return src_slug, "skip"
    eng = open(f"{EN}/{src_slug}.ts").read()
    user = (f"{name} slug for this guide: {PLAN[src_slug]}\nEnglish slug (source): {src_slug}\n\nGlossary (game names, notes):\n"
            + json.dumps(glossary["games"], ensure_ascii=False) + f"\n\nENGLISH FILE:\n{eng}")
    txt, stop = T.call(RULES, user, max_tokens=64000, tag=f"article-{lang}")
    txt = re.sub(r"^```[a-z]*\n|\n```\s*$", "", txt.strip())
    if stop == "max_tokens" or "export default article" not in txt:
        return src_slug, f"bad:{stop}"
    open(path, "w").write(txt + "\n")
    return src_slug, "ok"


if "--index" in sys.argv:
    names = sorted(f[:-3] for f in os.listdir(OUT) if f.endswith(".ts") and f != "index.ts")
    ident = lambda s: "t_" + re.sub(r"[^a-z0-9]", "_", s)
    body = "".join(f'import {ident(s)} from "./{s}";\n' for s in names)
    body += "\nexport const translations: TranslatedArticle[] = [\n" + "".join(f"  {ident(s)},\n" for s in names) + "];\n"
    open(f"{OUT}/index.ts", "w").write('import type { TranslatedArticle } from "../types";\n' + body)
    print("index", len(names))
else:
    os.makedirs(OUT, exist_ok=True)
    with ThreadPoolExecutor(6) as ex:
        for s, r in ex.map(one, PLAN):
            print(lang, s, r, f"${T.spent():.2f}", flush=True)
