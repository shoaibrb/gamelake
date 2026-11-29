"use client";

import { useEffect, useMemo, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { enablePush, pushState, type PushState } from "@/lib/push";
import { dailyNumber, todayKey } from "../shared/dailies";
import { useEmbed } from "../shared/EmbedContext";
import { promptOf } from "./engine";
import type { Item } from "./types";
import d from "./daily.module.css";

/**
 * Question of the day on a deck's start card (29 Nov 2026, from the admin numbers: couples are the biggest audience and
 * about 6% came back the next day, with nothing new waiting for them). One question from this deck a day, the same for
 * everyone, walked in a shuffled order per lap so it doesn't repeat until the deck has gone round; a new one at the
 * player's own midnight, with the 9 am reminder.
 */
type T = { kicker: string; next: (h: number, m: number) => string; remind: string; on: string; error: string };
const T: Record<Locale, T> = {
  en: { kicker: "Question of the day", next: (h, m) => `A new one in ${h} h ${m} min`, remind: "Remind me", on: "Reminder on: see you at 9 am.", error: "Couldn't turn it on. Try again." },
  es: { kicker: "Pregunta del día", next: (h, m) => `Otra nueva en ${h} h ${m} min`, remind: "Avísame", on: "Aviso activado: hasta las 9.", error: "No se pudo activar. Inténtalo de nuevo." },
  pt: { kicker: "Pergunta do dia", next: (h, m) => `Outra nova em ${h} h ${m} min`, remind: "Me avise", on: "Lembrete ativado: até as 9h.", error: "Não deu para ativar. Tente de novo." },
  tr: { kicker: "Günün sorusu", next: (h, m) => `Yenisi ${h} sa ${m} dk sonra`, remind: "Hatırlat", on: "Hatırlatma açık: saat 9'da görüşürüz.", error: "Açılamadı. Tekrar dene." },
  fr: { kicker: "Question du jour", next: (h, m) => `Une nouvelle dans ${h} h ${m} min`, remind: "Me le rappeler", on: "Rappel activé : à 9 h !", error: "Impossible d'activer. Réessayez." },
  de: { kicker: "Frage des Tages", next: (h, m) => `Eine neue in ${h} Std. ${m} Min.`, remind: "Erinnere mich", on: "Erinnerung an: bis 9 Uhr!", error: "Konnte nicht eingeschaltet werden. Versuch es noch mal." },
  pl: { kicker: "Pytanie dnia", next: (h, m) => `Nowe za ${h} godz. ${m} min`, remind: "Przypomnij mi", on: "Przypomnienie włączone: do 9:00!", error: "Nie udało się włączyć. Spróbuj jeszcze raz." },
  it: { kicker: "Domanda del giorno", next: (h, m) => `Una nuova tra ${h} h ${m} min`, remind: "Ricordamelo", on: "Promemoria attivo: alle 9!", error: "Non è stato possibile attivarlo. Riprova." },
  nl: { kicker: "Vraag van de dag", next: (h, m) => `Een nieuwe over ${h} u ${m} min`, remind: "Herinner me", on: "Herinnering aan: tot 9 uur!", error: "Aanzetten is niet gelukt. Probeer opnieuw." },
  sv: { kicker: "Dagens fråga", next: (h, m) => `En ny om ${h} h ${m} min`, remind: "Påminn mig", on: "Påminnelse på: vi ses klockan 9!", error: "Det gick inte att slå på. Försök igen." },
  ja: { kicker: "今日の質問", next: (h, m) => `次の質問まであと${h}時間${m}分`, remind: "通知する", on: "通知はオンです。朝9時にお知らせします。", error: "オンにできませんでした。もう一度お試しください。" },
  ko: { kicker: "오늘의 질문", next: (h, m) => `${h}시간 ${m}분 뒤에 새 질문`, remind: "알림 받기", on: "알림이 켜졌어요. 오전 9시에 만나요!", error: "켜지 못했어요. 다시 시도해 주세요." },
};

/** Today's card of a deck: a shuffled walk through every card, a new shuffle each lap (the same for everyone on a day). */
export function dailyCard(deck: string, count: number, day = todayKey()): number {
  if (count < 1) return 0;
  const n = Math.max(0, dailyNumber(day) - 1);
  const lap = Math.floor(n / count);
  let h = 2166136261;
  for (const ch of `${deck}-lap-${lap}`) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  let a = h >>> 0;
  const rnd = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const all = Array.from({ length: count }, (_, i) => i);
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [all[i], all[j]] = [all[j], all[i]];
  }
  return all[n % count];
}

function untilMidnight(): [number, number] {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const mins = Math.max(1, Math.ceil((next.getTime() - now.getTime()) / 60000));
  return [Math.floor(mins / 60), mins % 60];
}

export function DailyQuestion({ locale, deck, items }: { locale: Locale; deck: string; items: Item[] }) {
  const t = T[locale];
  const embed = !!useEmbed();
  // the day is the player's own: nothing is drawn on the server, so the built page never shows yesterday's question
  const [day, setDay] = useState<string | null>(null);
  const [left, setLeft] = useState<[number, number]>([0, 0]);
  const [push, setPush] = useState<PushState | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  useEffect(() => {
    if (embed) return;
    const tick = () => {
      setDay(todayKey());
      setLeft(untilMidnight());
    };
    tick();
    const id = setInterval(tick, 30000);
    pushState()
      .then(setPush)
      .catch(() => setPush("unsupported"));
    return () => clearInterval(id);
  }, [embed]);
  const text = useMemo(() => (day && items.length ? promptOf(items[dailyCard(deck, items.length, day)], locale) : ""), [day, items, deck, locale]);
  if (embed || !day || !text) return null;

  const remind = async () => {
    setBusy(true);
    setErr("");
    try {
      setPush(await enablePush(locale, window.location.pathname, { deck: gameName(deck, locale) }));
    } catch {
      setErr(t.error);
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className={d.box} aria-label={t.kicker}>
      <span className={d.kicker}>{t.kicker}</span>
      <p className={d.q}>{text}</p>
      <div className={d.foot}>
        <span>{push === "on" ? t.on : t.next(left[0], left[1])}</span>
        {push === "off" && (
          <button type="button" className={d.btn} onClick={remind} disabled={busy}>
            <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8" />
              <path d="M10 20a2 2 0 0 0 4 0" />
            </svg>
            {t.remind}
          </button>
        )}
      </div>
      {err && <span className={d.err}>{err}</span>}
    </section>
  );
}
