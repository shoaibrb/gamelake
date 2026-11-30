import type { Locale } from "@/lib/i18n";

/** Words for the effects of the 30 Nov 2026 "more happening" pass (approved mockup). */
export type FxWords = {
  /** a golden firefly drifts along the water */
  firefly: string;
  /** "+{n} s of light" */
  secs: string;
};

export const FX: Record<Locale, FxWords> = {
  en: { firefly: "Golden firefly! Tap it", secs: "+{n} s of light" },
  es: { firefly: "¡Luciérnaga dorada! Tócala", secs: "+{n} s de luz" },
  pt: { firefly: "Vaga-lume dourado! Toque nele", secs: "+{n} s de luz" },
  tr: { firefly: "Altın ateş böceği! Dokun", secs: "+{n} sn ışık" },
  fr: { firefly: "Luciole dorée ! Touche-la", secs: "+{n} s de lumière" },
  de: { firefly: "Goldenes Glühwürmchen! Tipp es an", secs: "+{n} s Licht" },
  pl: { firefly: "Złoty świetlik! Dotknij go", secs: "+{n} s światła" },
  it: { firefly: "Lucciola dorata! Toccala", secs: "+{n} s di luce" },
  nl: { firefly: "Gouden vuurvlieg! Tik erop", secs: "+{n} s licht" },
  sv: { firefly: "Gyllene eldfluga! Tryck på den", secs: "+{n} s ljus" },
  ja: { firefly: "金色のホタル！タップしてください", secs: "光+{n}秒ぶん" },
  ko: { firefly: "황금 반딧불이! 눌러 보세요", secs: "빛 +{n}초" },
};
