"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { GameShell, type EndCard } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, isMuted, sfx, unlock } from "../shared/sfx";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import { ROOM_STRINGS } from "../shared/cardroom/strings";
import { BALLS, closest, COLS, drawOrder, letterOf, newCard, PACE, PRIZES, wins, type Prize, type Style } from "./engine";
import { bingoStrings, defaultStyle, speechLang } from "./strings";
import s from "./bingo.module.css";

/**
 * Bingo (Tombola, Tombala, Loto): 75-ball cards or 90-ball tickets. Play against Hops and two friends
 * (Hops calls), Caller (draw the balls for a game at home, show the board, print cards), or online for
 * 2–8 (the table calls and checks claims). `xmas` is the Christmas Bingo page's look; `startCaller`
 * opens the Caller (the bingo caller page).
 */
type Mode = "play" | "caller" | "online";
type Pace = "slow" | "normal" | "fast";
type Win = { p: Prize; who: number; k: number };
type Local = {
  style: Style;
  mine: number[][];
  bots: number[][];
  order: number[];
  k: number;
  prize: number;
  winners: Win[];
  done: boolean;
};

const BOT_DELAY = 1600;

function speak(text: string, lang: string) {
  try {
    if (isMuted() || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = 0.95;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  } catch {
    /* no speech */
  }
}

const callText = (style: Style, n: number) => (style === "75" ? `${letterOf(n)} ${n}` : String(n));
/** One ball colour per column (B I N G O; 90-ball: per 18 numbers): Seaside Pier's pastels, and its festive versions. */
const PALETTES = {
  pier: ["#7fa8c9", "#e89a8a", "#e9c46a", "#8fbf9f", "#c9a0c9"],
  xmas: ["#c0303e", "#2f7a52", "#e2b23a", "#a82a52", "#4f8f6a"],
  ny: ["#e2b23a", "#b9bdd0", "#7a6ad6", "#e6c98a", "#4f5fb8"],
};
type Look = keyof typeof PALETTES;
const ballColor = (look: Look, style: Style, n: number) => PALETTES[look][Math.min(4, Math.floor((n - 1) / (style === "75" ? 15 : 18)))];
const CAGE_BALLS = [
  [48, 40, 0],
  [70, 34, 1],
  [58, 56, 2],
  [40, 62, 3],
  [76, 60, 4],
  [62, 74, 1],
  [50, 30, 3],
  [82, 46, 2],
  [36, 46, 4],
  [66, 46, 0],
];

/** The ball cage (decoration beside the called ball), in the look's accent colour. */
function Cage({ look, rim }: { look: Look; rim: string }) {
  return (
    <svg className={s.cage} viewBox="0 0 120 120" aria-hidden="true">
      <path d="M36 110 L50 84 M84 110 L70 84" stroke={rim} strokeWidth="6" strokeLinecap="round" />
      <circle cx="60" cy="53" r="43" fill="rgba(255,255,255,0.18)" stroke={rim} strokeWidth="4" />
      {CAGE_BALLS.map(([x, y, k], i) => (
        <circle key={i} cx={x} cy={y} r="7" fill={PALETTES[look][k]} />
      ))}
      {[0, 1, 2, 3].map((k) => {
        const a = (k * Math.PI) / 4;
        return <line key={k} x1={60 - 43 * Math.cos(a)} y1={53 - 43 * Math.sin(a)} x2={60 + 43 * Math.cos(a)} y2={53 + 43 * Math.sin(a)} stroke={rim} strokeWidth="2" opacity="0.55" />;
      })}
      <circle cx="60" cy="53" r="6" fill={rim} />
    </svg>
  );
}

/** A printable sheet of cards (opens the print dialog in a new tab). */
function printCards(style: Style, count: number, title: string, label: (n: number) => string, xmas: boolean) {
  const rand = Math.random;
  const cell = (n: number) => `<td class="${n ? "" : "e"}">${n || (style === "75" ? (xmas ? "❄" : "★") : "")}</td>`;
  const one = (k: number) => {
    const c = newCard(style, rand);
    const cols = COLS[style];
    let rows = "";
    for (let r = 0; r < c.length / cols; r++) rows += `<tr>${c.slice(r * cols, r * cols + cols).map(cell).join("")}</tr>`;
    const head = style === "75" ? `<tr>${"BINGO".split("").map((l) => `<th>${l}</th>`).join("")}</tr>` : "";
    return `<div class="card"><div class="lab">${label(k + 1)}</div><table>${head}${rows}</table></div>`;
  };
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>${title}</title><style>
body{font-family:system-ui,sans-serif;margin:16px;color:#123}h1{font-size:18px;margin:0 0 10px}
.grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}.card{border:2px solid #123;border-radius:10px;padding:8px;break-inside:avoid}
.lab{font-weight:700;font-size:12px;margin-bottom:4px}table{border-collapse:collapse;width:100%}
td,th{border:1px solid #9ab;text-align:center;font-weight:800;height:${style === "75" ? 38 : 30}px;font-size:${style === "75" ? 18 : 15}px}
th{background:${xmas ? "#b8303f" : "#123"};color:#fff}td.e{background:${xmas ? "#e9f3ec" : "#eef3f5"}}
@media print{body{margin:6mm}}</style></head><body><h1>${title} · gamelake.com</h1><div class="grid">${Array.from({ length: count }, (_, k) => one(k)).join("")}</div>
<script>setTimeout(()=>print(),300)</script></body></html>`;
  const w = window.open("", "_blank");
  if (!w) return;
  w.document.write(html);
  w.document.close();
}

/** `ny`: the New Year Bingo page (gold and midnight look, its own backdrop). */
export function Bingo({ locale, xmas = false, ny = false, startCaller = false }: { locale: Locale; xmas?: boolean; ny?: boolean; startCaller?: boolean }) {
  const t = bingoStrings[locale];
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const [mode, setMode] = useState<Mode>(startCaller ? "caller" : "play");
  const [style, setStyle] = useState<Style>(defaultStyle[locale]);
  const [cards, setCards] = useState(1);
  const [pace, setPace] = useState<Pace>("normal");
  const [autoDab, setAutoDab] = useState(false);
  const [g, setG] = useState<Local | null>(null);
  /** A game brought back from the last visit waits behind the start card until Play (no balls called meanwhile). */
  const [held, setHeld] = useState(false);
  const saveKey = `gl-bingo-save-${xmas ? "xmas" : ny ? "ny" : "pier"}`;
  const [dabs, setDabs] = useState<Set<number>[]>([]);
  const [teachOn, setTeachOn] = useState(false);
  const [lesson, setLesson] = useState<string | null>(null);
  const [shake, setShake] = useState(false);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(startCaller ? t.callerIntro : t.intro);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [end, setEnd] = useState<EndCard | null>(null);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const [voice, setVoice] = useState(true);
  // caller
  const [cOrder, setCOrder] = useState<number[]>(() => drawOrder(defaultStyle[locale], Math.random));
  const [cK, setCK] = useState(0);
  const [cAuto, setCAuto] = useState(false);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const botTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lang = speechLang[locale];
  // Seaside Pier, or its Christmas / New Year version on those pages
  const look: Look = xmas ? "xmas" : ny ? "ny" : "pier";
  const rim = xmas ? "#e2b23a" : ny ? "#e2b23a" : "#f2a07b";

  const say = useCallback((m: Mood, text: string) => {
    setMood(m);
    setQuip(text);
  }, []);
  const prizeName = (st: Style, p: Prize) => t.prize[st][p];
  const nameOf = (who: number) => (who < 0 ? t.you : t.hopsFriend(who));

  /* ---------------- online ---------------- */
  const onLive = useCallback(
    (d: unknown) => {
      const m = d as { bad?: number } | null;
      if (m && m.bad) {
        setShake(true);
        setTimeout(() => setShake(false), 450);
        say("think", t.notYet);
      }
    },
    [say, t.notYet],
  );
  const table = useTable({
    game: "bingo",
    locale,
    onLive,
    onEmote: (seat, id) => {
      const mine = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine, key: Date.now() });
      if (!mine) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const online = mode === "online";
  const round = useOnlineRound({
    table,
    locale,
    game: "bingo",
    active: online,
    profile,
    setProfile: (p) => setProfile(p),
    setEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
  });
  type OV = { style: Style; card: number[]; called: number[]; nextAt: number; pace: number; prize: number; winners: { p: Prize; s: number; k: number }[]; done: boolean };
  const ov = online ? (round.view?.g as OV | undefined) : undefined;

  useEffect(() => {
    setProfile(loadProfile());
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      void table.join(code.toUpperCase());
    } else if (!startCaller) resumeSaved();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ---------------- playing against Hops ---------------- */
  // An unfinished game comes back on the next visit (29 Nov 2026: a bingo game is 5+ minutes and most were left part way).
  const resumeSaved = () => {
    let sv: { g: Local; d: number[][]; c: number; p: Pace; a: boolean; v: boolean } | null = null;
    try {
      sv = JSON.parse(localStorage.getItem(saveKey) || "null");
    } catch {
      sv = null;
    }
    const cg = sv?.g;
    const nums = (a: unknown) => Array.isArray(a) && a.every((n) => Number.isInteger(n));
    if (
      !sv ||
      !cg ||
      (cg.style !== "75" && cg.style !== "90") ||
      !Array.isArray(cg.mine) || !cg.mine.length || cg.mine.length > 2 || !cg.mine.every(nums) ||
      !Array.isArray(cg.bots) || cg.bots.length !== 3 || !cg.bots.every(nums) ||
      !nums(cg.order) || cg.order.length !== BALLS[cg.style] ||
      !Number.isInteger(cg.k) || cg.k < 1 || cg.k >= cg.order.length ||
      !Number.isInteger(cg.prize) || cg.prize < 0 || cg.prize >= PRIZES[cg.style].length ||
      !Array.isArray(cg.winners) || cg.done ||
      !Array.isArray(sv.d)
    )
      return;
    setStyle(cg.style);
    setCards(cg.mine.length);
    if (sv.p === "slow" || sv.p === "normal" || sv.p === "fast") setPace(sv.p);
    setAutoDab(!!sv.a);
    setVoice(sv.v !== false);
    setG({ ...cg, done: false });
    setDabs(cg.mine.map((_, i) => new Set((sv!.d[i] ?? []).filter((n) => Number.isInteger(n)))));
    setHeld(true);
  };

  useEffect(() => {
    try {
      if (mode !== "play" || !g || g.done || g.k < 1) {
        if (!held) localStorage.removeItem(saveKey);
      } else
        localStorage.setItem(saveKey, JSON.stringify({ g, d: dabs.map((x) => [...x]), c: cards, p: pace, a: autoDab, v: voice }));
    } catch {
      /* storage blocked */
    }
  }, [g, dabs, mode, cards, pace, autoDab, voice, held, saveKey]);

  const start = () => {
    unlock();
    setHeld(false);
    setEnd(null);
    setLesson(null);
    const rand = Math.random;
    const mine = Array.from({ length: cards }, () => newCard(style, rand));
    const bots = [1, 2, 3].map(() => newCard(style, rand));
    setDabs(mine.map(() => new Set<number>()));
    setG({ style, mine, bots, order: drawOrder(style, rand), k: 0, prize: 0, winners: [], done: false });
    say("happy", t.hopsStart);
  };

  const finish = useCallback(
    (cur: Local) => {
      if (botTimer.current) clearTimeout(botTimer.current);
      const mineWins = cur.winners.filter((w) => w.who < 0);
      const fullMine = mineWins.some((w) => w.p === "full");
      const r = recordGame(profile ?? loadProfile(), {
        won: fullMine,
        score: mineWins.length * 100 + (fullMine ? 200 : 0),
        difficulty: `bingo-${pace === "fast" ? "hard" : pace === "slow" ? "easy" : "medium"}`,
      });
      setProfile(loadProfile());
      if (fullMine) {
        sfx.win();
        particles.current?.fireworks();
      }
      const title = fullMine ? t.endWon : t.endLost;
      say(fullMine ? "win" : "happy", title);
      setTimeout(
        () =>
          setEnd({
            result: fullMine ? "won" : mineWins.length ? "draw" : "lost",
            title,
            cells: [
              { label: t.prizesWon, value: mineWins.length ? mineWins.map((w) => prizeName(cur.style, w.p)).join(", ") : "0" },
              { label: t.balls, value: `${cur.k} / ${BALLS[cur.style]}` },
            ],
            xp: r.xpGained,
            hats: r.newHats,
            leveled: r.leveledUp,
            newBest: r.newBestScore,
            primary: { label: t.playAgain, onClick: start },
            secondary: { label: t.newGame, onClick: () => { setEnd(null); setG(null); } },
          }),
        800,
      );
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [profile, pace, t],
  );

  const award = useCallback(
    (who: number) => {
      setG((cur) => {
        if (!cur || cur.done) return cur;
        const p = PRIZES[cur.style][cur.prize];
        const winners = [...cur.winners, { p, who, k: cur.k }];
        const prize = cur.prize + 1;
        const done = prize >= PRIZES[cur.style].length;
        const next = { ...cur, winners, prize, done };
        if (who < 0) {
          sfx.win();
          haptic([20, 40, 20]);
          particles.current?.fireworks();
          say("win", t.youWon(prizeName(cur.style, p)));
        } else {
          sfx.pop(3);
          say("happy", t.theyWon(nameOf(who), prizeName(cur.style, p)));
        }
        if (botTimer.current) clearTimeout(botTimer.current);
        botTimer.current = null;
        if (done) setTimeout(() => finish(next), 300);
        return next;
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [finish, t],
  );

  // the caller: one ball every few seconds
  useEffect(() => {
    if (online || mode !== "play" || !g || g.done || end || held) return;
    const id = setTimeout(() => {
      setG((cur) => {
        if (!cur || cur.done) return cur;
        if (cur.k >= cur.order.length) {
          const next = { ...cur, done: true };
          setTimeout(() => finish(next), 300);
          return next;
        }
        const n = cur.order[cur.k];
        const k = cur.k + 1;
        sfx.pop(2);
        if (voice) speak(callText(cur.style, n), lang);
        if (autoDab) setDabs((ds) => ds.map((set, i) => (cur.mine[i].includes(n) ? new Set(set).add(n) : set)));
        // Hops' friends: claim a moment after their card wins
        if (!botTimer.current) {
          const called = new Set(cur.order.slice(0, k));
          const p = PRIZES[cur.style][cur.prize];
          const b = cur.bots.findIndex((c) => wins(cur.style, c, called, p));
          if (b >= 0) botTimer.current = setTimeout(() => award(b + 1), BOT_DELAY);
        }
        return { ...cur, k };
      });
    }, (g.k === 0 ? 1.5 : PACE[pace]) * 1000);
    return () => clearTimeout(id);
  }, [g, online, mode, pace, end, voice, autoDab, lang, award, finish, held]);

  useEffect(() => () => {
    if (botTimer.current) clearTimeout(botTimer.current);
  }, []);

  const claim = () => {
    unlock();
    if (online) {
      table.send({ t: "live", d: { claim: true } });
      return;
    }
    if (!g || g.done) return;
    const called = g.order.slice(0, g.k);
    const p = PRIZES[g.style][g.prize];
    if (g.mine.some((c) => wins(g.style, c, called, p))) award(-1);
    else {
      setShake(true);
      haptic(30);
      setTimeout(() => setShake(false), 450);
      say("think", t.notYet);
    }
  };

  // Teach me: what's still needed
  useEffect(() => {
    if (!teachOn || online || !g || g.done) {
      if (!teachOn) setLesson(null);
      return;
    }
    const called = new Set(g.order.slice(0, g.k));
    const p = PRIZES[g.style][g.prize];
    const undabbed = g.mine.some((c, i) => c.some((n) => n > 0 && called.has(n) && !dabs[i]?.has(n)));
    const need = g.mine.map((c) => closest(g.style, c, called, p)).sort((a, b) => a.length - b.length)[0] ?? [];
    const msg = undabbed ? t.teachDab : t.teach(need.slice(0, 5).map((n) => callText(g.style, n)).join(", "));
    setLesson(msg);
    say("think", msg);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [teachOn, g?.k, g?.prize, online]);

  /* ---------------- caller ---------------- */
  const cStyle = style;
  const cNext = useCallback(() => {
    unlock();
    setCK((k) => {
      if (k >= cOrder.length) return k;
      const n = cOrder[k];
      sfx.pop(2);
      if (voice) speak(callText(cStyle, n), lang);
      return k + 1;
    });
  }, [cOrder, cStyle, voice, lang]);
  useEffect(() => {
    if (mode !== "caller" || !cAuto || cK >= cOrder.length) return;
    const id = setTimeout(cNext, PACE[pace] * 1000);
    return () => clearTimeout(id);
  }, [mode, cAuto, cK, cOrder.length, pace, cNext]);
  const cReset = (st: Style = style) => {
    setCOrder(drawOrder(st, Math.random));
    setCK(0);
    setCAuto(false);
  };

  const toMode = (m: Mode) => {
    if (online && m !== "online") table.leave();
    if (m === "online") table.setProblem(null);
    if (botTimer.current) clearTimeout(botTimer.current);
    botTimer.current = null;
    setMode(m);
    setHeld(false);
    setG(null);
    setEnd(null);
    setLesson(null);
    setCAuto(false);
    say("happy", m === "online" ? o.pickTitle : m === "caller" ? t.callerIntro : t.intro);
  };

  /* ---------------- drawing ---------------- */
  const modes = [
    { id: "play", label: t.play },
    { id: "caller", label: t.caller },
    ...(onlineMode(table, embedded, "online", o.online) as { id: string; label: string }[]),
  ];

  const Ball = ({ n, st, big }: { n: number | null; st: Style; big?: boolean }) => (
    <div className={`${s.ball} ${big ? s.big : ""}`} aria-live="polite" style={n !== null ? ({ "--ball": ballColor(look, st, n) } as React.CSSProperties) : undefined}>
      <div>
        {n !== null && st === "75" && <small>{letterOf(n)}</small>}
        {n ?? "–"}
      </div>
    </div>
  );

  const Card = ({ card, st, called, dab, onDab, label, need }: { card: number[]; st: Style; called: Set<number>; dab: Set<number>; onDab: (n: number) => void; label?: string; need?: Set<number> }) => {
    const cols = COLS[st];
    return (
      <div className={`${s.card} ${st === "90" ? s.ticket : ""}`}>
        {label && <div className={s.cardLabel}>{label}</div>}
        {st === "75" && (
          <div className={s.head}>
            {"BINGO".split("").map((l, k) => (
              <span key={l} style={{ "--ball": PALETTES[look][k] } as React.CSSProperties}>
                {l}
              </span>
            ))}
          </div>
        )}
        <div className={s.grid} style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
          {card.map((n, i) => {
            if (n === 0)
              return (
                <span key={i} className={st === "75" ? s.free : s.empty} aria-hidden={st === "90"}>
                  {st === "75" ? (xmas ? "❄" : "★") : ""}
                </span>
              );
            const isCalled = called.has(n);
            const on = dab.has(n);
            const cls = [s.num, on ? s.dabbed : "", isCalled && !on && teachOn ? s.glow : "", need?.has(n) ? s.need : ""].join(" ");
            return (
              <button key={i} type="button" className={cls} aria-pressed={on} onClick={() => onDab(n)}>
                {n}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  let body: React.ReactNode = null;
  let counter = "";

  const setup = (
    <div className={s.panel}>
      <h2>{xmas ? "🎄 " : ""}{t.styleTitle}</h2>
      <p>{mode === "caller" ? t.callerIntro : t.intro}</p>
      <div className={s.row2}>
        {(["75", "90"] as Style[]).map((st) => (
          <button key={st} type="button" className={`${s.opt} ${style === st ? s.on : ""}`} aria-pressed={style === st} onClick={() => { setStyle(st); if (mode === "caller") cReset(st); }}>
            <b>{t.style[st].name}</b>
            <small>{t.style[st].eg}</small>
          </button>
        ))}
      </div>
      <span className={s.group}>{t.speedTitle}</span>
      <div className={s.chips}>
        {(["slow", "normal", "fast"] as Pace[]).map((p) => (
          <button key={p} type="button" className={`${s.chip} ${pace === p ? s.on : ""}`} aria-pressed={pace === p} onClick={() => setPace(p)}>
            {t.speed[p]}
          </button>
        ))}
      </div>
      <div className={s.chips}>
        <label className={s.check}>
          <input type="checkbox" checked={voice} onChange={(e) => setVoice(e.target.checked)} /> {t.voice}
        </label>
      </div>
    </div>
  );

  if (mode === "caller") {
    const called = new Set(cOrder.slice(0, cK));
    const last = cK ? cOrder[cK - 1] : null;
    counter = t.ballsOut(cK, cOrder.length);
    body = (
      <>
        <div className={s.callRow}>
          <Ball n={last} st={style} big />
          <div className={s.recent}>
            {cOrder.slice(Math.max(0, cK - 6), Math.max(0, cK - 1)).reverse().map((n) => (
              <span key={n} className={s.mini} style={{ "--ball": ballColor(look, style, n) } as React.CSSProperties}>
                {callText(style, n)}
              </span>
            ))}
          </div>
        </div>
        <div className={s.callBtns}>
          <button type="button" className={s.go} onClick={cNext} disabled={cK >= cOrder.length}>
            {t.next}
          </button>
          <button type="button" className={`${s.ghost} ${cAuto ? s.on : ""}`} onClick={() => { unlock(); setCAuto((v) => !v); }}>
            {cAuto ? t.pause : t.auto}
          </button>
        </div>
        <div className={s.board} style={{ gridTemplateColumns: `repeat(${style === "75" ? 15 : 10}, minmax(0, 1fr))` }}>
          {Array.from({ length: BALLS[style] }, (_, i) => i + 1).map((n) => (
            <span key={n} className={called.has(n) ? s.out : ""}>
              {n}
            </span>
          ))}
        </div>
        <div className={s.callBtns}>
          <button type="button" className={s.ghost} onClick={() => printCards(style, 6, t.printTitle, t.cardN, xmas)}>
            🖨 {t.printCards(6)}
          </button>
          <button type="button" className={s.ghost} onClick={() => cReset()}>
            {t.resetCaller}
          </button>
        </div>
        {setup}
      </>
    );
  } else if (!online) {
    if (!g) body = null;
    else {
      const called = new Set(g.order.slice(0, g.k));
      const last = g.k ? g.order[g.k - 1] : null;
      const p = PRIZES[g.style][Math.min(g.prize, PRIZES[g.style].length - 1)];
      const need = teachOn ? new Set(g.mine.map((c) => closest(g.style, c, called, p)).sort((a, b) => a.length - b.length)[0] ?? []) : undefined;
      counter = t.ballsOut(g.k, BALLS[g.style]);
      body = (
        <div className={s.hall}>
          <div className={s.callSide}>
          <div className={s.callRow}>
            <Cage look={look} rim={rim} />
            <Ball n={last} st={g.style} />
            <div className={s.recent}>
              {g.order.slice(Math.max(0, g.k - 6), Math.max(0, g.k - 1)).reverse().map((n) => (
                <span key={n} className={s.mini} style={{ "--ball": ballColor(look, g.style, n) } as React.CSSProperties}>
                  {callText(g.style, n)}
                </span>
              ))}
            </div>
          </div>
          <div className={s.prizes}>
            {PRIZES[g.style].map((pp, i) => {
              const w = g.winners.find((x) => x.p === pp);
              return (
                <span key={pp} className={`${s.prize} ${i === g.prize ? s.now : ""} ${w ? s.taken : ""}`}>
                  {prizeName(g.style, pp)}
                  {w && <b> · {nameOf(w.who)}</b>}
                </span>
              );
            })}
          </div>
          <button type="button" className={`${s.claim} ${shake ? s.shake : ""}`} onClick={claim} disabled={g.done}>
            {t.claim(prizeName(g.style, p))}
          </button>
          </div>
          <div className={s.cards}>
          {g.mine.map((c, i) => (
            <Card
              key={i}
              card={c}
              st={g.style}
              called={called}
              dab={dabs[i] ?? new Set()}
              label={g.mine.length > 1 ? t.cardN(i + 1) : undefined}
              need={need}
              onDab={(n) => {
                if (!called.has(n)) {
                  haptic(8);
                  return;
                }
                sfx.flag();
                setDabs((ds) => ds.map((set, j) => (j === i ? (set.has(n) ? (() => { const x = new Set(set); x.delete(n); return x; })() : new Set(set).add(n)) : set)));
              }}
            />
          ))}
          </div>
        </div>
      );
    }
  } else if (ov && round.view && table.phase === "live" && ov.card.length) {
    const called = new Set(ov.called);
    const last = ov.called.length ? ov.called[ov.called.length - 1] : null;
    const p = PRIZES[ov.style][Math.min(ov.prize, PRIZES[ov.style].length - 1)];
    const odab = dabs[0] ?? new Set<number>();
    counter = t.ballsOut(ov.called.length, BALLS[ov.style]);
    const seatName = (k: number) => (k === round.view!.you ? t.you : round.nameOf(k) || `#${k + 1}`);
    body = (
      <div className={s.hall}>
        <div className={s.callSide}>
        <div className={s.callRow}>
          <Cage look={look} rim={rim} />
          <Ball n={last} st={ov.style} />
          <div className={s.recent}>
            {ov.called.slice(Math.max(0, ov.called.length - 6), Math.max(0, ov.called.length - 1)).reverse().map((n) => (
              <span key={n} className={s.mini} style={{ "--ball": ballColor(look, ov.style, n) } as React.CSSProperties}>
                {callText(ov.style, n)}
              </span>
            ))}
          </div>
        </div>
        <div className={s.prizes}>
          {PRIZES[ov.style].map((pp, i) => {
            const w = ov.winners.find((x) => x.p === pp);
            return (
              <span key={pp} className={`${s.prize} ${i === ov.prize ? s.now : ""} ${w ? s.taken : ""}`}>
                {prizeName(ov.style, pp)}
                {w && <b> · {seatName(w.s)}</b>}
              </span>
            );
          })}
        </div>
        <button type="button" className={`${s.claim} ${shake ? s.shake : ""}`} onClick={claim} disabled={ov.done}>
          {t.claim(prizeName(ov.style, p))}
        </button>
        </div>
        <div className={s.cards}>
        <Card
          card={ov.card}
          st={ov.style}
          called={called}
          dab={odab}
          onDab={(n) => {
            if (!called.has(n)) return;
            sfx.flag();
            setDabs([new Set(odab).add(n)]);
          }}
        />
        </div>
      </div>
    );
  }

  // online: a fresh card each round; announce new winners and new balls
  const lastWin = useRef(0);
  const lastBall = useRef(0);
  useEffect(() => {
    if (!ov) return;
    if (ov.called.length < lastBall.current) {
      setDabs([new Set()]);
      lastWin.current = 0;
    }
    if (ov.called.length > lastBall.current && ov.called.length) {
      const n = ov.called[ov.called.length - 1];
      sfx.pop(2);
      if (voice) speak(callText(ov.style, n), lang);
    }
    lastBall.current = ov.called.length;
    if (ov.winners.length > lastWin.current) {
      const w = ov.winners[ov.winners.length - 1];
      const mine = w.s === round.view?.you;
      if (mine) {
        sfx.win();
        particles.current?.fireworks();
      }
      say(mine ? "win" : "happy", mine ? t.youWon(prizeName(ov.style, w.p)) : t.theyWon(round.nameOf(w.s) || "", prizeName(ov.style, w.p)));
      lastWin.current = ov.winners.length;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ov?.called.length, ov?.winners.length]);

  const teachControl = mode === "play" && !online ? { onClick: () => setTeachOn((v) => !v), disabled: !g || g.done, on: teachOn } : null;

  return (
    <GameShell
      locale={locale}
      room={
        {
              id: xmas ? "bingoXmas" : ny ? "bingoNy" : "bingo",
              icon: xmas ? "/covers/bingo-christmas.webp" : ny ? "/covers/bingo-newyear.webp" : startCaller ? "/covers/bingo-caller.webp" : undefined,
              title: gameName("bingo", locale),
              board: true,
              sides: [{ id: "caller", sub: t.callerSub }],
              options:
                mode === "online"
                  ? undefined
                  : [
                      {
                        label: t.styleTitle,
                        items: (["75", "90"] as Style[]).map((st) => ({ id: st, label: t.style[st].name })),
                        value: style,
                        onPick: (id) => {
                          setStyle(id as Style);
                          cReset(id as Style);
                        },
                      },
                      { label: t.cardsTitle, items: [1, 2].map((n) => ({ id: String(n), label: String(n) })), value: String(cards), onPick: (id) => setCards(Number(id)) },
                      { label: t.speedTitle, items: (["slow", "normal", "fast"] as Pace[]).map((p) => ({ id: p, label: t.speed[p] })), value: pace, onPick: (id) => setPace(id as Pace) },
                      {
                        label: t.autoDab,
                        items: [
                          { id: "0", label: ROOM_STRINGS[locale].off },
                          { id: "1", label: ROOM_STRINGS[locale].on },
                        ],
                        value: autoDab ? "1" : "0",
                        onPick: (id) => setAutoDab(id === "1"),
                      },
                      {
                        label: t.voice,
                        items: [
                          { id: "0", label: ROOM_STRINGS[locale].off },
                          { id: "1", label: ROOM_STRINGS[locale].on },
                        ],
                        value: voice ? "1" : "0",
                        onPick: (id) => setVoice(id === "1"),
                      },
                    ],
              onPlay: (md) => {
                // the game kept from the last visit carries on, unless the player changed its card style or count
                if (held && md === mode && g && g.style === style && g.mine.length === cards) {
                  unlock();
                  setHeld(false);
                  return;
                }
                if (md !== mode) toMode(md as Mode);
                start();
              },
              inPlay: mode === "play" && !!g && !g.done && !end && !held,
              ask: mode === "play" && !g && !end,
        }
      }
      scene={xmas ? "xmasquiz" : ny ? "newyear" : "bingo"}
      sceneGame={ny ? "newyear" : undefined}
      modes={modes}
      mode={mode}
      onMode={(m) => toMode(m as Mode)}
      stats={<span className={s.count}>{counter || t.style[style].name}</span>}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={end}
      help={t.help}
      lesson={lesson}
      teach={teachControl}
      overlay={online && !end ? <OnlineOverlay table={table} locale={locale} game="bingo" intro={t.onlineIntro} /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} /> : undefined}
    >
      <div className={`${s.wrap} ${s.pier} ${xmas ? s.xmas : ny ? s.ny : ""}`}>{body}</div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}

