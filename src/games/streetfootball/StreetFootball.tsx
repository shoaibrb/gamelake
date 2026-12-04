"use client";

// Street Football (playtest): a 1v1 kickabout in a warehouse. Play finds you an opponent (a rival played by Hops' brain who looks like
// any other player: Shoaib, 29 Nov 2026, "a new bot disguised as a player unless the player rematches them"); wins count on the Online
// board. A friend plays you online through the link that's ready the moment the page opens. No same-device play and no difficulty
// (Shoaib: "impossible on phone", "just straight play"). The floating HUD follows Rooftop Scramble and Ragdoll Ruckus: no bar, no side
// panel, everything over the court (approved mockup, 29 Nov 2026).
// The 3D game (play/game.js) mounts into a plain element after the start screen is on screen (speed budgets); Play fills with what
// has arrived, and "Finding your opponent…" covers whatever is still loading.
import { useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { Locale } from "@/lib/i18n";
import { getAccount } from "@/lib/account";
import { GameShell, type EndCard, type EndParts } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { loadProfile, type Profile } from "../shared/profile";
import { useTable } from "../shared/useTable";
import { useOnlineRound } from "../shared/useOnlineRound";
import { toggleFull, useFull, useFullHeight, useSideways, useUprightPhone } from "../shared/edgeFrame";
import { AudioMenu } from "../shared/AudioMenu";
import { useLoadProgress } from "../shared/loadProgress";
import { saveTier, tierFor, type Tier } from "../shared/gpuTier";
import { finishVs } from "../shared/vs";
import { MenuClose, useBlockGameKeys } from "../shared/MenuClose";
import { TurnSideways, lockLandscape } from "../shared/TurnSideways";
import { addFontCss } from "../shared/fontLink";
import { unlock } from "../shared/sfx";
import { TEXT, fill } from "./strings";
import { findMs, type Rival, matchRival, rivalBadge } from "./rivals";
import { useEmbed } from "../shared/EmbedContext";
import s from "./street.module.css";
import { byBand } from "../shared/rivalSkill";

type Api = {
  start: (o: Record<string, unknown>) => void;
  menu: () => void;
  pause: (b: boolean) => void;
  live: (d: unknown) => void;
  destroy: () => void;
  readonly running: boolean;
  readonly score: number[];
};
type Stats = { s: number; h: number; p: number; t: number };
type Ended = { score: number[]; winner: number; stats: Stats; stats2: Stats };

const ART = ["/streetfootball/court.glb", "/streetfootball/player.glb", "/streetfootball/ball.glb", "/streetfootball/back.webp", "/streetfootball/floor.webp"];
/** Crawlers and page checkers run the page too: they get a button instead of a table each. */
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|pagespeed/i;
/** A waiting table closes an hour after it is made: swap it for a fresh one before then. */
const REMAKE_MS = 50 * 60 * 1000;
/** "Opponent found" stays up this long before the kick-off. */
const FOUND_MS = 1300;

export function StreetFootball({ locale }: { locale: Locale }) {
  const embedded = !!useEmbed();
  const t = TEXT[locale];
  const boxRef = useRef<HTMLDivElement | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const api = useRef<Api | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [phase, setPhase] = useState<"menu" | "finding" | "found" | "play">("menu");
  const [peek, setPeek] = useState(false);
  const [ctl, setCtl] = useState(false);
  const [rival, setRival] = useState<Rival | null>(null);
  const [online, setOnline] = useState(false);
  const [slots, setSlots] = useState<{ audio: HTMLElement | null }>({ audio: null });
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const ended = useRef<Ended | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const cardRef = useRef<HTMLDivElement | null>(null);
  // the friend ticket sits under the HUD's round buttons, measured (they grow with the court, the start screen with the box):
  // 4 Dec 2026 they covered its Send on a phone on its side
  useEffect(() => {
    const box = boxRef.current, root = rootRef.current;
    if (!box || !root) return;
    let tr: Element | null = null;
    const place = () => {
      tr ??= root.querySelector(".tr");
      if (!tr) return;
      const b = box.getBoundingClientRect(), r = tr.getBoundingClientRect();
      if (r.height) box.style.setProperty("--trb", `${Math.round(r.bottom - b.top + 8)}px`);
    };
    const ro = new ResizeObserver(place);
    ro.observe(box);
    const mo = new MutationObserver(() => {
      if (!tr && root.querySelector(".tr")) {
        place();
        if (tr) ro.observe(tr);
      }
    });
    mo.observe(root, { childList: true, subtree: true });
    place();
    if (tr) ro.observe(tr);
    return () => {
      ro.disconnect();
      mo.disconnect();
    };
  }, []);
  const full = useFull();
  const fullRef = useRef(full);
  fullRef.current = full;
  const { touch } = useSideways();
  const upright = useUprightPhone();
  const fullH = useFullHeight(boxRef, full);
  const progress = useLoadProgress({ game: "streetfootball", files: ART, on: !ready });
  const timers = useRef<number[]>([]);
  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => {
    addFontCss("/fonts/rooftop.css");
    setProfile(loadProfile());
    return clearTimers;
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
  void round;

  // the 3D game: mounted once, after the start screen is on screen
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
            setSlots({ audio: el.querySelector<HTMLElement>('[data-sf="audio"]') });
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
  // the HUD's full-screen button says whether it leaves or enters
  useEffect(() => {
    rootRef.current?.querySelector('[data-sf="full"]')?.setAttribute("aria-pressed", full ? "true" : "false");
  }, [full, ready]);
  const onlineRef = useRef(online);
  onlineRef.current = online;

  /** Phones play in full screen on their side: the page box is too small for the court and the thumb pads. */
  const goFull = () => {
    unlock();
    if (touch && !fullRef.current) toggleFull(false, true, "landscape");
    else if (touch) lockLandscape();
  };
  const begin = (r: Rival) => {
    clearTimers();
    setPeek(false);
    setEnd(null);
    setPhase("play");
    api.current?.pause(false);
    api.current?.start({ role: "local", diff: byBand(r.level, [0, 0.5, 1, 1.5, 2]), len: 90, names: [t.you, r.name], flags: [null, r.cc] });
  };
  // Play: a new opponent every time (a rematch keeps the one you just played)
  const play = () => {
    goFull();
    clearTimers();
    setPeek(false);
    setEnd(null);
    api.current?.pause(false);
    api.current?.menu();
    const r = matchRival(locale, rival?.name, "streetfootball", embedded);
    setRival(r);
    setPhase(r.hops ? "found" : "finding");
    if (!r.hops) timers.current.push(window.setTimeout(() => setPhase((p) => (p === "finding" ? "found" : p)), findMs()));
  };
  // found and the court is in: kick off a moment later (a slow load keeps "Finding…" up until it is)
  useEffect(() => {
    if (phase !== "found" || !ready || !rival) return;
    const id = window.setTimeout(() => begin(rival), FOUND_MS);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, ready, rival]);
  const cancel = () => {
    clearTimers();
    setPhase("menu");
  };
  const rematch = () => {
    goFull();
    if (rival) begin(rival);
    else play();
  };

  const toMenu = () => {
    clearTimers();
    setPeek(false);
    setEnd(null);
    setPhase("menu");
    api.current?.pause(false);
    api.current?.menu();
  };
  const toMenuRef = useRef(toMenu);
  toMenuRef.current = toMenu;
  const rivalRef = useRef(rival);
  rivalRef.current = rival;
  const endedRef = useRef<(i: Ended) => void>(() => {});
  endedRef.current = (info: Ended) => {
    ended.current = info;
    const won = info.winner === 0, drew = info.winner < 0;
    // a match against a rival counts on the Online board, like a match against a person
    const r = finishVs("streetfootball", "online", drew ? "draw" : won ? "won" : "lost", profile, !!rivalRef.current?.hops);
    setProfile(r.profile);
    const name = rivalRef.current?.name ?? t.opp;
    setEnd({
      result: drew ? "draw" : won ? "won" : "lost",
      title: drew ? t.draw : won ? t.youWin : fill(t.theyWin, { n: name }),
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
      primary: { label: t.rematch, onClick: rematch },
      secondary: { label: t.newOpp, onClick: play },
    });
    // a guest's first finished match of the visit: their wins only count with an account (TableNotices draws the card)
    if (!getAccount()?.user.username) {
      try {
        if (!sessionStorage.getItem("gl-signup-later") && !sessionStorage.getItem("gl-ol-signup")) {
          sessionStorage.setItem("gl-ol-signup", "1");
          setTimeout(() => window.dispatchEvent(new Event("gl-online-signup")), 2500);
        }
      } catch {
        /* storage off */
      }
    }
  };

  const closePeek = () => {
    setPeek(false);
    api.current?.pause(false);
  };
  useBlockGameKeys(peek, cardRef);

  // ---------- the friend's table: made as the page opens, a fresh one before the hour runs out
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
  const seatNames = view ? [0, 1].map((i) => (i === view.you ? t.you : view.seats[i]?.name || t.opp)) : [t.you, t.opp];
  useEffect(() => {
    if (!playingOnline || !ready || !api.current || !view) return;
    clearTimers();
    setOnline(true);
    setEnd(null);
    setPeek(false);
    setPhase("play");
    if (touch) lockLandscape();
    const me = view.you;
    api.current.start({ role: me === 0 ? "host" : "guest", len: 90, diff: 1, names: seatNames });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playingOnline, ready, roundNo]);
  // the online match is over and the table was left (Leave on the end card, or the friend went): back to the start screen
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
  const finding = (phase === "finding" || phase === "found") && !online;

  const ticket = (
    <section className={s.ticket} aria-label={t.friend}>
      <div className={s.stub}>
        {t.friend}
        <span>{t.sendLink}</span>
      </div>
      {friendName && view?.status !== "playing" ? (
        <p className={s.tmsg} role="status">
          {fill(t.arrived, { n: friendName })}
        </p>
      ) : code && url ? (
        <>
          <div className={s.code} aria-label={code}>
            {`${code.slice(0, 3)}·${code.slice(3)}`}
          </div>
          <div className={s.acts}>
            <button type="button" onClick={copy} aria-live="polite">
              {copied ? t.copied : t.copy}
            </button>
            <button type="button" className={s.alt} onClick={share}>
              {t.share}
            </button>
          </div>
        </>
      ) : tableFailed ? (
        <div className={s.acts}>
          <span className={s.tmsg}>{t.noTable}</span>
          <button type="button" onClick={makeTable}>
            {t.retry}
          </button>
        </div>
      ) : asked ? (
        <p className={s.tmsg}>{t.making}</p>
      ) : (
        <div className={s.acts}>
          <button type="button" onClick={makeTable}>
            {t.getCode}
          </button>
        </div>
      )}
    </section>
  );

  return (
    <GameShell
      locale={locale}
      scene="streetfootball"
      modes={[{ id: "play", label: t.title }, { id: "online", label: t.friend }]}
      mode={online ? "online" : "play"}
      onMode={() => {}}
      hideModes
      stats={null}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={end}
      endSkin={(parts) =>
        fullTime(parts, online ? null : ended.current, t, online ? api.current?.score ?? [0, 0] : null, online ? seatNames : [t.you, rival?.name ?? t.opp], online ? null : toMenu)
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
        data-start={showStart || finding || undefined}
        style={full && fullH ? { height: fullH } : undefined}
        onContextMenu={(e) => e.preventDefault()}
      >
        <div ref={rootRef} className={s.root} />
        {slots.audio && createPortal(<AudioMenu locale={locale} className="ib" track={t.track} />, slots.audio)}
        {showStart && (
          <div className={s.start} ref={cardRef} data-peek={peek || undefined}>
            {peek && <MenuClose locale={locale} onClose={closePeek} className={s.close} />}
            <div className={s.logo}>
              <span className={s.tape}>{t.street}</span>
              <h2 className={s.big}>{t.title}</h2>
              <button type="button" className={s.ghost} onClick={() => setCtl(true)}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="2" y="6" width="20" height="12" rx="3" />
                  <path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8" />
                </svg>
                {t.ctlBtn}
              </button>
            </div>
            <div className={s.friendAt}>{ticket}</div>
            <button
              type="button"
              className={s.play}
              data-gl-play=""
              data-loading={!ready || undefined}
              style={{ ["--p" as string]: ready ? 1 : pct / 100 }}
              onClick={play}
              disabled={failed}
            >
              <b>{t.play}</b>
              <small>{failed ? t.loadFail : t.playSub}</small>
            </button>
            {ctl && (
              <div className={s.ctlCard} role="dialog" aria-label={t.ctlBtn} onClick={() => setCtl(false)}>
                <div onClick={(e) => e.stopPropagation()}>
                  <b>{t.ctlBtn}</b>
                  <p>{t.controls}</p>
                  <button type="button" className={s.ghost} onClick={() => setCtl(false)}>
                    {t.close}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
        {finding && rival && (
          <div className={s.finding} role="status" aria-live="polite">
            {phase === "finding" || !ready ? (
              <>
                <div className={s.spin} aria-hidden="true" />
                <b>{t.finding}</b>
                <button type="button" className={s.ghost} onClick={cancel}>
                  {t.cancel}
                </button>
              </>
            ) : (
              <>
                <span className={s.tape}>{t.found}</span>
                <div className={s.vs}>
                  <span className={s.face} data-frame={rival.frame}>
                    {rival.hops ? <img src="/hop/face-happy.svg" alt="" style={{ width: "100%", height: "100%", borderRadius: "inherit" }} /> : rival.name.replace(/[^\p{L}\p{N}]/gu, "").slice(0, 1).toUpperCase() || "?"}
                  </span>
                  <div>
                    <b>
                      {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                      <img src={rivalBadge(rival)} alt="" className={s.flag} />
                      {rival.name}
                    </b>
                    {!rival.hops && <small>{fill(t.level, { n: rival.level })}</small>}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
      {touch && upright && (
        <TurnSideways locale={locale} name={t.title} waits={!online} look={{ bg: "#0b1620", ink: "#f7f5ef", card: "#10202e", line: "#ffc531" }} />
      )}
    </GameShell>
  );
}

/** Full time: no card, the result stands in the middle of the dimmed court (approved mockup). */
function fullTime(parts: EndParts, info: Ended | null, t: (typeof TEXT)["en"], olScore: number[] | null, names: string[], menu: (() => void) | null): ReactNode {
  const { end } = parts;
  const board = olScore ?? info?.score;
  return (
    <div className={s.end}>
      <div className={s.ftTape}>{t.fullTime}</div>
      {board && (
        <div className={s.sb}>
          <div className={s.sa}>
            <span>{names[0]}</span>
          </div>
          <div className={s.sn}>
            <span>{board[0]}</span>
          </div>
          <div className={s.smid}>
            <span>–</span>
          </div>
          <div className={s.sn}>
            <span>{board[1]}</span>
          </div>
          <div className={s.sbb}>
            <span>{names[1]}</span>
          </div>
        </div>
      )}
      <h2 className={s.result}>{end.title}</h2>
      {info && (
        <div className={s.stats}>
          {[
            [t.shots, info.stats.s, info.stats2.s],
            [t.headers, info.stats.h, info.stats2.h],
            [t.supers, info.stats.p, info.stats2.p],
            [t.slides, info.stats.t, info.stats2.t],
          ].map(([label, a, b]) => (
            <div key={label}>
              <b>
                <i className={s.ra}>{a}</i>
                <i className={s.rb}>{b}</i>
              </b>
              {label}
            </div>
          ))}
        </div>
      )}
      <div className={s.extra}>
        {parts.badges}
        {parts.rewards}
      </div>
      <div className={s.row}>
        <button type="button" className={s.play} onClick={end.primary.onClick} autoFocus>
          <b>{end.primary.label}</b>
        </button>
        {end.secondary && (
          <button type="button" className={s.ghost} onClick={end.secondary.onClick}>
            {end.secondary.label}
          </button>
        )}
        {menu && (
          <button type="button" className={s.ghost} onClick={menu}>
            {t.menu}
          </button>
        )}
        {parts.share}
      </div>
      {parts.foot}
    </div>
  );
}
