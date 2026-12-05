"use client";

// Penalty Shootout: the 3D game (play/game.ts) in its own frame inside GameShell, vs Hops or online 1v1 through the table
// (tables/src/plugins/penalty.ts). Speed budgets: the start card below is plain React and on the page from the first paint;
// the 3D scene comes in with import() started on mount, Kick off fills with what has really arrived (useLoadProgress), and a
// press before it's ready is kept and plays as soon as it is. The graphics level is picked before play (gpuTier.ts).
import { useEffect, useRef, useState, type ReactNode } from "react";
import { NO_HELP } from "../shared/HopChip";
import { createPortal } from "react-dom";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard, type EndParts } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { loadProfile, type Profile } from "../shared/profile";
import { OnlineBar, OnlineOverlay, useOnlineClose } from "../shared/Online";
import { useTable } from "../shared/useTable";
import { useOnlineRound } from "../shared/useOnlineRound";
import { toggleFull, useFull, useFullHeight, useSideways } from "../shared/edgeFrame";
import { AudioMenu } from "../shared/AudioMenu";
import { useLoadProgress } from "../shared/loadProgress";
import { saveTier, tierFor, type Tier } from "../shared/gpuTier";
import { finishVs } from "../shared/vs";
import { texPath } from "../shared/phoneTex";
import { PHONE_TEX } from "./phoneTex";
import { peekPlayLink } from "../shared/playLink";
import { MenuClose, useBlockGameKeys } from "../shared/MenuClose";
import type { Level } from "./engine";
import type { EndInfo, OnlineView, PenaltyApi } from "./play/game";
import { TEXT, fill } from "./strings";
import s from "./play/penalty.module.css";
import w from "./penalty.module.css";

/** What Kick off waits for besides the code (the models and the turf). */
const ART = () => [
  "/penalty/kicker.glb",
  "/penalty/keeper.glb",
  ...["grass.webp", "grass-n.webp", "grass-r.webp"].map((f) => texPath("/penalty/", f, PHONE_TEX)),
  "/penalty/knit.webp",
];
const LEVELS: Level[] = ["easy", "normal", "hard"];
const VS: Record<Level, "easy" | "medium" | "hard"> = { easy: "easy", normal: "medium", hard: "hard" };

export function Penalty({ locale }: { locale: Locale }) {
  const t = TEXT[locale];
  const rootRef = useRef<HTMLDivElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const api = useRef<PenaltyApi | null>(null);
  const [mode, setMode] = useState<"hops" | "online">("hops");
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [level, setLevel] = useState<Level>("normal");
  const [ready, setReady] = useState(false);
  const [queued, setQueued] = useState(false);
  const [failed, setFailed] = useState(false);
  // Menu pressed during a match: the start card over the match, with ✕ / Escape back to it exactly as it was
  const [peek, setPeek] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const endInfo = useRef<EndInfo | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState("");
  const full = useFull();
  const { touch } = useSideways();
  const fullH = useFullHeight(boxRef, full);
  const fullRef = useRef(full);
  fullRef.current = full;
  const [art, setArt] = useState<string[]>([]);
  useEffect(() => setArt(ART()), []);
  const progress = useLoadProgress({ game: "penalty", files: art, on: !ready && art.length > 0 });

  useEffect(() => {
    setProfile(loadProfile());
    try {
      const l = localStorage.getItem("gl-penalty-level");
      if (l === "easy" || l === "normal" || l === "hard") setLevel(l);
    } catch {
      /* private mode */
    }
  }, []);

  const hopsRef = useRef<() => void>(() => {});
  const table = useTable({
    game: "penalty",
    locale,
    // "Play Hops while you wait" (the challenge stays posted): a match against Hops here, never back to the menu
    onNoOpponent: () => hopsRef.current(),
    onLive: (d) => {
      const at = (d as { now?: number } | null)?.now;
      if (typeof at === "number") clockGap(at);
      api.current?.live(d);
    },
  });
  const tableRef = useRef(table);
  // the table's clock against this page's: the quickest message carries the least delay, so the smallest gap is the best guess
  // (useTable's own guess takes the latest message, which can be a few hundred ms out on a busy phone)
  const skewMin = useRef(Infinity);
  function clockGap(serverNow: number) {
    const gap = Date.now() - serverNow;
    if (gap < skewMin.current) skewMin.current = gap;
  }
  tableRef.current = table;
  const online = mode === "online";
  const round = useOnlineRound({
    table,
    locale,
    game: "penalty",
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

  const toMenu = () => {
    setPeek(false);
    api.current?.pause(false);
    setEnd(null);
    setPhase("menu");
    setQueued(false);
    api.current?.menu();
  };
  const toMenuRef = useRef(toMenu);
  toMenuRef.current = toMenu;
  const levelRef = useRef(level);
  levelRef.current = level;
  const profileRef = useRef(profile);
  profileRef.current = profile;

  // the 3D game lives in a plain element: mounted once (after the start card is on screen), told about the table as views arrive
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let gone = false;
    let made: PenaltyApi | null = null;
    const coarse = matchMedia("(pointer: coarse)").matches;
    const tier: Tier = tierFor("gl-penalty-q", coarse);
    import("./play/game")
      .then(({ mountPenalty }) => {
        if (gone) return;
        made = mountPenalty(el, {
          t,
          noHelp: NO_HELP[locale],
          tier,
          send: (d) => tableRef.current.send({ t: "live", d }),
          local: (ms) => (Number.isFinite(skewMin.current) ? ms + skewMin.current : tableRef.current.local(ms)),
          full: () => toggleFull(fullRef.current, coarse),
          menu: () => {
            made?.pause(true);
            setPeek(true);
          },
          ready: () => {
            setReady(true);
            setSlot(el.querySelector<HTMLElement>("[data-pk=audio]"));
          },
          ended: (info) => {
            endInfo.current = info;
            const r = finishVs("penalty", VS[info.level], info.won ? "won" : "lost", profileRef.current, info.teach);
            setProfile(r.profile);
            setEnd({
              result: info.won ? "won" : "lost",
              title: fill(info.won ? t.youWin : t.hopsWins, { a: info.won ? info.goals[0] : info.goals[1], b: info.won ? info.goals[1] : info.goals[0] }),
              body: `${t.levels[info.level][0]} · ${info.sudden ? t.afterSudden : t.fiveEach}`,
              stars: info.stars,
              cells: [
                { label: t.scored, value: `${info.stats.goals}/${info.stats.taken}` },
                { label: t.saves, value: String(info.stats.saves) },
                { label: t.topCorners, value: String(info.stats.corners) },
                { label: t.fastest, value: info.stats.fastest ? String(info.stats.fastest) : "–" },
              ],
              xp: r.xp,
              hats: r.hats,
              leveled: r.leveled,
              primary: {
                label: t.rematch,
                onClick: () => {
                  setEnd(null);
                  api.current?.start(levelRef.current);
                },
              },
              secondary: { label: t.menu, onClick: () => toMenuRef.current() },
            });
          },
          slow: () => saveTier("gl-penalty-q", Math.max(0, tier - 1) as Tier),
        });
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

  // a press before the stadium was in: kick off as soon as it is
  useEffect(() => {
    if (ready && queued && api.current) {
      setQueued(false);
      api.current.start(level);
    }
  }, [ready, queued, level]);

  const closePeek = () => {
    setPeek(false);
    api.current?.pause(false);
  };
  useBlockGameKeys(peek, cardRef);

  const kickOff = () => {
    // from Menu during an online match: Kick off leaves that table for a match against Hops
    if (peek && tableRef.current.view) {
      tableRef.current.leave();
      setMode("hops");
    }
    setPeek(false);
    api.current?.pause(false);
    try {
      localStorage.setItem("gl-penalty-level", level);
    } catch {
      /* private mode */
    }
    setEnd(null);
    setPhase("play");
    if (ready && api.current) api.current.start(level);
    else setQueued(true);
  };

  hopsRef.current = () => {
    setMode("hops");
    kickOff();
  };

  const view = round.view;
  // each state message carries the table's clock too
  const viewNow = view?.now;
  useEffect(() => {
    if (typeof viewNow === "number") clockGap(viewNow);
  }, [viewNow]);
  const g = view?.g as OnlineView | undefined;
  const playing = online && !!g && (view?.status === "playing" || view?.status === "over");
  const me = view?.you ?? 0;
  const them = view ? round.nameOf(me === 0 ? 1 : 0) : "";
  useEffect(() => {
    if (!api.current || !ready) return;
    api.current.online(playing && g ? g : null, them, view?.round ?? 0);
    if (playing) setPhase("play");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready, playing, g?.n, g?.kicks?.length, g?.phase, view?.round, them]);

  // a friend's link (/t/<code> → ?table=<code>), or Together's ?play=: straight into online
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      void table.join(code.toUpperCase());
      return;
    }
    if (peekPlayLink()) setMode("online");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const leave = () => {
    table.leave();
    setMode("hops");
    toMenu();
  };
  useOnlineClose(leave);

  const pct = progress == null ? null : Math.round(progress * 100);
  const showStart = ((phase === "menu" && !online) || peek) && !end;

  return (
    <GameShell
      locale={locale}
      scene="penalty"
      modes={[{ id: "hops", label: t.vsHops }, { id: "online", label: t.online }]}
      mode={mode}
      onMode={(m) => (m === "online" ? setMode("online") : leave())}
      hideModes
      stats={null}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={end}
      endSkin={(parts) => floodEnd(parts, online ? null : endInfo.current, t.you, t.hops)}
      help={t.hintShoot}
      lesson={null}
      teach={null}
      overlay={
        online && !end && !playing ? (
          <div className={w.onlineWrap}>
            <OnlineOverlay table={table} locale={locale} game="penalty" look={w.olLook} />
          </div>
        ) : undefined
      }
      below={online && view ? <OnlineBar table={table} locale={locale} colors={["#f2f3f5", "#17191e"]} /> : undefined}
      edge
      noCoach
      noAudio
      hopInside
      look={w.look}
    >
      <div
        ref={boxRef}
        className={w.box}
        data-gl-whole={full || undefined}
        style={full && fullH ? { height: fullH } : undefined}
        onContextMenu={(e) => e.preventDefault()}
      >
        <div ref={rootRef} className={s.root} />
        {slot && createPortal(<AudioMenu locale={locale} className="ib" track={t.track} />, slot)}
        {showStart && (
          <div className={`${s.root} ${w.layer}`} data-wait={!ready || undefined}>
            <div className="over show">
              <div className="card" ref={cardRef}>
                {peek && <MenuClose locale={locale} onClose={closePeek} />}
                <h2 className="pkTitle">{t.title}</h2>
                <div className="lbl">{t.vsHops}</div>
                <div className="lvs">
                  {LEVELS.map((l) => (
                    <button key={l} type="button" className={`lv ${l === level ? "on" : ""}`} aria-pressed={l === level} onClick={() => setLevel(l)}>
                      <b>{t.levels[l][0]}</b>
                      <span>{t.levels[l][1]}</span>
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className={`go big ${w.fill}`}
                  style={{ ["--p" as string]: ready ? 1 : (pct ?? 0) / 100 }}
                  data-loading={!ready || undefined}
                  onClick={kickOff}
                  disabled={failed}
                >
                  <span>{ready ? t.kickOff : queued ? `${t.loading} ${pct ?? 0}%` : t.kickOff}</span>
                </button>
                <button
                  type="button"
                  className="alt"
                  onClick={() => {
                    if (peek && !online) toMenu();
                    else setPeek(false);
                    setMode("online");
                  }}
                >
                  {t.online}
                </button>
                <div className="note">{failed ? t.loadFail : t.note}</div>
              </div>
            </div>
          </div>
        )}
        {phase === "play" && queued && !ready && (
          <div className={`${s.root} ${w.layer}`} data-wait>
            <div className={w.waiting}>
              <b>{t.loading}</b>
              <div className={w.bar}>
                <i style={{ width: `${pct ?? 4}%` }} />
              </div>
            </div>
          </div>
        )}
      </div>
    </GameShell>
  );
}

/** The end card under the floodlights: stars, the score, both sides' kicks, the numbers, XP and the buttons. */
function floodEnd(parts: EndParts, info: EndInfo | null, you: string, hops: string): ReactNode {
  const { end } = parts;
  const rounds = info ? Math.max(info.kicks[0].length, info.kicks[1].length) : 0;
  return (
    <div className={`${s.root} ${w.endRoot}`}>
      <div className="card">
        {end.stars != null && (
          <div className="stars" aria-label={`${end.stars}/3`}>
            {[1, 2, 3].map((n) => (
              <span key={n} className={n <= (end.stars ?? 0) ? "on" : ""}>
                ★
              </span>
            ))}
          </div>
        )}
        <h2>{end.title}</h2>
        {end.body && <div className="sub">{end.body}</div>}
        {info && (
          <div className="grid">
            {([0, 1] as const).map((side) => (
              <div className="row" key={side}>
                <div className="lbl">{side === 0 ? you : hops}</div>
                {Array.from({ length: rounds }, (_, i) => {
                  const k = info.kicks[side][i];
                  return <i key={i} className={k == null ? "" : k ? "in" : "out"} />;
                })}
              </div>
            ))}
          </div>
        )}
        {end.cells.length > 0 && (
          <div className="nums">
            {end.cells.slice(0, 4).map((c) => (
              <div key={c.label}>
                <b>{c.value}</b>
                <span>{c.label}</span>
              </div>
            ))}
          </div>
        )}
        <div className={w.badges}>{parts.badges}</div>
        {parts.rewards && <div className={w.badges}>{parts.rewards}</div>}
        {parts.goal && <p className="note">{parts.goal}</p>}
        <div className="btns">
          <button type="button" className="go" onClick={end.primary.onClick} autoFocus>
            {end.primary.label}
          </button>
          {end.secondary && (
            <button type="button" onClick={end.secondary.onClick}>
              {end.secondary.label}
            </button>
          )}
        </div>
        <div className={w.share}>{parts.share}</div>
        <div className={w.foot}>{parts.foot}</div>
      </div>
    </div>
  );
}
