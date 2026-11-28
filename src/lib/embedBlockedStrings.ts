import type { Locale } from "./i18n";

// Its own small file (28 Nov 2026): CopyGuard runs on every game page, and developerStrings.ts is the whole
// For Developers page in 12 languages (~50 KB on every game page when imported from there).
/**
 * Shown instead of the game when the embedding site has been blocked (it broke the
 * embedding rules). Used by functions/embed/_middleware.ts, the embed page and CopyGuard (copies of our files).
 */
export type EmbedBlockedStrings = { title: string; body: string; cta: string };
export const embedBlockedStrings: Record<Locale, EmbedBlockedStrings> = {
  en: { title: "This game can't be shown on this site", body: "Play it for free on GameLake instead.", cta: "Play on GameLake" },
  es: { title: "Este juego no se puede mostrar en esta web", body: "Juega gratis en GameLake.", cta: "Jugar en GameLake" },
  pt: { title: "Este jogo não pode ser exibido neste site", body: "Jogue de graça no GameLake.", cta: "Jogar no GameLake" },
  tr: { title: "Bu oyun bu sitede gösterilemez", body: "GameLake'te ücretsiz oynayabilirsin.", cta: "GameLake'te oyna" },
  fr: { title: "Ce jeu ne peut pas être affiché sur ce site", body: "Jouez-y gratuitement sur GameLake.", cta: "Jouer sur GameLake" },
  de: { title: "Dieses Spiel kann auf dieser Website nicht angezeigt werden", body: "Spiel es kostenlos auf GameLake.", cta: "Auf GameLake spielen" },
  it: { title: "Questo gioco non può essere mostrato su questo sito", body: "Gioca gratis su GameLake.", cta: "Gioca su GameLake" },
  pl: { title: "Tej gry nie można wyświetlić na tej stronie", body: "Zagraj w nią za darmo na GameLake.", cta: "Graj na GameLake" },
  nl: { title: "Dit spel kan niet op deze site worden getoond", body: "Speel het in plaats daarvan gratis op GameLake.", cta: "Speel op GameLake" },
  sv: { title: "Det här spelet kan inte visas på den här sidan", body: "Spela det gratis på GameLake i stället.", cta: "Spela på GameLake" },
  ja: { title: "このサイトではゲームを表示できません", body: "代わりにGameLakeで無料で遊べます。", cta: "GameLakeで遊ぶ" },
  ko: { title: "이 사이트에서는 이 게임을 보여 줄 수 없어요", body: "대신 GameLake에서 무료로 즐기세요.", cta: "GameLake에서 하기" },
};
