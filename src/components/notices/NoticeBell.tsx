"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { hreflang, type Locale } from "@/lib/i18n";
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
import { FramedAvatar, frameOf } from "../Flair";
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

const BUB: Record<string, string> = {
  reward: "linear-gradient(180deg,#cebfff,#b49cff)",
  news: "linear-gradient(180deg,#80b4ff,#3b8bff)",
  game: "linear-gradient(180deg,#80b4ff,#3b8bff)",
  event: "linear-gradient(180deg,#ff9fb0,#ff6b86)",
  fix: "linear-gradient(180deg,#ffb3b3,#ff7a7a)",
  streak: "linear-gradient(180deg,#ffd08a,#ff9f2e)",
};
function Bub({ kind }: { kind: string }) {
  const path =
    kind === "reward"
      ? "M12 3l2.6 5.6 6 .7-4.5 4 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.5-4 6-.7z"
      : kind === "streak"
        ? "M12 3c1 3.5 5 5.2 5 10a5 5 0 0 1-10 0c0-2 1-3.4 2-4.4.2 1.6.9 2.6 2 3 0-3.2-.2-5.8 1-8.6z"
        : kind === "event"
          ? "M12 2l2 6h6l-5 4 2 7-5-4-5 4 2-7-5-4h6z"
          : "M4 5h16v11H8l-4 4z";
  return (
    <span className={s.bub} style={{ background: BUB[kind] ?? BUB.news }} aria-hidden="true">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d={path} />
      </svg>
    </span>
  );
}

/** The bell on Me and the inbox it opens (approved "Notifications inbox" board): tabs, mark all read, one list. */
export function NoticeBell({ locale, className, ring }: { locale: Locale; className: string; ring?: boolean }) {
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
        out.push({ key, tab: "news", at: n.at, art: <Bub kind="streak" />, text: rich(ib.streakEnds, { n: n.who }), btns: [{ label: meLookStrings[locale].nextDaily, href: dailyHubPath(locale), kind: "p" }] });
      else if (n.kind === "reward") {
        const place = Math.max(1, Math.min(3, Number(n.who) || 1));
        out.push({ key, tab: "rewards", at: n.at, art: <Bub kind="reward" />, text: rich(ib.newReward, { name: ib.crown[place - 1] }), btns: [{ label: ib.wearIt, href: "#rewards", kind: "p" }] });
      } else {
        const tpl = n.kind === "challenge" ? ib.challenged : n.kind === "taken" ? ib.took : ib.posted;
        out.push({
          key,
          tab: "friends",
          at: n.at,
          art: <FramedAvatar name={n.who} frame="none" size="md" />,
          text: rich(tpl, { who: n.who, game: g(n.game) }),
          btns: [
            { label: n.kind === "posted" ? ib.takeIt : ib.playNow, href: n.url, kind: "p" },
            { label: ib.notNow, act: () => (hide(key), setGone(hidden())), kind: "g" },
          ],
        });
      }
    }
    for (const r of social?.incoming ?? []) {
      const key = `f${r.id}`;
      const fl = parseFlair(r.hat);
      out.push({
        key,
        tab: "friends",
        at: r.at ?? now,
        art: <FramedAvatar name={r.name} frame={frameOf(r.hat)} avatar={fl.avatar} size="md" />,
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
      out.push({ key: `r${x.k}`, tab: "rewards", at: x.at, art: <Bub kind="reward" />, text: rich(ib.newReward, { name: rewardName(rw, rew.kind, rew.id, badges) }), btns: [{ label: ib.wearIt, href: "#rewards", kind: "p" }] });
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
          art: <Bub kind="event" />,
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
        art: <Bub kind={it.n.kind} />,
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
  }, [notes, social, log, news, gone, locale, ib, rw, badges, now, load]);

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

  return (
    <>
      <button type="button" className={`${className ?? ""} ${ring && fresh > 0 ? s.ring : ""}`} style={{ position: "relative" }} onClick={show} aria-label={fresh ? `${w.title}, ${w.fresh.replace("{n}", String(fresh))}` : w.title} title={w.title}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8" />
          <path d="M10.3 21a1.9 1.9 0 0 0 3.4 0" />
        </svg>
        {fresh > 0 && <span className={s.count}>{fresh}</span>}
      </button>
      <Sheet
        look="abyss"
        open={open}
        onClose={close}
        title={w.title}
        closeLabel={w.close}
        aside={
          <>
            {freshAtOpen.size > 0 && <span className={s.cnt}>{freshAtOpen.size}</span>}
            {items.length > 0 && (
              <button type="button" className={s.markAll} onClick={allRead}>
                {ib.markAll}
              </button>
            )}
          </>
        }
      >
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
            {shown.map((x) => {
              const un = freshAtOpen.has(x.key);
              return (
                <article key={x.key} className={s.it} data-un={un || undefined} data-rd={!un || undefined}>
                  {x.art}
                  <div className={s.tx}>
                    <p>{x.text}</p>
                    <time>{ago(x.at)}</time>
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
            })}
          </div>
        ) : (
          <div className={s.caught}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export; the logo */}
            <img src="/icon.svg" alt="" width={56} height={56} />
            <b>{meLookStrings[locale].caught}</b>
            <p className={s.empty}>{ib.empty}</p>
            <a className={s.go} href={dailyHubPath(locale)}>
              {meLookStrings[locale].nextDaily}
            </a>
          </div>
        )}
      </Sheet>
    </>
  );
}
