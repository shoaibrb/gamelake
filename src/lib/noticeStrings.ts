import type { Locale } from "./i18n";
import type { NoticeKind } from "./noticeTypes";

/** Words around site notifications (the bell on Me, the floating card). The notifications' own words come from the admin. */
export type NoticeWords = {
  title: string;
  closeAll: string;
  close: string;
  empty: string;
  today: string;
  /** "{n} new" */
  fresh: string;
  kind: Record<NoticeKind, string>;
};

export const NOTICE_WORDS: Record<Locale, NoticeWords> = {
  en: { title: "Notifications", closeAll: "Close all", close: "Close", empty: "Nothing new right now.", today: "Today", fresh: "{n} new", kind: { news: "News", game: "New game", event: "Event", fix: "Maintenance" } },
  es: { title: "Notificaciones", closeAll: "Cerrar todas", close: "Cerrar", empty: "No hay nada nuevo ahora.", today: "Hoy", fresh: "{n} nuevas", kind: { news: "Noticias", game: "Juego nuevo", event: "Evento", fix: "Mantenimiento" } },
  pt: { title: "Notificações", closeAll: "Fechar todas", close: "Fechar", empty: "Nada de novo por agora.", today: "Hoje", fresh: "{n} novas", kind: { news: "Novidades", game: "Jogo novo", event: "Evento", fix: "Manutenção" } },
  tr: { title: "Bildirimler", closeAll: "Hepsini kapat", close: "Kapat", empty: "Şu an yeni bir şey yok.", today: "Bugün", fresh: "{n} yeni", kind: { news: "Haber", game: "Yeni oyun", event: "Etkinlik", fix: "Bakım" } },
  fr: { title: "Notifications", closeAll: "Tout fermer", close: "Fermer", empty: "Rien de nouveau pour l'instant.", today: "Aujourd'hui", fresh: "{n} nouvelles", kind: { news: "Actu", game: "Nouveau jeu", event: "Événement", fix: "Maintenance" } },
  de: { title: "Benachrichtigungen", closeAll: "Alle schließen", close: "Schließen", empty: "Gerade gibt es nichts Neues.", today: "Heute", fresh: "{n} neu", kind: { news: "Neuigkeit", game: "Neues Spiel", event: "Event", fix: "Wartung" } },
  it: { title: "Notifiche", closeAll: "Chiudi tutte", close: "Chiudi", empty: "Per ora niente di nuovo.", today: "Oggi", fresh: "{n} nuove", kind: { news: "Novità", game: "Nuovo gioco", event: "Evento", fix: "Manutenzione" } },
  pl: { title: "Powiadomienia", closeAll: "Zamknij wszystkie", close: "Zamknij", empty: "Na razie nic nowego.", today: "Dziś", fresh: "Nowe: {n}", kind: { news: "Nowości", game: "Nowa gra", event: "Wydarzenie", fix: "Przerwa techniczna" } },
  nl: { title: "Meldingen", closeAll: "Alles sluiten", close: "Sluiten", empty: "Op dit moment niets nieuws.", today: "Vandaag", fresh: "{n} nieuw", kind: { news: "Nieuws", game: "Nieuw spel", event: "Evenement", fix: "Onderhoud" } },
  sv: { title: "Aviseringar", closeAll: "Stäng alla", close: "Stäng", empty: "Inget nytt just nu.", today: "I dag", fresh: "{n} nya", kind: { news: "Nyheter", game: "Nytt spel", event: "Event", fix: "Underhåll" } },
  ja: { title: "お知らせ", closeAll: "すべて閉じる", close: "閉じる", empty: "新しいお知らせはありません。", today: "今日", fresh: "新着 {n} 件", kind: { news: "ニュース", game: "新しいゲーム", event: "イベント", fix: "メンテナンス" } },
  ko: { title: "알림", closeAll: "모두 닫기", close: "닫기", empty: "지금은 새 알림이 없어요.", today: "오늘", fresh: "새 알림 {n}개", kind: { news: "소식", game: "새 게임", event: "이벤트", fix: "점검" } },
};
