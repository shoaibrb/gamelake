"use client";

import { gameName } from "@/lib/gameNames";
import { a11yStrings } from "@/games/shared/a11yStrings";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { useVelvet } from "../shared/velvet/Velvet";
import { FORTUNES } from "./fortunes";
import { fortuneStrings, PACKS, type PackId } from "./strings";
import f from "./fortune.module.css";

/**
 * Paper Fortune Teller (cootie catcher) for two, on kraft paper. One works the paper, the other picks:
 * a colour (it opens once per letter, across then down), a number (that many times), then a last number
 * whose flap is lifted to read the fortune. Packs of fortunes, or "Make your own": eight lines you write,
 * shared as a link (#t=…) so your partner plays the one you folded.
 */
type Phase = "color" | "spell" | "num" | "count" | "flap" | "reveal";
type Pk = PackId | "mine";

const COLS = [
  { fill: "#ff8fb1", edge: "#d9577e", dark: "#c24a6f" },
  { fill: "#b9a2ff", edge: "#8a6be0", dark: "#7a5bd0" },
  { fill: "#8fe0c0", edge: "#4fb08c", dark: "#3f9c79" },
  { fill: "#ffd36b", edge: "#d9a531", dark: "#c9952a" },
];
// pockets: top-left, top-right, bottom-right, bottom-left
const POCKET = [
  [-1, -1],
  [1, -1],
  [1, 1],
  [-1, 1],
];
/** Numbers seen when it opens across (1) and when it opens down (2), in the order they sit in the gap. */
const SHOWS: Record<1 | 2, number[]> = { 1: [1, 2, 5, 6], 2: [8, 7, 4, 3] };
const STEP_MS = 430;
const KEY = "gl-fortune-own";

function pick8(list: string[]) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, 8);
}
const enc = (lines: string[]) => {
  const b = btoa(unescape(encodeURIComponent(JSON.stringify(lines.map((x) => x.slice(0, 90))))));
  return b.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
};
const dec = (s: string): string[] | null => {
  try {
    const v = JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/")))));
    return Array.isArray(v) && v.length === 8 && v.every((x) => typeof x === "string") ? v.map((x: string) => x.slice(0, 90)) : null;
  } catch {
    return null;
  }
};

/** The closed teller seen from above: four pinched pockets, pulled apart across (open 1) or down (open 2). */
function Closed({ name, open, labels, onColor, nums, onNum, hot }: { name: string; open: 0 | 1 | 2; labels?: string[]; onColor?: (k: number) => void; nums?: number[]; onNum?: (n: number) => void; hot: number }) {
  const g = open === 0 ? 0 : 34;
  const P = 82;
  return (
    <svg className={f.teller} viewBox="-200 -200 400 400" role="img" aria-label={name}>
      <ellipse cx="0" cy="186" rx="150" ry="12" fill="rgba(80,40,30,.22)" />
      {open !== 0 && (
        <g className={f.gap}>
          {open === 1 ? <rect x={-g} y={-170} width={g * 2} height={340} rx="10" fill="#5a2f22" /> : <rect x={-170} y={-g} width={340} height={g * 2} rx="10" fill="#5a2f22" />}
          {(nums ?? []).map((n, i) => {
            const at = [-125, -45, 45, 125][i];
            const [x, y] = open === 1 ? [0, at] : [at, 0];
            return (
              <g key={n} className={onNum ? f.numBtn : undefined} onClick={onNum ? () => onNum(n) : undefined} role={onNum ? "button" : undefined} aria-label={onNum ? String(n) : undefined}>
                <circle cx={x} cy={y} r="24" fill={onNum ? "#fff4e8" : "#f3dcc6"} stroke="#e2465b" strokeWidth={onNum ? 3 : 0} />
                <text x={x} y={y + 9} textAnchor="middle" className={f.numTxt}>
                  {n}
                </text>
              </g>
            );
          })}
        </g>
      )}
      {POCKET.map(([sx, sy], k) => {
        const dx = open === 1 ? sx * g : 0;
        const dy = open === 2 ? sy * g : 0;
        const cx = sx * (P + 2) + dx;
        const cy = sy * (P + 2) + dy;
        const c = COLS[k];
        const h = P;
        return (
          <g
            key={k}
            className={`${f.pocket} ${onColor ? f.pick : ""} ${hot === k ? f.hot : ""}`}
            style={{ transform: `translate(${cx}px, ${cy}px)` }}
            onClick={onColor ? () => onColor(k) : undefined}
            role={onColor ? "button" : undefined}
            aria-label={onColor && labels ? labels[k] : undefined}
          >
            <path d={`M${-h} ${-h}H${h}L0 0Z`} fill={c.fill} />
            <path d={`M${h} ${-h}V${h}L0 0Z`} fill={c.edge} />
            <path d={`M${h} ${h}H${-h}L0 0Z`} fill={c.dark} />
            <path d={`M${-h} ${h}V${-h}L0 0Z`} fill={c.fill} opacity=".85" />
            <path d={`M${-h} ${-h}L${h} ${h}M${h} ${-h}L${-h} ${h}`} stroke="rgba(255,255,255,.35)" strokeWidth="1.5" />
            <rect x={-h} y={-h} width={h * 2} height={h * 2} fill="none" stroke={c.dark} strokeWidth="2" />
            {labels && (
              <text x="0" y="12" textAnchor="middle" className={f.colTxt}>
                {labels[k]}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** The teller opened flat: eight numbered triangles round the middle, the picked one lifted to show its fortune. */
function Flat({ name, picked }: { name: string; picked: number }) {
  const h = 150;
  const pts = [
    [-h, -h],
    [0, -h],
    [h, -h],
    [h, 0],
    [h, h],
    [0, h],
    [-h, h],
    [-h, 0],
  ];
  return (
    <svg className={f.teller} viewBox="-200 -200 400 400" role="img" aria-label={name}>
      <ellipse cx="0" cy="186" rx="150" ry="12" fill="rgba(80,40,30,.22)" />
      {POCKET.map(([sx, sy], k) => (
        <path key={k} d={`M${sx * h} ${sy * h - sy * 60}L${sx * h + sx * 48} ${sy * h + sy * 48}L${sx * h - sx * 60} ${sy * h}Z`} fill={COLS[k].fill} stroke={COLS[k].edge} strokeWidth="2" />
      ))}
      {pts.map((a, i) => {
        const b = pts[(i + 1) % 8];
        const n = i + 1;
        const on = n === picked;
        const mx = (a[0] + b[0]) / 3;
        const my = (a[1] + b[1]) / 3;
        return (
          <g key={i} className={on ? f.lifted : undefined}>
            <path d={`M0 0L${a[0]} ${a[1]}L${b[0]} ${b[1]}Z`} fill={on ? "#ffe3e8" : i % 2 ? "#fff4e8" : "#ffe2d2"} stroke="#e8b8a4" strokeWidth="1.5" />
            {on && <circle cx={mx} cy={my} r="22" fill="#e2465b" />}
            <text x={mx} y={my + 9} textAnchor="middle" className={f.numTxt} fill={on ? "#fff" : undefined}>
              {n}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function Fortune({ locale }: { locale: Locale }) {
  const vel = useVelvet("fortune");
  const x = fortuneStrings(locale);
  const [mode, setMode] = useState<"play" | "make">("play");
  const [pack, setPack] = useState<Pk>("love");
  const [slots, setSlots] = useState<string[]>(() => FORTUNES.love[locale].slice(0, 8));
  const [own, setOwn] = useState<string[]>(() => Array(8).fill(""));
  const [shared, setShared] = useState(false);
  const [phase, setPhase] = useState<Phase>("color");
  const [open, setOpen] = useState<0 | 1 | 2>(0);
  const [hot, setHot] = useState(-1);
  const [color, setColor] = useState(-1);
  const [spell, setSpell] = useState("");
  const [picked, setPicked] = useState(0);
  const [target, setTarget] = useState(0);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(x.hopsStart);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [note, setNote] = useState("");
  const particles = useRef<ParticlesHandle>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const say = useCallback((m: Mood, t: string) => {
    setMood(m);
    setQuip(t);
  }, []);
  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  useEffect(() => {
    setProfile(loadProfile());
    setSlots(pick8(FORTUNES.love[locale]));
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "null");
      if (Array.isArray(saved) && saved.length === 8) setOwn(saved.map(String));
    } catch {
      /* storage unavailable */
    }
    const m = window.location.hash.match(/[#&]t=([A-Za-z0-9_-]+)/);
    const got = m ? dec(m[1]) : null;
    if (got) {
      setSlots(got);
      setPack("mine");
      setShared(true);
    }
    return clear;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const reset = () => {
    clear();
    setPhase("color");
    setOpen(0);
    setHot(-1);
    setColor(-1);
    setSpell("");
    setPicked(0);
    say("happy", x.hopsStart);
  };

  /** Open and close `n` times (across, down, across …), then call `done` with the way it ends open. */
  const flip = (n: number, onStep: (i: number) => void, done: (o: 1 | 2) => void) => {
    let o: 1 | 2 = open === 1 ? 2 : 1;
    for (let i = 0; i < n; i++) {
      const oi = o;
      timers.current.push(
        setTimeout(() => {
          setOpen(oi);
          onStep(i);
          vel.sfx.tap();
          haptic(6);
        }, i * STEP_MS),
      );
      o = o === 1 ? 2 : 1;
    }
    const last: 1 | 2 = o === 1 ? 2 : 1;
    timers.current.push(setTimeout(() => done(last), n * STEP_MS + 200));
  };

  const chooseColor = (k: number) => {
    if (phase !== "color") return;
    unlock();
    vel.sfx.pick();
    setColor(k);
    setHot(k);
    setPhase("spell");
    say("think", x.hopsSpell);
    const letters = Array.from(x.colors[k].replace(/\s/g, ""));
    flip(
      letters.length,
      (i) => setSpell(letters.slice(0, i + 1).join("-").toLocaleUpperCase(locale)),
      () => {
        setHot(-1);
        setPhase("num");
      },
    );
  };

  const chooseNum = (n: number) => {
    if (phase === "num") {
      unlock();
      vel.sfx.pick();
      setPhase("count");
      setTarget(n);
      flip(
        n,
        (i) => setSpell(String(i + 1)),
        () => setPhase("flap"),
      );
    } else if (phase === "flap") {
      unlock();
      vel.sfx.reveal();
      setPicked(n);
      setPhase("reveal");
      recordGame(profile ?? loadProfile(), { won: true, score: 100, difficulty: "fortune-same", daily: null, practice: false });
      setProfile(loadProfile());
      particles.current?.fireworks();
      setTimeout(() => vel.sfx.done(), 250);
      say("win", x.hopsDone);
    }
  };

  const fold = (p: Pk = pack) => {
    if (p === "mine") setSlots(own.map((v, i) => v.trim() || FORTUNES.love[locale][i]));
    else setSlots(pick8(FORTUNES[p][locale]));
    setPack(p);
    setShared(false);
    reset();
  };

  const packName = (p: Pk) => (p === "mine" ? x.mine : x.packs[p]);
  const fortune = slots[(picked || 1) - 1];

  const share = async (text: string, url: string, done: string) => {
    try {
      if (navigator.share) await navigator.share({ text, url });
      else {
        await navigator.clipboard.writeText(`${text} ${url}`);
        setNote(done);
        setTimeout(() => setNote(""), 2000);
      }
    } catch {
      /* cancelled */
    }
  };

  const prompt =
    phase === "color" ? x.tapColor : phase === "spell" ? spell + "…" : phase === "num" ? x.pickNumber : phase === "count" ? `${x.counting(target)} ${spell}` : phase === "flap" ? x.pickFlap : "";

  let stage: React.ReactNode;
  if (mode === "make") {
    stage = (
      <div className={f.make}>
        <h2 className={f.title}>{x.makeTitle}</h2>
        <p className={f.body}>{x.makeBody}</p>
        <div className={f.slots}>
          {own.map((v, i) => (
            <label key={i} className={f.slot}>
              <span>{x.slot(i + 1)}</span>
              <input
                value={v}
                maxLength={90}
                placeholder={x.ph}
                onChange={(e) => {
                  const nx = own.map((o, j) => (j === i ? e.target.value : o));
                  setOwn(nx);
                  try {
                    localStorage.setItem(KEY, JSON.stringify(nx));
                  } catch {
                    /* storage unavailable */
                  }
                }}
              />
            </label>
          ))}
        </div>
        <div className={f.row}>
          <button
            type="button"
            className={f.tag}
            onClick={() => {
              setMode("play");
              fold("mine");
            }}
          >
            {x.useMine}
          </button>
          <button
            type="button"
            className={f.ghost}
            onClick={() => {
              const lines = own.map((v, i) => v.trim() || FORTUNES.love[locale][i]);
              const url = `${window.location.href.split(/[?#]/)[0]}#t=${enc(lines)}`;
              void share(x.fromPartner, url, x.linkCopied);
            }}
          >
            {note || x.send}
          </button>
        </div>
      </div>
    );
  } else {
    stage = (
      <div className={f.play}>
        <div className={f.board}>
          {phase === "reveal" ? (
            <Flat name={`${gameName("fortune", locale)}, ${a11yStrings[locale].opened}`} picked={picked} />
          ) : (
            <Closed
              name={gameName("fortune", locale)}
              open={open}
              hot={hot}
              labels={phase === "color" || phase === "spell" ? x.colors : undefined}
              onColor={phase === "color" ? chooseColor : undefined}
              nums={open ? SHOWS[open] : undefined}
              onNum={phase === "num" || phase === "flap" ? chooseNum : undefined}
            />
          )}
          {phase !== "reveal" && (
            <p className={f.prompt} aria-live="polite">
              {prompt}
            </p>
          )}
        </div>
        <div className={f.side}>
          <span className={f.kicker}>{shared ? x.fromPartner : x.kicker}</span>
          <h2 className={f.title}>{x.title}</h2>
          <div className={f.chips}>
            {[...PACKS, ...(own.some((v) => v.trim()) || pack === "mine" ? (["mine"] as Pk[]) : [])].map((p) => (
              <button key={p} type="button" className={f.chip} aria-pressed={pack === p} onClick={() => fold(p)}>
                {packName(p)}
              </button>
            ))}
          </div>
          {phase === "reveal" ? (
            <div className={f.reveal}>
              <span>{x.flap(picked, packName(pack))}</span>
              <p>{fortune}</p>
            </div>
          ) : (
            <ol className={f.steps}>
              {x.steps.map((st, i) => {
                const at = phase === "color" || phase === "spell" ? 0 : phase === "num" || phase === "count" ? 1 : 2;
                return (
                  <li key={i} data-done={i < at || undefined} data-now={i === at || undefined}>
                    <b>{i < at ? "✓" : i + 1}</b>
                    <span>
                      {st}
                      {i === 0 && color >= 0 && <em> · {x.colors[color]}</em>}
                    </span>
                  </li>
                );
              })}
            </ol>
          )}
          <div className={f.row}>
            {phase === "reveal" ? (
              <>
                <button type="button" className={f.tag} onClick={reset}>
                  {x.again}
                </button>
                <button type="button" className={f.ghost} onClick={() => void share(x.shareText(fortune), window.location.href.split(/[?#]/)[0], x.copied)}>
                  {note || x.share}
                </button>
              </>
            ) : null}
            <button type="button" className={phase === "reveal" ? f.link : f.tag} onClick={() => fold()}>
              {x.fold}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <GameShell
      locale={locale}
      scene="fortune"
      modes={[
        { id: "play", label: x.play },
        { id: "make", label: x.make },
      ]}
      mode={mode}
      onMode={(m) => {
        clear();
        setMode(m as "play" | "make");
        if (m === "make") say("happy", x.hopsMake);
        else reset();
      }}
      stats={<span className={f.stat}>{packName(pack)}</span>}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={null}
      help={x.help}
      teach={null}
      together
      edge
      noCoach
      look={vel.look}
      lookStyle={vel.style}
      velvet={{}}
    >
      <div className={f.root} data-v-safe="" data-mode={mode}>
        {stage}
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}
