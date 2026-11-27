"use client";

import { useEffect, useMemo, useState } from "react";
import { ApiError, api } from "@/lib/account";
import {
  AUTHOR_LIMITS,
  TRANSLATION_LOCALES,
  authorIdFor,
  authorPath,
  cleanUrl,
  emptyCredit,
  isEmptyCredit,
  peopleIn,
  type Author,
  type AuthorsData,
  type Credit,
  type TranslationLocale,
} from "@/lib/authorsData";
import { PROFILE_NAMES, ProfileIcon, type ProfileKind } from "../ProfileIcons";
import { Drop } from "./Controls";
import x from "./seo.module.css";
import s from "../admin.module.css";

/**
 * Admin › Authors (perm "seo"): the people behind the guides. Each one gets a page on GameLake (/authors/<id>/) with their
 * photo, short bio and links (their website and LinkedIn as schema.org sameAs); every byline links to that page. Below the
 * form: every guide with the people on it and what each did (wrote, reviewed, edited, translated into a language), by its
 * English slug, and the default for guides with nobody named. Saved in D1 (server/authors.ts); the site rebuilds by itself to show it.
 */
type GuideRow = { s: string; t: string; g: string; n: number; l: string[] };

const blankAuthor = (): Author => ({ name: "", role: "", bio: "", photo: "", links: { website: "", linkedin: "", x: "", other: [] }, knows: [] });
const ERR: Record<string, string> = { need_one_author: "Keep at least one author.", bad_image: "That picture couldn't be used (PNG, JPG or WebP)." };
const errText = (e: unknown) => (e instanceof ApiError && ERR[e.code]) || "Couldn't save. Check your connection.";
const initials = (n: string) =>
  n
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("") || "?";

/** Crop to a square in the middle and shrink to 400 × 400 WebP: small, sharp on any screen. */
async function squarePhoto(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((res, rej) => {
      const i = new Image();
      i.onload = () => res(i);
      i.onerror = rej;
      i.src = url;
    });
    const side = Math.min(img.width, img.height);
    const c = document.createElement("canvas");
    c.width = c.height = 400;
    c.getContext("2d")!.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 400, 400);
    const webp = c.toDataURL("image/webp", 0.86);
    return webp.startsWith("data:image/webp") ? webp : c.toDataURL("image/jpeg", 0.86);
  } finally {
    URL.revokeObjectURL(url);
  }
}

function Face({ a, big }: { a: Author; big?: boolean }) {
  return (
    <span className={big ? x.faceBig : x.face} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- the person's photo from the API */}
      {a.photo ? <img src={a.photo} alt="" /> : initials(a.name)}
    </span>
  );
}

function linkProblem(v: string, host?: RegExp): string {
  if (!v) return "";
  return cleanUrl(v, host) ? "" : host ? "Paste the whole https:// address of the profile." : "Paste the whole https:// address.";
}

/** What someone did on a guide. "translated" also needs the language it was translated into. */
type RoleKey = "written" | "reviewed" | "edited" | "translated";
type CreditRow = { id: string; role: RoleKey; lang?: TranslationLocale };
const ROLE_LABEL: Record<RoleKey, string> = { written: "Wrote", reviewed: "Reviewed", edited: "Edited", translated: "Translated" };
const BYLINE: Record<RoleKey, string> = { written: "Written by", reviewed: "Reviewed by", edited: "Edited by", translated: "Translated by" };
const LANG: Record<TranslationLocale, string> = {
  es: "Spanish", pt: "Portuguese", tr: "Turkish", fr: "French", de: "German", it: "Italian", pl: "Polish", nl: "Dutch", sv: "Swedish", ja: "Japanese", ko: "Korean",
};

function rowsOf(c: Credit): CreditRow[] {
  const out: CreditRow[] = [];
  for (const role of ["written", "reviewed", "edited"] as const) for (const id of c[role]) out.push({ id, role });
  for (const lang of TRANSLATION_LOCALES) for (const id of c.translated[lang] ?? []) out.push({ id, role: "translated", lang });
  return out;
}

function creditOfRows(rows: CreditRow[], langs?: readonly string[]): Credit {
  const c = emptyCredit();
  const add = (list: string[], id: string) => {
    if (!list.includes(id) && list.length < AUTHOR_LIMITS.perGuide) list.push(id);
  };
  for (const r of rows) {
    if (r.role !== "translated") add(c[r.role], r.id);
    else if (r.lang && (!langs || langs.includes(r.lang))) add((c.translated[r.lang] ??= []), r.id);
  }
  return c;
}

/** "Written by A · Reviewed by B · Translated by C (TR)": the credit as the byline reads. */
function creditLine(c: Credit, nameOf: (id: string) => string): string {
  const parts = (["written", "reviewed", "edited"] as const).filter((k) => c[k].length).map((k) => `${BYLINE[k]} ${c[k].map(nameOf).join(", ")}`);
  const tr = TRANSLATION_LOCALES.filter((l) => c.translated[l]?.length).map((l) => `${c.translated[l]!.map(nameOf).join(", ")} (${l.toUpperCase()})`);
  if (tr.length) parts.push(`Translated by ${tr.join(", ")}`);
  return parts.join(" · ");
}

/**
 * The people on a guide (or on the default, or on many picked guides): one row per person and role, with the role as a
 * row of buttons and, for a translator, the language. Add someone with the picker at the bottom.
 */
function CreditEditor({
  people,
  initial,
  onChange,
  langs,
}: {
  people: Record<string, Author>;
  /** The rows to start from; the editor keeps its own order after that (give it a key per guide). */
  initial: CreditRow[];
  onChange: (r: CreditRow[]) => void;
  /** The languages the guide exists in (translators can only be named for those); all of them when not given. */
  langs?: readonly string[];
}) {
  const choices = (langs ?? TRANSLATION_LOCALES).filter((l): l is TranslationLocale => (TRANSLATION_LOCALES as readonly string[]).includes(l));
  const [rows, setRows] = useState(initial);
  const update = (r: CreditRow[]) => {
    setRows(r);
    onChange(r);
  };
  const set = (i: number, r: Partial<CreditRow>) => update(rows.map((x, j) => (j === i ? { ...x, ...r } : x)));
  /** A person added again gets a role they don't have on this guide yet. */
  const add = (id: string) => {
    const mine = rows.filter((r) => r.id === id);
    const role = (["written", "reviewed", "edited"] as const).find((k) => !mine.some((r) => r.role === k));
    const lang = choices.find((l) => !mine.some((r) => r.role === "translated" && r.lang === l));
    if (role) update([...rows, { id, role }]);
    else if (lang) update([...rows, { id, role: "translated", lang }]);
  };
  return (
    <div className={x.creditRows}>
      {rows.length === 0 && <p className={s.muted}>Nobody named yet.</p>}
      {rows.map((r, i) => {
        const p = people[r.id];
        if (!p) return null;
        return (
          <div key={i} className={x.creditRow}>
            <span className={x.who}>
              <Face a={p} />
              {p.name}
            </span>
            <span className={x.roles} role="radiogroup" aria-label={`What ${p.name} did`}>
              {(Object.keys(ROLE_LABEL) as RoleKey[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  role="radio"
                  aria-checked={r.role === k}
                  className={x.chip}
                  disabled={k === "translated" && !choices.length}
                  onClick={() => set(i, { role: k, lang: k === "translated" ? (r.lang ?? choices[0]) : undefined })}
                >
                  {ROLE_LABEL[k]}
                </button>
              ))}
            </span>
            {r.role === "translated" && (
              <select className={x.langPick} aria-label="Into which language" value={r.lang ?? ""} onChange={(e) => set(i, { lang: e.target.value as TranslationLocale })}>
                {choices.map((l) => (
                  <option key={l} value={l}>
                    {LANG[l]}
                  </option>
                ))}
              </select>
            )}
            <button type="button" className={x.remove} aria-label={`Take ${p.name} off`} onClick={() => update(rows.filter((_, j) => j !== i))}>
              ×
            </button>
          </div>
        );
      })}
      <select
        className={x.addPick}
        aria-label="Add a person"
        value=""
        onChange={(e) => {
          if (e.target.value) add(e.target.value);
        }}
      >
        <option value="">+ Add a person…</option>
        {Object.entries(people).map(([id, p]) => (
          <option key={id} value={id}>
            {p.name}
          </option>
        ))}
      </select>
    </div>
  );
}

const LINK_FIELDS: { k: "website" | "linkedin" | "x"; ph: string; host?: RegExp; fix: string }[] = [
  { k: "website", ph: "https://…", fix: "a full website address" },
  { k: "linkedin", ph: "https://www.linkedin.com/in/…", host: /(^|\.)linkedin\.com$/, fix: "a LinkedIn address on linkedin.com" },
  { k: "x", ph: "https://x.com/…", host: /(^|\.)(x|twitter)\.com$/, fix: "an X address on x.com" },
];

/** A link field with the network's icon in front instead of a word. */
function LinkField({ kind, value, placeholder, problem, onChange }: { kind: ProfileKind; value: string; placeholder: string; problem: string; onChange: (v: string) => void }) {
  return (
    <label className={x.linkField}>
      <span className={x.linkIcon} title={PROFILE_NAMES[kind]} data-on={value ? "" : undefined}>
        <ProfileIcon kind={kind} />
      </span>
      <input type="url" aria-label={PROFILE_NAMES[kind]} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      {problem && <small>{problem}</small>}
    </label>
  );
}

/** Which links a person has, as small icons (the people list). */
function LinkDots({ a }: { a: Author }) {
  const kinds: ProfileKind[] = [...(["website", "linkedin", "x"] as const).filter((k) => a.links[k]), ...(a.links.other.length ? (["other"] as const) : [])];
  if (!kinds.length) return null;
  return (
    <span className={x.dots} aria-label={kinds.map((k) => PROFILE_NAMES[k]).join(", ")}>
      {kinds.map((k) => (
        <ProfileIcon key={k} kind={k} size={13} />
      ))}
    </span>
  );
}

export function AuthorsPanel() {
  const [data, setData] = useState<AuthorsData | null>(null);
  const [saved, setSaved] = useState("");
  const [sel, setSel] = useState<string>("");
  const [draftId, setDraftId] = useState<string | null>(null);
  const [guides, setGuides] = useState<GuideRow[]>([]);
  const [q, setQ] = useState("");
  const [game, setGame] = useState("");
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [bulk, setBulk] = useState<CreditRow[]>([]);
  const [open, setOpen] = useState<string>("");
  /** Bumped when a person is removed, so every open editor starts again without them. */
  const [rev, setRev] = useState(0);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    api<{ data: AuthorsData }>("admin/authors")
      .then((r) => {
        setData(r.data);
        setSaved(JSON.stringify(r.data));
        setSel(Object.keys(r.data.people)[0] ?? "");
      })
      .catch(() => setErr("Couldn't load the authors."));
    fetch("/admin/guides.json", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : []))
      .then((g: GuideRow[]) => setGuides(Array.isArray(g) ? g : []))
      .catch(() => setGuides([]));
  }, []);

  const changed = data ? JSON.stringify(data) !== saved : false;
  const games = useMemo(() => [...new Set(guides.map((g) => g.g))], [guides]);
  const shown = useMemo(() => {
    const t = q.trim().toLowerCase();
    return guides.filter((g) => (!game || g.g === game) && (!t || g.t.toLowerCase().includes(t) || g.s.includes(t)));
  }, [guides, q, game]);

  if (!data) return <div className={s.card}>{err ? <p className={x.err}>{err}</p> : <p className={s.muted}>Loading…</p>}</div>;

  const people = data.people;
  const id = draftId ?? sel;
  const a: Author = people[id] ?? blankAuthor();
  const isNew = draftId !== null;
  const setA = (p: Partial<Author>) => setData((d) => (d ? { ...d, people: { ...d.people, [id]: { ...a, ...p } } } : d));
  const setLink = (k: "website" | "linkedin" | "x", v: string) => setA({ links: { ...a.links, [k]: v } });
  const creditOf = (slug: string) => data.credits[slug] ?? null;
  const nameOf = (i: string) => people[i]?.name ?? i;

  const startNew = () => {
    setDraftId("");
    setMsg("");
  };
  const confirmNewName = (name: string) => {
    // a new author's id comes from their name once, then never changes (it's the page address)
    const base = authorIdFor(name) || "author";
    let nid = base;
    for (let i = 2; people[nid]; i++) nid = `${base}-${i}`;
    setData((d) => (d ? { ...d, people: { ...d.people, [nid]: { ...blankAuthor(), name } } } : d));
    setDraftId(null);
    setSel(nid);
  };
  const remove = () => {
    if (Object.keys(people).length <= 1) return setErr("Keep at least one author.");
    if (!window.confirm(`Remove ${a.name}? Their page goes and their bylines fall back to the default.`)) return;
    setData((d) => {
      if (!d) return d;
      const { [id]: _gone, ...rest } = d.people;
      void _gone;
      const strip = (c: Credit): Credit => creditOfRows(rowsOf(c).filter((r) => r.id !== id));
      const credits = Object.fromEntries(Object.entries(d.credits).map(([k, c]) => [k, strip(c)] as const).filter(([, c]) => !isEmptyCredit(c)));
      return { ...d, people: rest, defaults: strip(d.defaults), credits };
    });
    setSel(Object.keys(people).find((k) => k !== id) ?? "");
    setRev((n) => n + 1);
  };
  const uploadPhoto = async (f: File) => {
    if (!id) return;
    setBusy(true);
    setErr("");
    try {
      const image = await squarePhoto(f);
      const r = await api<{ photo: string }>("admin/authors/photo", { method: "POST", body: { id, image } });
      setA({ photo: r.photo });
    } catch (e) {
      setErr(errText(e));
    } finally {
      setBusy(false);
    }
  };
  const langsOf = (slug: string) => guides.find((g) => g.s === slug)?.l ?? [];
  /** A guide's own credit; empty = it uses the default. */
  const setCredit = (slug: string, rows: CreditRow[]) =>
    setData((d) => {
      if (!d) return d;
      const credits = { ...d.credits };
      const c = creditOfRows(rows, langsOf(slug));
      if (isEmptyCredit(c)) delete credits[slug];
      else credits[slug] = c;
      return { ...d, credits };
    });
  const applyBulk = (clear = false) => {
    if (!picked.size) return;
    for (const slug of picked) setCredit(slug, clear ? [] : bulk);
    setPicked(new Set());
  };
  const problems = [
    !a.name.trim() && "a name",
    ...LINK_FIELDS.map((f) => linkProblem(a.links[f.k], f.host) && f.fix),
  ].filter(Boolean);
  const save = () => {
    setBusy(true);
    setMsg("");
    setErr("");
    api<{ data: AuthorsData }>("admin/authors", { method: "PUT", body: { data } })
      .then((r) => {
        setData(r.data);
        setSaved(JSON.stringify(r.data));
        setMsg("Saved. The site rebuilds by itself within about 20 minutes; then the pages and bylines show it.");
      })
      .catch((e) => setErr(errText(e)))
      .finally(() => setBusy(false));
  };

  return (
    <div className={x.page}>
      <p className={x.note}>
        Bylines on every guide link to the author&apos;s page on GameLake (gamelake.com/authors/…). Their website, LinkedIn and X go on that page as links Google reads as
        the same person (sameAs): readers and the link value stay on GameLake, and Google can still tie the person to their profiles.
      </p>
      <div className={x.authors}>
        <section className={s.card}>
          <h2>People</h2>
          <ul className={x.people}>
            {Object.entries(people).map(([pid, p]) => {
              const n = Object.values(data.credits).filter((c) => peopleIn(c).includes(pid)).length;
              const dflt = peopleIn(data.defaults).includes(pid);
              return (
                <li key={pid}>
                  <button type="button" className={x.person} aria-current={!isNew && pid === sel} onClick={() => {
                      setDraftId(null);
                      setSel(pid);
                    }}>
                    <Face a={p} />
                    <span>
                      {p.name}
                      <LinkDots a={p} />
                      <small>{dflt ? "Default for unassigned guides" : `${n} ${n === 1 ? "guide" : "guides"}`}</small>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className={x.actions} style={{ marginTop: 12 }}>
            <button type="button" className={s.btnGhost} onClick={startNew} disabled={Object.keys(people).length >= AUTHOR_LIMITS.people}>
              Add an author
            </button>
          </div>
        </section>

        <section className={s.card}>
          {isNew ? (
            <form
              className={x.form}
              onSubmit={(e) => {
                e.preventDefault();
                const n = new FormData(e.currentTarget).get("name");
                if (typeof n === "string" && n.trim()) confirmNewName(n.trim());
              }}
            >
              <h2>New author</h2>
              <label className={x.field}>
                Full name
                <input name="name" autoFocus maxLength={AUTHOR_LIMITS.name} required />
                <small>Their page address comes from the name and stays the same afterwards.</small>
              </label>
              <div className={x.actions}>
                <button type="submit" className={s.btn}>
                  Add
                </button>
                <button type="button" className={s.btnGhost} onClick={() => setDraftId(null)}>
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            people[id] && (
              <div className={x.form}>
                <div className={x.photoRow}>
                  <Face a={a} big />
                  <div>
                    <h2 style={{ margin: 0 }}>{a.name || "Author"}</h2>
                    <p className={s.muted}>
                      Page:{" "}
                      <a href={authorPath(id)} target="_blank" rel="noopener">
                        gamelake.com{authorPath(id)}
                      </a>
                    </p>
                  </div>
                </div>
                <div className={x.row2}>
                  <label className={x.field}>
                    Name
                    <input value={a.name} maxLength={AUTHOR_LIMITS.name} onChange={(e) => setA({ name: e.target.value })} />
                  </label>
                  <label className={x.field}>
                    Title (the line under their name)
                    <input value={a.role} maxLength={AUTHOR_LIMITS.role} placeholder="Chess coach, card game writer…" onChange={(e) => setA({ role: e.target.value })} />
                    <small>Their job or what they&apos;re known for. What they did on each guide is set below, under Guides.</small>
                  </label>
                </div>
                <label className={x.field}>
                  Short bio
                  <textarea rows={5} value={a.bio} maxLength={AUTHOR_LIMITS.bio} onChange={(e) => setA({ bio: e.target.value })} />
                  <small>
                    {a.bio.length}/{AUTHOR_LIMITS.bio}. What they know about the games they write on, in their own words: experience counts more than titles.
                  </small>
                </label>
                <Drop title="Photo: drop one or choose" hint="A clear face; cropped to a square" preview={a.photo || null} onFile={uploadPhoto} />
                {a.photo && (
                  <div className={x.actions}>
                    <button type="button" className={s.btnDanger} onClick={() => setA({ photo: "" })}>
                      Remove photo
                    </button>
                  </div>
                )}
                <div className={x.field}>
                  Links
                  <div className={x.links}>
                    {LINK_FIELDS.map((f) => (
                      <LinkField key={f.k} kind={f.k} value={a.links[f.k]} placeholder={f.ph} problem={linkProblem(a.links[f.k], f.host)} onChange={(v) => setLink(f.k, v)} />
                    ))}
                    <label className={x.linkField}>
                      <span className={x.linkIcon} title="Other profiles" data-on={a.links.other.length ? "" : undefined}>
                        <ProfileIcon kind="other" />
                      </span>
                      <input
                        aria-label="Other profiles"
                        value={a.links.other.join(" ")}
                        placeholder="Other profiles: https://… https://…"
                        onChange={(e) => setA({ links: { ...a.links, other: e.target.value.split(/\s+/).filter(Boolean).slice(0, AUTHOR_LIMITS.other) } })}
                      />
                    </label>
                  </div>
                  <small>Shown as icons on their page. Other profiles: up to {AUTHOR_LIMITS.other}, separated by spaces (a chess.com profile, a YouTube channel…).</small>
                </div>
                <label className={x.field}>
                  Knows about
                  <input
                    value={a.knows.join(", ")}
                    placeholder="Chess openings, Card games, Word puzzles"
                    onChange={(e) =>
                      setA({
                        knows: e.target.value
                          .split(",")
                          .map((k) => k.trimStart())
                          .slice(0, AUTHOR_LIMITS.knows),
                      })
                    }
                  />
                  <small>A few subjects, separated by commas.</small>
                </label>
                <div className={x.actions}>
                  <button type="button" className={s.btnDanger} onClick={remove}>
                    Remove {a.name || "author"}
                  </button>
                </div>
              </div>
            )
          )}
        </section>
      </div>

      <section className={s.card}>
        <h2>Guides: who wrote, reviewed and translated them</h2>
        <p className={s.muted}>
          Open a guide to name its people and what each one did. Translators are named per language and only show on that language&apos;s page. A guide with nobody named uses the default.
        </p>
        <details className={x.defaults}>
          <summary>
            <b>Default for guides with nobody named</b>
            <span className={x.credit}>{isEmptyCredit(data.defaults) ? "By the GameLake team" : creditLine(data.defaults, nameOf)}</span>
          </summary>
          <CreditEditor key={`d${saved.length}-${rev}`} people={people} initial={rowsOf(data.defaults)} onChange={(r) => setData((d) => (d ? { ...d, defaults: creditOfRows(r) } : d))} />
        </details>
        <div className={x.guideTools}>
          <label className={x.field}>
            Search
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Title or slug" />
          </label>
          <label className={x.field}>
            Game
            <select value={game} onChange={(e) => setGame(e.target.value)}>
              <option value="">All games</option>
              {games.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </label>
          <button type="button" className={s.btnGhost} onClick={() => setPicked(new Set(shown.map((g) => g.s)))} disabled={!shown.length}>
            Pick all {shown.length}
          </button>
          <button type="button" className={s.btnGhost} onClick={() => setPicked(new Set())} disabled={!picked.size}>
            Clear
          </button>
        </div>
        {picked.size > 0 && (
          <div className={x.bulk}>
            <b>
              Same people on {picked.size} picked {picked.size === 1 ? "guide" : "guides"}
            </b>
            <CreditEditor key={`b${picked.size}-${rev}`} people={people} initial={bulk} onChange={setBulk} />
            <div className={x.actions}>
              <button type="button" className={s.btn} disabled={!bulk.length} onClick={() => applyBulk()}>
                Apply to {picked.size} {picked.size === 1 ? "guide" : "guides"}
              </button>
              <button type="button" className={s.btnGhost} onClick={() => applyBulk(true)}>
                Back to the default
              </button>
            </div>
          </div>
        )}
        <ul className={x.guides}>
          {shown.map((g) => {
            const c = creditOf(g.s);
            const isOpen = open === g.s;
            return (
              <li key={g.s} className={x.guide} data-open={isOpen ? "" : undefined}>
                <div className={x.guideHead}>
                  <input
                    type="checkbox"
                    aria-label={`Pick ${g.t}`}
                    checked={picked.has(g.s)}
                    onChange={(e) =>
                      setPicked((p) => {
                        const n = new Set(p);
                        if (e.target.checked) n.add(g.s);
                        else n.delete(g.s);
                        return n;
                      })
                    }
                  />
                  <button type="button" className={x.guideOpen} aria-expanded={isOpen} onClick={() => setOpen(isOpen ? "" : g.s)}>
                    <span>
                      {g.t}
                      <small>
                        {g.g} · {g.n} {g.n === 1 ? "language" : "languages"}
                      </small>
                    </span>
                    <span className={x.credit}>{c ? creditLine(c, nameOf) : <em>Default</em>}</span>
                  </button>
                </div>
                {isOpen && (
                  <div className={x.guideBody}>
                    <CreditEditor key={`${g.s}-${rev}`} people={people} initial={c ? rowsOf(c) : []} langs={g.l} onChange={(r) => setCredit(g.s, r)} />
                    {!c && <p className={s.muted}>Nobody named, so the byline uses the default: {isEmptyCredit(data.defaults) ? "By the GameLake team" : creditLine(data.defaults, nameOf)}.</p>}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <div className={x.bar}>
        {msg && <p className={x.msg}>{msg}</p>}
        {err && <p className={x.err}>{err}</p>}
        {problems.length > 0 && <p className={x.err}>Still needed: {problems.join(", ")}.</p>}
        <button type="button" className={s.btn} disabled={!changed || busy || problems.length > 0} onClick={save}>
          {changed ? "Save changes" : "Saved"}
        </button>
      </div>
    </div>
  );
}
