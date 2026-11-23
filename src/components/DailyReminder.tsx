"use client";

import { useEffect, useState } from "react";
import { disablePush, enablePush, pushState, syncPush, type PushState } from "@/lib/push";
import type { Locale } from "@/lib/i18n";
import { dailyHubPath } from "@/lib/dailyRoute";
import s from "./account.module.css";

const T: Record<Locale, { title: string; body: string; on: string; off: string; enabled: string; ios: string; denied: string; error: string }> = {
  en: { title: "Daily reminder", body: "Get a nudge at 9 am when new daily puzzles are ready.", on: "Remind me", off: "Turn off", enabled: "On. See you at 9 am!", ios: "On iPhone, add GameLake to your Home Screen first (Share → Add to Home Screen), then open it from there.", denied: "Notifications are blocked for this site. You can allow them in your browser settings.", error: "Couldn't turn it on. Try again." },
  es: { title: "Recordatorio diario", body: "Recibe un aviso a las 9 cuando haya nuevos retos diarios.", on: "Avísame", off: "Desactivar", enabled: "Activado. ¡Hasta las 9!", ios: "En iPhone, primero añade GameLake a tu pantalla de inicio (Compartir → Añadir a pantalla de inicio) y ábrelo desde ahí.", denied: "Las notificaciones están bloqueadas para este sitio. Puedes permitirlas en los ajustes del navegador.", error: "No se pudo activar. Inténtalo de nuevo." },
  pt: { title: "Lembrete diário", body: "Receba um aviso às 9h quando houver novos desafios do dia.", on: "Me avise", off: "Desativar", enabled: "Ativado. Até as 9h!", ios: "No iPhone, adicione o GameLake à Tela de Início primeiro (Compartilhar → Adicionar à Tela de Início) e abra por lá.", denied: "As notificações estão bloqueadas para este site. Você pode liberá-las nas configurações do navegador.", error: "Não deu para ativar. Tente de novo." },
  tr: { title: "Günlük hatırlatma", body: "Yeni günlük bulmacalar hazır olunca saat 9'da haber al.", on: "Hatırlat", off: "Kapat", enabled: "Açık. Saat 9'da görüşürüz!", ios: "iPhone'da önce GameLake'i Ana Ekran'a ekle (Paylaş → Ana Ekrana Ekle), sonra oradan aç.", denied: "Bu site için bildirimler engelli. Tarayıcı ayarlarından izin verebilirsin.", error: "Açılamadı. Tekrar dene." },
  fr: { title: "Rappel quotidien", body: "Recevez un petit rappel à 9 h quand les défis du jour sont prêts.", on: "Me le rappeler", off: "Désactiver", enabled: "Activé. À 9 h !", ios: "Sur iPhone, ajoutez d'abord GameLake à l'écran d'accueil (Partager → Sur l'écran d'accueil), puis ouvrez-le depuis là.", denied: "Les notifications sont bloquées pour ce site. Vous pouvez les autoriser dans les réglages du navigateur.", error: "Impossible d'activer. Réessayez." },
  de: { title: "Tägliche Erinnerung", body: "Bekomm um 9 Uhr Bescheid, wenn neue Tagesrätsel da sind.", on: "Erinnere mich", off: "Ausschalten", enabled: "An. Bis 9 Uhr!", ios: "Auf dem iPhone füge GameLake zuerst zum Home-Bildschirm hinzu (Teilen → Zum Home-Bildschirm) und öffne es von dort.", denied: "Mitteilungen sind für diese Seite blockiert. Du kannst sie in den Browser-Einstellungen erlauben.", error: "Konnte nicht eingeschaltet werden. Versuch es noch mal." },
  it: { title: "Promemoria giornaliero", body: "Ricevi un avviso alle 9 quando sono pronti i nuovi enigmi del giorno.", on: "Ricordamelo", off: "Disattiva", enabled: "Attivo. Ci vediamo alle 9!", ios: "Su iPhone aggiungi prima GameLake alla schermata Home (Condividi → Aggiungi alla schermata Home), poi aprilo da lì.", denied: "Le notifiche sono bloccate per questo sito. Puoi consentirle dalle impostazioni del browser.", error: "Non è stato possibile attivarlo. Riprova." },
  pl: { title: "Codzienne przypomnienie", body: "Dostaniesz powiadomienie o 9:00, gdy pojawią się nowe łamigłówki dnia.", on: "Przypominaj mi", off: "Wyłącz", enabled: "Włączone. Do zobaczenia o 9:00!", ios: "Na iPhonie najpierw dodaj GameLake do ekranu początkowego (Udostępnij → Dodaj do ekranu początkowego), a potem otwórz aplikację stamtąd.", denied: "Powiadomienia są zablokowane dla tej strony. Możesz je włączyć w ustawieniach przeglądarki.", error: "Nie udało się włączyć. Spróbuj jeszcze raz." },
  nl: { title: "Dagelijkse herinnering", body: "Krijg om 9 uur een seintje als de nieuwe dagelijkse puzzels klaarstaan.", on: "Herinner me", off: "Uitzetten", enabled: "Aan. Tot 9 uur!", ios: "Voeg GameLake op iPhone eerst toe aan je beginscherm (Deel → Zet op beginscherm) en open het daarna vanaf daar.", denied: "Meldingen zijn geblokkeerd voor deze site. Je kunt ze toestaan in de instellingen van je browser.", error: "Aanzetten is niet gelukt. Probeer opnieuw." },
  sv: { title: "Daglig påminnelse", body: "Få en puff klockan 9 när dagens nya pussel är klara.", on: "Påminn mig", off: "Stäng av", enabled: "På. Vi ses klockan 9!", ios: "På iPhone lägger du först till GameLake på hemskärmen (Dela → Lägg till på hemskärmen) och öppnar sedan appen därifrån.", denied: "Aviseringar är blockerade för den här sidan. Du kan tillåta dem i webbläsarens inställningar.", error: "Det gick inte att slå på. Försök igen." },
  ja: { title: "デイリー通知", body: "新しい今日のパズルが届く朝9時にお知らせします。", on: "通知する", off: "オフにする", enabled: "オンにしました。朝9時にお会いしましょう！", ios: "iPhoneでは、まずGameLakeをホーム画面に追加してください（共有→ホーム画面に追加）。そのあと、ホーム画面から開いてください。", denied: "このサイトの通知がブロックされています。ブラウザの設定で許可できます。", error: "オンにできませんでした。もう一度お試しください。" },
  ko: { title: "매일 알림", body: "새 데일리 퍼즐이 준비되는 오전 9시에 알려 드려요.", on: "알림 받기", off: "끄기", enabled: "켜졌어요. 오전 9시에 만나요!", ios: "iPhone에서는 먼저 GameLake를 홈 화면에 추가한 뒤(공유 → 홈 화면에 추가) 거기서 열어 주세요.", denied: "이 사이트의 알림이 차단되어 있어요. 브라우저 설정에서 허용할 수 있어요.", error: "켜지 못했어요. 다시 시도해 주세요." },
};

/** Opt-in for the 9 am daily-puzzle reminder. `compact` fits inside the home page's Daily card. */
export function DailyReminder({ locale, compact }: { locale: Locale; compact?: boolean }) {
  const t = T[locale];
  const [state, setState] = useState<PushState | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    pushState()
      .then((st) => {
        setState(st);
        if (st === "on") void syncPush(locale);
      })
      .catch(() => setState("unsupported"));
  }, [locale]);

  if (state === null || state === "unsupported") return null;
  // the home page only offers the button; explanations live on My games
  if (compact && state !== "off" && state !== "on") return null;

  const toggle = async () => {
    setBusy(true);
    setErr("");
    try {
      setState(state === "on" ? await disablePush() : await enablePush(locale, dailyHubPath(locale)));
    } catch {
      setErr(t.error);
    } finally {
      setBusy(false);
    }
  };

  const note = state === "ios-install" ? t.ios : state === "denied" ? t.denied : state === "on" ? t.enabled : compact ? "" : t.body;

  return (
    <div className={compact ? s.remindCompact : s.remind}>
      {!compact && <h3 className={s.h3}>🔔 {t.title}</h3>}
      {(state === "off" || state === "on") && (
        <button type="button" className={state === "on" ? s.btnGhost : s.btn} onClick={toggle} disabled={busy}>
          {state === "on" ? t.off : `🔔 ${t.on}`}
        </button>
      )}
      {note && <p className={s.muted}>{note}</p>}
      {err && <p className={s.err}>{err}</p>}
    </div>
  );
}
