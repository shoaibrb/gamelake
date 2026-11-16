#!/usr/bin/env python3
"""
Word Ladder word lists and puzzles, built offline.

For every language and word length (3, 4, 5) this writes src/games/wordladder/words/<locale><len>.json:

  {"words": [...], "common": N, "answers": [...], "puzzles": [[start, target, par], ...]}

- words: every word the game accepts as a step, most common first (so an index is a frequency rank);
- common: the first N words are "common": the routes Hops plans and the puzzles only use these;
- answers: indexes of the family-friendly words a ladder may start or end on;
- puzzles: start and target indexes and par (the fewest steps), checked so that the shortest route
  over ALL accepted words is exactly par, and at least one route of that length uses only common words.

Sources (see src/games/wordladder/words/SOURCES.md): word frequencies from subtitles (FrequencyWords,
hermitdave, CC BY-SA 4.0, content/2018/<lang>/<lang>_full.txt), Hunspell dictionaries (wooorm/dictionaries:
a word counts when it is a dictionary entry or a regular form of one; lowercase entries only, except German
nouns; no proper nouns or abbreviations), profanity lists (LDNOOBW, CC BY 4.0) to leave words out.
5-letter words also take in the Word Guess lists (src/games/wordguess/words).

Run: python3 -I scripts/wordladder-words.py <wordsrc dir>
where <wordsrc dir> holds fw/ (FrequencyWords checkout), dic/ (wooorm/dictionaries) and bad/ (LDNOOBW).
"""
import json
import os
import random
import re
import sys
import unicodedata
from collections import defaultdict, deque

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "src", "games", "wordladder", "words")
WG = os.path.join(ROOT, "src", "games", "wordguess", "words")
LOCALES = ["en", "es", "pt", "tr", "fr", "de", "pl", "it", "nl", "sv"]
LENGTHS = [3, 4, 5]

ALPHABET = {
    "en": "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    "es": "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ",
    "pt": "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    "fr": "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    "de": "ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ",
    "tr": "ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ",
    "pl": "AĄBCĆDEĘFGHIJKLŁMNŃOÓPQRSŚTUVWXYZŹŻ",
    "it": "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    "nl": "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    "sv": "ABCDEFGHIJKLMNOPQRSTUVWXYZÅÄÖ",
}
VOWELS = {
    "en": "AEIOUY",
    "es": "AEIOU",
    "pt": "AEIOU",
    "fr": "AEIOUY",
    "de": "AEIOUÄÖÜY",
    "tr": "AEIİOÖUÜ",
    "pl": "AĄEĘIOÓUY",
    "it": "AEIOU",
    "nl": "AEIOUY",
    "sv": "AEIOUYÅÄÖ",
}

# Steps (par) per length: Easy 3 letters 3–4 steps, Medium 4 letters 4–5, Hard 5 letters 5–7.
PAR = {3: (3, 4), 4: (4, 5), 5: (5, 7)}
# How many puzzles to keep per length (the Daily walks the 4-letter list).
KEEP = {3: 400, 4: 500, 5: 400}


def strip_marks(s):
    return "".join(c for c in unicodedata.normalize("NFD", s) if not ("̀" <= c <= "ͯ"))


def tr_upper(s):
    return s.replace("i", "İ").replace("ı", "I").upper()


def normalize(w, locale):
    """The same as normalizeWord in src/games/wordguess/engine.ts, for any length."""
    if locale == "tr":
        u = tr_upper(w).replace("Â", "A").replace("Î", "İ").replace("Û", "U")
    elif locale == "de":
        if "ß" in w:
            return None
        u = w.upper()
    elif locale == "pl":
        u = w.upper()
    elif locale == "es":
        u = strip_marks(w.upper().replace("Ñ", "\u0001")).replace("\u0001", "Ñ")
    elif locale == "sv":
        u = w.upper().replace("Å", "\u0001").replace("Ä", "\u0002").replace("Ö", "\u0003")
        u = strip_marks(unicodedata.normalize("NFC", u)).replace("\u0001", "Å").replace("\u0002", "Ä").replace("\u0003", "Ö")
    else:
        u = strip_marks(w.upper())
    u = unicodedata.normalize("NFC", u)
    if not u or not all(c in ALPHABET[locale] for c in u):
        return None
    return u


# ---------------------------------------------------------------- Hunspell

class Aff:
    def __init__(self, path):
        self.flag = "short"
        self.pfx = defaultdict(list)  # flag -> [(strip, add, contflags, cond_re, cross)]
        self.sfx = defaultdict(list)
        self.needaffix = None
        self.onlyincompound = None
        self.forbidden = None
        self.circumfix = None
        self.nosuggest = None
        cross = {}
        with open(path, encoding="utf-8", errors="replace") as f:
            lines = f.read().split("\n")
        for line in lines:
            parts = line.split()
            if not parts:
                continue
            k = parts[0]
            if k == "FLAG" and len(parts) > 1:
                self.flag = parts[1]
            elif k == "NEEDAFFIX" and len(parts) > 1:
                self.needaffix = parts[1]
            elif k == "ONLYINCOMPOUND" and len(parts) > 1:
                self.onlyincompound = parts[1]
            elif k == "FORBIDDENWORD" and len(parts) > 1:
                self.forbidden = parts[1]
            elif k == "NOSUGGEST" and len(parts) > 1:
                self.nosuggest = parts[1]
            elif k == "CIRCUMFIX" and len(parts) > 1:
                self.circumfix = parts[1]
            elif k in ("PFX", "SFX") and len(parts) >= 4:
                fl = parts[1]
                if len(parts) == 4 and parts[2] in ("Y", "N") and re.fullmatch(r"\d+", parts[3]):
                    cross[(k, fl)] = parts[2] == "Y"
                    continue
                if len(parts) < 5:
                    continue
                strip = "" if parts[2] == "0" else parts[2]
                add = parts[3]
                cont = ""
                if "/" in add:
                    add, cont = add.split("/", 1)
                if add == "0":
                    add = ""
                cond = parts[4]
                if cond == ".":
                    rx = None
                else:
                    try:
                        rx = re.compile((cond + "$") if k == "SFX" else ("^" + cond))
                    except re.error:
                        continue
                entry = (strip, add, self.flags(cont), rx, cross.get((k, fl), False))
                (self.sfx if k == "SFX" else self.pfx)[fl].append(entry)

    def flags(self, s):
        if not s:
            return set()
        if self.flag == "long":
            return {s[i:i + 2] for i in range(0, len(s), 2)}
        if self.flag == "num":
            return {x for x in s.split(",") if x}
        return set(s)


def apply_sfx(word, entry):
    strip, add, cont, rx, _ = entry
    if rx is not None and not rx.search(word):
        return None
    if strip and not word.endswith(strip):
        return None
    base = word[: len(word) - len(strip)] if strip else word
    return base + add


def apply_pfx(word, entry):
    strip, add, cont, rx, _ = entry
    if rx is not None and not rx.search(word):
        return None
    if strip and not word.startswith(strip):
        return None
    return add + word[len(strip):]


def expand(aff, stem, flags, maxlen):
    """Every form of a dictionary entry up to maxlen letters (stem, suffixes, two-level suffixes, prefixes)."""
    out = set()
    skip = {aff.needaffix, aff.onlyincompound, aff.forbidden}
    if aff.forbidden and aff.forbidden in flags:
        return out
    if not (flags & skip) and not (aff.circumfix and aff.circumfix in flags):
        out.add(stem)
    sfx_forms = []  # (form, entry)
    for fl in flags:
        for e in aff.sfx.get(fl, ()):
            w = apply_sfx(stem, e)
            if w is None or len(w) > maxlen + 6:
                continue
            cont = e[2]
            if not (cont & skip) and not (aff.circumfix and aff.circumfix in cont):
                out.add(w)
            sfx_forms.append((w, e))
            # twofold suffixes: the continuation flags of this suffix
            for fl2 in cont:
                for e2 in aff.sfx.get(fl2, ()):
                    w2 = apply_sfx(w, e2)
                    if w2 is not None and len(w2) <= maxlen and not (e2[2] & skip):
                        out.add(w2)
    for fl in flags:
        for p in aff.pfx.get(fl, ()):
            w = apply_pfx(stem, p)
            if w is None:
                continue
            if not (p[2] & skip) and len(w) <= maxlen:
                out.add(w)
            if p[4]:
                for w1, e in sfx_forms:
                    if e[4]:
                        w2 = apply_pfx(w1, p)
                        if w2 is not None and len(w2) <= maxlen:
                            out.add(w2)
    return {w for w in out if len(w) <= maxlen}


def read_dic(locale, src):
    base = os.path.join(src, "dic", "dictionaries", locale)
    aff = Aff(os.path.join(base, "index.aff"))
    low = set()  # forms of lowercase entries
    cap = {}  # German nouns: form -> True if the entry looks like a name or place
    stems = set()
    lower_re = re.compile(r"^[a-zàâäåçéèêëíìîïñóòôöúùûüığşœæąćęłńśźż]+$")
    cap_re = re.compile(r"^[A-ZÄÖÜ][a-zäöüß]+$")
    rude = set()  # forms of entries the dictionary marks "never suggest" (mostly crude words)
    names = set()  # capitalized entries: names and places (or, in German, also nouns)
    name_re = re.compile(r"^[A-ZÀ-ÝÇĞİŞÖÜĄĆĘŁŃŚŹŻ][a-zà-ÿçğışöüñœąćęłńśźż]+$")
    with open(os.path.join(base, "index.dic"), encoding="utf-8", errors="replace") as f:
        first = True
        for line in f:
            if first:
                first = False
                continue
            if not line.strip() or line[0] in "\t#":
                continue
            tok = line.split()[0]
            tok = tok.replace("\\/", "\u0002")
            if "/" in tok:
                stem, fl = tok.split("/", 1)
            else:
                stem, fl = tok, ""
            stem = unicodedata.normalize("NFC", stem.replace("\u0002", "/"))
            flags = aff.flags(fl)
            maxlen = 5
            if len(stem) > maxlen + 4:
                continue
            if name_re.match(stem) and 3 <= len(stem) <= 5:
                names.add(stem)
            is_low = bool(lower_re.match(stem))
            is_cap = locale == "de" and bool(cap_re.match(stem))
            if not (is_low or is_cap):
                continue
            forms = expand(aff, stem, flags, maxlen)
            if aff.nosuggest and aff.nosuggest in flags:
                rude |= forms
            # Turkish lists inflected forms as entries too; its headwords carry many affix classes
            headword = locale != "tr" or len(flags) >= 10
            if is_low:
                low |= forms
                if 3 <= len(stem) <= 5 and headword:
                    stems.add(stem)
            else:
                # a German noun; plain names (Anna/S, Otto/S, Hans) only take a genitive s or nothing
                namey = fl in ("", "S", "Sm", "m", "SM")
                for w in forms:
                    cap[w] = cap.get(w, True) and namey
                if 3 <= len(stem) <= 5:
                    stems.add(stem)
    return low, cap, names, stems, rude


def read_freq(locale, src):
    path = os.path.join(src, "fw", "content", "2018", locale, f"{locale}_full.txt")
    freq = defaultdict(int)
    with open(path, encoding="utf-8", errors="replace") as f:
        for line in f:
            p = line.rsplit(" ", 1)
            if len(p) != 2:
                continue
            w, n = p
            if not n.strip().isdigit():
                continue
            u = normalize(w.strip(), locale)
            if u and 3 <= len(u) <= 5:
                freq[u] += int(n)
    return freq


def read_bad(locale, src):
    out = set()
    path = os.path.join(src, "bad", locale)
    if os.path.exists(path):
        with open(path, encoding="utf-8", errors="replace") as f:
            for line in f:
                u = normalize(line.strip(), locale)
                if u:
                    out.add(u)
    return out | {normalize(w, locale) or "" for w in EXTRA_BAD.get(locale, [])}


# Short words the profanity lists miss, and words that make poor start/target words
# (names, interjections, slang, crude or grim words). Bad words are not accepted at all;
# NOT_ANSWER words are fine as steps but never start or end a ladder.
EXTRA_BAD = {
    "en": ["ass", "tit", "tits", "wog", "wogs", "nig", "nigs", "dago", "dagos", "spick", "gyp", "gyps", "spaz", "tard", "cunt", "skank", "jism", "slag", "slags", "kraut", "polack", "honky", "wetback", "gook", "gooks", "coons", "spics", "japs", "wops", "dykes", "homos", "fags", "cum", "fag", "fags", "piss", "porn", "slut", "twat", "dick", "dong", "poop", "puke",
           "crap", "damn", "hell", "jizz", "homo", "dyke", "spic", "wank", "boob", "boobs", "bitch", "whore", "pussy",
           "sexy", "sex", "nude", "nazi", "kkk", "rape", "coon", "gook", "kike", "wop", "jap", "paki", "chink"],
    "es": ["puta", "puto", "culo", "coño", "joder", "polla", "pene", "nazi", "putas", "putos", "mamon", "verga",
           "cabron", "ojete", "orto"],
    "pt": ["puta", "puto", "cu", "cus", "pau", "foda", "fodas", "porra", "buceta", "bosta", "merda", "nazi", "viado",
           "piroca", "xota", "cona"],
    "tr": ["amı", "amk", "göt", "piç", "sik", "siki", "sike", "sikt", "yarak", "taşak", "bok", "boka",
           "boku", "sıç", "nazi", "orospu", "kahpe", "pezo", "ibne", "gavat"],
    "fr": ["cul", "culs", "con", "cons", "conne", "pute", "putes", "bite", "bites", "chier", "merde", "nazi",
           "zob", "zizi", "teub", "pine", "nichon", "gode", "foutre", "baise", "baiser", "pédé", "nègre", "salope"],
    "de": ["arsch", "fick", "ficke", "fickt", "titte", "furz", "kacke", "piss", "pisse", "nazi", "nazis", "sex",
           "porno", "hure", "huren", "möse", "fotze", "neger", "schwul", "kack", "scheiß", "pimmel"],
    "pl": ["kurwa", "chuj", "pizda", "jebac", "jebać", "dupa", "dupy", "cipa", "cipka", "kutas", "pierd", "sraka", "srac", "srać", "szczac", "szczać", "gówno", "gowno", "szmata", "szmaty", "pedal", "pedał", "cwel", "dziwka", "dziwki", "zabic", "zabić", "zabij", "trup", "trupy", "smierc", "śmierć", "wojna", "bomba", "bomby", "narkotyk", "heroina", "koka", "seks", "sexy", "nazi", "gej", "pijak", "wódka", "wodka", "piwo", "wino", "krew", "nienawiść", "cyc", "cycki", "dupek", "fiut", "pieprz", "kupa", "sikac", "sikać", "rzygac", "rzygać", "pupa", "tyłek", "tylek", "idiota", "głupi", "glupi", "gruby", "brzydki"],
    "it": ["cazzo", "cazzi", "culo", "culi", "merda", "puttana", "troia", "troie", "figa", "fica", "fighe", "minchia", "stronzo", "stronza", "coglione", "porco", "vaffa", "sborra", "sega", "pompino", "nazi", "negro", "frocio", "ricchione", "checca", "bastardo", "bastarda", "puttano", "zoccola", "mignotta", "inculare", "scopare", "cesso", "cacca", "porno", "porco", "porci", "troie", "zoccole", "sesso", "pisello", "fregna", "fregare", "mignotte", "puttane"],
}
EXTRA_BAD.update({
    "nl": ["kut", "lul", "pik", "kont", "hoer", "hoeren", "neuk", "neuken", "kanker", "tering", "tyfus", "klote", "slet", "sletten",
           "flikker", "nikker", "mongool", "homo", "seks", "porno", "nazi", "pis", "pissen", "poep", "poepen", "schijt", "stront", "tiet",
           "tieten", "lijk", "varken", "big", "biggen", "zwijn", "spek", "ham", "worst", "bacon", "salami"],
    "sv": ["fan", "fitta", "kuk", "hora", "horor", "knulla", "knull", "skit", "skita", "piss", "pissa", "röv", "neger", "bög", "bögar",
           "jävla", "jävel", "satan", "helvete", "porr", "sex", "nazi", "bajs", "kiss", "tutte", "pattar", "gris", "grisar", "svin",
           "fläsk", "skinka", "bacon", "korv", "salami"],
})

# Crude or grim words: accepted when typed (if the dictionary has them), but never part of a planned route,
# never a start or target, and never what Hops suggests.
CRUDE = {
    "en": ["queer", "turd", "turds", "shag", "gay", "gays", "peed", "pee", "pees", "poo", "poos", "bum", "bums", "butt", "butts",
           "fart", "farts", "barf", "snot", "nude", "nudes", "dork", "dope", "weed", "meth", "pimp", "thug", "kill",
           "kills", "dead", "die", "died", "dies", "gun", "guns", "bomb", "bombs", "drug", "drugs", "sexy", "lust",
           "hump", "nip", "nips", "teat", "teats", "booze", "drunk", "stab", "stabs", "gore", "gory", "hoe", "hoes",
           "ho", "hos", "bra", "bras", "lick", "suck", "sucks", "slay", "pis", "wee", "wees", "pube", "pubes", "loin",
           "loins", "groin", "bust", "busts", "rum", "gin", "beer", "wine", "kegs", "keg", "dumb", "jerk", "jerks",
           "moron", "idiot", "fool", "fat", "ugly", "hate", "war", "wars", "nun", "nuns", "pope", "god", "gods", "jew",
           "jews", "arab", "slave", "noose", "hang", "hung", "corpse", "blood", "bloody", "doped", "hag", "hags",
           "wench", "harlot", "booty", "boobs", "dong", "dongs", "knob", "knobs", "screw", "bang", "bangs", "gyp",
           "spaz", "lame", "nut", "nuts", "pot", "pots", "cock", "cocks", "dic", "dick", "twit", "nerd", "fags", "crack"],
    "es": ["ano", "coca", "opio", "sida", "pipi", "caca", "pedo", "pedos", "mear", "meo", "teta", "tetas", "pito", "pija", "pis", "droga", "drogas", "matar",
           "mata", "mato", "mate", "muerto", "muerte", "arma", "armas", "bomba", "sexo", "gay", "gays", "puto", "zorra",
           "culo", "culos", "cagar", "caga", "cago", "vomito", "tonto", "tonta", "idiota", "gordo", "gorda", "feo",
           "fea", "cerdo", "nazi", "dios", "papa", "monja", "ron", "gin", "vino", "cerveza", "guerra", "odio", "mama",
           "pene", "nalga", "orina", "moco", "mocos", "pedo", "besar", "beso", "besos"],
    "pt": ["coca", "opio", "sida", "cocaina", "caca", "peido", "peidos", "mijo", "mijar", "xixi", "pum", "droga", "drogas", "matar", "mata", "mato",
           "morto", "morta", "arma", "armas", "bomba", "sexo", "gay", "gays", "rola", "pica", "pau", "paus", "teta",
           "tetas", "cagar", "caga", "cago", "bobo", "boba", "idiota", "gordo", "gorda", "feio", "feia", "porco", "nazi",
           "deus", "papa", "freira", "rum", "gin", "vinho", "guerra", "odio", "mama", "mamas", "pinto", "pinta", "bunda",
           "rabo", "piru", "beijo", "beija", "ranho"],
    "tr": ["anal", "zina", "kıç", "leş", "kaka", "çiş", "osur", "geber", "öldür", "ölü", "ölüm", "öl", "silah", "bomba", "seks", "meme", "memeler",
           "lan", "ulan", "aptal", "salak", "şişko", "çirkin", "domuz", "nazi", "tanrı", "allah", "rakı", "bira",
           "şarap", "votka", "savaş", "nefret", "kan", "popo", "osuruk", "işe", "siç", "sidik", "gay", "seksi"],
    "fr": ["pis", "homo", "naze", "caca", "pipi", "prout", "pet", "pets", "tuer", "tue", "tues", "mort", "morte", "morts", "drogue", "arme",
           "armes", "bombe", "sexe", "gay", "gays", "nazi", "zizi", "idiot", "idiote", "gros", "grosse", "laid",
           "laide", "porc", "dieu", "pape", "nonne", "rhum", "gin", "vin", "biere", "guerre", "haine", "fesse",
           "fesses", "crotte", "vomi", "pisse", "zut", "nique", "niquer", "baise", "bisou", "sein", "seins", "sexy"],
    "de": ["geil", "leck", "heil", "kacke", "kot", "pipi", "pups", "furz", "sau", "säue", "töten", "tot", "tote", "tod", "droge", "drogen",
           "waffe", "bombe", "sex", "sexy", "nazi", "mist", "gott", "papst", "nonne", "rum", "gin", "wein", "bier",
           "krieg", "hass", "doof", "blöd", "dumm", "fett", "schwein", "ratte", "po", "popo", "busen", "tittchen",
           "kuss", "küss", "mord", "morde", "blut", "pisse", "hintern", "rotz"],
    "pl": ["kupa", "siki", "pierdy", "rzyg", "nagi", "naga", "nagie", "pijany", "zabity", "martwy", "martwa", "broń", "bron", "krwawy", "zwłoki", "zwloki", "cycek", "łono", "lono", "fajka", "sraczka"],
    "it": ["sesso", "sexy", "nudo", "nuda", "nudi", "nude", "gay", "morto", "morta", "morti", "morte", "morire", "uccidi", "uccide", "ucciso", "arma", "armi", "bomba", "bombe", "guerra", "sangue", "droga", "droghe", "vino", "birra", "rum", "gin", "ubriaco", "ubriaca", "odio", "stupido", "stupida", "idiota", "grasso", "grassa", "brutto", "brutta", "porco", "dio", "papa", "suora", "cacca", "pipi", "pisci", "rutto", "peto", "scoreggia", "vomito", "seno", "seni", "tette", "tetta", "bacio", "baci", "baciare", "culo", "natica", "natiche", "pene", "vagina", "orgia", "stupro", "tomba", "cadavere", "impicca"],
}
CRUDE.update({
    "nl": ["dood", "dode", "doden", "moord", "bom", "bommen", "wapen", "oorlog", "bloed", "drugs", "wiet", "bier", "wijn", "jenever",
           "dronken", "haat", "dom", "domme", "dik", "dikke", "lelijk", "god", "paus", "non", "kus", "kussen", "bil", "billen", "borst",
           "borsten", "naakt", "sexy", "plas", "kots", "scheet", "gay", "lijk", "graf"],
    "sv": ["död", "döda", "mord", "bomb", "bomber", "vapen", "krig", "blod", "drog", "droger", "öl", "vin", "sprit", "full", "hat",
           "dum", "dumma", "tjock", "ful", "fula", "gud", "påve", "nunna", "kyss", "rumpa", "bröst", "naken", "sexig", "kiss", "spy",
           "fis", "gay", "lik", "grav"],
})
# Names the dictionaries list as ordinary words.
NAMES = {
    "en": ["don", "tom", "max", "lee", "ted", "ken", "eve", "sue", "bob", "john", "jack", "mike", "tony", "nick"],
    "es": ["york", "paul", "jane", "gil", "ali", "luis", "juan", "jose", "ana", "eva", "rosa", "pepe", "toni"],
    "pt": ["york", "paul", "jane", "ana", "rui", "ze", "joao", "luis", "rosa"],
    "tr": ["ali", "ayşe", "can", "ece", "nur", "ufuk", "deniz", "emre"],
    "fr": ["york", "paul", "jean", "anne", "marc", "luc", "eric", "rose", "max"],
    "de": ["york", "paul", "hans", "anna", "otto", "uwe", "jan", "eva", "max", "tom"],
    "pl": ["adam", "ewa", "jan", "ola", "ala", "kuba", "piotr", "marek", "anna", "tomek", "basia", "kasia", "zosia", "jaś", "stas", "olek", "jola", "ela", "ada"],
    "it": ["luca", "marco", "paolo", "mario", "anna", "luigi", "carlo", "pietro", "giulia", "sara", "elena", "andrea", "franco", "piero", "gino", "rosa", "maria", "dino", "enzo", "nino", "toni", "lara", "elsa", "ugo", "ada", "eva", "ivo", "ida", "lia", "mimmo"],
}
NAMES.update({
    "nl": ["jan", "piet", "kees", "henk", "anna", "emma", "eva", "lisa", "tom", "bart", "joop", "klaas", "inge", "ruud", "sem", "noah", "ties"],
    "sv": ["anna", "eva", "lisa", "erik", "lars", "per", "nils", "olle", "maja", "elsa", "karl", "sven", "ulla", "ida", "max", "leo", "liam"],
})
NOT_ANSWER = {
    "en": ["ahem", "jeez", "gosh", "dang", "darn", "heck", "oops", "ouch", "hush", "thee", "sire", "mama", "scum", "yen", "doc", "cam", "sub", "rig", "thy", "cos", "aye", "gee", "yup", "woo", "boo", "con", "pro", "per", "nor", "bye", "yea", "aha", "via",
           "whoa", "gal", "gals", "lad", "sin", "gut", "hmm", "huh", "hey", "yeah", "okay", "nah", "yep", "nope", "wow", "ugh", "aah", "ooh", "uhh", "umm", "shh",
           "gonna", "wanna", "gotta", "ain't", "yes", "the", "and", "for", "but", "not", "you", "she", "her", "him",
           "his", "they", "them", "who", "why", "how", "was", "were", "are", "had", "has", "did", "does", "this",
           "that", "than", "then", "with", "from", "into", "what", "when", "here", "there", "were", "your", "our",
           "its", "it's", "these", "those", "whom", "whose", "dead", "kill", "die", "dies", "died", "gun", "guns",
           "drug", "drugs", "beer", "wine", "booze", "drunk", "bomb", "war", "wars", "nun", "pope", "god", "gods",
           "jesus", "lord", "hate", "blood", "bra", "bras", "butt", "bum", "pee", "poo", "fart", "barf", "smut", "bust",
           "busty", "slay", "stab", "shot", "shoot", "murder", "corpse", "suck", "sucks", "lick", "kiss", "sexy",
           "gay", "gays", "lust", "hump", "humps", "bang", "screw", "loins", "groin", "nip", "nips", "teat", "teats",
           "bud", "dude", "bro", "sis", "mom", "mum", "dad", "pa", "ma", "mrs", "mr", "ms", "jew", "jews", "arab",
           "pal", "pals", "cop", "cops", "pimp", "thug", "whiz", "crack", "meth", "weed", "dope", "rum", "gin", "ale",
           "keg", "pub", "bar", "bet", "bets", "dice", "noose", "hang", "hung", "hanged", "slave", "jail", "cuss",
           "hoe", "hoes", "ho", "hos", "tramp", "trash", "nerd", "dork", "dumb", "idiot", "moron", "fool", "jerk",
           "loser", "fat", "ugly", "stupid", "retard"],
    "es": ["oral", "bla", "cha", "dom", "fax", "ire", "iba", "seo", "tac", "tic", "pum", "rol", "zar", "vil", "des", "das", "den", "ves", "vas", "sos", "ole", "gen", "min", "sea", "fui", "dio", "vio", "doy", "ido", "haz", "ven", "sra", "srta", "dais", "daos", "dele", "deme", "dese", "dile", "dilo", "dime", "irme", "iros", "irse", "irte", "iria", "veis", "vais", "sois", "seas", "sere", "sera", "dare", "dire", "guau", "arre", "hala", "amen", "nasa", "buda", "ibas", "iban", "eras", "eres", "eran", "dale", "dame", "cabe", "crie", "guie", "lave", "ande", "que", "los", "las", "del", "por", "con", "una", "uno", "para", "pero", "como", "eso", "esa", "este", "esta",
           "esto", "ese", "aqui", "ahi", "alli", "tus", "sus", "mis", "nos", "les", "ella", "ellos", "ellas", "usted",
           "vale", "hola", "dios", "jesus", "nazi", "matar", "mato", "mata", "muere", "muerto", "morir", "droga",
           "drogas", "arma", "armas", "bomba", "guerra", "sangre", "vino", "cerveza", "ron", "gin", "bar", "bares",
           "monja", "papa", "odio", "beso", "besar", "besos", "gay", "mama", "papi", "mami", "tio", "tia", "eh", "ah",
           "oh", "uh", "ajá", "bah", "muy", "mas", "sin", "sobre", "entre", "hasta", "desde", "donde", "cuando",
           "quien", "cual", "pues", "sino", "nada", "algo", "todo", "toda", "todos", "todas", "otro", "otra", "otros",
           "tonto", "tonta", "idiota", "gordo", "gorda", "feo", "fea", "cerdo", "rata", "puto", "cagar", "vomito"],
    "pt": ["falo", "gozo", "seio", "oral", "nato", "abu", "aco", "alo", "aos", "avo", "cia", "cre", "csi", "dai", "dum", "ena", "etc", "hum", "ide", "lhe", "lho", "lux", "nua", "num", "odo", "pos", "reu", "uau", "vip", "cece", "cimo", "fulo", "gajo", "jace", "oico", "ouco", "tava", "tera", "truz", "pepe", "amir", "dele", "nele", "cade", "avos", "mano", "faco", "fax", "dao", "dei", "deu", "leu", "ane", "eram", "teve", "cujo", "piza", "vovo", "amem", "buda", "baco", "racha", "apos", "alem", "que", "uma", "um", "dos", "das", "com", "por", "para", "pra", "pro", "mas", "como", "isso", "isto", "esse",
           "essa", "este", "esta", "aqui", "ali", "voce", "ele", "ela", "eles", "elas", "nos", "seu", "sua", "meu",
           "minha", "teu", "tua", "deus", "jesus", "nazi", "matar", "mata", "morto", "morta", "morre", "droga",
           "drogas", "arma", "armas", "bomba", "guerra", "sangue", "vinho", "cerveja", "rum", "gin", "bar", "freira",
           "papa", "odio", "beijo", "beija", "gay", "mae", "pai", "tio", "tia", "oi", "ola", "ah", "eh", "oh", "uh",
           "nao", "sim", "nem", "sem", "sob", "sobre", "entre", "ate", "onde", "quem", "qual", "pois", "nada", "algo",
           "tudo", "todo", "toda", "todos", "outro", "outra", "bobo", "boba", "idiota", "gordo", "gorda", "feio",
           "feia", "porco", "rato", "cocô", "xixi", "pum"],
    "tr": ["hah", "tüh", "vay", "oha", "alo", "hop", "idi", "ucu", "amma", "bari", "hadi", "peki", "yani", "iken", "ilen", "illa", "niye", "öbür", "diye", "bir", "bu", "şu", "ne", "ve", "ile", "için", "ama", "gibi", "kadar", "daha", "çok", "evet", "hayır", "ben",
           "sen", "biz", "siz", "onlar", "beni", "seni", "onu", "bunu", "şunu", "bana", "sana", "ona", "buna",
           "tanrı", "allah", "isa", "nazi", "öldür", "ölü", "ölüm", "öl", "silah", "bomba", "savaş", "kan", "şarap",
           "bira", "rakı", "votka", "bar", "rahibe", "papa", "nefret", "öpüş", "öpücük", "gay", "anne", "baba", "dayı",
           "teyze", "hey", "aa", "of", "ah", "oh", "eh", "hı", "hmm", "değil", "var", "yok", "mı", "mi", "mu", "mü",
           "aptal", "salak", "şişko", "çirkin", "domuz", "sıçan", "kaka", "çiş", "osur", "geber", "lan", "ulan"],
    "fr": ["psy", "oral", "aie", "ais", "cet", "ces", "eux", "fac", "gre", "heu", "ere", "nue", "pub", "sou", "tot", "toc", "soi", "ose", "aux", "dit", "fut", "vit", "lis", "ris", "vis", "allo", "aise", "bute", "oups", "chut", "fric", "froc", "flic", "trad", "papy", "pepe", "mome", "hale", "hart", "dela", "deja", "ceux", "dont", "lors", "puis", "quel", "soit", "tant", "fera", "mien", "tien", "sien", "vaux", "plie", "jete", "elu", "mec", "les", "des", "une", "est", "pas", "que", "qui", "quoi", "pour", "dans", "avec", "sur", "sous", "mais", "donc",
           "elle", "ils", "elles", "nous", "vous", "leur", "moi", "toi", "lui", "mon", "ton", "son", "mes", "tes",
           "ses", "nos", "vos", "dieu", "jesus", "nazi", "tuer", "tue", "mort", "morte", "meurt", "drogue", "arme",
           "armes", "bombe", "guerre", "sang", "vin", "biere", "rhum", "gin", "bar", "nonne", "pape", "haine", "bisou",
           "baiser", "gay", "maman", "papa", "tonton", "tata", "salut", "ouais", "bah", "hein", "euh", "oh", "ah",
           "non", "oui", "sans", "chez", "vers", "entre", "rien", "tout", "toute", "tous", "autre", "idiot", "idiote",
           "gros", "grosse", "laid", "laide", "porc", "rat", "caca", "pipi", "prout", "zut"],
    "de": ["uni", "zur", "gar", "alf", "hab", "hör", "seh", "sei", "als", "bis", "vom", "zum", "wem", "wen", "weh", "gab", "lag", "las", "sah", "kam", "zog", "bin", "hin", "nun", "beim", "bist", "dass", "denk", "dran", "drin", "eher", "euer", "fahr", "guck", "habe", "kenn", "lese", "lade", "nenn", "sieh", "steh", "vorm", "vorn", "wird", "weib", "wart", "jede", "jene", "kein", "mehr", "sehr", "sich", "seid", "wann", "weil", "wohl", "kerl", "mies", "raus", "maul", "fing", "flog", "trug", "traf", "trat", "warf", "nahm", "rief", "lief", "fiel", "hing", "fand", "fuhr", "gibt", "ging", "und", "der", "die", "das", "den", "dem", "des", "ein", "eine", "einen", "einem", "einer", "ist", "sind",
           "war", "nicht", "mit", "von", "für", "auf", "aus", "bei", "nach", "ich", "du", "sie", "wir", "ihr", "ihn",
           "ihm", "mir", "dir", "mich", "dich", "uns", "euch", "mein", "dein", "sein", "was", "wer", "wie", "wo", "ja",
           "nein", "gott", "jesus", "nazi", "töten", "tot", "tote", "tod", "droge", "drogen", "waffe", "bombe",
           "krieg", "blut", "wein", "bier", "rum", "gin", "bar", "nonne", "papst", "hass", "kuss", "küss", "schwul",
           "mama", "papa", "mutti", "vati", "onkel", "tante", "hallo", "hey", "oh", "ah", "äh", "ähm", "hm", "naja",
           "doch", "noch", "auch", "nur", "schon", "dann", "denn", "wenn", "aber", "oder", "also", "hier", "dort",
           "alle", "alles", "nichts", "etwas", "doof", "blöd", "dumm", "fett", "hässlich", "schwein", "ratte", "kot",
           "pipi", "pups", "mist"],
    "pl": ["the", "ale", "bez", "dla", "nad", "pod", "przy", "oraz", "albo", "czy", "jak", "gdy", "tam", "tu", "tak", "nie", "był", "była", "było", "były", "jest", "są", "być", "jego", "jej", "ich", "nas", "was", "mnie", "nam", "wam", "tobie", "cię", "ciebie", "mój", "twój", "swój", "moja", "twoja", "nasz", "wasz", "ten", "ta", "to", "te", "ci", "tych", "tego", "temu", "tej", "tym", "taki", "taka", "takie", "który", "która", "które", "kto", "kogo", "komu", "czyj", "co", "czego", "czemu", "kiedy", "gdzie", "skąd", "dokąd", "ach", "och", "ech", "eee", "hej", "cześć", "czesc", "dzięki", "dzieki", "halo", "aha", "ojej", "ups", "mama", "tata", "mamo", "tato", "pan", "pani", "boga", "bóg", "bog", "jezus", "ksiądz", "papież", "papiez"],
    "it": ["ciao", "ehi", "boh", "beh", "mah", "uffa", "oddio", "dio", "gesu", "papa", "suora", "nazi", "morto", "morta", "morte", "uccidi", "ucciso", "arma", "armi", "bomba", "guerra", "sangue", "droga", "vino", "birra", "gin", "rum", "odio", "bacio", "baci", "gay", "mamma", "papa", "zio", "zia", "mio", "mia", "miei", "tuo", "tua", "tuoi", "suo", "sua", "suoi", "nostro", "vostro", "loro", "questo", "questa", "quello", "quella", "questi", "quelli", "dove", "come", "quando", "perche", "chi", "cosa", "cose", "molto", "tutto", "tutti", "tutta", "tutte", "niente", "nulla", "anche", "ancora", "dopo", "prima", "senza", "sopra", "sotto", "verso", "dentro", "fuori", "stupido", "stupida", "idiota", "grasso", "brutto", "brutta", "porco", "topo", "cacca", "pipi"],
}


NOT_ANSWER.update({
    "nl": ["hoi", "hallo", "doei", "jawel", "nee", "ja", "oke", "hè", "hé", "nou", "toch", "maar", "want", "dus", "ook", "nog", "al", "wel",
           "niet", "geen", "die", "dat", "deze", "dit", "het", "een", "zijn", "haar", "hun", "hem", "wij", "jij", "jou", "jouw", "mijn",
           "ons", "onze", "wat", "wie", "waar", "hoe", "waarom", "toen", "dan", "als", "met", "van", "voor", "door", "over", "naar", "uit",
           "mam", "pap", "oma", "opa", "god", "dood", "moord", "bom", "oorlog", "bloed", "bier", "wijn", "kus", "dom", "dik"],
    "sv": ["hej", "hejdå", "nej", "ja", "jo", "nä", "oj", "aj", "och", "men", "att", "som", "det", "den", "dem", "de", "han", "hon",
           "hen", "vi", "ni", "dig", "mig", "sig", "min", "din", "sin", "vår", "er", "vad", "vem", "var", "hur", "när", "varför", "med",
           "för", "från", "till", "över", "under", "mamma", "pappa", "mormor", "farfar", "gud", "död", "mord", "bomb", "krig", "blod",
           "öl", "vin", "kyss", "dum", "tjock"],
})

def neighbors_fn(words_set, alphabet):
    """Adjacency through wildcard buckets (C_LD, CO_D, ...), built once, so every search is quick."""
    buckets = defaultdict(list)
    for w in words_set:
        for i in range(len(w)):
            buckets[w[:i] + "_" + w[i + 1:]].append(w)
    adj = {}
    for w in words_set:
        out = []
        for i in range(len(w)):
            for v in buckets[w[:i] + "_" + w[i + 1:]]:
                if v != w:
                    out.append(v)
        adj[w] = out

    def nb(w):
        return adj.get(w, ())
    return nb


def bfs(start, nb, limit=99):
    dist = {start: 0}
    q = deque([start])
    while q:
        w = q.popleft()
        d = dist[w]
        if d >= limit:
            continue
        for v in nb(w):
            if v not in dist:
                dist[v] = d + 1
                q.append(v)
    return dist


def build(locale, L, freq, dic, intl_names, pure_names, en, bad, rng):
    low, cap, propers, stems, rude = dic
    stems = {normalize(w, locale) for w in stems} - {None}
    alphabet = ALPHABET[locale]
    na = {normalize(w, locale) for w in NOT_ANSWER.get(locale, [])}
    crude = {normalize(w, locale) for w in CRUDE.get(locale, [])} | {normalize(w, locale) for w in rude}
    # every dictionary form of this length
    forms = set()
    names = set()  # words that are mostly a name or a place: never a start or target
    for w in low:
        u = normalize(w, locale)
        if u and len(u) == L:
            forms.add(u)
    for w, namey in cap.items():
        u = normalize(w, locale)
        if u and len(u) == L:
            forms.add(u)
            # a German capitalized entry with no plural that is also a name elsewhere (Anna, Otto, Bonn)
            if namey and u in intl_names:
                names.add(u)
    if locale != "de":
        names |= {u for u in (normalize(n, locale) for n in propers) if u and len(u) == L}
    names |= {normalize(w, locale) for w in NAMES.get(locale, [])}
    wg_answers, wg_valid = set(), set()
    if L == 5:
        for f in ("valid", "answers"):
            with open(os.path.join(WG, f"{locale}.{f}.json"), encoding="utf-8") as fh:
                got = set(json.load(fh))
            wg_valid |= got
            if f == "answers":
                wg_answers = got
        forms |= wg_valid
    vowels = VOWELS[locale]
    words = [w for w in forms if w not in bad and any(c in vowels for c in w)]
    # Accepted steps: dictionary words people actually use (seen in the subtitles; Turkish and Portuguese
    # dictionaries list every inflection, so those need a few sightings), plus the Word Guess lists.
    min_f = 3 if locale in ("tr", "pt") else 1
    accepted = [w for w in words if freq.get(w, 0) >= min_f or w in wg_valid]
    accepted.sort(key=lambda w: (-freq.get(w, 0), w))
    # Common words: the most used part of the list (routes and puzzles only use these).
    share = {3: 0.6, 4: 0.5, 5: 0.4}[L]
    floor = 300 if locale == "en" else 150
    pool = [w for w in accepted if w not in crude]
    n_common = max(150, int(len(pool) * share))
    while n_common > 150 and freq.get(pool[n_common - 1], 0) < floor:
        n_common -= 1
    common = pool[:n_common]
    common_set = set(common)
    # the shipped order: common words first (most used first), then the rest
    accepted = common + [w for w in accepted if w not in common_set]
    index = {w: i for i, w in enumerate(accepted)}
    # Answers: the more common part of the common words that are not names, interjections or grammar words.
    n_ans = max(150, int(n_common * 0.65))
    total = sum(freq.values()) or 1

    def loan(w):
        # an English word in another language's subtitles (TOP, SHOW, YES): used more in English than here
        if locale == "en":
            return False
        return en["freq"].get(w, 0) / en["total"] > freq.get(w, 0) / total * 0.8

    def ok(w):
        if w in names or w in na or loan(w):
            return False
        if locale != "en" and w in pure_names:
            return False
        # a dictionary headword (not an inflected form), or one of Word Guess's hand-checked answers
        return w in wg_answers if L == 5 else w in stems

    answers = [w for w in common[:n_ans] if ok(w)]
    ans_set = set(answers)

    nb_all = neighbors_fn(set(accepted), alphabet)
    nb_common = neighbors_fn(common_set, alphabet)
    lo, hi = PAR[L]
    pars = list(range(lo, hi + 1))
    by_par = defaultdict(list)
    starts = answers[:]
    rng.shuffle(starts)
    used_target = defaultdict(int)
    per = KEEP[L] // len(pars)
    for s in starts:
        if all(len(by_par[p]) >= per * 2 for p in pars):
            break
        dc = bfs(s, nb_common, hi)
        # small word sets (3 letters) may reuse a target more often, so there are enough ladders
        reuse = 4 if L == 3 else 2
        cands = [t for t, d in dc.items() if lo <= d <= hi and t in ans_set and used_target[t] < reuse]
        # start and target should look different: at most one letter (two in 5-letter words) in the same place
        cands = [t for t in cands if sum(a == b for a, b in zip(s, t)) <= (1 if L <= 4 else 2)]
        if not cands:
            continue
        da = bfs(s, nb_all, hi)
        cands = [t for t in cands if da.get(t) == dc[t]]
        rng.shuffle(cands)
        # one target per par from each start
        for p in pars:
            for t in [t for t in cands if dc[t] == p][: 2 if L == 3 else 1]:
                by_par[p].append((s, t, p))
                used_target[t] += 1
    keep = []
    for p in pars:
        keep += by_par[p][:per]
    left = [x for p in pars for x in by_par[p][per:]]
    keep += left[: max(0, KEEP[L] - len(keep))]
    rng.shuffle(keep)
    puzzles = [[index[s], index[t], d] for s, t, d in keep]
    return {
        "words": accepted,
        "common": n_common,
        "answers": sorted(index[w] for w in answers),
        "puzzles": puzzles,
    }, {p: len(by_par[p]) for p in pars}


def main():
    src = sys.argv[1] if len(sys.argv) > 1 else "wordsrc"
    os.makedirs(OUT, exist_ok=True)
    only = sys.argv[2:] or LOCALES
    dics = {l: read_dic(l, src) for l in sorted(set(("en", "es", "fr")) | set(only))}
    # names and places in other dictionaries, to spot German entries that are names (Anna, Otto)
    intl_names = {normalize(n, "de") for l in ("en", "es", "fr") for n in dics[l][2]} - {None}
    # English names that are never an English word (York, Jane): not a start or target anywhere
    en_low = {w.upper() for w in dics["en"][0]}
    pure_names = {n.upper() for n in dics["en"][2]} - en_low
    en_freq = read_freq("en", src)
    en = {"freq": en_freq, "total": sum(en_freq.values()) or 1}
    for locale in only:
        rng = random.Random(f"wordladder-{locale}")
        freq = read_freq(locale, src)
        bad = read_bad(locale, src)
        for L in LENGTHS:
            data, stats = build(locale, L, freq, dics[locale], intl_names, pure_names, en, bad, rng)
            path = os.path.join(OUT, f"{locale}{L}.json")
            with open(path, "w", encoding="utf-8") as f:
                json.dump(data, f, ensure_ascii=False, separators=(",", ":"))
            print(
                f"{locale}{L}: {len(data['words'])} words, {data['common']} common, {len(data['answers'])} answers, "
                f"{len(data['puzzles'])} puzzles (found per par {stats}), {os.path.getsize(path) // 1024} KB",
                flush=True,
            )


if __name__ == "__main__":
    main()
