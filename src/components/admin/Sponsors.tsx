"use client";

/**
 * Admin › Sponsors (approved design "GameLake admin redesign", boards 9–12): Per game (list + deal editor: sponsor,
 * dates, placements, sponsored reward), Bundles (Daily puzzles, Holiday Event, Valentine's page, Christmas and New
 * Year pages), Jigsaw puzzles, and Report (views, people, clicks; PDF and a share link). Data: server/sponsors.ts.
 */
import { useCallback, useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { ApiError, api } from "@/lib/account";
import { categoryNames, games } from "@/lib/games";
import { coverUrl } from "@/lib/gameCovers";
import { byPopularity } from "@/lib/popular";
import { AdvertiseBody, type AdvertiseData, type GameNames } from "../AdvertiseBody";
import { Drop, Switch, SwitchRow } from "./Controls";
import { useCanExport } from "./exportAccess";
import s from "../admin.module.css";
import ins from "./insights.module.css";
import { Kpi } from "./Insights";
import { DrawerBack } from "./DrawerBack";

type Pic = { key: string; v: number };
type Sponsor = { id: string; name: string; link: string; label: string; tag?: string; line?: string; contact?: string; logo?: Pic };
type Reward = { on: boolean; name: string; kind: "back" | "ball"; plays?: number; days?: number; pic?: Pic; color?: string; glow?: string };
type Deal = { sponsor: string; from?: string; to?: string; end?: boolean; button?: boolean; chip?: boolean; spot?: boolean; reward?: Reward };
type BundleId = "daily" | "event" | "valentine" | "xmas";
type Jig = { id: string; sponsor?: string; title: string; url: string; on: boolean; v: number; dates?: string[] };
type State = { sponsors: Record<string, Sponsor>; games: Record<string, Deal>; bundles: Partial<Record<BundleId, Deal>>; jigsaw: Jig[] };

const art = (p?: Pic) => (p ? `/api/sponsor-art/${p.key}?v=${p.v}` : undefined);
const today = () => new Date().toISOString().slice(0, 10);
const dayAhead = (n: number) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
const running = (d: Deal) => (!d.from || d.from <= today()) && (!d.to || today() <= d.to);
const fmtDay = (d?: string) => (d ? new Date(`${d}T12:00:00Z`).toLocaleDateString("en", { day: "numeric", month: "short", year: "numeric" }) : "");
const span = (d: Deal) => (d.from || d.to ? `${d.from ? fmtDay(d.from) : "now"} – ${d.to ? fmtDay(d.to) : "open"}` : "no end date");

/** Where a game's own sponsor spot is (only these games offer the "spot" placement). */
/** Games with an in-game spot for the logo: only big, exclusive ones in games played a lot (Shoaib, 17 Nov 2026). */
const SPOTS: Record<string, string> = {
  rooftop: "Billboards beside the roofs (City Rooftops)",
};
/** Which reward a game can offer: card games and Dominoes a card back, Mini Golf a ball. */
const rewardKind = (id: string): "back" | "ball" | null => {
  if (id === "minigolf") return "ball";
  if (id === "dominoes" || games.find((g) => g.id === id)?.category === "cards") return "back";
  return null;
};

const ERRORS: Record<string, string> = {
  bad_url: "Links must start with https:// (or http://).",
  bad_image: "Use a PNG, JPG or WebP picture.",
  need_title: "Give the picture a caption (the sponsor's name works).",
  need_name: "Give it a name.",
  too_many: "That's the limit. Remove one first.",
  bad_dates: "Check the dates: the end can't be before the start.",
  bad_color: "Colours are hex codes like #1f6f8b.",
  need_color: "Pick the ball's colour.",
  need_picture: "Add the card back picture first.",
  bad_sponsor: "Pick a sponsor.",
  no_deal: "Save the sponsor and dates first.",
};
const errText = (x: unknown) => (x instanceof ApiError && ERRORS[x.code]) || "Couldn't save. Check your connection.";

/** Shrink a logo to fit inside max×max, keeping its shape and its transparency (no crop, no background). */
async function fitLogo(file: File, max = 512): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImg(url);
    const k = Math.min(1, max / Math.max(img.width, img.height));
    const c = document.createElement("canvas");
    c.width = Math.max(1, Math.round(img.width * k));
    c.height = Math.max(1, Math.round(img.height * k));
    c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
    const webp = c.toDataURL("image/webp", 0.9);
    return webp.startsWith("data:image/webp") ? webp : c.toDataURL("image/png");
  } finally {
    URL.revokeObjectURL(url);
  }
}
/** Crop a picture to W×H (cover) and shrink it, so it looks right in place and loads fast. */
async function fitPicture(file: File, W: number, H: number): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImg(url);
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const g = c.getContext("2d")!;
    const k = Math.max(W / img.width, H / img.height);
    g.fillStyle = "#fff";
    g.fillRect(0, 0, W, H);
    g.drawImage(img, (W - img.width * k) / 2, (H - img.height * k) / 2, img.width * k, img.height * k);
    const webp = c.toDataURL("image/webp", 0.86);
    return webp.startsWith("data:image/webp") ? webp : c.toDataURL("image/jpeg", 0.86);
  } finally {
    URL.revokeObjectURL(url);
  }
}
const loadImg = (url: string) =>
  new Promise<HTMLImageElement>((ok, no) => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = no;
    i.src = url;
  });

type Tab = "deals" | "games" | "bundles" | "sponsors" | "jigsaw" | "report" | "advertise";

export function SponsorsPanel() {
  const [v, setV] = useState<State | null>(null);
  const [tab, setTab] = useState<Tab>("deals");
  const [edit, setEdit] = useState<Sponsor | "new" | null>(null);
  const [err, setErr] = useState("");
  useEffect(() => {
    api<State>("admin/sponsors")
      .then(setV)
      .catch(() => setErr("Could not load sponsors. Check your connection and reload."));
  }, []);
  if (err) return <p className={s.hint}>{err}</p>;
  if (!v) return <p className={s.hint}>Loading…</p>;
  const nGames = Object.values(v.games).filter(running).length;
  const nBundles = Object.values(v.bundles).filter((d) => d && running(d)).length;
  const tabs: [Tab, string, number | null][] = [
    ["deals", "All deals", nGames + nBundles],
    ["games", "Per game", nGames],
    ["bundles", "Bundles", nBundles],
    ["sponsors", "Sponsors", Object.keys(v.sponsors).length],
    ["jigsaw", "Jigsaw puzzles", v.jigsaw.length],
    ["report", "Report", null],
    ["advertise", "Advertise page", null],
  ];
  return (
    <div className={s.contrib}>
      <div className={s.tabLine} role="tablist" aria-label="Sponsor areas">
        {tabs.map(([k, label, n]) => (
          <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>
            {label}
            {!!n && <span className={s.count}>{n}</span>}
          </button>
        ))}
      </div>
      {tab === "deals" && <AllDeals v={v} onOpen={setTab} />}
      {tab === "sponsors" && <SponsorList v={v} onEdit={setEdit} />}
      {tab === "games" && <PerGame v={v} onSaved={setV} onEditSponsor={setEdit} />}
      {tab === "bundles" && <Bundles v={v} onSaved={setV} onEditSponsor={setEdit} />}
      {tab === "jigsaw" && <Puzzles v={v} onSaved={setV} />}
      {tab === "report" && <Report v={v} />}
      {tab === "advertise" && <AdvertiseAdmin />}
      {edit && <SponsorSheet v={v} sponsor={edit === "new" ? null : edit} onClose={() => setEdit(null)} onSaved={setV} />}
    </div>
  );
}

/* ---------------- All deals: every running and planned placement in one table, with the last 30 days' numbers ---------------- */

type DealRow = { key: string; sponsor: string; places: string[]; where: string; whereId: string; from?: string; to?: string; tab: Tab };

function dealRows(v: State): DealRow[] {
  const out: DealRow[] = [];
  for (const [id, d] of Object.entries(v.games)) {
    const places = [d.end && "end", d.button && "button", d.chip && "chip", d.spot && "spot", d.reward?.on && "reward"].filter(Boolean) as string[];
    out.push({ key: `g:${id}`, sponsor: d.sponsor, places, where: whereName(id), whereId: id, from: d.from, to: d.to, tab: "games" });
  }
  for (const [id, d] of Object.entries(v.bundles)) {
    if (!d) continue;
    out.push({ key: `b:${id}`, sponsor: d.sponsor, places: ["bundle", ...(d.reward?.on ? ["reward"] : [])], where: whereName(id), whereId: id, from: d.from, to: d.to, tab: "bundles" });
  }
  for (const j of v.jigsaw) if (j.sponsor) out.push({ key: `j:${j.id}`, sponsor: j.sponsor, places: ["puzzle"], where: j.title || "Jigsaw puzzle", whereId: j.id, tab: "jigsaw" });
  return out;
}
const dealState = (r: DealRow) => (r.from && r.from > today() ? "upcoming" : r.to && r.to < today() ? "ended" : "running");
const PLACE_SHORT: Record<string, string> = { bundle: "Bundle (every placement)" };

function AllDeals({ v, onOpen }: { v: State; onOpen: (t: Tab) => void }) {
  const [d, setD] = useState<ReportData | null>(null);
  const [failed, setFailed] = useState(false);
  const from = dayAgo(29);
  const to = today();
  useEffect(() => {
    api<ReportData>(`admin/sponsors/overview?from=${from}&to=${to}`)
      .then(setD)
      .catch(() => setFailed(true));
  }, [from, to]);
  const rows = dealRows(v).sort((a, b) => ["running", "upcoming", "ended"].indexOf(dealState(a)) - ["running", "upcoming", "ended"].indexOf(dealState(b)));
  // numbers per sponsor and where (game or bundle id); puzzles add up all of that sponsor's puzzle views
  const num = (sid: string, whereId: string, puzzle: boolean) => {
    const out = { seen: 0, people: 0, clicks: 0 };
    for (const r of d?.rows ?? []) {
      const [s0, place, where] = r.game.split(":");
      if (s0 !== sid || (puzzle ? place !== "puzzle" : where !== whereId || place === "puzzle")) continue;
      if (r.kind === "sv") {
        out.seen += r.n;
        out.people += r.people;
      } else if (r.kind === "sc") out.clicks += r.n;
    }
    return out;
  };
  const seen = (d?.rows ?? []).filter((r) => r.kind === "sv").reduce((a, r) => a + r.n, 0);
  const clicks = (d?.rows ?? []).filter((r) => r.kind === "sc").reduce((a, r) => a + r.n, 0);
  const runningN = rows.filter((r) => dealState(r) === "running").length;
  const endingSoon = rows.filter((r) => dealState(r) === "running" && r.to && r.to <= dayAhead(7)).length;
  const f = (n: number) => (d ? n.toLocaleString("en") : "–");
  return (
    <div className={s.contrib}>
      <section className={ins.kpis} aria-label="Last 30 days">
        <Kpi cap="Seen" value={f(seen)} sub="last 30 days" />
        <Kpi cap="People" value={f(d?.people ?? 0)} sub="who saw one" />
        <Kpi cap="Clicks" value={f(clicks)} sub={seen ? `${((clicks / seen) * 100).toFixed(1)}% of seen` : "to sponsors' links"} />
        <Kpi cap="Running deals" value={String(runningN)} sub={endingSoon ? `${endingSoon} end${endingSoon === 1 ? "s" : ""} this week` : "none ending this week"} />
      </section>
      {failed && <p className={s.hint}>Couldn&apos;t load the numbers.</p>}
      <section className={`${ins.card} ${ins.tableBox}`} aria-label="Placements">
        <table className={ins.table}>
          <thead>
            <tr>
              <th>SPONSOR</th>
              <th style={{ textAlign: "left" }}>PLACEMENT</th>
              <th style={{ textAlign: "left" }}>WHERE</th>
              <th style={{ textAlign: "left" }}>DATES</th>
              <th style={{ textAlign: "left" }}>STATUS</th>
              <th>SEEN</th>
              <th>PEOPLE</th>
              <th>CLICKS</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const n = num(r.sponsor, r.whereId, r.tab === "jigsaw");
              const st = dealState(r);
              return (
                <tr key={r.key} onClick={() => onOpen(r.tab)} title="Open to edit">
                  <td>
                    <b>{v.sponsors[r.sponsor]?.name ?? "(removed sponsor)"}</b>
                  </td>
                  <td style={{ textAlign: "left", whiteSpace: "normal", maxWidth: 260 }}>
                    {r.places.length ? r.places.map((p) => PLACE_SHORT[p] ?? PLACE[p] ?? p).join(", ") : <span className={s.hint}>nothing switched on</span>}
                  </td>
                  <td style={{ textAlign: "left" }}>{r.where}</td>
                  <td style={{ textAlign: "left" }} className={ins.mono}>
                    {r.from || r.to ? `${r.from ? fmtDay(r.from) : "now"} – ${r.to ? fmtDay(r.to) : "no end"}` : "always"}
                  </td>
                  <td style={{ textAlign: "left" }}>
                    <span className={s.stTag} data-st={st === "running" ? "fine" : st === "upcoming" ? "flagged" : "empty"}>
                      {st === "running" ? "Running" : st === "upcoming" ? "Upcoming" : "Ended"}
                    </span>
                  </td>
                  <td className={ins.mono}>{f(n.seen)}</td>
                  <td className={ins.mono}>{f(n.people)}</td>
                  <td className={ins.mono}>{f(n.clicks)}</td>
                </tr>
              );
            })}
            {!rows.length && (
              <tr>
                <td colSpan={8} className={ins.empty}>
                  No deals yet. Start one in Per game or Bundles.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
      <p className={s.hint}>Real people only, last 30 days. Click a deal to edit it; each sponsor&apos;s full numbers are under Report.</p>
    </div>
  );
}

/* ---------------- Sponsors: each sponsor once, with how many deals use them ---------------- */

function SponsorList({ v, onEdit }: { v: State; onEdit: (s: Sponsor | "new") => void }) {
  const rows = dealRows(v);
  const list = Object.values(v.sponsors).sort((a, b) => a.name.localeCompare(b.name));
  return (
    <div className={s.contrib}>
      <div className={s.toolbar}>
        <p className={s.hint} style={{ margin: 0, flex: 1 }}>
          Each sponsor once: name, link, button label, tag, end-card line, contact and logo. Deals pick from these.
        </p>
        <button type="button" className={s.btn} onClick={() => onEdit("new")}>
          + New sponsor
        </button>
      </div>
      <section className={`${ins.card} ${ins.tableBox}`} aria-label="Sponsors">
        <table className={ins.table}>
          <thead>
            <tr>
              <th>SPONSOR</th>
              <th style={{ textAlign: "left" }}>LINK</th>
              <th style={{ textAlign: "left" }}>CONTACT</th>
              <th>DEALS</th>
              <th>RUNNING</th>
            </tr>
          </thead>
          <tbody>
            {list.map((x) => {
              const mine = rows.filter((r) => r.sponsor === x.id);
              return (
                <tr key={x.id} onClick={() => onEdit(x)} title="Edit sponsor">
                  <td>
                    <span className={s.who}>
                      {x.logo && <img src={art(x.logo)} alt="" width={20} height={20} style={{ borderRadius: 4, verticalAlign: "middle", marginRight: 6 }} />}
                      <b>{x.name}</b>
                      {x.tag && <em>{x.tag}</em>}
                    </span>
                  </td>
                  <td style={{ textAlign: "left" }} className={ins.mono}>
                    {x.link ? x.link.replace(/^https?:\/\//, "").slice(0, 40) : "—"}
                  </td>
                  <td style={{ textAlign: "left" }}>{x.contact || "—"}</td>
                  <td className={ins.mono}>{mine.length}</td>
                  <td className={ins.mono}>{mine.filter((r) => dealState(r) === "running").length}</td>
                </tr>
              );
            })}
            {!list.length && (
              <tr>
                <td colSpan={5} className={ins.empty}>
                  No sponsors yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}

/* ---------------- choosing a sponsor ---------------- */

function SponsorPick({ v, value, onChange, onEdit, empty = "Choose a sponsor" }: { v: State; value: string; onChange: (id: string) => void; onEdit: (s: Sponsor | "new") => void; empty?: string }) {
  const list = Object.values(v.sponsors).sort((a, b) => a.name.localeCompare(b.name));
  return (
    <span className={s.pickRow}>
      <select
        value={value}
        onChange={(e) => (e.target.value === "+new" ? onEdit("new") : onChange(e.target.value))}
        aria-label="Sponsor"
      >
        <option value="">{empty}</option>
        {list.map((x) => (
          <option key={x.id} value={x.id}>
            {x.name}
          </option>
        ))}
        <option value="+new">+ New sponsor…</option>
      </select>
      {value && v.sponsors[value] && (
        <button type="button" className={s.iconBtn} onClick={() => onEdit(v.sponsors[value])} aria-label={`Edit ${v.sponsors[value].name}`} title="Edit sponsor">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4" />
          </svg>
        </button>
      )}
    </span>
  );
}

/** Add or change a sponsor: name, link, button label, small text, end-card line, contact and logo. */
function SponsorSheet({ v, sponsor, onClose, onSaved }: { v: State; sponsor: Sponsor | null; onClose: () => void; onSaved: (v: State) => void }) {
  const [f, setF] = useState({
    name: sponsor?.name ?? "",
    link: sponsor?.link ?? "",
    label: sponsor?.label ?? "",
    tag: sponsor?.tag ?? "",
    line: sponsor?.line ?? "",
    contact: sponsor?.contact ?? "",
  });
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [logoData, setLogoData] = useState<string | null>(null);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [onClose]);
  const save = async (e: FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    try {
      let r = sponsor
        ? await api<State>(`admin/sponsors/sponsor/${sponsor.id}`, { method: "PUT", body: f })
        : await api<State>("admin/sponsors/sponsor", { method: "POST", body: f });
      const id = sponsor?.id ?? Object.values(r.sponsors).find((x) => !v.sponsors[x.id])?.id;
      if (logoData && id) r = await api<State>(`admin/sponsors/sponsor/${id}/logo`, { method: "PUT", body: { image: logoData } });
      onSaved(r);
      onClose();
    } catch (x) {
      setMsg(errText(x));
    } finally {
      setBusy(false);
    }
  };
  const field = (k: keyof typeof f, label: string, max: number, ph = "", hint?: string) => (
    <label className={s.formField}>
      <span>
        {label} <small>{max ? `${f[k].length} / ${max}` : ""}</small>
      </span>
      <input value={f[k]} maxLength={max || undefined} placeholder={ph} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
      {hint && <small className={s.dim}>{hint}</small>}
    </label>
  );
  return (
    <div className={s.scrim} onClick={onClose}>
      <form className={`${s.drawer} ${s.sheetForm}`} onClick={(e) => e.stopPropagation()} onSubmit={save} aria-label={sponsor ? `Edit ${sponsor.name}` : "New sponsor"}>
        <DrawerBack onClose={onClose} label="Sponsors" />
        <div className={s.sheetHead}>
          <h2>{sponsor ? sponsor.name : "New sponsor"}</h2>
          <button type="button" className={s.iconBtn} aria-label="Close" onClick={onClose}>
            ×
          </button>
        </div>
        <p className={s.hint}>Kept once and picked for games, bundles and puzzles. Changes reach players within a minute.</p>
        <div className={s.formGrid}>
          {field("name", "Name", 40, "Lantern Coffee Co.")}
          {field("link", "Link", 0, "https://")}
          {field("label", "Button label", 40, "Defaults to the name")}
          {field("tag", "Small text", 30, "Sponsored by", "Above the button label and logo. Left empty, it says “Sponsored” / “Presented by” in the page's language.")}
          <div style={{ gridColumn: "1 / -1" }}>{field("line", "End-card line", 60, "Fresh coffee, every morning")}</div>
          <div style={{ gridColumn: "1 / -1" }}>{field("contact", "Contact (only staff see it)", 120, "Name, email")}</div>
        </div>
        <h3>Logo</h3>
        <Drop
          title={sponsor?.logo || preview ? "Drop a new logo or choose one" : "Drop the logo or choose one"}
          hint="A PNG or WebP with a transparent background works best; it keeps its shape."
          preview={preview ?? art(sponsor?.logo)}
          onFile={async (file) => {
            setPreview(URL.createObjectURL(file));
            setLogoData(await fitLogo(file));
          }}
        />
        {msg && <p className={s.msg}>{msg}</p>}
        <div className={s.actions}>
          <button type="submit" className={s.btn} disabled={busy || !f.name.trim()}>
            {sponsor ? "Save sponsor" : "Add sponsor"}
          </button>
          {sponsor && (
            <button
              type="button"
              className={s.btnDanger}
              onClick={async () => {
                if (!window.confirm(`Delete ${sponsor.name}? Their deals and bundles end now.`)) return;
                try {
                  onSaved(await api<State>(`admin/sponsors/sponsor/${sponsor.id}`, { method: "DELETE" }));
                  onClose();
                } catch (x) {
                  setMsg(errText(x));
                }
              }}
            >
              Delete sponsor
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

/* ---------------- per game ---------------- */

function PerGame({ v, onSaved, onEditSponsor }: { v: State; onSaved: (v: State) => void; onEditSponsor: (s: Sponsor | "new") => void }) {
  const [q, setQ] = useState("");
  const [show, setShow] = useState<"top" | "sponsored" | "all">("top");
  const [plays, setPlays] = useState<Record<string, { started: number; finished: number }>>({});
  const list = useMemo(() => byPopularity(games), []);
  const [pick, setPick] = useState<string>(() => Object.keys(v.games)[0] ?? list[0]?.id ?? "");
  useEffect(() => {
    api<{ games: { game: string; started: number | null; finished: number | null }[] }>("admin/insights?range=7")
      .then((r) => setPlays(Object.fromEntries(r.games.map((g) => [g.game, { started: Number(g.started ?? 0), finished: Number(g.finished ?? 0) }]))))
      .catch(() => {});
  }, []);
  const shown = list
    .filter((g) => !q || g.name.en.toLowerCase().includes(q.toLowerCase()))
    .filter((g) => show !== "sponsored" || v.games[g.id])
    .sort((a, b) => (show === "all" ? a.name.en.localeCompare(b.name.en) : (plays[b.id]?.started ?? 0) - (plays[a.id]?.started ?? 0)))
    .slice(0, show === "top" && !q ? 30 : 200);
  const nSponsored = Object.keys(v.games).length;
  return (
    <div className={s.spLayout}>
      <section className={`${s.card} ${s.spList}`} aria-label="Games">
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Find a game" aria-label="Find a game" />
        <div className={s.pills} role="group" aria-label="Show">
          <button type="button" aria-pressed={show === "top"} onClick={() => setShow("top")}>
            Most played
          </button>
          <button type="button" aria-pressed={show === "sponsored"} onClick={() => setShow("sponsored")}>
            Sponsored {nSponsored}
          </button>
          <button type="button" aria-pressed={show === "all"} onClick={() => setShow("all")}>
            All
          </button>
        </div>
        <div className={s.spRows}>
          {shown.map((g) => {
            const d = v.games[g.id];
            const sp = d && v.sponsors[d.sponsor];
            const cover = coverUrl(g.art);
            return (
              <button key={g.id} type="button" className={s.spRow} aria-current={pick === g.id || undefined} onClick={() => setPick(g.id)}>
                {/* eslint-disable-next-line @next/next/no-img-element -- game cover */}
                {cover ? <img src={cover} alt="" width={36} height={36} /> : <i />}
                <span>
                  <b>{g.name.en}</b>
                  <small className={sp ? s.good : undefined}>{sp ? `${sp.name}${d.to ? ` · until ${fmtDay(d.to)}` : ""}${running(d) ? "" : " · not running"}` : "No sponsor"}</small>
                </span>
                <em>{plays[g.id]?.started ? plays[g.id].started.toLocaleString("en") : ""}</em>
              </button>
            );
          })}
        </div>
        <p className={s.dim} style={{ fontSize: 13, margin: "4px 8px 0" }}>
          Sorted by plays this week, so the games worth selling come first.
        </p>
      </section>
      {pick && <GameDeal key={pick} id={pick} v={v} onSaved={onSaved} onEditSponsor={onEditSponsor} plays={plays[pick]} />}
    </div>
  );
}

function GameDeal({
  id,
  v,
  onSaved,
  onEditSponsor,
  plays,
}: {
  id: string;
  v: State;
  onSaved: (v: State) => void;
  onEditSponsor: (s: Sponsor | "new") => void;
  plays?: { started: number; finished: number };
}) {
  const g = games.find((x) => x.id === id);
  const deal = v.games[id];
  const [who, setWho] = useState(deal?.sponsor ?? "");
  const [from, setFrom] = useState(deal?.from ?? "");
  const [to, setTo] = useState(deal?.to ?? "");
  const [msg, setMsg] = useState("");
  const spot = SPOTS[id];
  const put = async (patch: Partial<Deal>) => {
    setMsg("");
    try {
      const base = { end: true, button: true, chip: false, spot: !!spot, ...deal };
      onSaved(await api<State>(`admin/sponsors/game/${id}`, { method: "PUT", body: { ...base, sponsor: who, from, to, ...patch } }));
      setMsg("Saved. Players see it within a minute.");
    } catch (x) {
      setMsg(errText(x));
    }
  };
  // Who and the dates save as soon as they change (as in the approved design); "No sponsor" removes the deal.
  const pickWho = async (next: string) => {
    if (!next && deal) {
      if (!window.confirm("Remove this game's sponsor?")) return;
      setWho("");
      try {
        onSaved(await api<State>(`admin/sponsors/game/${id}`, { method: "DELETE" }));
        setMsg("Sponsor removed.");
      } catch (x) {
        setMsg(errText(x));
      }
      return;
    }
    setWho(next);
    if (next) await put({ sponsor: next });
  };
  const pickDay = (which: "from" | "to", day: string) => {
    if (which === "from") setFrom(day);
    else setTo(day);
    if (who && deal) void put({ [which]: day });
  };
  const places: [keyof Deal, string, string, string][] = [
    ["end", "End card", "“Presented by”, the logo, the line and a Visit link after every round.", "END"],
    ["button", "Sponsor button", "Under the game; opens the sponsor's link.", "BTN"],
    ["chip", "Top-bar chip", "Small “Presented by” with the logo, all game long.", "CHIP"],
    ...(spot ? ([["spot", spot, "The game's own natural place for a logo. Only games with one get this row.", "LOGO"]] as [keyof Deal, string, string, string][]) : []),
  ];
  const cover = g ? coverUrl(g.art) : null;
  const kind = rewardKind(id);
  return (
    <div className={s.spEditor}>
      <div className={s.spHead}>
        {/* eslint-disable-next-line @next/next/no-img-element -- game cover */}
        {cover ? <img src={cover} alt="" width={52} height={52} /> : <i />}
        <div>
          <h2>{g?.name.en ?? id}</h2>
          <small className={s.dim}>
            {plays?.started ? `${plays.started.toLocaleString("en")} games this week · ${Math.round((plays.finished / Math.max(1, plays.started)) * 100)}% finish` : g ? categoryNames[g.category].en : ""}
          </small>
        </div>
        {g && (
          <a className={s.btnGhost} href={`/games/${g.slug.en}/`} target="_blank" rel="noopener" style={{ marginLeft: "auto" }}>
            Open game page
          </a>
        )}
      </div>

      <section className={s.card} aria-label="Sponsor and dates">
        <h3 className={s.cardTitle}>Sponsor</h3>
        <div className={s.dealGrid}>
          <label className={s.formField}>
            <span>Who</span>
            <SponsorPick v={v} value={who} onChange={pickWho} onEdit={onEditSponsor} empty={deal ? "No sponsor" : "Choose a sponsor"} />
          </label>
          <label className={s.formField}>
            <span>From</span>
            <input type="date" value={from} onChange={(e) => pickDay("from", e.target.value)} />
          </label>
          <label className={s.formField}>
            <span>Until</span>
            <input type="date" value={to} min={from || undefined} onChange={(e) => pickDay("to", e.target.value)} />
          </label>
        </div>
        <p className={s.hint}>
          {msg ||
            "Everything below switches on and off by itself on these dates (empty = from now, until you remove it). Sponsors (name, logo, link, contact) are kept once and picked here."}
        </p>
      </section>

      <section className={s.card} aria-label="Placements">
        <h3 className={s.cardTitle}>Placements</h3>
        <p className={s.hint}>The logo, link and end-card line come from the sponsor. Pick where they show in this game.</p>
        <div className={s.placeList}>
          {places.map(([k, title, hint, thumb]) => (
            <SwitchRow key={k} thumb={thumb} title={title} hint={hint} on={!!deal?.[k]} disabled={!deal} onChange={(on) => put({ [k]: on })} />
          ))}
        </div>
        {!deal && <p className={s.dim}>Save a sponsor first.</p>}
      </section>

      {kind && deal && <RewardCard target={`game/${id}`} kind={kind} unit="plays" reward={deal.reward} sponsor={v.sponsors[deal.sponsor]?.name ?? ""} onSaved={onSaved} />}
    </div>
  );
}

/** A sponsored reward: a card back (picture) or a ball (colours), earned by playing `plays` rounds or `days` event days. */
function RewardCard({ target, kind, unit, reward, sponsor, onSaved }: { target: string; kind: "back" | "ball"; unit: "plays" | "days"; reward?: Reward; sponsor: string; onSaved: (v: State) => void }) {
  const [on, setOn] = useState(!!reward?.on);
  const [name, setName] = useState(reward?.name ?? "");
  const [need, setNeed] = useState(reward?.[unit] ?? (unit === "plays" ? 5 : 3));
  const [color, setColor] = useState(reward?.color ?? "#f5c46b");
  const [preview, setPreview] = useState<string | null>(null);
  const [msg, setMsg] = useState("");
  const save = async () => {
    setMsg("");
    try {
      // the ball glows softly in its own colour
      onSaved(await api<State>(`admin/sponsors/${target}/reward`, { method: "PUT", body: { on, name, [unit]: need, ...(kind === "ball" ? { color, glow: color } : {}) } }));
      setMsg("Saved.");
    } catch (x) {
      setMsg(errText(x));
    }
  };
  const choices = [...new Set([...(unit === "plays" ? [3, 5, 10, 20] : [3, 5, 7, 12]), need])].sort((a, b) => a - b);
  return (
    <section className={s.card} aria-label="Sponsored reward">
      <div className={s.rewardHead}>
        <div>
          <h3 className={s.cardTitle}>Sponsored reward</h3>
          <p className={s.hint}>A {kind === "back" ? "card back" : "golf ball skin"} players earn and choose to use. It never replaces what someone already wears.</p>
        </div>
        <Switch on={on} onChange={setOn} label="Sponsored reward" />
      </div>
      <div className={s.rewardRow}>
        {kind === "ball" ? (
          <label className={s.ballPreview} title="Change the ball's colour" style={{ background: `radial-gradient(circle at 35% 30%, #fff 0 8%, ${color} 45%, color-mix(in srgb, ${color} 60%, #000) 100%)` }}>
            <input type="color" value={color} onChange={(e) => setColor(e.target.value)} aria-label="Ball colour" />
          </label>
        ) : (
          <Drop
            title="Drop the card back or choose one"
            hint="Cropped to card shape (5:7). A simple logo on a plain colour reads best."
            preview={preview ?? art(reward?.pic)}
            onFile={async (file) => {
              setPreview(URL.createObjectURL(file));
              try {
                onSaved(await api<State>(`admin/sponsors/${target}/reward/pic`, { method: "PUT", body: { image: await fitPicture(file, 360, 504) } }));
              } catch (x) {
                setMsg(errText(x));
              }
            }}
          />
        )}
        <div className={s.rewardFields}>
          <div className={s.formGrid}>
            <label className={s.formField}>
              <span>Name players see</span>
              <input value={name} maxLength={30} onChange={(e) => setName(e.target.value)} placeholder={`${sponsor || "Sponsor"} ${kind === "ball" ? "ball" : "card back"}`} />
            </label>
            <label className={s.formField}>
              <span>To unlock</span>
              <select value={need} onChange={(e) => setNeed(Number(e.target.value))}>
                {choices.map((n) => (
                  <option key={n} value={n}>
                    {unit === "plays" ? `Play ${n} rounds` : `Play dailies on ${n} event days`}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <p className={s.hint}>
            Shows in Rewards with “From {sponsor || "the sponsor"}”.{kind === "ball" ? " Tap the ball to change its colour." : ""} Players keep it after the dates end.
          </p>
        </div>
      </div>
      <div className={s.cardFoot} style={{ justifyContent: "space-between" }}>
        <span className={s.hint} style={{ margin: 0 }}>
          {msg || (unit === "days" ? "Earned by playing dailies on event days." : kind === "ball" ? "Card games offer a card back here instead." : "Mini Golf offers a golf ball here instead.")}
        </span>
        <button type="button" className={s.btn} onClick={save}>
          Save
        </button>
      </div>
    </section>
  );
}

/* ---------------- bundles ---------------- */

const BUNDLE_INFO: { id: BundleId; title: string; sub: string; items: string[]; reward?: boolean }[] = [
  {
    id: "daily",
    title: "Daily puzzles",
    sub: "Every daily: Word Guess, Crossword, Jigsaw, Sudoku and the rest.",
    items: ["“Presented by” on the Daily hub", "Logo on every daily's end card", "Name in the daily reminder", "Daily Jigsaw picture on chosen days"],
  },
  {
    id: "event",
    title: "Holiday Event 2026",
    sub: "1–31 December. Players come back daily to earn prizes.",
    items: ["Logo on the event card (Me, Daily hub)", "A sponsored prize in the event's rewards", "Logo on the prize's unlock moment"],
    reward: true,
  },
  {
    id: "valentine",
    title: "Valentine's Day page",
    sub: "Busiest 15 Jan to 14 Feb (Brazil: up to 12 June).",
    items: ["Logo on the page's hero and clock", "“14 days of love” box presented by the sponsor", "Logo on the couples games' end cards in the season"],
  },
  {
    id: "xmas",
    title: "Christmas and New Year pages",
    sub: "December to 7 January.",
    items: ["Logo on both pages' hero and countdown", "Logo on the Christmas Quiz end card", "Christmas Quiz daily presented by the sponsor"],
  },
];

function Bundles({ v, onSaved, onEditSponsor }: { v: State; onSaved: (v: State) => void; onEditSponsor: (s: Sponsor | "new") => void }) {
  const [open, setOpen] = useState<BundleId | null>(null);
  return (
    <>
      <p className={s.hint}>One sponsor across many games or a whole season. Easier to sell than single games, and it follows players wherever they go.</p>
      <div className={s.bundleGrid}>
        {BUNDLE_INFO.map((b) => {
          const d = v.bundles[b.id];
          const sp = d && v.sponsors[d.sponsor];
          const live = d && sp && running(d);
          return (
            <section key={b.id} className={`${s.card} ${s.bundle}`} aria-label={b.title}>
              <div className={s.bundleHead}>
                <div>
                  <h3 className={s.cardTitle}>{b.title}</h3>
                  <p className={s.hint}>{b.sub}</p>
                </div>
                <span className={live ? s.pillLive : sp ? s.pillWait : s.pillOpen}>{live ? `LIVE · ${sp!.name}` : sp ? `${sp.name} · ${span(d!)}` : "OPEN"}</span>
              </div>
              <ul className={s.ticks}>
                {b.items.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              {open === b.id ? (
                <BundleEdit b={b} v={v} onSaved={onSaved} onEditSponsor={onEditSponsor} onDone={() => setOpen(null)} />
              ) : (
                <div className={s.cardFoot}>
                  <button type="button" className={sp ? s.btnGhost : s.btn} onClick={() => setOpen(b.id)}>
                    {sp ? "Edit" : "Add a sponsor"}
                  </button>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </>
  );
}

function BundleEdit({ b, v, onSaved, onEditSponsor, onDone }: { b: (typeof BUNDLE_INFO)[number]; v: State; onSaved: (v: State) => void; onEditSponsor: (s: Sponsor | "new") => void; onDone: () => void }) {
  const d = v.bundles[b.id];
  const [who, setWho] = useState(d?.sponsor ?? "");
  const [from, setFrom] = useState(d?.from ?? "");
  const [to, setTo] = useState(d?.to ?? "");
  const [msg, setMsg] = useState("");
  return (
    <div className={s.bundleEdit}>
      <label className={s.formField}>
        <span>Who</span>
        <SponsorPick v={v} value={who} onChange={setWho} onEdit={onEditSponsor} />
      </label>
      <div className={s.formGrid}>
        <label className={s.formField}>
          <span>From</span>
          <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
        </label>
        <label className={s.formField}>
          <span>Until</span>
          <input type="date" value={to} min={from || undefined} onChange={(e) => setTo(e.target.value)} />
        </label>
      </div>
      {msg && <p className={s.msg}>{msg}</p>}
      <div className={s.cardFoot}>
        {d && (
          <button
            type="button"
            className={s.btnDanger}
            onClick={async () => {
              if (!window.confirm(`Remove the ${b.title} sponsor?`)) return;
              onSaved(await api<State>(`admin/sponsors/bundle/${b.id}`, { method: "DELETE" }));
              onDone();
            }}
          >
            Remove
          </button>
        )}
        <button type="button" className={s.btnGhost} onClick={onDone}>
          Close
        </button>
        <button
          type="button"
          className={s.btn}
          disabled={!who}
          onClick={async () => {
            setMsg("");
            try {
              onSaved(await api<State>(`admin/sponsors/bundle/${b.id}`, { method: "PUT", body: { sponsor: who, from, to } }));
              setMsg("Saved. Players see it within a minute.");
            } catch (x) {
              setMsg(errText(x));
            }
          }}
        >
          Save
        </button>
      </div>
      {b.reward && d && <RewardCard target={`bundle/${b.id}`} kind="back" unit="days" reward={d.reward} sponsor={v.sponsors[d.sponsor]?.name ?? ""} onSaved={onSaved} />}
    </div>
  );
}

/* ---------------- jigsaw puzzles ---------------- */

function Puzzles({ v, onSaved }: { v: State; onSaved: (v: State) => void }) {
  const [pic, setPic] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [who, setWho] = useState("");
  const [title, setTitle] = useState("");
  const [days, setDays] = useState<string[]>([]);
  const [msg, setMsg] = useState("");
  const add = async (e: FormEvent) => {
    e.preventDefault();
    setMsg("");
    if (!pic) return setMsg("Choose a picture first.");
    try {
      const before = new Set(v.jigsaw.map((j) => j.id));
      let next = await api<State>("admin/sponsors/jigsaw", { method: "POST", body: { image: pic, title: title || v.sponsors[who]?.name || "", url: v.sponsors[who]?.link ?? "", sponsor: who } });
      const added = next.jigsaw.find((j) => !before.has(j.id));
      if (added && days.length) next = await api<State>(`admin/sponsors/jigsaw/${added.id}`, { method: "PATCH", body: { dates: days } });
      onSaved(next);
      setPic(null);
      setPreview(null);
      setTitle("");
      setDays([]);
      setMsg("Added. It's in Jigsaw's picture list within a minute.");
    } catch (x) {
      setMsg(errText(x));
    }
  };
  const patch = async (id: string, body: Record<string, unknown>) => {
    try {
      onSaved(await api<State>(`admin/sponsors/jigsaw/${id}`, { method: "PATCH", body }));
    } catch (x) {
      setMsg(errText(x));
    }
  };
  return (
    <>
      <p className={`${s.hint} ${s.introHint}`}>
        Sponsor pictures become puzzles: first in Jigsaw&apos;s picture list and mixed into random puzzles, with the caption under the board linked to the sponsor. Add dates to make one the Daily Jigsaw (one sponsor picture a day; embeds keep the normal daily).
      </p>
      <div className={s.spLayout}>
        <form className={`${s.card} ${s.addForm}`} onSubmit={add} aria-label="Add a puzzle">
          <h3 className={s.cardTitle}>Add a puzzle</h3>
          <Drop
            big
            title="Drop a picture or choose one"
            hint="Cropped to 4:3 · PNG, JPG or WebP"
            preview={preview}
            onFile={async (file) => {
              setPreview(URL.createObjectURL(file));
              setPic(await fitPicture(file, 1024, 768));
            }}
          />
          <label className={s.formField}>
            <span>Sponsor</span>
            <select value={who} onChange={(e) => setWho(e.target.value)}>
              <option value="">No sponsor (no link)</option>
              {Object.values(v.sponsors).map((x) => (
                <option key={x.id} value={x.id}>
                  {x.name}
                </option>
              ))}
            </select>
          </label>
          <label className={s.formField}>
            <span>Caption (shown to players)</span>
            <input value={title} maxLength={60} onChange={(e) => setTitle(e.target.value)} placeholder={v.sponsors[who]?.name || "The sponsor's name works"} />
          </label>
          <div className={s.formField}>
            <span>Daily Jigsaw dates (optional)</span>
            <DateTags dates={days} onChange={setDays} />
          </div>
          {msg && <p className={s.msg}>{msg}</p>}
          <button type="submit" className={s.btn} style={{ alignSelf: "flex-start" }}>
            Add puzzle
          </button>
        </form>
        <div className={s.puzzleGrid}>
          {v.jigsaw.map((j) => (
            <PuzzleCard key={j.id} j={j} v={v} onPatch={(body) => patch(j.id, body)} onSaved={onSaved} />
          ))}
          {!v.jigsaw.length && <p className={s.hint}>No sponsor puzzles yet.</p>}
        </div>
      </div>
    </>
  );
}

/** Dates as tags inside one field (× removes), with "Add a date" typed or picked at the end. */
function DateTags({ dates, onChange }: { dates: string[]; onChange: (d: string[]) => void }) {
  const t = today();
  return (
    <div className={s.dateField}>
      {dates
        .filter((d) => d >= t)
        .sort()
        .map((d) => (
          <button key={d} type="button" className={s.dateTag} onClick={() => onChange(dates.filter((x) => x !== d))} aria-label={`Remove ${fmtDay(d)}`}>
            {fmtDay(d)} <span aria-hidden="true">×</span>
          </button>
        ))}
      <input
        type="date"
        min={t}
        value=""
        aria-label="Add a date"
        onChange={(e) => {
          const d = e.target.value;
          if (d && !dates.includes(d)) onChange([...dates, d]);
        }}
      />
    </div>
  );
}

/** One sponsor puzzle: picture, caption, link, its Daily Jigsaw dates, Edit dates and Remove. */
function PuzzleCard({ j, v, onPatch, onSaved }: { j: Jig; v: State; onPatch: (body: Record<string, unknown>) => void; onSaved: (v: State) => void }) {
  const [editing, setEditing] = useState(false);
  const t = today();
  const upcoming = (j.dates ?? []).filter((d) => d >= t).sort();
  const sp = j.sponsor ? v.sponsors[j.sponsor] : undefined;
  const link = j.url || sp?.link || "";
  return (
    <article className={`${s.card} ${s.puzzle}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- sponsor picture served by the API */}
      <img src={art({ key: `jig:${j.id}`, v: j.v })} alt="" />
      <div>
        <span>
          <b className={s.cardTitle}>{j.title}</b>
          <small className={s.hint} style={{ display: "block", marginTop: 4 }}>
            {link ? link.replace(/^https?:\/\//, "").replace(/\/$/, "") : "No link"}
          </small>
        </span>
        {editing ? (
          <DateTags dates={j.dates ?? []} onChange={(dates) => onPatch({ dates })} />
        ) : (
          <span className={s.dateRow}>
            {upcoming.length ? (
              upcoming.map((d) => (
                <span key={d} className={s.dateTag}>
                  Daily {fmtDay(d)}
                </span>
              ))
            ) : (
              <span className={s.dateTag}>In the picture list</span>
            )}
          </span>
        )}
        <span className={s.itemActions}>
          <button type="button" className={s.btnGhost} onClick={() => setEditing(!editing)}>
            {editing ? "Done" : "Edit dates"}
          </button>
          <button
            type="button"
            className={s.btnDanger}
            onClick={async () => {
              if (!window.confirm("Remove this sponsor puzzle?")) return;
              onSaved(await api<State>(`admin/sponsors/jigsaw/${j.id}`, { method: "DELETE" }));
            }}
          >
            Remove
          </button>
        </span>
      </div>
    </article>
  );
}

/* ---------------- report ---------------- */

export type ReportData = { rows: { kind: string; game: string; n: number; people: number }[]; people: number };

const PLACE: Record<string, string> = {
  end: "End card",
  button: "Sponsor button",
  chip: "Top-bar chip",
  spot: "In the game",
  hub: "Daily hub",
  card: "Event card",
  page: "Occasion page",
  box: "14 days of love box",
  puzzle: "Jigsaw puzzle",
  reward: "Sponsored reward",
};
const whereName = (w: string) =>
  ({ daily: "Daily puzzles", event: "Holiday Event", valentine: "Valentine's page", xmas: "Christmas and New Year" })[w] ?? games.find((g) => g.id === w)?.name.en ?? w;

const dayAgo = (n: number) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
const monthSpan = (back: number): [string, string] => {
  const n = new Date();
  const a = new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth() - back, 1));
  const b = new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth() - back + 1, 0));
  return [a.toISOString().slice(0, 10), back ? b.toISOString().slice(0, 10) : today()];
};
const rangeName = (a: string, b: string) => {
  const A = new Date(`${a}T12:00:00Z`);
  const B = new Date(`${b}T12:00:00Z`);
  const mon = (x: Date) => x.toLocaleDateString("en", { month: "short", timeZone: "UTC" });
  if (A.getUTCFullYear() === B.getUTCFullYear() && A.getUTCMonth() === B.getUTCMonth()) return `${A.getUTCDate()}–${B.getUTCDate()} ${mon(B)} ${B.getUTCFullYear()}`;
  return `${fmtDay(a)} – ${fmtDay(b)}`;
};

function Report({ v }: { v: State }) {
  const canExport = useCanExport();
  const list = Object.values(v.sponsors).sort((a, b) => a.name.localeCompare(b.name));
  const [sid, setSid] = useState(list[0]?.id ?? "");
  // the periods to pick: this sponsor's own deal dates first, then the usual ones, then custom
  const periods = useMemo(() => {
    const out: [string, string, string][] = [];
    const seen = new Set<string>();
    for (const d of [...Object.values(v.games), ...Object.values(v.bundles)]) {
      if (!d || d.sponsor !== sid || !d.from) continue;
      const to = d.to && d.to < today() ? d.to : today();
      const k = `${d.from}|${to}`;
      if (seen.has(k) || d.from > today()) continue;
      seen.add(k);
      out.push([k, rangeName(d.from, to), ""]);
    }
    const [tm, tm2] = monthSpan(0);
    const [lm, lm2] = monthSpan(1);
    out.push([`${dayAgo(6)}|${today()}`, "Last 7 days", ""], [`${dayAgo(29)}|${today()}`, "Last 30 days", ""], [`${tm}|${tm2}`, "This month", ""], [`${lm}|${lm2}`, "Last month", ""]);
    return out;
  }, [v, sid]);
  const [pick, setPick] = useState("");
  const [custom, setCustom] = useState<[string, string]>([dayAgo(29), today()]);
  const key = pick === "custom" ? `${custom[0]}|${custom[1]}` : periods.some((p) => p[0] === pick) ? pick : (periods[0]?.[0] ?? "");
  const [from, to] = key.split("|");
  const [d, setD] = useState<ReportData | null>(null);
  const [msg, setMsg] = useState("");
  const load = useCallback(() => {
    if (!sid || !from || !to) return;
    setD(null);
    api<ReportData>(`admin/sponsors/report?s=${sid}&from=${from}&to=${to}`)
      .then(setD)
      .catch(() => setMsg("Could not load the report."));
  }, [sid, from, to]);
  useEffect(load, [load]);
  if (!list.length) return <p className={s.hint}>Add a sponsor first (Per game › Who › New sponsor).</p>;
  const reward = [...Object.values(v.games), ...Object.values(v.bundles)].find((x) => x?.sponsor === sid && x.reward?.on)?.reward?.name;
  return (
    <div className={s.contrib}>
      <div className={`${s.toolbar} ${s.noPrint}`}>
        <select value={sid} onChange={(e) => (setSid(e.target.value), setPick(""))} aria-label="Sponsor">
          {list.map((x) => (
            <option key={x.id} value={x.id}>
              {x.name}
            </option>
          ))}
        </select>
        <select value={pick === "custom" ? "custom" : key} onChange={(e) => setPick(e.target.value)} aria-label="Dates">
          {periods.map(([k, label]) => (
            <option key={k} value={k}>
              {label}
            </option>
          ))}
          <option value="custom">Choose dates…</option>
        </select>
        {pick === "custom" && (
          <>
            <input type="date" value={custom[0]} max={custom[1]} onChange={(e) => setCustom([e.target.value, custom[1]])} aria-label="From" />
            <input type="date" value={custom[1]} min={custom[0]} onChange={(e) => setCustom([custom[0], e.target.value])} aria-label="Until" />
          </>
        )}
        {/* taking the numbers out (PDF, share link) needs the "export" permission; the API checks the link too */}
        {canExport && (
        <span className={s.itemActions} style={{ marginLeft: "auto" }}>
          <button
            type="button"
            className={s.btnGhost}
            onClick={async () => {
              try {
                const r = await api<{ token: string }>(`admin/sponsors/report?s=${sid}&from=${from}&to=${to}&link=1`);
                const link = `${location.origin}/sponsor-report/?t=${encodeURIComponent(r.token)}`;
                await navigator.clipboard?.writeText(link);
                setMsg("Link copied. Anyone with it sees these numbers (no player details), for these dates.");
              } catch {
                setMsg("Couldn't make the link.");
              }
            }}
          >
            Copy share link
          </button>
          <button type="button" className={s.btn} onClick={() => window.print()}>
            Download PDF
          </button>
        </span>
        )}
      </div>
      {msg && <p className={`${s.msg} ${s.noPrint}`}>{msg}</p>}
      <ReportView name={v.sponsors[sid]?.name ?? ""} from={from} to={to} d={d} reward={reward} printHead />
    </div>
  );
}

/** The report itself (also used by the public share page). */
export function ReportView({ name, from, to, d, logo, reward, printHead }: { name: string; from: string; to: string; d: ReportData | null; logo?: ReactNode; reward?: string; printHead?: boolean }) {
  const sum = (k: string) => (d?.rows ?? []).filter((r) => r.kind === k).reduce((a, r) => a + r.n, 0);
  const seen = sum("sv");
  const clicks = sum("sc");
  const unlocked = sum("sr");
  const worn = (d?.rows ?? []).filter((r) => r.kind === "sw").reduce((a, r) => a + r.people, 0);
  const endSeen = (d?.rows ?? []).filter((r) => r.kind === "sv" && r.game.split(":")[1] === "end").reduce((a, r) => a + r.n, 0);
  const endClicks = (d?.rows ?? []).filter((r) => r.kind === "sc" && r.game.split(":")[1] === "end").reduce((a, r) => a + r.n, 0);
  // one row per placement and where: seen, people, clicks
  const byKey = new Map<string, { place: string; where: string; seen: number; people: number; clicks: number }>();
  for (const r of d?.rows ?? []) {
    const [, place, where] = r.game.split(":");
    if (r.kind !== "sv" && r.kind !== "sc") continue;
    const k = `${place}:${where}`;
    const row = byKey.get(k) ?? { place, where, seen: 0, people: 0, clicks: 0 };
    if (r.kind === "sv") {
      row.seen += r.n;
      row.people += r.people;
    } else row.clicks += r.n;
    byKey.set(k, row);
  }
  const rows = [...byKey.values()].sort((a, b) => b.seen - a.seen);
  const places = [...new Set(rows.filter((r) => r.seen).map((r) => (PLACE[r.place] ?? r.place).toLowerCase()))].slice(0, 4).join(", ");
  const f = (n: number) => n.toLocaleString("en");
  return (
    <div className={s.report}>
      <div className={printHead ? `${s.reportHead} ${s.printOnly}` : s.reportHead}>
        {logo}
        <div>
          <h2>{name}</h2>
          <p className={s.hint}>{from && to ? rangeName(from, to) : ""}</p>
        </div>
      </div>
      <p className={s.reportNote}>
        Real people only, counted the same way as GameLake&apos;s own numbers: no bots, no data-centre traffic, no staff. One person seeing the end card five times
        counts as five views and one person.
      </p>
      <section className={s.reportKpis} aria-label="Key numbers">
        <div className={s.card}>
          <span className={s.kcap}>People reached</span>
          <b>{d ? f(d.people) : "–"}</b>
        </div>
        <div className={s.card}>
          <span className={s.kcap}>Times seen</span>
          <b>{d ? f(seen) : "–"}</b>
          {places && <small>{places}</small>}
        </div>
        <div className={s.card}>
          <span className={s.kcap}>Clicks to the sponsor</span>
          <b>{d ? f(clicks) : "–"}</b>
          {endSeen > 0 && <small>{((endClicks / endSeen) * 100).toFixed(1)}% of end-card views</small>}
        </div>
        <div className={s.card}>
          <span className={s.kcap}>Reward unlocked</span>
          <b>{d ? f(unlocked) : "–"}</b>
          {d && unlocked > 0 && <small>{reward ? `${reward} · ` : ""}{f(worn)} wearing it</small>}
        </div>
      </section>
      <section className={`${s.card} ${s.reportTable}`} aria-label="By placement">
        <table>
          <thead>
            <tr>
              <th scope="col">PLACEMENT</th>
              <th scope="col">WHERE</th>
              <th scope="col">SEEN</th>
              <th scope="col">PEOPLE</th>
              <th scope="col">CLICKS</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={`${r.place}:${r.where}`}>
                <th scope="row">{(r.place === "spot" && SPOTS[r.where]) || PLACE[r.place] || r.place}</th>
                <td>{whereName(r.where)}</td>
                <td>{f(r.seen)}</td>
                <td>{f(r.people)}</td>
                <td>{r.place === "spot" || r.place === "reward" ? "–" : f(r.clicks)}</td>
              </tr>
            ))}
            {d && !rows.length && (
              <tr>
                <td colSpan={5} className={s.dim}>
                  Nothing counted in these dates yet.
                </td>
              </tr>
            )}
            {!d && (
              <tr>
                <td colSpan={5} className={s.dim}>
                  Loading…
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}

/* ---------------- the Advertise page ---------------- */

type AdvState = { on: boolean; floor: number; raw: AdvertiseData & { players: number }; shown: AdvertiseData };
const advNames: GameNames = Object.fromEntries(games.map((g) => [g.id, { n: g.name.en, c: coverUrl(g.art) }]));

/** The public /advertise/ page: its switch, what its numbers are now and a preview of exactly what visitors would see. */
function AdvertiseAdmin() {
  const [d, setD] = useState<AdvState | null>(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    api<AdvState>("admin/sponsors/advertise")
      .then(setD)
      .catch(() => setErr("Could not load the page's numbers. Check your connection and reload."));
  }, []);
  const flip = async (on: boolean) => {
    setBusy(true);
    try {
      setD(await api<AdvState>("admin/sponsors/advertise", { method: "PUT", body: { on } }));
    } catch {
      setErr("Could not save. Try again.");
    }
    setBusy(false);
  };
  if (err) return <p className={s.hint}>{err}</p>;
  if (!d) return <p className={s.hint}>Loading…</p>;
  const short = d.floor - d.raw.players;
  return (
    <>
      <section className={s.card} aria-label="Advertise page switch">
        <SwitchRow
          title="Show the Advertise page"
          hint={
            d.on
              ? "On: gamelake.com/advertise/ is live and linked in the footer."
              : "Off: the page answers \"not found\" and isn't linked anywhere. Only you see the preview below."
          }
          on={d.on}
          onChange={flip}
          disabled={busy}
        />
        <p className={s.hint} style={{ marginTop: 12 }}>
          {d.raw.players >= d.floor
            ? `Audience numbers are showing: ${d.raw.players.toLocaleString("en")} real players in the last 30 days (the page needs ${d.floor.toLocaleString("en")}). Big numbers are rounded down.`
            : `Audience numbers stay hidden until ${d.floor.toLocaleString("en")} real players a month: ${d.raw.players.toLocaleString("en")} now, ${short.toLocaleString("en")} to go. Until then the page shows only the spots and the contact form.`}
        </p>
        {d.on && (
          // eslint-disable-next-line @next/next/no-html-link-for-pages -- opens the live page in a new tab
          <a className={s.btnGhost} href="/advertise/" target="_blank" rel="noopener" style={{ marginTop: 8 }}>
            Open the live page
          </a>
        )}
      </section>
      <section className={s.card} aria-label="Preview">
        <h3 className={s.cardTitle}>Preview: exactly what visitors {d.on ? "see" : "would see"}</h3>
        <div className={s.advPreview}>
          <AdvertiseBody data={d.shown} names={advNames} preview />
        </div>
      </section>
    </>
  );
}
