import type { Locale } from "@/lib/i18n";
import { parseBank } from "./engine";

/**
 * A language's words and clues, loaded when a grid is first built: the game's own short words (bank/<locale>.ts, the
 * seven markets that search arrow words) on top of the crossword's bank. Each file is its own chunk.
 */
const OWN: Partial<Record<Locale, () => Promise<{ default: string }>>> = {
  en: () => import("./bank/en"),
  fr: () => import("./bank/fr"),
  de: () => import("./bank/de"),
  tr: () => import("./bank/tr"),
  nl: () => import("./bank/nl"),
  es: () => import("./bank/es"),
  pt: () => import("./bank/pt"),
};
const CROSS: Record<Locale, () => Promise<{ default: string }>> = {
  en: () => import("../crossword/bank/en"),
  es: () => import("../crossword/bank/es"),
  pt: () => import("../crossword/bank/pt"),
  tr: () => import("../crossword/bank/tr"),
  fr: () => import("../crossword/bank/fr"),
  de: () => import("../crossword/bank/de"),
  it: () => import("../crossword/bank/it"),
  pl: () => import("../crossword/bank/pl"),
  nl: () => import("../crossword/bank/nl"),
  sv: () => import("../crossword/bank/sv"),
  ja: () => import("../crossword/bank/ja"),
  ko: () => import("../crossword/bank/ko"),
};

const cache = new Map<Locale, Promise<[string[], string][]>>();
export function loadPool(l: Locale): Promise<[string[], string][]> {
  let p = cache.get(l);
  if (!p) {
    p = Promise.all([OWN[l]?.() ?? Promise.resolve({ default: "" }), CROSS[l]()]).then(([a, b]) => parseBank(`${a.default}\n${b.default}`));
    cache.set(l, p);
  }
  return p;
}
