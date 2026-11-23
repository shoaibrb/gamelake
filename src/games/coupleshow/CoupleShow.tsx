"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { useVelvet } from "../shared/velvet/Velvet";
import { ROUNDS, type Q } from "./questions";
import { showStrings } from "./strings";
import c from "./coupleshow.module.css";

/**
 * Couple Show: a retro TV game show for two on one phone. Three rounds of four questions (two about each of
 * you). The one a question is about secretly picks their own answer, hands the phone over, and the partner
 * guesses; a match scores the guesser 10 / 20 / 30 points by round. Marquee bulbs, flip boards, score podiums.
 */
type Step = "setup" | "round" | "secret" | "pass" | "guess" | "reveal" | "end";
type Turn = { q: Q; about: 0 | 1 };

/** Self-hosted (public/fonts): no requests to Google. */
const FONTS = "/fonts/coupleshow.css";
const PTS = [10, 20, 30];
const NAMES_KEY = "gl-coupleshow-names";

function deal(): Turn[][] {
  return ROUNDS.map((bank) => {
    const a = [...bank];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a.slice(0, 4).map((q, k) => ({ q, about: (k % 2) as 0 | 1 }));
  });
}

function Digits({ n }: { n: number }) {
  return (
    <span className={c.digits} aria-hidden="true">
      {String(Math.min(999, n)).padStart(3, "0").split("").map((d, i) => (
        <b key={i}>{d}</b>
      ))}
    </span>
  );
}

export function CoupleShow({ locale }: { locale: Locale }) {
  const vel = useVelvet("coupleshow");
  const x = showStrings(locale);
  const [names, setNames] = useState<[string, string]>(["", ""]);
  const [step, setStep] = useState<Step>("setup");
  const [plan, setPlan] = useState<Turn[][]>(() => deal());
  const [r, setR] = useState(0);
  const [i, setI] = useState(0);
  const [pick, setPick] = useState(-1);
  const [guess, setGuess] = useState(-1);
  const [score, setScore] = useState<[number, number]>([0, 0]);
  const [hits, setHits] = useState(0);
  const [lastHit, setLastHit] = useState<number>(-1);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(x.hopsStart);
  const [profile, setProfile] = useState<Profile | null>(null);
  const particles = useRef<ParticlesHandle>(null);

  const say = useCallback((m: Mood, t: string) => {
    setMood(m);
    setQuip(t);
  }, []);

  useEffect(() => {
    setProfile(loadProfile());
    setPlan(deal());
    if (!document.querySelector("link[data-show-fonts]")) {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = FONTS;
      l.dataset.showFonts = "1";
      document.head.appendChild(l);
    }
    try {
      const n = JSON.parse(localStorage.getItem(NAMES_KEY) || "null");
      if (Array.isArray(n) && n.length === 2) setNames([String(n[0]), String(n[1])]);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const nm = (k: 0 | 1) => names[k].trim() || (k ? x.p2 : x.p1);
  const turn = plan[r]?.[i];
  const subj = turn ? turn.about : 0;
  const other = (subj ? 0 : 1) as 0 | 1;
  const opts = turn ? turn.q[locale].slice(1) : [];
  const prompt = turn ? turn.q[locale][0] : "";

  const start = () => {
    unlock();
    vel.sfx.pick();
    try {
      localStorage.setItem(NAMES_KEY, JSON.stringify(names));
    } catch {
      /* storage unavailable */
    }
    setPlan(deal());
    setR(0);
    setI(0);
    setScore([0, 0]);
    setHits(0);
    setLastHit(-1);
    setStep("round");
    say("happy", x.hopsStart);
  };

  const choose = (k: number) => {
    unlock();
    haptic(10);
    if (step === "secret") {
      vel.sfx.pick();
      setPick(k);
      setStep("pass");
    } else if (step === "guess") {
      setGuess(k);
      const hit = k === pick;
      if (hit) {
        const s: [number, number] = [...score];
        s[other] += PTS[r];
        setScore(s);
        setHits((h) => h + 1);
        setLastHit(other);
        vel.sfx.match();
        particles.current?.burst?.(window.innerWidth / 2, window.innerHeight / 2);
        say("win", x.hopsMatch);
      } else {
        setLastHit(-1);
        vel.sfx.miss();
        say("think", x.hopsMiss);
      }
      setStep("reveal");
    }
  };

  const next = () => {
    unlock();
    vel.sfx.next();
    setPick(-1);
    setGuess(-1);
    setLastHit(-1);
    if (i + 1 < plan[r].length) {
      setI(i + 1);
      setStep("secret");
    } else if (r + 1 < plan.length) {
      setR(r + 1);
      setI(0);
      setStep("round");
    } else {
      setStep("end");
      recordGame(profile ?? loadProfile(), { won: true, score: score[0] + score[1] + 50, difficulty: "coupleshow-same", daily: null, practice: false });
      setProfile(loadProfile());
      particles.current?.fireworks();
      vel.sfx.done();
      say("win", x.hopsEnd);
    }
  };

  const total = plan.reduce((a, rr) => a + rr.length, 0);
  const pct = hits / Math.max(1, total);

  const podium = (k: 0 | 1) => (
    <div className={`${c.podium} ${k ? c.blue : c.pink}`} data-hit={lastHit === k || undefined}>
      <Digits n={score[k]} />
      <div className={c.desk}>
        <span className={c.pname}>{nm(k)}</span>
        <span className={c.pstate}>{lastHit === k ? x.plus(PTS[r]) : step === "guess" && k === other ? x.thinking : " "}</span>
      </div>
    </div>
  );

  // the setup card; Menu lays it over a game in progress (VelvetFrame's peek)
  const setupCard = (
    <div className={c.setup}>
      <p className={c.tagline}>{x.tagline}</p>
      <ol className={c.steps}>
        {x.steps.map((s, k) => (
          <li key={k}>
            <b>{k + 1}</b>
            {s}
          </li>
        ))}
      </ol>
      <div className={c.names}>
        {([0, 1] as const).map((k) => (
          <label key={k} className={`${c.nameBox} ${k ? c.blue : c.pink}`}>
            <span>{x.nameLabel(k + 1)}</span>
            <input value={names[k]} maxLength={14} placeholder={k ? x.p2 : x.p1} onChange={(e) => setNames(k ? [names[0], e.target.value] : [e.target.value, names[1]])} />
          </label>
        ))}
      </div>
      <button type="button" className={c.buzz} onClick={start} data-v-leave>
        {x.start}
      </button>
    </div>
  );

  let body: React.ReactNode;
  if (step === "setup") {
    body = setupCard;
  } else if (step === "round") {
    body = (
      <div className={c.roundCard}>
        <span className={c.roundBig}>{x.roundTitle(r + 1)}</span>
        <span className={c.roundSub}>{x.roundSub[r]}</span>
        <button type="button" className={c.buzz} onClick={() => { unlock(); vel.sfx.next(); setStep("secret"); }}>
          {x.next}
        </button>
      </div>
    );
  } else if (step === "pass") {
    body = (
      <div className={c.roundCard}>
        <span className={c.curtain} aria-hidden="true" />
        <span className={c.roundSub}>{x.pass(nm(other))}</span>
        <button type="button" className={c.buzz} onClick={() => { unlock(); vel.sfx.next(); setStep("guess"); }}>
          {x.ready(nm(other))}
        </button>
      </div>
    );
  } else if (step === "end") {
    body = (
      <div className={c.endCard}>
        <span className={c.roundSub}>{x.matches}: {hits} / {total}</span>
        <h2 className={c.endTitle}>{x.endTitles[pct >= 0.66 ? 0 : pct >= 0.4 ? 1 : 2]}</h2>
        <p className={c.tagline}>{x.endBody(hits, total)}</p>
        <div className={c.row}>
          <button type="button" className={c.buzz} onClick={start}>
            {x.again}
          </button>
          <button type="button" className={c.ghost} onClick={() => { setStep("setup"); setNames(["", ""]); say("happy", x.hopsStart); }}>
            {x.newNames}
          </button>
        </div>
      </div>
    );
  } else {
    const showAns = step === "reveal";
    body = (
      <div className={c.qWrap}>
        <div className={c.qCard}>
          <span>{x.about(r + 1, nm(subj), PTS[r])}</span>
          <p>{prompt}</p>
          <em>{step === "secret" ? x.secret(nm(subj), nm(other)) : step === "guess" ? x.guess(nm(other), nm(subj)) : guess === pick ? x.match : x.miss}</em>
        </div>
        <div className={c.flips}>
          {opts.map((o, k) => (
            <button
              key={`${r}-${i}-${k}`}
              type="button"
              className={c.flip}
              data-pick={showAns && k === pick ? true : undefined}
              data-guess={showAns && k === guess && guess !== pick ? true : undefined}
              disabled={showAns}
              onClick={() => choose(k)}
              style={{ animationDelay: `${k * 70}ms` }}
            >
              {o}
            </button>
          ))}
        </div>
        {showAns && <p className={c.said}>{x.saidLine(nm(other), opts[guess] ?? "", nm(subj), opts[pick] ?? "")}</p>}
        {showAns && (
          <button type="button" className={c.buzz} onClick={next}>
            {r === plan.length - 1 && i === plan[r].length - 1 ? x.finish : x.next}
          </button>
        )}
      </div>
    );
  }

  return (
    <GameShell
      locale={locale}
      scene="coupleshow"
      modes={[{ id: "same", label: x.play }]}
      mode="same"
      onMode={() => undefined}
      stats={step === "setup" ? null : <span className={c.stat}>{step === "end" ? x.finish : x.roundOf(r + 1)}</span>}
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
      velvet={{
        peek: step !== "setup" ? setupCard : null,
        onMenu: () => {
          setStep("setup");
          setNames(["", ""]);
        },
      }}
    >
      <div className={c.root} data-step={step}>
        <div className={c.marquee}>
          <span>{x.marquee}</span>
        </div>
        {step === "setup" ? (
          body
        ) : (
          <div className={c.stage}>
            {podium(0)}
            <div className={c.center}>{body}</div>
            {podium(1)}
          </div>
        )}
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}
