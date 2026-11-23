import type { Locale } from "./i18n";

/**
 * The "Prefer Dutch?" card on game pages (LangSuggest.tsx). `title`, `body` and `go` are shown in the VISITOR's language (the one
 * offered), `stay` in the language of the page they're on, since that's the choice it keeps.
 */
export const LANG_SUGGEST: Record<Locale, { title: string; body: string; go: string; stay: string }> = {
  en: { title: "Prefer English?", body: "This game has an English page too.", go: "English", stay: "Stay in English" },
  es: { title: "¿Prefieres español?", body: "Este juego también está en español.", go: "Español", stay: "Seguir en español" },
  pt: { title: "Prefere em português?", body: "Este jogo também está em português.", go: "Português", stay: "Continuar em português" },
  tr: { title: "Türkçe mi tercih edersin?", body: "Bu oyunun Türkçe sayfası da var.", go: "Türkçe", stay: "Türkçe devam et" },
  fr: { title: "Plutôt en français ?", body: "Ce jeu existe aussi en français.", go: "Français", stay: "Rester en français" },
  de: { title: "Lieber auf Deutsch?", body: "Dieses Spiel gibt es auch auf Deutsch.", go: "Deutsch", stay: "Auf Deutsch bleiben" },
  it: { title: "Preferisci l'italiano?", body: "Questo gioco c'è anche in italiano.", go: "Italiano", stay: "Resta in italiano" },
  pl: { title: "Wolisz po polsku?", body: "Ta gra jest też po polsku.", go: "Polski", stay: "Zostań przy polskim" },
  nl: { title: "Liever in het Nederlands?", body: "Dit spel is er ook in het Nederlands.", go: "Nederlands", stay: "Blijf in het Nederlands" },
  sv: { title: "Hellre på svenska?", body: "Det här spelet finns också på svenska.", go: "Svenska", stay: "Stanna på svenska" },
  ja: { title: "日本語で遊びますか？", body: "このゲームには日本語のページもあります。", go: "日本語", stay: "日本語のまま" },
  ko: { title: "한국어로 볼까요?", body: "이 게임은 한국어 페이지도 있어요.", go: "한국어", stay: "한국어로 계속" },
};
