import type { Locale } from "./i18n";

/** The seven leagues' names (server notes and the Leaderboard share them; no other imports, so both can load it). */
export const LEAGUE_NAMES: Record<Locale, string[]> = {
  en: ["Bronze", "Silver", "Gold", "Platinum", "Diamond", "Emerald", "Legend"],
  es: ["Bronce", "Plata", "Oro", "Platino", "Diamante", "Esmeralda", "Leyenda"],
  pt: ["Bronze", "Prata", "Ouro", "Platina", "Diamante", "Esmeralda", "Lenda"],
  tr: ["Bronz", "Gümüş", "Altın", "Platin", "Elmas", "Zümrüt", "Efsane"],
  fr: ["Bronze", "Argent", "Or", "Platine", "Diamant", "Émeraude", "Légende"],
  de: ["Bronze", "Silber", "Gold", "Platin", "Diamant", "Smaragd", "Legende"],
  pl: ["Brąz", "Srebro", "Złoto", "Platyna", "Diament", "Szmaragd", "Legenda"],
  it: ["Bronzo", "Argento", "Oro", "Platino", "Diamante", "Smeraldo", "Leggenda"],
  nl: ["Brons", "Zilver", "Goud", "Platina", "Diamant", "Smaragd", "Legende"],
  sv: ["Brons", "Silver", "Guld", "Platina", "Diamant", "Smaragd", "Legend"],
  ja: ["ブロンズ", "シルバー", "ゴールド", "プラチナ", "ダイヤモンド", "エメラルド", "レジェンド"],
  ko: ["브론즈", "실버", "골드", "플래티넘", "다이아몬드", "에메랄드", "레전드"],
};

/** "1st", "2.", "1位"… for places 1–3 (the only places a note names). */
export const PLACE: Record<Locale, string[]> = {
  en: ["1st", "2nd", "3rd"],
  es: ["1.º", "2.º", "3.º"],
  pt: ["1.º", "2.º", "3.º"],
  tr: ["1.", "2.", "3."],
  fr: ["1er", "2e", "3e"],
  de: ["1.", "2.", "3."],
  pl: ["1.", "2.", "3."],
  it: ["1°", "2°", "3°"],
  nl: ["1e", "2e", "3e"],
  sv: ["1:a", "2:a", "3:e"],
  ja: ["1位", "2位", "3位"],
  ko: ["1위", "2위", "3위"],
};
