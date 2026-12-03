"use client";

/**
 * A friend code made the moment a game's start screen opens (Shoaib, 30 Nov 2026: "table code generated on start page on
 * load like couple games have"; the couples games' PairStart does the same). The private table waits with its code and
 * link; when the friend opens it the table starts by itself and `onJoined` switches the game to its online mode. Play,
 * Same device, or leaving the start screen close it (`drop`). Crawlers get no table.
 */
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import type { TableApi, TableNote } from "./useTable";
import type { TableOptions } from "./tableProtocol";
import { unlock } from "./sfx";

/** A waiting table closes an hour after it is made; the start screen swaps it for a fresh one before that. */
const REMAKE_MS = 50 * 60 * 1000;
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|pagespeed/i;

type Words = { label: string; copy: string; copyShort: string; copied: string; send: string; ready: string; making: string; fail: string; retry: string; share: string; arrived: string };
export const FRIEND_WORDS: Record<Locale, Words> = {
  en: { label: "Play a friend", copy: "Copy link", copyShort: "Copy", copied: "Copied", send: "Send", ready: "Ready now · it starts when they open it", making: "Setting up your table…", fail: "Couldn't set up a table just now.", retry: "Try again", share: "Play {g} with me", arrived: "{n} is here!" },
  es: { label: "Juega con un amigo", copy: "Copiar enlace", copyShort: "Copiar", copied: "Copiado", send: "Enviar", ready: "Lista · empieza cuando lo abran", making: "Preparando tu mesa…", fail: "No se pudo preparar una mesa ahora.", retry: "Reintentar", share: "Juega a {g} conmigo", arrived: "¡{n} ya está aquí!" },
  pt: { label: "Jogue com um amigo", copy: "Copiar link", copyShort: "Copiar", copied: "Copiado", send: "Enviar", ready: "Pronta · começa quando abrirem o link", making: "Preparando sua mesa…", fail: "Não deu para preparar uma mesa agora.", retry: "Tentar de novo", share: "Jogue {g} comigo", arrived: "{n} chegou!" },
  tr: { label: "Arkadaşınla oyna", copy: "Bağlantıyı kopyala", copyShort: "Kopyala", copied: "Kopyalandı", send: "Gönder", ready: "Hazır · açtıklarında başlar", making: "Masan hazırlanıyor…", fail: "Şu an masa hazırlanamadı.", retry: "Tekrar dene", share: "Benimle {g} oyna", arrived: "{n} geldi!" },
  fr: { label: "Joue avec un ami", copy: "Copier le lien", copyShort: "Copier", copied: "Copié", send: "Envoyer", ready: "Prête · ça démarre à l'ouverture du lien", making: "Préparation de ta table…", fail: "Impossible de préparer une table pour l'instant.", retry: "Réessayer", share: "Joue à {g} avec moi", arrived: "{n} est là !" },
  de: { label: "Mit Freunden spielen", copy: "Link kopieren", copyShort: "Kopieren", copied: "Kopiert", send: "Senden", ready: "Bereit · startet, sobald der Link geöffnet wird", making: "Dein Tisch wird vorbereitet…", fail: "Gerade konnte kein Tisch vorbereitet werden.", retry: "Nochmal versuchen", share: "Spiel {g} mit mir", arrived: "{n} ist da!" },
  it: { label: "Gioca con un amico", copy: "Copia link", copyShort: "Copia", copied: "Copiato", send: "Invia", ready: "Pronto · si parte quando apre il link", making: "Preparo il tuo tavolo…", fail: "Non è stato possibile preparare un tavolo ora.", retry: "Riprova", share: "Gioca a {g} con me", arrived: "{n} è qui!" },
  pl: { label: "Zagraj ze znajomym", copy: "Kopiuj link", copyShort: "Kopiuj", copied: "Skopiowano", send: "Wyślij", ready: "Gotowe · gra ruszy po otwarciu linku", making: "Przygotowujemy stół…", fail: "Nie udało się teraz przygotować stołu.", retry: "Spróbuj ponownie", share: "Zagraj ze mną: {g}", arrived: "{n} już jest!" },
  nl: { label: "Speel met een vriend", copy: "Link kopiëren", copyShort: "Kopiëren", copied: "Gekopieerd", send: "Sturen", ready: "Klaar · het begint zodra de link opengaat", making: "Je tafel wordt klaargezet…", fail: "Er kon nu geen tafel worden klaargezet.", retry: "Opnieuw proberen", share: "Speel {g} met me", arrived: "{n} is er!" },
  sv: { label: "Spela med en vän", copy: "Kopiera länk", copyShort: "Kopiera", copied: "Kopierad", send: "Skicka", ready: "Klart · det börjar när länken öppnas", making: "Ditt bord förbereds…", fail: "Det gick inte att förbereda ett bord just nu.", retry: "Försök igen", share: "Spela {g} med mig", arrived: "{n} är här!" },
  ja: { label: "友だちと遊ぶ", copy: "リンクをコピー", copyShort: "コピー", copied: "コピーしました", send: "送る", ready: "準備完了 · 相手が開くと始まります", making: "テーブルを準備しています…", fail: "今はテーブルを準備できませんでした。", retry: "もう一度", share: "いっしょに{g}で遊ぼう", arrived: "{n}さんが来ました!" },
  ko: { label: "친구와 하기", copy: "링크 복사", copyShort: "복사", copied: "복사했어요", send: "보내기", ready: "준비 완료 · 상대가 열면 시작돼요", making: "테이블 준비 중…", fail: "지금은 테이블을 준비하지 못했어요.", retry: "다시 시도", share: "나랑 {g} 하자", arrived: "{n} 님이 왔어요!" },
};

export type FriendCode = {
  code: string | null;
  /** "making" while the table is being set up, "failed" when it couldn't be (retry), "ready" with a code, "joined" when the friend sat down. */
  state: "off" | "making" | "failed" | "ready" | "joined";
  partner: string | null;
  copied: boolean;
  copy: () => void;
  send: () => void;
  retry: () => void;
  /** Close the waiting table (Play, Same device). */
  drop: () => void;
};

/**
 * `on`: the start screen is showing (and no other table is in use). `seats`: the table's size (2 for duels; bigger games
 * start when the host says so, but here the table starts as soon as `seats` people are in). `name`: the game's name for the
 * share sheet.
 */
export function useFriendCode({ table, locale, on, seats = 2, options, name, onJoined }: { table: TableApi; locale: Locale; on: boolean; seats?: number; options?: TableOptions; name: string; onJoined: () => void }): FriendCode {
  const w = FRIEND_WORDS[locale];
  const made = useRef(false);
  /** The same as `made`, for rendering. */
  const [madeS, setMadeS] = useState(false);
  const [asked, setAsked] = useState(false);
  const [copied, setCopied] = useState(false);
  const view = table.view;
  const mine = madeS && !!view && view.invite;
  const partner = mine && view ? (view.seats.find((p, i) => i !== view.you && p && !p.bot)?.name ?? null) : null;
  const joined = mine && view?.status === "playing";

  const make = () => {
    // a link or typed code that just failed to seat this page (the game went back to this screen): say why before the
    // problem is cleared, or the person sees their own start screen again and thinks the code did nothing
    const why = table.problem;
    if (why && why !== "unavailable") {
      const note: TableNote = { kind: "cant", name: "", code: "", game: "", host: false, back: false, problem: why };
      window.dispatchEvent(new CustomEvent("gl-table-note", { detail: note }));
    }
    made.current = true;
    setMadeS(true);
    setAsked(true);
    table.setProblem(null);
    table.ready(seats, options);
  };
  const drop = () => {
    if (made.current && (table.view || table.phase !== "idle")) table.leave();
    made.current = false;
    setMadeS(false);
    setAsked(false);
  };

  // the table as the start screen shows (not for crawlers, not when this page already sits at one)
  useEffect(() => {
    if (!on || made.current || table.phase !== "idle" || table.view || table.available === false) return;
    if (BOT.test(navigator.userAgent)) return;
    // the page was opened from a table's link: the game joins that table (the start screen shows for a moment before the
    // link is read, and a table made here would race the join)
    const q = new URLSearchParams(window.location.search);
    if (q.has("table") || q.has("play")) return;
    make();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on, table.phase, table.available]);

  // options picked while it waits go to the table
  const optKey = JSON.stringify(options ?? {});
  const sent = useRef(optKey);
  useEffect(() => {
    if (!mine || view?.status !== "waiting" || sent.current === optKey) return;
    sent.current = optKey;
    table.setOptions(options ?? {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [optKey, view?.status, mine]);

  // a different number of seats picked while it waits: a fresh table of that size (a table's size is set when it's made)
  const seatsMade = useRef(seats);
  useEffect(() => {
    if (seatsMade.current === seats) return;
    seatsMade.current = seats;
    if (!on || !made.current || joined) return;
    drop();
    setTimeout(make, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seats]);

  // a table left waiting too long (or closed under us) is swapped for a fresh one, so the code on screen always works
  const code = madeS ? table.code : null;
  const gone = mine && !!view && view.status !== "waiting" && view.status !== "playing";
  useEffect(() => {
    if (!on || !code || joined) return;
    if (gone) {
      drop();
      setTimeout(make, 0);
      return;
    }
    const id = setTimeout(() => {
      drop();
      setTimeout(make, 0);
    }, REMAKE_MS);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on, code, gone, joined]);

  // the friend is here: a moment to say so, then the game takes over
  useEffect(() => {
    if (!joined) return;
    const id = setTimeout(() => {
      made.current = false;
      setMadeS(false);
      onJoined();
    }, 900);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [joined]);

  const url = madeS ? table.inviteUrl : null;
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
    table.noteInvite();
    if (navigator.share) {
      try {
        await navigator.share({ title: name, text: w.share.replace("{g}", name), url });
        return;
      } catch (e) {
        if ((e as Error)?.name === "AbortError") return;
      }
    }
    void copy();
  };
  const failed = asked && !code && (table.problem !== null || table.available === false);
  const state: FriendCode["state"] = joined || partner ? "joined" : code ? "ready" : failed ? "failed" : asked ? "making" : "off";
  return {
    code,
    state,
    partner,
    copied,
    copy: () => void copy(),
    send: () => void send(),
    retry: () => {
      drop();
      setTimeout(make, 0);
    },
    drop,
  };
}
