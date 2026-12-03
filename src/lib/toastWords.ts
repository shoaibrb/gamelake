import type { Locale } from "./i18n";

/** The small labels on the table pop-ups (approved "GameLake: Toasts" canvas, 3 Dec 2026). */
export type ToastWords = {
  taken: string;
  challenge: string;
  rematch: string;
  invite: string;
  left: string;
  back: string;
  /** "Your seat is held for {t}" */
  held: (t: string) => string;
  more: (n: number) => string;
};

export const toastWords: Record<Locale, ToastWords> = {
  en: { taken: "Challenge accepted", challenge: "Challenge", rematch: "Rematch", invite: "Table invite", left: "Left the table", back: "Back at the table", held: (t) => `Your seat is held for ${t}`, more: (n) => `+${n} more` },
  es: { taken: "Reto aceptado", challenge: "Reto", rematch: "Revancha", invite: "Invitación a mesa", left: "Dejó la mesa", back: "De vuelta en la mesa", held: (t) => `Tu asiento se guarda ${t}`, more: (n) => `+${n} más` },
  pt: { taken: "Desafio aceito", challenge: "Desafio", rematch: "Revanche", invite: "Convite para a mesa", left: "Saiu da mesa", back: "De volta à mesa", held: (t) => `Seu lugar fica guardado por ${t}`, more: (n) => `+${n} mais` },
  tr: { taken: "Meydan okuma kabul edildi", challenge: "Meydan okuma", rematch: "Rövanş", invite: "Masa daveti", left: "Masadan ayrıldı", back: "Masaya döndü", held: (t) => `Yerin ${t} boyunca tutuluyor`, more: (n) => `+${n} daha` },
  fr: { taken: "Défi accepté", challenge: "Défi", rematch: "Revanche", invite: "Invitation à une table", left: "A quitté la table", back: "De retour à la table", held: (t) => `Ta place est gardée ${t}`, more: (n) => `+${n} de plus` },
  de: { taken: "Herausforderung angenommen", challenge: "Herausforderung", rematch: "Revanche", invite: "Einladung an den Tisch", left: "Hat den Tisch verlassen", back: "Wieder am Tisch", held: (t) => `Dein Platz bleibt ${t} frei`, more: (n) => `+${n} weitere` },
  it: { taken: "Sfida accettata", challenge: "Sfida", rematch: "Rivincita", invite: "Invito al tavolo", left: "Ha lasciato il tavolo", back: "Di nuovo al tavolo", held: (t) => `Il tuo posto è tenuto per ${t}`, more: (n) => `+${n} altri` },
  pl: { taken: "Wyzwanie przyjęte", challenge: "Wyzwanie", rematch: "Rewanż", invite: "Zaproszenie do stołu", left: "Opuścił stół", back: "Wrócił do stołu", held: (t) => `Twoje miejsce czeka jeszcze ${t}`, more: (n) => `+${n} więcej` },
  nl: { taken: "Uitdaging aangenomen", challenge: "Uitdaging", rematch: "Revanche", invite: "Uitnodiging aan tafel", left: "Heeft de tafel verlaten", back: "Terug aan tafel", held: (t) => `Je plek blijft nog ${t} vrij`, more: (n) => `+${n} meer` },
  sv: { taken: "Utmaning antagen", challenge: "Utmaning", rematch: "Revansch", invite: "Bordsinbjudan", left: "Lämnade bordet", back: "Tillbaka vid bordet", held: (t) => `Din plats hålls i ${t}`, more: (n) => `+${n} till` },
  ja: { taken: "挑戦が受けられました", challenge: "挑戦", rematch: "再戦", invite: "テーブルへの招待", left: "テーブルを離れました", back: "テーブルに戻りました", held: (t) => `あなたの席はあと${t}確保されます`, more: (n) => `ほか${n}件` },
  ko: { taken: "도전 수락", challenge: "도전", rematch: "재대결", invite: "테이블 초대", left: "테이블을 떠났어요", back: "테이블로 돌아왔어요", held: (t) => `자리가 ${t} 동안 유지돼요`, more: (n) => `+${n}개 더` },
};
