import type { Locale } from "@/lib/i18n";

/** Words for the effects of the 30 Nov 2026 "more happening" pass (approved mockup). */
export type FxWords = {
  /** a shooting star crosses the sky */
  shoot: string;
  /** "+{n} s of stardust" */
  secs: string;
  /** the last 3 s before an alignment */
  tapNow: string;
};

export const FX: Record<Locale, FxWords> = {
  en: { shoot: "Shooting star! Tap it", secs: "+{n} s of stardust", tapNow: "Tap the star now!" },
  es: { shoot: "¡Estrella fugaz! Tócala", secs: "+{n} s de polvo estelar", tapNow: "¡Toca la estrella ya!" },
  pt: { shoot: "Estrela cadente! Toque nela", secs: "+{n} s de poeira estelar", tapNow: "Toque na estrela agora!" },
  tr: { shoot: "Kayan yıldız! Dokun", secs: "+{n} sn yıldız tozu", tapNow: "Şimdi yıldıza dokun!" },
  fr: { shoot: "Étoile filante ! Touchez-la", secs: "+{n} s de poussière d'étoile", tapNow: "Touchez l'étoile maintenant !" },
  de: { shoot: "Sternschnuppe! Tipp sie an", secs: "+{n} s Sternenstaub", tapNow: "Tipp jetzt den Stern an!" },
  pl: { shoot: "Spadająca gwiazda! Stuknij ją", secs: "+{n} s gwiezdnego pyłu", tapNow: "Stuknij gwiazdę teraz!" },
  it: { shoot: "Stella cadente! Toccala", secs: "+{n} s di polvere di stelle", tapNow: "Tocca la stella ora!" },
  nl: { shoot: "Vallende ster! Tik erop", secs: "+{n} s sterrenstof", tapNow: "Tik nu op de ster!" },
  sv: { shoot: "Stjärnfall! Tryck på det", secs: "+{n} s stjärnstoft", tapNow: "Tryck på stjärnan nu!" },
  ja: { shoot: "流れ星！タップしよう", secs: "星くず+{n}秒ぶん", tapNow: "今すぐ星をタップ！" },
  ko: { shoot: "별똥별! 탭하세요", secs: "별가루 +{n}초", tapNow: "지금 별을 탭하세요!" },
};
