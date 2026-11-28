"use client";

// Street Football (playtest): a 1v1 kickabout in a warehouse, against Hops, two players on one keyboard, or a friend online.
// The 3D game (play/game.js) mounts into a plain element after the start card is on screen (speed budgets): Kick off fills with
// what has arrived and a press before it's ready is kept. The friend's code is made the moment the card shows (Shoaib, 28 Nov
// 2026: "code should be generated on game open"); when the friend opens the link the match starts on both screens.
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard, type EndParts } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { loadProfile, type Profile } from "../shared/profile";
import { useTable } from "../shared/useTable";
import { useOnlineRound } from "../shared/useOnlineRound";
import { toggleFull, useFull, useFullHeight, useSideways, useUprightPhone } from "../shared/edgeFrame";
import { AudioMenu } from "../shared/AudioMenu";
import { HopChip } from "../shared/HopChip";
import { useLoadProgress } from "../shared/loadProgress";
import { saveTier, tierFor, type Tier } from "../shared/gpuTier";
import { finishVs } from "../shared/vs";
import { MenuClose, useBlockGameKeys } from "../shared/MenuClose";
import { TurnSideways, lockLandscape } from "../shared/TurnSideways";
import { addFontCss } from "../shared/fontLink";
import { unlock } from "../shared/sfx";
import { TEXT, fill } from "./strings";
import s from "./street.module.css";

type Api = {
  start: (o: Record<string, unknown>) => void;
  menu: () => void;
  pause: (b: boolean) => void;
  live: (d: unknown) => void;
  destroy: () => void;
  readonly running: boolean;
  readonly score: number[];
};
type Ended = { score: number[]; winner: number; who: number; diff: number; len: number; stats: Stats; stats2: Stats };
type Stats = { s: number; h: number; p: number; t: number };

const ART = ["/streetfootball/court.glb", "/streetfootball/player.glb", "/streetfootball/ball.glb", "/streetfootball/back.webp", "/streetfootball/floor.webp"];
const LENS = [90, 150, 0];
const DIFF_MODE = ["easy", "medium", "hard"] as const;
/** Crawlers and page checkers run the page too: they get a button instead of a table each. */
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|pagespeed/i;
/** A waiting table closes an hour after it is made: swap it for a fresh one before then. */
const REMAKE_MS = 50 * 60 * 1000;

export function StreetFootball({ locale }: { locale: Locale }) {
  const t = TEXT[locale];
  const boxRef = useRef<HTMLDivElement | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const api = useRef<Api | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [queued, setQueued] = useState(false);
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [peek, setPeek] = useState(false);
  const [diff, setDiff] = useState(1);
  const [len, setLen] = useState(0);
  const [two, setTwo] = useState(false);
  const [online, setOnline] = useState(false);
  const [slots, setSlots] = useState<{ hop: HTMLElement | null; audio: HTMLElement | null }>({ hop: null, audio: null });
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const ended = useRef<Ended | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const cardRef = useRef<HTMLDivElement | null>(null);
  const full = useFull();
  const fullRef = useRef(full);
  fullRef.current = full;
  const { touch } = useSideways();
  const upright = useUprightPhone();
  const fullH = useFullHeight(boxRef, full);
  const progress = useLoadProgress({ game: "streetfootball", files: ART, on: !ready });

  useEffect(() => {
    addFontCss("/fonts/rooftop.css");
    setProfile(loadProfile());
    try {
      const raw = JSON.parse(localStorage.getItem("gl-streetfootball-pick") || "{}") as { d?: number; l?: number };
      if (raw.d === 0 || raw.d === 1 || raw.d === 2) setDiff(raw.d);
      if (raw.l === 0 || raw.l === 1 || raw.l === 2) setLen(raw.l);
    } catch {
      /* private mode */
    }
  }, []);

  const table = useTable({ game: "streetfootball", locale, onLive: (d) => api.current?.live(d) });
  const tableRef = useRef(table);
  tableRef.current = table;
  const round = useOnlineRound({
    table,
    locale,
    game: "streetfootball",
    active: online,
    profile,
    setProfile,
    setEnd,
    narrate: false,
    say: (m, text) => {
      setMood(m);
      setQuip(text);
    },
  });

  // the 3D game: mounted once, after the start card is on screen
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let gone = false;
    let made: Api | null = null;
    const coarse = matchMedia("(pointer: coarse)").matches;
    const tier: Tier = tierFor("gl-streetfootball-q", coarse);
    import("./play/game")
      .then(({ mountStreet }) => {
        if (gone) return;
        made = mountStreet(el, {
          t,
          tier,
          touch: coarse,
          ready: () => {
            setReady(true);
            setSlots({ hop: el.querySelector<HTMLElement>('[data-sf="hop"]'), audio: el.querySelector<HTMLElement>('[data-sf="audio"]') });
          },
          failed: () => setFailed(true),
          send: (d: unknown) => tableRef.current.send({ t: "live", d }),
          full: () => toggleFull(fullRef.current, coarse, "landscape"),
          menu: () => {
            if (onlineRef.current) return;
            made?.pause(true);
            setPeek(true);
          },
          ended: (info: Ended) => endedRef.current(info),
          slow: () => saveTier("gl-streetfootball-q", Math.max(0, tier - 1) as Tier),
        }) as Api;
        api.current = made;
      })
      .catch(() => setFailed(true));
    return () => {
      gone = true;
      made?.destroy();
      api.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const onlineRef = useRef(online);
  onlineRef.current = online;

  const kickOffLocal = (who: 1 | 2) => {
    unlock();
    // phones play in full screen on their side: the page box is too small for the court and the thumb pads
    if (touch && !fullRef.current) toggleFull(false, true, "landscape");
    else if (touch) lockLandscape();
    try {
      localStorage.setItem("gl-streetfootball-pick", JSON.stringify({ d: diff, l: len }));
    } catch {
      /* private mode */
    }
    setPeek(false);
    api.current?.pause(false);
    setEnd(null);
    setTwo(who === 2);
    setPhase("play");
    if (ready && api.current) api.current.start({ diff, len: LENS[len], who, role: "local" });
    else setQueued(true);
  };
  // a press before the court was in: kick off as soon as it is
  useEffect(() => {
    if (ready && queued && api.current) {
      setQueued(false);
      api.current.start({ diff, len: LENS[len], who: two ? 2 : 1, role: "local" });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, queued]);

  const toMenu = () => {
    setPeek(false);
    setEnd(null);
    setPhase("menu");
    api.current?.pause(false);
    api.current?.menu();
  };
  const toMenuRef = useRef(toMenu);
  toMenuRef.current = toMenu;
  const endedRef = useRef<(i: Ended) => void>(() => {});
  endedRef.current = (info: Ended) => {
    ended.current = info;
    const won = info.winner === 0, drew = info.winner < 0;
    const mode = info.who === 2 ? "2p" : DIFF_MODE[info.diff];
    const r = finishVs("streetfootball", mode, drew ? "draw" : won ? "won" : "lost", profile);
    setProfile(r.profile);
    const title = drew ? t.draw : info.who === 2 ? (won ? t.p1Wins : t.p2Wins) : won ? t.youWin : t.hopsWins;
    setEnd({
      result: drew ? "draw" : won || info.who === 2 ? "won" : "lost",
      title,
      body: `${info.score[0]} – ${info.score[1]}`,
      cells: [
        { label: t.shots, value: String(info.stats.s) },
        { label: t.headers, value: String(info.stats.h) },
        { label: t.supers, value: String(info.stats.p) },
        { label: t.slides, value: String(info.stats.t) },
      ],
      xp: r.xp,
      hats: r.hats,
      leveled: r.leveled,
      primary: { label: t.rematch, onClick: () => kickOffLocal(info.who === 2 ? 2 : 1) },
      secondary: { label: t.menu, onClick: () => toMenuRef.current() },
    });
  };

  const closePeek = () => {
    setPeek(false);
    api.current?.pause(false);
  };
  useBlockGameKeys(peek, cardRef);

  // ---------- the friend's table: made as the card shows, a fresh one before the hour runs out
  const made = useRef(false);
  const [asked, setAsked] = useState(false);
  const [copied, setCopied] = useState(false);
  const makeTable = () => {
    made.current = true;
    setAsked(true);
    table.setProblem(null);
    table.ready(2);
  };
  useEffect(() => {
    // a friend's link (/t/<code> → ?table=<code>): join it instead of making one
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      made.current = true;
      void table.join(code.toUpperCase());
      return;
    }
    if (BOT.test(navigator.userAgent)) return;
    makeTable();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const view = table.view;
  const tableCode = table.code;
  const gone = !!view && view.status !== "waiting" && view.status !== "playing" && view.status !== "over";
  useEffect(() => {
    if (!tableCode || online) return;
    if (gone) {
      table.leave();
      const id = setTimeout(makeTable, 0);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => {
      table.leave();
      setTimeout(makeTable, 0);
    }, REMAKE_MS);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tableCode, gone, online]);

  // the friend sat down (or we joined theirs): the match starts on both screens
  const people = view ? view.seats.filter((p) => p && !p.bot).length : 0;
  const playingOnline = !!view && view.status === "playing" && people >= 2;
  const roundNo = view?.round ?? 0;
  useEffect(() => {
    if (!playingOnline || !ready || !api.current || !view) return;
    setOnline(true);
    setEnd(null);
    setPeek(false);
    setPhase("play");
    if (touch) lockLandscape();
    const me = view.you;
    const names = [0, 1].map((i) => (i === me ? t.you : view.seats[i]?.name || t.p2));
    api.current.start({ role: me === 0 ? "host" : "guest", len: 90, diff: 1, who: 1, names });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playingOnline, ready, roundNo]);
  // the online match is over and the table was left (Leave on the end card, or the friend went): back to the start card
  useEffect(() => {
    if (online && !view && table.phase === "idle") {
      setOnline(false);
      made.current = false;
      toMenu();
      setTimeout(makeTable, 0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, view, table.phase]);
  const leaveOnline = () => {
    table.leave();
    setOnline(false);
    made.current = false;
    toMenu();
    setTimeout(makeTable, 0);
  };
  // online, Menu leaves the table (the match can't wait)
  useEffect(() => {
    if (!online) return;
    const el = rootRef.current?.querySelector('[data-sf="menu"]');
    if (!el) return;
    const fn = () => leaveOnline();
    el.addEventListener("click", fn);
    return () => el.removeEventListener("click", fn);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, ready]);

  const url = table.inviteUrl;
  const code = table.code;
  const friendName = view ? view.seats.find((p, i) => i !== view.you && p && !p.bot)?.name ?? null : null;
  const tableFailed = asked && !code && (table.problem !== null || table.available === false);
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
  const share = async () => {
    unlock();
    if (!url) return;
    table.noteInvite();
    if (navigator.share) {
      try {
        await navigator.share({ title: t.title, text: t.shareText, url });
        return;
      } catch (e) {
        if ((e as Error)?.name === "AbortError") return;
      }
    }
    void copy();
  };

  const pct = progress == null ? 0 : Math.round(progress * 100);
  const showStart = (phase === "menu" || peek) && !end && !online;

  const friendBox = (
    <section className={s.friend} aria-label={t.friend}>
      <b>{t.friend}</b>
      {friendName && view?.status !== "playing" ? (
        <p role="status">{fill(t.arrived, { n: friendName })}</p>
      ) : code && url ? (
        <>
          <p>{t.friendSub}</p>
          <div className={s.code}>
            <span aria-label={code}>{`${code.slice(0, 3)} ${code.slice(3)}`}</span>
            <button type="button" className={s.small} onClick={copy} aria-live="polite">
              {copied ? t.copied : t.copy}
            </button>
            <button type="button" className={`${s.small} ${s.sun}`} onClick={share}>
              {t.share}
            </button>
          </div>
          <p className={s.wait}>
            <i aria-hidden="true" />
            {t.waiting}
          </p>
        </>
      ) : tableFailed ? (
        <div className={s.code}>
          <p className={s.fail}>{t.noTable}</p>
          <button type="button" className={s.small} onClick={makeTable}>
            {t.retry}
          </button>
        </div>
      ) : asked ? (
        <p className={s.wait}>
          <i aria-hidden="true" />
          {t.making}
        </p>
      ) : (
        <button type="button" className={`${s.small} ${s.sun}`} onClick={makeTable}>
          {t.getCode}
        </button>
      )}
    </section>
  );

  return (
    <GameShell
      locale={locale}
      scene="streetfootball"
      modes={[{ id: "play", label: t.title }]}
      mode="play"
      onMode={() => {}}
      hideModes
      stats={null}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={end}
      endSkin={(parts) =>
        fullTime(
          parts,
          online ? null : ended.current,
          t,
          online && view ? { score: api.current?.score ?? [0, 0], names: [0, 1].map((i) => (i === view.you ? t.you : view.seats[i]?.name || t.p2)) } : null,
        )
      }
      help={t.controls}
      lesson={null}
      teach={null}
      edge
      noCoach
      noAudio
      hopInside
      look={s.look}
    >
      <div
        ref={boxRef}
        className={s.box}
        data-gl-whole={full || undefined}
        style={full && fullH ? { height: fullH } : undefined}
        onContextMenu={(e) => e.preventDefault()}
      >
        <div ref={rootRef} className={s.root} />
        {slots.hop && createPortal(<HopChip quiet className={s.hop} />, slots.hop)}
        {slots.audio && createPortal(<AudioMenu locale={locale} className="ib" track={t.track} />, slots.audio)}
        {showStart && (
          <div className={s.layer}>
            <div className={s.card} ref={cardRef}>
              {peek && <MenuClose locale={locale} onClose={closePeek} />}
              <span className={s.kicker}>{t.street}</span>
              <h1>{t.title}</h1>
              <p>{t.tagline}</p>
              <div>
                <div className={s.lab}>{t.howHard}</div>
                <div className={s.seg}>
                  {t.levels.map(([name, sub], i) => (
                    <button key={name} type="button" aria-pressed={diff === i} onClick={() => setDiff(i)}>
                      {name}
                      <small>{sub}</small>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <div className={s.lab}>{t.match}</div>
                <div className={s.seg}>
                  {t.lens.map((name, i) => (
                    <button key={name} type="button" aria-pressed={len === i} onClick={() => setLen(i)}>
                      {name}
                    </button>
                  ))}
                </div>
              </div>
              <button
                type="button"
                className={s.go}
                data-gl-play=""
                data-loading={!ready || undefined}
                style={{ ["--p" as string]: ready ? 1 : pct / 100 }}
                onClick={() => kickOffLocal(1)}
                disabled={failed}
              >
                <span>{!ready && queued ? `${t.loading} ${pct}%` : `${t.play} · ${t.vsHops}`}</span>
              </button>
              {!touch && (
                <button type="button" className={s.side} onClick={() => kickOffLocal(2)} disabled={failed}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="8" cy="8" r="3" />
                    <circle cx="16" cy="8" r="3" />
                    <path d="M3 19c0-3 2.2-5 5-5s5 2 5 5M11 19c0-3 2.2-5 5-5s5 2 5 5" />
                  </svg>
                  <span>
                    <b>{t.twoKb}</b>
                    <small>{t.twoKbSub}</small>
                  </span>
                </button>
              )}
              {friendBox}
              {failed ? <p className={s.fail}>{t.loadFail}</p> : <p className={s.ctl}>{t.controls}</p>}
            </div>
          </div>
        )}
      </div>
      {touch && upright && (phase === "play" || online) && (
        <TurnSideways locale={locale} name={t.title} waits={!online} look={{ bg: "#0b1620", ink: "#f7f5ef", card: "#10202e", line: "#ffc531" }} />
      )}
    </GameShell>
  );
}

/** Full time: the scoreboard, the numbers, XP and the buttons, on chalk-white paper. */
function fullTime(parts: EndParts, info: Ended | null, t: (typeof TEXT)["en"], ol: { score: number[]; names: string[] } | null): ReactNode {
  const { end } = parts;
  const names = ol ? ol.names : info?.who === 2 ? [t.p1, t.p2] : [t.you, t.hops];
  const board = ol ? ol.score : info?.score;
  return (
    <div className={s.end}>
      <div className={s.ft}>{t.fullTime}</div>
      {board && (
        <div className={s.sc}>
          <div className={s.ea}>{names[0]}</div>
          <div className={s.n}>
            {board[0]} – {board[1]}
          </div>
          <div className={s.eb}>{names[1]}</div>
        </div>
      )}
      <div className={s.body}>
        <h2>{end.title}</h2>
        {!info && end.body && <p>{end.body}</p>}
        {!ol && end.cells.length > 0 && (
          <div className={s.stats}>
            {end.cells.slice(0, 4).map((c) => (
              <div key={c.label}>
                <b>{c.value}</b>
                {c.label}
              </div>
            ))}
          </div>
        )}
        <div className={s.extra}>
          {parts.badges}
          {parts.rewards}
        </div>
        <div className={s.row}>
          <button type="button" className={s.go} onClick={end.primary.onClick} autoFocus>
            {end.primary.label}
          </button>
          {end.secondary && (
            <button type="button" className={s.ghost} onClick={end.secondary.onClick}>
              {end.secondary.label}
            </button>
          )}
          {parts.share}
        </div>
        {parts.foot}
      </div>
    </div>
  );
}
