import type { Locale } from "./i18n";

/** Words for sponsored rewards (Rewards sheet and the unlock moment), 10 locales. */
export const SP_TEXT: Record<Locale, { tag: string; by: (s: string) => string; rounds: (n: number, game: string) => string; days: (n: number) => string }> = {
  en: { tag: "Sponsored", by: (s) => `From ${s}`, rounds: (n, g) => `Play ${n} rounds of ${g}`, days: (n) => `Play dailies on ${n} event days` },
  es: { tag: "Patrocinado", by: (s) => `De ${s}`, rounds: (n, g) => `Juega ${n} partidas de ${g}`, days: (n) => `Juega retos diarios ${n} días del evento` },
  pt: { tag: "Patrocinado", by: (s) => `De ${s}`, rounds: (n, g) => `Jogue ${n} partidas de ${g}`, days: (n) => `Jogue os desafios diários em ${n} dias do evento` },
  tr: { tag: "Sponsorlu", by: (s) => `${s} hediyesi`, rounds: (n, g) => `${g} oyununu ${n} kez oyna`, days: (n) => `Etkinliğin ${n} gününde günlük bulmaca oyna` },
  fr: { tag: "Sponsorisé", by: (s) => `Offert par ${s}`, rounds: (n, g) => `Jouez ${n} parties de ${g}`, days: (n) => `Jouez aux défis du jour ${n} jours de l'événement` },
  de: { tag: "Gesponsert", by: (s) => `Von ${s}`, rounds: (n, g) => `Spiele ${n} Runden ${g}`, days: (n) => `Spiele Tagesrätsel an ${n} Eventtagen` },
  pl: { tag: "Sponsorowane", by: (s) => `Od ${s}`, rounds: (n, g) => `Zagraj ${n} razy w ${g}`, days: (n) => `Graj w codzienne łamigłówki przez ${n} dni wydarzenia` },
  it: { tag: "Sponsorizzato", by: (s) => `Da ${s}`, rounds: (n, g) => `Gioca ${n} partite a ${g}`, days: (n) => `Gioca ai rompicapi del giorno per ${n} giorni dell'evento` },
  nl: { tag: "Gesponsord", by: (s) => `Van ${s}`, rounds: (n, g) => `Speel ${n} rondes ${g}`, days: (n) => `Speel dagpuzzels op ${n} dagen van het event` },
  sv: { tag: "Sponsrad", by: (s) => `Från ${s}`, rounds: (n, g) => `Spela ${n} omgångar ${g}`, days: (n) => `Spela dagens pussel ${n} dagar under eventet` },
  ja: { tag: "スポンサー", by: (s) => `提供：${s}`, rounds: (n, g) => `${g}を${n}ラウンド遊ぶ`, days: (n) => `イベント期間中の${n}日間デイリーを遊ぶ` },
  ko: { tag: "후원", by: (s) => `${s} 제공`, rounds: (n, g) => `${g} ${n}판 하기`, days: (n) => `이벤트 기간 중 ${n}일 데일리 하기` },
};
