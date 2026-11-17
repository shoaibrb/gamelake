"use client";

/**
 * The Advertise on GameLake page's content (server/advertise.ts gives the numbers). Also drawn inside Admin › Sponsors as the
 * preview while the page is switched off. Audience numbers appear only once there are enough real players behind them
 * (`ready`); the contact form writes an email in the visitor's own mail app, so nothing they type is stored here.
 */
import { useEffect, useState } from "react";
import a from "./advertise.module.css";

export type AdvertiseData = {
  ready: boolean;
  updated: string;
  players?: number;
  rounds?: number;
  minutes?: number;
  countries?: number;
  back?: number;
  together?: number;
  games?: { game: string; share: number }[];
  places?: { cc: string; share: number }[];
  devices?: { device: string; share: number }[];
};
export type GameNames = Record<string, { n: string; c: string | null }>;

const SPOTS = [
  { k: "game", t: "A whole game", d: "Your logo on the end card after every round, a button to your site and a small chip in the game's top bar." },
  { k: "billboards", t: "Rooftop billboards", d: "Big signs along the course of Rooftop Scramble, our 3D running game, seen by every runner who passes." },
  { k: "reward", t: "A reward players earn", d: "A card back or golf ball with your design that players unlock by playing, then choose to show off." },
  { k: "season", t: "A season", d: "The daily puzzles, Christmas, New Year, Valentine's Day or a limited-time event, with your name across them." },
];
/** Small line icons for the spots (drawn here: no icon font on the site). */
const ICON: Record<string, React.ReactNode> = {
  game: <path d="M6 11h4M8 9v4M15 12h.01M18 10h.01M7 6h10a5 5 0 0 1 5 5v2a4 4 0 0 1-7 2.6L14 15h-4l-1 .6A4 4 0 0 1 2 13v-2a5 5 0 0 1 5-5Z" />,
  billboards: <path d="M3 4h18v10H3zM8 14v6M16 14v6M6 20h12" />,
  reward: <path d="M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM8.2 13.9 7 22l5-3 5 3-1.2-8.1" />,
  season: <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M9 15h2v2H9z" />,
};

const STEPS = [
  ["Pick a spot and dates", "Tell us what you'd like to reach and when. We'll suggest the games that fit."],
  ["We set it up", "Send your logo and link. We add them for you; no tracking code goes on GameLake."],
  ["Watch it live", "You get a private report link with views, clicks and unlocks, updated as people play."],
];

const big = (n: number) => (n >= 1000 ? `${Math.floor(n / 1000).toLocaleString("en")}K+` : `${n}+`);
let regions: Intl.DisplayNames | null = null;
const country = (cc: string) => {
  try {
    regions ??= new Intl.DisplayNames(["en"], { type: "region" });
    return regions.of(cc) ?? cc;
  } catch {
    return cc;
  }
};
const device = (d: string) => (d === "desktop" ? "Computer" : d[0].toUpperCase() + d.slice(1));

export function AdvertiseBody({ data, names, preview }: { data?: AdvertiseData | null; names: GameNames; preview?: boolean }) {
  const [d, setD] = useState<AdvertiseData | null>(data ?? null);
  const [form, setForm] = useState({ name: "", brand: "", spot: SPOTS[0].t, note: "" });
  const [err, setErr] = useState("");
  useEffect(() => {
    if (data !== undefined) return setD(data);
    fetch("/api/advertise")
      .then((r) => (r.ok ? r.json() : null))
      .then((j: AdvertiseData | null) => setD(j))
      .catch(() => setD(null));
  }, [data]);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.brand.trim()) return setErr("Add your brand or company so we know who you are.");
    const subject = `Advertising on GameLake: ${form.spot} (${form.brand.trim()})`;
    const body = [`Hi GameLake,`, ``, `I'm ${form.name.trim() || "…"} from ${form.brand.trim()}, interested in: ${form.spot}.`, ``, form.note.trim()].join("\n");
    location.href = `mailto:hello@gamelake.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const ready = !!d?.ready;
  const when = d?.updated ? new Date(`${d.updated}T12:00:00Z`).toLocaleDateString("en", { day: "numeric", month: "long", year: "numeric" }) : "";
  return (
    <div className={a.page}>
      <header className={a.hero}>
        <p className={a.kicker}>Advertise on GameLake</p>
        <h1>Put your brand where people come to play</h1>
        <p className={a.lead}>
          Free browser games in 11 languages, from chess and pool to 3D racing and games for two. No downloads, on phones and computers.
        </p>
        <a className={a.cta} href="#contact">
          Talk to us
        </a>
      </header>

      {ready && d && (
        <section className={a.block} aria-labelledby="adv-numbers">
          <div className={a.head}>
            <h2 id="adv-numbers">The last 30 days</h2>
            <span className={a.badge}>Updated {when}</span>
          </div>
          <p className={a.note}>
            Counted by us from real players only: bots, data-centre traffic and our own visits are left out. Big numbers are rounded down.
          </p>
          <div className={a.stats}>
            <div>
              <span>Players</span>
              <b>{big(d.players ?? 0)}</b>
            </div>
            <div>
              <span>Games played</span>
              <b>{big(d.rounds ?? 0)}</b>
            </div>
            <div>
              <span>Time playing, a month</span>
              <b>{d.minutes ?? 0} min</b>
              <small>the middle player</small>
            </div>
            <div>
              <span>Countries</span>
              <b>{d.countries ?? 0}{(d.countries ?? 0) >= 10 ? "+" : ""}</b>
            </div>
          </div>
          <div className={a.lists}>
            <div>
              <h3>Most played</h3>
              {(d.games ?? []).slice(0, 5).map((g) => (
                <div key={g.game} className={a.row}>
                  <span className={a.name}>
                    {names[g.game]?.c && <img src={names[g.game].c!} alt="" width={24} height={24} loading="lazy" />}
                    {names[g.game]?.n ?? g.game}
                  </span>
                  <span>{g.share}% of games</span>
                </div>
              ))}
            </div>
            <div>
              <h3>Where players are</h3>
              {(d.places ?? []).slice(0, 5).map((p) => (
                <div key={p.cc} className={a.row}>
                  <span className={a.name}>
                    <img className={a.flag} src={`/flags/${p.cc.toLowerCase()}.svg`} alt="" width={22} height={16} loading="lazy" />
                    {country(p.cc)}
                  </span>
                  <span>{p.share}%</span>
                </div>
              ))}
            </div>
            <div>
              <h3>How they play</h3>
              {(d.devices ?? []).slice(0, 3).map((x) => (
                <div key={x.device} className={a.row}>
                  <span>{device(x.device)}</span>
                  <span>{x.share}%</span>
                </div>
              ))}
              <div className={a.row}>
                <span>Came back another day</span>
                <span>{d.back ?? 0}%</span>
              </div>
              <div className={a.row}>
                <span>Played with friends</span>
                <span>{d.together ?? 0}%</span>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className={a.block} aria-labelledby="adv-spots">
        <h2 id="adv-spots">What you can sponsor</h2>
        <div className={a.spots}>
          {SPOTS.map((x) => (
            <div key={x.k} className={a.spot}>
              <svg className={a.icon} viewBox="0 0 24 24" aria-hidden="true">
                {ICON[x.k]}
              </svg>
              <h3>{x.t}</h3>
              <p>{x.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={a.block} aria-labelledby="adv-how">
        <h2 id="adv-how">How it works</h2>
        <ol className={a.steps}>
          {STEPS.map(([t, x], i) => (
            <li key={t}>
              <b>{i + 1}</b>
              <div>
                <h3>{t}</h3>
                <p>{x}</p>
              </div>
            </li>
          ))}
        </ol>
        <ul className={a.trust}>
          <li>No ad trackers or third-party scripts on GameLake</li>
          <li>Your logo appears on our pages, never in pop-ups</li>
          <li>A live report link for every deal</li>
        </ul>
      </section>

      <section className={a.block} id="contact" aria-labelledby="adv-contact">
        <h2 id="adv-contact">Talk to us</h2>
        <p className={a.note}>
          This opens an email to hello@gamelake.com in your own mail app. Nothing you type here is saved on GameLake.
        </p>
        <form className={a.form} onSubmit={send} noValidate>
          <label>
            <span>Your name</span>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} maxLength={80} autoComplete="name" />
          </label>
          <label>
            <span>Brand or company</span>
            <input
              value={form.brand}
              onChange={(e) => (setForm({ ...form, brand: e.target.value }), setErr(""))}
              maxLength={80}
              autoComplete="organization"
              aria-invalid={!!err}
              aria-describedby={err ? "adv-err" : undefined}
            />
          </label>
          <label>
            <span>Interested in</span>
            <select value={form.spot} onChange={(e) => setForm({ ...form, spot: e.target.value })}>
              {SPOTS.map((x) => (
                <option key={x.k}>{x.t}</option>
              ))}
              <option>Not sure yet</option>
            </select>
          </label>
          <label className={a.wide}>
            <span>Anything else (optional)</span>
            <textarea value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} maxLength={1000} rows={3} />
          </label>
          {err && (
            <p id="adv-err" className={a.err}>
              {err}
            </p>
          )}
          <button type="submit" className={a.send} disabled={preview}>
            Write to us
          </button>
        </form>
        <p className={a.note}>
          Or email <a href="mailto:hello@gamelake.com">hello@gamelake.com</a> directly.
        </p>
      </section>
    </div>
  );
}
