"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { togetherStrings } from "@/lib/togetherStrings";
import { socialStrings } from "@/lib/socialStrings";
import { toastWords } from "@/lib/toastWords";
import { coverUrl, type GameArt } from "@/lib/gameCovers";
import { parseFlair } from "@/lib/rewards";
import { FramedAvatar, nameClass } from "./Flair";
import type { InboxNote } from "./RematchInbox";
import p from "./rematch.module.css";

function token(): string | null {
  try {
    return (JSON.parse(localStorage.getItem("gl-account") ?? "null") as { token?: string } | null)?.token ?? null;
  } catch {
    return null;
  }
}

/** The sentence with the sender's name drawn in their frame's name style. */
function line(fn: (n: string) => string, name: string, frame: string) {
  const [a, b = ""] = fn("\u0000").split("\u0000");
  return (
    <>
      {a}
      <b className={frame !== "none" ? nameClass(frame) : undefined}>{name}</b>
      {b}
    </>
  );
}

const PATH: Record<string, string> = {
  swords: "M4 4l9 9M14 14l2 2M20 4l-9 9M10 14l-2 2M6 20l2-2M18 20l-2-2",
  rematch: "M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5",
  mail: "M3 7l9 6 9-6M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
  play: "M8 5l11 7-11 7z",
  x: "M6 6l12 12M18 6L6 18",
  moon: "M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10z",
  door: "M5 21V4h10v17M15 4l4 2v15h-4",
  back: "M9 7l-5 5 5 5M4 12h11a5 5 0 0 1 0 10h-2",
  link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
  share: "M12 4v11M7 9l5-5 5 5M5 14v5h14v-5",
};
export function Ico({ n, s = 13, fill = false }: { n: keyof typeof PATH | string; s?: number; fill?: boolean }) {
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill={fill ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATH[n]} />
    </svg>
  );
}

/** The game's cover as a small badge on the avatar. */
export function CoverBadge({ game }: { game?: string }) {
  const src = game ? coverUrl(game as GameArt) : null;
  // eslint-disable-next-line @next/next/no-img-element -- static export
  return src ? <img className={p.cover} src={src} alt="" width={26} height={26} loading="lazy" /> : null;
}

/** A small ring that empties as time runs out. */
export function Countdown({ left, of }: { left: number; of: number }) {
  const r = 9;
  const c = 2 * Math.PI * r;
  const f = Math.max(0, Math.min(1, left / of));
  return (
    <svg className={p.cd} width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
      <circle cx="11" cy="11" r={r} fill="none" stroke="#1c2638" strokeWidth="2.5" />
      <circle cx="11" cy="11" r={r} fill="none" stroke="var(--k)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={`${(c * f).toFixed(1)} ${c.toFixed(1)}`} />
    </svg>
  );
}

const mmss = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
};

const LIM = "#83ee80";
const AMB = "#ffc861";
const SKY = "#6fd8ff";
const GREY = "#9aa7bb";
/** How many pop-ups show at once; the rest wait behind "+n more". */
export const SHOW = 3;

/** The rematch, challenge and invite pop-ups (and the short "can't play now" pill back to the one who asked). */
export function RematchPopup({ locale, notes, onDone }: { locale: Locale; notes: InboxNote[]; onDone: (n: InboxNote) => void }) {
  const t = togetherStrings[locale];
  const so = socialStrings[locale];
  const w = toastWords[locale];
  const [names, setNames] = useState<Record<string, string>>({});
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    // game names only load when a request comes in, so other pages stay light
    void import("@/lib/gameNames").then(({ gameName }) => {
      const out: Record<string, string> = {};
      for (const n of notes) if (n.game) out[n.game] = gameName(n.game, locale);
      setNames(out);
    });
  }, [locale, notes]);
  // a seat that's held counts down once a second
  const timed = notes.some((n) => n.until);
  useEffect(() => {
    if (!timed) return;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [timed]);
  // "can't play now" pills go away on their own
  useEffect(() => {
    const ids = notes.filter((n) => n.t === "declined").map((n) => setTimeout(() => onDone(n), 7000));
    return () => ids.forEach(clearTimeout);
  }, [notes, onDone]);

  const decline = (n: InboxNote) => {
    onDone(n);
    const tok = token();
    // a filler who took your challenge has nobody to tell
    if (!tok || !n.from.id) return;
    void fetch("/rt/ping", {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${tok}` },
      body: JSON.stringify({ kind: "declined", code: n.code, to: [n.from.id] }),
    }).catch(() => null);
  };

  const shown = notes.slice(-SHOW);
  const hidden = notes.length - shown.length;
  return (
    <div className={p.stack} aria-live="polite">
      {shown.map((n) => {
        const fl = parseFlair(n.from.hat);
        if (n.t === "declined")
          return (
            <div key={`d${n.code}`} className={p.pill} style={{ "--k": GREY } as React.CSSProperties} role="status">
              <span className={p.pillWho}>
                <FramedAvatar name={n.from.name} frame={fl.frame} avatar={fl.avatar} size="sm" />
                <span className={p.ico}>
                  <Ico n="moon" s={11} />
                </span>
              </span>
              <span className={p.pillText}>{line(t.declined, n.from.name, fl.frame)}</span>
              <button type="button" className={p.x} onClick={() => onDone(n)} aria-label={t.close}>
                <Ico n="x" s={14} />
              </button>
              <span className={p.bar} style={{ "--life": "7s" } as React.CSSProperties}>
                <i />
              </span>
            </div>
          );
        const kind = n.t === "challenge" ? { k: AMB, chip: w.challenge, icon: "swords", say: so.challengesYou }
          : n.t === "taken" ? { k: LIM, chip: w.taken, icon: "swords", say: so.tookYours }
          : n.many ? { k: SKY, chip: w.invite, icon: "mail", say: t.invitesYou }
          : { k: LIM, chip: w.rematch, icon: "rematch", say: t.wantsRematch };
        const plain = kind.say(n.from.name);
        const left = n.until ? n.until - now : 0;
        const game = n.game ? names[n.game] : "";
        return (
          <div key={`r${n.t}${n.code}`} className={p.card} style={{ "--k": kind.k } as React.CSSProperties} role="alertdialog" aria-label={plain}>
            <span className={p.glow} />
            <div className={p.body}>
              <span className={p.who}>
                <FramedAvatar name={n.from.name} frame={fl.frame} avatar={fl.avatar} size="lg" />
                <i className={p.ring} />
                <CoverBadge game={n.game} />
              </span>
              <div style={{ minWidth: 0 }}>
                <span className={p.chip}>
                  <Ico n={kind.icon} s={12} />
                  {kind.chip}
                </span>
                <div className={p.title}>{line(kind.say, n.from.name, fl.frame)}</div>
                {(game || n.from.lv) && (
                  <div className={p.meta}>
                    {n.from.cc && (
                      // eslint-disable-next-line @next/next/no-img-element -- static export
                      <img className={p.flag} src={`/flags/${n.from.cc.toLowerCase()}.svg`} alt="" />
                    )}
                    {n.from.lv ? <span>Lv {n.from.lv}</span> : null}
                    {n.from.lv && game ? <i /> : null}
                    {game && <span>{game}</span>}
                  </div>
                )}
              </div>
              <button type="button" className={p.x} onClick={() => decline(n)} aria-label={t.close}>
                <Ico n="x" s={15} />
              </button>
              {n.until && left > 0 && (
                <div className={p.line}>
                  <Countdown left={left} of={15 * 60_000} />
                  <span>{line(w.held, mmss(left), "none")}</span>
                </div>
              )}
              <div className={p.btns}>
                <button type="button" className={p.later} onClick={() => decline(n)}>
                  {t.later}
                </button>
                <a className={p.join} href={`/t/${n.code}`} onClick={() => onDone(n)}>
                  <Ico n="play" s={11} fill />
                  {n.t === "rematch" ? t.join : n.t === "challenge" ? so.accept : so.playNow}
                </a>
              </div>
            </div>
          </div>
        );
      })}
      {hidden > 0 && <span className={p.more}>{w.more(hidden)}</span>}
    </div>
  );
}
