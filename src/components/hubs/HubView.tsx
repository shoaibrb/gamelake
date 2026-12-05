import { wallStrings } from "@/lib/wallStrings";
import type { ReactNode } from "react";
import { IntentLink as Link } from "@/components/IntentLink";
import { games, type Game } from "@/lib/games";
import { coverAlt, coverUrl } from "@/lib/gameCovers";
import { gameHref } from "@/lib/gameRoute";
import { genreOf } from "@/lib/categories";
import { localizedArticlePath, localizedArticlesForGame } from "@/lib/guides";
import { hreflang, localePath, type Locale } from "@/lib/i18n";
import { orgRef } from "@/lib/orgSchema";
import { siteUrl } from "@/lib/seo";
import { byPopularity } from "@/lib/popular";
import { isNewGame } from "@/lib/newGames";
import { LOCAL_PLAY } from "@/lib/localPlay";
import { TWO_PLUS } from "@/lib/homeSpotlight";
import { TABLE_GAMES } from "@/games/shared/tableProtocol";
import { HUBS, type HubId, type Section } from "@/lib/hubs/defs";
import { HUB_LINKS } from "@/lib/hubs/registry";
import { hubCommon } from "@/lib/hubs/common";
import { hubText } from "@/content/hubs";
import type { SectionText } from "@/content/hubs/types";
import previews from "@/data/previews.json";
import rowPins from "@/data/rows.json";
import { rowRule, type RowsSetting } from "@/lib/homeWall";
import { copyBlocks, copyFaq } from "../HomeCopy";
import { HubClock, HubWall, RowX, type HubTile } from "./HubWall";
import { HubChocolates, HubCountdown, HubEvent, HubLooking, HubQDay, HubStrip, HubWeek } from "./HubLive";
import { ITEMS as deepquestionsItems } from "@/games/couples/decks/deepquestions.items";
import { promptOf } from "@/games/couples/engine";
import { variants, variantById, variantCoverUrl, variantHref, type Variant } from "@/lib/variants";
import { clockWords, valentineDay } from "@/lib/occasionClock";
import { seasonTargets, chocLabels } from "@/lib/hubs/seasons";
import { valentineWords, CHOCOLATES } from "@/lib/valentine";
import { eventById } from "@/lib/events";
import { REWARDS } from "@/lib/rewards";
import { rewardName, rewardsStrings } from "@/lib/rewardsStrings";
import { retentionStrings } from "@/lib/retentionStrings";
import h from "./hub.module.css";

const CLIPS = new Set<string>((previews as { ids: string[] }).ids);
const byId = new Map(games.map((g) => [g.id, g]));
/** Season pages list variation pages too: each becomes a copy of its game with the page's name, kept here with its variation. */
const vOf = new WeakMap<Game, Variant>();
const ents = new Map<string, Game>();
function entryOf(gid: string): Game | undefined {
  const g = byId.get(gid);
  if (g) return g;
  if (ents.has(gid)) return ents.get(gid);
  const v = variantById(gid);
  const p = v && byId.get(v.parent);
  if (!v || !p) return undefined;
  const e = { ...p, id: v.id, name: v.name, blurb: v.blurb, daily: false } as Game;
  vOf.set(e, v);
  ents.set(gid, e);
  return e;
}
const hrefOf = (l: Locale, g: Game) => (vOf.has(g) ? variantHref(l, vOf.get(g)!) : gameHref(l, g));
const imgOf = (g: Game) => (vOf.has(g) ? (variantCoverUrl(vOf.get(g)) ?? coverUrl(g.art)) : coverUrl(g.art));
/** the game itself (a variation page's parent): what online seats, genre and link warming go by */
const baseOf = (g: Game) => vOf.get(g)?.parent ?? g.id;
const tables = TABLE_GAMES as Record<string, { seats: { max: number } }>;

const seatsOf = (g: Game) => {
  const id = baseOf(g);
  const online = !!tables[id];
  const local = g.category === "couples" || LOCAL_PLAY.has(id);
  const max = Math.max(online ? tables[id].seats.max : 1, local ? 2 : 1);
  const min = g.category === "couples" || TWO_PLUS.has(id) ? 2 : 1;
  return [min, max] as const;
};

function Cover({ g, size = 720 }: { g: Game; size?: number }) {
  const src = imgOf(g);
  // eslint-disable-next-line @next/next/no-img-element -- static export
  return src ? <img src={src} alt="" width={size} height={size} loading="lazy" decoding="async" data-thumb="" /> : null;
}

/** The solitaire levels' small table pictures (drawn, no files). */
function LevelArt({ art }: { art: "t1" | "t3" | "s1" | "s2" | "s4" | "fc" }) {
  const suits = (list: [string, boolean][]) => list.map(([x, red], k) => <span key={k} className={`${h.suit} ${red ? h.cfr : ""}`}>{x}</span>);
  return (
    <span className={h.vz} aria-hidden="true">
      {art === "t1" && (
        <>
          <span className={h.cb} />
          <span className={h.cf}>A♠</span>
        </>
      )}
      {art === "t3" && (
        <>
          <span className={h.cb} />
          <span className={`${h.cf} ${h.cfr}`}>7♥</span>
          <span className={h.cf}>8♣</span>
          <span className={`${h.cf} ${h.cfr}`}>9♦</span>
        </>
      )}
      {art === "s1" && suits([["♠", false]])}
      {art === "s2" && suits([["♠", false], ["♥", true]])}
      {art === "s4" && suits([["♠", false], ["♥", true], ["♣", false], ["♦", true]])}
      {art === "fc" && (
        <>
          <span className={h.cell} />
          <span className={h.cell} />
          <span className={`${h.cell} ${h.cellOn}`}>K♣</span>
          <span className={h.cell} />
        </>
      )}
    </span>
  );
}

/**
 * A hub or category page in the 5 Dec 2026 layout (approved canvas "GameLake hub and category pages"). Everything is
 * server-rendered: crawlers and answer engines read the copy as HTML; only the chips, the clips and the clock run in the page.
 */
/** the season pages' accent and picked-chip colours (approved boards) */
const SEASON: Partial<Record<HubId, Record<string, string>>> = {
  christmas: { "--acc": "#ff8a80", "--chip-on": "#d8433f", "--chip-ink": "#fff" },
  newyear: { "--acc": "#ffd36b", "--chip-on": "#ffd36b", "--chip-ink": "#1b1300" },
  valentine: { "--acc": "#f59ac8", "--chip-on": "#e58fd0", "--chip-ink": "#2a0b22" },
};
const BUILD_DAY = new Date().toISOString().slice(0, 10);

/** Big covers placed so the rows end full: four first ones when that makes 24 cells (full rows at 8 and 6 columns, 12 covers),
 *  else two or three spread out for 6 columns. */
function hubBigs(n: number): number[] {
  if (n <= 8) return [];
  const pick = (n + 12) % 24 === 0 ? 4 : ([2, 1, 3].find((b) => (n + 3 * b) % 6 === 0) ?? 2);
  // four bigs tile only as the first four (2 × 2 each fill the top two rows at 8 columns, three of them at 6 then one more)
  return pick === 4 ? [0, 1, 2, 3] : [0, 7, 14].slice(0, pick);
}

/** A short wall's columns: four, or three where that leaves no row half empty (six covers, or nine cells). */
const wallCols = (cells: number) => (cells % 4 && cells % 3 === 0 ? 3 : 4);

/** Long walls show four full rows first; the rest behind Show more. */
function foldAt(n: number, big: Set<number>): number {
  let cells = 0;
  for (let i = 0; i < n; i++) {
    cells += big.has(i) ? 4 : 1;
    if (cells >= 24) return n - i - 1 >= 4 ? i + 1 : 0;
  }
  return 0;
}

export function HubView({
  locale,
  id,
  name,
  url,
  crumbs,
  head,
  deco,
}: {
  locale: Locale;
  id: HubId;
  /** the page's h1 (the market's own words, from the page's SEO words) */
  name: string;
  /** this page's path */
  url: string;
  /** extra crumbs between GameLake and this page */
  crumbs?: { name: string; href: string }[];
  /** anything the page shows above the title (a season's banner) */
  head?: ReactNode;
  /** a season's moving backdrop (snow and lights, fireworks, falling hearts), behind everything */
  deco?: ReactNode;
}) {
  const def = HUBS[id];
  const tx = hubText(id, locale);
  const c = hubCommon[locale];
  const home = localePath(locale);
  const entries = def.games.flatMap((gid) => { const g = entryOf(gid); return g ? [g] : []; });
  const list = def.fixed ? entries : byPopularity(entries);
  const big = new Set(def.bigs ?? hubBigs(list.length));
  const fold = foldAt(list.length, big);
  const chipSets = def.chips.map((ch) => new Set(ch === "daily" ? list.filter((g) => g.daily).map((g) => g.id) : ch === "online" ? list.filter((g) => tables[baseOf(g)]).map((g) => g.id) : ch));
  const tiles: HubTile[] = list.map((g) => {
    const [min, max] = seatsOf(g);
    const tags: HubTile["tags"] = [];
    if (g.daily) tags.push({ kind: "d", text: c.daily });
    if (tables[baseOf(g)]) tags.push({ kind: "o", text: c.online });
    if (!g.daily && !vOf.has(g) && isNewGame(g.id)) tags.push({ kind: "n", text: c.newTag });
    const own = tx.tileLines?.[def.games.indexOf(g.id)];
    return {
      id: g.id,
      href: hrefOf(locale, g),
      img: imgOf(g),
      alt: coverAlt(locale, g.name[locale]),
      name: g.name[locale],
      line: own ?? (def.caption === "seats" || genreOf(baseOf(g)).name[locale] === g.name[locale] ? c.seats(min, max) : genreOf(baseOf(g)).name[locale]),
      tags: tags.slice(0, 2),
      chips: chipSets.flatMap((set, k) => (set.has(g.id) ? [k + 1] : [])),
      ...(CLIPS.has(g.id) ? { clip: `/previews/${g.id}.mp4` } : {}),
    };
  });

  const game = (gid: string) => entryOf(gid);
  const section = (sec: Section, t: SectionText | undefined, key: string, first: boolean) => {
    if (!t) return null;
    if (sec.type === "today") {
      const btn = sec.btn === "invite" ? c.invite : sec.btn === "challenge" ? c.challenge : c.play;
      return (
        <section key={key} className={`${h.card} ${first ? h.glow : ""}`} aria-labelledby={`${key}-h`}>
          <div className={h.th}>
            <div>
              <h2 id={`${key}-h`}>{t.h2}</h2>
              {t.sub && <p>{t.sub}</p>}
            </div>
            {sec.clock && t.clock && <HubClock label={t.clock} />}
          </div>
          <div className={h.tds} style={{ ["--cols" as string]: sec.cols ?? 4 }}>
            {sec.games.map((gid, i) => {
              const g = game(gid);
              if (!g) return null;
              const kind = sec.btns?.[i] ?? sec.btn;
              const href = hrefOf(locale, g) + (kind === "invite" ? "?play=invite" : kind === "challenge" ? "?play=match" : "");
              return (
                <Link key={gid} href={href} className={h.td} data-game={gid}>
                  <Cover g={g} size={96} />
                  <span>
                    <b>{g.name[locale]}</b>
                    <i>{t.lines?.[i] ?? ""}</i>
                  </span>
                  <em>{sec.btns ? (sec.btns[i] === "invite" ? c.invite : c.play) : btn}</em>
                </Link>
              );
            })}
          </div>
        </section>
      );
    }
    if (sec.type === "looking") {
      const rows = sec.games.flatMap((gid, i) => {
        const g = game(gid);
        return g ? [{ id: gid, href: hrefOf(locale, g), name: g.name[locale], img: imgOf(g), line: t.lines?.[i] ?? "" }] : [];
      });
      return (
        <section key={key} className={`${h.card} ${first ? h.glow : ""}`} aria-labelledby={`${key}-h`}>
          <div className={h.th}>
            <div>
              <h2 id={`${key}-h`}>{t.h2}</h2>
              {t.sub && <p>{t.sub}</p>}
            </div>
          </div>
          <HubLooking rows={rows} locale={locale} words={{ waiting: c.waiting, take: c.take, post: c.post }} />
        </section>
      );
    }
    if (sec.type === "strip")
      return (
        <section key={key} className={`${h.card} ${h.strip} ${first ? h.glow : ""}`} aria-labelledby={`${key}-h`}>
          <div className={h.th}>
            <div>
              <h2 id={`${key}-h`}>{t.h2}</h2>
              {t.sub && <p>{t.sub}</p>}
            </div>
          </div>
          <HubStrip games={sec.games.flatMap((gid) => (game(gid) ? [{ id: gid, name: game(gid)!.name[locale], href: hrefOf(locale, game(gid)!) }] : []))} />
          {t.clock && <HubClock label={t.clock} />}
        </section>
      );
    if (sec.type === "levels")
      return (
        <section key={key} aria-labelledby={`${key}-h`}>
          <h2 id={`${key}-h`} className={h.sh}>
            {t.h2}
          </h2>
          <RowX wrap back={c.back} more={c.more}>
            <div className={h.lvls} data-row="">
              {sec.items.map((it, i) => {
                const v = it.variant ? variants.find((x) => x.id === it.variant) : undefined;
                const g = it.game ? game(it.game) : undefined;
                const href = v ? variantHref(locale, v) : g ? hrefOf(locale, g) : undefined;
                const w = t.items?.[i];
                if (!href || !w) return null;
                return (
                  <Link key={i} href={href} className={h.lv} data-game={v?.parent ?? g?.id}>
                    <LevelArt art={it.art} />
                    <div>
                      <b>{w.name}</b>
                      <i>{w.line}</i>
                      <span className={h.dots} aria-hidden="true" style={{ marginTop: 8 }}>
                        {[1, 2, 3].map((d) => (
                          <s key={d} data-on={d <= it.dots ? "" : undefined} />
                        ))}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </RowX>
        </section>
      );
    if (sec.type === "world")
      return (
        <section key={key} aria-labelledby={`${key}-h`}>
          <h2 id={`${key}-h`} className={h.sh}>
            {t.h2}
          </h2>
          <RowX wrap back={c.back} more={c.more}>
            <div className={h.world} data-row="">
              {sec.items.map((it, i) => {
                const g = game(it.game);
                const w = t.items?.[i];
                if (!g || !w) return null;
                return (
                  <Link key={it.game} href={hrefOf(locale, g)} className={h.wc} data-game={g.id}>
                    <Cover g={g} />
                    <div>
                      <span className={h.fl}>
                        {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                        <img src={`/flags/${it.flag}.svg`} alt="" width={18} height={13} loading="lazy" />
                        {w.country}
                      </span>
                      <b>{g.name[locale]}</b>
                      <i>{w.line}</i>
                    </div>
                  </Link>
                );
              })}
            </div>
          </RowX>
        </section>
      );
    if (sec.type === "moods")
      return (
        <section key={key} aria-labelledby={`${key}-h`}>
          <h2 id={`${key}-h`} className={h.sh}>
            {t.h2}
          </h2>
          <div className={h.moods}>
            {sec.items.map((it, i) => (
              <div key={i} className={`${h.mood} ${it.tone === "on" ? h.moodOn : h.moodOff}`}>
                <b>{t.items?.[i]?.name}</b>
                <span>{t.items?.[i]?.line}</span>
                <div className={h.mg}>
                  {it.games.map((gid) => {
                    const g = game(gid);
                    return g ? (
                      <Link key={gid} href={hrefOf(locale, g)} data-game={gid}>
                        <Cover g={g} size={240} />
                        <i>{g.name[locale]}</i>
                      </Link>
                    ) : null;
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      );
    if (sec.type === "fans")
      return (
        <section key={key} aria-labelledby={`${key}-h`}>
          <h2 id={`${key}-h`} className={h.sh}>
            {t.h2}
          </h2>
          <div className={h.hubs} style={sec.cols ? { ["--cols" as string]: sec.cols } : undefined}>
            {sec.items.map((it, i) => {
              const href = it.to ? HUB_LINKS[it.to].path(locale) : it.game && game(it.game) ? hrefOf(locale, game(it.game)!) : undefined;
              const w = t.items?.[i];
              if (!href || !w) return null;
              return <Fan key={i} href={href} name={w.name ?? ""} label={w.label} covers={it.covers} color={it.color} />;
            })}
          </div>
        </section>
      );
    const cardHead = (k: string) => (
      <div className={h.th}>
        <div>
          <h2 id={`${k}-h`}>{t.h2}</h2>
          {t.sub && <p>{t.sub}</p>}
        </div>
      </div>
    );
    if (sec.type === "party") {
      const g = game(sec.game);
      return (
        <section key={key} className={`${h.card} ${h.party} ${first ? h.glow : ""}`} aria-labelledby={`${key}-h`}>
          <div>
            {cardHead(key)}
            <ol className={h.steps}>
              {(t.lines ?? []).map((line, i) => (
                <li key={i}>
                  <b>{i + 1}</b>
                  {line}
                </li>
              ))}
            </ol>
          </div>
          <div className={h.ticket}>
            {t.note && <span>{t.note}</span>}
            {g && (
              <Link href={`${hrefOf(locale, g)}?play=invite`} data-game={g.id}>
                {t.btn}
              </Link>
            )}
          </div>
        </section>
      );
    }
    if (sec.type === "vs")
      return (
        <section key={key} className={`${h.card} ${h.vs} ${first ? h.glow : ""}`} aria-labelledby={`${key}-h`}>
          <span className={h.vp}>
            <i style={{ background: "#83ee80" }} aria-hidden="true">
              {(t.items?.[0]?.name ?? "").slice(0, 1)}
            </i>
            {t.items?.[0]?.name}
          </span>
          <span className={h.vx} aria-hidden="true">
            vs
          </span>
          <span className={h.vp}>
            <i style={{ background: "#7cc4ff" }} aria-hidden="true">
              ?
            </i>
            {t.items?.[1]?.name}
          </span>
          <div>
            <h2 id={`${key}-h`}>{t.h2}</h2>
            {t.sub && <p>{t.sub}</p>}
          </div>
          <a className={h.vbtn} href="#hub-wall">
            {t.btn}
          </a>
        </section>
      );
    if (sec.type === "plan")
      return (
        <section key={key} className={`${h.card} ${first ? h.glow : ""}`} aria-labelledby={`${key}-h`}>
          {cardHead(key)}
          <div className={h.plan}>
            {sec.games.map((gid, i) => {
              const g = game(gid);
              const w = t.items?.[i];
              return g && w ? (
                <Link key={gid} href={`${hrefOf(locale, g)}?play=invite`} className={h.step} data-game={gid}>
                  <Cover g={g} size={64} />
                  <span>
                    <small>{w.label}</small>
                    <b>{g.name[locale]}</b>
                    <span>{w.line}</span>
                  </span>
                </Link>
              ) : null;
            })}
          </div>
        </section>
      );
    if (sec.type === "maps") {
      const g = game(sec.game);
      if (!g) return null;
      const href = hrefOf(locale, g);
      return (
        <section key={key} className={`${h.card} ${first ? h.glow : ""}`} aria-labelledby={`${key}-h`}>
          {cardHead(key)}
          <div className={h.maps}>
            {sec.maps.map((src, i) => (
              <Link key={src} href={href} className={h.map} data-game={g.id}>
                {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                <img src={src} alt="" width={640} height={360} loading="lazy" decoding="async" />
                <div>
                  <b>{t.items?.[i]?.name}</b>
                  <span>{t.items?.[i]?.line}</span>
                </div>
              </Link>
            ))}
          </div>
          <div className={h.runners}>
            {sec.runners.map((src, i) => (
              <span key={src} className={h.runner}>
                {/* eslint-disable-next-line @next/next/no-img-element -- static export */}
                <img src={src} alt="" width={44} height={44} loading="lazy" />
                <b>{t.items?.[sec.maps.length + i]?.name}</b>
              </span>
            ))}
          </div>
        </section>
      );
    }
    if (sec.type === "qday") {
      const g = game(sec.deck);
      const items = sec.deck === "deepquestions" ? deepquestionsItems : [];
      if (!g || !items.length) return null;
      return (
        <section key={key} className={`${h.card} ${first ? h.glow : ""}`} aria-label={t.h2}>
          <HubQDay qs={items.map((it) => promptOf(it, locale))} deck={sec.deck} kicker={t.h2} sub={t.sub ?? ""} btn={t.btn ?? g.name[locale]} href={hrefOf(locale, g)} clock={t.clock ?? ""} />
        </section>
      );
    }
    if (sec.type === "week")
      return (
        <section key={key} className={`${h.card} ${first ? h.glow : ""}`} aria-labelledby={`${key}-h`}>
          {cardHead(key)}
          <HubWeek locale={locale} words={{ streak: t.lines?.[0] ?? "", shields: t.lines?.[1] ?? "", earn: t.lines?.[2] ?? "" }} />
        </section>
      );
    if (sec.type === "tiles")
      return (
        <section key={key} aria-labelledby={`${key}-h`}>
          <h2 id={`${key}-h`} className={h.sh}>
            {t.h2}
          </h2>
          <RowX wrap back={c.back} more={c.more}>
            <div className={h.lvls} data-row="" style={{ ["--n" as string]: Math.min(6, Math.max(4, sec.games.length)) }}>
              {sec.games.map((gid, i) => {
                const g = game(gid);
                return g ? (
                  <Link key={gid} href={hrefOf(locale, g)} className={h.lv} data-game={gid}>
                    <Cover g={g} />
                    <div>
                      <b>{t.items?.[i]?.name ?? g.name[locale]}</b>
                      <i>{t.items?.[i]?.line ?? t.lines?.[i]}</i>
                    </div>
                  </Link>
                ) : null;
              })}
            </div>
          </RowX>
        </section>
      );
    if (sec.type === "countdown")
      return (
        <section key={key} className={`${h.card} ${h.cdCard} ${first ? h.glow : ""}`} aria-labelledby={`${key}-h`}>
          {cardHead(key)}
          <HubCountdown targets={seasonTargets(sec.to, locale)} units={clockWords[locale].units} />
        </section>
      );
    if (sec.type === "event") {
      const e = eventById(sec.event);
      if (!e) return null;
      const prizes = REWARDS.filter((x) => x.limited === e.id)
        .sort((a, b) => ("event" in a.unlock ? a.unlock.days : 0) - ("event" in b.unlock ? b.unlock.days : 0))
        .map((x) => ({ id: x.id, kind: x.kind, days: "event" in x.unlock ? x.unlock.days : 0, name: rewardName(rewardsStrings[locale], x.kind, x.id, retentionStrings[locale].ach.items) }));
      return (
        <section key={key} className={`${h.card} ${first ? h.glow : ""}`} aria-labelledby={`${key}-h`}>
          {cardHead(key)}
          <HubEvent locale={locale} event={e.id} prizes={prizes} words={{ so: t.lines?.[0] ?? "", got: t.lines?.[1] ?? "", need: t.lines?.[2] ?? "" }} />
        </section>
      );
    }
    if (sec.type === "chocs") {
      const vw = valentineWords[locale];
      return (
        <section key={key} className={`${h.card} ${h.chocCard} ${first ? h.glow : ""}`} aria-labelledby={`${key}-h`}>
          <div className={h.chocMain}>
            {cardHead(key)}
            <HubCountdown targets={seasonTargets("valentine", locale)} units={clockWords[locale].units} />
          </div>
          <HubChocolates
            day={valentineDay(locale)}
            labels={chocLabels(locale)}
            items={CHOCOLATES.map(([k, txt]) => [k, txt[locale]] as [number, string])}
            kinds={vw.kinds}
            today={vw.today}
            pick={vw.pick}
            textOn={vw.boxOn}
            textOff={vw.boxOff}
          />
        </section>
      );
    }
    return null;
  };

  function Fan({ href, name, label, covers, color }: { href: string; name: string; label?: string; covers: string[]; color: string }) {
    return (
      <Link href={href} className={h.hub} style={{ ["--c" as string]: color }}>
        <span className={h.fan} aria-hidden="true">
          {covers.map((gid, k) => {
            const g = game(gid);
            const src = g ? imgOf(g) : null;
            // eslint-disable-next-line @next/next/no-img-element -- static export
            return src ? <img key={gid} src={src} alt="" width={168} height={168} loading="lazy" decoding="async" style={{ ["--k" as string]: k }} /> : null;
          })}
        </span>
        <span className={h.hl}>
          {label && <span>{label}</span>}
          <b>{name}</b>
        </span>
      </Link>
    );
  }

  const keep = def.keep.flatMap((k) => {
    const e = HUB_LINKS[k];
    const href = e.path(locale);
    // never a link to this page itself (Turkey's New Year page is its Christmas page)
    return href && href !== url ? [{ k, href, name: e.name(locale), covers: e.covers, color: e.color }] : [];
  });
  const more = def.more.flatMap((gid) => (game(gid) ? [game(gid)!] : []));
  const guides = list
    .flatMap((g) => localizedArticlesForGame(locale, g.id))
    .filter((a, i, all) => all.findIndex((b) => b.slug === a.slug) === i)
    .slice(0, 6);
  const faq = copyFaq(tx.md, locale);
  const trail = [{ name: "GameLake", href: home }, ...(crumbs ?? []), { name, href: url }];
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name,
      description: tx.lead,
      url: `${siteUrl}${url}`,
      inLanguage: hreflang[locale],
      publisher: orgRef,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: list.map((g, i) => ({ "@type": "ListItem", position: i + 1, url: `${siteUrl}${hrefOf(locale, g)}`, name: g.name[locale] })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: trail.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: `${siteUrl}${x.href}` })),
    },
    ...(faq.length
      ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }]
      : []),
  ];
  const crumbNav = (
    <nav className={h.crumb} aria-label={c.breadcrumb}>
      {trail.slice(0, -1).map((x) => (
        <span key={x.href}>
          <Link href={x.href}>{x.name}</Link>
          <i aria-hidden="true">›</i>
        </span>
      ))}
      <span aria-current="page">{name}</span>
    </nav>
  );

  return (
    <div className={h.page} data-season={SEASON[id] ? id : undefined} style={{ ["--g1" as string]: def.glow[0], ["--g2" as string]: def.glow[1], ...SEASON[id] }}>
      {deco}
      <div className={h.in}>
        {head}
        <div className={h.top} id="hub-wall">
          {crumbNav}
          <div className={h.titlerow}>
            <h1>{name}</h1>
            <p>{tx.lead}</p>
          </div>
          <HubWall tiles={tiles} chips={tx.chips} label={name} back={c.back} more={c.more} four={list.length <= 8 ? wallCols(list.length + 3 * big.size) : 0} fold={fold} pins={{ key: `hub:${id}`, locale, rule: rowRule(rowPins as RowsSetting, locale, `hub:${id}`), day: BUILD_DAY, bigs: [...big] }} showMore={wallStrings[locale].showMore} showLess={wallStrings[locale].showLess} />
        </div>
        {def.card.type === "countdown" && def.special.length > 0 ? (
          // the clock beside the first special card (5 Dec 2026, Shoaib: a clock alone across the page looked stretched)
          <div className={h.duo}>
            {section(def.card, tx.card, "hub-card", true)}
            {section(def.special[0], tx.special[0], "hub-s0", false)}
          </div>
        ) : (
          <>
            {section(def.card, tx.card, "hub-card", true)}
            {def.special.length > 0 && section(def.special[0], tx.special[0], "hub-s0", false)}
          </>
        )}
        {def.special.slice(1).map((sec, i) => section(sec, tx.special[i + 1], `hub-s${i + 1}`, false))}
        {keep.length > 0 && (
          <section aria-labelledby="hub-keep">
            <h2 id="hub-keep" className={h.sh}>
              {c.keep}
            </h2>
            <div className={h.hubs}>
              {keep.map((x) => (
                <Fan key={x.k} href={x.href} name={x.name} covers={x.covers} color={x.color} />
              ))}
            </div>
          </section>
        )}
        {more.length > 0 && (
          <section aria-labelledby="hub-more">
            <h2 id="hub-more" className={h.sh}>
              {tx.moreH2}
            </h2>
            <div className={h.more}>
              {more.map((g) => (
                <Link key={g.id} href={hrefOf(locale, g)} className={h.mt} data-game={g.id}>
                  <Cover g={g} size={240} />
                  <b>{g.name[locale]}</b>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
      <article className={h.copy} lang={locale}>
        {crumbNav}
        {copyBlocks(tx.md, locale, "hub-copy")}
        {guides.length > 0 && (
          <>
            <h3>{tx.guidesH2}</h3>
            <div className={h.guides}>
              {guides.map((a) => (
                <Link key={a.slug} href={localizedArticlePath(a)} className={h.gd}>
                  <b>{a.title}</b>
                  <span>{c.guide}</span>
                </Link>
              ))}
            </div>
          </>
        )}
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </div>
  );
}
