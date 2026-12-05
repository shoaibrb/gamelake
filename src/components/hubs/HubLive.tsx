"use client";

import { useEffect, useState } from "react";
import { ensureSession, getAccount } from "@/lib/account";
import { listChallenges, takeChallenge, wantPost } from "@/lib/social";
import { isDailyDone } from "@/games/shared/dailies";
import { loadProfile } from "@/games/shared/profile";
import type { Locale } from "@/lib/i18n";
import { eventDays } from "@/lib/events";
import type { ClockTarget } from "@/lib/occasionClock";
import { OccasionClock } from "../OccasionClock";
import { FramedAvatar, titleClass } from "../Flair";
import h from "./hub.module.css";

export type LiveRow = { id: string; href: string; name: string; img: string | null; line: string };

/**
 * Multiplayer › people looking for a game. Open challenges are read only for someone who already has a session (a page
 * view never makes one); the button takes a waiting challenge when there is one, else posts one from the game's page.
 * No names or counts: strangers' challenges carry neither (functions/rt `challenges`).
 */
export function HubLooking({ rows, locale, words }: { rows: LiveRow[]; locale: Locale; words: { waiting: string; take: string; post: string } }) {
  const [waiting, setWaiting] = useState<Record<string, number>>({});
  const [busy, setBusy] = useState("");
  useEffect(() => {
    if (!getAccount()) return;
    listChallenges()
      .then((r) => setWaiting(r.games ?? {}))
      .catch(() => null);
  }, []);
  const go = async (r: LiveRow) => {
    if (busy) return;
    setBusy(r.id);
    try {
      await ensureSession();
      const t = await takeChallenge({ game: r.id, locale });
      if (t.code) {
        location.href = `/t/${t.code}`;
        return;
      }
    } catch {
      /* no table server or nobody waiting: post one instead */
    }
    wantPost(r.id, 0);
    location.href = `${r.href}?play=invite`;
  };
  return (
    <div className={h.tds} style={{ ["--cols" as string]: 3 }}>
      {rows.map((r) => {
        const on = (waiting[r.id] ?? 0) > 0;
        return (
          <button key={r.id} type="button" className={`${h.td} ${h.tdBtn}`} data-game={r.id} onClick={() => go(r)} aria-busy={busy === r.id || undefined}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
            {r.img ? <img className={h.tdImg} src={r.img} alt="" width={96} height={96} loading="lazy" decoding="async" /> : <span className={h.tdImg} />}
            <span>
              <b>{r.name}</b>
              <i>{on ? words.waiting : r.line}</i>
            </span>
            <em>{on ? words.take : words.post}</em>
          </button>
        );
      })}
    </div>
  );
}

/** Solitaire › today's deals as ticks: done today in this browser (the player's own profile). */
export function HubStrip({ games }: { games: { id: string; name: string; href: string }[] }) {
  const [done, setDone] = useState<Set<string>>(new Set());
  useEffect(() => {
    const p = loadProfile();
    setDone(new Set(games.filter((g) => isDailyDone(p, g.id)).map((g) => g.id)));
  }, [games]);
  return (
    <div className={h.dps}>
      {games.map((g) => (
        <a key={g.id} href={`${g.href}#daily`} className={`${h.dp} ${done.has(g.id) ? h.dpOk : ""}`} data-game={g.id}>
          <i aria-hidden="true">{done.has(g.id) ? "✓" : ""}</i>
          {g.name}
        </a>
      ))}
    </div>
  );
}

/** Couples › question of the day: one card of a deck a day, the same for everyone, a new one at local midnight (dailyCard). */
export function HubQDay({ qs, deck, kicker, sub, btn, href, clock }: { qs: string[]; deck: string; kicker: string; sub: string; btn: string; href: string; clock: string }) {
  const [i, setI] = useState(-1);
  useEffect(() => {
    import("@/games/couples/DailyQuestion").then((m) => setI(m.dailyCard(deck, qs.length)));
  }, [deck, qs.length]);
  return (
    <div className={h.qday}>
      <div>
        <small>{kicker}</small>
        <p className={h.qq}>{i >= 0 ? qs[i] : <span className="gl-shimmer" style={{ display: "block", height: 64, borderRadius: 12 }} />}</p>
        <p className={h.qs}>{sub}</p>
        <a className={h.qbtn} href={href}>
          {btn}
        </a>
      </div>
      <HubClockInline label={clock} />
    </div>
  );
}

function untilMidnight() {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  const s = Math.max(0, Math.floor((next.getTime() - now.getTime()) / 1000));
  return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map((n) => String(n).padStart(2, "0")).join(":");
}

function HubClockInline({ label }: { label: string }) {
  const [t, setT] = useState("");
  useEffect(() => {
    setT(untilMidnight());
    const id = setInterval(() => setT(untilMidnight()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <div className={h.clock}>
      <span>{label}</span>
      <b suppressHydrationWarning>{t || "--:--:--"}</b>
    </div>
  );
}

/** Daily › your week: a tick for each of the last seven days you played a daily, a diamond where a shield saved one. */
export function HubWeek({ locale, words }: { locale: Locale; words: { streak: string; shields: string; earn: string } }) {
  const [st, setSt] = useState<null | { days: { key: string; kind: "ok" | "sd" | "now" | "" }[]; streak: number; shields: number; left: number }>(null);
  useEffect(() => {
    import("@/games/shared/dailies").then((d) => {
      const p = loadProfile();
      const today = d.todayKey();
      const keys = d.lastDays(7, today);
      const saved = new Set(p.shd ?? []);
      const days = keys.map((key) => ({
        key,
        kind: (p.dailyDays?.[key] ? "ok" : saved.has(key) ? "sd" : key === today ? "now" : "") as "ok" | "sd" | "now" | "",
      }));
      const left = d.DAILY_IDS.filter((id) => !d.isDailyDone(p, id, today)).length;
      setSt({ days, streak: d.currentStreak(p, today), shields: p.sh ?? 0, left });
    });
  }, []);
  const fmt = new Intl.DateTimeFormat(locale, { weekday: "short", timeZone: "UTC" });
  return (
    <>
      <div className={h.week}>
        {(st?.days ?? Array.from({ length: 7 }, (_, k) => ({ key: String(k), kind: "" as const }))).map((x) => (
          <span key={x.key} className={`${h.dy} ${x.kind === "ok" ? h.dyOk : x.kind === "sd" ? h.dySd : x.kind === "now" ? h.dyNow : ""}`}>
            {st ? fmt.format(new Date(`${x.key}T12:00:00Z`)) : " "}
            <i aria-hidden="true">{x.kind === "ok" ? "✓" : x.kind === "sd" ? "◆" : ""}</i>
          </span>
        ))}
      </div>
      {st && (
        <div className={h.sub3}>
          <span>{words.streak.replace("{n}", String(st.streak))}</span>
          <span>{words.shields.replace("{n}", String(st.shields))}</span>
          {st.left > 0 && <span>{words.earn.replace("{n}", String(st.left))}</span>}
        </div>
      )}
    </>
  );
}

/** Season pages: the live clock to the day, in the hub card's look (OccasionClock with the hub's classes). */
export function HubCountdown({ targets, units }: { targets: ClockTarget[]; units: [string, string, string, string] }) {
  return <OccasionClock targets={targets} units={units} cls={{ box: h.cdBox, head: h.cdHead, label: h.cdLabel, units: h.units, unit: h.unit, greet: h.cdGreet }} />;
}

/** The art of one event prize: the frame on a plain avatar, the avatar itself, or the title's plate. */
function PrizeArt({ p }: { p: { id: string; kind: string; name: string } }) {
  if (p.kind === "title") return <span className={`${h.prizePlate} ${titleClass(p.id)}`}>{p.name}</span>;
  if (p.kind === "frame") return <FramedAvatar name="GameLake" frame={p.id} avatar="buzz" size="xl" coin={false} />;
  return <FramedAvatar name={p.name} frame="none" avatar={p.id} size="xl" coin={false} />;
}

/**
 * Christmas: the event's prizes on a road (5 Dec 2026, Shoaib: four stretched boxes looked empty): each prize's real art,
 * the days it needs, and a lit stretch of road for the days this browser has played (the profile's event days).
 */
export function HubEvent({ event, prizes, words }: { locale: Locale; event: string; prizes: { id: string; kind: string; days: number; name: string }[]; words: { so: string; got: string; need: string } }) {
  const [n, setN] = useState<number | null>(null);
  useEffect(() => {
    const read = () => setN(eventDays(loadProfile().ev, event));
    read();
    addEventListener("focus", read);
    return () => removeEventListener("focus", read);
  }, [event]);
  const days = n ?? 0;
  // how far along the road: whole stretches up to the last prize reached, then a part of the next one
  let f = 0;
  const k = prizes.length;
  if (k > 1) {
    let i = 0;
    while (i < k && days >= prizes[i].days) i++;
    if (i >= k) f = 1;
    else if (i > 0) f = (i - 1 + (days - prizes[i - 1].days) / (prizes[i].days - prizes[i - 1].days)) / (k - 1);
  }
  return (
    <div className={h.road} style={{ ["--k" as string]: k, ["--f" as string]: f }}>
      {n !== null && n > 0 && <p className={h.evSo}>{words.so.replace("{n}", String(n))}</p>}
      <ol className={h.stops}>
        <li className={h.track} aria-hidden="true">
          <i />
        </li>
        {prizes.map((p) => {
          const got = n !== null && n >= p.days;
          return (
            <li key={p.id} className={`${h.stop} ${got ? h.stopOn : ""}`}>
              <span className={h.stopArt}>
                <PrizeArt p={p} />
              </span>
              <b aria-hidden={p.kind === "title" || undefined}>{p.kind === "title" ? "\u00a0" : p.name}</b>
              <small>{got ? words.got : words.need.replace("{n}", String(p.days))}</small>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

const HEART = "M12 21s-7-4.6-9.3-9C1 8.6 3 5 6.4 5c2 0 3.6 1.1 4.6 2.6C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.3 12 17 16.4 12 21 12 21z";

/**
 * Valentine's "14 days of love" as a box of chocolates (two rows of seven): 14 chocolates ending on the day itself
 * ([month, day]). During those days the ones gone by are open, today's glows and is picked, the rest wait; the rest of
 * the year every chocolate is open. The visitor's own date decides.
 */
export function HubChocolates({ day, labels, items, kinds, today, pick, textOn, textOff }: { day: [number, number]; labels: string[]; items: [number, string][]; kinds: [string, string, string]; today: string; pick: string; textOn: string; textOff: string }) {
  // -1 = not known yet (static HTML), 0 = off season (all open), 1…14 = today's chocolate
  const [idx, setIdx] = useState(-1);
  const [sel, setSel] = useState<number | null>(null);
  useEffect(() => {
    const now = new Date();
    const d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const end = new Date(now.getFullYear(), day[0] - 1, day[1]);
    const n = 14 - Math.round((end.getTime() - d0.getTime()) / 86400000);
    const on = n >= 1 && n <= 14;
    setIdx(on ? n : 0);
    if (on) setSel(n - 1);
  }, [day]);
  const off = idx === 0;
  const shown = sel === null ? null : items[sel];
  return (
    <div className={h.chocSide}>
      <p className={h.chocTip}>{idx > 0 ? textOn : textOff}</p>
      <div className={h.box}>
        {items.map((_, i) => {
          const n = i + 1;
          const open = off || (idx > 0 && n < idx);
          const isToday = idx === n;
          const locked = idx > 0 && n > idx;
          return (
            <button
              key={i}
              type="button"
              className={h.choc}
              disabled={idx < 0 || locked}
              data-open={open ? "" : undefined}
              data-today={isToday ? "" : undefined}
              data-heart={n === 14 ? "" : undefined}
              aria-pressed={sel === i}
              aria-label={labels[i]}
              onClick={() => setSel(i)}
            >
              <span>
                {n === 14 ? (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d={HEART} fill="#c8174a" />
                    <text x="12" y="15" textAnchor="middle" fontSize="7" fontWeight="800" fill="#fff">
                      14
                    </text>
                  </svg>
                ) : open ? (
                  "♥"
                ) : (
                  n
                )}
              </span>
              <i>{labels[i]}</i>
            </button>
          );
        })}
      </div>
      <div className={h.chocNote} aria-live="polite">
        {shown ? (
          <>
            <span>
              {sel === (idx > 0 ? idx - 1 : -2) ? `${today} · ` : ""}
              {kinds[shown[0]]}
            </span>
            <p>{shown[1]}</p>
          </>
        ) : (
          <p className={h.chocHint}>{pick}</p>
        )}
      </div>
    </div>
  );
}
