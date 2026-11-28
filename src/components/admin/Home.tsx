"use client";

import { useEffect, useState, type FormEvent } from "react";
import { ApiError, api } from "@/lib/account";
import { CATEGORIES } from "@/lib/categories";
import { FEATURE_TAGS, FEATURE_WORDS, type FeatureTag, type FeaturedSetting } from "@/lib/featured";
import { categoryNames, games } from "@/lib/games";
import s from "../admin.module.css";
import { WallPanel } from "./Wall";

/**
 * Admin › Home spotlight: the home page's wall of covers (which game sits in which spot, src/lib/homeWall.ts) and the featured
 * game of each category page (src/lib/featured.ts). The old big-game spotlight was replaced by the wall on 29 Nov 2026.
 */

export function HomePanel() {
  const [tab, setTab] = useState<"wall" | "cats">("wall");
  return (
    <div className={s.homePanel}>
      <div role="tablist" aria-label="Home spotlight parts" className={s.homeTabs}>
        <button type="button" role="tab" aria-selected={tab === "wall"} onClick={() => setTab("wall")}>
          Game wall
        </button>
        <button type="button" role="tab" aria-selected={tab === "cats"} onClick={() => setTab("cats")}>
          Category pages
        </button>
      </div>
      {tab === "wall" ? <WallPanel /> : <FeaturedCard />}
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
