import type { Locale } from "./i18n";

/** The header's "Have a code?" button, in every language (read on the server: the words stay out of the page's scripts). */
export const headerCodeWords: Record<Locale, string> = {
  en: "Have a code?",
  es: "¿Tienes un código?",
  pt: "Tem um código?",
  tr: "Kodun mu var?",
  fr: "Un code ?",
  de: "Einen Code?",
  it: "Hai un codice?",
  pl: "Masz kod?",
  nl: "Een code?",
  sv: "Har du en kod?",
  ja: "コードをお持ちですか？",
  ko: "코드가 있나요?",
};

/** The same button's one word on phones (5 Dec 2026): it has to fit beside the logo, search and filters. */
export const headerCodeShort: Record<Locale, string> = {
  en: "Code",
  es: "Código",
  pt: "Código",
  tr: "Kod",
  fr: "Code",
  de: "Code",
  it: "Codice",
  pl: "Kod",
  nl: "Code",
  sv: "Kod",
  ja: "コード",
  ko: "코드",
};
