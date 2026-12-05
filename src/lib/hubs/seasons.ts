import type { Locale } from "../i18n";
import { christmasWords } from "../christmas";
import { newYearWords } from "../newyear";
import { CHOCOLATES } from "../valentine";
import { clockWords, valentineDay, type ClockTarget } from "../occasionClock";

/** The season pages' clocks: Christmas then New Year (the Turkish page is yılbaşı only), New Year's Eve, Valentine's Day. */
export function seasonTargets(to: "christmas" | "newyear" | "valentine", l: Locale): ClockTarget[] {
  const cw = clockWords[l];
  if (to === "christmas")
    return [
      ...(l === "tr" ? [] : [{ m: 12, d: 25, name: cw.xmas, greet: christmasWords[l].xm.merry, days: 1 }]),
      { m: 1, d: 1, name: cw.ny, greet: christmasWords[l].xm.hny, days: 7 },
    ];
  if (to === "newyear") return [{ m: 1, d: 1, name: cw.ny, greet: newYearWords[l].happy, days: 7 }];
  const [m, d] = valentineDay(l);
  return [{ m, d, name: cw.val, greet: CHOCOLATES[13][1][l].split(/[!！]/)[0] + "!", days: 1 }];
}

/** The 14 chocolates' dates in the page's language ("1 Feb" … "14 Feb"). */
export function chocLabels(l: Locale): string[] {
  const [m, d] = valentineDay(l);
  const fmt = new Intl.DateTimeFormat(l, { day: "numeric", month: "short", timeZone: "UTC" });
  return Array.from({ length: 14 }, (_, i) => fmt.format(new Date(Date.UTC(2027, m - 1, d - 13 + i))));
}
