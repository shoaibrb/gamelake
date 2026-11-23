"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, unlock } from "../shared/sfx";
import { countOut, PER, pickIdeas, ringsAt, type Step } from "./engine";
import { CATS, mashStrings, type CatId } from "./strings";
import { useVelvet, velvetCss } from "../shared/velvet/Velvet";
import m from "./mash.module.css";

/**
 * MASH on a sheet of notebook paper that fills the frame: six lines of four options (the first is always
 * Mansion / Apartment / Shack / House), a spiral that sets the magic number, then the counting crosses
 * options out one by one until each line has one left. A playful toy that leads into the longer games.
 */
type Screen = "setup" | "spiral" | "count" | "result";

/** Self-hosted (public/fonts): no requests to Google. */
const FONTS = "/fonts/mash.css";

function spiralPath(rings: number, size: number) {
  const c = size / 2;
  const turns = rings;
  const max = c - 6;
  let d = "";
  const steps = turns * 48;
  for (let i = 0; i <= steps; i++) {
    const a = (i / 48) * Math.PI * 2;
    const r = (i / steps) * max;
    const x = c + r * Math.cos(a);
    const y = c + r * Math.sin(a);
    d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
}

export function Mash({ locale }: { locale: Locale }) {
  const vel = useVelvet("mash");
  const x = mashStrings(locale);
  const [screen, setScreen] = useState<Screen>("setup");
  const [name, setName] = useState("");
  const [opts, setOpts] = useState<Record<CatId, string[]>>(() => ({
    home: [...mashStrings(locale).homes],
    trip: mashStrings(locale).ideas.trip.slice(0, PER),
    job: mashStrings(locale).ideas.job.slice(0, PER),
    pet: mashStrings(locale).ideas.pet.slice(0, PER),
    ride: mashStrings(locale).ideas.ride.slice(0, PER),
    date: mashStrings(locale).ideas.date.slice(0, PER),
  }));
  const [rings, setRings] = useState(3);
  const [magic, setMagic] = useState(0);
  const [hl, setHl] = useState(-1);
  const [out, setOut] = useState<Set<number>>(new Set());
  const [left, setLeft] = useState<number[] | null>(null);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(x.hopsStart);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [copied, setCopied] = useState(false);
  const particles = useRef<ParticlesHandle>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const spinStart = useRef(0);
  const raf = useRef(0);

  const say = useCallback((md: Mood, text: string) => {
    setMood(md);
    setQuip(text);
  }, []);

  useEffect(() => {
    setProfile(loadProfile());
    // the handwriting fonts, only on this game's page
    if (!document.querySelector(`link[data-mash-fonts]`)) {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = FONTS;
      l.dataset.mashFonts = "1";
      document.head.appendChild(l);
    }
    // fresh ideas on every visit
    const r = Math.random;
    setOpts((o) => ({ ...o, trip: pickIdeas(x.ideas.trip, PER, r), job: pickIdeas(x.ideas.job, PER, r), pet: pickIdeas(x.ideas.pet, PER, r), ride: pickIdeas(x.ideas.ride, PER, r), date: pickIdeas(x.ideas.date, PER, r) }));
    return () => {
      timers.current.forEach(clearTimeout);
      cancelAnimationFrame(raf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    cancelAnimationFrame(raf.current);
  };

  const spin = () => {
    unlock();
    clearTimers();
    setScreen("spiral");
    setOut(new Set());
    setLeft(null);
    setHl(-1);
    say("think", x.hopsSpin);
    spinStart.current = performance.now();
    const tick = () => {
      const r = ringsAt(performance.now() - spinStart.current);
      setRings((v) => {
        if (v !== r) vel.sfx.tap();
        return r;
      });
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  const stop = () => {
    cancelAnimationFrame(raf.current);
    const n = ringsAt(performance.now() - spinStart.current);
    setRings(n);
    setMagic(n);
    haptic(20);
    vel.sfx.pick();
    const { steps, left: lf } = countOut(n);
    setScreen("count");
    // the counting: highlight each option passed, cross out every n-th; about 7 seconds at most
    const visits = steps.reduce((a, s) => a + s.visits.length, 0);
    const per = Math.max(20, Math.min(70, 4600 / visits));
    let t = 900;
    const crossed = new Set<number>();
    steps.forEach((s: Step) => {
      s.visits.forEach((v) => {
        timers.current.push(setTimeout(() => setHl(v), t));
        t += per;
      });
      timers.current.push(
        setTimeout(() => {
          crossed.add(s.out);
          setOut(new Set(crossed));
          vel.sfx.tap();
        }, t),
      );
      t += per * 1.5;
    });
    timers.current.push(setTimeout(() => finish(lf), t + 300));
  };

  const finish = (lf: number[]) => {
    clearTimers();
    setHl(-1);
    setLeft(lf);
    setScreen("result");
    recordGame(profile ?? loadProfile(), { won: true, score: 120, difficulty: "mash-same", daily: null, practice: false });
    setProfile(loadProfile());
    vel.sfx.done();
    particles.current?.fireworks();
    say("win", x.hopsDone);
  };

  const skip = () => {
    const { steps, left: lf } = countOut(magic);
    setOut(new Set(steps.map((s) => s.out)));
    finish(lf);
  };

  const shuffle = (c: Exclude<CatId, "home">) => {
    setOpts({ ...opts, [c]: pickIdeas(x.ideas[c], PER, Math.random) });
    vel.sfx.tap();
  };
  const values = (lf: number[]) => Object.fromEntries(CATS.map((c, l) => [c, opts[c][lf[l]]?.trim() || "?"])) as Record<CatId, string>;

  const sheet = (editable: boolean) => (
    <div className={m.grid}>
      {CATS.map((c, l) => (
        <div key={c} className={m.col}>
          <div className={m.colHead}>
            <span className={m.cat}>{x.cats[c]}</span>
            {editable && c !== "home" && (
              <button type="button" className={m.dice} aria-label={x.shuffle(x.cats[c])} onClick={() => shuffle(c)}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <rect x="4" y="4" width="16" height="16" rx="4" />
                  <circle cx="9" cy="9" r="1.4" />
                  <circle cx="15" cy="15" r="1.4" />
                  <circle cx="15" cy="9" r="1.4" />
                  <circle cx="9" cy="15" r="1.4" />
                </svg>
              </button>
            )}
          </div>
          {opts[c].map((v, k) => {
            const idx = l * PER + k;
            const gone = out.has(idx);
            const won = left !== null && left[l] === k;
            return editable && c !== "home" ? (
              <input
                key={k}
                className={m.opt}
                value={v}
                maxLength={28}
                aria-label={`${x.cats[c]} ${k + 1}`}
                onChange={(e) => setOpts({ ...opts, [c]: opts[c].map((o, j) => (j === k ? e.target.value : o)) })}
              />
            ) : (
              <span key={k} className={`${m.opt} ${m.optRead} ${gone ? m.gone : ""} ${hl === idx ? m.hl : ""} ${won ? m.won : ""}`}>
                {c === "home" && <b className={m.letter}>{"MASH"[k]}</b>}
                {v || "?"}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );

  // the setup card; Menu lays it over a game in progress (VelvetFrame's peek)
  const setupCard = (
    <div className={m.setup}>
      <div className={m.top}>
        <div className={m.letters} aria-hidden="true">
          {"MASH".split("").map((ch, k) => (
            <span key={k} style={{ transform: `rotate(${[-4, 3, -2, 5][k]}deg)` }} className={k === 0 ? m.red : ""}>
              {ch}
            </span>
          ))}
        </div>
        <div className={m.intro}>
          <h2 className={m.title}>{x.setupTitle}</h2>
          <p className={m.note}>{x.setupBody}</p>
        </div>
      </div>
      <label className={m.nameLine}>
        <span>{x.whose}</span>
        <input value={name} maxLength={16} placeholder={x.namePh} onChange={(e) => setName(e.target.value)} />
      </label>
      {sheet(true)}
      <p className={m.tip}>{x.partnerTip}</p>
      <button type="button" className={m.go} onClick={spin} data-v-leave>
        {x.ready}
      </button>
    </div>
  );

  let body: React.ReactNode;
  if (screen === "setup") {
    body = setupCard;
  } else if (screen === "spiral") {
    body = (
      <div className={m.spiralWrap}>
        <h2 className={m.title}>{x.spiralTitle}</h2>
        <p className={m.note}>{x.spiralBody}</p>
        <svg className={m.spiral} viewBox="0 0 240 240" aria-hidden="true">
          <path d={spiralPath(rings, 240)} />
        </svg>
        <span className={m.ringCount}>{rings}</span>
        <button type="button" className={m.go} onClick={stop}>
          {x.stop}
        </button>
      </div>
    );
  } else if (screen === "count") {
    body = (
      <div className={m.counting}>
        <div className={m.countHead}>
          <span className={m.magic}>{x.magic(magic)}</span>
          <button type="button" className={m.skip} onClick={skip}>
            {x.skip}
          </button>
        </div>
        <p className={m.note}>{x.counting(magic)}</p>
        {sheet(false)}
      </div>
    );
  } else {
    const v = values(left ?? [0, 0, 0, 0, 0, 0]);
    const share = async () => {
      const text = x.shareText(name.trim(), v);
      const url = window.location.href.split("?")[0];
      try {
        if (navigator.share) await navigator.share({ text, url });
        else {
          await navigator.clipboard.writeText(`${text} ${url}`);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        }
      } catch {
        /* cancelled */
      }
    };
    body = (
      <div className={m.result}>
        <div className={m.fortune}>
          <span className={m.magicSmall}>{x.magic(magic)}</span>
          <h2 className={m.futureTitle}>{x.future(name.trim())}</h2>
          <ul className={m.lines}>
            {x.lines(v).map((ln, k) => (
              <li key={k}>{ln}</li>
            ))}
          </ul>
        </div>
        <div className={m.resultSide}>
          {sheet(false)}
          <div className={m.actions}>
            <button type="button" className={m.go} onClick={spin}>
              {x.again}
            </button>
            <div className={m.two}>
              <button
                type="button"
                className={m.ghost}
                onClick={() => {
                  setScreen("setup");
                  setOut(new Set());
                  setLeft(null);
                  setName("");
                  say("happy", x.hopsStart);
                }}
              >
                {x.swap}
              </button>
              <button type="button" className={m.ghost} onClick={share}>
                {copied ? x.copied : x.share}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <GameShell
      locale={locale}
      scene="mash"
      modes={[{ id: "play", label: x.play }]}
      mode="play"
      onMode={() => undefined}
      stats={null}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      end={null}
      help={x.setupBody}
      teach={null}
      together
      edge
      noCoach
      look={vel.look}
      lookStyle={vel.style}
      velvet={{
        peek: screen !== "setup" ? setupCard : null,
        onMenu: () => {
          setScreen("setup");
          setOut(new Set());
          setLeft(null);
          setName("");
        },
      }}
    >
      <div className={m.root} data-v-safe="" data-screen={screen}>
        <div className={m.paper}>{body}</div>
      </div>
      <Particles ref={particles} />
    </GameShell>
  );
}
