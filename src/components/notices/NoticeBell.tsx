"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { hreflang, localePath, type Locale } from "@/lib/i18n";
import { LEAGUE_NAMES, PLACE } from "@/lib/leagueNames";
import { firstShown, markSeen, myNotices, NOTICE_EVENT, type ShownNotice } from "@/lib/noticeState";
import { noticeHref } from "@/lib/noticeTypes";
import { NOTICE_WORDS } from "@/lib/noticeStrings";
import { visitNotice } from "@/lib/visit";
import { meLookStrings } from "@/lib/meLookStrings";
import { meMoreStrings } from "@/lib/meMoreStrings";
import { dailyHubPath } from "@/lib/dailyRoute";
import { gameName } from "@/lib/gameNames";
import { hide, hidden, loadInbox, markAllRead, readAt, rewardLog, type InboxNote } from "@/lib/inbox";
import { acceptFriend, declineFriend, loadSocial, type Social } from "@/lib/social";
import { parseFlair, REWARDS } from "@/lib/rewards";
import { rewardName, rewardsStrings } from "@/lib/rewardsStrings";
import { retentionStrings } from "@/lib/retentionStrings";
import { eventDays, eventOn } from "@/lib/events";
import { eventStrings } from "@/lib/eventStrings";
import { levelFromXp, loadProfile, REWARDS_EVENT } from "@/games/shared/profile";
import { todayKey } from "@/games/shared/dailies";
import { FramedAvatar, frameOf, RewardSwatch } from "../Flair";
import { Sheet } from "../Sheet";
import s from "./notices.module.css";

type Tab = "all" | "friends" | "rewards" | "news";
type Btn = { label: string; href?: string; act?: () => void; kind: "p" | "g" | "o" };
type Item = { key: string; tab: Exclude<Tab, "all">; at: number; art: ReactNode; text: ReactNode; btns: Btn[] };

/** "{who} challenged you to {game}." with the names in bold. */
function rich(tpl: string, vals: Record<string, string>): ReactNode {
  return tpl.split(/(\{\w+\})/).map((part, i) => {
    const k = part.match(/^\{(\w+)\}$/)?.[1];
    return k && k in vals ? <b key={i}>{vals[k]}</b> : part;
  });
}

/** One picture per kind (approved board "Notifications, redone", 3 Dec 2026): never the same star on everything. */
const TILE: Record<string, [bg: string, fg: string, path: string]> = {
  streak: ["#3a2410", "#ffb23a", "M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-3 2-4 2-6 1.5 1 2.5 2.5 2.5 4C13 9 13 6 12 3z"],
  event: ["#14243a", "#9ad7ff", "M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7"],
  game: ["#0f2e22", "#5be39a", "M6 9h12a4 4 0 0 1 0 8c-1.5 0-2.3-1-3-2h-6c-.7 1-1.5 2-3 2a4 4 0 0 1 0-8zM8 11v4M6 13h4M16 12h.01M18 14h.01"],
  news: ["#12203a", "#8fb8ff", "M4 10v4h3l6 4V6l-6 4zM16 9a4 4 0 0 1 0 6"],
  fix: ["#2c1a1a", "#ff9a8a", "M14 6a4 4 0 0 0 5 5l-8 8-3-3 8-8a4 4 0 0 0-2-2z"],
  crown: ["#2e2210", "#ffcf4a", "M4 17h16M5 15 4 7l5 4 3-6 3 6 5-4-1 8z"],
};
function Tile({ kind }: { kind: string }) {
  const [bg, fg, d] = TILE[kind] ?? TILE.news;
  return (
    <span className={s.tile} style={{ background: bg, color: fg }} aria-hidden="true">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} />
      </svg>
    </span>
  );
}
const BADGE: Record<string, string> = {
  challenge: "M14.5 3.5h6v6L10 20l-6-6zM7 17l-3 3",
  friend: "M12 5v14M5 12h14",
};
/** A person's face with a small badge for what they want (a challenge, a friend request). */
function Person({ children, badge }: { children: ReactNode; badge: keyof typeof BADGE }) {
  return (
    <span className={s.person} aria-hidden="true">
      {children}
      <span className={s.pbadge}>
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d={BADGE[badge]} />
        </svg>
      </span>
    </span>
  );
}
/** When this device first saw the rival's beat (so it sorts and reads as new once, then as earlier). */
function rivalAt(key: string): number {
  try {
    const m = JSON.parse(localStorage.getItem("gl-rival-seen") || "{}") as Record<string, number>;
    if (!m[key]) {
      m[key] = Math.floor(Date.now() / 1000);
      localStorage.setItem("gl-rival-seen", JSON.stringify(Object.fromEntries(Object.entries(m).slice(-10))));
    }
    return m[key];
  } catch {
    return Math.floor(Date.now() / 1000);
  }
}
/** Settings opens straight on its notifications part (MyGames listens). */
export const OPEN_SETTINGS = "gl-open-settings";
const openSettings = () => window.dispatchEvent(new CustomEvent(OPEN_SETTINGS, { detail: "notify" }));

/** The bell on Me and the inbox it opens (approved "Notifications inbox" board): tabs, mark all read, one list. */
export function NoticeBell({ locale, className, ring, next, beat }: { locale: Locale; className: string; ring?: boolean; next?: { name: string; href: string } | null; beat?: { who: string; hat: string; game: string; score: number; href: string; key: string } | null }) {
  const w = NOTICE_WORDS[locale];
  const t = meMoreStrings[locale];
  const ib = t.inbox;
  const rw = rewardsStrings[locale];
  const badges = retentionStrings[locale].ach.items;
  const [news, setNews] = useState<ShownNotice[]>([]);
  const [notes, setNotes] = useState<InboxNote[]>([]);
  const [social, setSocial] = useState<Social | null>(null);
  const [log, setLog] = useState<{ k: string; at: number }[]>([]);
  const [read, setRead] = useState(0);
  const [gone, setGone] = useState<Set<string>>(new Set());
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>("all");
  const [now, setNow] = useState(0);

  const loadLocal = useCallback(() => {
    const p = loadProfile();
    setLog(rewardLog({ level: levelFromXp(p.xp).level, ach: p.ach, ev: p.ev }));
    setRead(readAt());
    setGone(hidden());
  }, []);
  const load = useCallback(() => {
    void myNotices(locale).then((l) => setNews(l.filter((x) => x.n.inbox)));
    void loadInbox().then(setNotes);
    void loadSocial()
      .then(setSocial)
      .catch(() => setSocial(null));
    loadLocal();
  }, [locale, loadLocal]);
  useEffect(() => {
    setNow(Math.floor(Date.now() / 1000));
    load();
    window.addEventListener(NOTICE_EVENT, load);
    window.addEventListener(REWARDS_EVENT, loadLocal);
    return () => {
      window.removeEventListener(NOTICE_EVENT, load);
      window.removeEventListener(REWARDS_EVENT, loadLocal);
    };
  }, [load, loadLocal]);

  const ago = useCallback(
    (at: number) => {
      const d = Math.max(0, now - at);
      const f = new Intl.RelativeTimeFormat(hreflang[locale], { numeric: "auto" });
      if (d < 3600) return f.format(-Math.max(1, Math.round(d / 60)), "minute");
      if (d < 86_400) return f.format(-Math.round(d / 3600), "hour");
      return f.format(-Math.round(d / 86_400), "day");
    },
    [now, locale],
  );

  const items = useMemo(() => {
    const out: Item[] = [];
    const g = (id: string) => (id ? gameName(id, locale) : "");
    for (const n of notes) {
      const key = `n${n.id}`;
      if (n.kind === "streak")
        out.push({ key, tab: "news", at: n.at, art: <Tile kind="streak" />, text: rich(ib.streakEnds, { n: n.who }), btns: [{ label: meLookStrings[locale].nextDaily, href: dailyHubPath(locale), kind: "p" }] });
      else if (n.kind === "league" || n.kind === "prize") {
        const lg = Math.max(0, Math.min(6, Number(n.game) || 0));
        const place = Math.max(1, Math.min(3, Number(n.who) || 1));
        const text = n.kind === "league" ? rich(ib.movedUp, { league: LEAGUE_NAMES[locale][lg] }) : rich(ib.prize, { place: PLACE[locale][place - 1], league: LEAGUE_NAMES[locale][lg] });
        out.push({ key, tab: "rewards", at: n.at, art: <Tile kind="crown" />, text, btns: [{ label: ib.seeBoard, href: localePath(locale, "leaderboard/"), kind: "p" }] });
      } else if (n.kind === "nudge")
        out.push({
          key,
          tab: "friends",
          at: n.at,
          art: (
            <Person badge="challenge">
              <FramedAvatar name={n.who} frame="none" size="md" />
            </Person>
          ),
          text: rich(ib.nudged, { who: n.who }),
          btns: [{ label: ib.seeBoard, href: localePath(locale, "leaderboard/"), kind: "p" }],
        });
      else if (n.kind === "reward") {
        const place = Math.max(1, Math.min(3, Number(n.who) || 1));
        out.push({ key, tab: "rewards", at: n.at, art: <Tile kind="crown" />, text: rich(ib.newReward, { name: ib.crown[place - 1] }), btns: [{ label: ib.wearIt, href: "#rewards", kind: "p" }] });
      } else {
        const tpl = n.kind === "challenge" ? ib.challenged : n.kind === "taken" ? ib.took : ib.posted;
        out.push({
          key,
          tab: "friends",
          at: n.at,
          art: (
            <Person badge="challenge">
              <FramedAvatar name={n.who} frame="none" size="md" />
            </Person>
          ),
          text: rich(tpl, { who: n.who, game: g(n.game) }),
          btns: [
            { label: n.kind === "posted" ? ib.takeIt : ib.playNow, href: n.url, kind: "p" },
            { label: ib.notNow, act: () => (hide(key), setGone(hidden())), kind: "g" },
          ],
        });
      }
    }
    // the weekly rival beat one of your bests (from this week's board, so it stays while it's true)
    if (beat) {
      const fl = parseFlair(beat.hat);
      out.push({
        key: `b${beat.key}`,
        tab: "friends",
        at: rivalAt(beat.key),
        art: (
          <Person badge="challenge">
            <FramedAvatar name={beat.who} frame={frameOf(beat.hat)} avatar={fl.avatar} size="md" />
          </Person>
        ),
        text: rich(t.rivalBeat, { who: beat.who, game: beat.game, score: beat.score.toLocaleString(hreflang[locale]) }),
        btns: [{ label: t.takeBack, href: beat.href, kind: "p" }],
      });
    }
    for (const r of social?.incoming ?? []) {
      const key = `f${r.id}`;
      const fl = parseFlair(r.hat);
      out.push({
        key,
        tab: "friends",
        at: r.at ?? now,
        art: (
          <Person badge="friend">
            <FramedAvatar name={r.name} frame={frameOf(r.hat)} avatar={fl.avatar} size="md" />
          </Person>
        ),
        text: (
          <>
            {rich(ib.friendReq, { who: r.name })}
            {r.game ? <> {rich(ib.playedTogether, { game: g(r.game) })}</> : null}
          </>
        ),
        btns: [
          { label: ib.accept, act: () => void acceptFriend(r.id).then(load), kind: "p" },
          { label: ib.decline, act: () => void declineFriend(r.id).then(load), kind: "g" },
        ],
      });
    }
    for (const x of log) {
      const [kind, id] = x.k.split(":");
      const rew = REWARDS.find((r) => r.kind === kind && r.id === id);
      if (!rew) continue;
      out.push({ key: `r${x.k}`, tab: "rewards", at: x.at, art: (
          <span className={s.swatch} aria-hidden="true">
            <RewardSwatch r={rew} name="" size={0.8} />
          </span>
        ), text: rich(ib.newReward, { name: rewardName(rw, rew.kind, rew.id, badges) }), btns: [{ label: ib.wearIt, href: "#rewards", kind: "p" }] });
    }
    // the running event, as one line with its next prize
    const day = todayKey();
    const e = eventOn(day);
    const et = e ? eventStrings[e.id]?.[locale] : undefined;
    if (e && et) {
      const p = loadProfile();
      const n = eventDays(p.ev, e.id);
      const next = REWARDS.filter((r) => r.limited === e.id && "event" in r.unlock && r.unlock.days > n).sort((a, b) => ("event" in a.unlock ? a.unlock.days : 0) - ("event" in b.unlock ? b.unlock.days : 0))[0];
      if (next && "event" in next.unlock)
        out.push({
          key: `e${e.id}${n}`,
          tab: "news",
          at: Math.floor(new Date(`${day}T00:00:00`).getTime() / 1000),
          art: <Tile kind="event" />,
          text: rich(n > 0 ? ib.eventLine : ib.eventLine.replace(/\{days\}[.。]\s?/, ""), { event: et.kicker, days: et.days(n), prize: rewardName(rw, next.kind, next.id, badges), left: String(next.unlock.days - n) }),
          btns: [],
        });
    }
    for (const it of news) {
      const href = noticeHref(it.n, locale);
      out.push({
        key: `s${it.n.id}`,
        tab: "news",
        at: it.n.from,
        art: <Tile kind={it.n.kind} />,
        text: (
          <>
            <b>{it.text.t}</b>
            {it.text.m ? <> {it.text.m}</> : null}
          </>
        ),
        btns: href && it.text.b ? [{ label: it.text.b, href, kind: "g", act: () => visitNotice("nt", it.n.id) }] : [],
      });
    }
    return out.filter((x) => !gone.has(x.key)).sort((a, b) => b.at - a.at);
  }, [notes, social, log, news, gone, locale, ib, rw, badges, now, load, beat, t]);

  const isNew = (x: Item) => (x.key.startsWith("s") ? !!news.find((n) => `s${n.n.id}` === x.key)?.fresh : x.at > read);
  const fresh = items.filter(isNew).length;
  const [freshAtOpen, setFreshAtOpen] = useState<Set<string>>(new Set());
  const show = () => {
    setFreshAtOpen(new Set(items.filter(isNew).map((x) => x.key)));
    setTab("all");
    setOpen(true);
    for (const id of firstShown(news.map((x) => x.n.id))) visitNotice("nv", id);
  };
  const close = () => {
    setOpen(false);
    // what was shown counts as read once the sheet closes
    markSeen(news.map((x) => x.n.id));
    markAllRead();
    setRead(readAt());
  };
  const allRead = () => {
    markSeen(news.map((x) => x.n.id));
    markAllRead();
    setRead(readAt());
    setFreshAtOpen(new Set());
    setNews((l) => l.map((x) => ({ ...x, fresh: false })));
  };
  const shown = tab === "all" ? items : items.filter((x) => x.tab === tab);
  const TABS: Tab[] = ["all", "friends", "rewards", "news"];
  const freshList = shown.filter((x) => freshAtOpen.has(x.key));
  const oldList = shown.filter((x) => !freshAtOpen.has(x.key));

  // a computer gets a list that drops from the bell; a phone gets a sheet from the bottom
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 720px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const wrap = useRef<HTMLSpanElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open || !wide) return;
    const down = (e: PointerEvent) => {
      if (wrap.current && !wrap.current.contains(e.target as Node)) close();
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        wrap.current?.querySelector("button")?.focus();
      }
    };
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    pop.current?.focus();
    return () => {
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("keydown", key);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- close only reads setters and stable helpers
  }, [open, wide]);
  const toSettings = () => {
    close();
    openSettings();
  };

  const row = (x: Item) => {
    const un = freshAtOpen.has(x.key);
    return (
      <article key={x.key} className={s.it} data-un={un || undefined} data-rd={!un || undefined}>
        {x.art}
        <div className={s.tx}>
          <div className={s.line}>
            <p>{x.text}</p>
            <time>{ago(x.at)}</time>
          </div>
          {x.btns.length > 0 && (
            <div className={s.acts}>
              {x.btns.map((b) =>
                b.href ? (
                  <a key={b.label} href={b.href} className={s.ab} data-k={b.kind} onClick={() => (b.act?.(), b.href === "#rewards" && close())}>
                    {b.label}
                  </a>
                ) : (
                  <button key={b.label} type="button" className={s.ab} data-k={b.kind} onClick={b.act}>
                    {b.label}
                  </button>
                ),
              )}
            </div>
          )}
        </div>
      </article>
    );
  };
  const cog = (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
    </svg>
  );
  const tools = (
    <>
      {freshAtOpen.size > 0 && <span className={s.cnt}>{freshAtOpen.size}</span>}
      {items.length > 0 && (
        <button type="button" className={s.markAll} onClick={allRead}>
          {ib.markAll}
        </button>
      )}
      <button type="button" className={s.cog} onClick={toSettings} aria-label={ib.settingsShort} title={ib.settingsShort}>
        {cog}
      </button>
    </>
  );
  const body = (
    <>
      {items.length > 0 && (
        <div className={s.tabs} role="tablist">
          {TABS.map((k, i) => (
            <button key={k} type="button" role="tab" aria-selected={tab === k} className={s.tab} data-on={tab === k || undefined} onClick={() => setTab(k)}>
              {ib.tabs[i]}
            </button>
          ))}
        </div>
      )}
      {shown.length ? (
        <div className={s.inbox}>
          {freshList.length > 0 && <h3 className={s.group}>{ib.fresh}</h3>}
          {freshList.map(row)}
          {freshList.length > 0 && oldList.length > 0 && <h3 className={s.group}>{ib.earlier}</h3>}
          {oldList.map(row)}
        </div>
      ) : (
        <div className={s.caught}>
          {/* eslint-disable-next-line @next/next/no-img-element -- static export; the logo */}
          <img src="/icon.svg" alt="" width={56} height={56} />
          <b>{meLookStrings[locale].caught}</b>
          <p className={s.empty}>{ib.empty}</p>
          <a className={s.go} href={next ? next.href : dailyHubPath(locale)}>
            {next ? ib.playToday.replace("{game}", next.name) : meLookStrings[locale].nextDaily}
          </a>
        </div>
      )}
      <button type="button" className={s.foot} onClick={toSettings}>
        {cog}
        {ib.settings}
      </button>
    </>
  );

  return (
    <span ref={wrap} className={s.bellWrap}>
      <button type="button" className={`${className ?? ""} ${ring && fresh > 0 ? s.ring : ""}`} style={{ position: "relative" }} onClick={() => (open ? close() : show())} aria-label={fresh ? `${w.title}, ${w.fresh.replace("{n}", String(fresh))}` : w.title} title={w.title} aria-expanded={open} aria-haspopup="dialog">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8" />
          <path d="M10.3 21a1.9 1.9 0 0 0 3.4 0" />
        </svg>
        {fresh > 0 && <span className={s.count}>{fresh}</span>}
      </button>
      {wide ? (
        open && (
          <div ref={pop} className={s.pop} role="dialog" aria-label={w.title} tabIndex={-1}>
            <div className={s.popHead}>
              <h2>{w.title}</h2>
              {tools}
            </div>
            {body}
          </div>
        )
      ) : (
        <Sheet look="abyss" open={open} onClose={close} title={w.title} closeLabel={w.close} aside={tools}>
          {body}
        </Sheet>
      )}
    </span>
  );
}
