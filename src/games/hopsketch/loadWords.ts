import type { Locale } from "@/lib/i18n";
import { setWords } from "./engine";
import type { WordList } from "./words";

/** One language's word list (and the Christmas lists on the Christmas page), fetched only when a page needs it. */
const FILES: Record<Locale, () => Promise<Record<string, WordList>>> = {
  en: () => import("./words/en"),
  es: () => import("./words/es"),
  pt: () => import("./words/pt"),
  tr: () => import("./words/tr"),
  fr: () => import("./words/fr"),
  de: () => import("./words/de"),
  it: () => import("./words/it"),
  pl: () => import("./words/pl"),
  nl: () => import("./words/nl"),
  sv: () => import("./words/sv"),
  ja: () => import("./words/ja"),
  ko: () => import("./words/ko"),
};
const done = new Map<string, Promise<void>>();

export function loadWords(locale: Locale, xmas: boolean): Promise<void> {
  const key = `${locale}:${xmas ? 1 : 0}`;
  let p = done.get(key);
  if (!p) {
    p = (async () => {
      const mod = await FILES[locale]();
      setWords(locale, mod[locale]);
      if (xmas) {
        const { XMAS_WORDS } = await import("./xmasWords");
        setWords(`xmas:${locale}`, XMAS_WORDS[locale]);
      }
    })();
    p.catch(() => done.delete(key));
    done.set(key, p);
  }
  return p;
}
