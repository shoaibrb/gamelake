"use client";

/*
 * The home page's game browser: filters (how many players, online / same device, category, genre) in a sidebar on
 * wide screens and a bottom sheet on phones, with shelves when nothing is picked and a grid of matches when
 * something is. The filters live in the address (?players=4&online=1&cat=cards&genre=tricks) so a filtered view can
 * be shared or bookmarked. Cards are rendered on the server and passed in, so every game link is in the page.
 */
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Category } from "@/lib/games";
import type { Locale } from "@/lib/i18n";
import { homeStrings } from "@/lib/homeStrings";
import { useSwipeDown } from "@/lib/useSwipeDown";
import h from "./home.module.css";

export type BrowseItem = {
  id: string;
  cat: Category;
  genre: string | null;
  min: number;
  max: number;
  online: boolean;
  local: boolean;
  /** occasions it belongs to (src/lib/occasions.ts) */
  occ: string[];
  /** a variation page: shown only while one of its occasions is picked */
  only?: boolean;
  /** a seasonal game (Christmas Quiz): filtered views list it only under its occasion, never under Word games */
  season?: boolean;
  card: ReactNode;
};
export type BrowseOccasion = { id: string; label: string; window: [string, string]; hub?: string; order: string[] };
/** the occasion's yearly stretch (MM-DD, may run over New Year) holds today */
function inSeason([a, b]: [string, string], d = new Date()): boolean {
  const k = `${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  return a <= b ? k >= a && k <= b : k >= a || k <= b;
}
type Cat = { id: Category; name: string; color: string; icon: ReactNode };
type F = { occ: string | null; players: number | null; online: boolean; local: boolean; cat: Category | null; genre: string | null };
const EMPTY: F = { occ: null, players: null, online: false, local: false, cat: null, genre: null };

const SHELVES: { key: "friends" | "cards" | "two" | "solo" | "couples"; ids: string[]; to: Partial<F> }[] = [
  { key: "friends", ids: ["drift", "minigolf", "hopsketch", "hangman", "chinesecheckers", "ludo", "crazyeights", "memory"], to: { players: 3, online: true } },
  { key: "cards", ids: ["solitaire", "crazyeights", "hearts", "spades", "freecell", "spider", "belote", "scopa"], to: { cat: "cards" } },
  { key: "two", ids: ["chess", "checkers", "connect4", "battleship", "backgammon", "airhockey", "pingpong", "reversi", "gomoku"], to: { players: 2 } },
  { key: "solo", ids: ["snake", "bubbleshooter", "2048", "sudoku", "minesweeper", "wordsearch", "blockpuzzle", "watersort"], to: { players: 1 } },
  { key: "couples", ids: ["thisorthat", "wouldyourather", "truthordare", "deepquestions", "neverhaveiever", "mostlikely", "drawtogether", "knowme"], to: { cat: "couples" } },
];

function readUrl(cats: Cat[], genres: Record<string, string>, occs: BrowseOccasion[]): F {
  const q = new URLSearchParams(window.location.search);
  const occ = q.get("occasion");
  const n = Number(q.get("players"));
  const cat = q.get("cat") as Category | null;
  const genre = q.get("genre");
  return {
    occ: occ && occs.some((o) => o.id === occ) ? occ : null,
    players: n >= 1 && n <= 8 ? Math.round(n) : null,
    online: q.get("online") === "1",
    local: q.get("local") === "1",
    cat: cat && cats.some((c) => c.id === cat) ? cat : null,
    genre: genre && genres[genre] ? genre : null,
  };
}
function writeUrl(f: F) {
  const q = new URLSearchParams(window.location.search);
  for (const k of ["occasion", "players", "online", "local", "cat", "genre"]) q.delete(k);
  if (f.occ) q.set("occasion", f.occ);
  if (f.players) q.set("players", String(f.players));
  if (f.online) q.set("online", "1");
  if (f.local) q.set("local", "1");
  if (f.cat) q.set("cat", f.cat);
  if (f.genre) q.set("genre", f.genre);
  const s = q.toString();
  window.history.replaceState(window.history.state, "", `${window.location.pathname}${s ? `?${s}` : ""}${window.location.hash}`);
}

function Check({ on }: { on: boolean }) {
  return (
    <span className={`${h.box} ${on ? h.boxOn : ""}`} aria-hidden="true">
      {on && (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12.5 L10 17 L19 7" />
        </svg>
      )}
    </span>
  );
}
const X = (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6 L18 18 M18 6 L6 18" />
  </svg>
);
const Chevron = (
  <svg className={h.chev} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 9 L12 15 L18 9" />
  </svg>
);

export function HomeBrowser({
  locale,
  items,
  cats,
  genres,
  genreCat,
  occasions,
  top,
  spotlight,
  allTitle,
}: {
  locale: Locale;
  items: BrowseItem[];
  cats: Cat[];
  genres: Record<string, string>;
  genreCat: Record<string, Category>;
  occasions: BrowseOccasion[];
  top: ReactNode;
  /** The home spotlight: shown only while no filter is picked. */
  spotlight?: ReactNode;
  allTitle: string;
}) {
  const t = homeStrings[locale];
  const [f, setF] = useState<F>(EMPTY);
  const [sheet, setSheet] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setF(readUrl(cats, genres, occasions));
    const pop = () => setF(readUrl(cats, genres, occasions));
    window.addEventListener("popstate", pop);
    return () => window.removeEventListener("popstate", pop);
  }, [cats, genres, occasions]);
  // occasions on today come first, marked with a dot (the visitor's date, after load)
  const [now, setNow] = useState<Set<string>>(new Set());
  useEffect(() => setNow(new Set(occasions.filter((o) => inSeason(o.window)).map((o) => o.id))), [occasions]);
  const occList = [...occasions].sort((a, b) => Number(now.has(b.id)) - Number(now.has(a.id)));
  const occ = occasions.find((o) => o.id === f.occ);

  const update = useCallback((next: F, scroll = false) => {
    setF(next);
    writeUrl(next);
    if (scroll) requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }, []);

  const closeSheet = useCallback(() => setSheet(false), []);
  useSwipeDown(sheetRef, closeSheet, sheet);
  useEffect(() => {
    if (!sheet) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setSheet(false);
    document.documentElement.classList.add(h.noScroll);
    window.addEventListener("keydown", key);
    sheetRef.current?.focus();
    return () => {
      document.documentElement.classList.remove(h.noScroll);
      window.removeEventListener("keydown", key);
    };
  }, [sheet]);

  // a game passes the filters; `skip` leaves one filter out (to count what picking it would give)
  const pass = useCallback(
    (g: BrowseItem, skip?: keyof F) =>
      (skip === "occ" || (f.occ ? g.occ.includes(f.occ) : !g.only && !g.season)) &&
      (skip === "players" || !f.players || (g.min <= f.players && f.players <= g.max)) &&
      (skip === "online" || !f.online || g.online) &&
      (skip === "local" || !f.local || g.local) &&
      (skip === "cat" || !f.cat || g.cat === f.cat) &&
      (skip === "genre" || !f.genre || g.genre === f.genre),
    [f],
  );
  const list = useMemo(() => {
    const out = items.filter((g) => pass(g));
    // an occasion's own picks first, in its order (Christmas Quiz before Chess)
    const order = occasions.find((o) => o.id === f.occ)?.order;
    if (order) out.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
    return out;
  }, [items, pass, occasions, f.occ]);
  const filtered = !!(f.occ || f.players || f.online || f.local || f.cat || f.genre);
  const byId = useMemo(() => new Map(items.map((g) => [g.id, g])), [items]);
  const games = useMemo(() => items.filter((g) => !g.only), [items]);
  // genres with nothing to show here are left out (the quiz genre holds only the seasonal Christmas Quiz)
  const genreList = Object.keys(genres).filter(
    (g) => (!f.cat || genreCat[g] === f.cat) && (g === f.genre || items.some((x) => x.genre === g && pass(x, "genre"))),
  );
  const count = (fn: (g: BrowseItem) => boolean, skip: keyof F) => items.filter((g) => pass(g, skip) && fn(g)).length;

  const toggle = <K extends keyof F>(k: K, v: F[K]) => update({ ...f, [k]: f[k] === v ? EMPTY[k] : v }, false);

  const chips: { label: string; drop: () => void }[] = [];
  if (occ) chips.push({ label: occ.label, drop: () => update({ ...f, occ: null }) });
  if (f.players) chips.push({ label: f.players === 1 ? t.solo : t.nPlayers(f.players), drop: () => update({ ...f, players: null }) });
  if (f.online) chips.push({ label: t.online, drop: () => update({ ...f, online: false }) });
  if (f.local) chips.push({ label: t.local, drop: () => update({ ...f, local: false }) });
  if (f.cat) chips.push({ label: cats.find((c) => c.id === f.cat)?.name ?? f.cat, drop: () => update({ ...f, cat: null, genre: null }) });
  if (f.genre) chips.push({ label: genres[f.genre], drop: () => update({ ...f, genre: null }) });

  const title = f.players === 1 ? t.titleSolo : f.players ? t.titlePlayers(f.players) : occ ? occ.label : t.titleAll;

  /* the filter controls, shared by the sidebar and the phone sheet */
  const controls = (p: string) => (
    <>
      <section className={h.block} aria-labelledby={`${p}-players`}>
        <h2 id={`${p}-players`} className={h.blockTitle}>
          {t.players}
        </h2>
        <div className={h.counts}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <button key={n} type="button" className={`${h.count} ${f.players === n ? h.on : ""}`} aria-pressed={f.players === n} onClick={() => toggle("players", n)}>
              {n === 1 ? t.solo : n}
            </button>
          ))}
        </div>
        <p className={h.note}>{f.players && f.players > 1 ? t.seatsNote : t.pickNote}</p>
      </section>

      <section className={h.block} aria-labelledby={`${p}-friends`}>
        <h2 id={`${p}-friends`} className={h.blockTitle}>
          {t.friends}
        </h2>
        {(
          [
            ["online", t.online, (g: BrowseItem) => g.online],
            ["local", t.local, (g: BrowseItem) => g.local],
          ] as const
        ).map(([k, label, fn]) => (
          <button key={k} type="button" role="switch" aria-checked={f[k]} className={`${h.row} ${f[k] ? h.rowOn : ""}`} onClick={() => update({ ...f, [k]: !f[k] })}>
            <Check on={f[k]} />
            <span className={h.rowLabel}>{label}</span>
            <span className={h.rowN}>{count(fn, k)}</span>
          </button>
        ))}
      </section>

      <section className={h.block} aria-labelledby={`${p}-cat`}>
        <h2 id={`${p}-cat`} className={h.blockTitle}>
          {t.category}
        </h2>
        {cats.map((c) => (
          <button key={c.id} type="button" aria-pressed={f.cat === c.id} className={`${h.row} ${f.cat === c.id ? h.rowOn : ""}`} onClick={() => update({ ...f, cat: f.cat === c.id ? null : c.id, genre: null })}>
            <span className={h.catIcon} style={{ background: c.color }}>
              {c.icon}
            </span>
            <span className={h.rowLabel}>{c.name}</span>
            <span className={h.rowN}>{count((g) => g.cat === c.id, "cat")}</span>
          </button>
        ))}
      </section>

      <section className={h.block}>
        <label htmlFor={`${p}-genre`} className={h.blockTitle}>
          {t.genre}
        </label>
        <div className={h.selectWrap}>
          <select id={`${p}-genre`} className={h.select} value={f.genre ?? ""} onChange={(e) => update({ ...f, genre: e.target.value || null })}>
            <option value="">{t.allGenres}</option>
            {genreList.map((g) => (
              <option key={g} value={g}>
                {genres[g]} ({count((x) => x.genre === g, "genre")})
              </option>
            ))}
          </select>
          {Chevron}
        </div>
      </section>
      {occasions.length > 0 && (
        <section className={h.block}>
          <label htmlFor={`${p}-occ`} className={h.blockTitle}>
            {t.occasion}
          </label>
          <div className={h.selectWrap}>
            <select id={`${p}-occ`} className={`${h.select} ${f.occ ? h.selectOn : ""}`} value={f.occ ?? ""} onChange={(e) => update({ ...f, occ: e.target.value || null })}>
              <option value="">{t.anyOccasion}</option>
              {occList.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                  {now.has(o.id) ? ` · ${t.now}` : ""} ({count((x) => x.occ.includes(o.id), "occ")})
                </option>
              ))}
            </select>
            {Chevron}
          </div>
        </section>
      )}
    </>
  );

  return (
    <div className={h.layout}>
      <aside className={h.side} aria-label={t.filters}>
        {controls("gl-side")}
      </aside>

      <div className={h.mainCol}>
        {/* the friend-code box is for online tables: with only "Same device" picked it goes, so the games sit at the top */}
        {!(f.local && !f.online) && top}
        {!filtered && spotlight}

        {/* phones: the filter button, what's on, and the categories in one row that swipes sideways */}
        <div className={h.quick}>
          <button type="button" className={h.filterBtn} onClick={() => setSheet(true)} aria-haspopup="dialog">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7 H14 M18 7 H20 M4 17 H8 M12 17 H20" />
              <circle cx="16" cy="7" r="2" />
              <circle cx="10" cy="17" r="2" />
            </svg>
            {t.filters}
            {chips.length > 0 && <span className={h.badge}>{chips.length}</span>}
          </button>
          {chips.map((c) => (
            <button key={c.label} type="button" className={h.chipOn} onClick={c.drop} aria-label={t.remove(c.label)}>
              {c.label}
              {X}
            </button>
          ))}
          {!f.cat &&
            cats.map((c) => (
              <button key={c.id} type="button" className={h.quickCat} onClick={() => update({ ...f, cat: c.id, genre: null }, true)}>
                <span className={h.quickIcon} style={{ background: c.color }}>
                  {c.icon}
                </span>
                {c.name}
              </button>
            ))}
        </div>

        <div ref={resultsRef} className={h.anchor} />
        {filtered ? (
          <section className={h.results} aria-live="polite">
            <div className={h.resultsHead}>
              <h2 className={h.title}>{title}</h2>
              <p className={h.sub}>
                {t.count(list.length)}
                {occ?.hub && (
                  <>
                    {" · "}
                    <a href={occ.hub} className={h.hubLink}>
                      {t.occasionPage}
                    </a>
                  </>
                )}
              </p>
            </div>
            <div className={h.chips}>
              {chips.map((c) => (
                <button key={c.label} type="button" className={h.chipOn} onClick={c.drop} aria-label={t.remove(c.label)}>
                  {c.label}
                  {X}
                </button>
              ))}
              <button type="button" className={h.clearAll} onClick={() => update(EMPTY)}>
                {t.clearAll}
              </button>
            </div>
            {list.length ? (
              <div className={h.grid}>
                {list.map((g) => (
                  <div key={g.id} className={h.cell}>
                    {g.card}
                  </div>
                ))}
              </div>
            ) : (
              <p className={h.none}>{t.none}</p>
            )}
          </section>
        ) : (
          <>
            {SHELVES.map((sh) => {
              const [name, sub] = t.shelves[sh.key];
              const games = sh.ids.map((id) => byId.get(id)).filter((g): g is BrowseItem => !!g);
              return (
                <section key={sh.key} className={h.shelf} aria-labelledby={`gl-shelf-${sh.key}`}>
                  <div className={h.shelfHead}>
                    <div>
                      <h2 id={`gl-shelf-${sh.key}`} className={h.title}>
                        {name}
                      </h2>
                      <p className={h.sub}>{sub}</p>
                    </div>
                    <button type="button" className={h.seeAll} onClick={() => update({ ...EMPTY, ...sh.to }, true)}>
                      {t.seeAll}
                    </button>
                  </div>
                  <div className={h.shelfRow}>
                    {games.map((g) => (
                      <div key={g.id} className={h.cell}>
                        {g.card}
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
            <section className={h.shelf} aria-labelledby="gl-all" id="new">
              <div className={h.shelfHead}>
                <h2 id="gl-all" className={h.title}>
                  {allTitle}
                </h2>
              </div>
              <div className={h.grid}>
                {games.map((g) => (
                  <div key={g.id} className={h.cell}>
                    {g.card}
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
      </div>

      {sheet && (
        <div className={h.scrim} onClick={() => setSheet(false)}>
          <div ref={sheetRef} className={h.sheet} role="dialog" aria-modal="true" aria-label={t.filters} tabIndex={-1} onClick={(e) => e.stopPropagation()}>
            <div className={h.handle} aria-hidden="true">
              <span />
            </div>
            <div className={h.sheetHead}>
              <h2 className={h.sheetTitle}>{t.filters}</h2>
              <button type="button" className={h.close} onClick={() => setSheet(false)} aria-label={t.close} title={t.swipe}>
                {X}
              </button>
            </div>
            <div className={h.sheetBody}>{controls("gl-sheet")}</div>
            <div className={h.sheetFoot}>
              <button type="button" className={h.clear} onClick={() => update(EMPTY)}>
                {t.clear}
              </button>
              <button
                type="button"
                className={h.show}
                onClick={() => {
                  setSheet(false);
                  requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
                }}
              >
                {t.show(filtered ? list.length : games.length)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
