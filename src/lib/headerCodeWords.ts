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
