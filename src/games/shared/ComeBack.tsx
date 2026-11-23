"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { dailyHubPath } from "@/lib/dailyRoute";
import { enablePush, pushState, type PushState } from "@/lib/push";
import { useEmbed } from "./EmbedContext";
import { useGameId } from "./SponsorContext";
import { DAILY_BITS } from "./dailies";
import s from "./comeBack.module.css";

// one late file for both: PlayDock rides in the same lazy chunk (the speed budget counts every new chunk name)
export { PlayDock } from "@/components/PlayDock";

type T = {
  game: (name: string) => string;
  any: string;
  inTime: (h: number, m: number) => string;
  remind: string;
  on: string;
  error: string;
};

const T: Record<Locale, T> = {
  en: { game: (n) => `A new daily ${n} tomorrow`, any: "New daily puzzles tomorrow", inTime: (h, m) => `Out in ${h} h ${m} min. Fresh every day.`, remind: "Remind me", on: "Reminder on: see you at 9 am.", error: "Couldn't turn it on. Try again." },
  es: { game: (n) => `Mañana, nuevo reto diario de ${n}`, any: "Mañana, nuevos retos diarios", inTime: (h, m) => `Sale en ${h} h ${m} min. Nuevo cada día.`, remind: "Avísame", on: "Aviso activado: hasta las 9.", error: "No se pudo activar. Inténtalo de nuevo." },
  pt: { game: (n) => `Amanhã tem ${n} diário novo`, any: "Amanhã tem desafios diários novos", inTime: (h, m) => `Sai em ${h} h ${m} min. Novo todo dia.`, remind: "Me avise", on: "Lembrete ativado: até as 9h.", error: "Não deu para ativar. Tente de novo." },
  tr: { game: (n) => `Yarın yeni günlük ${n}`, any: "Yarın yeni günlük bulmacalar", inTime: (h, m) => `${h} sa ${m} dk sonra. Her gün yenisi.`, remind: "Hatırlat", on: "Hatırlatma açık: saat 9'da görüşürüz.", error: "Açılamadı. Tekrar dene." },
  fr: { game: (n) => `Un nouveau ${n} du jour demain`, any: "De nouveaux défis du jour demain", inTime: (h, m) => `Dans ${h} h ${m} min. Nouveau chaque jour.`, remind: "Me le rappeler", on: "Rappel activé : à 9 h !", error: "Impossible d'activer. Réessayez." },
  de: { game: (n) => `Morgen gibt es ein neues Tages-${n}`, any: "Morgen gibt es neue Tagesrätsel", inTime: (h, m) => `In ${h} Std. ${m} Min. Jeden Tag neu.`, remind: "Erinnere mich", on: "Erinnerung an: bis 9 Uhr!", error: "Konnte nicht eingeschaltet werden. Versuch es noch mal." },
  pl: { game: (n) => `Jutro nowa codzienna gra: ${n}`, any: "Jutro nowe łamigłówki dnia", inTime: (h, m) => `Za ${h} godz. ${m} min. Codziennie nowa.`, remind: "Przypomnij mi", on: "Przypomnienie włączone: do 9:00!", error: "Nie udało się włączyć. Spróbuj jeszcze raz." },
  it: { game: (n) => `Domani un nuovo ${n} del giorno`, any: "Domani nuove sfide del giorno", inTime: (h, m) => `Tra ${h} h ${m} min. Nuovo ogni giorno.`, remind: "Ricordamelo", on: "Promemoria attivo: alle 9!", error: "Non è stato possibile attivarlo. Riprova." },
  nl: { game: (n) => `Morgen een nieuwe dagelijkse ${n}`, any: "Morgen nieuwe dagelijkse puzzels", inTime: (h, m) => `Over ${h} u ${m} min. Elke dag nieuw.`, remind: "Herinner me", on: "Herinnering aan: tot 9 uur!", error: "Aanzetten is niet gelukt. Probeer opnieuw." },
  sv: { game: (n) => `I morgon kommer ett nytt dagligt ${n}`, any: "I morgon kommer nya dagliga pussel", inTime: (h, m) => `Om ${h} h ${m} min. Nytt varje dag.`, remind: "Påminn mig", on: "Påminnelse på: vi ses klockan 9!", error: "Det gick inte att slå på. Försök igen." },
  ja: { game: (n) => `明日は新しい今日の${n}`, any: "明日は新しい今日のパズル", inTime: (h, m) => `あと${h}時間${m}分で公開。毎日新しくなります。`, remind: "通知する", on: "通知はオンです。朝9時にお知らせします。", error: "オンにできませんでした。もう一度お試しください。" },
  ko: { game: (n) => `내일 새 데일리 ${n}`, any: "내일 새 데일리 퍼즐", inTime: (h, m) => `${h}시간 ${m}분 뒤에 열려요. 매일 새로워요.`, remind: "알림 받기", on: "알림이 켜졌어요. 오전 9시에 만나요!", error: "켜지 못했어요. 다시 시도해 주세요." },
};

/** Minutes until the player's own midnight, when the dailies turn over (todayKey is the local date). */
function untilMidnight(): [number, number] {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const mins = Math.max(1, Math.ceil((next.getTime() - now.getTime()) / 60000));
  return [Math.floor(mins / 60), mins % 60];
}

/**
 * One line on every end card about tomorrow (Shoaib picked option A of the canvas "keeping phone players and bringing them
 * back", 23 Nov 2026: only 8% came back the next day and nothing said there was a reason to): this game's daily, or the
 * dailies in general, with the 9 am reminder. Drawn in the card's own ink, so it fits every skin. Not in embeds.
 */
export function ComeBack({ locale }: { locale: Locale }) {
  const t = T[locale];
  const embed = !!useEmbed();
  const id = useGameId();
  const [push, setPush] = useState<PushState | null>(null);
  const [left, setLeft] = useState<[number, number] | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  useEffect(() => {
    if (embed) return;
    setLeft(untilMidnight());
    const tick = setInterval(() => setLeft(untilMidnight()), 30000);
    pushState()
      .then(setPush)
      .catch(() => setPush("unsupported"));
    return () => clearInterval(tick);
  }, [embed]);

  if (embed || !left) return null;
  const own = !!id && (DAILY_BITS as readonly string[]).includes(id);
  const title = own ? t.game(gameName(id, locale)) : t.any;

  const remind = async () => {
    setBusy(true);
    setErr("");
    try {
      setPush(await enablePush(locale, dailyHubPath(locale)));
    } catch {
      setErr(t.error);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={s.box} data-come-back>
      <svg className={s.icon} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4" />
      </svg>
      <div className={s.text}>
        <strong>{title}</strong>
        <span>{push === "on" ? t.on : t.inTime(left[0], left[1])}</span>
        {err && <span className={s.err}>{err}</span>}
      </div>
      {push === "off" && (
        <button type="button" className={s.btn} onClick={remind} disabled={busy}>
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8" />
            <path d="M10 20a2 2 0 0 0 4 0" />
          </svg>
          {t.remind}
        </button>
      )}
    </div>
  );
}
