import { localePath, type Locale } from "./i18n";

/** Localized path segment of the Daily hub: /daily/, /es/diarios/ … */
export const dailySegment: Record<Locale, string> = {
  en: "daily",
  es: "diarios",
  pt: "diarios",
  tr: "gunluk",
  fr: "du-jour",
  de: "taeglich",
  it: "ogni-giorno",
  pl: "lamiglowka-dnia",
  nl: "dagelijkse-puzzel",
  sv: "dagens-pussel",
  ja: "daily",
  ko: "daily",
};

export const dailyHubPath = (l: Locale) => localePath(l, `${dailySegment[l]}/`);
