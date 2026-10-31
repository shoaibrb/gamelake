import type { Locale } from "@/lib/i18n";

/** Tic-tac-toe text that only the online table needs (the rest is in gameStrings and onlineStrings). */
export type TttStrings = {
  /** Label over your own mark in the top bar: the bamboo X or the ring. */
  youPlay: string;
};

export const tttStrings: Record<Locale, TttStrings> = {
  en: { youPlay: "You play" },
  es: { youPlay: "Juegas con" },
  pt: { youPlay: "Você joga com" },
  tr: { youPlay: "Senin işaretin" },
  fr: { youPlay: "Vous jouez" },
  de: { youPlay: "Du spielst" },
};
