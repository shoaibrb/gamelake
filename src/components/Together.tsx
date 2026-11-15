"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { localePath, type Locale } from "@/lib/i18n";
import { coverAlt, games, type Game } from "@/lib/games";
import { togetherStrings } from "@/lib/togetherStrings";
import { parseFlair } from "@/lib/rewards";
import { isTableGame, TABLE_GAMES } from "@/games/shared/tableProtocol";
import { askRematch, recentTables, type RecentTable } from "@/games/shared/recentTables";
import { FramedAvatar, nameClass } from "./Flair";
import { gameHref } from "./GameCard";
import { GameArt } from "./GameArt";
import { JoinWithCode } from "./JoinWithCode";
import { PageTracker } from "./PageTracker";
import { Sheet } from "./Sheet";
import t2 from "./together.module.css";

/**
 * The games that have online tables, in the order the table server lists them (the classic two-player games
 * first), with "2048" (a number key, which JavaScript lists first) and the couples games moved to the end.
 */
const rank = (g: Game) => (g.category === "couples" ? 2 : /^\d+$/.test(g.id) ? 1 : 0);
const onlineGames = (): Game[] =>
  Object.keys(TABLE_GAMES)
    .map((id) => games.find((g) => g.id === id))
    .filter((g): g is Game => !!g)
    .map((g, i) => ({ g, i }))
    .sort((a, b) => rank(a.g) - rank(b.g) || a.i - b.i)
    .map((x) => x.g);

const ago = (locale: Locale, at: number) => {
  const days = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(at).setHours(0, 0, 0, 0)) / 86_400_000);
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  return days < 7 ? rtf.format(-days, "day") : new Date(at).toLocaleDateString(locale, { day: "numeric", month: "short" });
};

export function Together({ locale }: { locale: Locale }) {
  const t = togetherStrings[locale];
  const list = useMemo(onlineGames, []);
  const [recent, setRecent] = useState<RecentTable[]>([]);
  const [looking, setLooking] = useState<string[]>([]);
  const [picking, setPicking] = useState(false);

  useEffect(() => {
    // one line per game + people (the newest table of each)
    const seen = new Set<string>();
    setRecent(
      recentTables()
        .filter((r) => isTableGame(r.game) && games.some((g) => g.id === r.game))
        .filter((r) => {
          const k = `${r.game}|${r.others.map((o) => o.name).sort().join(",")}`;
          if (seen.has(k)) return false;
          seen.add(k);
          return true;
        })
        .slice(0, 4),
    );
    let off = false;
    const load = () =>
      fetch(`/rt/looking?locale=${locale}`, { cache: "no-store" })
        .then((r) => (r.ok ? (r.json() as Promise<{ games?: string[] }>) : { games: [] }))
        .then((j) => !off && setLooking((j.games ?? []).filter((id) => games.some((g) => g.id === id))))
        .catch(() => null);
    void load();
    // a wait lasts 20–60 s: look again now and then while the page is open
    const id = setInterval(() => document.visibilityState === "visible" && void load(), 15_000);
    return () => {
      off = true;
      clearInterval(id);
    };
  }, [locale]);

  const href = (g: Game, play: string) => `${gameHref(locale, g)}?play=${play}`;

  return (
    <div className={t2.page}>
      <PageTracker page="together" locale={locale} />
      <h1 className={t2.title}>{t.title}</h1>
      <p className={t2.intro}>{t.intro}</p>

      <JoinWithCode locale={locale} />

      <div className={t2.starts}>
        <button type="button" className={`${t2.start} ${t2.startHot}`} onClick={() => setPicking(true)}>
          <span className={t2.startIcon} aria-hidden="true">🔗</span>
          <b>{t.invite}</b>
          <small>{t.inviteBody}</small>
        </button>
        <Link className={t2.start} href={`${localePath(locale)}?local=1`}>
          <span className={t2.startIcon} aria-hidden="true">📱</span>
          <b>{t.same}</b>
          <small>{t.sameBody}</small>
        </Link>
      </div>

      {recent.length > 0 && (
        <section className={t2.sec} aria-labelledby="tg-again">
          <h2 id="tg-again" className={t2.h2}>{t.playAgain}</h2>
          <ul className={t2.again}>
            {recent.map((r) => {
              const g = games.find((x) => x.id === r.game)!;
              const first = r.others[0];
              const fl = parseFlair(first.hat);
              const names = r.others.length > 2 ? `${r.others.slice(0, 2).map((o) => o.name).join(", ")} ${t.more(r.others.length - 2)}` : r.others.map((o) => o.name).join(", ");
              const result = r.you > r.them ? t.won(r.you, r.them) : r.you < r.them ? t.lost(r.you, r.them) : r.you + r.them > 0 ? t.tied(r.you, r.them) : "";
              const one = r.others.length === 1;
              return (
                <li key={r.code} className={t2.row}>
                  <FramedAvatar name={first.name} frame={fl.frame} avatar={fl.avatar} size="md" />
                  <span className={t2.rowText}>
                    <b className={one && fl.frame !== "none" ? nameClass(fl.frame) : undefined}>{names}</b>
                    <small>{[g.name[locale], result, ago(locale, r.at)].filter(Boolean).join(" · ")}</small>
                  </span>
                  <a
                    className={one ? t2.rowHot : t2.rowBtn}
                    href={`${href(g, "invite")}${r.size > 2 ? `&seats=${r.size}` : ""}`}
                    rel="nofollow"
                    onClick={() => {
                      // the new table pops up on their screens once it's open (useTable sends it)
                      const people = r.others.filter((o) => o.id);
                      if (people.length) askRematch({ game: r.game, to: people.map((o) => o.id!), names: people.map((o) => o.name), hats: people.map((o) => o.hat) });
                    }}
                  >
                    {one ? t.rematch : t.inviteAgain}
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {looking.length > 0 && (
        <section className={t2.sec} aria-labelledby="tg-looking">
          <h2 id="tg-looking" className={t2.h2}>
            <span className={t2.live} aria-hidden="true" />
            {t.looking}
          </h2>
          <div className={t2.cards}>
            {looking.map((id) => {
              const g = games.find((x) => x.id === id)!;
              return (
                <a key={id} className={t2.card} href={href(g, "match")} rel="nofollow">
                  <GameArt art={g.art} alt={coverAlt(locale, g.name[locale])} />
                  <span>
                    <b>{g.name[locale]}</b>
                    <small className={t2.waiting}>{t.waiting}</small>
                  </span>
                </a>
              );
            })}
          </div>
        </section>
      )}

      <section className={t2.sec} aria-labelledby="tg-online">
        <h2 id="tg-online" className={t2.h2}>{t.online}</h2>
        <div className={t2.grid}>
          {list.map((g) => (
            <a key={g.id} className={t2.card} href={href(g, "online")} rel="nofollow">
              <GameArt art={g.art} alt={coverAlt(locale, g.name[locale])} />
              <span>
                <b>{g.name[locale]}</b>
              </span>
            </a>
          ))}
        </div>
      </section>

      <Sheet open={picking} onClose={() => setPicking(false)} title={t.pickGame} closeLabel={t.close}>
        <div className={t2.pick}>
          {list.map((g) => (
            <a key={g.id} className={t2.card} href={href(g, "invite")} rel="nofollow">
              <GameArt art={g.art} alt={coverAlt(locale, g.name[locale])} />
              <span>
                <b>{g.name[locale]}</b>
              </span>
            </a>
          ))}
        </div>
      </Sheet>
    </div>
  );
}
