import type { Locale } from "@/lib/i18n";

/**
 * The two switch names, on their own so the How to play card (Coach, which the page itself renders) doesn't bring every game's
 * shared words in all twelve languages (minesweeper/strings.ts, which a game page then loads in its own language only).
 * Kept in step with msStrings' `sound` and `music` (a link between the two would keep every language in both).
 */
export const AUDIO_WORDS: Record<Locale, { sound: string; music: string }> = {
  en: { sound: "Sound", music: "Music" },
  es: { sound: "Sonido", music: "Música" },
  pt: { sound: "Som", music: "Música" },
  tr: { sound: "Ses", music: "Müzik" },
  fr: { sound: "Son", music: "Musique" },
  de: { sound: "Ton", music: "Musik" },
  pl: { sound: "Dźwięk", music: "Muzyka" },
  it: { sound: "Suoni", music: "Musica" },
  nl: { sound: "Geluid", music: "Muziek" },
  sv: { sound: "Ljud", music: "Musik" },
  ja: { sound: "サウンド", music: "BGM" },
  ko: { sound: "효과음", music: "음악" },
};
