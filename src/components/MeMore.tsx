"use client";

/**
 * Release 3b of the Me redesign (Shoaib approved the "New pieces and states" board, 3 Dec 2026): the weekly rival,
 * "While you were away" and the monthly recap story card.
 */
import { IntentLink as Link } from "@/components/IntentLink";
import { useEffect, useRef, useState } from "react";
import type { Ranks } from "@/lib/account";
import { hreflang, localePath, type Locale } from "@/lib/i18n";
import { meMoreStrings } from "@/lib/meMoreStrings";
import { parseFlair } from "@/lib/rewards";
import { avatarSvg } from "@/lib/avatarArt";
import { gameName } from "@/lib/gameNames";
import { FR_EVENT } from "@/lib/friendCount";
import { favourite, RECAP_DAYS, type Month } from "@/games/shared/month";
import { FramedAvatar, frameOf } from "./Flair";
import s from "./meStage.module.css";

const SEEN = "gl-me-seen";
const AWAY_MS = 24 * 3600_000;
type Seen = { t: number; r?: number; w?: number };

const readSeen = (): Seen | null => {
  try {
    const o = JSON.parse(localStorage.getItem(SEEN) ?? "null") as Seen | null;
    return o && typeof o.t === "number" ? o : null;
  } catch {
    return null;
  }
};
const writeSeen = (o: Seen) => {
  try {
    localStorage.setItem(SEEN, JSON.stringify(o));
  } catch {
    /* storage blocked */
  }
};

/** The weekly rival: the player just above you on this week's board. */
export function RivalCard({
  locale,
  board,
  onlineGames,
  you,
  play,
  beatLink,
  className,
}: {
  locale: Locale;
  board: Ranks | null;
  onlineGames: number;
  /** The game the rival just beat your best in, by id (from the ranks answer). */
  beatLink?: (id: string) => { href: string; name: string } | null;
  you: { name: string; frame: string; avatar: string };
  play: { href: string; name: string } | null;
  className?: string;
}) {
  const t = meMoreStrings[locale];
  const fmt = (v: number) => v.toLocaleString(hreflang[locale]);
  if (onlineGames < 3)
    return (
      <section className={`${s.panel} ${className ?? ""}`}>
        <p className={s.k} style={{ color: "#8fb8ff" }}>{t.rival}</p>
        <h2 className={s.ttl} style={{ marginTop: 6 }}>{t.firstRival}</h2>
        <p className={s.pm}>{t.firstRivalBody}</p>
        <div className={s.chg} style={{ marginTop: 12 }}>
          <i style={{ width: `${Math.max(4, Math.round((onlineGames / 3) * 100))}%` }} />
          <span>{t.firstRivalProg(onlineGames)}</span>
        </div>
      </section>
    );
  const me = board?.me;
  if (!me) return null;
  if (!me.next)
    return me.rank === 1 ? (
      <section className={`${s.panel} ${className ?? ""}`}>
        <p className={s.k} style={{ color: "#8fb8ff" }}>{t.rival}</p>
        <p className={s.pm} style={{ marginTop: 8 }}>{t.rivalTop}</p>
      </section>
    ) : null;
  const nx = me.next;
  const fl = parseFlair(nx.hat ?? "");
  const beat = nx.beat && beatLink ? beatLink(nx.beat.game) : null;
  const gap = Math.max(1, nx.value - me.value);
  const share = Math.max(8, Math.min(92, (me.value / Math.max(1, me.value + nx.value)) * 100));
  return (
    <section className={`${s.panel} ${s.rival} ${className ?? ""}`}>
      <p className={s.k} style={{ color: "#8fb8ff" }}>{t.rival}</p>
      <div className={s.vs}>
        <div className={s.vsSide} data-me="">
          <span className={s.vsAv}>
            <FramedAvatar name={you.name} frame={you.frame} avatar={you.avatar} size="lg" />
          </span>
          <p>{t.rivalYou(fmt(me.rank))}</p>
          <b>{fmt(me.value)}</b>
        </div>
        <span className={s.vsMid} aria-hidden="true">
          <svg width="40" height="62" viewBox="0 0 30 60">
            <path d="M18 0 L4 34 H14 L10 60 L26 22 H16 Z" fill="#eaf9ff" />
          </svg>
          <span>VS</span>
        </span>
        <div className={s.vsSide}>
          <span className={s.vsAv}>
            <FramedAvatar name={nx.name} frame={frameOf(nx.hat ?? "")} avatar={fl.avatar} size="lg" />
          </span>
          <p>
            {nx.name} · #{fmt(me.rank - 1)}
          </p>
          <b>{fmt(nx.value)}</b>
        </div>
      </div>
      <div className={s.vsBar} aria-hidden="true">
        <i style={{ width: `${share}%` }} />
        <i />
      </div>
      <p className={s.vsLine}>{t.rivalGap(fmt(gap), fmt(me.rank - 1))}</p>
      {beat ? (
        <>
          <p className={s.vsBeat}>{t.rivalBeat.replace("{who}", nx.name).replace("{game}", beat.name).replace("{score}", fmt(nx.beat!.score))}</p>
          <Link href={beat.href} className={`${s.btn} ${s.btnO}`} style={{ marginTop: 12 }}>
            {t.takeBack} ▸
          </Link>
        </>
      ) : play && (
        <Link href={play.href} className={`${s.btn} ${s.btnO}`} style={{ marginTop: 14 }}>
          {t.rivalPlay(play.name)} ▸
        </Link>
      )}
    </section>
  );
}

/** "While you were away": once, after 24 h away; hidden when there's nothing to say. */
export function AwayCard({
  locale,
  board,
  reward,
  onRoad,
  className,
}: {
  locale: Locale;
  board: Ranks | null;
  reward: { name: string; xp: number } | null;
  onRoad: () => void;
  className?: string;
}) {
  const t = meMoreStrings[locale];
  const fmt = (v: number) => v.toLocaleString(hreflang[locale]);
  const [prev, setPrev] = useState<Seen | null | undefined>(undefined);
  const [friends, setFriends] = useState(0);
  // what Me looked like last time: read once, then this visit becomes the last one
  useEffect(() => {
    const p = readSeen();
    setPrev(p && Date.now() - p.t > AWAY_MS ? p : null);
    writeSeen({ ...(p ?? {}), t: Date.now() });
    const n = Number(document.documentElement.style.getPropertyValue("--gl-fr")) || 0;
    setFriends(n);
    const on = (e: Event) => setFriends(Number((e as CustomEvent<number>).detail) || 0);
    window.addEventListener(FR_EVENT, on);
    return () => window.removeEventListener(FR_EVENT, on);
  }, []);
  // remember this week's place for next time
  const rank = board?.me?.rank;
  const reset = board?.reset ?? undefined;
  useEffect(() => {
    if (!rank) return;
    const p = readSeen();
    writeSeen({ t: p?.t ?? Date.now(), r: rank, w: reset });
  }, [rank, reset]);
  if (!prev) return null;
  const items: { key: string; text: string; href?: string; act?: () => void; btn: string }[] = [];
  if (rank && prev.r && prev.w === reset && prev.r !== rank)
    items.push({ key: "r", text: prev.r > rank ? t.awayUp(fmt(prev.r), fmt(rank)) : t.awayDown(fmt(prev.r), fmt(rank)), href: localePath(locale, "leaderboard/"), btn: t.see });
  if (friends > 0) items.push({ key: "f", text: t.awayFriends(friends), href: localePath(locale, "together/"), btn: t.see });
  if (reward) items.push({ key: "w", text: t.awayReward(reward.name, fmt(reward.xp)), act: onRoad, btn: t.seeRoad });
  if (!items.length) return null;
  const since = new Intl.DateTimeFormat(hreflang[locale], { weekday: "long" }).format(new Date(prev.t));
  return (
    <section className={`${s.panel} ${s.away} ${className ?? ""}`}>
      <p className={s.k} style={{ color: "#83ee80" }}>{t.away}</p>
      <h2 className={s.ttl} style={{ marginTop: 6 }}>{t.awayCount(items.length, since)}</h2>
      {items.map((it) =>
        it.href ? (
          <div key={it.key} className={s.mini}>
            <p>{it.text}</p>
            <Link href={it.href} className={`${s.btn} ${s.btnG} ${s.sm}`}>
              {it.btn}
            </Link>
          </div>
        ) : (
          <div key={it.key} className={s.mini}>
            <p>{it.text}</p>
            <button type="button" className={`${s.btn} ${s.btnG} ${s.sm}`} onClick={it.act}>
              {it.btn}
            </button>
          </div>
        ),
      )}
    </section>
  );
}

const monthName = (locale: Locale, k: string) => {
  const [y, m] = k.split("-").map(Number);
  return new Intl.DateTimeFormat(hreflang[locale], { month: "long" }).format(new Date(y, m - 1, 15));
};

/** Is last month's recap due (the first days of the month, and something was played)? */
export const recapDue = (mp: Month | undefined, now: Date) => {
  if (!mp || mp.g < 1 || now.getDate() > RECAP_DAYS) return false;
  const prev = new Date(now.getFullYear(), now.getMonth() - 1, 15);
  return mp.k === `${prev.getFullYear()}-${String(prev.getMonth() + 1).padStart(2, "0")}`;
};

type RecapData = { title: string; rank: string; rankLabel: string; stats: [string, string][]; name: string; avatar: string };

function loadImg(src: string): Promise<HTMLImageElement | null> {
  return new Promise((res) => {
    const im = new Image();
    im.onload = () => res(im);
    im.onerror = () => res(null);
    im.src = src;
  });
}

/** The story card, 1080 × 1920, drawn on a canvas. */
async function drawRecap(d: RecapData): Promise<Blob | null> {
  const W = 1080;
  const H = 1920;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d");
  if (!g) return null;
  try {
    await document.fonts.load('800 80px "Bricolage Grotesque"');
  } catch {
    /* system font then */
  }
  const bg = g.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#071226");
  bg.addColorStop(0.55, "#03050a");
  bg.addColorStop(1, "#0a1f1a");
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
  const glow = (x: number, y: number, r: number, col: string) => {
    const rg = g.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, col);
    rg.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = rg;
    g.fillRect(0, 0, W, H);
  };
  glow(200, 300, 700, "rgba(59,139,255,0.28)");
  glow(900, 1500, 800, "rgba(131,238,128,0.18)");
  const font = (w: number, px: number) => `${w} ${px}px "Bricolage Grotesque", Figtree, system-ui, sans-serif`;
  g.textAlign = "center";
  const logo = await loadImg("/icon.svg");
  if (logo) g.drawImage(logo, W / 2 - 70, 150, 140, 140);
  g.fillStyle = "#83ee80";
  g.font = font(800, 46);
  g.fillText(d.title.toUpperCase(), W / 2, 380, W - 120);
  // avatar in a rainbow ring
  const cx = W / 2;
  const cy = 640;
  const ring = g.createConicGradient ? g.createConicGradient(0, cx, cy) : null;
  if (ring) ["#83ee80", "#6cc8ff", "#b48cff", "#ff8fb1", "#ffcf4a", "#83ee80"].forEach((col, i) => ring.addColorStop(i / 5, col));
  g.beginPath();
  g.arc(cx, cy, 190, 0, Math.PI * 2);
  g.fillStyle = ring ?? "#83ee80";
  g.shadowColor = "rgba(131,238,128,0.6)";
  g.shadowBlur = 60;
  g.fill();
  g.shadowBlur = 0;
  g.beginPath();
  g.arc(cx, cy, 172, 0, Math.PI * 2);
  g.fillStyle = "#0d1424";
  g.fill();
  const svg = avatarSvg(d.avatar, "rc");
  const av = svg ? await loadImg(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="320" '))}`) : null;
  if (av) {
    g.save();
    g.beginPath();
    g.arc(cx, cy, 168, 0, Math.PI * 2);
    g.clip();
    g.drawImage(av, cx - 168, cy - 168, 336, 336);
    g.restore();
  } else {
    g.fillStyle = "#eef3fa";
    g.font = font(800, 170);
    g.fillText((d.name.slice(0, 1) || "★").toUpperCase(), cx, cy + 60);
  }
  g.fillStyle = "#eef3fa";
  g.font = font(800, 56);
  g.fillText(d.name, W / 2, 900, W - 120);
  if (d.rank) {
    g.font = font(800, 220);
    g.fillStyle = "#fff";
    g.fillText(d.rank, W / 2, 1150);
    g.font = font(700, 40);
    g.fillStyle = "#9aa8bd";
    g.fillText(d.rankLabel, W / 2, 1215);
  }
  // four stats in a grid
  const top = d.rank ? 1300 : 1050;
  d.stats.forEach(([v, label], i) => {
    const x = i % 2 === 0 ? 290 : 790;
    const y = top + Math.floor(i / 2) * 230;
    g.fillStyle = "rgba(23,34,56,0.85)";
    const bw = 440;
    const bh = 190;
    g.beginPath();
    g.roundRect(x - bw / 2, y, bw, bh, 36);
    g.fill();
    g.fillStyle = "#eef3fa";
    g.font = font(800, 76);
    g.fillText(v, x, y + 100, bw - 40);
    g.fillStyle = "#9aa8bd";
    g.font = font(700, 34);
    g.fillText(label, x, y + 152, bw - 40);
  });
  g.fillStyle = "#cfd8e6";
  g.font = font(700, 40);
  g.fillText("gamelake.com", W / 2, H - 90);
  return new Promise((res) => c.toBlob(res, "image/png"));
}

/** Last month as a story card, on Me from the 1st to the 7th. */
export function RecapCard({ locale, mp, name, avatar, frame }: { locale: Locale; mp: Month; name: string; avatar: string; frame: string }) {
  const t = meMoreStrings[locale];
  const fmt = (v: number) => v.toLocaleString(hreflang[locale]);
  const fav = favourite(mp);
  const favName = fav ? gameName(fav, locale) : "–";
  const month = monthName(locale, mp.k);
  const data: RecapData = {
    title: t.recapTitle(month),
    rank: mp.r ? `#${fmt(mp.r)}` : "",
    rankLabel: t.bestRank,
    stats: [
      [fmt(mp.g), t.games],
      [fmt(mp.s ?? 0), t.dayStreak],
      [favName, t.favourite],
      [fmt(mp.b ?? 0), t.newBadges],
    ],
    name,
    avatar,
  };
  const [busy, setBusy] = useState(false);
  const file = useRef<Blob | null>(null);
  const get = async () => (file.current ??= await drawRecap(data));
  const fileName = `gamelake-${mp.k}.png`;
  const save = async () => {
    setBusy(true);
    const b = await get();
    setBusy(false);
    if (!b) return;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(b);
    a.download = fileName;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  };
  const share = async () => {
    setBusy(true);
    const b = await get();
    setBusy(false);
    if (!b) return;
    const f = new File([b], fileName, { type: "image/png" });
    try {
      if (navigator.canShare?.({ files: [f] })) await navigator.share({ files: [f], title: data.title, url: "https://gamelake.com/" });
      else void save();
    } catch {
      /* the person closed the share sheet */
    }
  };
  return (
    <section className={`${s.panel} ${s.recap}`}>
      <div className={s.story} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
        <img src="/icon.svg" alt="" width={34} height={34} />
        <p className={s.k} style={{ color: "#83ee80", marginTop: 8 }}>
          {data.title}
        </p>
        <span className={s.storyAv}>
          <FramedAvatar name={name} frame={frame} avatar={avatar} size="lg" />
        </span>
        {data.rank && (
          <>
            <b className={s.storyBig}>{data.rank}</b>
            <small>{t.bestRank}</small>
          </>
        )}
        <div className={s.storySt}>
          {data.stats.map(([v, l]) => (
            <div key={l}>
              <b>{v}</b>
              <small>{l}</small>
            </div>
          ))}
        </div>
        <small className={s.storyFoot}>gamelake.com</small>
      </div>
      <div>
        <h2 className={s.ttl}>{t.recap}</h2>
        <p className={s.pm}>{t.recapNote}</p>
        <div style={{ display: "flex", gap: 8, marginTop: 14, flexWrap: "wrap" }}>
          <button type="button" className={`${s.btn} ${s.btnP}`} disabled={busy} onClick={() => void share()}>
            {t.share}
          </button>
          <button type="button" className={`${s.btn} ${s.btnG}`} disabled={busy} onClick={() => void save()}>
            {t.save}
          </button>
        </div>
      </div>
    </section>
  );
}
