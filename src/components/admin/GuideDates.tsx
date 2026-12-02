"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { ApiError, api } from "@/lib/account";
import { localeNames, locales, type Locale } from "@/lib/i18n";
import { FIRST_DAY, LAUNCH_DAY, addDays, daysBetween, datesOn, isDay, type DatePair, type GuideDates } from "@/lib/guideDates";
import x from "./authors.module.css";
import d from "./guideDates.module.css";

/**
 * Admin › Publish dates (perm "seo"), built to Shoaib's approved mockup (canvas "GameLake admin – Publish dates", 1 Dec 2026).
 * One language at a time, like Admin › Authors › Guides: each page's published and updated dates, editable in the row; picked
 * guides change together in the side panel (set one date, move by days, or spread over a range; this language or all of
 * them). Saved in D1 (server/guideDates.ts); the site rebuilds by itself. Dates are never in the future, and an updated
 * date is never before the published one (src/lib/guideDates.ts `datesOn`).
 */
type GuideRow = {
  s: string;
  g: string;
  t: Partial<Record<Locale, string>>;
  b?: Partial<Record<Locale, [string, string]>>;
};
type Show = "all" | "same" | "changed";
type Field = "u" | "p" | "both";
type Mode = "set" | "shift" | "spread";
type Pair = { published: string; updated: string };

const PER_PAGE = 25;
const FIELD_LABEL: Record<Field, string> = {
  u: "Updated",
  p: "Published",
  both: "Both",
};
const MODES: { k: Mode; label: string; hint: string }[] = [
  {
    k: "set",
    label: "Set one date",
    hint: "Every picked guide gets the same date",
  },
  {
    k: "shift",
    label: "Move by days",
    hint: "Keep their order, move them later or earlier",
  },
  {
    k: "spread",
    label: "Spread over a range",
    hint: "Spaced evenly between two dates, in today's order",
  },
];
const LANG_EN: Record<Locale, string> = {
  en: "English",
  es: "Spanish",
  pt: "Portuguese",
  tr: "Turkish",
  fr: "French",
  de: "German",
  pl: "Polish",
  it: "Italian",
  nl: "Dutch",
  sv: "Swedish",
  ja: "Japanese",
  ko: "Korean",
};
const ERR: Record<string, string> = {
  nothing_to_undo: "There's no earlier save to go back to.",
};
const errText = (e: unknown) => (e instanceof ApiError && ERR[e.code]) || "Couldn't save. Check your connection.";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const show = (day: string) => `${+day.slice(8)} ${MONTHS[+day.slice(5, 7) - 1]} ${day.slice(0, 4)}`;
/** Today where the admin is (the server accepts up to tomorrow in UTC, so a day that is already today here always passes). */
const localToday = () => {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
};
const copyDates = (g: GuideDates): GuideDates => ({
  v: 1,
  pages: JSON.parse(JSON.stringify(g.pages)),
});

function pageList(n: number, cur: number): (number | "…")[] {
  const keep = new Set([0, n - 1, cur - 1, cur, cur + 1, ...(cur < 3 ? [1, 2] : []), ...(cur > n - 4 ? [n - 2, n - 3] : [])].filter((p) => p >= 0 && p < n));
  const out: (number | "…")[] = [];
  [...keep]
    .sort((a, b) => a - b)
    .forEach((p, i, all) => {
      if (i && p - all[i - 1]! > 1) out.push("…");
      out.push(p);
    });
  return out;
}

export function GuideDatesPanel() {
  const [rows, setRows] = useState<GuideRow[] | null>(null);
  const [data, setData] = useState<GuideDates | null>(null);
  const [saved, setSaved] = useState("");
  const [canUndo, setCanUndo] = useState(false);
  const [lang, setLang] = useState<Locale>("en");
  const [q, setQ] = useState("");
  const [game, setGame] = useState("");
  const [filter, setFilter] = useState<Show>("all");
  const [page, setPage] = useState(0);
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [panel, setPanel] = useState(false);
  const [field, setField] = useState<Field>("u");
  const [mode, setMode] = useState<Mode>("set");
  const today = localToday();
  const [day, setDay] = useState(today);
  const [shift, setShift] = useState("7");
  const [from, setFrom] = useState(LAUNCH_DAY);
  const [to, setTo] = useState(today);
  const [allLangs, setAllLangs] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [head, setHead] = useState<HTMLElement | null>(null);

  useEffect(() => setHead(document.getElementById("admin-head-actions")), []);
  useEffect(() => {
    api<{ data: GuideDates; canUndo: boolean }>("admin/guide-dates")
      .then((r) => {
        setData(r.data);
        setSaved(JSON.stringify(r.data));
        setCanUndo(r.canUndo);
      })
      .catch(() => setErr("Couldn't load the dates."));
    fetch("/admin/guides.json", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : []))
      .then((g: GuideRow[]) => setRows(Array.isArray(g) ? g.filter((r) => r.b) : []))
      .catch(() => setRows([]));
  }, []);
  useEffect(() => setPage(0), [lang, q, game, filter]);
  useEffect(() => {
    if (!panel) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setPanel(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [panel]);
  const changed = !!data && JSON.stringify(data) !== saved;
  useEffect(() => {
    if (!changed) return;
    const stop = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", stop);
    return () => window.removeEventListener("beforeunload", stop);
  }, [changed]);

  const byId = useMemo(() => new Map((rows ?? []).map((r) => [r.s, r])), [rows]);
  const fileOf = (s: string, l: Locale): Pair | null => {
    const b = byId.get(s)?.b?.[l];
    return b ? { published: b[0], updated: b[1] } : null;
  };
  const eff = (g: GuideDates | null, s: string, l: Locale): Pair | null => {
    const f = fileOf(s, l);
    return f ? datesOn(f, g?.pages[s]?.[l as keyof GuideDates["pages"][string]]) : null;
  };
  const isOwn = (s: string, l: Locale) => !!data?.pages[s]?.[l as keyof GuideDates["pages"][string]];
  /** Writes a page's dates into `g`, keeping only what differs from its file. */
  const write = (g: GuideDates, s: string, l: Locale, next: Pair) => {
    const f = fileOf(s, l);
    if (!f) return;
    const pair: DatePair = {};
    if (next.published !== f.published) pair.p = next.published;
    if (next.updated !== datesOn(f, { p: next.published }).updated) pair.u = next.updated;
    const byLang = { ...(g.pages[s] ?? {}) } as Record<string, DatePair>;
    if (pair.p || pair.u) byLang[l] = pair;
    else delete byLang[l];
    if (Object.keys(byLang).length) g.pages[s] = byLang;
    else delete g.pages[s];
  };

  const inLang = useMemo(() => (rows ?? []).filter((r) => r.t[lang] && r.b?.[lang]), [rows, lang]);
  const games = useMemo(() => [...new Set(inLang.map((r) => r.g))].sort(), [inLang]);
  const matching = useMemo(() => {
    const t = q.trim().toLowerCase();
    return inLang.filter((r) => {
      if (game && r.g !== game) return false;
      if (t && !(r.t[lang] ?? "").toLowerCase().includes(t) && !r.s.includes(t)) return false;
      return true;
    });
  }, [inLang, q, game, lang]);
  const counts = useMemo(() => {
    let same = 0,
      own = 0;
    for (const r of matching) {
      const e = eff(data, r.s, lang);
      if (e && e.published === e.updated) same++;
      if (isOwn(r.s, lang)) own++;
    }
    return { all: matching.length, same, changed: own };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- eff and isOwn read data, which is listed
  }, [matching, data, lang]);
  const shown = useMemo(
    () =>
      matching.filter((r) => {
        if (filter === "changed") return isOwn(r.s, lang);
        if (filter === "same") {
          const e = eff(data, r.s, lang);
          return !!e && e.published === e.updated;
        }
        return true;
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- eff and isOwn read data, which is listed
    [matching, filter, data, lang],
  );
  const pages = Math.max(1, Math.ceil(shown.length / PER_PAGE));
  const cur = Math.min(page, pages - 1);
  const slice = shown.slice(cur * PER_PAGE, cur * PER_PAGE + PER_PAGE);
  const allPicked = slice.length > 0 && slice.every((r) => picked.has(r.s));
  const pick = (s: string, on: boolean) =>
    setPicked((p) => {
      const n = new Set(p);
      if (on) n.add(s);
      else n.delete(s);
      return n;
    });

  /** One page's date typed into the row. */
  const editRow = (s: string, which: "published" | "updated", v: string) => {
    if (!data || !isDay(v)) return;
    if (v > today) return setErr("Dates can't be later than today.");
    if (v < FIRST_DAY) return setErr(`Dates start from ${show(FIRST_DAY)}.`);
    setErr("");
    const e = eff(data, s, lang)!;
    const next = { ...e, [which]: v };
    if (which === "published" && next.updated < v) next.updated = v;
    const g = copyDates(data);
    write(g, s, lang, next);
    setData(g);
  };
  const backToFile = (ids: string[], every: boolean) => {
    if (!data) return;
    const g = copyDates(data);
    for (const s of ids) {
      if (every) delete g.pages[s];
      else if (g.pages[s]) {
        const byLang = { ...g.pages[s] } as Record<string, DatePair>;
        delete byLang[lang];
        if (Object.keys(byLang).length) g.pages[s] = byLang;
        else delete g.pages[s];
      }
    }
    setData(g);
  };

  /** The panel's plan: each picked guide's new dates on each page it changes. */
  const plan = useMemo(() => {
    if (!data || !panel) return null;
    const n = Number(shift);
    const okInput =
      mode === "set" ? isDay(day) : mode === "shift" ? Number.isInteger(n) && n !== 0 && Math.abs(n) <= 3650 : isDay(from) && isDay(to) && from <= to;
    const key = field === "p" ? "published" : "updated";
    const list = [...picked]
      .map((s) => byId.get(s))
      .filter((r): r is GuideRow => !!r && !!r.b?.[lang])
      .sort((a, b) => eff(data, a.s, lang)![key].localeCompare(eff(data, b.s, lang)![key]) || (a.t[lang] ?? "").localeCompare(b.t[lang] ?? ""));
    const span = isDay(from) && isDay(to) ? daysBetween(from, to) : 0;
    const changes: {
      s: string;
      l: Locale;
      before: Pair;
      after: Pair;
      clamped: boolean;
    }[] = [];
    list.forEach((r, k) => {
      const spreadDay = list.length > 1 ? addDays(from, Math.round((span * k) / (list.length - 1))) : from;
      const langs = allLangs ? locales.filter((l) => r.t[l] && r.b?.[l]) : [lang];
      for (const l of langs) {
        const before = eff(data, r.s, l)!;
        const target = (old: string) => (mode === "set" ? day : mode === "shift" ? addDays(old, n) : spreadDay);
        const after = { ...before };
        if (field !== "u") after.published = target(before.published);
        if (field !== "p") after.updated = target(before.updated);
        const clamped = after.updated < after.published;
        if (clamped) after.updated = after.published;
        changes.push({ s: r.s, l, before, after, clamped });
      }
    });
    const days = okInput ? changes.flatMap((c) => [c.after.published, c.after.updated]) : [];
    const future = days.filter((v) => v > today).length;
    const tooEarly = days.filter((v) => v < FIRST_DAY).length;
    const beforeLaunch = okInput ? changes.filter((c) => c.after.published < LAUNCH_DAY && c.after.published !== c.before.published).length : 0;
    const lifted = okInput && field === "p" ? changes.filter((c) => c.clamped).length : 0;
    const raisedTo = okInput && field === "u" ? changes.filter((c) => c.clamped).length : 0;
    return {
      okInput,
      changes,
      guides: list.length,
      future,
      tooEarly,
      beforeLaunch,
      lifted,
      raisedTo,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- eff reads data, which is listed
  }, [data, panel, picked, field, mode, day, shift, from, to, allLangs, lang, byId, today]);

  const apply = () => {
    if (!data || !plan || !plan.okInput || plan.future || plan.tooEarly) return;
    const g = copyDates(data);
    for (const c of plan.changes) write(g, c.s, c.l, c.after);
    setData(g);
    setPanel(false);
    setMsg(`Changed ${plan.changes.length} ${plan.changes.length === 1 ? "page" : "pages"}. Nothing goes live until you save.`);
  };
  const save = () => {
    if (!data) return;
    setBusy(true);
    setMsg("");
    setErr("");
    api<{ data: GuideDates; canUndo: boolean }>("admin/guide-dates", {
      method: "PUT",
      body: { data },
    })
      .then((r) => {
        setData(r.data);
        setSaved(JSON.stringify(r.data));
        setCanUndo(r.canUndo);
        setMsg("Saved. The site rebuilds by itself; pages show the new dates in about 20 minutes.");
      })
      .catch((e) => setErr(errText(e)))
      .finally(() => setBusy(false));
  };
  const undo = () => {
    setBusy(true);
    setMsg("");
    setErr("");
    api<{ data: GuideDates; canUndo: boolean }>("admin/guide-dates/undo", {
      method: "POST",
    })
      .then((r) => {
        setData(r.data);
        setSaved(JSON.stringify(r.data));
        setMsg("The last save is undone. The site rebuilds by itself in about 20 minutes. Undo again to bring it back.");
      })
      .catch((e) => setErr(errText(e)))
      .finally(() => setBusy(false));
  };

  if (!rows || !data) return <p className={x.loading}>{err || "Loading…"}</p>;

  const headBar = (
    <div className={x.headBar}>
      {changed && <span className={x.unsaved}>● Unsaved changes</span>}
      {!changed && canUndo && (
        <button type="button" className={x.btn} disabled={busy} onClick={undo}>
          Undo last save
        </button>
      )}
      <button type="button" className={x.primary} disabled={!changed || busy} onClick={save}>
        {changed ? "Save changes" : "Saved"}
      </button>
    </div>
  );
  const nPicked = picked.size;

  return (
    <div className={x.page}>
      {head && createPortal(headBar, head)}
      {msg && <p className={x.msg}>{msg}</p>}
      {err && <p className={x.err}>{err}</p>}
      <p className={d.note}>
        Move <b>Updated</b> forward when you really change a guide: that is the date Google reads as fresh. Keep <b>Published</b> as the day the page first went
        up. Dates can&apos;t be later than today.
      </p>

      <div>
        <div className={x.label}>Language</div>
        <div role="tablist" aria-label="Language" className={x.langs}>
          {locales.map((l) => {
            const list = rows.filter((r) => r.t[l] && r.b?.[l]);
            if (!list.length) return null;
            const own = list.filter((r) => data.pages[r.s]?.[l as keyof GuideDates["pages"][string]]).length;
            return (
              <button key={l} type="button" role="tab" aria-selected={lang === l} onClick={() => (setLang(l), setPicked(new Set()))}>
                {localeNames[l]}
                <small>
                  {list.length} guides{own ? ` · ${own} changed` : ""}
                </small>
              </button>
            );
          })}
        </div>
      </div>

      <div className={x.filters}>
        <input className={x.in} data-grow="" aria-label="Search guides" placeholder="Search titles" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className={x.in} aria-label="Game" value={game} onChange={(e) => setGame(e.target.value)}>
          <option value="">All games</option>
          {games.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
        <div role="radiogroup" aria-label="Show" className={x.showSeg}>
          {(
            [
              ["all", "All"],
              ["same", "Never updated"],
              ["changed", "Changed here"],
            ] as const
          ).map(([k, label]) => (
            <button key={k} type="button" role="radio" aria-checked={filter === k} onClick={() => setFilter(k)}>
              {label} {counts[k]}
            </button>
          ))}
        </div>
      </div>

      <div className={d.tableWrap}>
        <div className={d.table}>
          <div className={d.row} data-head="">
            <input
              type="checkbox"
              className={x.cb}
              aria-label="Pick every guide on this page"
              checked={allPicked}
              onChange={(e) => slice.forEach((r) => pick(r.s, e.target.checked))}
            />
            <span>Guide · {LANG_EN[lang]} page</span>
            <span>Published</span>
            <span>Updated</span>
            <span>Shows on the page</span>
          </div>
          {slice.map((r) => {
            const e = eff(data, r.s, lang)!;
            const own = isOwn(r.s, lang);
            const title = r.t[lang] ?? r.s;
            return (
              <div key={r.s} className={d.row} data-picked={picked.has(r.s) ? "" : undefined}>
                <input
                  type="checkbox"
                  className={x.cb}
                  aria-label={`Pick ${title}`}
                  checked={picked.has(r.s)}
                  onChange={(ev) => pick(r.s, ev.target.checked)}
                />
                <span className={d.title}>
                  <b>{title}</b>
                  <small>
                    {r.g} · {r.s}
                    {own && (
                      <>
                        {" · "}
                        <button type="button" className={d.reset} onClick={() => backToFile([r.s], false)}>
                          back to the file&apos;s dates
                        </button>
                      </>
                    )}
                  </small>
                </span>
                <label className={d.cell}>
                  <small>Published</small>
                  <input
                    type="date"
                    className={d.date}
                    aria-label={`Published date of ${title}`}
                    value={e.published}
                    min={FIRST_DAY}
                    max={today}
                    data-own={data.pages[r.s]?.[lang as keyof GuideDates["pages"][string]]?.p ? "" : undefined}
                    onChange={(ev) => editRow(r.s, "published", ev.target.value)}
                  />
                </label>
                <label className={d.cell}>
                  <small>Updated</small>
                  <input
                    type="date"
                    className={d.date}
                    aria-label={`Updated date of ${title}`}
                    value={e.updated}
                    min={e.published}
                    max={today}
                    data-own={data.pages[r.s]?.[lang as keyof GuideDates["pages"][string]]?.u ? "" : undefined}
                    onChange={(ev) => editRow(r.s, "updated", ev.target.value)}
                  />
                </label>
                <span className={d.shows} data-upd={e.updated === e.published ? undefined : ""}>
                  {e.updated === e.published ? `Published ${show(e.published)}` : `Updated ${show(e.updated)}`}
                </span>
              </div>
            );
          })}
          {!slice.length && <p className={x.empty}>No guides match.</p>}
        </div>
      </div>
      <div className={d.pager}>
        <span>{shown.length ? `${cur * PER_PAGE + 1}–${Math.min(shown.length, (cur + 1) * PER_PAGE)} of ${shown.length}` : "0 of 0"}</span>
        {pages > 1 && (
          <div className={x.btns}>
            {cur > 0 && (
              <button type="button" className={x.pageBtn} data-wide="" onClick={() => setPage(cur - 1)}>
                Back
              </button>
            )}
            {pageList(pages, cur).map((p, i) =>
              p === "…" ? (
                <span key={`g${i}`} className={x.gap}>
                  …
                </span>
              ) : (
                <button key={p} type="button" className={x.pageBtn} aria-current={p === cur ? "page" : undefined} onClick={() => setPage(p)}>
                  {p + 1}
                </button>
              ),
            )}
            {cur < pages - 1 && (
              <button type="button" className={x.pageBtn} data-wide="" onClick={() => setPage(cur + 1)}>
                Next
              </button>
            )}
          </div>
        )}
      </div>

      {nPicked > 0 && (
        <div role="region" aria-label="Picked guides" className={x.bulk} data-docked={changed ? "" : undefined}>
          <b>{nPicked} picked</b>
          {nPicked < shown.length && (
            <button type="button" className={x.textBtn} onClick={() => setPicked(new Set(shown.map((r) => r.s)))}>
              Pick all {shown.length}
            </button>
          )}
          <button type="button" className={x.primary} data-small="" onClick={() => (setPanel(true), setMsg(""), setErr(""))}>
            Change dates
          </button>
          <span className={x.spacer} />
          <button type="button" className={x.textBtn} onClick={() => backToFile([...picked], false)}>
            Back to the files&apos; dates
          </button>
          <button type="button" className={x.textBtn} onClick={() => setPicked(new Set())}>
            Clear
          </button>
        </div>
      )}

      {changed && (
        <div role="region" aria-label="Unsaved changes" className={x.saveDock}>
          <span>
            <b>Unsaved changes.</b> Nothing changes on the site until you save.
          </span>
          <button type="button" className={x.primary} data-small="" disabled={busy} onClick={save}>
            Save changes
          </button>
        </div>
      )}

      {panel && plan && (
        <div className={d.scrim} onClick={(e) => e.target === e.currentTarget && setPanel(false)}>
          <aside role="dialog" aria-modal="true" aria-labelledby="gd-title" className={d.drawer}>
            <div className={d.drawerHead}>
              <div>
                <h2 id="gd-title">Change dates</h2>
                <p>
                  {plan.guides} {plan.guides === 1 ? "guide" : "guides"} · {allLangs ? "every language they have" : `${LANG_EN[lang]} pages`}
                </p>
              </div>
              <button type="button" className={x.iconBtn} aria-label="Close" onClick={() => setPanel(false)}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>

            <fieldset className={d.group}>
              <legend>Which date</legend>
              <div className={d.fields}>
                {(["u", "p", "both"] as const).map((f) => (
                  <button key={f} type="button" aria-pressed={field === f} onClick={() => setField(f)}>
                    {FIELD_LABEL[f]}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className={d.group}>
              <legend>HOW</legend>
              {MODES.map((m) => (
                <button key={m.k} type="button" className={d.mode} aria-pressed={mode === m.k} onClick={() => setMode(m.k)}>
                  <b>{m.label}</b>
                  <small>{m.hint}</small>
                </button>
              ))}
            </fieldset>

            <div className={d.inputs}>
              {mode === "set" && (
                <label className={x.lab}>
                  Date
                  <input type="date" className={x.in} value={day} min={FIRST_DAY} max={today} onChange={(e) => setDay(e.target.value)} />
                </label>
              )}
              {mode === "shift" && (
                <label className={x.lab}>
                  Days (minus = earlier)
                  <input type="number" className={x.in} value={shift} step={1} onChange={(e) => setShift(e.target.value)} />
                </label>
              )}
              {mode === "spread" && (
                <>
                  <label className={x.lab}>
                    From
                    <input type="date" className={x.in} value={from} min={FIRST_DAY} max={today} onChange={(e) => setFrom(e.target.value)} />
                  </label>
                  <label className={x.lab}>
                    To
                    <input type="date" className={x.in} value={to} min={FIRST_DAY} max={today} onChange={(e) => setTo(e.target.value)} />
                  </label>
                </>
              )}
            </div>

            <label className={d.check}>
              <input type="checkbox" className={x.cb} checked={allLangs} onChange={(e) => setAllLangs(e.target.checked)} />
              <span>
                Apply to every language of these guides
                <small>Off: only the {LANG_EN[lang]} pages change.</small>
              </span>
            </label>

            <div className={d.group}>
              <span className={d.legend}>Preview</span>
              <div className={d.preview}>
                {plan.changes.slice(0, 8).map((c) => {
                  const k = field === "p" ? "published" : "updated";
                  return (
                    <div key={`${c.s}-${c.l}`}>
                      <span>
                        {byId.get(c.s)?.t[c.l] ?? c.s}
                        {allLangs && <small> · {c.l.toUpperCase()}</small>}
                      </span>
                      <span>
                        {show(c.before[k])} → <b data-bad={plan.okInput && c.after[k] > today ? "" : undefined}>{plan.okInput ? show(c.after[k]) : "…"}</b>
                      </span>
                    </div>
                  );
                })}
                {plan.changes.length > 8 && <p>and {plan.changes.length - 8} more</p>}
              </div>
              {plan.okInput && plan.future > 0 && <p className={d.stop}>Some dates would be later than today. Pick an earlier date or fewer days.</p>}
              {plan.okInput && plan.tooEarly > 0 && <p className={d.stop}>Some dates would be before {show(FIRST_DAY)}.</p>}
              {plan.okInput && plan.beforeLaunch > 0 && (
                <p className={d.warn}>
                  {plan.beforeLaunch} published {plan.beforeLaunch === 1 ? "date is" : "dates are"} before GameLake went live ({show(LAUNCH_DAY)}). Google knows
                  when it first saw each page.
                </p>
              )}
              {plan.lifted > 0 && <p className={d.warn}>Updated dates earlier than the new published date move up to match it.</p>}
              {plan.raisedTo > 0 && (
                <p className={d.warn}>An updated date can&apos;t be before its published date: those pages show the published date instead.</p>
              )}
              {!plan.okInput && (
                <p className={d.stop}>
                  {mode === "spread" ? "Pick a From date on or before the To date." : mode === "shift" ? "Type a whole number of days." : "Pick a date."}
                </p>
              )}
            </div>

            <div className={d.drawerFoot}>
              <button
                type="button"
                className={x.primary}
                data-big=""
                disabled={!plan.okInput || plan.future > 0 || plan.tooEarly > 0 || !plan.changes.length}
                onClick={apply}
              >
                Apply to {plan.guides} {plan.guides === 1 ? "guide" : "guides"}
              </button>
              <button type="button" className={x.btn} data-big="" onClick={() => setPanel(false)}>
                Cancel
              </button>
            </div>
            <p className={d.small}>Nothing goes live until you press Save. The last save can be undone.</p>
          </aside>
        </div>
      )}
    </div>
  );
}
