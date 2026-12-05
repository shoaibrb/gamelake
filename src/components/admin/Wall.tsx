"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { ApiError, api } from "@/lib/account";
import { CATEGORIES, SEASONAL_GAMES } from "@/lib/categories";
import { FEATURE_TAGS, FEATURE_WORDS, type FeaturedSetting, type FeatureTag } from "@/lib/featured";
import type { Category } from "@/lib/gameCovers";
import { coverUrl } from "@/lib/gameCovers";
import { categoryNames, games, type Game } from "@/lib/games";
import { BIG_AT, ROW_SPOTS, WALL_LOCALES, WALL_SPOTS, buildRow, buildWall, type RowsSetting, type WallRule, type WallSetting, type WallSpot } from "@/lib/homeWall";
import { newGameIds } from "@/lib/newGames";
import { byPopularity } from "@/lib/popular";
import { HUBS, type HubId } from "@/lib/hubs/defs";
import w from "./wall.module.css";

/**
 * Admin › Home spotlight (approved mockup "GameLake admin: home wall", 29 Nov 2026). Game wall: the first 21 spots of the home
 * page's wall of covers. Home rows (Shoaib, 29 Nov 2026): the first 10 covers of "New on GameLake" and of each kind's row, in
 * the same editor. A spot holds a pinned game (it stays there) or stays on Auto (the next automatic game that isn't pinned);
 * wall spots can be big (2 × 2) or small, and a pin can have dates. Rules per language; "Every language" covers the rest.
 */
const LANG_NAME: Record<string, string> = {
  "*": "Every language",
  en: "English",
  es: "Español",
  pt: "Português",
  tr: "Türkçe",
  fr: "Français",
  de: "Deutsch",
  pl: "Polski",
  it: "Italiano",
  nl: "Nederlands",
  sv: "Svenska",
  ja: "日本語",
  ko: "한국어",
};
const ERRORS: Record<string, string> = {
  bad_game: "One of the games can't be pinned.",
  same_game: "A game can only be pinned to one spot.",
  bad_dates: "Check the dates: the end can't be before the start.",
  bad_spot: "Unknown spot.",
  bad_locale: "Unknown language.",
  bad_row: "Unknown row.",
};
const MAIN = games.filter((g) => !SEASONAL_GAMES.has(g.id));
/** the automatic order, as the home page builds it (this week's most played from the build) */
const AUTO = byPopularity(MAIN).map((g) => g.id);
const BY_ID = new Map(games.map((g) => [g.id, g]));
const nameOf = (id: string) => BY_ID.get(id)?.name.en ?? id;
const kindOf = (id: string) => {
  const c = BY_ID.get(id)?.category;
  return c ? categoryNames[c].en : "";
};
const coverOf = (id: string) => {
  const g = BY_ID.get(id);
  return g ? coverUrl(g.art) : null;
};
const SORTED = [...MAIN].sort((a, b) => a.name.en.localeCompare(b.name.en));

const Ico = ({ d, size = 16 }: { d: string; size?: number }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
const PIN = "M9 4h6l-1 6 3 3H7l3-3zM12 13v7";
const AUTO_I = "M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3M18 3v4h-4M6 21v-4h4";
const BIG_I = "M4 7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z";
const SMALL_I = "M7 9a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z";


type Slot = { id: string; big?: boolean };
const withSpot = (spots: Record<string, WallSpot>, i: number, s: WallSpot) => {
  const out = { ...spots };
  const clean = Object.fromEntries(Object.entries(s).filter(([, v]) => v !== undefined && v !== "")) as WallSpot;
  if (Object.keys(clean).length) out[i] = clean;
  else delete out[i];
  return out;
};

/** Language, Preview home and Save, in the admin's header. */
function HeadBar({ lang, setLang, own, save, dirty }: { lang: string; setLang: (l: string) => void; own: (l: string) => boolean; save: () => void; dirty: boolean }) {
  const [head, setHead] = useState<HTMLElement | null>(null);
  useEffect(() => setHead(document.getElementById("admin-head-actions")), []);
  const bar = (
    <div className={w.headBar}>
      <label className={w.lang}>
        Language
        <select value={lang} onChange={(e) => setLang(e.target.value)}>
          {WALL_LOCALES.map((l) => (
            <option key={l} value={l}>
              {LANG_NAME[l]}
              {l !== "*" && own(l) ? " · own picks" : ""}
            </option>
          ))}
        </select>
      </label>
      <a className={w.ghost} href={lang === "*" || lang === "en" ? "/" : `/${lang}/`} target="_blank" rel="noopener">
        Preview home
      </a>
      <button type="button" className={w.save} onClick={save} disabled={!dirty}>
        Save
      </button>
    </div>
  );
  return head ? createPortal(bar, head) : bar;
}

/**
 * The spots editor shared by the wall and the rows: modes, the grid of spots and the panel of the picked spot. `slotsOf` lays
 * the spots out with every pin on (dates left out while editing); `pool` = the games that may be pinned here.
 */
function Spots({
  rule,
  edit,
  slotsOf,
  n,
  sizes,
  pool,
  grid,
  legend,
  inherited,
  forget,
  scope,
}: {
  rule: WallRule;
  edit: (r: WallRule) => void;
  slotsOf: (r: WallRule) => Slot[];
  n: number;
  sizes: boolean;
  pool: Game[];
  grid: string;
  legend: string;
  inherited: string | null;
  forget: (() => void) | null;
  scope: string;
}) {
  const [sel, setSel] = useState(0);
  const [q, setQ] = useState("");
  const slots = useMemo(() => {
    const spots = Object.fromEntries(Object.entries(rule.spots).map(([k, s]) => [k, { g: s.g, big: s.big }]));
    return slotsOf({ mode: "mix", spots }).slice(0, n);
  }, [rule, slotsOf, n]);
  const spotAt = (i: number): WallSpot => rule.spots[i] ?? {};
  const mix = (spots: Record<string, WallSpot>): WallRule => ({ mode: "mix", spots });
  const cur = slots[Math.min(sel, slots.length - 1)];
  const at = Math.min(sel, slots.length - 1);
  const pinned = rule.mode === "mix" && !!spotAt(at).g;
  const big = spotAt(at).big ?? BIG_AT.has(at);

  const put = (id: string) => {
    let spots = { ...rule.spots };
    const j = Object.keys(spots).find((k) => spots[k].g === id);
    // already pinned elsewhere: the two swap
    if (j !== undefined && Number(j) !== at) spots = withSpot(spots, Number(j), { ...spots[j], g: cur?.id });
    edit(mix(withSpot(spots, at, { ...spotAt(at), g: id })));
  };
  const move = (d: number) => {
    const j = at + d;
    if (j < 0 || j >= slots.length || !cur) return;
    const other = slots[j];
    let spots = withSpot(rule.spots, j, { ...spotAt(j), g: cur.id });
    spots = withSpot(spots, at, { ...spotAt(at), g: rule.spots[j]?.g ? other.id : undefined });
    edit(mix(spots));
    setSel(j);
  };
  const setPin = (on: boolean) => edit(mix(withSpot(rule.spots, at, { ...spotAt(at), g: on ? cur?.id : undefined })));
  const setBig = (on: boolean) => edit({ ...rule, spots: withSpot(rule.spots, at, { ...spotAt(at), big: on === BIG_AT.has(at) ? undefined : on }) });
  const setDate = (k: "from" | "to", v: string) => edit({ ...rule, spots: withSpot(rule.spots, at, { ...spotAt(at), [k]: v || undefined }) });
  const pins = Object.values(rule.spots).filter((s) => s.g).length;
  const used = new Map(slots.map((x, i) => [x.id, i]));
  const ql = q.trim().toLowerCase();
  const list = pool.filter((g) => !ql || g.name.en.toLowerCase().includes(ql) || kindOf(g.id).toLowerCase().includes(ql)).slice(0, 60);

  return (
    <>
      <div className={w.modes}>
        <button type="button" className={w.seg} aria-pressed={rule.mode === "auto"} onClick={() => edit({ ...rule, mode: "auto" })}>
          <Ico d={AUTO_I} size={14} />
          Automatic
        </button>
        <button type="button" className={w.seg} aria-pressed={rule.mode === "mix"} onClick={() => edit({ ...rule, mode: "mix" })}>
          <Ico d={PIN} size={14} />
          My picks + automatic
        </button>
        <span className={w.muted}>
          {rule.mode === "auto" ? `No pins: the whole ${scope} follows the automatic order.` : `${pins} pinned · ${slots.length - pins} automatic`}
        </span>
        <span className={w.grow} />
        {forget && (
          <button type="button" className={w.ghost} onClick={forget}>
            Use Every language&apos;s picks
          </button>
        )}
        <button type="button" className={w.ghost} onClick={() => edit({ mode: "auto", spots: {} })}>
          Clear all pins
        </button>
      </div>
      {inherited && <p className={w.muted}>{inherited}</p>}
      <div className={w.body}>
        <section className={w.wallSide} aria-label={`The ${scope}`}>
          <div className={grid}>
            {slots.map((x, i) => {
              const auto = rule.mode === "auto" || !spotAt(i).g;
              const src = coverOf(x.id);
              return (
                <button
                  key={i}
                  type="button"
                  className={`${w.tile} ${x.big ? w.big : ""} ${i === at ? w.on : ""} ${auto ? w.auto : w.pinned}`}
                  aria-label={`Spot ${i + 1}: ${nameOf(x.id)}${auto ? " (auto)" : " (pinned)"}`}
                  aria-pressed={i === at}
                  onClick={() => setSel(i)}
                >
                  {src && <img src={src} alt="" loading="lazy" />}
                  <span className={w.n}>{i + 1}</span>
                  <span className={w.tag}>{auto ? "AUTO" : "PIN"}</span>
                  <span className={w.tileName}>{nameOf(x.id)}</span>
                </button>
              );
            })}
          </div>
          <div className={w.legend}>
            <span>
              <i className={w.legPin}>PIN</i>
              stays in this spot
            </span>
            <span>
              <i className={w.legAuto}>AUTO</i>
              the next most played game that isn&apos;t pinned
            </span>
            <span>{legend}</span>
          </div>
        </section>

        {cur && (
          <aside className={w.panel} aria-label="This spot">
            <div className={w.spotHead}>
              {coverOf(cur.id) && <img src={coverOf(cur.id)!} alt="" />}
              <div className={w.spotName}>
                <small>Spot {at + 1}</small>
                <b>{nameOf(cur.id)}</b>
                <span>{kindOf(cur.id)}</span>
              </div>
              <div className={w.arrows}>
                <button type="button" className={w.icon} aria-label="Move one spot earlier" onClick={() => move(-1)} disabled={at === 0}>
                  <Ico d="M15 6l-6 6 6 6" />
                </button>
                <button type="button" className={w.icon} aria-label="Move one spot later" onClick={() => move(1)} disabled={at === slots.length - 1}>
                  <Ico d="M9 6l6 6-6 6" />
                </button>
              </div>
            </div>
            <div className={sizes ? w.pair : undefined}>
              <div>
                <div className={w.label}>This spot</div>
                <div className={w.segs}>
                  <button type="button" className={w.seg} aria-pressed={pinned} onClick={() => setPin(true)}>
                    <Ico d={PIN} size={14} />
                    Pinned
                  </button>
                  <button type="button" className={w.seg} aria-pressed={!pinned} onClick={() => setPin(false)}>
                    <Ico d={AUTO_I} size={14} />
                    Auto
                  </button>
                </div>
              </div>
              {sizes && (
                <div>
                  <div className={w.label}>Size</div>
                  <div className={w.segs}>
                    <button type="button" className={w.seg} aria-pressed={big} onClick={() => setBig(true)}>
                      <Ico d={BIG_I} size={14} />
                      Big
                    </button>
                    <button type="button" className={w.seg} aria-pressed={!big} onClick={() => setBig(false)}>
                      <Ico d={SMALL_I} size={14} />
                      Small
                    </button>
                  </div>
                </div>
              )}
            </div>
            <div className={w.pair}>
              <label className={w.field}>
                From (optional)
                <input type="date" value={spotAt(at).from ?? ""} onChange={(e) => setDate("from", e.target.value)} />
              </label>
              <label className={w.field}>
                Until (optional)
                <input type="date" value={spotAt(at).to ?? ""} onChange={(e) => setDate("to", e.target.value)} />
              </label>
            </div>
            <div className={w.pick}>
              <label htmlFor="spot-q" className={w.kicker}>
                Put a game here
              </label>
              <input id="spot-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${pool.length} games`} />
              <div className={w.list}>
                {list.map((g) => {
                  const where = used.get(g.id);
                  const note = g.id === cur.id ? "In this spot" : where !== undefined ? `Spot ${where + 1} · swaps` : `Not in the first ${n}`;
                  const src = coverOf(g.id);
                  return (
                    <button key={g.id} type="button" className={`${w.row} ${g.id === cur.id ? w.here : ""}`} onClick={() => put(g.id)}>
                      {src ? <img src={src} alt="" loading="lazy" /> : <span className={w.noImg} />}
                      <span>
                        <b>{g.name.en}</b>
                        <small>
                          {kindOf(g.id)} · {note}
                        </small>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        )}
      </div>
    </>
  );
}

const wallSlots = (r: WallRule): Slot[] => buildWall(AUTO, r, "", undefined, WALL_SPOTS);

export function WallPanel() {
  const [set, setSet] = useState<WallSetting | null>(null);
  const [lang, setLang] = useState<string>("*");
  const [msg, setMsg] = useState("");
  const [dirty, setDirty] = useState(false);
  useEffect(() => {
    api<{ wall: WallSetting }>("admin/wall")
      .then((r) => setSet(r.wall))
      .catch(() => setMsg("Couldn't load the wall."));
  }, []);
  if (!set) return <p className={w.muted}>{msg || "Loading…"}</p>;

  // the rule being edited: this language's own, else (until it's changed) every language's
  const own = set.rules[lang];
  const rule: WallRule = own ?? set.rules["*"] ?? { mode: "mix", spots: {} };
  const edit = (next: WallRule) => {
    setSet({ ...set, rules: { ...set.rules, [lang]: next } });
    setDirty(true);
    setMsg("");
  };
  const save = async () => {
    try {
      const r = await api<{ wall: WallSetting }>("admin/wall", { method: "PUT", body: set });
      setSet(r.wall);
      setDirty(false);
      setMsg("Saved. The home page shows it within a minute.");
    } catch (x) {
      setMsg(x instanceof ApiError ? (ERRORS[x.code] ?? "Couldn't save.") : "Couldn't save.");
    }
  };
  const forget = () => {
    const rules = { ...set.rules };
    delete rules[lang];
    setSet({ ...set, rules });
    setDirty(true);
  };
  return (
    <div className={w.root}>
      <HeadBar lang={lang} setLang={setLang} own={(l) => !!set.rules[l]} save={save} dirty={dirty} />
      {msg && (
        <p className={w.status} role="status">
          {msg}
        </p>
      )}
      <Spots
        key={lang}
        rule={rule}
        edit={edit}
        slotsOf={wallSlots}
        n={WALL_SPOTS}
        sizes
        pool={SORTED}
        grid={w.wall}
        scope="wall"
        legend={'Above "Show more": these 21 spots on a computer, the first 12 on a phone.'}
        inherited={!own && lang !== "*" && set.rules["*"] ? `${LANG_NAME[lang]} uses Every language's wall. A change here gives it a wall of its own.` : null}
        forget={own && lang !== "*" ? forget : null}
      />
    </div>
  );
}

/* ---------------- Home rows ---------------- */

/** The rows in the order the home page tends to show them (it sorts kinds by plays per game). */
const ROW_KINDS: Category[] = ["io", "arcade", "idle", "puzzle", "cards", "word", "board", "couples"];
const NEWEST = newGameIds();
const FRESH = new Set(NEWEST.slice(0, 10));
/** Each row's automatic order, as the home page builds it: a kind's most played first, then up to two new ones, then the rest. */
/** the hub pages' walls, pinned in the same panel */
// season pages keep their walls in a fixed order (their variation pages can't be pinned here)
const HUB_ROWS = (Object.keys(HUBS) as HubId[]).filter((h) => !HUBS[h].fixed).map((h) => `hub:${h}`);
const HUB_NAMES: Record<HubId, string> = { quiz: "Quiz games", football: "Football games", cards: "Card games", puzzle: "Puzzle games", multi: "Multiplayer games", solitaire: "Solitaire games", sports: "Sports games", board: "Board games", word: "Word games", arcade: "Arcade games", io: "io games", idle: "Idle games", couples: "Couples games", two: "2 player games", friends: "Games to play with friends", parkour: "Parkour games", daily: "Daily puzzles", christmas: "Christmas games", newyear: "New Year's Eve games", valentine: "Valentine's Day games" };
const hubOf = (key: string) => (key.startsWith("hub:") ? (key.slice(4) as HubId) : null);
const autoRow = (key: string): string[] => {
  const hub = hubOf(key);
  if (hub) return byPopularity(HUBS[hub].games.flatMap((id) => (BY_ID.has(id) ? [BY_ID.get(id)!] : []))).map((g) => g.id);
  if (key === "new") return NEWEST.filter((id) => BY_ID.has(id));
  const r = byPopularity(MAIN.filter((g) => g.category === key));
  const fresh = r.slice(1).filter((g) => FRESH.has(g.id)).slice(0, 2);
  return [...r.slice(0, 1), ...fresh, ...r.filter((g, i) => i > 0 && !fresh.includes(g))].map((g) => g.id);
};
const rowPool = (key: string) => {
  const hub = hubOf(key);
  if (hub) return SORTED.filter((g) => HUBS[hub].games.includes(g.id));
  return key === "new" ? SORTED : SORTED.filter((g) => g.category === key);
};
const rowName = (key: string) => {
  const hub = hubOf(key);
  if (hub) return `${HUB_NAMES[hub]} page`;
  return key === "new" ? "New on GameLake" : categoryNames[key as Category].en;
};

const F_ERRORS: Record<string, string> = {
  bad_game: "The category page's game must belong to its category.",
  bad_dates: "Check the category page's dates: the end can't be before the start.",
  bad_tag: "Pick a label for the category page's game.",
};

export function RowsPanel() {
  const [set, setSet] = useState<RowsSetting | null>(null);
  const [feat, setFeat] = useState<FeaturedSetting | null>(null);
  const [lang, setLang] = useState<string>("*");
  const [row, setRow] = useState("new");
  const [msg, setMsg] = useState("");
  const [dirty, setDirty] = useState<{ rows?: boolean; feat?: boolean }>({});
  useEffect(() => {
    Promise.all([api<{ rows: RowsSetting }>("admin/rows"), api<{ featured: FeaturedSetting }>("admin/featured")])
      .then(([r, f]) => {
        setSet(r.rows);
        setFeat(f.featured);
      })
      .catch(() => setMsg("Couldn't load the rows."));
  }, []);
  const slotsOf = useMemo(() => {
    const ids = autoRow(row);
    const pool = new Set(rowPool(row).map((g) => g.id));
    return (r: WallRule): Slot[] => buildRow(ids, r, "", pool).map((id) => ({ id }));
  }, [row]);
  if (!set || !feat) return <p className={w.muted}>{msg || "Loading…"}</p>;

  const own = set.rules[lang]?.[row];
  const rule: WallRule = own ?? set.rules["*"]?.[row] ?? { mode: "mix", spots: {} };
  const edit = (next: WallRule) => {
    setSet({ ...set, rules: { ...set.rules, [lang]: { ...set.rules[lang], [row]: next } } });
    setDirty({ ...dirty, rows: true });
    setMsg("");
  };
  const forget = () => {
    const mine = { ...set.rules[lang] };
    delete mine[row];
    const rules = { ...set.rules, [lang]: mine };
    if (!Object.keys(mine).length) delete rules[lang];
    setSet({ ...set, rules });
    setDirty({ ...dirty, rows: true });
  };
  const save = async () => {
    try {
      if (dirty.rows) setSet((await api<{ rows: RowsSetting }>("admin/rows", { method: "PUT", body: set })).rows);
      if (dirty.feat) setFeat((await api<{ featured: FeaturedSetting }>("admin/featured", { method: "PUT", body: feat })).featured);
      setDirty({});
      setMsg("Saved. The pages show it within a minute.");
    } catch (x) {
      setMsg(x instanceof ApiError ? (F_ERRORS[x.code] ?? ERRORS[x.code] ?? "Couldn't save.") : "Couldn't save.");
    }
  };
  const pinsIn = (key: string) => {
    const r = set.rules[lang]?.[key] ?? set.rules["*"]?.[key];
    return r && r.mode === "mix" ? Object.values(r.spots).filter((s) => s.g).length : 0;
  };
  // the category page's big game (src/lib/featured.ts): every language, kinds with a page only
  const hasPage = (CATEGORIES as string[]).includes(row);
  const pick = feat.cats[row];
  const editPick = (x: { game?: string; tag?: FeatureTag; from?: string; to?: string }) => {
    const next = { ...(pick ?? { game: "", tag: "new" as FeatureTag }), ...x };
    const cats = { ...feat.cats };
    if (!next.game) delete cats[row];
    else cats[row] = { game: next.game, tag: next.tag, ...(next.from ? { from: next.from } : {}), ...(next.to ? { to: next.to } : {}) };
    setFeat({ ...feat, cats });
    setDirty({ ...dirty, feat: true });
    setMsg("");
  };

  return (
    <div className={w.root}>
      <HeadBar lang={lang} setLang={setLang} own={(l) => !!set.rules[l]} save={save} dirty={!!dirty.rows || !!dirty.feat} />
      <div className={w.rowTabs} role="tablist" aria-label="Rows">
        {["new", ...ROW_KINDS, ...HUB_ROWS].map((k) => (
          <button key={k} type="button" role="tab" className={w.seg} aria-selected={row === k} aria-pressed={row === k} onClick={() => setRow(k)}>
            {rowName(k)}
            {pinsIn(k) > 0 && <span className={w.pinCount}>{pinsIn(k)}</span>}
          </button>
        ))}
      </div>
      {msg && (
        <p className={w.status} role="status">
          {msg}
        </p>
      )}
      <Spots
        key={`${lang}|${row}`}
        rule={rule}
        edit={edit}
        slotsOf={slotsOf}
        n={ROW_SPOTS}
        sizes={false}
        pool={rowPool(row)}
        grid={`${w.wall} ${w.rowGrid}`}
        scope="row"
        legend={
          row === "new"
            ? "Automatic: the newest games. Any game can be pinned here."
            : hubOf(row)
              ? "The first covers of this page's wall. Automatic: most played this week. Only this page's games can be pinned."
              : 'Above "Show more": up to 10 covers on a wide computer, 6 on a phone.'
        }
        inherited={!own && lang !== "*" && set.rules["*"]?.[row] ? `${LANG_NAME[lang]} uses Every language's picks for this row. A change here gives it its own.` : null}
        forget={own && lang !== "*" ? forget : null}
      />
      {hasPage && (
        <section className={w.catPage} aria-label="Category page">
          <div className={w.kicker}>Top of the {rowName(row)} page (every language)</div>
          <div className={w.catRow}>
            <label className={w.field}>
              Game
              <select value={pick?.game ?? ""} onChange={(e) => editPick({ game: e.target.value })}>
                <option value="">Automatic (most played)</option>
                {rowPool(row)
                  .filter((g) => !g.playtest)
                  .map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.name.en}
                    </option>
                  ))}
              </select>
            </label>
            {pick && (
              <>
                <label className={w.field}>
                  Label
                  <select value={pick.tag} onChange={(e) => editPick({ tag: e.target.value as FeatureTag })}>
                    {FEATURE_TAGS.map((t) => (
                      <option key={t} value={t}>
                        {FEATURE_WORDS.en[t]}
                      </option>
                    ))}
                  </select>
                </label>
                <label className={w.field}>
                  From (optional)
                  <input type="date" value={pick.from ?? ""} onChange={(e) => editPick({ from: e.target.value })} />
                </label>
                <label className={w.field}>
                  Until (optional)
                  <input type="date" value={pick.to ?? ""} onChange={(e) => editPick({ to: e.target.value })} />
                </label>
              </>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
