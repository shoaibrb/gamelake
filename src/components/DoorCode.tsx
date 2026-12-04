"use client";

/**
 * "The door" (Friends page, approved 3 Dec 2026, canvas "GameLake Friends page: improved", option C): type a friend's
 * 6-letter table code; a ring fills a sixth per letter, and at six the table is looked up and the door opens on the host's
 * face ("Lina is waiting", the game, seats left) with Sit down. One real input under six drawn boxes, so typing, pasting
 * and phone keyboards all work as usual.
 */
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { cleanCode, validCode } from "@/games/shared/tableProtocol";
import { gameName } from "@/lib/gameNames";
import { FramedAvatar } from "./Flair";
import { parseFlair } from "@/lib/rewards";
import s from "./doorCode.module.css";

type W = {
  title: string;
  sub: string;
  subGuest: string;
  opening: string;
  toGo: (n: number) => string;
  waiting: (name: string) => string;
  friend: string;
  seats: (game: string, n: number) => string;
  sit: string;
  label: string;
  gone: string;
  full: string;
  down: string;
};

const T: Record<Locale, W> = {
  en: {
    title: "Step into a friend's table",
    sub: "Type the 6-letter code they sent you",
    subGuest: "No account needed to join a friend",
    opening: "The door is opening…",
    toGo: (n) => `${n} ${n === 1 ? "letter" : "letters"} to go`,
    waiting: (n) => `${n} is waiting`,
    friend: "Your friend",
    seats: (g, n) => `${g} · ${n} ${n === 1 ? "seat" : "seats"} left`,
    sit: "Sit down",
    label: "Table code",
    gone: "No open table has that code. Ask your friend for a new one.",
    full: "That table has already started. Ask your friend for a new code.",
    down: "Online play isn't available right now.",
  },
  es: {
    title: "Entra en la mesa de un amigo",
    sub: "Escribe el código de 6 letras que te enviaron",
    subGuest: "No necesitas cuenta para unirte a un amigo",
    opening: "La puerta se está abriendo…",
    toGo: (n) => `${n === 1 ? "Falta 1 letra" : `Faltan ${n} letras`}`,
    waiting: (n) => `${n} te espera`,
    friend: "Tu amigo",
    seats: (g, n) =>
      `${g} · ${n === 1 ? "queda 1 asiento" : `quedan ${n} asientos`}`,
    sit: "Sentarme",
    label: "Código de la mesa",
    gone: "No hay ninguna mesa abierta con ese código. Pídele uno nuevo a tu amigo.",
    full: "Esa partida ya empezó. Pídele un código nuevo a tu amigo.",
    down: "El juego en línea no está disponible ahora.",
  },
  pt: {
    title: "Entre na mesa de um amigo",
    sub: "Digite o código de 6 letras que te mandaram",
    subGuest: "Não precisa de conta para entrar com um amigo",
    opening: "A porta está abrindo…",
    toGo: (n) => `${n === 1 ? "Falta 1 letra" : `Faltam ${n} letras`}`,
    waiting: (n) => `${n} está te esperando`,
    friend: "Seu amigo",
    seats: (g, n) =>
      `${g} · ${n === 1 ? "1 lugar livre" : `${n} lugares livres`}`,
    sit: "Sentar",
    label: "Código da mesa",
    gone: "Nenhuma mesa aberta tem esse código. Peça um novo ao seu amigo.",
    full: "Essa partida já começou. Peça um código novo ao seu amigo.",
    down: "O jogo online não está disponível agora.",
  },
  tr: {
    title: "Bir arkadaşının masasına gir",
    sub: "Sana gönderilen 6 harfli kodu yaz",
    subGuest: "Arkadaşına katılmak için hesap gerekmez",
    opening: "Kapı açılıyor…",
    toGo: (n) => `${n} harf kaldı`,
    waiting: (n) => `${n} seni bekliyor`,
    friend: "Arkadaşın",
    seats: (g, n) => `${g} · ${n} boş koltuk`,
    sit: "Otur",
    label: "Masa kodu",
    gone: "Bu koda sahip açık bir masa yok. Arkadaşından yeni bir kod iste.",
    full: "O oyun başladı bile. Arkadaşından yeni bir kod iste.",
    down: "Çevrim içi oyun şu an kullanılamıyor.",
  },
  fr: {
    title: "Rejoignez la table d'un ami",
    sub: "Tapez le code de 6 lettres qu'on vous a envoyé",
    subGuest: "Pas besoin de compte pour rejoindre un ami",
    opening: "La porte s'ouvre…",
    toGo: (n) => `Encore ${n} ${n === 1 ? "lettre" : "lettres"}`,
    waiting: (n) => `${n} vous attend`,
    friend: "Votre ami",
    seats: (g, n) => `${g} · ${n} ${n === 1 ? "place libre" : "places libres"}`,
    sit: "S'asseoir",
    label: "Code de la table",
    gone: "Aucune table ouverte n'a ce code. Demandez-en un nouveau à votre ami.",
    full: "Cette partie a déjà commencé. Demandez un nouveau code à votre ami.",
    down: "Le jeu en ligne n'est pas disponible pour le moment.",
  },
  de: {
    title: "Setz dich an den Tisch eines Freundes",
    sub: "Tipp den 6-Buchstaben-Code ein, den du bekommen hast",
    subGuest: "Zum Mitspielen bei Freunden brauchst du kein Konto",
    opening: "Die Tür geht auf …",
    toGo: (n) => `Noch ${n} ${n === 1 ? "Buchstabe" : "Buchstaben"}`,
    waiting: (n) => `${n} wartet auf dich`,
    friend: "Dein Freund",
    seats: (g, n) => `${g} · ${n} ${n === 1 ? "Platz frei" : "Plätze frei"}`,
    sit: "Hinsetzen",
    label: "Tischcode",
    gone: "Kein offener Tisch hat diesen Code. Frag deinen Freund nach einem neuen.",
    full: "Diese Runde hat schon angefangen. Frag deinen Freund nach einem neuen Code.",
    down: "Online spielen geht gerade nicht.",
  },
  pl: {
    title: "Dosiądź się do stołu znajomego",
    sub: "Wpisz 6-literowy kod, który dostałeś",
    subGuest: "Żeby dołączyć do znajomego, nie potrzebujesz konta",
    opening: "Drzwi się otwierają…",
    toGo: (n) =>
      `Jeszcze ${n} ${n === 1 ? "litera" : n < 5 ? "litery" : "liter"}`,
    waiting: (n) => `${n} na ciebie czeka`,
    friend: "Twój znajomy",
    seats: (g, n) => `${g} · wolne miejsca: ${n}`,
    sit: "Siadam",
    label: "Kod stołu",
    gone: "Żaden otwarty stół nie ma tego kodu. Poproś znajomego o nowy.",
    full: "Ta gra już się zaczęła. Poproś znajomego o nowy kod.",
    down: "Gra online jest teraz niedostępna.",
  },
  it: {
    title: "Siediti al tavolo di un amico",
    sub: "Scrivi il codice di 6 lettere che ti hanno mandato",
    subGuest: "Non serve un account per unirti a un amico",
    opening: "La porta si sta aprendo…",
    toGo: (n) => `${n === 1 ? "Manca 1 lettera" : `Mancano ${n} lettere`}`,
    waiting: (n) => `${n} ti aspetta`,
    friend: "Il tuo amico",
    seats: (g, n) =>
      `${g} · ${n === 1 ? "1 posto libero" : `${n} posti liberi`}`,
    sit: "Siediti",
    label: "Codice del tavolo",
    gone: "Nessun tavolo aperto ha quel codice. Chiedine uno nuovo al tuo amico.",
    full: "Quella partita è già iniziata. Chiedi un nuovo codice al tuo amico.",
    down: "Il gioco online non è disponibile al momento.",
  },
  nl: {
    title: "Schuif aan bij een vriend",
    sub: "Typ de code van 6 letters die je kreeg",
    subGuest: "Je hebt geen account nodig om bij een vriend aan te schuiven",
    opening: "De deur gaat open…",
    toGo: (n) => `Nog ${n} ${n === 1 ? "letter" : "letters"}`,
    waiting: (n) => `${n} wacht op je`,
    friend: "Je vriend",
    seats: (g, n) => `${g} · ${n} ${n === 1 ? "plek vrij" : "plekken vrij"}`,
    sit: "Aanschuiven",
    label: "Tafelcode",
    gone: "Geen open tafel heeft die code. Vraag je vriend om een nieuwe.",
    full: "Dat spel is al begonnen. Vraag je vriend om een nieuwe code.",
    down: "Online spelen kan nu even niet.",
  },
  sv: {
    title: "Sätt dig vid en väns bord",
    sub: "Skriv koden på 6 bokstäver som du fick",
    subGuest: "Du behöver inget konto för att spela med en vän",
    opening: "Dörren öppnas…",
    toGo: (n) => `${n} ${n === 1 ? "bokstav" : "bokstäver"} kvar`,
    waiting: (n) => `${n} väntar på dig`,
    friend: "Din vän",
    seats: (g, n) =>
      `${g} · ${n} ${n === 1 ? "plats ledig" : "platser lediga"}`,
    sit: "Sätt dig",
    label: "Bordskod",
    gone: "Inget öppet bord har den koden. Be din vän om en ny.",
    full: "Det spelet har redan börjat. Be din vän om en ny kod.",
    down: "Onlinespel fungerar inte just nu.",
  },
  ja: {
    title: "友だちのテーブルへ",
    sub: "送られてきた6文字のコードを入力",
    subGuest: "友だちと遊ぶのにアカウントは不要です",
    opening: "扉が開いています…",
    toGo: (n) => `あと${n}文字`,
    waiting: (n) => `${n}さんが待っています`,
    friend: "友だち",
    seats: (g, n) => `${g} · 空席 ${n}`,
    sit: "席に着く",
    label: "テーブルコード",
    gone: "そのコードの開いているテーブルはありません。友だちに新しいコードをもらってください。",
    full: "そのゲームはもう始まっています。友だちに新しいコードをもらってください。",
    down: "今はオンライン対戦を利用できません。",
  },
  ko: {
    title: "친구 테이블에 들어가기",
    sub: "받은 6글자 코드를 입력하세요",
    subGuest: "친구와 함께하는 데 계정은 필요 없어요",
    opening: "문이 열리고 있어요…",
    toGo: (n) => `${n}글자 남았어요`,
    waiting: (n) => `${n}님이 기다리고 있어요`,
    friend: "친구",
    seats: (g, n) => `${g} · 빈자리 ${n}`,
    sit: "자리에 앉기",
    label: "테이블 코드",
    gone: "그 코드의 열린 테이블이 없어요. 친구에게 새 코드를 받아 주세요.",
    full: "그 게임은 이미 시작했어요. 친구에게 새 코드를 받아 주세요.",
    down: "지금은 온라인 대전을 할 수 없어요.",
  },
};

type Found = {
  code: string;
  host: string | null;
  hat: string;
  game: string;
  left: number;
};

export function DoorCode({
  locale,
  guest,
}: {
  locale: Locale;
  /** signed-out page: "No account needed" */ guest?: boolean;
}) {
  const t = T[locale];
  const [typed, setTyped] = useState("");
  const [found, setFound] = useState<Found | null>(null);
  const [error, setError] = useState<string | null>(null);
  const asked = useRef("");
  const code = cleanCode(typed).slice(0, 6);
  const n = code.length;

  // the 6th letter: look the table up at once (no Join press), and open the door on whoever is waiting
  useEffect(() => {
    if (n < 6 || !validCode(code) || asked.current === code) return;
    asked.current = code;
    let off = false;
    fetch(`/rt/info/${code}`, { cache: "no-store" })
      .then(
        (r) =>
          r.json() as Promise<{
            ok?: boolean;
            open?: boolean;
            game?: string;
            host?: string | null;
            hat?: string;
            left?: number;
          }>,
      )
      .then((i) => {
        if (off) return;
        if (!i.ok || !i.game) return setError(t.gone);
        if (!i.open) return setError(t.full);
        setFound({
          code,
          host: i.host ?? null,
          hat: i.hat ?? "",
          game: i.game,
          left: Math.max(1, i.left ?? 1),
        });
      })
      .catch(() => !off && setError(t.down));
    return () => {
      off = true;
    };
  }, [code, n, t]);

  // Phones (4 Dec 2026): the keyboard opens over the bottom of the screen and covers a door that sits low on the page;
  // once it's up, the page scrolls just enough to show the letters being typed. (The header's sheet lifts itself.)
  const box = useRef<HTMLElement>(null);
  const keepInView = () => {
    const vv = window.visualViewport;
    const el = box.current;
    if (!vv || !el || el.closest('[role="dialog"]')) return;
    let tries = 0;
    const look = () => {
      const r = el.getBoundingClientRect();
      const bottom = vv.offsetTop + vv.height - 12;
      if (r.bottom > bottom && r.height < vv.height) window.scrollBy({ top: r.bottom - bottom, behavior: "smooth" });
      else if (++tries < 4) window.setTimeout(look, 150); // the keyboard may still be on its way up
    };
    window.setTimeout(look, 250);
  };

  const sit = () => found && window.location.assign(`/t/${found.code}`);
  const fl = found ? parseFlair(found.hat) : null;
  const who = found?.host || t.friend;

  return (
    <div className={s.wrap}>
      <section
        ref={box}
        className={s.door}
        data-open={found ? "" : undefined}
        aria-labelledby="door-title"
        aria-live="polite"
      >
        <div
          className={s.ring}
          style={{ ["--fill" as string]: `${n * 60}deg` }}
          data-on={n ? "" : undefined}
          aria-hidden="true"
        >
          <span className={s.ringIn}>
            {found && fl ? (
              <FramedAvatar
                name={who}
                frame={fl.frame}
                avatar={fl.avatar}
                size="lg"
              />
            ) : (
              <b>{n}/6</b>
            )}
          </span>
        </div>
        <div className={s.text}>
          <h2 id="door-title" className={s.title}>
            {found ? t.waiting(who) : n ? t.opening : t.title}
          </h2>
          <p className={s.sub}>
            {found
              ? t.seats(gameName(found.game, locale), found.left)
              : n
                ? t.toGo(6 - n)
                : guest
                  ? t.subGuest
                  : t.sub}
          </p>
        </div>
        {found ? (
          <div className={s.acts}>
            <button type="button" className={s.sit} onClick={sit}>
              {t.sit}
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
            <button
              type="button"
              className={s.again}
              aria-label={t.label}
              onClick={() => {
                setFound(null);
                setTyped("");
                asked.current = "";
              }}
            >
              {code}
            </button>
          </div>
        ) : (
          <label className={s.slots}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className={s.slot}
                data-full={code[i] ? "" : undefined}
                data-cur={i === n ? "" : undefined}
                aria-hidden="true"
              >
                {code[i] ?? ""}
              </span>
            ))}
            <input
              className={s.input}
              value={code}
              onChange={(e) => {
                setError(null);
                asked.current = "";
                setTyped(cleanCode(e.target.value).slice(0, 6));
              }}
              onKeyDown={(e) => e.key === "Enter" && found && sit()}
              aria-label={t.label}
              onFocus={keepInView}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="characters"
              spellCheck={false}
              enterKeyHint="go"
              maxLength={6}
            />
          </label>
        )}
        {error && (
          <p className={s.error} role="alert">
            {error}
          </p>
        )}
      </section>
    </div>
  );
}
