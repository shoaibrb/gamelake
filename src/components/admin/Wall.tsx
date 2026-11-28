"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { ApiError, api } from "@/lib/account";
import { SEASONAL_GAMES } from "@/lib/categories";
import { coverUrl } from "@/lib/gameCovers";
import { categoryNames, games } from "@/lib/games";
import { BIG_AT, WALL_LOCALES, WALL_SPOTS, buildWall, type WallRule, type WallSetting, type WallSpot } from "@/lib/homeWall";
import { byPopularity } from "@/lib/popular";
import w from "./wall.module.css";

/**
 * Admin › Home spotlight › Game wall (approved mockup "GameLake admin: home wall", 29 Nov 2026): the first 21 spots of the home
 * page's wall of covers. A spot can hold a pinned game (it stays there) or stay on Auto (the most played game that isn't
 * pinned), be big (2 × 2) or small, and a pin can have dates. Rules per language; "Every language" covers the rest.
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

export function WallPanel() {
  const [set, setSet] = useState<WallSetting | null>(null);
  const [lang, setLang] = useState<string>("*");
  const [sel, setSel] = useState(0);
  const [q, setQ] = useState("");
  const [msg, setMsg] = useState("");
  const [dirty, setDirty] = useState(false);
  const [head, setHead] = useState<HTMLElement | null>(null);
  useEffect(() => setHead(document.getElementById("admin-head-actions")), []);
  useEffect(() => {
    api<{ wall: WallSetting }>("admin/wall")
      .then((r) => setSet(r.wall))
      .catch(() => setMsg("Couldn't load the wall."));
  }, []);

  // the rule being edited: this language's own, else (until it's changed) every language's
  const own = set?.rules[lang];
  const rule: WallRule = own ?? set?.rules["*"] ?? { mode: "mix", spots: {} };
  const inherited = !own && lang !== "*" && !!set?.rules["*"];
  // what the wall shows with every pin on (dates left out while editing)
  const slots = useMemo(() => {
    const spots = Object.fromEntries(Object.entries(rule.spots).map(([k, s]) => [k, { g: s.g, big: s.big }]));
    return buildWall(AUTO, { mode: "mix", spots }, "", undefined, WALL_SPOTS);
  }, [rule]);

  if (!set) return <p className={w.muted}>{msg || "Loading…"}</p>;

  const edit = (next: WallRule) => {
    setSet({ ...set, rules: { ...set.rules, [lang]: next } });
    setDirty(true);
    setMsg("");
  };
  const spotAt = (i: number): WallSpot => rule.spots[i] ?? {};
  const withSpot = (spots: Record<string, WallSpot>, i: number, s: WallSpot) => {
    const out = { ...spots };
    const clean = Object.fromEntries(Object.entries(s).filter(([, v]) => v !== undefined && v !== "")) as WallSpot;
    if (Object.keys(clean).length) out[i] = clean;
    else delete out[i];
    return out;
  };
  const mix = (spots: Record<string, WallSpot>): WallRule => ({ mode: "mix", spots });
  const cur = slots[sel];
  const pinned = rule.mode === "mix" && !!spotAt(sel).g;
  const big = spotAt(sel).big ?? BIG_AT.has(sel);

  const put = (id: string) => {
    let spots = { ...rule.spots };
    const j = Object.keys(spots).find((k) => spots[k].g === id);
    // already pinned elsewhere: the two swap
    if (j !== undefined && Number(j) !== sel) spots = withSpot(spots, Number(j), { ...spots[j], g: cur?.id });
    edit(mix(withSpot(spots, sel, { ...spotAt(sel), g: id })));
  };
  const move = (d: number) => {
    const j = sel + d;
    if (j < 0 || j >= slots.length || !cur) return;
    const other = slots[j];
    let spots = withSpot(rule.spots, j, { ...spotAt(j), g: cur.id });
    spots = withSpot(spots, sel, { ...spotAt(sel), g: rule.spots[j]?.g ? other.id : undefined });
    edit(mix(spots));
    setSel(j);
  };
  const setPin = (on: boolean) => edit(mix(withSpot(rule.spots, sel, { ...spotAt(sel), g: on ? cur?.id : undefined })));
  const setBig = (on: boolean) => edit({ ...rule, spots: withSpot(rule.spots, sel, { ...spotAt(sel), big: on === BIG_AT.has(sel) ? undefined : on }) });
  const setDate = (k: "from" | "to", v: string) => edit({ ...rule, spots: withSpot(rule.spots, sel, { ...spotAt(sel), [k]: v || undefined }) });
  const pins = Object.values(rule.spots).filter((s) => s.g).length;
  const used = new Map(slots.map((x, i) => [x.id, i]));
  const ql = q.trim().toLowerCase();
  const list = SORTED.filter((g) => !ql || g.name.en.toLowerCase().includes(ql) || kindOf(g.id).toLowerCase().includes(ql)).slice(0, 60);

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

  const headBar = (
    <div className={w.headBar}>
      <label className={w.lang}>
        Language
        <select value={lang} onChange={(e) => setLang(e.target.value)}>
          {WALL_LOCALES.map((l) => (
            <option key={l} value={l}>
              {LANG_NAME[l]}
              {l !== "*" && set.rules[l] ? " · own wall" : ""}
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

  return (
    <div className={w.root}>
      {head ? createPortal(headBar, head) : headBar}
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
          {rule.mode === "auto" ? "No pins: the whole wall follows the most played games." : `${pins} pinned · ${WALL_SPOTS - pins} filled with the most played`}
        </span>
        <span className={w.grow} />
        {own && lang !== "*" && (
          <button type="button" className={w.ghost} onClick={forget}>
            Use Every language&apos;s wall
          </button>
        )}
        <button type="button" className={w.ghost} onClick={() => edit({ mode: "auto", spots: {} })}>
          Clear all pins
        </button>
      </div>
      {inherited && <p className={w.muted}>{LANG_NAME[lang]} uses Every language&apos;s wall. A change here gives it a wall of its own.</p>}
      {msg && (
        <p className={w.status} role="status">
          {msg}
        </p>
      )}
      <div className={w.body}>
        <section className={w.wallSide} aria-label="The wall">
          <div className={w.wall}>
            {slots.map((x, i) => {
              const auto = rule.mode === "auto" || !spotAt(i).g;
              const src = coverOf(x.id);
              return (
                <button
                  key={i}
                  type="button"
                  className={`${w.tile} ${x.big ? w.big : ""} ${i === sel ? w.on : ""} ${auto ? w.auto : w.pinned}`}
                  aria-label={`Spot ${i + 1}: ${nameOf(x.id)}${auto ? " (auto)" : " (pinned)"}`}
                  aria-pressed={i === sel}
                  onClick={() => setSel(i)}
                >
                  {src && <img src={src} alt="" loading="lazy" />}
                  <span className={w.n}>{i + 1}</span>
                  <span className={w.tag}>
                    <Ico d={auto ? AUTO_I : PIN} size={13} />
                  </span>
                </button>
              );
            })}
          </div>
          <div className={w.legend}>
            <span>
              <i className={w.legPin}>
                <Ico d={PIN} size={12} />
              </i>
              Pinned: stays in this spot
            </span>
            <span>
              <i className={w.legAuto}>
                <Ico d={AUTO_I} size={11} />
              </i>
              Auto: the most played game that isn&apos;t pinned
            </span>
            <span>Above &quot;Show more&quot;: these 21 spots on a computer, the first 12 on a phone.</span>
          </div>
        </section>

        {cur && (
          <aside className={w.panel} aria-label="This spot">
            <div className={w.spotHead}>
              {coverOf(cur.id) && <img src={coverOf(cur.id)!} alt="" />}
              <div className={w.spotName}>
                <small>Spot {sel + 1}</small>
                <b>{nameOf(cur.id)}</b>
                <span>{kindOf(cur.id)}</span>
              </div>
              <div className={w.arrows}>
                <button type="button" className={w.icon} aria-label="Move one spot earlier" onClick={() => move(-1)} disabled={sel === 0}>
                  <Ico d="M15 6l-6 6 6 6" />
                </button>
                <button type="button" className={w.icon} aria-label="Move one spot later" onClick={() => move(1)} disabled={sel === slots.length - 1}>
                  <Ico d="M9 6l6 6-6 6" />
                </button>
              </div>
            </div>
            <div className={w.pair}>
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
            </div>
            <div className={w.pair}>
              <label className={w.field}>
                From (optional)
                <input type="date" value={spotAt(sel).from ?? ""} onChange={(e) => setDate("from", e.target.value)} />
              </label>
              <label className={w.field}>
                Until (optional)
                <input type="date" value={spotAt(sel).to ?? ""} onChange={(e) => setDate("to", e.target.value)} />
              </label>
            </div>
            <div className={w.pick}>
              <label htmlFor="wall-q" className={w.kicker}>
                Put a game here
              </label>
              <input id="wall-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Search ${MAIN.length} games`} />
              <div className={w.list}>
                {list.map((g) => {
                  const at = used.get(g.id);
                  const note = g.id === cur.id ? "In this spot" : at !== undefined ? `Spot ${at + 1} · swaps` : "Not on the wall";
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
    </div>
  );
}
