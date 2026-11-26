/**
 * Spots a chat line where someone says they are under 13 (27 Nov 2026, Shoaib: anyone can claim to be 13+, so the team needs
 * to see the ones who later say otherwise). Used by the tables Worker (the line is marked in chat_log, `flag = 'age'`) and by the
 * admin's account page (old lines are read again with it). It only MARKS a line for a person to look at: nothing is blocked
 * or changed by it.
 *
 * `ageMention(text)` → the age said (4–12), or 0 for a school year that only children are in ("5th grade", "ilkokul"), or null.
 * Ages of 13 and over, and other people's ages ("my brother is 9"), are not caught on purpose: few false alarms beats many.
 */

const WORDS: Record<string, number> = { four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 };
const KANJI: Record<string, number> = { 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10, 十一: 11, 十二: 12 };

const num = (s: string): number => {
  if (/^\d+$/.test(s)) return Number(s);
  return WORDS[s] ?? KANJI[s] ?? NaN;
};
const young = (n: number) => n >= 4 && n <= 12;

// "I am N" style: the number is the age (group 1)
const AGE: RegExp[] = [
  // en
  /\bi(?:'?m| am)\s+(?:only\s+|just\s+)?(\d{1,2}|four|five|six|seven|eight|nine|ten|eleven|twelve)(?:\s*(?:years?\s*old|yrs?\s*old|y\/?o|yo))?(?![\d.,:%])(?!\s*(?:min|minutes|points|pts|wins|games|times|th|st|nd|rd|level|lvl|%|am|pm))/,
  /\b(?:my\s+age\s+is|age)\s*[:=]?\s*(\d{1,2})\b/,
  /\b(\d{1,2})\s*(?:years?\s*old|yrs?\s*old|y\/o)\b/,
  // es, pt, it
  /\btengo\s+(\d{1,2})\s*a[ñn]os\b/,
  /\btenho\s+(\d{1,2})\s*anos\b/,
  /\bho\s+(\d{1,2})\s*anni\b/,
  // fr
  /\bj['’ ]?ai\s+(\d{1,2})\s*ans\b/,
  // de, nl, sv
  /\bich\s+bin\s+(\d{1,2})(?:\s*jahre?(?:\s*alt)?)?(?![\d.,:])(?!\s*(?:min|punkte|mal|uhr|\.))/,
  /\b(\d{1,2})\s*jahre\s*alt\b/,
  /\bik\s+ben\s+(\d{1,2})(?:\s*jaar)?(?![\d.,:])(?!\s*(?:min|punten|keer|uur))/,
  /\bjag\s+är\s+(\d{1,2})(?:\s*år)?(?![\d.,:])(?!\s*(?:min|poäng|gånger))/,
  // pl
  /\bmam\s+(\d{1,2})\s*(?:lat|lata|latek)\b/,
  // tr
  /(?:^|\s)(?:ben\s+)?(\d{1,2})\s*ya[şs](?:ı|i)nday(?:ı|i)m/,
  /(?:^|\s)(\d{1,2})\s*ya[şs](?:ı|i)nda(?:y(?:ı|i)m)?\b/,
  // ja: 11歳 / 十一歳 / 11さい
  /(\d{1,2}|十二|十一|十|[四五六七八九])\s*(?:歳|さい|才)/,
  // ko: 11살 / 열한 살 (digits only here)
  /(\d{1,2})\s*살/,
];

// school years only children are in
const SCHOOL: RegExp[] = [
  /\b(?:[1-6])(?:st|nd|rd|th)\s*grade\b/,
  /\bgrade\s*[1-6]\b/,
  /\b(?:elementary|primary)\s*school\b/,
  /(?:^|\s)[1-6]\.?\s*s[ıi]n[ıi]f/,
  /\bilkokul/,
  /\b[1-6][ºo°]?\s*(?:de\s+)?primaria\b/,
  /\b[1-5][ºo°]\s*ano\b/,
  /\b(?:cp|ce1|ce2|cm1|cm2)\b/,
  /\bgrundschule\b/,
  /\b[1-4]\.\s*klasse\b/,
  /\b(?:prima|seconda|terza|quarta|quinta)\s+elementare\b/,
  /\bbasisschool\b/,
  /\bgroep\s*[3-8]\b/,
  /\b(?:lågstadiet|mellanstadiet)\b/,
  /\b[1-6]\s*klass\s*(?:szkoły\s*)?podstawow/,
  /小学[1-6一二三四五六]年|小学生|小[1-6]\b/,
  /초등학생|초등학교\s*[1-6]학년|초[1-6]\b/,
];

export function ageMention(raw: string): number | null {
  const text = raw.toLowerCase().replace(/\s+/g, " ");
  for (const re of AGE) {
    const m = re.exec(text);
    if (!m) continue;
    const n = num(m[1]);
    if (young(n)) return n;
  }
  for (const re of SCHOOL) if (re.test(text)) return 0;
  return null;
}
