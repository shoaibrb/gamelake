"use client";

// Rift Patrol: a light-gun rail shooter (inspired by the arcade cop shooters). The camera carries you up a street on rails, stop
// by stop, turning to where monsters come through rifts; a sight closes on each one before it strikes, and you shoot them first.
// Headshots fill Rift Rush (slow motion). Map 1 ends with the Brute King. Single player only (Shoaib, 30 Nov 2026: no dailies or challenges), a playtest.
// The 3D game (play/game.ts) mounts behind the start screen (speed budgets); Play fills with what has arrived and a press before
// it's ready is kept.
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard, type EndParts } from "../shared/GameShell";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { toggleFull, useFull, useFullHeight, useSideways, useUprightPhone } from "../shared/edgeFrame";
import { AudioMenu } from "../shared/AudioMenu";
import { useLoadProgress } from "../shared/loadProgress";
import { useSideHeight } from "../shared/useSideHeight";
import { MenuClose } from "../shared/MenuClose";
import { TurnSideways, lockLandscape } from "../shared/TurnSideways";
import { addFontCss } from "../shared/fontLink";
import { unlock } from "../shared/sfx";
import type { Hud, Mode, RpApi, Say, Stats } from "./play/game";
import { TEXT, fill, type RpText } from "./strings";
import s from "./riftpatrol.module.css";

const ART = ["/riftpatrol/downtown.glb", "/riftpatrol/imp.glb"];
const BEST_KEY = "gl-rp-best";
const WAVE_KEY = "gl-rp-wave";
const LIVES = 5;
const MAG = 6;

type Phase = "menu" | "play" | "pause";

export function RiftPatrol({ locale }: { locale: Locale }) {
  const t = TEXT[locale];
  const boxRef = useRef<HTMLDivElement | null>(null);
  const glRef = useRef<HTMLCanvasElement | null>(null);
  const ovRef = useRef<HTMLCanvasElement | null>(null);
  const api = useRef<RpApi | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [phase, setPhase] = useState<Phase>("menu");
  const [hud, setHud] = useState<Hud | null>(null);
  const [toast, setToast] = useState<{ k: Say; text: string; n: number } | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [stats, setStats] = useState<{ st: Stats; won: boolean; newBest: boolean } | null>(null);
  const [best, setBest] = useState(0);
  const [bestWave, setBestWave] = useState(0);
  const [queued, setQueued] = useState<Mode | null>(null);
  const modeRef = useRef<Mode>("story");
  const full = useFull();
  const { touch } = useSideways();
  const upright = useUprightPhone();
  const fullH = useFullHeight(boxRef, full);
  const sideH = useSideHeight(boxRef, full);
  const progress = useLoadProgress({ game: "riftpatrol", files: ART, on: !ready });
  const toastN = useRef(0);
  const bestRef = useRef(0);
  bestRef.current = best;
  const bestWaveRef = useRef(0);
  bestWaveRef.current = bestWave;
  const touchRef = useRef(touch);
  touchRef.current = touch;

  useEffect(() => {
    addFontCss("/fonts/minesweeper.css");
    setProfile(loadProfile());
    try {
      setBest(Number(localStorage.getItem(BEST_KEY)) || 0);
      setBestWave(Number(localStorage.getItem(WAVE_KEY)) || 0);
    } catch {
      /* storage off */
    }
  }, []);

  // the 3D game, after the start screen is on screen
  useEffect(() => {
    let gone = false;
    let made: RpApi | null = null;
    import("./play/game")
      .then(({ mountRiftPatrol }) => {
        if (gone || !glRef.current || !ovRef.current) return;
        made = mountRiftPatrol(glRef.current, ovRef.current, {
          coarse: matchMedia("(pointer: coarse)").matches,
          words: t.pop,
          ready: () => setReady(true),
          fail: () => setFailed(true),
          hud: (h) => setHud(h),
          say: (k, n) => {
            const text = fill(t.say[k], { n: n ?? 0 });
            setToast({ k, text, n: ++toastN.current });
          },
          over: (won, st) => finish(won, st),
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

  // a toast fades on its own
  useEffect(() => {
    if (!toast) return;
    const long = toast.k === "boss" || toast.k === "boss2" || toast.k === "harbour" || toast.k === "perkDmg" || toast.k === "perkReload";
    const id = window.setTimeout(() => setToast((c) => (c && c.n === toast.n ? null : c)), long ? 2600 : 1500);
    return () => clearTimeout(id);
  }, [toast]);

  // a press made while it was loading plays as soon as it can
  useEffect(() => {
    if (ready && queued) {
      const m = queued;
      setQueued(null);
      begin(m);
    }
  }, [ready, queued]);

  function begin(m: Mode = modeRef.current) {
    modeRef.current = m;
    setEnd(null);
    setStats(null);
    setToast(null);
    api.current?.start(m);
    setPhase("play");
  }

  function play(m: Mode) {
    unlock();
    if (touchRef.current && !full) toggleFull(false, true, "landscape");
    else if (touchRef.current) lockLandscape();
    if (!ready) {
      setQueued(m);
      return;
    }
    begin(m);
  }

  function finish(won: boolean, st: Stats) {
    const p = loadProfile();
    const endless = st.mode === "endless";
    // Endless ranks the wave reached (score breaks no ties there); Story the score
    const res = endless
      ? recordGame(p, { won: st.wave >= 10, score: st.score, difficulty: "riftpatrol-endless", board: st.wave, secs: st.secs })
      : recordGame(p, { won, score: st.score, difficulty: "riftpatrol-solo", secs: st.secs });
    setProfile({ ...p });
    const nb = endless ? st.wave > bestWaveRef.current : st.score > bestRef.current;
    if (nb) {
      try {
        if (endless) {
          setBestWave(st.wave);
          localStorage.setItem(WAVE_KEY, String(st.wave));
        } else {
          setBest(st.score);
          localStorage.setItem(BEST_KEY, String(st.score));
        }
      } catch {
        /* storage off */
      }
    }
    setStats({ st, won, newBest: nb });
    setPhase("menu");
    setHud(null);
    setEnd({
      result: won ? "won" : "lost",
      title: endless ? fill(t.endlessOver, { n: st.wave }) : won ? t.winTitle : t.loseTitle,
      body: fill(t.endBody, { n: st.score.toLocaleString(locale) }),
      cells: [],
      xp: res.xpGained,
      hats: res.newHats,
      leveled: res.leveledUp,
      newBest: nb,
      primary: { label: t.again, onClick: () => begin() },
      secondary: { label: t.menu, onClick: toMenu },
    });
  }

  function toMenu() {
    setEnd(null);
    setPhase("menu");
    setHud(null);
    api.current?.attract();
  }

  function openPause() {
    api.current?.pause(true);
    setPhase("pause");
  }
  function closePause() {
    api.current?.pause(false);
    setPhase("play");
  }

  // Escape pauses; the page losing focus pauses too
  useEffect(() => {
    if (phase !== "play") return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "p" || e.key === "P") openPause();
    };
    const vis = () => {
      if (document.hidden) openPause();
    };
    window.addEventListener("keydown", k);
    document.addEventListener("visibilitychange", vis);
    return () => {
      window.removeEventListener("keydown", k);
      document.removeEventListener("visibilitychange", vis);
    };
  }, [phase]);

  const pct = Math.round((progress ?? 0.06) * 100);
  const showStart = phase === "menu" && !end;

  const round_ = (label: string, onClick: () => void, icon: ReactNode, extra: Record<string, unknown> = {}) => (
    <button type="button" className={s.rb} aria-label={label} onClick={onClick} {...extra}>
      {icon}
    </button>
  );
  const fullBtn = round_(
    t.full,
    () => toggleFull(full, touch, "landscape"),
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={full ? "M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" : "M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"} />
    </svg>,
    { "aria-pressed": full },
  );
  const tools = (
    <div className={s.tr}>
      <AudioMenu locale={locale} className={s.rb} noMusic />
      {fullBtn}
      <span data-player-tools="" className={s.slot} />
    </div>
  );

  const playing = (phase === "play" || phase === "pause") && hud;
  const areaName = hud ? (t.areas[hud.area as keyof RpText["areas"]] ?? "") : "";
  const bossName = hud?.map === 1 ? t.bossName2 : t.bossName;

  return (
    <GameShell
      locale={locale}
      scene="riftpatrol"
      modes={[{ id: "play", label: t.title }]}
      mode="play"
      onMode={() => {}}
      hideModes
      stats={null}
      mood="idle"
      quip=""
      profile={profile}
      onProfile={setProfile}
      end={end}
      endSkin={(parts) => endCard(parts, t, stats, locale)}
      help={t.sub}
      lesson={null}
      teach={null}
      edge
      noCoach
      noAudio
      noMusic
      hopInside
      look={s.look}
    >
      <div
        ref={boxRef}
        className={s.box}
        data-gl-whole={full || undefined}
        style={full && fullH ? { height: fullH } : sideH ? { height: sideH, aspectRatio: "auto", maxHeight: "none" } : undefined}
        onContextMenu={(e) => e.preventDefault()}
      >
        <canvas ref={glRef} className={s.gl} aria-hidden="true" />
        <canvas ref={ovRef} className={s.ov} aria-label={t.title} data-aim={phase === "play" || undefined} />

        {playing && (
          <>
            <div className={s.tl}>
              {round_(
                t.menu,
                openPause,
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>,
              )}
              <div className={s.lives} aria-label={`${t.lives}: ${hud.lives}`} role="img">
                {Array.from({ length: LIVES }, (_, i) => (
                  <span key={i} data-on={i < hud.lives || undefined} />
                ))}
              </div>
            </div>
            <div className={s.top}>
              <span className={s.area}>
                {hud.boss !== null ? bossName : hud.wave !== null ? `${fill(t.wave, { n: hud.wave })} · ${areaName}` : areaName}
              </span>
              <b className={s.score}>{hud.score.toLocaleString(locale)}</b>
              {hud.mult > 1 && <span className={s.mult}>×{hud.mult}</span>}
              {hud.boss !== null && (
                <span className={s.bossBar} role="img" aria-label={bossName}>
                  <i style={{ width: `${Math.round(hud.boss * 100)}%` }} />
                </span>
              )}
            </div>
            {tools}
            <div className={s.bl}>
              <span className={s.rushLbl} title={t.rushMeter}>
                {t.rush}
              </span>
              <span className={s.rush} data-on={hud.rushOn || undefined}>
                <i style={{ width: `${hud.rushOn ? 100 : Math.round(hud.rush * 100)}%` }} />
              </span>
            </div>
            <div className={s.br}>
              <div className={s.ammo} aria-label={`${t.ammo}: ${hud.ammo}`} role="img" data-low={hud.ammo <= 1 || undefined}>
                {Array.from({ length: MAG }, (_, i) => (
                  <span key={i} data-on={(!hud.reloading && i < hud.ammo) || undefined} />
                ))}
              </div>
              <button
                type="button"
                className={s.reload}
                data-busy={hud.reloading || undefined}
                data-want={hud.ammo === 0 || undefined}
                onPointerDown={(e) => {
                  e.stopPropagation();
                  api.current?.reload();
                }}
              >
                {t.reload}
              </button>
            </div>
            {toast && (
              <div className={s.toast} data-k={toast.k} key={toast.n}>
                {toast.text}
                {(toast.k === "boss" || toast.k === "boss2") && <small>{t.weakPoint}</small>}
              </div>
            )}
          </>
        )}

        {phase === "pause" && (
          <div className={s.pause} role="dialog" aria-label={t.menu}>
            <div className={s.pauseCard}>
              <MenuClose locale={locale} onClose={closePause} className={`${s.rb} ${s.closeX}`} />
              <h2>{t.title}</h2>
              <button type="button" className={s.go} onClick={closePause} autoFocus>
                <b>{t.resume}</b>
              </button>
              <button
                type="button"
                className={s.ghost}
                onClick={() => {
                  api.current?.pause(false);
                  begin();
                }}
              >
                {t.restart}
              </button>
              <button
                type="button"
                className={s.ghost}
                onClick={() => {
                  api.current?.pause(false);
                  toMenu();
                }}
              >
                {t.menu}
              </button>
            </div>
          </div>
        )}

        {showStart && (
          <div className={s.start}>
            {tools}
            <div className={s.logo}>
              <p className={s.kicker}>{t.kicker}</p>
              <h2 className={s.big}>{t.title}</h2>
              <p className={s.sub}>{t.sub}</p>
              {best > 0 && <span className={s.best}>{fill(t.best, { n: best.toLocaleString(locale) })}</span>}
            </div>
            <ol className={s.how}>
              {t.how.map((h) => (
                <li key={h}>{h}</li>
              ))}
              <li className={s.keys}>{touch ? t.touch : t.keys}</li>
            </ol>
            <button
              type="button"
              className={s.go}
              data-gl-play=""
              data-loading={!ready || undefined}
              style={{ ["--p" as string]: ready ? 1 : pct / 100 } as CSSProperties}
              onClick={() => play("story")}
              disabled={failed}
            >
              <b>{t.play}</b>
              <small>{failed ? t.loadFail : ready || queued !== "story" ? t.storySub : `${t.loading} ${pct}%`}</small>
            </button>
            <button type="button" className={s.endlessBtn} onClick={() => play("endless")} disabled={failed}>
              <b>{t.endless}</b>
              <small>{queued === "endless" && !ready ? `${t.loading} ${pct}%` : bestWave > 0 ? fill(t.bestWave, { n: bestWave }) : t.endlessSub}</small>
            </button>
          </div>
        )}
      </div>
      {touch && upright && (
        <TurnSideways locale={locale} name={t.title} waits look={{ bg: "#1a1230", ink: "#f4efff", card: "#251a44", line: "#b46bff" }} />
      )}
    </GameShell>
  );
}

/** The end card over the darkened street. */
function endCard(parts: EndParts, t: RpText, data: { st: Stats; won: boolean; newBest: boolean } | null, locale: Locale): ReactNode {
  const { end } = parts;
  const st = data?.st;
  const acc = st && st.shots ? Math.round((st.hits / st.shots) * 100) : 0;
  return (
    <div className={s.end} data-won={data?.won || undefined}>
      <div className={s.endLeft}>
        <p className={s.kicker}>{t.title}</p>
        <h2 className={s.result}>{end.title}</h2>
        {end.body && (
          <p className={s.endBody}>
            {end.body} {data?.newBest && <em>{t.newBest}</em>}
          </p>
        )}
        {st && (
          <div className={s.tiles}>
            <div>
              <span>{t.kills}</span>
              <b>{st.kills}</b>
            </div>
            <div>
              <span>{t.heads}</span>
              <b>{st.heads}</b>
            </div>
            <div>
              <span>{t.accuracy}</span>
              <b>{acc}%</b>
            </div>
            <div>
              <span>{t.time}</span>
              <b>{`${Math.floor(st.secs / 60)}:${String(st.secs % 60).padStart(2, "0")}`}</b>
            </div>
            {st.mode === "endless" ? (
              <div>
                <span>{t.waves}</span>
                <b>{st.wave}</b>
              </div>
            ) : (
              <div>
                <span>{t.seals}</span>
                <b>{st.seals}</b>
              </div>
            )}
            <div>
              <span>{t.score}</span>
              <b>{st.score.toLocaleString(locale)}</b>
            </div>
          </div>
        )}
      </div>
      <div className={s.endRight}>
        <div className={s.extra}>
          {parts.badges}
          {parts.rewards}
        </div>
        <button type="button" className={s.go} onClick={end.primary.onClick} autoFocus>
          <b>{end.primary.label}</b>
        </button>
        <div className={s.three}>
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
