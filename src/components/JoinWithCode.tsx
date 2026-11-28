"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { cleanCode, showCode, validCode } from "@/games/shared/tableProtocol";
import s from "./joinCode.module.css";

const T: Record<Locale, { title: string; body: string; label: string; join: string; bad: string; gone: string; down: string }> = {
  en: {
    title: "Got a code from a friend?",
    body: "Type it in to sit down at their table.",
    label: "Table code",
    join: "Join",
    bad: "That doesn't look like a table code. Check it and try again.",
    gone: "No open table has that code. Ask your friend for a new one.",
    down: "Online play isn't available right now.",
  },
  es: {
    title: "¿Te pasaron un código?",
    body: "Escríbelo para sentarte en la mesa de tu amigo.",
    label: "Código de la mesa",
    join: "Unirme",
    bad: "Eso no parece un código de mesa. Revísalo y vuelve a intentarlo.",
    gone: "No hay ninguna mesa abierta con ese código. Pídele uno nuevo a tu amigo.",
    down: "El juego en línea no está disponible ahora.",
  },
  pt: {
    title: "Recebeu um código de um amigo?",
    body: "Digite para sentar na mesa dele.",
    label: "Código da mesa",
    join: "Entrar",
    bad: "Isso não parece um código de mesa. Confira e tente de novo.",
    gone: "Nenhuma mesa aberta tem esse código. Peça um novo ao seu amigo.",
    down: "O jogo online não está disponível agora.",
  },
  tr: {
    title: "Arkadaşından bir kod mu aldın?",
    body: "Masasına oturmak için kodu yaz.",
    label: "Masa kodu",
    join: "Katıl",
    bad: "Bu bir masa koduna benzemiyor. Kontrol edip tekrar dene.",
    gone: "Bu kodla açık bir masa yok. Arkadaşından yeni bir kod iste.",
    down: "Çevrimiçi oyun şu an kullanılamıyor.",
  },
  fr: {
    title: "Un ami vous a donné un code ?",
    body: "Saisissez-le pour rejoindre sa table.",
    label: "Code de la table",
    join: "Rejoindre",
    bad: "Ce n'est pas un code de table valide. Vérifiez-le et réessayez.",
    gone: "Aucune table ouverte n'a ce code. Demandez-en un nouveau à votre ami.",
    down: "Le jeu en ligne n'est pas disponible pour l'instant.",
  },
  de: {
    title: "Code von einem Freund bekommen?",
    body: "Gib ihn ein, um dich an seinen Tisch zu setzen.",
    label: "Tischcode",
    join: "Beitreten",
    bad: "Das sieht nicht wie ein Tischcode aus. Prüf ihn und versuch es noch mal.",
    gone: "Kein offener Tisch hat diesen Code. Frag nach einem neuen.",
    down: "Online-Spiele sind gerade nicht verfügbar.",
  },
  it: {
    title: "Hai ricevuto un codice da un amico?",
    body: "Scrivilo qui per sederti al suo tavolo.",
    label: "Codice del tavolo",
    join: "Entra",
    bad: "Questo non sembra un codice del tavolo. Controllalo e riprova.",
    gone: "Nessun tavolo aperto ha questo codice. Chiedi un nuovo codice al tuo amico.",
    down: "Il gioco online al momento non è disponibile.",
  },
  pl: {
    title: "Masz kod od znajomego?",
    body: "Wpisz go, żeby dosiąść się do jego stołu.",
    label: "Kod stołu",
    join: "Dołącz",
    bad: "To nie wygląda na kod stołu. Sprawdź go i spróbuj jeszcze raz.",
    gone: "Żaden otwarty stół nie ma takiego kodu. Poproś znajomego o nowy.",
    down: "Gra online jest teraz niedostępna.",
  },
  nl: {
    title: "Code van een vriend gekregen?",
    body: "Typ hem in en schuif aan bij hun tafel.",
    label: "Tafelcode",
    join: "Doe mee",
    bad: "Dat lijkt niet op een tafelcode. Controleer hem en probeer opnieuw.",
    gone: "Er is geen open tafel met die code. Vraag je vriend om een nieuwe.",
    down: "Online spelen is nu niet beschikbaar.",
  },
  sv: {
    title: "Fått en kod av en vän?",
    body: "Skriv in den så sätter du dig vid deras bord.",
    label: "Bordskod",
    join: "Gå med",
    bad: "Det ser inte ut som en bordskod. Kolla den och försök igen.",
    gone: "Inget öppet bord har den koden. Be din vän om en ny.",
    down: "Onlinespel är inte tillgängligt just nu.",
  },
  ja: {
    title: "友だちからコードをもらいましたか？",
    body: "入力すると、友だちのテーブルに参加できます。",
    label: "テーブルコード",
    join: "参加",
    bad: "テーブルコードの形式が違うようです。確認してもう一度お試しください。",
    gone: "このコードの空きテーブルはありません。友だちに新しいコードを聞いてください。",
    down: "現在オンラインプレイはご利用いただけません。",
  },
  ko: {
    title: "친구에게 코드를 받았나요?",
    body: "코드를 입력하면 친구의 테이블에 앉을 수 있어요.",
    label: "테이블 코드",
    join: "참가",
    bad: "테이블 코드가 아닌 것 같아요. 확인하고 다시 시도해 주세요.",
    gone: "그 코드로 열린 테이블이 없어요. 친구에게 새 코드를 받아 주세요.",
    down: "지금은 온라인 플레이를 할 수 없어요.",
  },
};

/**
 * "Got a code?" on the home page: someone who was told a table code (not sent the link) types it here
 * and goes through /t/<code>, which opens the right game in the table's language.
 */
export function JoinWithCode({ locale, stacked }: { locale: Locale; /** the stacked ticket at any width (the header pop-up) */ stacked?: boolean }) {
  const t = T[locale];
  const [online, setOnline] = useState(false);
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let off = false;
    // asked directly (not through useTable) so the home page doesn't load the account code
    fetch("/rt/status", { cache: "no-store" })
      .then((r) => (r.ok ? (r.json() as Promise<{ online?: boolean }>) : { online: false }))
      .then((j) => !off && setOnline(!!j.online))
      .catch(() => null);
    return () => {
      off = true;
    };
  }, []);
  if (!online) return null;

  const submit = async () => {
    const c = cleanCode(typed);
    if (!validCode(c)) {
      setError(t.bad);
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const info = (await fetch(`/rt/info/${c}`, { cache: "no-store" }).then((r) => r.json())) as { ok?: boolean };
      if (!info.ok) {
        setError(t.gone);
        setBusy(false);
        return;
      }
      window.location.assign(`/t/${c}`);
    } catch {
      setError(t.down);
      setBusy(false);
    }
  };

  const code = cleanCode(typed).slice(0, 6);
  return (
    <section className={`${s.box} ${stacked ? s.stacked : ""}`} aria-labelledby="join-code-title">
      <div className={s.stub}>
        <svg className={s.icon} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v8a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2z" />
          <path d="M14 6v12" strokeDasharray="2 2.2" />
        </svg>
        <div className={s.text}>
          <h2 id="join-code-title" className={s.title}>
            {t.title}
          </h2>
          <p className={s.body}>{t.body}</p>
        </div>
      </div>
      <form
        className={s.form}
        onSubmit={(e) => {
          e.preventDefault();
          void submit();
        }}
      >
        {/* one real input over six drawn boxes: typing, pasting and phone keyboards all work as usual */}
        <label className={s.slots}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <span key={i} className={s.slotWrap}>
              {i === 3 && <span className={s.dash} aria-hidden="true" />}
              <span className={s.slot} data-on={i === Math.min(code.length, 5) ? "" : undefined} data-full={code[i] ? "" : undefined} aria-hidden="true">
                {code[i] ?? "·"}
              </span>
            </span>
          ))}
          <input
            className={s.input}
            value={typed}
            onChange={(e) => {
              setError(null);
              setTyped(showCode(cleanCode(e.target.value).slice(0, 6)));
            }}
            aria-label={t.label}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="characters"
            spellCheck={false}
            enterKeyHint="go"
            maxLength={7}
          />
        </label>
        <button type="submit" className={s.button} disabled={busy || code.length !== 6}>
          {t.join}
        </button>
      </form>
      {error && (
        <p className={s.error} role="alert">
          {error}
        </p>
      )}
    </section>
  );
}
