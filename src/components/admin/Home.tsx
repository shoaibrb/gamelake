"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ApiError, api } from "@/lib/account";
import { CATEGORIES } from "@/lib/categories";
import { FEATURE_TAGS, FEATURE_WORDS, type FeatureTag, type FeaturedSetting } from "@/lib/featured";
import { categoryNames, games } from "@/lib/games";
import { anyGame, soloGame } from "@/lib/homeSettings";
import { HOME_LOCALES, minutesOf, pickSpot, type HomeAuto, type HomeRule, type HomeSetting } from "@/lib/homeSpotlight";
import s from "../admin.module.css";

/**
 * Admin › Home spotlight: which game the home page puts in the big slot and which four sit under it, per language and
 * optionally for some dates. Anything left on Automatic comes from the last 7 days (src/lib/homeSpotlight.ts).
 */
const LANG_NAME: Record<string, string> = {
  "*": "Every language",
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
const ERRORS: Record<string, string> = {
  bad_game: "One of the games can't be picked.",
  bad_dates: "Check the dates: the end can't be before the start.",
  bad_locale: "Unknown language.",
};
// any game can be pinned (23 Nov 2026); the ones that need a friend show "Play with a friend" on the home page
const ALL = [...games].sort((a, b) => a.name.en.localeCompare(b.name.en));
const nameOf = (id: string) => games.find((g) => g.id === id)?.name.en ?? id;
const today = () => new Date().toISOString().slice(0, 10);

function GamePick({ value, onChange, label }: { value: string; onChange: (v: string) => void; label: string }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} aria-label={label}>
      <option value="">Automatic</option>
      {ALL.map((g) => (
        <option key={g.id} value={g.id}>
          {g.name.en}
          {soloGame(g.id) ? "" : " (with a friend)"}
        </option>
      ))}
    </select>
  );
}

export function HomePanel() {
  const [set, setSet] = useState<HomeSetting | null>(null);
  const [auto, setAuto] = useState<HomeAuto | null>(null);
  const [msg, setMsg] = useState("");
  const [lang, setLang] = useState("en");
  useEffect(() => {
    api<{ set: HomeSetting; auto: HomeAuto | null }>("admin/home")
      .then((r) => {
        setSet(r.set);
        setAuto(r.auto);
      })
      .catch(() => setMsg("Couldn't load the settings."));
  }, []);
  const preview = useMemo(() => (set ? pickSpot(set, auto, lang, today(), [], soloGame, anyGame) : null), [set, auto, lang]);
  if (!set) return <p className={s.muted}>{msg || "Loading…"}</p>;

  const edit = (i: number, x: Partial<HomeRule>) => setSet({ ...set, rules: set.rules.map((r, j) => (j === i ? { ...r, ...x } : r)) });
  const save = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const r = await api<{ set: HomeSetting; auto: HomeAuto | null }>("admin/home", { method: "PUT", body: set });
      setSet(r.set);
      setMsg("Saved. The home page picks it up within a minute.");
    } catch (x) {
      setMsg(x instanceof ApiError ? (ERRORS[x.code] ?? "Couldn't save.") : "Couldn't save.");
    }
  };
  const top = (auto?.games ?? []).filter((g) => soloGame(g.id)).slice(0, 8);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <section className={s.card} aria-label="What visitors see">
        <h2>What visitors see today</h2>
        <p className={s.muted}>
          The big game and four quick games under the friend-code box on the home page. Anything left on Automatic is this week&apos;s most played
          games that one person can start alone and most players finish.
        </p>
        <label className={s.field}>
          Language
          <select value={lang} onChange={(e) => setLang(e.target.value)}>
            {HOME_LOCALES.filter((l) => l !== "*").map((l) => (
              <option key={l} value={l}>
                {LANG_NAME[l]}
              </option>
            ))}
          </select>
        </label>
        {preview && (
          <ol className={s.homePreview}>
            <li>
              <b>{nameOf(preview.hero)}</b> <span className={s.muted}>big game · {preview.pinned ? "picked here" : "automatic"}</span>
            </li>
            {preview.quick.map((q) => (
              <li key={q}>{nameOf(q)}</li>
            ))}
          </ol>
        )}
      </section>

      <form className={s.card} onSubmit={save} aria-label="Your picks">
        <h2>Your picks</h2>
        <p className={s.muted}>
          A pick for one language beats one for every language, and a pick with dates beats one without while its dates run (UTC days, both
          included). Any game can go here: games that need a friend get a &ldquo;Play with a friend&rdquo; button instead of Play now.
        </p>
        {set.rules.map((r, i) => (
          <fieldset key={i} className={s.homeRule}>
            <legend>{LANG_NAME[r.locale]}{r.from || r.to ? ` · ${r.from ?? "…"} to ${r.to ?? "…"}` : ""}</legend>
            <div className={s.homeRow}>
              <label className={s.field}>
                Language
                <select value={r.locale} onChange={(e) => edit(i, { locale: e.target.value })}>
                  {HOME_LOCALES.map((l) => (
                    <option key={l} value={l}>
                      {LANG_NAME[l]}
                    </option>
                  ))}
                </select>
              </label>
              <label className={s.field}>
                From
                <input type="date" value={r.from ?? ""} onChange={(e) => edit(i, { from: e.target.value || undefined })} />
              </label>
              <label className={s.field}>
                To
                <input type="date" value={r.to ?? ""} onChange={(e) => edit(i, { to: e.target.value || undefined })} />
              </label>
            </div>
            <div className={s.homeRow}>
              <label className={s.field}>
                Big game
                <GamePick value={r.hero} label="Big game" onChange={(v) => edit(i, { hero: v })} />
              </label>
              {[0, 1, 2, 3].map((k) => (
                <label key={k} className={s.field}>
                  Quick game {k + 1}
                  <GamePick
                    value={r.quick[k] ?? ""}
                    label={`Quick game ${k + 1}`}
                    onChange={(v) => {
                      const q = [0, 1, 2, 3].map((n) => (n === k ? v : (r.quick[n] ?? "")));
                      edit(i, { quick: q });
                    }}
                  />
                </label>
              ))}
            </div>
            <button type="button" className={`${s.btn} ${s.btnGhost}`} onClick={() => setSet({ ...set, rules: set.rules.filter((_, j) => j !== i) })}>
              Remove
            </button>
          </fieldset>
        ))}
        <div className={s.homeRow}>
          <button type="button" className={`${s.btn} ${s.btnGhost}`} onClick={() => setSet({ ...set, rules: [...set.rules, { locale: "*", hero: "", quick: [] }] })}>
            Add a pick
          </button>
          <button type="submit" className={s.btn}>
            Save
          </button>
        </div>
        {msg && (
          <p className={s.muted} role="status">
            {msg}
          </p>
        )}
      </form>

      <section className={s.card} aria-label="Automatic order">
        <h2>Automatic order</h2>
        <p className={s.muted}>
          Last 7 days, real people only, refreshed every 6 hours{auto ? ` (last ${new Date(auto.at * 1000).toLocaleString("en", { dateStyle: "medium", timeStyle: "short" })})` : ""}. A
          game leads only with 5+ rounds and half of them finished.
        </p>
        {top.length ? (
          <ol className={s.homePreview}>
            {top.map((g) => (
              <li key={g.id}>
                <b>{nameOf(g.id)}</b>{" "}
                <span className={s.muted}>
                  {g.n} rounds · {g.fin}% finished{minutesOf(auto, g.id) ? ` · about ${minutesOf(auto, g.id)} min` : ""}
                </span>
              </li>
            ))}
          </ol>
        ) : (
          <p className={s.muted}>No numbers yet: the first count runs within 15 minutes of this release. Until then the build&apos;s most played list is used.</p>
        )}
      </section>

      <FeaturedCard />
    </div>
  );
}

const TAG_HELP: Record<FeatureTag, string> = {
  new: "a game that just came out",
  exclusive: "a game made for GameLake that no other site has",
  update: "a game that just got a big update",
  pick: "any game you want in front of people",
};
const F_ERRORS: Record<string, string> = {
  bad_game: "A game must belong to its category.",
  bad_dates: "Check the dates: the end can't be before the start.",
  bad_tag: "Pick a label.",
};

/** The big game on each category page: most played by default, or one picked here with a label (src/lib/featured.ts). */
function FeaturedCard() {
  const [set, setSet] = useState<FeaturedSetting | null>(null);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    api<{ featured: FeaturedSetting }>("admin/featured")
      .then((r) => setSet(r.featured))
      .catch(() => setMsg("Couldn't load the category picks."));
  }, []);
  if (!set) return <p className={s.muted}>{msg || "Loading…"}</p>;
  const edit = (cat: string, x: { game?: string; tag?: FeatureTag; from?: string; to?: string }) => {
    const cur = set.cats[cat] ?? { game: "", tag: "new" as FeatureTag };
    const next = { ...cur, ...x };
    const cats = { ...set.cats };
    if (!next.game) delete cats[cat];
    else cats[cat] = { game: next.game, tag: next.tag, ...(next.from ? { from: next.from } : {}), ...(next.to ? { to: next.to } : {}) };
    setSet({ ...set, cats });
  };
  const save = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const r = await api<{ featured: FeaturedSetting }>("admin/featured", { method: "PUT", body: set });
      setSet(r.featured);
      setMsg("Saved. Category pages show it within a minute, and the next release bakes it into the pages.");
    } catch (x) {
      setMsg(x instanceof ApiError ? (F_ERRORS[x.code] ?? "Couldn't save.") : "Couldn't save.");
    }
  };
  return (
    <form className={s.card} onSubmit={save} aria-label="Category pages">
      <h2>Category pages</h2>
      <p className={s.muted}>
        The big game at the top of each category page (Board games, Card games …). Automatic = this week&apos;s most played game in the category.
        Pick a game when something new comes out and choose its label; the most played list stays under it. Dates are optional (UTC days, both
        included): after the end date the page goes back to Automatic by itself.
      </p>
      {CATEGORIES.map((cat) => {
        const p = set.cats[cat];
        const list = games.filter((g) => g.category === cat && !g.playtest).sort((a, b) => a.name.en.localeCompare(b.name.en));
        return (
          <fieldset key={cat} className={s.homeRule}>
            <legend>
              {categoryNames[cat].en}
              {p ? ` · ${FEATURE_WORDS.en[p.tag]}` : " · Automatic"}
            </legend>
            <div className={s.homeRow}>
              <label className={s.field}>
                Game
                <select value={p?.game ?? ""} onChange={(e) => edit(cat, { game: e.target.value })}>
                  <option value="">Automatic (most played)</option>
                  {list.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.name.en}
                    </option>
                  ))}
                </select>
              </label>
              <label className={s.field}>
                Label
                <select value={p?.tag ?? "new"} disabled={!p} onChange={(e) => edit(cat, { tag: e.target.value as FeatureTag })}>
                  {FEATURE_TAGS.map((t) => (
                    <option key={t} value={t}>
                      {FEATURE_WORDS.en[t]} ({TAG_HELP[t]})
                    </option>
                  ))}
                </select>
              </label>
              <label className={s.field}>
                From
                <input type="date" value={p?.from ?? ""} disabled={!p} onChange={(e) => edit(cat, { from: e.target.value })} />
              </label>
              <label className={s.field}>
                To
                <input type="date" value={p?.to ?? ""} disabled={!p} onChange={(e) => edit(cat, { to: e.target.value })} />
              </label>
            </div>
          </fieldset>
        );
      })}
      <div className={s.homeRow}>
        <button type="submit" className={s.btn}>
          Save category picks
        </button>
      </div>
      {msg && (
        <p className={s.muted} role="status">
          {msg}
        </p>
      )}
    </form>
  );
}
