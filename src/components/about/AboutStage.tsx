"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { AboutWords } from "@/lib/aboutPage";
import s from "./about.module.css";

export type AboutGame = { id: string; name: string; href: string; cover: string };

/** Each tile kind's class, in the same order as the server's TILE_GAMES. */
const KINDS = [s.wood, s.target, s.ball, s.flag, s.sq, s.pitch, s.card, s.tileM, s.led, s.chalk];
const FACES = ["idle", "happy", "think", "win"];
/** Floating game pieces: kind, left, top, how strongly they follow the pointer. */
const PIECES: [string, string, string, number][] = [
  ["die", "6%", "14%", 1.4],
  ["ball", "88%", "10%", 2.2],
  ["pawn", "10%", "64%", 1.8],
  ["card", "86%", "60%", 1.2],
  ["token", "26%", "4%", 0.8],
  ["domino", "72%", "82%", 1.6],
];
const PIPS: Record<number, number[]> = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
const CONFETTI = ["#83ee80", "#f3c969", "#d7263d", "#7df9ff", "#2f7de1", "#fffdf7"];

const fill = (t: string, v: Record<string, string>) => t.replace(/\{(\w+)\}/g, (_, k: string) => v[k] ?? "");
const any = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

export function AboutStage({
  w,
  tileGames,
  moods,
  ribbon,
  solo,
  online,
  dev,
}: {
  w: AboutWords;
  tileGames: string[];
  moods: AboutGame[][];
  ribbon: string[];
  solo: AboutGame[];
  online: AboutGame[];
  dev: string;
}) {
  const root = useRef<HTMLElement>(null);
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});
  const [mood, setMood] = useState(0);
  const [face, setFace] = useState(0);
  const [die, setDie] = useState(5);
  const [rolling, setRolling] = useState(false);
  const [rolled, setRolled] = useState<AboutGame | null>(null);
  const [chalk, setChalk] = useState(0);
  const [burst, setBurst] = useState(0);
  const [copied, setCopied] = useState(false);
  const [off, setOff] = useState("");
  const timers = useRef<number[]>([]);
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));

  // The pointer moves the glow, the pieces, the tiles and Hops through two CSS variables: no re-render per move.
  useEffect(() => {
    const el = root.current;
    let raf = 0;
    const move = (e: PointerEvent) => {
      if (raf || e.pointerType === "touch") return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        el?.style.setProperty("--mx", ((e.clientX / innerWidth) * 2 - 1).toFixed(3));
        el?.style.setProperty("--my", ((e.clientY / innerHeight) * 2 - 1).toFixed(3));
      });
    };
    addEventListener("pointermove", move, { passive: true });
    const t = timers.current;
    return () => {
      removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
      t.forEach(clearTimeout);
    };
  }, []);

  let n = 0;
  const total = w.lines.join("").replace(/ /g, "").length;
  const flips = Object.values(flipped).filter(Boolean).length;
  const tileNote = flips === 0 ? "" : flips < 6 ? w.tiles[0] : flips < total ? w.tiles[1] : w.tiles[2];

  const go = (list: AboutGame[], invite: boolean) => {
    const g = any(list);
    if (!g) return;
    setOff(fill(invite ? w.table : w.off, { g: g.name }));
    later(() => location.assign(g.href), 450);
  };

  const roll = () => {
    if (rolling) return;
    setRolling(true);
    setRolled(null);
    for (let k = 1; k <= 8; k++) later(() => setDie(1 + Math.floor(Math.random() * 6)), k * 100);
    later(() => {
      setRolling(false);
      setRolled(any(solo));
    }, 900);
  };

  const copy = () => {
    navigator.clipboard?.writeText("hello@gamelake.com").catch(() => {});
    setBurst((b) => b + 1);
    setCopied(true);
    later(() => setCopied(false), 2600);
  };

  return (
    <main ref={root} className={s.page}>
      <section className={s.hero}>
        <div className={s.pieces} aria-hidden="true">
          {PIECES.map(([kind, x, y, k], i) => (
            <span key={kind} className={s.pieceAt} style={{ left: x, top: y, "--k": k } as CSSProperties}>
              <span className={s.piece} style={{ animationDelay: `${-i * 1.3}s` }}>
                <Piece kind={kind} />
              </span>
            </span>
          ))}
        </div>
        <h1 className={s.sr}>{w.lines.join(" ")}</h1>
        <div className={s.tiles}>
          {w.lines.map((line, li) => {
            const words = line.split(" ");
            const longest = Math.max(...words.map((x) => [...x].length));
            return (
              <div key={li} className={s.line} style={{ "--n": longest } as CSSProperties}>
                {words.map((word, wi) => (
                  <span key={wi} className={s.word}>
                    {[...word].map((ch, ci) => {
                      const i = n++;
                      const kind = i % KINDS.length;
                      const on = !!flipped[i];
                      const game = tileGames[kind];
                      return (
                        <button
                          key={ci}
                          type="button"
                          className={`${s.tile} ${on ? s.on : ""}`}
                          aria-label={fill(w.tileLabel, { ch, g: game })}
                          aria-pressed={on}
                          style={{ animationDelay: `${(i * 0.07).toFixed(2)}s`, "--fx": i % 2 ? 4 : -3, "--fy": (i % 3) - 1 } as CSSProperties}
                          onClick={() => setFlipped((f) => ({ ...f, [i]: !on }))}
                        >
                          <span className={`${s.face} ${KINDS[kind]}`}>{ch}</span>
                          <span className={s.back}>{game}</span>
                        </button>
                      );
                    })}
                  </span>
                ))}
              </div>
            );
          })}
        </div>
        <p className={s.lead}>{w.lead}</p>
        <div className={s.ctas}>
          <button type="button" className={s.primary} onClick={() => go(solo, false)}>
            {w.start}
          </button>
          <button type="button" className={s.secondary} onClick={() => go(online, true)}>
            {w.invite}
          </button>
        </div>
        <p className={s.note} aria-live="polite">
          {off || tileNote}
        </p>
      </section>

      <div className={s.ribbons} aria-hidden="true">
        {[ribbon, [...ribbon].reverse()].map((row, ri) => (
          <div key={ri} className={`${s.ribbon} ${ri ? s.rev : ""}`}>
            {[...row, ...row].map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element -- static export
              <img key={i} src={src} alt="" width={170} height={170} loading="lazy" decoding="async" />
            ))}
          </div>
        ))}
      </div>

      <section className={s.letter}>
        <div className={s.hopsCol}>
          <button type="button" className={s.hops} aria-label={w.poke} onClick={() => setFace((f) => (f + 1) % FACES.length)}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
            <img src={`/hop/face-${FACES[face]}.svg`} alt="" width={160} height={160} />
          </button>
          <p className={s.hand} aria-live="polite">
            {w.hops[face]}
          </p>
        </div>
        <div>
          <h2 className={s.h2}>{w.hi}</h2>
          {w.letter.map((p) => (
            <p key={p} className={s.para}>
              {p}
            </p>
          ))}
          <p className={s.sign}>{w.sign}</p>
        </div>
      </section>

      <section className={s.moodSec}>
        <h2 className={s.h2}>{w.moodTitle}</h2>
        <div className={s.chips} role="group" aria-label={w.moodGroup}>
          {w.moods.map(([name], i) => (
            <button key={name} type="button" className={s.chip} aria-pressed={i === mood} onClick={() => setMood(i)}>
              {name}
            </button>
          ))}
        </div>
        <p className={s.moodLine}>{w.moods[mood]?.[1]}</p>
        <div key={mood} className={s.deal}>
          {(moods[mood] ?? []).map((g, j) => (
            <a key={g.id} href={g.href} className={s.dealCard} style={{ animationDelay: `${j * 0.09}s` }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
              <img src={g.cover} alt="" width={720} height={720} loading="lazy" decoding="async" />
              <span>{g.name}</span>
            </a>
          ))}
        </div>
      </section>

      <section className={s.dieSec}>
        <div className={s.dieGrid}>
          <div>
            <h2 className={s.h2}>{w.dieTitle}</h2>
            <p className={s.dieLead}>{w.dieLead}</p>
            <button type="button" className={`${s.die} ${rolling ? s.rolling : ""}`} aria-label={w.roll} onClick={roll}>
              {Array.from({ length: 9 }, (_, i) => (
                <span key={i} style={{ visibility: PIPS[die].includes(i) ? "visible" : "hidden" }} />
              ))}
            </button>
          </div>
          <div className={s.landing} aria-live="polite">
            {rolled ? (
              <a key={rolled.id} href={rolled.href} className={s.rolled}>
                {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                <img src={rolled.cover} alt="" width={720} height={720} />
                <b>{rolled.name}</b>
                <span>{w.playIt}</span>
              </a>
            ) : (
              <p className={s.hand}>{w.lands}</p>
            )}
          </div>
        </div>
      </section>

      <section className={s.board}>
        <div className={s.boardGrid}>
          <div>
            <h2 className={s.chalkTitle}>{w.rulesTitle}</h2>
            <button type="button" className={s.wipe} onClick={() => setChalk((c) => c + 1)}>
              {w.wipe}
            </button>
          </div>
          <ul key={chalk} className={s.rules}>
            {w.rules.map((r, i) => (
              <li key={r} style={{ animationDelay: `${0.1 + i * 0.6}s` }}>
                {r}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className={s.hello}>
        <h2 className={s.h2}>{w.helloTitle}</h2>
        <p className={s.helloLead}>{w.helloLead}</p>
        <div className={s.mailWrap}>
          <button type="button" className={s.mail} title={w.copy} onClick={copy}>
            hello@gamelake.com
          </button>
          {burst > 0 && (
            <span key={burst} className={s.bits} aria-hidden="true">
              {Array.from({ length: 18 }, (_, i) => {
                const a = (i / 18) * Math.PI * 2;
                return (
                  <span
                    key={i}
                    style={
                      {
                        background: CONFETTI[i % CONFETTI.length],
                        "--x": `${Math.round(Math.cos(a) * (90 + ((i * 37) % 90)))}px`,
                        "--y": `${Math.round(Math.sin(a) * (60 + ((i * 53) % 70)))}px`,
                        "--r": `${(i * 97) % 540}deg`,
                      } as CSSProperties
                    }
                  />
                );
              })}
            </span>
          )}
        </div>
        <p className={s.copied} aria-live="polite">
          {copied ? w.copied : ""}
        </p>
        <p className={s.dev}>
          {w.dev} <a href={dev}>{w.devLink}</a>
        </p>
        <p className={s.small}>{w.licences}</p>
      </section>
    </main>
  );
}

function Piece({ kind }: { kind: string }) {
  switch (kind) {
    case "die":
      return (
        <svg width="54" height="54" viewBox="0 0 54 54">
          <rect x="3" y="3" width="48" height="48" rx="11" fill="#fffdf7" />
          <circle cx="16" cy="16" r="5" fill="#13151c" />
          <circle cx="27" cy="27" r="5" fill="#13151c" />
          <circle cx="38" cy="38" r="5" fill="#13151c" />
        </svg>
      );
    case "ball":
      return (
        <svg width="58" height="58" viewBox="0 0 58 58">
          <circle cx="29" cy="29" r="27" fill="#16181f" />
          <circle cx="29" cy="29" r="12" fill="#fff" />
          <text x="29" y="35" fontSize="16" fontWeight="800" textAnchor="middle" fontFamily="Figtree, sans-serif">
            8
          </text>
          <circle cx="19" cy="17" r="5" fill="#fff" opacity=".25" />
        </svg>
      );
    case "pawn":
      return (
        <svg width="44" height="62" viewBox="0 0 44 62">
          <circle cx="22" cy="13" r="10" fill="#f3c969" />
          <path d="M14 26h16l5 24H9z" fill="#f3c969" />
          <rect x="5" y="50" width="34" height="9" rx="4" fill="#c99a3b" />
        </svg>
      );
    case "card":
      return (
        <svg width="50" height="68" viewBox="0 0 50 68">
          <rect x="2" y="2" width="46" height="64" rx="7" fill="#fffdf7" />
          <path d="M25 18c6 8 13 12 13 19a7 7 0 0 1-13 3l2 9h-4l2-9a7 7 0 0 1-13-3c0-7 7-11 13-19z" fill="#13151c" />
        </svg>
      );
    case "token":
      return (
        <svg width="46" height="46" viewBox="0 0 46 46">
          <circle cx="23" cy="23" r="21" fill="#2f7de1" />
          <circle cx="23" cy="23" r="12" fill="none" stroke="#fff" strokeWidth="3" opacity=".6" />
        </svg>
      );
    default:
      return (
        <svg width="38" height="72" viewBox="0 0 38 72">
          <rect x="2" y="2" width="34" height="68" rx="7" fill="#fffdf7" />
          <path d="M6 36h26" stroke="#13151c" strokeWidth="2" />
          <circle cx="19" cy="19" r="4" fill="#13151c" />
          <circle cx="12" cy="48" r="4" fill="#13151c" />
          <circle cx="26" cy="58" r="4" fill="#13151c" />
        </svg>
      );
  }
}
