import { christmasAll, christmasPath, christmasWords } from "./christmas";
import { couplesAll } from "./couples";
import { NEW_YEAR_IDS, newYearPath, newYearWords } from "./newyear";
import { valentinePath } from "./valentine";
import { locales, type Locale } from "./i18n";

/**
 * Occasions for the home page's "Occasion" filter (?occasion=christmas): one entry per festival or holiday.
 * `ids` are games or variation pages (a variation page shows in the grid only while its occasion is picked).
 * `window` is the yearly stretch (MM-DD, may run over New Year) when the occasion is "on": it goes first in the
 * list with a dot. Adding Halloween, Lunar New Year, Eid, Diwali … = one more entry here (8 names), nothing else.
 */
export type Occasion = {
  id: string;
  emoji: string;
  name: Record<Locale, string>;
  ids: () => string[];
  window: [string, string];
  /** a different stretch in some languages (Brazil's Dia dos Namorados is in June) */
  windows?: Partial<Record<Locale, [string, string]>>;
  /** its collection page, linked above the results */
  hub?: (l: Locale) => string;
};

const per = <T,>(f: (l: Locale) => T) => Object.fromEntries(locales.map((l) => [l, f(l)])) as Record<Locale, T>;

export const OCCASIONS: Occasion[] = [
  {
    id: "christmas",
    emoji: "🎄",
    name: per((l) => christmasWords[l].link),
    ids: () => christmasAll().map((e) => e.variant?.id ?? e.game.id),
    window: ["11-15", "01-07"],
    hub: christmasPath,
  },
  {
    id: "newyear",
    emoji: "🎆",
    name: per((l) => newYearWords[l].nav),
    ids: () => ["xmasquiz-newyear", ...NEW_YEAR_IDS],
    window: ["12-26", "01-07"],
    hub: newYearPath,
  },
  {
    id: "valentines",
    emoji: "💘",
    name: { en: "Valentine's Day", es: "San Valentín", pt: "Dia dos Namorados", tr: "Sevgililer Günü", fr: "Saint-Valentin", de: "Valentinstag", it: "San Valentino", pl: "Walentynki", nl: "Valentijnsdag", sv: "Alla hjärtans dag", ja: "バレンタインデー", ko: "밸런타인데이" },
    ids: () => [...couplesAll().map((g) => g.id), "wordsearch-valentine", "crossword-valentine"],
    window: ["02-01", "02-15"],
    windows: { pt: ["06-01", "06-13"] },
    hub: valentinePath,
  },
];

/** Is the occasion on today (the visitor's date)? */
export function occasionOn(o: Occasion, l: Locale, d = new Date()): boolean {
  const [a, b] = o.windows?.[l] ?? o.window;
  const k = `${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  return a <= b ? k >= a && k <= b : k >= a || k <= b;
}
