"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { GameShell, type EndCard } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { HopChip } from "../shared/HopChip";
import { AudioMenu } from "../shared/AudioMenu";
import { cozyEnd, useCozy, ICONS } from "../shared/cozy/Cozy";
import cz from "../shared/cozy/cozy.module.css";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { useLoadProgress } from "../shared/loadProgress";
import { tierFor } from "../shared/gpuTier";
import { No3d } from "../shared/No3d";
import { addFontCss } from "../shared/fontLink";
import { OnlineBar, OnlineOverlay, useOnlineClose } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { peekPlayLink } from "../shared/playLink";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { useEmbed } from "../shared/EmbedContext";
import { newGame, roll, throwDice, validState, type State, type Step } from "./engine";
import { gooseSfx as sfx } from "./audio";
import { gooseStrings } from "./strings";
import type { Board } from "./scene";
import s from "./goose.module.css";

type Mode = "hops" | "local" | "online";
type Msg = { who: number | null; text: string };
const COLORS = [0xe2473a, 0x3d9b55, 0xf2c230, 0x3d7fd1];
const CSS = ["#e2473a", "#3d9b55", "#e0b020", "#3d7fd1"];
const BOTS = ["Mika", "Hops", "Ren"];
const PICK = "gl-goose-pick";
const ART = ["/goose/nature.glb", "/goose/village.glb", "/goose/goose.glb"];
/** Tests can hurry the whole game (`window.__goose.fast(n)` with __GL_TEST__ set). */
let SPEED = 1;
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms / SPEED));

/**
 * Goose Road: the Game of the Goose on a 3D hill island. Its own HUD floats over the board (no frame bar, like Rooftop
 * Scramble): Menu and Hops on the left, the players across the top, view / sound / full screen on the right, the
 * message and the Roll button at the bottom. Play vs Hops (1–3 rivals), 2–4 people on one device, or online (2–4, the
 * table rolls the dice). The board (three.js) loads behind the start card and Play fills as it arrives.
 */
export function Goose({ locale }: { locale: Locale }) {
  const t = gooseStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const ctl = useCozy();
  const host = useRef<HTMLDivElement>(null);
  const board = useRef<Board | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const progress = useLoadProgress({ game: "goose", files: ART, on: !ready });
  const [phase, setPhase] = useState<"menu" | "play">("menu");
  const [menuOver, setMenuOver] = useState(false);
  const [mode, setMode] = useState<Mode>("hops");
  const [rivals, setRivals] = useState(3);
  const [people, setPeople] = useState(2);
  const [rules, setRules] = useState(false);
  const [names, setNames] = useState<string[]>([]);
  const [humans, setHumans] = useState<boolean[]>([]);
  const [g, setG] = useState<State | null>(null);
  const [msg, setMsg] = useState<Msg>({ who: null, text: "" });
  const [canRoll, setCanRoll] = useState(false);
  const [overview, setOverview] = useState(false);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [mood, setMood] = useState<Mood>("idle");
  const [quip, setQuip] = useState(t.tagline);
  const gen = useRef(0);
  const rollWait = useRef<(() => void) | null>(null);
  const queued = useRef<(() => void) | null>(null);
  const stats = useRef({ rolls: 0, geese: 0, t0: 0 });

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);

  // ---- the board loads behind the start card --------------------------------------------------------
  useEffect(() => {
    addFontCss("/fonts/huddleup.css");
    setProfile(loadProfile());
    try {
      const p = JSON.parse(localStorage.getItem(PICK) ?? "null") as { mode?: Mode; rivals?: number; people?: number } | null;
      if (p?.mode === "hops" || p?.mode === "local") setMode(p.mode);
      if (p?.rivals && p.rivals >= 1 && p.rivals <= 3) setRivals(p.rivals);
      if (p?.people && p.people >= 2 && p.people <= 4) setPeople(p.people);
    } catch {
      /* storage blocked */
    }
    let cancelled = false;
    let made: Board | null = null;
    const touch = matchMedia("(pointer: coarse)").matches;
    import("./scene")
      .then((m) => (host.current ? m.createBoard(host.current, { labels: { ...t.sq }, tier: tierFor("gl-goose-q", touch), touch }) : null))
      .then((b) => {
        if (!b) return;
        if (cancelled) return b.dispose();
        made = b;
        board.current = b;
        setReady(true);
        if ((window as { __GL_TEST__?: boolean }).__GL_TEST__)
          (window as unknown as { __goose: object }).__goose = {
            fast: (n: number) => {
              SPEED = n;
              b.speed = n;
            },
          };
        queued.current?.();
        queued.current = null;
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
      gen.current++;
      made?.dispose();
      board.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- online --------------------------------------------------------------------------------------
  const table = useTable({
    game: "goose",
    locale,
    onEmote: () => sfx.nudge(),
  });
  const online = mode === "online";
  /** The online end card waits until the last roll has played out on this screen. */
  const pendingEnd = useRef<EndCard | null>(null);
  const animating = useRef(false);
  const [animOn, setAnimOn] = useState(false);
  const round = useOnlineRound({
    table,
    locale,
    game: "goose",
    active: online,
    profile,
    setProfile,
    setEnd: (e) => {
      if (e && animating.current) pendingEnd.current = e;
      else setEnd(e);
    },
    say,
  });
  const view = round.view;
  useEffect(() => {
    const code = new URLSearchParams(window.location.search).get("table");
    const link = peekPlayLink();
    if (code || link) {
      setMode("online");
      setPhase("play");
      if (code) void table.join(code.toUpperCase());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const toMenu = useCallback(() => {
    gen.current++;
    rollWait.current = null;
    setCanRoll(false);
    setEnd(null);
    setMenuOver(false);
    setPhase("menu");
    board.current?.setPlayers([], []);
    board.current?.setActive(null);
  }, []);
  useOnlineClose(toMenu);

  // ---- playing the steps of a roll --------------------------------------------------------------------
  const nameOf = useCallback((i: number, ns: string[]) => ns[i] ?? "", []);
  const playSteps = useCallback(
    async (steps: Step[], ns: string[], myGen: number) => {
      const b = board.current;
      if (!b) return;
      animating.current = true;
      setAnimOn(true);
      let sum = 0;
      const live = () => gen.current === myGen;
      for (const st of steps) {
        if (!live()) break;
        const who = st.p;
        const line = (text: string) => setMsg({ who, text });
        switch (st.k) {
          case "dice":
            sum = st.d[0] + st.d[1];
            b.setActive(who);
            line(t.rolling);
            await b.dice(who, st.d, sfx.clack);
            line(t.rolled(st.d[0], st.d[1]));
            await wait(550);
            await b.clearDice();
            break;
          case "walk":
            await b.walk(who, st.to, sfx.hop);
            break;
          case "bounce":
            line(t.bounce(st.to));
            break;
          case "goose":
            stats.current.geese += humans[who] && !online ? 1 : 0;
            line(t.goose(sum));
            sfx.honk();
            await b.goose(who, st.to, sfx.flap);
            break;
          case "jump":
            if (st.why === "bridge" || st.why === "first") {
              line(st.why === "bridge" ? t.bridge : t.first(st.to));
              sfx.whoosh();
              await wait(300);
              await b.jump(who, st.to, st.why === "bridge" ? 2 : 4.5);
            } else {
              line(st.why === "maze" ? t.maze : t.storm);
              sfx.setback();
              await wait(450);
              await b.jump(who, st.to, st.why === "storm" ? 6 : 3);
            }
            break;
          case "stay":
            line(st.why === "inn" ? t.inn : st.why === "well" ? t.well : t.tower);
            sfx.setback();
            await wait(1000);
            break;
          case "free":
            line(t.free);
            await wait(800);
            break;
          case "bump":
            line(t.bumped(st.to));
            sfx.setback();
            await wait(250);
            await b.jump(who, st.to, 2.2);
            break;
          case "skip":
            b.setActive(who);
            line(st.why === "inn" ? t.skipInn : st.why === "well" ? t.skipWell : t.skipTower);
            await wait(1000);
            break;
          case "out":
            line(t.out);
            await wait(800);
            break;
          case "win":
            b.setActive(who);
            await b.cheer(who);
            break;
        }
      }
      void nameOf;
      animating.current = false;
      setAnimOn(false);
      if (pendingEnd.current) {
        setEnd(pendingEnd.current);
        pendingEnd.current = null;
      }
    },
    [humans, online, t, nameOf],
  );

  // ---- offline game loop ---------------------------------------------------------------------------
  const finishOffline = useCallback(
    (gg: State, ns: string[], hs: boolean[], m: Mode) => {
      const w = gg.winner ?? 0;
      const won = m === "local" ? true : hs[w];
      const p = profile ?? loadProfile();
      let xp = 0, hats: EndCard["hats"] = [], leveled = false;
      try {
        const r = recordGame(p, { won, score: won ? 200 : 0, difficulty: `goose-${m === "local" ? "2p" : "solo"}`, practice: true });
        xp = r.xpGained;
        hats = r.newHats;
        leveled = r.leveledUp;
        setProfile({ ...p });
      } catch {
        /* storage off */
      }
      if (hs[w] && m === "hops") sfx.win();
      else if (m === "hops") sfx.lose();
      else sfx.win();
      say(won ? "win" : "happy", won ? t.youWin : t.wins(ns[w]));
      const secs = Math.round((Date.now() - stats.current.t0) / 1000);
      setEnd({
        result: won ? "won" : "lost",
        title: m === "hops" && hs[w] ? t.youWin : t.wins(ns[w]),
        body: m === "hops" && !hs[w] ? t.loseBody : t.winBody,
        cells: [
          { label: t.rolls, value: String(gg.rolls) },
          { label: t.geese, value: String(stats.current.geese) },
          { label: t.time, value: `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}` },
        ],
        xp,
        hats,
        leveled,
        primary: { label: t.playAgain, onClick: () => start(m) },
        secondary: { label: t.menu, onClick: toMenu },
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [profile, t, say, toMenu],
  );

  const start = useCallback(
    (m: Mode) => {
      const b = board.current;
      if (m === "online") {
        setMode("online");
        setPhase("play");
        setMenuOver(false);
        setEnd(null);
        return;
      }
      if (!b) {
        queued.current = () => start(m);
        return;
      }
      try {
        localStorage.setItem(PICK, JSON.stringify({ mode: m, rivals, people }));
      } catch {
        /* storage blocked */
      }
      if (online) table.leave();
      const my = ++gen.current;
      const n = m === "hops" ? rivals + 1 : people;
      const ns = m === "hops" ? [t.you, ...BOTS.slice(0, rivals)] : Array.from({ length: n }, (_, i) => t.player(i + 1));
      const hs = Array.from({ length: n }, (_, i) => m === "local" || i === 0);
      let gg = newGame(n);
      setMode(m);
      setNames(ns);
      setHumans(hs);
      setG(gg);
      setEnd(null);
      setMenuOver(false);
      setPhase("play");
      setOverview(false);
      b.setOverview(false);
      b.setPlayers(COLORS.slice(0, n), gg.pos);
      stats.current = { rolls: 0, geese: 0, t0: Date.now() };
      say("happy", t.tagline);
      void (async () => {
        while (gen.current === my && gg.winner === null) {
          const p = gg.turn;
          b.setActive(p);
          if (hs[p]) {
            setMsg({ who: p, text: m === "local" ? t.turnOf(ns[p]) : t.yourTurn });
            sfx.turn();
            setCanRoll(true);
            await new Promise<void>((res) => (rollWait.current = res));
            setCanRoll(false);
          } else {
            setMsg({ who: p, text: t.rolling });
            await wait(650);
          }
          if (gen.current !== my) return;
          const r = roll(gg, throwDice(Math.random));
          await playSteps(r.steps, ns, my);
          if (gen.current !== my) return;
          gg = r.g;
          setG(gg);
          b.snap(gg.pos);
          await wait(450);
        }
        if (gen.current === my) finishOffline(gg, ns, hs, m);
      })();
    },
    [online, people, playSteps, rivals, say, t, table, finishOffline],
  );

  const pressRoll = () => {
    if (online) {
      if (!myTurnOnline) return;
      setCanRoll(false);
      table.send({ t: "move", m: { roll: true } });
      return;
    }
    rollWait.current?.();
    rollWait.current = null;
  };

  // ---- online: steps from the table -----------------------------------------------------------------
  // the plugin's view: { g: the game, n: rolls so far, ev: the last roll's steps }
  const gv = online ? (view?.g as { g?: unknown; n?: number; ev?: { seat: number; steps: Step[]; n: number } | null } | undefined) : undefined;
  const og = gv?.g && validState(gv.g) ? (gv.g as State) : null;
  const ev = gv?.ev ?? null;
  const seenN = useRef(-1);
  const seenRound = useRef(-1);
  const onlineNames = useMemo(() => {
    if (!online || !view || !og) return [] as string[];
    return Array.from({ length: og.n }, (_, i) => (i === view.you ? t.you : (view.seats[i]?.name ?? "Hops")));
  }, [online, view, og, t.you]);
  const queue = useRef<Promise<void>>(Promise.resolve());
  useEffect(() => {
    if (!online || !og || !view || !board.current) return;
    const b = board.current;
    const n = gv?.n ?? 0;
    if (seenRound.current !== view.round) {
      // a new round (or arriving): set the pieces out as the table has them
      seenRound.current = view.round;
      seenN.current = n;
      gen.current++;
      b.setPlayers(COLORS.slice(0, og.n), og.pos);
      b.setActive(og.turn);
      setNames(onlineNames);
      setG(og);
      setPhase("play");
      stats.current = { rolls: 0, geese: 0, t0: Date.now() };
      return;
    }
    if (n === seenN.current) return;
    const jump = n !== seenN.current + 1 || !ev || ev.n !== n;
    seenN.current = n;
    const target = og, my = gen.current, ns = onlineNames;
    queue.current = queue.current.then(async () => {
      if (gen.current !== my) return;
      if (jump) b.snap(target.pos);
      else await playSteps(ev!.steps, ns, my);
      if (gen.current !== my) return;
      b.snap(target.pos);
      setG(target);
      b.setActive(target.winner ?? target.turn);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og, view, ev, onlineNames, playSteps, ready]);
  const myTurnOnline = !!(online && og && view && og.winner === null && og.turn === view.you && !animOn);
  useEffect(() => {
    if (!online || !og || !view) return;
    if (og.winner === null && og.turn === view.you) {
      setMsg({ who: view.you, text: t.yourTurn });
      sfx.turn();
    } else if (og.winner === null) setMsg({ who: og.turn, text: t.rolling });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, og?.turn, og?.winner, view?.you]);

  // ---- keys and Menu ---------------------------------------------------------------------------------
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.code === "Escape" && menuOver) {
        setMenuOver(false);
        return;
      }
      if ((e.code === "Space" || e.code === "Enter") && phase === "play" && !menuOver && !end && (canRoll || myTurnOnline)) {
        const tg = e.target as HTMLElement | null;
        if (tg && (tg.tagName === "INPUT" || tg.tagName === "TEXTAREA")) return;
        e.preventDefault();
        pressRoll();
      }
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  });

  const toggleView = () => {
    const v = !overview;
    setOverview(v);
    board.current?.setOverview(v);
  };
  const endSkin = useMemo(() => cozyEnd({ kicker: t.kicker }), [t.kicker]);
  const modes = [
    { id: "hops", label: t.vsHops },
    { id: "local", label: t.sameDevice },
    ...onlineMode(table, embedded, "online", o.online),
  ];
  const players = online ? onlineNames : names;
  const pos = g?.pos ?? [];
  const showCard = phase === "menu" || menuOver;
  const rollOn = phase === "play" && !menuOver && !end && (online ? myTurnOnline : canRoll);
  const icon = (d: React.ReactNode) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {d}
    </svg>
  );

  if (failed) return <No3d locale={locale} />;

  return (
    <GameShell
      locale={locale}
      scene="goose"
      modes={modes}
      mode={mode}
      onMode={(m) => {
        if (online && m !== "online") table.leave();
        if (m === "online") table.setProblem(null);
        start(m as Mode);
      }}
      hideModes
      stats={null}
      edge
      noCoach
      noAudio
      noMusic
      hopInside
      look={`${cz.look} ${s.look}`}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={end}
      endSkin={endSkin}
      help={t.help}
      teach={null}
      overlay={online && !end && view?.status !== "playing" ? <OnlineOverlay table={table} locale={locale} game="goose" look={cz.online} /> : undefined}
      below={online && og ? <OnlineBar table={table} locale={locale} colors={CSS} showTurn={false} /> : undefined}
    >
      <div {...ctl.rootProps} className={`${cz.root} ${s.root}`}>
        <div ref={host} className={s.board} aria-label={gameName("goose", locale)} role="img" />
        {phase === "play" && !showCard && (
          <div className={s.hud}>
            <div className={s.top}>
              <div className={s.group}>
                <button type="button" className={s.ico} aria-label={t.menu} title={t.menu} onClick={() => setMenuOver(true)}>
                  {icon(ICONS.menu)}
                </button>
                <HopChip quiet className={s.hop} />
              </div>
              <div className={s.chips}>
                {players.map((nm, i) => (
                  <div key={i} className={`${s.chip} ${(g?.turn ?? -1) === i && g?.winner === null ? s.on : ""}`} style={{ "--c": CSS[i] } as React.CSSProperties}>
                    <i />
                    <b>{nm}</b>
                    <span>
                      {pos[i] === 0 ? t.start : pos[i]}
                      {g && g.skip[i] ? ` · ⏸${g.skip[i]}` : ""}
                      {g && g.well[i] ? ` · ${t.sq.well.toLowerCase()}` : ""}
                    </span>
                  </div>
                ))}
              </div>
              <div className={`${s.group} ${s.right}`}>
                <button type="button" className={`${s.ico} ${overview ? s.icoOn : ""}`} aria-pressed={overview} aria-label={t.view} title={t.view} onClick={toggleView}>
                  {icon(
                    <>
                      <circle cx="12" cy="12" r="8" />
                      <path d="M12 4v3M12 17v3M4 12h3M17 12h3" />
                    </>,
                  )}
                </button>
                <AudioMenu locale={locale} className={s.ico} noMusic />
                <button type="button" className={s.ico} aria-label="Full screen" onClick={ctl.toggleFull}>
                  {icon(ctl.full ? ICONS.exitFull : ICONS.full)}
                </button>
              </div>
            </div>
            <div className={s.bottom}>
              {msg.text && (
                <div key={`${msg.who}:${msg.text}`} className={s.msg} style={{ "--who": msg.who === null ? "#3b2a1e" : CSS[msg.who] } as React.CSSProperties} role="status">
                  {msg.who !== null && players[msg.who] && <b>{players[msg.who]}</b>}
                  {msg.text}
                </div>
              )}
              <button type="button" className={`${s.roll} ${rollOn ? s.rollReady : ""}`} disabled={!rollOn} onClick={pressRoll}>
                {t.roll}
              </button>
            </div>
          </div>
        )}
        {showCard && (
          <div className={s.cardWrap}>
            <div className={s.card} role="dialog" aria-label={gameName("goose", locale)}>
              {menuOver && (
                <button type="button" className={s.close} aria-label={t.back} title={t.back} onClick={() => setMenuOver(false)}>
                  ×
                </button>
              )}
              <h2 className={s.title}>{gameName("goose", locale)}</h2>
              <p className={s.tag}>{t.tagline}</p>
              <div className={s.modes}>
                <button type="button" className={`${s.mode} ${mode === "hops" ? s.modeOn : ""}`} aria-pressed={mode === "hops"} onClick={() => setMode("hops")}>
                  {t.vsHops}
                </button>
                <button type="button" className={`${s.mode} ${mode === "local" ? s.modeOn : ""}`} aria-pressed={mode === "local"} onClick={() => setMode("local")}>
                  {t.sameDevice}
                </button>
              </div>
              <div className={s.lab}>{mode === "local" ? t.players : t.rivals}</div>
              <div className={s.seg}>
                {(mode === "local" ? [2, 3, 4] : [1, 2, 3]).map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={(mode === "local" ? people : rivals) === n}
                    className={(mode === "local" ? people : rivals) === n ? s.segOn : ""}
                    onClick={() => (mode === "local" ? setPeople(n) : setRivals(n))}
                  >
                    {n}
                  </button>
                ))}
              </div>
              <button
                type="button"
                data-gl-play=""
                className={`${s.play} gl-fill`}
                style={{ "--p": ready ? 0 : (progress ?? 0.06) } as React.CSSProperties}
                onClick={() => start(mode === "online" ? "hops" : mode)}
              >
                {ready ? t.play : t.loading}
              </button>
              {table.available && !embedded && (
                <button type="button" className={s.online} onClick={() => start("online")}>
                  {t.online}
                </button>
              )}
              <button type="button" className={s.link} onClick={() => setRules(true)}>
                {t.howTo}
              </button>
            </div>
          </div>
        )}
        {rules && (
          <div className={s.cardWrap} onClick={() => setRules(false)}>
            <div className={`${s.card} ${s.rules}`} role="dialog" aria-label={t.howTo} onClick={(e) => e.stopPropagation()}>
              <h2 className={s.title}>{t.howTo}</h2>
              <ul>
                {t.rules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              <button type="button" className={s.play} onClick={() => setRules(false)}>
                {t.gotIt}
              </button>
            </div>
          </div>
        )}
      </div>
    </GameShell>
  );
}
