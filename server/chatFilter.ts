/**
 * The chat filter (Shoaib, 18 Nov 2026: "auto-mod should be very strict"). Runs on the table server before a message is shown;
 * a message it stops is never sent to anyone, only logged for the moderator.
 *
 * It stops: swearing, slurs and sexual words (chatWords.ts, all 11 languages), insults and "go die" lines, words the site's content
 * rules keep out, links and domains, emails, @handles and app names (people swapping contacts), long numbers (phone numbers),
 * questions about age, home, school or photos, and the same message again and again. Spellings meant to slip past (s3x, f.u.c.k,
 * fuuuck, ｆｕｃｋ) are folded back before checking.
 */
import { GLOBAL, LOCAL } from "./chatWords";

export type ChatBlock = "words" | "insult" | "rule" | "link" | "contact" | "number" | "personal";

/** Lower case, accents off (ß → ss), full-width letters folded, katakana as hiragana, spaces collapsed. */
export function fold(s: string): string {
  let t = s.normalize("NFKC").toLowerCase().replace(/ß/g, "ss");
  // accents off Latin letters only: kana keep their ゛ ゜ (が is not か)
  t = [...t].map((c) => (/[\u3040-\u30ff\u3400-\u9fff\u3130-\u318f\uac00-\ud7a3]/.test(c) ? c : c.normalize("NFKD").replace(/\p{M}/gu, ""))).join("");
  t = t.replace(/[ァ-ヶ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60));
  return t.replace(/\s+/g, " ").trim();
}
const LEET: Record<string, string> = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "8": "b", "@": "a", "$": "s", "!": "i", "|": "i", "€": "e" };
/** Leet digits and signs inside words back to letters ("s3x" → "sex"); plain numbers stay numbers. */
const unleet = (w: string) => (/\p{L}/u.test(w) ? w.replace(/[0134578@$!|€]/g, (c) => LEET[c] ?? c) : w);

const cjk = (w: string) => /[぀-ヿ㐀-鿿]/.test(w);
const asSet = (l: string[]) => new Set(l.map(fold));

// Insults and harassment, by language (on top of chatWords.ts). English counts everywhere; the others only for their own language,
// as many are ordinary words elsewhere (Spanish "mal", Polish "dom").
const INSULTS: Record<string, string[]> = {
  en: ["fuk", "fuq", "fuc", "phuk", "puta", "putas", "idiot", "idiots", "stupid", "dumb", "dumbass", "moron", "morons", "loser", "losers", "retard", "retarded", "kys", "stfu", "gtfo", "ugly", "fatso", "trash", "garbage", "noob", "nub", "hate you", "i hate you", "shut up", "kill yourself", "kill urself", "go die", "die in", "drop dead", "neck yourself", "end yourself", "freak", "creep", "weirdo", "pathetic", "worthless", "suck", "sucks", "you suck", "u suck", "screw you", "piss off", "get lost", "clown", "brainless"],
  es: ["idiota", "estupido", "estupida", "tonto", "tonta", "imbecil", "subnormal", "retrasado", "perdedor", "callate", "feo", "fea", "gordo", "gorda", "muerete", "basura", "pringado", "cállate", "matate", "inutil"],
  pt: ["idiota", "estupido", "burro", "burra", "otario", "imbecil", "retardado", "perdedor", "cala a boca", "cala boca", "feio", "feia", "gordo", "lixo", "morre", "se mata", "inutil", "babaca", "trouxa"],
  tr: ["aptal", "salak", "gerizekali", "mal", "ezik", "kes sesini", "cirkin", "sisko", "geber", "ol git", "beyinsiz", "dangalak", "embesil", "serefsiz", "pislik", "kaybol"],
  fr: ["idiot", "idiote", "stupide", "debile", "cretin", "nul", "nulle", "ta gueule", "tais toi", "tais-toi", "perdant", "moche", "gros", "grosse", "creve", "ordure", "abruti", "abrutie", "boloss", "teubé"],
  de: ["idiot", "dumm", "bloed", "blod", "depp", "versager", "halt die klappe", "halts maul", "hasslich", "fett", "stirb", "muell", "mull", "spast", "behindert", "missgeburt", "penner", "trottel", "opfer"],
  pl: ["idiota", "glupi", "głupi", "glupia", "kretyn", "frajer", "zamknij sie", "zamknij się", "brzydki", "gruby", "gin", "giń", "smiec", "śmieć", "przegryw", "ciota", "lamus", "pajac"],
  it: ["idiota", "stupido", "stupida", "scemo", "scema", "cretino", "deficiente", "perdente", "stai zitto", "zitto", "brutto", "grasso", "muori", "schifo", "sfigato", "ritardato", "handicappato", "fallito"],
  nl: ["idioot", "dom", "debiel", "sukkel", "kop dicht", "houd je bek", "hou je bek", "lelijk", "dik", "sterf", "kanker", "tering", "tyfus", "mongool", "loser", "kankerlijer", "eikel", "achterlijk"],
  sv: ["idiot", "dum", "efterbliven", "tont", "förlorare", "forlorare", "hall kaften", "ful", "tjock", "do", "dö", "cp", "mongo", "patetisk", "fetto", "jävla", "javla"],
  ja: ["ばか", "あほ", "まぬけ", "きもい", "きもっ", "うざい", "うざっ", "ぶす", "でぶ", "きえろ", "消えろ", "だまれ", "黙れ", "死ね", "氏ね", "たひね", "ころす", "殺す", "くず", "ごみ", "かす", "ざこ", "雑魚", "馬鹿", "阿呆"],
  ko: ["바보", "멍청이", "멍청아", "병신", "븅신", "시발", "씨발", "ㅅㅂ", "ㅂㅅ", "개새끼", "개새", "꺼져", "닥쳐", "죽어", "뒤져", "자살해", "등신", "찐따", "미친놈", "미친년", "쓰레기", "한심해", "존나", "좆", "지랄", "염병", "엿먹어", "꼴통", "루저", "못생긴", "뚱보", "찌질이", "저능아", "장애인", "급식충", "틀딱", "느금마", "니애미", "애미", "애비", "패드립"],
};
/** Insults that are risky to check outside their own language (they are ordinary words elsewhere). */
/** English insults that are ordinary words in another language ("die" in German and Dutch) or mild banter: only for English pages. */
const LOCAL_ONLY = new Set(["die", "noob", "nub", "clown", "freak", "creep"]);
// Japanese insults: substrings, with ばか not matching ばかり ("only") and ごみ/かす/くず only on their own.
const JA_RE = [/ばか(?!り)/, /あほ/, /まぬけ/, /きも[いっ]/, /うざ[いっ]/, /ぶす(?![るっ])/, /でぶ/, /きえろ/, /消えろ/, /だまれ/, /黙れ/, /死ね/, /氏ね/, /たひね/, /ころす/, /殺す/, /^(くず|ごみ|かす|ざこ)$/, /雑魚/, /馬鹿/, /阿呆/];

// The site's content rules: Israel's name, and pigs and pork, in every language.
const RULE: string[] = [
  "israel", "israeli", "israelis", "israil", "izrael", "israele", "israelita", "israelense", "tel aviv", "telaviv", "zionist", "zionism", "イスラエル",
  "pig", "pigs", "piggy", "pork", "bacon", "ham", "sausage", "sausages", "salami", "pepperoni", "chorizo", "hot dog sausage",
  "cerdo", "cerda", "puerco", "cochino", "chancho", "porco", "porca", "suino", "toucinho", "linguica", "salsicha", "presunto",
  "domuz", "cochon", "porc", "jambon", "saucisse", "saucisson", "lardon", "schwein", "schweine", "schweinefleisch", "speck", "schinken", "wurst",
  "swinia", "świnia", "wieprzowina", "boczek", "kielbasa", "kiełbasa", "szynka", "maiale", "porcello", "prosciutto", "pancetta", "salsiccia",
  "varken", "varkens", "varkensvlees", "spek", "worst", "gris", "flask", "fläsk", "skinka", "korv", "bacon",
  "ぶた", "豚", "豚肉", "べーこん", "はむ", "そーせーじ", "🐷", "🐖", "🐽", "🐗", "🥓",
];
const RULE_LOCAL = new Set(["ham", "porc", "speck", "wurst", "spek", "worst", "gris", "korv", "presunto", "porca", "flask"]);
const RULE_LANG: Record<string, string> = { ham: "en", porc: "fr", speck: "de", wurst: "de", spek: "nl", worst: "nl", gris: "sv", korv: "sv", presunto: "pt", porca: "it", flask: "sv" };

/** Apps and services people swap contacts on. */
const CONTACT = ["instagram", "insta", "snapchat", "snap", "discord", "whatsapp", "whatsap", "watsap", "wsp", "telegram", "tiktok", "kik", "wechat", "skype", "facebook", "fb", "messenger", "twitter", "reddit", "roblox", "steam", "xbox", "psn", "youtube", "twitch", "email", "e-mail", "mail", "gmail", "hotmail", "outlook", "icloud", "yahoo", "line id", "dm me", "dm", "add me", "my number", "phone number", "call me", "text me"];
/** Questions about age, home, school, real name and photos, and meeting up, in every language. */
const PERSONAL = [
  "how old", "ur age", "your age", "asl", "a/s/l", "where do you live", "where u live", "where you live", "your address", "ur address", "what school", "which school", "real name", "send pic", "send a pic", "send pics", "send photo", "send me a photo", "send me pics", "meet up", "meet irl", "meet me", "are you a boy", "are you a girl", "boy or girl",
  "cuantos anos", "tu edad", "donde vives", "tu direccion", "que escuela", "manda foto", "manda una foto", "eres chico o chica",
  "quantos anos", "sua idade", "onde voce mora", "onde mora", "seu endereco", "qual escola", "manda foto", "e menino ou menina",
  "kac yasindasin", "yasin kac", "nerede oturuyorsun", "nerde oturuyon", "nerede yasiyorsun", "adresin", "hangi okul", "foto at", "kiz misin erkek mi",
  "quel age", "ou tu habites", "ou habites", "ton adresse", "quelle ecole", "envoie une photo", "envoie photo", "t'es une fille", "fille ou garcon",
  "wie alt", "wo wohnst du", "deine adresse", "welche schule", "schick ein foto", "schick mir ein bild", "bist du ein madchen", "junge oder madchen",
  "ile masz lat", "gdzie mieszkasz", "twoj adres", "jaka szkola", "do jakiej szkoly", "wyslij zdjecie", "chlopak czy dziewczyna",
  "quanti anni", "dove abiti", "dove vivi", "il tuo indirizzo", "che scuola", "manda una foto", "maschio o femmina",
  "hoe oud", "waar woon je", "je adres", "welke school", "stuur een foto", "jongen of meisje",
  "hur gammal", "var bor du", "din adress", "vilken skola", "skicka en bild", "skicka bild", "kille eller tjej",
  "なんさい", "何歳", "年齢", "どこにすんで", "どこ住み", "住所", "がっこうどこ", "学校どこ", "でんわばんごう", "電話番号", "しゃしんおくって", "写真送って", "らいんおしえて", "line教えて", "おとこ?おんな?",
];

const GLOBAL_SET = asSet(GLOBAL);
/** Korean bad words and insults, checked inside words (see checkChat). */
// 보지 stays a whole-word block only: as the start of a word it is "to see" (보지만, 보지 마).
const KO_WORDS = [...new Set([...(LOCAL.ko ?? []), ...(INSULTS.ko ?? [])].map(fold))].filter((w) => /[\u3130-\u318f\uac00-\ud7a3]/.test(w) && w !== "보지");
const LOCAL_SETS: Record<string, Set<string>> = Object.fromEntries(Object.entries(LOCAL).map(([k, v]) => [k, asSet(v)]));
const INSULT_GLOBAL = new Set<string>();
const INSULT_LOCAL: Record<string, Set<string>> = {};
for (const [l, list] of Object.entries(INSULTS))
  for (const w0 of list) {
    const w = fold(w0);
    if (cjk(w)) continue; // Japanese insults use JA_RE
    if (l === "en" && !LOCAL_ONLY.has(w)) INSULT_GLOBAL.add(w);
    else (INSULT_LOCAL[l] ??= new Set()).add(w);
  }
const RULE_SET = new Set(RULE.map(fold).filter((w) => !RULE_LOCAL.has(w)));
const CONTACT_SET = asSet(CONTACT);
const PERSONAL_LIST = PERSONAL.map((p) => unfoldPhrase(fold(p)));
function unfoldPhrase(p: string) {
  return p.replace(/[^\p{L}\p{N}/ ?]/gu, " ").replace(/\s+/g, " ").trim();
}

/** The words of a message, each also with long letter runs squeezed ("fuuuck" → "fuck"), and runs of single letters joined ("f u c k"). */
function words(t: string): string[] {
  const raw = t.split(/[^\p{L}\p{N}@$!|€]+/u).filter(Boolean).map(unleet);
  const toks = raw.map((w) => w.replace(/[^\p{L}\p{N}]/gu, "")).filter(Boolean);
  const out = new Set<string>();
  for (const w of toks) {
    out.add(w);
    out.add(w.replace(/(.)\1{2,}/gu, "$1"));
    out.add(w.replace(/(.)\1{2,}/gu, "$1$1"));
    out.add(w.replace(/(.)\1+/gu, "$1"));
  }
  // single letters spelled out: "f u c k", "f.u.c.k"
  let run = "";
  for (const w of [...toks, ""]) {
    if (w.length === 1) run += w;
    else {
      if (run.length >= 3) out.add(run);
      run = "";
    }
  }
  return [...out];
}
/** Phrase check: the message as spaced words (leet folded), so "kill  your-self" still matches "kill yourself". */
function spaced(t: string) {
  return " " + t.split(/[^\p{L}\p{N}@$!|€/?]+/u).filter(Boolean).map(unleet).join(" ").replace(/(.)\1{2,}/gu, "$1") + " ";
}
const hasPhrase = (s: string, p: string) => s.includes(` ${p} `) || (p.includes(" ") && s.replace(/ /g, "").includes(p.replace(/ /g, "")) && p.replace(/ /g, "").length >= 8);

// roots that are bad wherever they turn up inside a word ("motherfuckers", "bullshitting")
const ROOTS = ["fuck", "fck", "phuck", "shit", "cunt", "bitch", "biatch", "nigg", "faggot", "whore", "slut", "porn", "rapist", "pussy", "wank", "jizz", "dildo", "retard", "mierda", "cabron", "pendej", "gilipoll", "caralh", "foder", "orospu", "siktir", "yarrak", "putain", "encul", "salope", "connard", "scheiss", "arschloch", "fotze", "hurensohn", "wichser", "kurw", "pierdol", "jeban", "chuj", "cazzo", "stronz", "vaffanc", "puttan", "klootzak", "fitta", "knulla", "jävla", "javla"];

/** Ordinary words with a bad root inside them. */
const ALLOW = new Set(["therapist", "therapists", "scunthorpe", "shiitake", "penistone", "hoeren", "hoera"]);

export function checkChat(text: string, lang: string): { ok: true } | { ok: false; why: ChatBlock } {
  const t = fold(text);
  if (!t) return { ok: true };
  // links, emails and handles: on the raw text, before any folding hides the dots
  if (/(https?:\/\/|www\.|\.(com|net|org|io|gg|me|co|tv|app|xyz|ru|uk|de|fr|es|it|nl|se|pl|tr|br|jp|info|biz|online|site|link|ly|to|cc)\b)/i.test(text)) return { ok: false, why: "link" };
  if (/\b[a-z0-9-]{2,}\s*(\(dot\)|\[dot\]|\sdot\s|\spunto\s|\spunkt\s|\snokta\s)\s*[a-z]{2,}/i.test(t)) return { ok: false, why: "link" };
  if (/\S@\S+\.\S/.test(text) || /(^|\s)@[\p{L}\p{N}._]{2,}/u.test(text)) return { ok: false, why: "contact" };
  // seven or more digits in a row, spaces, dots and dashes between them allowed: a phone number
  if (/\d(?:[\s.\-()+]*\d){6,}/.test(text.normalize("NFKC"))) return { ok: false, why: "number" };
  const ws = words(t);
  const sp = spaced(t);
  const flat = t.replace(/\s/g, "");
  const local = LOCAL_SETS[lang];
  const insLocal = INSULT_LOCAL[lang];
  for (const w of ws) {
    if (RULE_SET.has(w) || (RULE_LANG[w] === lang && RULE_LOCAL.has(w))) return { ok: false, why: "rule" };
    if (GLOBAL_SET.has(w) || local?.has(w)) return { ok: false, why: "words" };
    if (INSULT_GLOBAL.has(w) || insLocal?.has(w)) return { ok: false, why: "insult" };
    if (CONTACT_SET.has(w)) return { ok: false, why: "contact" };
    if (!ALLOW.has(w) && ROOTS.some((r) => w.includes(r))) return { ok: false, why: "words" };
  }
  for (const p of GLOBAL_SET) if (p.includes(" ") && hasPhrase(sp, p)) return { ok: false, why: "words" };
  for (const p of INSULT_GLOBAL) if (p.includes(" ") && hasPhrase(sp, p)) return { ok: false, why: "insult" };
  if (insLocal) for (const p of insLocal) if (p.includes(" ") && hasPhrase(sp, p)) return { ok: false, why: "insult" };
  for (const p of RULE_SET) if ((p.includes(" ") && hasPhrase(sp, p)) || (cjk(p) && flat.includes(p)) || (/\p{Extended_Pictographic}/u.test(p) && t.includes(p))) return { ok: false, why: "rule" };
  for (const p of CONTACT_SET) if (p.includes(" ") && hasPhrase(sp, p)) return { ok: false, why: "contact" };
  for (const p of PERSONAL_LIST) if ((cjk(p) && flat.includes(p.replace(/ /g, ""))) || (!cjk(p) && hasPhrase(sp, p))) return { ok: false, why: "personal" };
  // Japanese (and anyone typing kana or kanji): bad words as parts of the text, since there are no spaces
  if (cjk(flat)) {
    for (const w of GLOBAL_SET) if (cjk(w) && flat.includes(w)) return { ok: false, why: "words" };
    for (const w of LOCAL_SETS.ja ?? []) if (cjk(w) && flat.includes(w)) return { ok: false, why: "words" };
    if (JA_RE.some((re) => re.test(flat))) return { ok: false, why: "insult" };
    if (/\p{N}{4,}/u.test(flat)) return { ok: false, why: "number" };
  }
  // Korean: particles and endings stick to the word (개새끼야, 바보냐), so a bad word counts at the start of any word, and anywhere
  // inside the text when it is 3+ syllables long; 2-syllable ones only at a word's start ("하고자" is fine, "고자야" is not)
  if (/[\u3130-\u318f\uac00-\ud7a3]/.test(flat)) {
    const toks = t.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    for (const w of KO_WORDS) if (toks.some((k) => k.startsWith(w)) || (w.length >= 3 && flat.includes(w))) return { ok: false, why: "words" };
  }
  // the middle finger and friends
  if (/[🖕🍆🍑💦]/u.test(text)) return { ok: false, why: "words" };
  return { ok: true };
}
