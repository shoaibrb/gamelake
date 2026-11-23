import type { Locale } from "@/lib/i18n";
import { setWords } from "./engine";

/** The drawing words, fetched after the page in ONE file (twelve separate files made every page's loader bigger). */
let all: Promise<void> | null = null;

export function loadWords(_locale: Locale, _xmas: boolean): Promise<void> {
  if (!all) {
    all = import("./words").then((m) => m.registerAllWords());
    all.catch(() => {
      all = null;
    });
  }
  return all;
}
