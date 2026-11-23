/**
 * Names people pick (display names and usernames) show on leaderboards, online seats and, later, chat.
 * `nameAllowed` turns away names that pose as the site or its staff, slurs and obvious abuse in the
 * site's languages, and names that break the site's content rules. It is a first filter, not
 * the last word: staff can still reset any name from the admin portal.
 *
 * This file is the one place allowed to spell out the blocked words (release-check skips it).
 */

/** Read past the usual disguises: case, accents, look-alike digits and separators. */
function fold(s: string) {
  return s
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[0@]/g, "o")
    .replace(/[1!|]/g, "i")
    .replace(/3/g, "e")
    .replace(/4/g, "a")
    .replace(/[5$]/g, "s")
    .replace(/7/g, "t")
    .replace(/ł/g, "l")
    .replace(/ß/g, "ss")
    // Hangul: NFKD split the syllables into jamo; join them again so Korean words below can match
    .normalize("NFC");
}

/** Whole words only: short words that also sit inside harmless names (Hamza, Scunthorpe). */
const WORDS = new Set([
  // posing as the site or its team
  "admin", "administrator", "gamelake", "hops", "moderator", "mod", "mods", "staff", "support", "official",
  "system", "root", "owner", "sysop", "helpdesk",
  // content rules
  "israel", "israeli", "pig", "pigs", "pork", "bacon", "ham",
  // abuse (short forms)
  "fag", "fags", "cunt", "cunts", "twat", "spic", "kike", "chink", "gook", "coon", "wog", "tranny",
  "puta", "puto", "pute", "kurwa", "cazzo", "kut", "fitta", "orospu", "nazi", "nazis",
]);

/** Anywhere in the name, separators removed: long words that don't hide inside ordinary names. */
const PARTS = [
  "gamelake", "moderator", "administrator",
  "nigger", "nigga", "faggot", "retard", "motherfuck", "fuck", "shit", "bitch", "whore", "slut", "rapist",
  "pedofil", "pedophil", "paedophil", "hitler", "kkk", "heilhitler", "siegheil",
  "hijodeputa", "putamadre", "maricon", "caralho", "viado", "filhadaputa", "porra",
  "orospucocu", "siktir", "yarrak",
  "encule", "salope", "connard", "batard",
  "hurensohn", "fotze", "wichser", "schlampe", "missgeburt",
  "skurwysyn", "pierdol", "jebac", "chuj",
  "vaffanculo", "stronzo", "puttana", "frocio", "troia",
  "klootzak", "mongool",
  "javla", "knulla", "fittan",
  "israel", "zionis",
  // Korean (posing as the site or its staff, content rules, abuse)
  "운영자", "관리자", "게임레이크", "이스라엘", "돼지",
  "씨발", "시발", "씨팔", "병신", "개새끼", "개새", "좆", "섹스", "창녀", "니애미", "느금마", "미친놈", "미친년",
];

/** False when the name should not be used. `raw` is a name that already passed the length and character checks. */
export function nameAllowed(raw: string): boolean {
  const f = fold(raw);
  const words = f.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  // CamelCase and digits split words too: "AdminHops" → admin, hops
  const camel = raw.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/(\p{L})(\p{N})/gu, "$1 $2");
  for (const w of [...words, ...fold(camel).split(/[^\p{L}\p{N}]+/u)]) if (WORDS.has(w)) return false;
  const joined = words.join("");
  if (WORDS.has(joined)) return false;
  return !PARTS.some((p) => joined.includes(p));
}
