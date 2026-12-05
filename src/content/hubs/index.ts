import type { Locale } from "@/lib/i18n";
import type { HubText } from "./types";
import arcade_en from "./arcade/en";
import arcade_es from "./arcade/es";
import arcade_pt from "./arcade/pt";
import arcade_tr from "./arcade/tr";
import arcade_fr from "./arcade/fr";
import arcade_de from "./arcade/de";
import arcade_it from "./arcade/it";
import arcade_pl from "./arcade/pl";
import arcade_nl from "./arcade/nl";
import arcade_sv from "./arcade/sv";
import arcade_ja from "./arcade/ja";
import arcade_ko from "./arcade/ko";
import board_en from "./board/en";
import board_es from "./board/es";
import board_pt from "./board/pt";
import board_tr from "./board/tr";
import board_fr from "./board/fr";
import board_de from "./board/de";
import board_it from "./board/it";
import board_pl from "./board/pl";
import board_nl from "./board/nl";
import board_sv from "./board/sv";
import board_ja from "./board/ja";
import board_ko from "./board/ko";
import cards_en from "./cards/en";
import cards_es from "./cards/es";
import cards_pt from "./cards/pt";
import cards_tr from "./cards/tr";
import cards_fr from "./cards/fr";
import cards_de from "./cards/de";
import cards_it from "./cards/it";
import cards_pl from "./cards/pl";
import cards_nl from "./cards/nl";
import cards_sv from "./cards/sv";
import cards_ja from "./cards/ja";
import cards_ko from "./cards/ko";
import christmas_en from "./christmas/en";
import christmas_es from "./christmas/es";
import christmas_pt from "./christmas/pt";
import christmas_tr from "./christmas/tr";
import christmas_fr from "./christmas/fr";
import christmas_de from "./christmas/de";
import christmas_it from "./christmas/it";
import christmas_pl from "./christmas/pl";
import christmas_nl from "./christmas/nl";
import christmas_sv from "./christmas/sv";
import christmas_ja from "./christmas/ja";
import christmas_ko from "./christmas/ko";
import couples_en from "./couples/en";
import couples_es from "./couples/es";
import couples_pt from "./couples/pt";
import couples_tr from "./couples/tr";
import couples_fr from "./couples/fr";
import couples_de from "./couples/de";
import couples_it from "./couples/it";
import couples_pl from "./couples/pl";
import couples_nl from "./couples/nl";
import couples_sv from "./couples/sv";
import couples_ja from "./couples/ja";
import couples_ko from "./couples/ko";
import daily_en from "./daily/en";
import daily_es from "./daily/es";
import daily_pt from "./daily/pt";
import daily_tr from "./daily/tr";
import daily_fr from "./daily/fr";
import daily_de from "./daily/de";
import daily_it from "./daily/it";
import daily_pl from "./daily/pl";
import daily_nl from "./daily/nl";
import daily_sv from "./daily/sv";
import daily_ja from "./daily/ja";
import daily_ko from "./daily/ko";
import football_en from "./football/en";
import football_es from "./football/es";
import football_pt from "./football/pt";
import football_tr from "./football/tr";
import football_fr from "./football/fr";
import football_de from "./football/de";
import football_it from "./football/it";
import football_pl from "./football/pl";
import football_nl from "./football/nl";
import football_sv from "./football/sv";
import football_ja from "./football/ja";
import football_ko from "./football/ko";
import friends_en from "./friends/en";
import friends_es from "./friends/es";
import friends_pt from "./friends/pt";
import friends_tr from "./friends/tr";
import friends_fr from "./friends/fr";
import friends_de from "./friends/de";
import friends_it from "./friends/it";
import friends_pl from "./friends/pl";
import friends_nl from "./friends/nl";
import friends_sv from "./friends/sv";
import friends_ja from "./friends/ja";
import friends_ko from "./friends/ko";
import idle_en from "./idle/en";
import idle_es from "./idle/es";
import idle_pt from "./idle/pt";
import idle_tr from "./idle/tr";
import idle_fr from "./idle/fr";
import idle_de from "./idle/de";
import idle_it from "./idle/it";
import idle_pl from "./idle/pl";
import idle_nl from "./idle/nl";
import idle_sv from "./idle/sv";
import idle_ja from "./idle/ja";
import idle_ko from "./idle/ko";
import io_en from "./io/en";
import io_es from "./io/es";
import io_pt from "./io/pt";
import io_tr from "./io/tr";
import io_fr from "./io/fr";
import io_de from "./io/de";
import io_it from "./io/it";
import io_pl from "./io/pl";
import io_nl from "./io/nl";
import io_sv from "./io/sv";
import io_ja from "./io/ja";
import io_ko from "./io/ko";
import multi_en from "./multi/en";
import multi_es from "./multi/es";
import multi_pt from "./multi/pt";
import multi_tr from "./multi/tr";
import multi_fr from "./multi/fr";
import multi_de from "./multi/de";
import multi_it from "./multi/it";
import multi_pl from "./multi/pl";
import multi_nl from "./multi/nl";
import multi_sv from "./multi/sv";
import multi_ja from "./multi/ja";
import multi_ko from "./multi/ko";
import newyear_en from "./newyear/en";
import newyear_es from "./newyear/es";
import newyear_pt from "./newyear/pt";
import newyear_fr from "./newyear/fr";
import newyear_de from "./newyear/de";
import newyear_it from "./newyear/it";
import newyear_pl from "./newyear/pl";
import newyear_nl from "./newyear/nl";
import newyear_sv from "./newyear/sv";
import newyear_ja from "./newyear/ja";
import newyear_ko from "./newyear/ko";
import parkour_en from "./parkour/en";
import parkour_es from "./parkour/es";
import parkour_pt from "./parkour/pt";
import parkour_tr from "./parkour/tr";
import parkour_fr from "./parkour/fr";
import parkour_de from "./parkour/de";
import parkour_it from "./parkour/it";
import parkour_pl from "./parkour/pl";
import parkour_nl from "./parkour/nl";
import parkour_sv from "./parkour/sv";
import parkour_ja from "./parkour/ja";
import parkour_ko from "./parkour/ko";
import puzzle_en from "./puzzle/en";
import puzzle_es from "./puzzle/es";
import puzzle_pt from "./puzzle/pt";
import puzzle_tr from "./puzzle/tr";
import puzzle_fr from "./puzzle/fr";
import puzzle_de from "./puzzle/de";
import puzzle_it from "./puzzle/it";
import puzzle_pl from "./puzzle/pl";
import puzzle_nl from "./puzzle/nl";
import puzzle_sv from "./puzzle/sv";
import puzzle_ja from "./puzzle/ja";
import puzzle_ko from "./puzzle/ko";
import quiz_en from "./quiz/en";
import quiz_es from "./quiz/es";
import quiz_pt from "./quiz/pt";
import quiz_tr from "./quiz/tr";
import quiz_fr from "./quiz/fr";
import quiz_de from "./quiz/de";
import quiz_it from "./quiz/it";
import quiz_pl from "./quiz/pl";
import quiz_nl from "./quiz/nl";
import quiz_sv from "./quiz/sv";
import quiz_ja from "./quiz/ja";
import quiz_ko from "./quiz/ko";
import solitaire_en from "./solitaire/en";
import solitaire_es from "./solitaire/es";
import solitaire_pt from "./solitaire/pt";
import solitaire_tr from "./solitaire/tr";
import solitaire_fr from "./solitaire/fr";
import solitaire_de from "./solitaire/de";
import solitaire_it from "./solitaire/it";
import solitaire_pl from "./solitaire/pl";
import solitaire_nl from "./solitaire/nl";
import solitaire_sv from "./solitaire/sv";
import solitaire_ja from "./solitaire/ja";
import solitaire_ko from "./solitaire/ko";
import sports_en from "./sports/en";
import sports_es from "./sports/es";
import sports_pt from "./sports/pt";
import sports_tr from "./sports/tr";
import sports_fr from "./sports/fr";
import sports_de from "./sports/de";
import sports_it from "./sports/it";
import sports_pl from "./sports/pl";
import sports_nl from "./sports/nl";
import sports_sv from "./sports/sv";
import sports_ja from "./sports/ja";
import sports_ko from "./sports/ko";
import two_en from "./two/en";
import two_es from "./two/es";
import two_pt from "./two/pt";
import two_tr from "./two/tr";
import two_fr from "./two/fr";
import two_de from "./two/de";
import two_it from "./two/it";
import two_pl from "./two/pl";
import two_nl from "./two/nl";
import two_sv from "./two/sv";
import two_ja from "./two/ja";
import two_ko from "./two/ko";
import valentine_en from "./valentine/en";
import valentine_es from "./valentine/es";
import valentine_pt from "./valentine/pt";
import valentine_tr from "./valentine/tr";
import valentine_fr from "./valentine/fr";
import valentine_de from "./valentine/de";
import valentine_it from "./valentine/it";
import valentine_pl from "./valentine/pl";
import valentine_nl from "./valentine/nl";
import valentine_sv from "./valentine/sv";
import valentine_ja from "./valentine/ja";
import valentine_ko from "./valentine/ko";
import word_en from "./word/en";
import word_es from "./word/es";
import word_pt from "./word/pt";
import word_tr from "./word/tr";
import word_fr from "./word/fr";
import word_de from "./word/de";
import word_it from "./word/it";
import word_pl from "./word/pl";
import word_nl from "./word/nl";
import word_sv from "./word/sv";
import word_ja from "./word/ja";
import word_ko from "./word/ko";

/** Every hub page's words, by hub and language (generated by the hub tools' mkindex.py: run it after adding a language). */
const TEXT: Record<string, Partial<Record<Locale, HubText>>> = {
  arcade: { en: arcade_en, es: arcade_es, pt: arcade_pt, tr: arcade_tr, fr: arcade_fr, de: arcade_de, it: arcade_it, pl: arcade_pl, nl: arcade_nl, sv: arcade_sv, ja: arcade_ja, ko: arcade_ko },
  board: { en: board_en, es: board_es, pt: board_pt, tr: board_tr, fr: board_fr, de: board_de, it: board_it, pl: board_pl, nl: board_nl, sv: board_sv, ja: board_ja, ko: board_ko },
  cards: { en: cards_en, es: cards_es, pt: cards_pt, tr: cards_tr, fr: cards_fr, de: cards_de, it: cards_it, pl: cards_pl, nl: cards_nl, sv: cards_sv, ja: cards_ja, ko: cards_ko },
  christmas: { en: christmas_en, es: christmas_es, pt: christmas_pt, tr: christmas_tr, fr: christmas_fr, de: christmas_de, it: christmas_it, pl: christmas_pl, nl: christmas_nl, sv: christmas_sv, ja: christmas_ja, ko: christmas_ko },
  couples: { en: couples_en, es: couples_es, pt: couples_pt, tr: couples_tr, fr: couples_fr, de: couples_de, it: couples_it, pl: couples_pl, nl: couples_nl, sv: couples_sv, ja: couples_ja, ko: couples_ko },
  daily: { en: daily_en, es: daily_es, pt: daily_pt, tr: daily_tr, fr: daily_fr, de: daily_de, it: daily_it, pl: daily_pl, nl: daily_nl, sv: daily_sv, ja: daily_ja, ko: daily_ko },
  football: { en: football_en, es: football_es, pt: football_pt, tr: football_tr, fr: football_fr, de: football_de, it: football_it, pl: football_pl, nl: football_nl, sv: football_sv, ja: football_ja, ko: football_ko },
  friends: { en: friends_en, es: friends_es, pt: friends_pt, tr: friends_tr, fr: friends_fr, de: friends_de, it: friends_it, pl: friends_pl, nl: friends_nl, sv: friends_sv, ja: friends_ja, ko: friends_ko },
  idle: { en: idle_en, es: idle_es, pt: idle_pt, tr: idle_tr, fr: idle_fr, de: idle_de, it: idle_it, pl: idle_pl, nl: idle_nl, sv: idle_sv, ja: idle_ja, ko: idle_ko },
  io: { en: io_en, es: io_es, pt: io_pt, tr: io_tr, fr: io_fr, de: io_de, it: io_it, pl: io_pl, nl: io_nl, sv: io_sv, ja: io_ja, ko: io_ko },
  multi: { en: multi_en, es: multi_es, pt: multi_pt, tr: multi_tr, fr: multi_fr, de: multi_de, it: multi_it, pl: multi_pl, nl: multi_nl, sv: multi_sv, ja: multi_ja, ko: multi_ko },
  newyear: { en: newyear_en, es: newyear_es, pt: newyear_pt, fr: newyear_fr, de: newyear_de, it: newyear_it, pl: newyear_pl, nl: newyear_nl, sv: newyear_sv, ja: newyear_ja, ko: newyear_ko },
  parkour: { en: parkour_en, es: parkour_es, pt: parkour_pt, tr: parkour_tr, fr: parkour_fr, de: parkour_de, it: parkour_it, pl: parkour_pl, nl: parkour_nl, sv: parkour_sv, ja: parkour_ja, ko: parkour_ko },
  puzzle: { en: puzzle_en, es: puzzle_es, pt: puzzle_pt, tr: puzzle_tr, fr: puzzle_fr, de: puzzle_de, it: puzzle_it, pl: puzzle_pl, nl: puzzle_nl, sv: puzzle_sv, ja: puzzle_ja, ko: puzzle_ko },
  quiz: { en: quiz_en, es: quiz_es, pt: quiz_pt, tr: quiz_tr, fr: quiz_fr, de: quiz_de, it: quiz_it, pl: quiz_pl, nl: quiz_nl, sv: quiz_sv, ja: quiz_ja, ko: quiz_ko },
  solitaire: { en: solitaire_en, es: solitaire_es, pt: solitaire_pt, tr: solitaire_tr, fr: solitaire_fr, de: solitaire_de, it: solitaire_it, pl: solitaire_pl, nl: solitaire_nl, sv: solitaire_sv, ja: solitaire_ja, ko: solitaire_ko },
  sports: { en: sports_en, es: sports_es, pt: sports_pt, tr: sports_tr, fr: sports_fr, de: sports_de, it: sports_it, pl: sports_pl, nl: sports_nl, sv: sports_sv, ja: sports_ja, ko: sports_ko },
  two: { en: two_en, es: two_es, pt: two_pt, tr: two_tr, fr: two_fr, de: two_de, it: two_it, pl: two_pl, nl: two_nl, sv: two_sv, ja: two_ja, ko: two_ko },
  valentine: { en: valentine_en, es: valentine_es, pt: valentine_pt, tr: valentine_tr, fr: valentine_fr, de: valentine_de, it: valentine_it, pl: valentine_pl, nl: valentine_nl, sv: valentine_sv, ja: valentine_ja, ko: valentine_ko },
  word: { en: word_en, es: word_es, pt: word_pt, tr: word_tr, fr: word_fr, de: word_de, it: word_it, pl: word_pl, nl: word_nl, sv: word_sv, ja: word_ja, ko: word_ko },
};

/** A hub's words in this language (English while a translation is missing: the release check lists those). */
export function hubText(hub: string, locale: Locale): HubText {
  return TEXT[hub]?.[locale] ?? TEXT[hub]!.en!;
}
export const hubLocales = (hub: string): Locale[] => Object.keys(TEXT[hub] ?? {}) as Locale[];
/** Whether a hub is written in this language yet: pages whose translation isn't in yet keep their old layout there. */
export const hasHubText = (hub: string, locale: Locale): boolean => !!TEXT[hub]?.[locale];
