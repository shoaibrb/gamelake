"use client";

import { lazy, Suspense, useEffect, useState } from "react";
import { ACCOUNT_EVENT, getAccount } from "@/lib/account";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { dailyHubPath } from "@/lib/dailyRoute";
import { enablePush, pushState, type PushState } from "@/lib/push";
import { useEmbed } from "./EmbedContext";
import { useGameId } from "./SponsorContext";
import { DAILY_BITS } from "./dailies";
import { COUPLE_IDS } from "../couples/ids";
import s from "./comeBack.module.css";

// the sign-up sheet loads only when a guest taps "Save my progress"
const SignUpSheet = lazy(() => import("@/components/SignUpSheet").then((m) => ({ default: m.SignUpSheet })));
const LATER = "gl-signup-later";

// one late file for both: PlayDock rides in the same lazy chunk (the speed budget counts every new chunk name)
export { PlayDock } from "@/components/PlayDock";

type T = {
  game: (name: string) => string;
  /** the couples decks: a question of the day (couples/DailyQuestion.tsx) */
  question: string;
  any: string;
  inTime: (h: number, m: number) => string;
  remind: string;
  on: string;
  error: string;
  saveWin: string;
  saveBest: string;
  saveSub: string;
  save: string;
  saved: string;
};

const T: Record<Locale, T> = {
  en: { question: "A new question of the day tomorrow", game: (n) => `A new daily ${n} tomorrow`, any: "New daily puzzles tomorrow", inTime: (h, m) => `Out in ${h} h ${m} min. Fresh every day.`, remind: "Remind me", on: "Reminder on: see you at 9 am.", error: "Couldn't turn it on. Try again.", saveWin: "Nice one! Keep it safe", saveBest: "New best! Keep it safe", saveSub: "Pick a username (no email) so your wins and level are never lost and you show on the leaderboards.", save: "Save my progress", saved: "Saved. You are on the leaderboards now." },
  es: { question: "Mañana, nueva pregunta del día", game: (n) => `Mañana, nuevo reto diario de ${n}`, any: "Mañana, nuevos retos diarios", inTime: (h, m) => `Sale en ${h} h ${m} min. Nuevo cada día.`, remind: "Avísame", on: "Aviso activado: hasta las 9.", error: "No se pudo activar. Inténtalo de nuevo.", saveWin: "¡Bien hecho! Guárdalo", saveBest: "¡Nuevo récord! Guárdalo", saveSub: "Elige un nombre de usuario (sin correo) para no perder nunca tus victorias ni tu nivel y salir en las clasificaciones.", save: "Guardar mi progreso", saved: "Guardado. Ya sales en las clasificaciones." },
  pt: { question: "Amanhã tem nova pergunta do dia", game: (n) => `Amanhã tem ${n} diário novo`, any: "Amanhã tem desafios diários novos", inTime: (h, m) => `Sai em ${h} h ${m} min. Novo todo dia.`, remind: "Me avise", on: "Lembrete ativado: até as 9h.", error: "Não deu para ativar. Tente de novo.", saveWin: "Mandou bem! Guarde isso", saveBest: "Novo recorde! Guarde isso", saveSub: "Escolha um nome de usuário (sem e-mail) para nunca perder suas vitórias e seu nível e aparecer nos rankings.", save: "Salvar meu progresso", saved: "Salvo. Agora você aparece nos rankings." },
  tr: { question: "Yarın yeni günün sorusu", game: (n) => `Yarın yeni günlük ${n}`, any: "Yarın yeni günlük bulmacalar", inTime: (h, m) => `${h} sa ${m} dk sonra. Her gün yenisi.`, remind: "Hatırlat", on: "Hatırlatma açık: saat 9'da görüşürüz.", error: "Açılamadı. Tekrar dene.", saveWin: "Harika! Bunu kaybetme", saveBest: "Yeni rekor! Bunu kaybetme", saveSub: "Bir kullanıcı adı seç (e-posta yok): galibiyetlerin ve seviyen hiç kaybolmaz, sıralamalarda görünürsün.", save: "İlerlememi kaydet", saved: "Kaydedildi. Artık sıralamalardasın." },
  fr: { question: "Une nouvelle question du jour demain", game: (n) => `Un nouveau ${n} du jour demain`, any: "De nouveaux défis du jour demain", inTime: (h, m) => `Dans ${h} h ${m} min. Nouveau chaque jour.`, remind: "Me le rappeler", on: "Rappel activé : à 9 h !", error: "Impossible d'activer. Réessayez.", saveWin: "Bien joué ! Garde-le", saveBest: "Nouveau record ! Garde-le", saveSub: "Choisis un nom d’utilisateur (sans e-mail) pour ne jamais perdre tes victoires ni ton niveau et apparaître dans les classements.", save: "Sauvegarder ma progression", saved: "C’est sauvegardé. Tu es dans les classements." },
  de: { question: "Morgen gibt es eine neue Frage des Tages", game: (n) => `Morgen gibt es ein neues Tages-${n}`, any: "Morgen gibt es neue Tagesrätsel", inTime: (h, m) => `In ${h} Std. ${m} Min. Jeden Tag neu.`, remind: "Erinnere mich", on: "Erinnerung an: bis 9 Uhr!", error: "Konnte nicht eingeschaltet werden. Versuch es noch mal.", saveWin: "Stark! Sichere es dir", saveBest: "Neuer Rekord! Sichere ihn dir", saveSub: "Wähle einen Benutzernamen (ohne E-Mail), damit deine Siege und dein Level nie verloren gehen und du in den Bestenlisten stehst.", save: "Fortschritt speichern", saved: "Gespeichert. Du stehst jetzt in den Bestenlisten." },
  pl: { question: "Jutro nowe pytanie dnia", game: (n) => `Jutro nowa codzienna gra: ${n}`, any: "Jutro nowe łamigłówki dnia", inTime: (h, m) => `Za ${h} godz. ${m} min. Codziennie nowa.`, remind: "Przypomnij mi", on: "Przypomnienie włączone: do 9:00!", error: "Nie udało się włączyć. Spróbuj jeszcze raz.", saveWin: "Świetnie! Zachowaj to", saveBest: "Nowy rekord! Zachowaj go", saveSub: "Wybierz nazwę użytkownika (bez e-maila), żeby nigdy nie stracić wygranych ani poziomu i pojawić się w rankingach.", save: "Zapisz mój postęp", saved: "Zapisane. Jesteś już w rankingach." },
  it: { question: "Domani una nuova domanda del giorno", game: (n) => `Domani un nuovo ${n} del giorno`, any: "Domani nuove sfide del giorno", inTime: (h, m) => `Tra ${h} h ${m} min. Nuovo ogni giorno.`, remind: "Ricordamelo", on: "Promemoria attivo: alle 9!", error: "Non è stato possibile attivarlo. Riprova.", saveWin: "Grande! Non perderlo", saveBest: "Nuovo record! Non perderlo", saveSub: "Scegli un nome utente (senza e-mail) per non perdere mai vittorie e livello e comparire nelle classifiche.", save: "Salva i miei progressi", saved: "Salvato. Ora sei nelle classifiche." },
  nl: { question: "Morgen een nieuwe vraag van de dag", game: (n) => `Morgen een nieuwe dagelijkse ${n}`, any: "Morgen nieuwe dagelijkse puzzels", inTime: (h, m) => `Over ${h} u ${m} min. Elke dag nieuw.`, remind: "Herinner me", on: "Herinnering aan: tot 9 uur!", error: "Aanzetten is niet gelukt. Probeer opnieuw.", saveWin: "Goed gedaan! Bewaar het", saveBest: "Nieuw record! Bewaar het", saveSub: "Kies een gebruikersnaam (geen e-mail), dan raak je je winsten en level nooit kwijt en sta je op de ranglijsten.", save: "Voortgang opslaan", saved: "Opgeslagen. Je staat nu op de ranglijsten." },
  sv: { question: "I morgon kommer en ny dagens fråga", game: (n) => `I morgon kommer ett nytt dagligt ${n}`, any: "I morgon kommer nya dagliga pussel", inTime: (h, m) => `Om ${h} h ${m} min. Nytt varje dag.`, remind: "Påminn mig", on: "Påminnelse på: vi ses klockan 9!", error: "Det gick inte att slå på. Försök igen.", saveWin: "Snyggt! Spara det", saveBest: "Nytt rekord! Spara det", saveSub: "Välj ett användarnamn (ingen e-post) så tappar du aldrig dina vinster och din nivå, och du syns på topplistorna.", save: "Spara mina framsteg", saved: "Sparat. Nu syns du på topplistorna." },
  ja: { question: "明日は新しい今日の質問", game: (n) => `明日は新しい今日の${n}`, any: "明日は新しい今日のパズル", inTime: (h, m) => `あと${h}時間${m}分で公開。毎日新しくなります。`, remind: "通知する", on: "通知はオンです。朝9時にお知らせします。", error: "オンにできませんでした。もう一度お試しください。", saveWin: "ナイス！ 記録を残そう", saveBest: "自己ベスト更新！ 記録を残そう", saveSub: "ユーザー名を決めるだけ（メール不要）。勝利やレベルが消えず、ランキングにも載ります。", save: "進行状況を保存", saved: "保存しました。ランキングに載りました。" },
  ko: { question: "내일 새 오늘의 질문", game: (n) => `내일 새 데일리 ${n}`, any: "내일 새 데일리 퍼즐", inTime: (h, m) => `${h}시간 ${m}분 뒤에 열려요. 매일 새로워요.`, remind: "알림 받기", on: "알림이 켜졌어요. 오전 9시에 만나요!", error: "켜지 못했어요. 다시 시도해 주세요.", saveWin: "잘했어요! 기록을 지켜요", saveBest: "최고 기록! 기록을 지켜요", saveSub: "사용자 이름만 정하면 돼요(이메일 없이). 승리와 레벨이 사라지지 않고 순위표에도 올라가요.", save: "진행 상황 저장", saved: "저장했어요. 이제 순위표에 올라가요." },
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
export function ComeBack({ locale, win = false, best = false }: { locale: Locale; win?: boolean; best?: boolean }) {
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
  const deck = !!id && id !== "compatibility" && (COUPLE_IDS as readonly string[]).includes(id);
  const title = deck ? t.question : own ? t.game(gameName(id, locale)) : t.any;

  const remind = async () => {
    setBusy(true);
    setErr("");
    try {
      setPush(await (deck ? enablePush(locale, window.location.pathname, { deck: gameName(id, locale) }) : enablePush(locale, dailyHubPath(locale))));
    } catch {
      setErr(t.error);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
    {(win || best) && <SaveWin locale={locale} best={best} />}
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
    </>
  );
}

/**
 * After a win or a new best, a guest is asked once a session to keep it: a username and password turn the guest account into a
 * real one (the moment people care most about what they'd lose). "Not now" holds for the session, like Me's sign-up prompt.
 */
function SaveWin({ locale, best }: { locale: Locale; best: boolean }) {
  const t = T[locale];
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  useEffect(() => {
    // a first game's guest account may still be on its way when the card opens
    const check = () => {
      const a = getAccount();
      let later = false;
      try {
        later = !!sessionStorage.getItem(LATER);
      } catch {
        /* no storage: ask */
      }
      setShow(!!a && !a.user.claimed && !later);
    };
    check();
    addEventListener(ACCOUNT_EVENT, check);
    return () => removeEventListener(ACCOUNT_EVENT, check);
  }, []);
  if (!show) return null;
  const later = () => {
    try {
      sessionStorage.setItem(LATER, "1");
    } catch {
      /* fine */
    }
    setOpen(false);
  };
  return (
    <div className={`${s.box} ${s.save}`} data-save-win>
      <svg className={s.icon} viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 14v3M9 20h6" />
      </svg>
      <div className={s.text}>
        <strong>{done ? t.saved : best ? t.saveBest : t.saveWin}</strong>
        {!done && <span>{t.saveSub}</span>}
      </div>
      {!done && (
        <button type="button" className={`${s.btn} ${s.fill}`} onClick={() => setOpen(true)}>
          {t.save}
        </button>
      )}
      {open && (
        <Suspense fallback={null}>
          <SignUpSheet
            locale={locale}
            open
            onClose={later}
            onDone={() => {
              setOpen(false);
              setDone(true);
              setTimeout(() => setShow(true), 0);
            }}
          />
        </Suspense>
      )}
    </div>
  );
}
