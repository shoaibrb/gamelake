"use client";

/**
 * The couples games' start card with both ways to play side by side (Shoaib approved the canvas "Couples games: one start card,
 * invite code ready", 26 Nov 2026): a private table is made the moment the card shows, so the code and link are there before
 * anyone taps; Same phone plays here and closes that table. When the partner opens the link the table starts by itself (two
 * seats), the card says so and the game switches to its online mode (`onJoined`).
 */
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { TableApi } from "../useTable";
import type { TableOptions } from "../tableProtocol";
import { unlock } from "../sfx";
import v from "./velvet.module.css";

type Words = Record<"how" | "same" | "sameSub" | "here" | "two" | "twoSub" | "ready" | "copy" | "copied" | "send" | "wait" | "making" | "arrived" | "fail" | "retry" | "get" | "change" | "share" | "sameD" | "sameSubD" | "twoD", string>;
const P: Record<Locale, Words> = {
  en: { how: "How are you playing?", same: "Same phone", sameSub: "Sitting together? Take turns on this phone.", here: "Play here", two: "Two phones", twoSub: "Send this to your partner:", ready: "Table ready", copy: "Copy link", copied: "Copied", send: "Send invite", wait: "Waiting for your partner… it starts when they open it.", making: "Setting up your table…", arrived: "{n} is here!", fail: "Couldn't set up a table just now.", retry: "Try again", get: "Get a code", change: "Change", share: "Play {g} with me", sameD: "Same device", sameSubD: "Sitting together? Take turns on this device.", twoD: "Two devices" },
  es: { how: "¿Cómo vais a jugar?", same: "Mismo móvil", sameSub: "¿Estáis juntos? Turnaos en este móvil.", here: "Jugar aquí", two: "Dos móviles", twoSub: "Envía esto a tu pareja:", ready: "Mesa lista", copy: "Copiar enlace", copied: "Copiado", send: "Enviar invitación", wait: "Esperando a tu pareja… empieza cuando lo abra.", making: "Preparando tu mesa…", arrived: "¡{n} ya está aquí!", fail: "No se pudo preparar una mesa ahora.", retry: "Reintentar", get: "Obtener un código", change: "Cambiar", share: "Juega a {g} conmigo", sameD: "Mismo dispositivo", sameSubD: "¿Estáis juntos? Turnaos en este dispositivo.", twoD: "Dos dispositivos" },
  pt: { how: "Como vocês vão jogar?", same: "Mesmo celular", sameSub: "Estão juntos? Revezem neste celular.", here: "Jogar aqui", two: "Dois celulares", twoSub: "Mande isto para o seu par:", ready: "Mesa pronta", copy: "Copiar link", copied: "Copiado", send: "Enviar convite", wait: "Esperando seu par… começa quando abrirem o link.", making: "Preparando sua mesa…", arrived: "{n} chegou!", fail: "Não deu para preparar uma mesa agora.", retry: "Tentar de novo", get: "Pegar um código", change: "Mudar", share: "Jogue {g} comigo", sameD: "Mesmo aparelho", sameSubD: "Estão juntos? Revezem neste aparelho.", twoD: "Dois aparelhos" },
  tr: { how: "Nasıl oynayacaksınız?", same: "Aynı telefon", sameSub: "Yan yana mısınız? Bu telefonda sırayla oynayın.", here: "Burada oyna", two: "İki telefon", twoSub: "Bunu partnerine gönder:", ready: "Masa hazır", copy: "Bağlantıyı kopyala", copied: "Kopyalandı", send: "Davet gönder", wait: "Partnerin bekleniyor… açtığında başlar.", making: "Masan hazırlanıyor…", arrived: "{n} geldi!", fail: "Şu an masa hazırlanamadı.", retry: "Tekrar dene", get: "Kod al", change: "Değiştir", share: "Benimle {g} oyna", sameD: "Aynı cihaz", sameSubD: "Yan yana mısınız? Bu cihazda sırayla oynayın.", twoD: "İki cihaz" },
  fr: { how: "Vous jouez comment ?", same: "Même téléphone", sameSub: "Côte à côte ? Jouez à tour de rôle sur ce téléphone.", here: "Jouer ici", two: "Deux téléphones", twoSub: "Envoie ceci à ton partenaire :", ready: "Table prête", copy: "Copier le lien", copied: "Copié", send: "Envoyer l'invitation", wait: "En attente de ton partenaire… ça démarre quand le lien est ouvert.", making: "Préparation de ta table…", arrived: "{n} est là !", fail: "Impossible de préparer une table pour l'instant.", retry: "Réessayer", get: "Obtenir un code", change: "Modifier", share: "Joue à {g} avec moi", sameD: "Même appareil", sameSubD: "Côte à côte ? Jouez à tour de rôle sur cet appareil.", twoD: "Deux appareils" },
  de: { how: "Wie spielt ihr?", same: "Ein Handy", sameSub: "Sitzt ihr zusammen? Wechselt euch auf diesem Handy ab.", here: "Hier spielen", two: "Zwei Handys", twoSub: "Schick das deinem Schatz:", ready: "Tisch bereit", copy: "Link kopieren", copied: "Kopiert", send: "Einladung senden", wait: "Warte auf deinen Schatz… es geht los, sobald der Link geöffnet wird.", making: "Dein Tisch wird vorbereitet…", arrived: "{n} ist da!", fail: "Gerade konnte kein Tisch vorbereitet werden.", retry: "Nochmal versuchen", get: "Code holen", change: "Ändern", share: "Spiel {g} mit mir", sameD: "Ein Gerät", sameSubD: "Sitzt ihr zusammen? Wechselt euch an diesem Gerät ab.", twoD: "Zwei Geräte" },
  it: { how: "Come giocate?", same: "Stesso telefono", sameSub: "Siete insieme? Fate a turno su questo telefono.", here: "Gioca qui", two: "Due telefoni", twoSub: "Manda questo al tuo partner:", ready: "Tavolo pronto", copy: "Copia link", copied: "Copiato", send: "Invia invito", wait: "In attesa del tuo partner… si parte quando apre il link.", making: "Preparo il tuo tavolo…", arrived: "{n} è qui!", fail: "Non è stato possibile preparare un tavolo ora.", retry: "Riprova", get: "Ottieni un codice", change: "Cambia", share: "Gioca a {g} con me", sameD: "Stesso dispositivo", sameSubD: "Siete insieme? Fate a turno su questo dispositivo.", twoD: "Due dispositivi" },
  pl: { how: "Jak gracie?", same: "Jeden telefon", sameSub: "Siedzicie razem? Grajcie na zmianę na tym telefonie.", here: "Graj tutaj", two: "Dwa telefony", twoSub: "Wyślij to drugiej połówce:", ready: "Stół gotowy", copy: "Kopiuj link", copied: "Skopiowano", send: "Wyślij zaproszenie", wait: "Czekamy na drugą połówkę… gra ruszy po otwarciu linku.", making: "Przygotowujemy stół…", arrived: "{n} już jest!", fail: "Nie udało się teraz przygotować stołu.", retry: "Spróbuj ponownie", get: "Pobierz kod", change: "Zmień", share: "Zagraj ze mną: {g}", sameD: "Jedno urządzenie", sameSubD: "Siedzicie razem? Grajcie na zmianę na tym urządzeniu.", twoD: "Dwa urządzenia" },
  nl: { how: "Hoe spelen jullie?", same: "Eén telefoon", sameSub: "Zitten jullie samen? Speel om de beurt op deze telefoon.", here: "Speel hier", two: "Twee telefoons", twoSub: "Stuur dit naar je partner:", ready: "Tafel klaar", copy: "Link kopiëren", copied: "Gekopieerd", send: "Uitnodiging sturen", wait: "Wachten op je partner… het begint zodra de link opengaat.", making: "Je tafel wordt klaargezet…", arrived: "{n} is er!", fail: "Er kon nu geen tafel worden klaargezet.", retry: "Opnieuw proberen", get: "Code krijgen", change: "Wijzigen", share: "Speel {g} met me", sameD: "Eén apparaat", sameSubD: "Zitten jullie samen? Speel om de beurt op dit apparaat.", twoD: "Twee apparaten" },
  sv: { how: "Hur spelar ni?", same: "Samma mobil", sameSub: "Sitter ni ihop? Turas om på den här mobilen.", here: "Spela här", two: "Två mobiler", twoSub: "Skicka det här till din partner:", ready: "Bordet är klart", copy: "Kopiera länk", copied: "Kopierad", send: "Skicka inbjudan", wait: "Väntar på din partner… det börjar när länken öppnas.", making: "Ditt bord förbereds…", arrived: "{n} är här!", fail: "Det gick inte att förbereda ett bord just nu.", retry: "Försök igen", get: "Hämta en kod", change: "Ändra", share: "Spela {g} med mig", sameD: "Samma enhet", sameSubD: "Sitter ni ihop? Turas om på den här enheten.", twoD: "Två enheter" },
  ja: { how: "どうやって遊びますか?", same: "1台のスマホで", sameSub: "いっしょにいますか? このスマホで交代で遊べます。", here: "ここで遊ぶ", two: "2台のスマホで", twoSub: "これを相手に送ってください:", ready: "テーブル準備完了", copy: "リンクをコピー", copied: "コピーしました", send: "招待を送る", wait: "相手を待っています… リンクを開くと始まります。", making: "テーブルを準備しています…", arrived: "{n}さんが来ました!", fail: "今はテーブルを準備できませんでした。", retry: "もう一度", get: "コードを受け取る", change: "変更", share: "いっしょに{g}で遊ぼう", sameD: "1台の端末で", sameSubD: "いっしょにいますか? この端末で交代で遊べます。", twoD: "2台の端末で" },
  ko: { how: "어떻게 할까요?", same: "휴대폰 한 대", sameSub: "같이 있나요? 이 휴대폰으로 번갈아 해요.", here: "여기서 하기", two: "휴대폰 두 대", twoSub: "이걸 상대에게 보내세요:", ready: "테이블 준비 완료", copy: "링크 복사", copied: "복사했어요", send: "초대 보내기", wait: "상대를 기다리는 중… 링크를 열면 시작돼요.", making: "테이블 준비 중…", arrived: "{n} 님이 왔어요!", fail: "지금은 테이블을 준비하지 못했어요.", retry: "다시 시도", get: "코드 받기", change: "변경", share: "나랑 {g} 하자", sameD: "기기 한 대", sameSubD: "같이 있나요? 이 기기로 번갈아 해요.", twoD: "기기 두 대" },
};

/** Crawlers and page checkers run the page too: they get a button instead of a table each. */
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|pagespeed/i;

export type PairStartProps = {
  locale: Locale;
  table: TableApi;
  /** The game's name, for the share sheet. */
  name: string;
  /** The table's options (pack, rounds…): sent when it's made and again whenever they change while it waits. */
  options?: TableOptions;
  /** Same phone: play here (the waiting table is closed first). */
  onSame: () => void;
  sameSub?: string;
  /** The partner sat down: the table has started; the game shows its online mode. */
  onJoined: () => void;
};

export function PairStart({ locale, table, name, options, onSame, sameSub, onJoined }: PairStartProps) {
  const words = P[locale];
  // phones say "phone", everything else "device" (Shoaib, 26 Nov 2026); worked out after hydration, devices by default
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    setPhone(matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 600);
  }, []);
  const w = phone ? words : { ...words, same: words.sameD, sameSub: words.sameSubD, two: words.twoD };
  const [copied, setCopied] = useState(false);
  const [asked, setAsked] = useState(false);
  const made = useRef(false);
  const optKey = JSON.stringify(options ?? {});
  const view = table.view;
  const others = view ? view.seats.filter((p, i) => i !== view.you && p && !p.bot) : [];
  const partner = others[0]?.name ?? null;

  const make = () => {
    made.current = true;
    setAsked(true);
    table.setProblem(null);
    table.ready(2, options);
  };

  // the table, as soon as the card shows (not for crawlers, and not when this page already sits at one)
  useEffect(() => {
    if (made.current || table.phase !== "idle" || table.view) return;
    if (BOT.test(navigator.userAgent)) return;
    make();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // options picked after the table was made go to it while it waits
  const sent = useRef(optKey);
  useEffect(() => {
    if (!view || view.status !== "waiting" || sent.current === optKey) return;
    sent.current = optKey;
    table.setOptions(options ?? {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [optKey, view?.status]);

  // the partner is here: say so for a moment, then the game takes over
  const joined = !!partner;
  useEffect(() => {
    if (!joined) return;
    const id = setTimeout(onJoined, 900);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [joined]);

  const url = table.inviteUrl;
  const code = table.code;
  const failed = asked && !code && (table.problem !== null || table.available === false);
  const copy = async () => {
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      table.noteInvite();
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard refused */
    }
  };
  const send = async () => {
    unlock();
    if (!url) return;
    const text = w.share.replace("{g}", name);
    table.noteInvite();
    if (navigator.share) {
      try {
        await navigator.share({ title: name, text, url });
        return;
      } catch (e) {
        if ((e as Error)?.name === "AbortError") return;
      }
    }
    void copy();
  };
  const same = () => {
    unlock();
    if (made.current || table.view) table.leave();
    made.current = false;
    onSame();
  };

  return (
    <div className={v.pair}>
      <span className={v.groupLabel}>{w.how}</span>
      <div className={v.pairGrid}>
        <section className={`${v.pairTile} ${v.pairTwo}`} aria-label={w.two} data-joined={joined || undefined}>
          <div className={v.pairHead}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="2" y="5" width="8" height="15" rx="2" />
              <rect x="14" y="4" width="8" height="15" rx="2" />
              <path d="M10 11h4" />
            </svg>
            <b>{w.two}</b>
            {code && !joined && (
              <span className={v.pairReady}>
                <i aria-hidden="true" />
                {w.ready}
              </span>
            )}
          </div>
          {joined ? (
            <p className={v.pairArrived} role="status">
              {w.arrived.replace("{n}", partner ?? "")}
            </p>
          ) : code && url ? (
            <>
              <p className={v.pairSub}>{w.twoSub}</p>
              <div className={v.pairCode}>
                <span aria-label={code}>{`${code.slice(0, 3)} ${code.slice(3)}`}</span>
                <button type="button" className={v.pairCopy} onClick={copy} aria-live="polite">
                  {copied ? w.copied : w.copy}
                </button>
              </div>
              <button type="button" className={v.go} onClick={send}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M16 6l-4-4-4 4M12 2v13" />
                </svg>
                {w.send}
              </button>
              <p className={v.pairWait}>
                <i aria-hidden="true" />
                {w.wait}
              </p>
            </>
          ) : failed ? (
            <>
              <p className={v.pairSub}>{w.fail}</p>
              <button type="button" className={v.ghost} onClick={make}>
                {w.retry}
              </button>
            </>
          ) : asked ? (
            <p className={v.pairWait} role="status">
              <i aria-hidden="true" />
              {w.making}
            </p>
          ) : (
            <button type="button" className={v.go} onClick={make}>
              {w.get}
            </button>
          )}
        </section>
        <section className={`${v.pairTile} ${v.pairSame}`} aria-label={w.same}>
          <div className={v.pairHead}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="7" y="2" width="10" height="20" rx="2" />
              <path d="M11 18h2" />
            </svg>
            <b>{w.same}</b>
          </div>
          <p className={v.pairSub}>{sameSub ?? w.sameSub}</p>
          <button type="button" className={v.ghost} onClick={same} data-v-leave data-gl-play="">
            {w.here}
          </button>
        </section>
      </div>
    </div>
  );
}

/** The options folded into one line on phones ("Mix · 8 rounds  Change"). */
export function PairOptionsFold({ locale, summary, open, onToggle }: { locale: Locale; summary: string; open: boolean; onToggle: () => void }) {
  return (
    <div className={v.fold}>
      <b>{summary}</b>
      <button type="button" className={v.ghost} onClick={onToggle} aria-expanded={open}>
        {P[locale].change}
      </button>
    </div>
  );
}
