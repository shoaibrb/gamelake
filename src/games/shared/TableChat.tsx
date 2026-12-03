"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { createPortal } from "react-dom";
import { useSwipeDown } from "@/lib/useSwipeDown";
import type { Locale } from "@/lib/i18n";
import { getAccount, api } from "@/lib/account";
import { SignUpSheet } from "@/components/SignUpSheet";
import dynamic from "next/dynamic";

const AgeCheck = dynamic(() => import("@/components/AgeCheck").then((m) => m.AgeCheck), { ssr: false });
const PlayerCard = dynamic(() => import("@/components/PlayerCard").then((m) => m.PlayerCard), { ssr: false });
import { chatStrings, muteReason } from "./chatStrings";
import { CHAT_MAX, metaOf, type ChatNote, type TableGame } from "./tableProtocol";
import type { TableApi } from "./useTable";
import c from "./tableChat.module.css";
import { chatOpen } from "./roomSlots";

const REASONS = ["rude", "sexual", "personal", "young", "spam", "other"] as const;
/** A mute this long is a ban (lifted only by a moderator). */
const BAN_S = 50 * 365 * 86400;
/** Games where talking is the game: on a wide screen their chat docks open beside the game, above Trending. */
const TALK_GAMES = new Set<string>(["hopsketch", "twotruths"]);
// io games (party rooms) keep their chat inside their own frame (2 Dec 2026)
const docks = (g: TableGame) => TALK_GAMES.has(g) || (!!metaOf(g).friendsOnly && !metaOf(g).dropIn);

/** The page's dock (GameView's side column) when it sits beside the game and the page isn't in full screen. */
function useDock(on: boolean): HTMLElement | null {
  const [el, setEl] = useState<HTMLElement | null>(null);
  useEffect(() => {
    if (!on) return;
    const check = () => {
      const d = document.getElementById("gl-chat-dock");
      const main = d?.closest("[data-game-layout]")?.firstElementChild as HTMLElement | null;
      // measure the side column itself: the dock is display:none while it's empty
      const col = d?.parentElement;
      const beside = !!col && !!main && col.getBoundingClientRect().left >= main.getBoundingClientRect().right;
      setEl(beside && !document.documentElement.classList.contains("gl-full") && window.innerWidth >= 1100 ? d : null);
    };
    check();
    window.addEventListener("resize", check);
    window.addEventListener("gl-relayout", check);
    const mo = new MutationObserver(check);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => {
      window.removeEventListener("resize", check);
      window.removeEventListener("gl-relayout", check);
      mo.disconnect();
    };
  }, [on]);
  return on ? el : null;
}

/** A phone: the chat opens as a bottom sheet instead of a panel over the game's corner. */
function usePhone(): boolean {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(max-width: 640px)");
    const f = () => setPhone(q.matches);
    f();
    q.addEventListener("change", f);
    return () => q.removeEventListener("change", f);
  }, []);
  return phone;
}

/**
 * Typed chat at a private table (Shoaib, 18 Nov 2026): signed-up players with 3 online games may type; guests see a
 * sign-up prompt; quick-match tables never show this (emotes only). The table filters every line; anyone can hide
 * someone's lines on their own screen or report them (a copy of the chat goes to Admin › Moderation).
 * Layout (Shoaib picked it, 18 Nov): one Chat button with an unread count beside the emote button; it opens a panel over
 * the game's corner on a computer and a bottom sheet on a phone, so the page never grows. Talk games (`docks`) open it
 * docked beside the game on wide screens. While it's shut, a new line pops up over the button for a few seconds.
 */
export function TableChat({
  table,
  locale,
  colors,
  inline,
  slot,
  bar,
  quick,
  short,
}: {
  table: TableApi;
  locale: Locale;
  colors: string[];
  inline?: boolean;
  /** A frame's own place for the chat beside the table (RoomFrame): it opens there on a computer, a sheet on a phone. */
  slot?: HTMLElement | null;
  /** The button sits in a frame's bar: an icon with this class, the unread count on its corner, no bubble over it. */
  bar?: string;
  /** io games: the game's quick lines (fixed phrases, `QUICK_LINES`), as chips over the box; quick lines in the list read in them. */
  quick?: readonly string[];
  /** io games: the phone sheet takes half the screen, so the field keeps playing above it. */
  short?: boolean;
}) {
  const t = chatStrings[locale];
  const v = table.view;
  // `inline`: always open inside a game's own sheet (Escape Room's full-screen stage hides the bar under the game)
  const dockGame = !!v && !inline && docks(v.game);
  const dock = useDock(dockGame);
  const phone = usePhone();
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<{ id: number; name: string; text: string } | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  /** The frame's colours, read off the bar button, for a sheet that lives under <body>. */
  const sheetLook = useRef<CSSProperties>({});
  useSwipeDown(panel, () => setOpen(false), open && phone && !dock);
  const [text, setText] = useState("");
  const [hidden, setHidden] = useState<Set<number>>(() => new Set());
  const [menu, setMenu] = useState<number | null>(null);
  const [reporting, setReporting] = useState<number | null>(null);
  const [reason, setReason] = useState<(typeof REASONS)[number]>("rude");
  const [signing, setSigning] = useState(false);
  const [other, setOther] = useState(false);
  const [appealing, setAppealing] = useState(false);
  const [appeal, setAppeal] = useState("");
  const [appealMsg, setAppealMsg] = useState("");
  const [seen, setSeen] = useState(0);
  const [closedDock, setClosedDock] = useState(false);
  const [aging, setAging] = useState(false);
  const [card, setCard] = useState<number | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const [squadTab, setSquadTab] = useState(false);
  const sq = v ? metaOf(v.game).squads : undefined;
  /** Squad games: the partner seats (people only) of my squad; the Squad tab shows only with one. */
  const mates = v && sq ? v.seats.map((p, i) => (p && !p.bot && i !== v.you && Math.floor(i / sq) === Math.floor(v.you / sq) ? i : -1)).filter((i) => i >= 0) : [];
  const squadOn = squadTab && mates.length > 0;
  const all = table.chat;
  const items = squadOn ? all.filter((m) => m.team !== undefined) : all;
  /** Docked, the chat is open unless you shut it. */
  const shown = inline || (dock ? !closedDock : open);
  /** A frame's slot beside the table, used instead of a panel over the corner on a computer. */
  const side = !dock && !inline && slot && !phone ? slot : null;
  useEffect(() => {
    if (!bar) return;
    chatOpen.now = shown;
    return () => {
      chatOpen.now = false;
    };
  }, [bar, shown]);

  useEffect(() => {
    const el = list.current;
    if (el && shown) el.scrollTop = el.scrollHeight;
    if (shown) setSeen(items.length);
  }, [items.length, shown]);

  // a line from someone else while the chat is shut: show it over the button for a few seconds
  const last = items[items.length - 1];
  const you = v?.you;
  useEffect(() => {
    if (!last || shown || last.seat === you || Date.now() - last.at > 10_000) return;
    setToast({ id: last.id, name: last.name, text: last.text });
    const id = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(id);
  }, [last, shown, you]);

  // a phone sheet: Escape closes, the page under it stays put
  useEffect(() => {
    if (!open || dock) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [open, dock]);

  // a note about your own message fades after a few seconds
  const note = table.chatNote;
  const { clearChatNote } = table;
  useEffect(() => {
    if (!note || note.n.k === "muted") return;
    const id = setTimeout(clearChatNote, 5000);
    return () => clearTimeout(id);
  }, [note, clearChatNote]);

  if (!v?.chat) return null;
  const gate = v.chat;
  const unread = Math.max(0, items.length - seen);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const s = text.trim();
    if (!s) return;
    table.sendChat(s.slice(0, CHAT_MAX), squadOn);
    setText("");
  };

  const noteText = (n: ChatNote) =>
    n.k === "blocked" ? (n.why === "rude" ? t.notSentRude : t.notSentSafety) : n.k === "muted" ? null : t[n.k];

  const when = (s: number) =>
    new Date(s * 1000).toLocaleString(locale, { weekday: "short", hour: "2-digit", minute: "2-digit", ...(s - Date.now() / 1000 > 6 * 86400 ? { day: "numeric", month: "short" } : {}) });

  const sendAppeal = async () => {
    const s = appeal.trim();
    if (!s || !gate.action) return;
    try {
      await api("chat/appeal", { method: "POST", body: { action: gate.action, text: s.slice(0, 500) } });
      setAppealMsg(t.appealSent);
      setAppealing(false);
    } catch (x) {
      setAppealMsg((x as { code?: string }).code === "already" ? t.appealDone : t.appealFail);
    }
  };

  const nameOf = (seat: number) => (seat === v.you ? t.you : (v.seats[seat]?.name ?? "…"));

  let foot: React.ReactNode;
  if (gate.can === "ok")
    foot = (
      <form className={c.form} onSubmit={submit}>
        <input
          className={c.input}
          value={text}
          maxLength={CHAT_MAX}
          placeholder={t.placeholder}
          aria-label={t.placeholder}
          enterKeyHint="send"
          autoComplete="off"
          onChange={(e) => setText(e.target.value)}
          // keys typed here belong to the chat, not the game under it
          onKeyDown={(e) => e.stopPropagation()}
          onKeyUp={(e) => e.stopPropagation()}
        />
        <button type="submit" className={c.send} disabled={!text.trim()}>
          {t.send}
        </button>
      </form>
    );
  else if (gate.can === "guest")
    foot = (
      <div className={c.gate}>
        <span>{other ? t.otherAccount : t.guest}</span>
        {!other && (
          <button type="button" className={c.send} onClick={() => setSigning(true)}>
            {t.signUp}
          </button>
        )}
      </div>
    );
  else if (gate.can === "new") foot = <div className={c.gate}>{t.newbie(gate.games ?? 0, 3)}</div>;
  else if (gate.can === "age")
    foot = (
      <div className={c.gate}>
        <span>{t.ageGate}</span>
        <button type="button" className={c.send} onClick={() => setAging(true)}>
          {t.ageGo}
        </button>
      </div>
    );
  else if (gate.can === "young") foot = <div className={c.gate}>{t.young}</div>;
  else {
    const until = gate.until ?? 0;
    const held = gate.reason === "auto:reports" && until - Date.now() / 1000 > BAN_S;
    const banned = !held && until - Date.now() / 1000 > BAN_S;
    foot = (
      <div className={c.muted}>
        <p>
          <b>{held ? t.heldMute : banned ? t.banned : t.mutedUntil(when(until))}</b>
          {gate.reason && (
            <span>
              {" "}
              {t.why} {muteReason(t, gate.reason)}
            </span>
          )}
        </p>
        {appealMsg && <p role="status">{appealMsg}</p>}
        {!appealMsg && gate.action && !appealing && (
          <button type="button" className={c.link} onClick={() => setAppealing(true)}>
            {t.appeal}
          </button>
        )}
        {appealing && (
          <div className={c.appeal}>
            <label>
              <span>{t.appealHint}</span>
              <textarea value={appeal} maxLength={500} rows={3} onChange={(e) => setAppeal(e.target.value)} onKeyDown={(e) => e.stopPropagation()} />
            </label>
            <div className={c.row}>
              <button type="button" className={c.send} disabled={!appeal.trim()} onClick={() => void sendAppeal()}>
                {t.appealSend}
              </button>
              <button type="button" className={c.link} onClick={() => setAppealing(false)}>
                {t.cancel}
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  const n = note && note.n.k !== "muted" ? noteText(note.n) : null;

  const toggle = (e: { currentTarget: HTMLElement }) => {
    if (bar) {
      // The frame's chat slot carries the colours the chat has beside the table on a computer; the sheet takes the
      // same ones (30 Nov 2026: read off the bar button alone, Go, Shogi, Janggi and Gomoku got the site's navy, a
      // dark ✕, unreadable lines and a lime Send). The button is the fallback for frames without a slot.
      const cs = getComputedStyle(slot ?? e.currentTarget);
      const btn = slot ? getComputedStyle(e.currentTarget) : cs;
      const look: Record<string, string> = {};
      for (const k of ["--chat-bg", "--surface-raised", "--surface", "--ink", "--ink-muted", "--splash", "--on-splash", "--line", "--font-sans", "--chat-line-bg", "--chat-line-ink", "--chat-mine-bg", "--chat-mine-ink", "--chat-input-bg", "--chat-input-ink"]) {
        const val = cs.getPropertyValue(k).trim() || btn.getPropertyValue(k).trim();
        if (val) look[k] = val;
      }
      // Send, Sign up and your own lines take the frame's accent, as in the panel beside the table on a computer
      const accent = cs.getPropertyValue("--accent").trim() || look["--splash"];
      if (accent) look["--accent"] = accent;
      sheetLook.current = look as CSSProperties;
    }
    if (dock) setClosedDock((x) => !x);
    else setOpen((x) => !x);
    setToast(null);
  };
  const close = () => (dock ? setClosedDock(true) : setOpen(false));

  /** Who else is at the table, for the panel's title line. */
  const others = v.seats
    .map((p, i) => (p && i !== v.you && !p.bot ? p.name : null))
    .filter(Boolean)
    .join(", ");
  const box = (
    <section ref={panel} className={`${c.panel} ${dock ? c.docked : ""} ${side ? c.slotted : ""} ${bar && !side && !dock ? c.drop : ""} ${inline ? c.inline : ""} ${short ? c.short : ""}`} aria-label={t.title} role={dock || inline ? undefined : "dialog"}>
      {phone && !dock && !inline && !side && <span className={c.grab} aria-hidden="true" />}
      {!inline && (
      <div className={c.head}>
        <b>{t.title}</b>
        <span className={c.who}>{others}</span>
        <button type="button" className={c.x} aria-label={t.hide} onClick={close}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
      )}
      {mates.length > 0 && (
        <div className={c.tabs} role="tablist" aria-label={t.whoSees}>
          <button type="button" role="tab" aria-selected={!squadOn} className={c.tab} onClick={() => setSquadTab(false)}>
            {t.room}
          </button>
          <button type="button" role="tab" aria-selected={squadOn} className={c.tab} onClick={() => setSquadTab(true)}>
            {t.squad} · {mates.map((i) => v.seats[i]?.name).join(", ")}
          </button>
        </div>
      )}
          <div className={c.list} ref={list} role="log" aria-live="polite">
            {items.length === 0 && <p className={c.empty}>{t.empty}</p>}
            {items.map((m) => {
              const mine = m.seat === v.you;
              const hide = hidden.has(m.seat) && !mine;
              return (
                <p key={m.id} className={`${c.line} ${mine ? c.mine : ""}`}>
                  {mine ? (
                    <b style={{ color: colors[m.seat % colors.length] }}>{t.you}</b>
                  ) : (
                    <button type="button" className={c.name} style={{ color: colors[m.seat % colors.length] }} aria-expanded={menu === m.seat} onClick={() => setMenu(menu === m.seat ? null : m.seat)}>
                      {m.name}
                    </button>
                  )}
                  {m.team !== undefined && !squadOn && <i className={c.teamTag}>{t.squad}</i>}
                  <span className={hide ? c.hiddenText : m.q !== undefined ? c.quickText : undefined}>{hide ? t.hidden : m.q !== undefined ? (quick?.[m.q] ?? "") : m.text}</span>
                </p>
              );
            })}
          </div>
          {menu !== null && reporting === null && (
            <div className={c.menu}>
              {v.seats[menu]?.id && getAccount()?.user.username ? (
                <button type="button" className={c.name} onClick={() => setCard(menu)}>
                  <b>{nameOf(menu)}</b> ›
                </button>
              ) : (
                <b>{nameOf(menu)}</b>
              )}
              <button
                type="button"
                className={c.pill}
                onClick={() => {
                  setHidden((h) => {
                    const x = new Set(h);
                    if (x.has(menu)) x.delete(menu);
                    else x.add(menu);
                    return x;
                  });
                  setMenu(null);
                }}
              >
                {hidden.has(menu) ? t.showThem : t.hideThem}
              </button>
              {gate.can !== "guest" && (
                <button type="button" className={`${c.pill} ${c.warn}`} onClick={() => setReporting(menu)}>
                  {t.report}
                </button>
              )}
              <button type="button" className={c.link} onClick={() => setMenu(null)}>
                {t.cancel}
              </button>
            </div>
          )}
          {reporting !== null && (
            <div className={c.report}>
              <b>{t.reportWho(nameOf(reporting))}</b>
              <div className={c.reasons} role="radiogroup">
                {REASONS.map((r) => (
                  <label key={r} className={c.reason}>
                    <input type="radio" name="gl-chat-reason" checked={reason === r} onChange={() => setReason(r)} />
                    <span>{t.reasons[r]}</span>
                  </label>
                ))}
              </div>
              <div className={c.row}>
                <button
                  type="button"
                  className={`${c.send} ${c.warnBtn}`}
                  onClick={() => {
                    table.report(reporting, reason);
                    setReporting(null);
                    setMenu(null);
                  }}
                >
                  {t.reportSend}
                </button>
                <button
                  type="button"
                  className={c.link}
                  onClick={() => {
                    setReporting(null);
                    setMenu(null);
                  }}
                >
                  {t.cancel}
                </button>
              </div>
            </div>
          )}
          {n && (
            <p className={c.note} role="status">
              {n}
            </p>
          )}
          {quick && quick.length > 0 && (
            <div className={c.quick} role="group" aria-label={t.quickLines}>
              {quick.map((q, i) => (
                <button key={i} type="button" className={c.chip} onClick={() => table.send({ t: "quick", q: i })}>
                  {q}
                </button>
              ))}
            </div>
          )}
          {foot}
          <p className={c.rules}>{t.rules}</p>
    </section>
  );

  const signSheet = signing && (
    <SignUpSheet
      locale={locale}
      open={signing}
      onClose={() => setSigning(false)}
      onDone={() => {
        setSigning(false);
        const me = getAccount();
        const at = v.seats[v.you]?.id;
        // signing up keeps the same account: sit down again as it. Signing in to another one can't take this seat.
        if (me && (!at || me.user.id === at)) table.rejoin();
        else setOther(true);
      }}
    />
  );

  const extra = (
    <>
      {signSheet}
      {aging && (
        <AgeCheck
          locale={locale}
          open
          onClose={() => setAging(false)}
          // the table reads the answer from the account when it seats us again
          onDone={(a) => a && table.rejoin()}
        />
      )}
      {card !== null && (
        <PlayerCard
          locale={locale}
          id={v.seats[card]?.id ?? null}
          onClose={() => {
            setCard(null);
            setMenu(null);
          }}
          onReport={gate.can !== "guest" ? () => setReporting(card) : undefined}
        />
      )}
    </>
  );

  if (inline)
    return (
      <>
        {box}
        {extra}
      </>
    );

  return (
    <>
      <button
        type="button"
        className={bar ? `${bar} ${c.barBtn}` : `${c.btn} ${shown ? c.on : ""}`}
        aria-label={!shown && unread > 0 ? `${t.title} (${unread})` : t.title}
        title={bar ? t.title : undefined}
        aria-expanded={shown}
        data-on={bar && shown ? "" : undefined}
        onClick={toggle}
      >
        <svg width={bar ? 20 : 18} height={bar ? 20 : 18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12z" />
        </svg>
        {!bar && <span>{t.title}</span>}
        {!shown && unread > 0 && (
          <span className={`${c.badge} ${bar ? c.corner : ""}`} aria-hidden="true">
            {unread}
          </span>
        )}
      </button>
      {toast && !shown && !bar && (
        <p key={toast.id} className={c.toast} role="status">
          <b>{toast.name}</b> {hidden.has(items[items.length - 1]?.seat ?? -1) ? t.hidden : toast.text}
        </p>
      )}
      {shown && dock && createPortal(box, dock)}
      {shown && side && createPortal(box, side)}
      {shown && !dock && !side && !(bar && phone) && (
        <>
          {phone && <div className={c.scrim} onClick={() => setOpen(false)} aria-hidden="true" />}
          {box}
        </>
      )}
      {/* a frame's bar sits inside the game's scaled box, which would trap a fixed sheet: on a phone it goes to <body>
          in the frame's own colours */}
      {shown && bar && phone && !dock &&
        createPortal(
          <div style={sheetLook.current}>
            <div className={c.scrim} onClick={() => setOpen(false)} aria-hidden="true" />
            {box}
          </div>,
          document.body,
        )}
      {extra}
    </>
  );
}
