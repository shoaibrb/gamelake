"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { GameShell, type EndCard } from "../shared/GameShell";
import type { Mood } from "../shared/Mascot";
import { Particles, type ParticlesHandle } from "../shared/Particles";
import { loadProfile, recordGame, type Profile } from "../shared/profile";
import { haptic, sfx, unlock } from "../shared/sfx";
import { useEmbed } from "../shared/EmbedContext";
import { EmoteBubble, OnlineBar, OnlineOverlay } from "../shared/Online";
import { onlineStrings } from "../shared/onlineStrings";
import { useTable } from "../shared/useTable";
import { onlineMode, useOnlineRound } from "../shared/useOnlineRound";
import type { TableGame } from "../shared/tableProtocol";
import { matchBand, matchSummary, optionsOf, pickMatch, textsOf, type MatchSummary, type Round } from "./engine";
import { loadSeen, saveSeen } from "./seen";
import { coupleStrings } from "./strings";
import { matchStrings } from "./matchStrings";
import type { DeckMeta, Item } from "./types";
import { useVelvet, velvetCss, VelvetQuit } from "../shared/velvet/Velvet";
import { PairStart } from "../shared/velvet/PairStart";
import m from "./match.module.css";

/**
 * Couple Compatibility Test (match decks). Same phone: player 1 answers every question, hands the phone over,
 * player 2 answers the same ones, then the result. Online: both answer each question at once and see it
 * side by side, then the result. The whole frame is the game: question on the left and answers on the right
 * when there is room, stacked on a phone.
 */
type Mode = "same" | "online";
type Screen = "setup" | "play" | "hand" | "result" | "answers";
type Local = { rounds: Round[]; i: number; who: 0 | 1; picks: [number[], number[]] };
type OV = {
  rounds: Round[];
  i: number;
  phase: "pick" | "reveal";
  mine: (number | null)[];
  theirs: (number | null)[];
  ready: boolean;
  done: boolean;
  pack: string;
};

const rnd = Math.random;
const LETTERS = "ABCD";
const NAMES_KEY = "gl-cpl-names";

function loadNames(): [string, string] {
  try {
    const a = JSON.parse(localStorage.getItem(NAMES_KEY) ?? "[]") as unknown;
    if (Array.isArray(a)) return [String(a[0] ?? "").slice(0, 16), String(a[1] ?? "").slice(0, 16)];
  } catch {
    /* none */
  }
  return ["", ""];
}

function Ring({ pct, label }: { pct: number; label: string }) {
  const r = 70;
  const c = 2 * Math.PI * r;
  return (
    <div className={m.ring}>
      <svg viewBox="0 0 168 168" role="img" aria-label={`${pct}% ${label}`}>
        <defs>
          <linearGradient id="cpRing" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffb3c8" />
            <stop offset="1" stopColor="#ff5f8f" />
          </linearGradient>
        </defs>
        <circle cx="84" cy="84" r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="14" />
        <circle
          className={m.ringArc}
          cx="84"
          cy="84"
          r={r}
          fill="none"
          stroke="url(#cpRing)"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={`${(c * pct) / 100} ${c}`}
          transform="rotate(-90 84 84)"
        />
      </svg>
      <div className={m.ringText}>
        <b>{pct}%</b>
        <span>{label}</span>
      </div>
    </div>
  );
}

function Avatar({ name, k }: { name: string; k: 0 | 1 }) {
  return <span className={`${m.av} ${k ? m.avB : m.avA}`}>{(name.trim()[0] ?? "?").toUpperCase()}</span>;
}

export function CoupleMatch({ locale, meta, items }: { locale: Locale; meta: DeckMeta; items: Item[] }) {
  const vel = useVelvet(meta.id);
  const t = coupleStrings(locale);
  const x = matchStrings(locale);
  const o = onlineStrings[locale];
  const embedded = !!useEmbed();
  const packIds = useMemo(() => meta.packs.map((p) => p.id), [meta]);
  const packName = useCallback(
    (id: string) => (id === "mix" ? t.mixName : (meta.packs.find((p) => p.id === id)?.name[locale] ?? id)),
    [meta, locale, t.mixName],
  );

  const [mode, setMode] = useState<Mode>("same");
  const [screen, setScreen] = useState<Screen>("setup");
  const [pack, setPack] = useState<string>("mix");
  const [count, setCount] = useState(meta.rounds[0]);
  const [names, setNames] = useState<[string, string]>(["", ""]);
  const [g, setG] = useState<Local | null>(null);
  const [sel, setSel] = useState<number | null>(null);
  const [mood, setMood] = useState<Mood>("happy");
  const [quip, setQuip] = useState(x.hopsStart);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [copied, setCopied] = useState(false);
  const [rematch, setRematch] = useState<EndCard["primary"] | null>(null);
  const [emote, setEmote] = useState<{ text: string; mine: boolean; key: number } | null>(null);
  const particles = useRef<ParticlesHandle>(null);
  const stage = useRef<HTMLDivElement>(null);
  const emoteTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const say = useCallback((md: Mood, text: string) => {
    setMood(md);
    setQuip(text);
  }, []);

  const table = useTable({
    game: meta.id as TableGame,
    locale,
    onEmote: (seat, id) => {
      const mineSeat = seat === table.view?.you;
      setEmote({ text: o.emotes[id] ?? "", mine: mineSeat, key: Date.now() });
      if (!mineSeat) sfx.pop(4);
      if (emoteTimer.current) clearTimeout(emoteTimer.current);
      emoteTimer.current = setTimeout(() => setEmote(null), 2200);
    },
  });
  const online = mode === "online";

  useEffect(() => {
    setProfile(loadProfile());
    setNames(loadNames());
    const code = new URLSearchParams(window.location.search).get("table");
    if (code) {
      setMode("online");
      void table.join(code.toUpperCase());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const optsFor = useCallback((r: Round) => optionsOf(meta, items[r.id], locale, false), [meta, items, locale]);
  const promptOf = useCallback((r: Round) => textsOf(items[r.id], locale)[0], [items, locale]);
  const textOf = useCallback((r: Round, side: number) => optsFor(r).find((q) => q.side === side)?.text ?? "", [optsFor]);
  const nameA = names[0].trim() || x.namePh(1);
  const nameB = names[1].trim() || x.namePh(2);

  /* ---------------- same phone ---------------- */
  const start = () => {
    unlock();
    try {
      localStorage.setItem(NAMES_KEY, JSON.stringify(names));
    } catch {
      /* fine */
    }
    const rounds = pickMatch(items, packIds, pack, count, rnd, loadSeen(meta.id));
    saveSeen(meta.id, rounds.map((r) => r.id));
    setG({ rounds, i: 0, who: 0, picks: [rounds.map(() => -1), rounds.map(() => -1)] });
    setSel(null);
    setScreen("play");
    say("happy", x.hopsStart);
  };

  const lockLocal = () => {
    if (!g || sel === null) return;
    unlock();
    vel.sfx.tap();
    haptic(10);
    const picks: [number[], number[]] = [g.picks[0].slice(), g.picks[1].slice()];
    picks[g.who][g.i] = sel;
    setSel(null);
    const last = g.i + 1 >= g.rounds.length;
    if (!last) {
      const i = g.i + 1;
      setG({ ...g, i, picks });
      if (i === Math.floor(g.rounds.length / 2)) say("happy", x.hopsMid);
      return;
    }
    if (g.who === 0) {
      setG({ ...g, i: 0, who: 1, picks });
      setScreen("hand");
      say("happy", x.hopsHand);
      return;
    }
    setG({ ...g, picks });
    finish(g.rounds, picks[0], picks[1], `${meta.id}-same`);
  };

  const summaryOf = useCallback((rounds: Round[], a: number[], b: number[]) => matchSummary(items, packIds, rounds, a, b), [items, packIds]);

  const finish = (rounds: Round[], a: number[], b: number[], tally: string) => {
    const sum = summaryOf(rounds, a, b);
    recordGame(profile ?? loadProfile(), { won: true, score: 100 + sum.same * 10, difficulty: tally, daily: null, practice: false });
    setProfile(loadProfile());
    vel.sfx.done();
    haptic([20, 40, 20]);
    particles.current?.fireworks();
    say(sum.pct >= 60 ? "win" : "happy", x.hopsResult[matchBand(sum.pct)]);
    setScreen("result");
  };

  const toMode = (md: Mode) => {
    if (online && md !== "online") table.leave();
    if (md === "online") table.setProblem(null);
    setMode(md);
    setG(null);
    setSel(null);
    setRematch(null);
    setScreen("setup");
    say("happy", md === "online" ? o.pickTitle : x.hopsStart);
  };

  /* ---------------- online ---------------- */
  const setOnlineEnd = useCallback(
    (e: EndCard | null) => {
      if (!e) {
        setRematch(null);
        return;
      }
      setRematch(e.primary);
    },
    [],
  );
  const round = useOnlineRound({
    table,
    locale,
    game: meta.id as TableGame,
    active: online,
    profile,
    setProfile: (p) => setProfile(p),
    setEnd: setOnlineEnd,
    say,
    fireworks: () => particles.current?.fireworks(),
    narrate: false,
    together: true,
  });
  const view = round.view;
  const ov = online ? (view?.g as OV | undefined) : undefined;
  const ocur = ov && ov.rounds[ov.i] ? ov.rounds[ov.i] : null;
  const them = view ? round.nameOf(view.seats.findIndex((_, k) => k !== view.you)) || t.player(2) : t.player(2);
  const lastRev = useRef("");
  useEffect(() => {
    if (!ov || ov.phase !== "reveal" || ov.done) return;
    const key = `${view?.round}:${ov.i}`;
    if (key === lastRev.current) return;
    lastRev.current = key;
    const same = ov.mine[ov.i] === ov.theirs[ov.i];
    if (same) {
      vel.sfx.match();
      particles.current?.ripple((stage.current?.clientWidth ?? 300) / 2, (stage.current?.clientHeight ?? 300) / 2, 90, "#FF7AA2");
    } else vel.sfx.miss();
    say("happy", same ? x.sameTitle : x.diffSub);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ov?.phase, ov?.i, view?.round]);
  // online, finished: the result screen (once per round)
  const lastDone = useRef("");
  useEffect(() => {
    if (!ov?.done) return;
    const key = `${view?.round}`;
    if (key === lastDone.current) return;
    lastDone.current = key;
    const sum = summaryOf(ov.rounds, ov.mine.map((v) => v ?? -1), ov.theirs.map((v) => v ?? -1));
    say(sum.pct >= 60 ? "win" : "happy", x.hopsResult[matchBand(sum.pct)]);
    setScreen("result");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ov?.done, view?.round]);
  useEffect(() => {
    if (online && ov && !ov.done && screen !== "play") setScreen("play");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online, ov?.done, view?.round]);
  useEffect(() => {
    setSel(null);
  }, [ov?.i, ov?.phase]);

  const modes = [{ id: "same", label: t.same }, ...(onlineMode(table, embedded, "online", o.online) as { id: string; label: string }[])];

  /* ---------------- pieces ---------------- */
  const progress = (i: number, n: number, r: Round) => (
    <div className={m.head}>
      <div className={m.headRow}>
        <span className={m.qNo}>{x.question(i + 1, n)}</span>
        <span className={m.areaChip}>{packName(items[r.id].p)}</span>
      </div>
      <div className={m.bar} aria-hidden="true">
        <span style={{ width: `${Math.round((100 * i) / n)}%` }} />
      </div>
    </div>
  );

  const answers = (r: Round, mine: number | null, onPick?: (k: number) => void, chips?: (side: number) => { name: string; k: 0 | 1 }[]) => (
    <div className={m.opts}>
      {optsFor(r).map((q, k) => {
        const on = mine === q.side;
        const who = chips?.(q.side) ?? [];
        return (
          <button
            key={q.side}
            type="button"
            className={`${m.opt} ${on ? m.on : ""} ${who.length === 2 ? m.both : ""}`}
            onClick={() => onPick?.(q.side)}
            disabled={!onPick}
            aria-pressed={onPick ? on : undefined}
          >
            <span className={m.letter} data-k={k}>
              {LETTERS[k]}
            </span>
            <span className={m.optText}>{q.text}</span>
            {who.length > 0 && (
              <span className={m.optWho}>
                {who.map((w) => (
                  <Avatar key={w.k} name={w.name} k={w.k} />
                ))}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );

  const card = (r: Round) => (
    <div className={m.card}>
      <svg className={m.cardHeart} viewBox="0 0 24 22" aria-hidden="true">
        <path d="M12 21s-9-5.6-9-12A5 5 0 0 1 12 6a5 5 0 0 1 9 3c0 6.4-9 12-9 12z" />
      </svg>
      <p className={m.prompt}>{promptOf(r)}</p>
    </div>
  );

  const resultView = (rounds: Round[], a: number[], b: number[], na: string, nb: string, sum: MatchSummary) => {
    const band = x.bands[matchBand(sum.pct)];
    const hits = sum.hits.slice(0, 3);
    const chats = sum.misses.slice(0, 2);
    const nextPack = pack !== "mix" ? packIds[(packIds.indexOf(pack) + 1) % packIds.length] : null;
    const share = async () => {
      const text = x.shareText(sum.pct);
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
    return (
      <div className={m.result}>
        <div className={m.resultTop}>
          <Ring pct={sum.pct} label={x.match} />
          <div className={m.pair}>
            <Avatar name={na} k={0} />
            <span>
              {na} + {nb}
            </span>
            <Avatar name={nb} k={1} />
          </div>
          <h2 className={m.bandTitle}>{band[0]}</h2>
          <p className={m.bandSub}>{band[1]}</p>
        </div>
        <div className={m.resultSide}>
          <div className={m.areas}>
            {sum.areas.map((ar) => (
              <div key={ar.pack} className={m.areaRow}>
                <span>{packName(ar.pack)}</span>
                <span className={m.areaBar}>
                  <span style={{ width: `${Math.max(4, ar.pct)}%` }} />
                </span>
                <b>{ar.pct}%</b>
              </div>
            ))}
          </div>
          {hits.length > 0 && (
            <div className={m.block}>
              <span className={m.kick}>{x.click}</span>
              <div className={m.chips}>
                {hits.map((j) => (
                  <span key={j} className={m.chip}>
                    {textOf(rounds[j], a[j])}
                  </span>
                ))}
              </div>
            </div>
          )}
          <div className={m.block}>
            <span className={`${m.kick} ${m.kickRose}`}>{x.chat}</span>
            {chats.length === 0 ? (
              <p className={m.muted}>{x.noChat}</p>
            ) : (
              chats.map((j) => (
                <div key={j} className={m.chat}>
                  <b>{promptOf(rounds[j])}</b>
                  <span>
                    {na}: {textOf(rounds[j], a[j])} · {nb}: {textOf(rounds[j], b[j])}
                  </span>
                </div>
              ))
            )}
          </div>
          <div className={m.actions}>
            {online ? (
              rematch && (
                <button type="button" className={m.go} onClick={rematch.onClick}>
                  {rematch.label}
                </button>
              )
            ) : (
              <button
                type="button"
                className={m.go}
                onClick={() => {
                  if (nextPack) setPack(nextPack);
                  setScreen("setup");
                  say("happy", x.hopsStart);
                }}
              >
                {nextPack ? x.nextArea(packName(nextPack)) : x.again}
              </button>
            )}
            <div className={m.two}>
              <button type="button" className={m.ghost} onClick={share}>
                {copied ? x.copied : x.share}
              </button>
              <button type="button" className={m.ghost} onClick={() => setScreen("answers")}>
                {x.allAnswers}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const answersView = (rounds: Round[], a: number[], b: number[], na: string, nb: string) => (
    <div className={m.list}>
      <div className={m.listHead}>
        <h2>{x.results}</h2>
        <button type="button" className={m.ghost} onClick={() => setScreen("result")}>
          {x.backToResult}
        </button>
      </div>
      <ol className={m.rows}>
        {rounds.map((r, j) => {
          const same = a[j] === b[j];
          return (
            <li key={j} className={`${m.row} ${same ? m.rowSame : ""}`}>
              <b>{promptOf(r)}</b>
              <span>
                <Avatar name={na} k={0} /> {textOf(r, a[j])}
              </span>
              <span>
                <Avatar name={nb} k={1} /> {textOf(r, b[j])}
              </span>
              {same && (
                <svg className={m.rowHeart} viewBox="0 0 24 22" aria-label={x.sameTitle}>
                  <path d="M12 21s-9-5.6-9-12A5 5 0 0 1 12 6a5 5 0 0 1 9 3c0 6.4-9 12-9 12z" />
                </svg>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );

  /* ---------------- screens ---------------- */
  let body: React.ReactNode = null;
  let counter = "";

  // the title card, also laid over a round in progress by Menu (VelvetFrame's peek)
  const titleCard = (
    <div className={m.setup}>
      <div className={m.setupIntro}>
        <span className={m.kick}>{meta.packs.map((p) => p.name[locale]).join(" · ")}</span>
        <h2 className={m.setupTitle}>{meta.name[locale]}</h2>
        <p className={m.muted}>{meta.intro[locale]}</p>
        {!g && modes.some((md) => md.id === "online") && (
          <PairStart locale={locale} table={table} name={meta.name[locale]} options={{ pack, ...(meta.rounds.length > 1 ? { rounds: String(count) } : {}) }} onSame={start} onJoined={() => toMode("online")} />
        )}
        <span className={m.group}>{x.names}</span>
        <div className={m.names}>
          {[0, 1].map((k) => (
            <label key={k} className={m.nameField}>
              <Avatar name={names[k] || x.namePh(k + 1)} k={k as 0 | 1} />
              <input
                value={names[k]}
                maxLength={16}
                placeholder={x.namePh(k + 1)}
                aria-label={x.namePh(k + 1)}
                onChange={(e) => {
                  const nn: [string, string] = [names[0], names[1]];
                  nn[k] = e.target.value;
                  setNames(nn);
                }}
              />
            </label>
          ))}
        </div>
      </div>
      <div className={m.setupPick}>
        <span className={m.group}>{x.area}</span>
        <div className={m.packs}>
          {[{ id: "mix", name: t.mixName, eg: t.allName }, ...meta.packs.map((p) => ({ id: p.id, name: p.name[locale], eg: p.eg[locale] }))].map((p) => (
            <button key={p.id} type="button" className={`${m.pack} ${pack === p.id ? m.on : ""}`} aria-pressed={pack === p.id} onClick={() => { unlock(); setPack(p.id); vel.sfx.pick(); }}>
              <b>{p.name}</b>
              <small>{p.eg}</small>
            </button>
          ))}
        </div>
        <span className={m.group}>{t.roundsTitle}</span>
        <div className={m.counts}>
          {meta.rounds.map((n) => (
            <button key={n} type="button" className={`${m.pack} ${count === n ? m.on : ""}`} aria-pressed={count === n} onClick={() => { unlock(); setCount(n); vel.sfx.pick(); }}>
              <b>{x.qCount(n)}</b>
              <small>{t.rounds(n).split(" · ")[1] ?? ""}</small>
            </button>
          ))}
        </div>
        {!(!g && modes.some((m) => m.id === "online")) && (
          <button type="button" className={m.go} onClick={start} data-v-leave>
            {t.start}
          </button>
        )}
        {g && <VelvetQuit locale={locale} onClick={() => toMode("same")} />}
      </div>
    </div>
  );

  if (!online) {
    if (screen === "setup" || !g) {
      body = titleCard;
    } else if (screen === "hand") {
      const nb2 = nameB;
      body = (
        <div className={m.hand}>
          <Avatar name={nb2} k={1} />
          <h2 className={m.setupTitle}>{x.handTitle(nb2)}</h2>
          <p className={m.muted}>{x.handBody(nb2, g.rounds.length)}</p>
          <button
            type="button"
            className={m.go}
            onClick={() => {
              unlock();
              setScreen("play");
              say("happy", x.hopsStart);
            }}
          >
            {x.handGo(nb2)}
          </button>
        </div>
      );
    } else if (screen === "result" || screen === "answers") {
      const sum = summaryOf(g.rounds, g.picks[0], g.picks[1]);
      body = screen === "result" ? resultView(g.rounds, g.picks[0], g.picks[1], nameA, nameB, sum) : answersView(g.rounds, g.picks[0], g.picks[1], nameA, nameB);
    } else {
      const r = g.rounds[g.i];
      const me = g.who === 0 ? nameA : nameB;
      const other = g.who === 0 ? nameB : nameA;
      counter = `${g.i + 1} / ${g.rounds.length}`;
      body = (
        <div className={m.play}>
          <div className={m.left}>
            {progress(g.i, g.rounds.length, r)}
            <div className={m.turn}>
              <Avatar name={me} k={g.who} />
              <div>
                <b>{x.turn(me)}</b>
                <span>{x.lookAway(other)}</span>
              </div>
            </div>
            {card(r)}
          </div>
          <div className={m.right}>
            {answers(r, sel, (k) => { unlock(); setSel(k); vel.sfx.pick(); })}
            <p className={m.note}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="5" y="11" width="14" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
              {x.hidden}
            </p>
            <button type="button" className={m.go} disabled={sel === null} onClick={lockLocal}>
              {x.lockMine}
            </button>
            {g.who === 0 && <p className={m.small}>{x.passNext(nameB)}</p>}
          </div>
        </div>
      );
    }
  } else if (ov && view && table.phase === "live" && ocur) {
    const mine = ov.mine.map((v) => v ?? -1);
    const theirs = ov.theirs.map((v) => v ?? -1);
    if (ov.done && (screen === "result" || screen === "answers")) {
      const sum = summaryOf(ov.rounds, mine, theirs);
      body = screen === "result" ? resultView(ov.rounds, mine, theirs, t.you, them, sum) : answersView(ov.rounds, mine, theirs, t.you, them);
    } else {
      const i = ov.i;
      counter = `${i + 1} / ${ov.rounds.length}`;
      const rev = ov.phase === "reveal";
      const mp = ov.mine[i];
      const sent = mp !== null && mp !== undefined;
      const same = rev && ov.mine[i] === ov.theirs[i];
      body = (
        <div className={m.play}>
          <div className={m.left}>
            {progress(i, ov.rounds.length, ocur)}
            {rev ? (
              <div className={`${m.turn} ${same ? m.turnSame : ""}`}>
                <div>
                  <b>{same ? x.sameTitle : x.diffTitle}</b>
                  <span>{same ? t.sameSub(textOf(ocur, ov.mine[i] as number)) : x.diffSub}</span>
                </div>
              </div>
            ) : (
              <div className={m.turn}>
                <Avatar name={t.you} k={0} />
                <div>
                  <b>{t.answerTitle(t.yours)}</b>
                  <span>{meta.hint[locale]}</span>
                </div>
              </div>
            )}
            {card(ocur)}
          </div>
          <div className={m.right}>
            {rev
              ? answers(ocur, null, undefined, (side) => [
                  ...(ov.mine[i] === side ? [{ name: t.you, k: 0 as const }] : []),
                  ...(ov.theirs[i] === side ? [{ name: them, k: 1 as const }] : []),
                ])
              : answers(ocur, sent ? (mp as number) : sel, sent ? undefined : (k) => { unlock(); setSel(k); vel.sfx.pick(); })}
            {rev ? (
              ov.ready ? (
                <p className={m.small}>{t.waitNext(them)}</p>
              ) : (
                <button type="button" className={m.go} onClick={() => table.send({ t: "move", m: { next: true } })}>
                  {i + 1 >= ov.rounds.length ? t.seeEnd : t.next}
                </button>
              )
            ) : sent ? (
              <p className={m.small}>{x.waitThem(them)}</p>
            ) : (
              <>
                <p className={m.note}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="5" y="11" width="14" height="10" rx="2" />
                    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                  </svg>
                  {x.hidden}
                </p>
                <button
                  type="button"
                  className={m.go}
                  disabled={sel === null || !round.live}
                  onClick={() => {
                    if (sel === null) return;
                    unlock();
                    vel.sfx.tap();
                    haptic(10);
                    table.send({ t: "move", m: { pick: sel } });
                    setSel(null);
                  }}
                >
                  {x.lockMine}
                </button>
              </>
            )}
          </div>
        </div>
      );
    }
  }

  return (
    <GameShell
      locale={locale}
      scene={meta.id}
      modes={modes}
      mode={mode}
      onMode={(md) => toMode(md as Mode)}
      stats={<span className={m.count}>{counter}</span>}
      mood={mood}
      quip={quip}
      profile={profile}
      onProfile={setProfile}
      stageRef={stage}
      end={null}
      help={meta.intro[locale]}
      teach={null}
      together
      edge
      noCoach
      look={vel.look}
      lookStyle={vel.style}
      velvet={{ peek: !online && g && screen !== "setup" ? titleCard : null }}
      overlay={online && !(ov?.done && screen !== "play") ? <OnlineOverlay table={table} locale={locale} game={meta.id as TableGame} intro={t.onlineIntro} look={velvetCss.online} /> : undefined}
      below={online ? <OnlineBar table={table} locale={locale} colors={["#FF7AA2", "#9ED9FF"]} /> : undefined}
    >
      <div className={m.root} data-screen={screen}>
        {body}
      </div>
      {online && <EmoteBubble key={emote?.key} text={emote?.text ?? null} mine={!!emote?.mine} />}
      <Particles ref={particles} />
    </GameShell>
  );
}
