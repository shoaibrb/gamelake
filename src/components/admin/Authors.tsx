"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ApiError, api } from "@/lib/account";
import { localeNames, locales, type Locale } from "@/lib/i18n";
import { guideStrings, listFormat } from "@/lib/guideStrings";
import { useSwipeDown } from "@/lib/useSwipeDown";
import {
  AUTHOR_LIMITS,
  authorIdFor,
  authorPath,
  cleanUrl,
  emptyCredit,
  isEmptyCredit,
  peopleIn,
  type Author,
  type AuthorsData,
  type Credit,
  type Role,
  type TranslationLocale,
} from "@/lib/authorsData";
import { ProfileIcon, type ProfileKind } from "../ProfileIcons";
import x from "./authors.module.css";

/**
 * Admin › Authors (perm "seo"), built to Shoaib's approved mockup (canvas "Admin › Authors", 27 Nov 2026).
 * People: each person's page on GameLake (/authors/<id>/), photo, bio, links (sameAs) and subjects.
 * Guides: one language at a time (the language tiles), 25 a page; a guide opens to its people: who wrote, reviewed or
 * edited it (every language) and who translated this language's page. Several picked guides take a person at once.
 * Saved in D1 (server/authors.ts); the site rebuilds by itself to show it.
 */
type GuideRow = { s: string; g: string; t: Partial<Record<Locale, string>> };
type Show = "all" | "none" | "some";
type Tab = "people" | "guides";
type SharedRow = { id: string; role: Role };

const PER_PAGE = 25;
const ROLE_LABEL: Record<Role, string> = { written: "Wrote", reviewed: "Reviewed", edited: "Edited" };
const ROLE_COUNT: Record<Role | "translated", string> = { written: "written", reviewed: "reviewed", edited: "edited", translated: "translated" };
const ROLE_PERSON: Record<Role | "translated", string> = { written: "writer", reviewed: "reviewer", edited: "editor", translated: "translator" };
const BYLINE: Record<Role, string> = { written: "Written by", reviewed: "Reviewed by", edited: "Edited by" };
/** English names of the page languages ("Translated into Spanish"). */
const LANG_EN: Record<Locale, string> = {
  en: "English", es: "Spanish", pt: "Portuguese", tr: "Turkish", fr: "French", de: "German", pl: "Polish", it: "Italian", nl: "Dutch", sv: "Swedish", ja: "Japanese", ko: "Korean",
};
const FACE_COLOURS = ["#3d7fbf", "#8a5cd6", "#c46a2b", "#2f8f83", "#b8456b", "#5f7f2a", "#6b6fd1", "#a35a2a"];
const ERR: Record<string, string> = { need_one_author: "Keep at least one author.", bad_image: "That picture couldn't be used (PNG, JPG or WebP)." };
const errText = (e: unknown) => (e instanceof ApiError && ERR[e.code]) || "Couldn't save. Check your connection.";

const blankAuthor = (): Author => ({ name: "", role: "", bio: "", photo: "", links: { website: "", linkedin: "", x: "", other: [] }, knows: [] });
const initials = (n: string) =>
  n
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("") || "?";
const colourOf = (id: string) => FACE_COLOURS[[...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % FACE_COLOURS.length];
const isTr = (l: Locale): l is TranslationLocale => l !== "en";
const copyCredit = (c: Credit): Credit => ({ written: [...c.written], reviewed: [...c.reviewed], edited: [...c.edited], translated: Object.fromEntries(Object.entries(c.translated).map(([k, v]) => [k, [...(v ?? [])]])) });
/** Anyone named on this guide for this language: the shared roles, or a translator of this page. */
const namedIn = (c: Credit | undefined, l: Locale) => !!c && (c.written.length > 0 || c.reviewed.length > 0 || c.edited.length > 0 || (isTr(l) && !!c.translated[l]?.length));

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

function useNarrow(px = 760) {
  const [n, setN] = useState(false);
  useEffect(() => {
    const m = window.matchMedia(`(max-width: ${px}px)`);
    const f = () => setN(m.matches);
    f();
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, [px]);
  return n;
}

function Face({ id, a, size = 32 }: { id: string; a: Author; size?: number }) {
  return (
    <span className={x.face} style={{ width: size, height: size, fontSize: Math.round(size * 0.34), background: colourOf(id) }} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- the person's photo from the API */}
      {a.photo ? <img src={a.photo} alt="" /> : initials(a.name)}
    </span>
  );
}

const linkProblem = (v: string, host?: RegExp) => (!v || cleanUrl(v, host) ? "" : "Paste the whole https:// address.");
const LINKS: { k: "website" | "linkedin" | "x"; ph: string; host?: RegExp; label: string }[] = [
  { k: "website", ph: "https://…", label: "Website" },
  { k: "linkedin", ph: "https://www.linkedin.com/in/…", host: /(^|\.)linkedin\.com$/, label: "LinkedIn" },
  { k: "x", ph: "https://x.com/…", host: /(^|\.)(x|twitter)\.com$/, label: "X" },
];

function LinkField({ kind, label, value, placeholder, problem, onChange }: { kind: ProfileKind; label: string; value: string; placeholder: string; problem: string; onChange: (v: string) => void }) {
  return (
    <div className={x.linkField}>
      <span className={x.ico} title={label} data-on={value ? "" : undefined}>
        <ProfileIcon kind={kind} />
      </span>
      <input className={x.in} type="url" aria-label={label} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      {problem && <small>{problem}</small>}
    </div>
  );
}

/** The byline as that language's page shows it ("Escrito por …"). */
function bylineIn(c: Credit, l: Locale, nameOf: (id: string) => string): string {
  const t = guideStrings[l];
  const names = (ids: string[]) => listFormat(l, ids.map(nameOf));
  const parts = (
    [
      [t.writtenBy, c.written],
      [t.reviewedBy, c.reviewed],
      [t.editedBy, c.edited],
      [t.translatedBy, isTr(l) ? (c.translated[l] ?? []) : []],
    ] as const
  )
    .filter(([, ids]) => ids.length)
    .map(([label, ids]) => `${label} ${names(ids)}`);
  return parts.length ? parts.join(" · ") : t.byTeam;
}

/** The credit in English words for the lists ("Edited by Shoaib Anjum"). */
function creditLine(c: Credit, l: Locale, nameOf: (id: string) => string): string {
  const parts = (["written", "reviewed", "edited"] as const).filter((k) => c[k].length).map((k) => `${BYLINE[k]} ${c[k].map(nameOf).join(", ")}`);
  if (isTr(l) && c.translated[l]?.length) parts.push(`Translated by ${c.translated[l]!.map(nameOf).join(", ")}`);
  return parts.join(" · ") || "By the GameLake team";
}

const sharedRowsOf = (c: Credit): SharedRow[] => (["written", "reviewed", "edited"] as const).flatMap((role) => c[role].map((id) => ({ id, role })));

/**
 * The people on one guide (or on the default): the shared roles in one box, this language's translators in another.
 * Keeps its own rows (give it a key per guide), and reports a whole Credit on every change.
 */
function CreditEditor({
  people,
  start,
  lang,
  onChange,
  sharedTitle = "On every language of this guide",
  defaultNote,
  nameOf,
  stack,
}: {
  people: Record<string, Author>;
  start: Credit;
  lang: Locale;
  onChange: (c: Credit) => void;
  sharedTitle?: string;
  /** Shown while the guide still uses the default. */
  defaultNote?: string;
  nameOf: (id: string) => string;
  /** Phones: the role buttons go under the name. */
  stack?: boolean;
}) {
  const [rows, setRows] = useState<SharedRow[]>(() => sharedRowsOf(start));
  const [tr, setTr] = useState<Credit["translated"]>(() => copyCredit(start).translated);
  const emit = (r: SharedRow[], t: Credit["translated"]) => {
    const c = emptyCredit();
    for (const row of r) if (!c[row.role].includes(row.id) && c[row.role].length < AUTHOR_LIMITS.perGuide) c[row.role].push(row.id);
    c.translated = Object.fromEntries(Object.entries(t).filter(([, v]) => v?.length));
    onChange(c);
  };
  const setShared = (r: SharedRow[]) => {
    setRows(r);
    emit(r, tr);
  };
  const mineTr = isTr(lang) ? (tr[lang] ?? []) : [];
  const setMineTr = (ids: string[]) => {
    if (!isTr(lang)) return;
    const t = { ...tr, [lang]: ids };
    setTr(t);
    emit(rows, t);
  };
  const freeRole = (id: string) => (["written", "reviewed", "edited"] as const).find((k) => !rows.some((r) => r.id === id && r.role === k));
  const ids = Object.keys(people);
  return (
    <div className={x.editor} data-one={isTr(lang) ? undefined : ""}>
      <div className={x.box}>
        <div className={x.boxTitle}>{sharedTitle}</div>
        {defaultNote && <p className={x.boxNote}>{defaultNote}</p>}
        {rows.map((r, i) => {
          const p = people[r.id];
          if (!p) return null;
          return (
            <div key={i} className={x.creditRow} data-stack={stack ? "" : undefined}>
              <span className={x.who}>
                <Face id={r.id} a={p} />
                {p.name}
              </span>
              <span className={x.seg} role="radiogroup" aria-label={`What ${p.name} did`}>
                {(["written", "reviewed", "edited"] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    role="radio"
                    aria-checked={r.role === k}
                    data-role={k}
                    disabled={r.role !== k && rows.some((o, j) => j !== i && o.id === r.id && o.role === k)}
                    onClick={() => setShared(rows.map((o, j) => (j === i ? { ...o, role: k } : o)))}
                  >
                    {ROLE_LABEL[k]}
                  </button>
                ))}
              </span>
              <button type="button" className={x.x} aria-label={`Take ${p.name} off`} onClick={() => setShared(rows.filter((_, j) => j !== i))}>
                ×
              </button>
            </div>
          );
        })}
        <select
          className={x.add}
          aria-label="Add a person"
          value=""
          onChange={(e) => {
            const id = e.target.value;
            const role = id && freeRole(id);
            if (role) setShared([...rows, { id, role }]);
          }}
        >
          <option value="">+ Add a person</option>
          {ids.map((id) => (
            <option key={id} value={id} disabled={!freeRole(id)}>
              {people[id]!.name}
            </option>
          ))}
        </select>
      </div>
      {isTr(lang) && (
        <div className={x.box} data-tr="">
          <div className={x.boxTitle}>Translated into {LANG_EN[lang]} by</div>
          {mineTr.map((id) => {
            const p = people[id];
            if (!p) return null;
            return (
              <div key={id} className={x.creditRow}>
                <span className={x.who}>
                  <Face id={id} a={p} />
                  {p.name}
                </span>
                <button type="button" className={x.x} aria-label={`Take ${p.name} off`} onClick={() => setMineTr(mineTr.filter((o) => o !== id))}>
                  ×
                </button>
              </div>
            );
          })}
          <select
            className={x.add}
            aria-label="Add a translator"
            value=""
            onChange={(e) => {
              const id = e.target.value;
              if (id && !mineTr.includes(id) && mineTr.length < AUTHOR_LIMITS.perGuide) setMineTr([...mineTr, id]);
            }}
          >
            <option value="">+ Add a translator</option>
            {ids.map((id) => (
              <option key={id} value={id} disabled={mineTr.includes(id)}>
                {people[id]!.name}
              </option>
            ))}
          </select>
          {!stack && (
            <p className={x.boxNote}>
              Shows only on the {LANG_EN[lang]} page. Byline there:{" "}
              <span>{bylineIn({ ...emptyCredit(), ...Object.fromEntries((["written", "reviewed", "edited"] as const).map((k) => [k, [...new Set(rows.filter((r) => r.role === k).map((r) => r.id))]])), translated: { [lang]: mineTr } }, lang, nameOf)}</span>
            </p>
          )}
          {stack && <p className={x.boxNote}>Shows only on the {LANG_EN[lang]} page.</p>}
        </div>
      )}
    </div>
  );
}

/** A bottom sheet for one guide on phones (the approved PhoneEdit board). */
function GuideSheet({ kicker, title, onClose, children, foot }: { kicker: string; title: string; onClose: () => void; children: ReactNode; foot: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  useSwipeDown(ref, onClose, true);
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === "Escape" && close.current();
    document.addEventListener("keydown", key);
    const html = document.documentElement;
    const was = html.style.overflow;
    html.style.overflow = "hidden";
    ref.current?.focus();
    return () => {
      document.removeEventListener("keydown", key);
      html.style.overflow = was;
    };
  }, []);
  return createPortal(
    <div className={x.scrim} onClick={onClose}>
      <div ref={ref} className={x.sheet} role="dialog" aria-modal="true" aria-label="People on this guide" tabIndex={-1} onClick={(e) => e.stopPropagation()}>
        <div className={x.grab} aria-hidden="true" />
        <div className={x.sheetHead}>
          <div>
            <div className={x.kicker}>{kicker}</div>
            <h2>{title}</h2>
          </div>
          <button type="button" className={x.close} aria-label="Close" onClick={onClose}>
            ×
          </button>
        </div>
        <div className={x.sheetBody}>{children}</div>
        <div className={x.sheetFoot}>{foot}</div>
      </div>
    </div>,
    document.body,
  );
}

function Chevron({ up, right }: { up?: boolean; right?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
      <path d={right ? "M9 6l6 6-6 6" : up ? "M6 15l6-6 6 6" : "M6 9l6 6 6-6"} />
    </svg>
  );
}

/** Page numbers with gaps: 1 2 3 … 10. */
function pageList(n: number, cur: number): (number | "…")[] {
  const keep = new Set([0, n - 1, cur - 1, cur, cur + 1, ...(cur < 3 ? [1, 2] : []), ...(cur > n - 4 ? [n - 2, n - 3] : [])].filter((p) => p >= 0 && p < n));
  const out: (number | "…")[] = [];
  [...keep].sort((a, b) => a - b).forEach((p, i, all) => {
    if (i && p - all[i - 1]! > 1) out.push("…");
    out.push(p);
  });
  return out;
}

export function AuthorsPanel() {
  const narrow = useNarrow();
  const [data, setData] = useState<AuthorsData | null>(null);
  const [saved, setSaved] = useState("");
  const [guides, setGuides] = useState<GuideRow[]>([]);
  const [tab, setTab] = useState<Tab>("people");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  // people
  const [sel, setSel] = useState("");
  const [pq, setPq] = useState("");
  const [adding, setAdding] = useState(false);
  const [phonePerson, setPhonePerson] = useState(false);
  const [knowDraft, setKnowDraft] = useState("");
  // guides
  const [lang, setLang] = useState<Locale>("en");
  const [q, setQ] = useState("");
  const [game, setGame] = useState("");
  const [show, setShow] = useState<Show>("all");
  const [who, setWho] = useState("");
  const [page, setPage] = useState(0);
  const [open, setOpen] = useState("");
  const [picked, setPicked] = useState<Set<string>>(new Set());
  const [bulkWho, setBulkWho] = useState("");
  const [bulkRole, setBulkRole] = useState<Role | "translated">("written");
  const [editDefault, setEditDefault] = useState(false);
  const [filters, setFilters] = useState(false);
  /** Bumped when credits change from outside an editor (bulk, back to default, a person removed): open editors start again. */
  const [rev, setRev] = useState(0);
  const [head, setHead] = useState<HTMLElement | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => setHead(document.getElementById("admin-head-actions")), []);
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
  useEffect(() => setPage(0), [lang, q, game, show, who]);
  /** Changes live only in this page until Save: warn before a reload or a closed tab throws them away. */
  const dirty = !!data && JSON.stringify(data) !== saved;
  useEffect(() => {
    if (!dirty) return;
    const stop = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", stop);
    return () => window.removeEventListener("beforeunload", stop);
  }, [dirty]);

  const people = data?.people ?? {};
  const nameOf = (i: string) => people[i]?.name ?? i;
  const own = (slug: string): Credit | undefined => data?.credits[slug];
  const effective = (slug: string): Credit => own(slug) ?? data?.defaults ?? emptyCredit();
  const games = useMemo(() => [...new Set(guides.map((g) => g.g))].sort(), [guides]);
  const inLang = useMemo(() => guides.filter((g) => g.t[lang]), [guides, lang]);
  const named = (slug: string) => namedIn(data?.credits[slug], lang);
  const shown = useMemo(() => {
    const t = q.trim().toLowerCase();
    return inLang.filter((g) => {
      if (game && g.g !== game) return false;
      if (t && !(g.t[lang] ?? "").toLowerCase().includes(t) && !g.s.includes(t)) return false;
      const n = namedIn(data?.credits[g.s], lang);
      if (show === "none" && n) return false;
      if (show === "some" && !n) return false;
      if (who) {
        const c = data?.credits[g.s] ?? data?.defaults;
        if (!c) return false;
        const inShared = c.written.includes(who) || c.reviewed.includes(who) || c.edited.includes(who);
        if (!inShared && !(isTr(lang) && c.translated[lang]?.includes(who))) return false;
      }
      return true;
    });
  }, [inLang, q, game, show, who, lang, data]);

  if (!data) return <div className={x.loading}>{err ? <p className={x.err}>{err}</p> : <p>Loading…</p>}</div>;

  const changed = JSON.stringify(data) !== saved;
  const ids = Object.keys(people);
  const a: Author | undefined = people[sel];
  const problems = Object.entries(people).flatMap(([, p]) => [!p.name.trim() && "a name", ...LINKS.map((f) => linkProblem(p.links[f.k], f.host) && `${p.name || "someone"}'s ${f.label} address`), ...p.links.other.map((u) => (u && !cleanUrl(u) ? `${p.name || "someone"}'s other profile address` : ""))]).filter(Boolean) as string[];

  const setA = (p: Partial<Author>) => setData((d) => (d && d.people[sel] ? { ...d, people: { ...d.people, [sel]: { ...d.people[sel]!, ...p } } } : d));
  const setCredit = (slug: string, c: Credit) =>
    setData((d) => {
      if (!d) return d;
      const credits = { ...d.credits };
      if (isEmptyCredit(c)) delete credits[slug];
      else credits[slug] = c;
      return { ...d, credits };
    });
  const backToDefault = (slugs: string[]) => {
    setData((d) => {
      if (!d) return d;
      const credits = { ...d.credits };
      for (const s of slugs) delete credits[s];
      return { ...d, credits };
    });
    setRev((n) => n + 1);
  };

  /** What a person did across every guide (a guide with nobody named counts its default). */
  const statsOf = (pid: string) => {
    const n = { written: 0, reviewed: 0, edited: 0, translated: 0 };
    const trLangs = new Set<string>();
    for (const g of guides) {
      const c = effective(g.s);
      for (const k of ["written", "reviewed", "edited"] as const) if (c[k].includes(pid)) n[k]++;
      for (const [l, v] of Object.entries(c.translated)) if (v?.includes(pid) && g.t[l as Locale]) {
          n.translated++;
          trLangs.add(l.toUpperCase());
        }
    }
    return { n, trLangs: [...trLangs] };
  };
  const inDefault = (pid: string): (Role | "translated")[] => [
    ...(["written", "reviewed", "edited"] as const).filter((k) => data.defaults[k].includes(pid)),
    ...(Object.values(data.defaults.translated).some((v) => v?.includes(pid)) ? (["translated"] as const) : []),
  ];

  const save = () => {
    setBusy(true);
    setMsg("");
    setErr("");
    api<{ data: AuthorsData }>("admin/authors", { method: "PUT", body: { data } })
      .then((r) => {
        setData(r.data);
        setSaved(JSON.stringify(r.data));
        setMsg("Saved. The site rebuilds by itself; pages and bylines show it in about 20 minutes.");
      })
      .catch((e) => setErr(errText(e)))
      .finally(() => setBusy(false));
  };
  const addPerson = (name: string) => {
    if (ids.length >= AUTHOR_LIMITS.people) return setErr(`Up to ${AUTHOR_LIMITS.people} people.`);
    const base = authorIdFor(name) || "author";
    let nid = base;
    for (let i = 2; people[nid]; i++) nid = `${base}-${i}`;
    setData((d) => (d ? { ...d, people: { ...d.people, [nid]: { ...blankAuthor(), name } } } : d));
    setSel(nid);
    setAdding(false);
    setPhonePerson(true);
  };
  const removePerson = () => {
    if (!a) return;
    if (ids.length <= 1) return setErr("Keep at least one author.");
    if (!window.confirm(`Remove ${a.name}? Their page goes and their bylines fall back to the default.`)) return;
    const strip = (c: Credit): Credit => ({
      written: c.written.filter((i) => i !== sel),
      reviewed: c.reviewed.filter((i) => i !== sel),
      edited: c.edited.filter((i) => i !== sel),
      translated: Object.fromEntries(Object.entries(c.translated).map(([l, v]) => [l, (v ?? []).filter((i) => i !== sel)]).filter(([, v]) => v.length)),
    });
    setData((d) => {
      if (!d) return d;
      const { [sel]: _gone, ...rest } = d.people;
      void _gone;
      const credits = Object.fromEntries(Object.entries(d.credits).map(([k, c]) => [k, strip(c)] as const).filter(([, c]) => !isEmptyCredit(c)));
      return { ...d, people: rest, defaults: strip(d.defaults), credits };
    });
    setSel(ids.find((k) => k !== sel) ?? "");
    setPhonePerson(false);
    setRev((n) => n + 1);
  };
  const uploadPhoto = async (f: File) => {
    if (!sel) return;
    setBusy(true);
    setErr("");
    try {
      const image = await squarePhoto(f);
      const r = await api<{ photo: string }>("admin/authors/photo", { method: "POST", body: { id: sel, image } });
      setA({ photo: r.photo });
    } catch (e) {
      setErr(errText(e));
    } finally {
      setBusy(false);
    }
  };
  const applyBulk = () => {
    if (!bulkWho || !picked.size) return;
    setData((d) => {
      if (!d) return d;
      const credits = { ...d.credits };
      for (const slug of picked) {
        const c = copyCredit(credits[slug] ?? d.defaults);
        if (bulkRole === "translated") {
          if (!isTr(lang)) continue;
          const list = (c.translated[lang] ??= []);
          if (!list.includes(bulkWho) && list.length < AUTHOR_LIMITS.perGuide) list.push(bulkWho);
        } else if (!c[bulkRole].includes(bulkWho) && c[bulkRole].length < AUTHOR_LIMITS.perGuide) c[bulkRole].push(bulkWho);
        credits[slug] = c;
      }
      return { ...d, credits };
    });
    setMsg(`Added ${nameOf(bulkWho)} to ${picked.size} ${picked.size === 1 ? "guide" : "guides"}. Save to keep it.`);
    setPicked(new Set());
    setRev((n) => n + 1);
  };

  const headBar = (
    <div className={x.headBar}>
      {changed && <span className={x.unsaved}>● Unsaved changes</span>}
      <button type="button" className={x.primary} disabled={!changed || busy || problems.length > 0} onClick={save}>
        {changed ? (narrow ? "Save" : "Save changes") : "Saved"}
      </button>
    </div>
  );
  const tabs = (
    <div role="tablist" aria-label="Authors" className={x.tabs}>
      {(
        [
          ["people", "People", ids.length],
          ["guides", "Guides", guides.length],
        ] as const
      ).map(([k, label, n]) => (
        <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)}>
          {label} <span>{n}</span>
        </button>
      ))}
    </div>
  );
  const notes = (
    <>
      {msg && <p className={x.msg}>{msg}</p>}
      {err && <p className={x.err}>{err}</p>}
      {changed && problems.length > 0 && <p className={x.err}>Before saving, fix: {[...new Set(problems)].join(", ")}.</p>}
    </>
  );

  /* ------------------------------ People ------------------------------ */
  const personList = (
    <section aria-label="People" className={x.peopleCol}>
      <div className={x.findRow}>
        <input className={x.in} aria-label="Find a person" placeholder="Find a person" value={pq} onChange={(e) => setPq(e.target.value)} />
        <button type="button" className={x.btn} onClick={() => setAdding(true)} disabled={adding || ids.length >= AUTHOR_LIMITS.people}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Add
        </button>
      </div>
      {adding && (
        <form
          className={x.newPerson}
          onSubmit={(e) => {
            e.preventDefault();
            const n = new FormData(e.currentTarget).get("name");
            if (typeof n === "string" && n.trim()) addPerson(n.trim());
          }}
        >
          <label className={x.lab}>
            Full name
            <input className={x.in} name="name" autoFocus maxLength={AUTHOR_LIMITS.name} required />
            <span className={x.hint}>Their page address comes from the name and stays the same afterwards.</span>
          </label>
          <div className={x.btns}>
            <button type="submit" className={x.primary}>
              Add person
            </button>
            <button type="button" className={x.btn} onClick={() => setAdding(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}
      {ids
        .filter((pid) => !pq.trim() || people[pid]!.name.toLowerCase().includes(pq.trim().toLowerCase()))
        .map((pid) => {
          const p = people[pid]!;
          const { n, trLangs } = statsOf(pid);
          const parts = (["edited", "written", "reviewed"] as const).filter((k) => n[k]).map((k) => `${n[k]} ${ROLE_COUNT[k]}`);
          if (n.translated) parts.push(`${n.translated} translated${trLangs.length ? ` (${trLangs.join(", ")})` : ""}`);
          const dflt = inDefault(pid);
          return (
            <button
              key={pid}
              type="button"
              className={x.personCard}
              aria-current={pid === sel && (!narrow || phonePerson) ? "true" : undefined}
              onClick={() => {
                setSel(pid);
                setPhonePerson(true);
                setKnowDraft("");
              }}
            >
              <Face id={pid} a={p} size={48} />
              <span className={x.personText}>
                <b>{p.name || "New person"}</b>
                <span>
                  {p.role || "No title yet"}
                  {dflt.length > 0 && (
                    <>
                      {" · "}
                      <em>Default {dflt.map((k) => ROLE_PERSON[k]).join(" and ")}</em>
                    </>
                  )}
                </span>
                <small data-none={parts.length ? undefined : ""}>{parts.length ? parts.join(" · ") : "Not on any guide yet"}</small>
              </span>
              {narrow && <Chevron right />}
            </button>
          );
        })}
    </section>
  );

  const personEditor = a && (
    <section aria-label={a.name} className={x.editCol}>
      {narrow && (
        <button type="button" className={x.back} onClick={() => setPhonePerson(false)}>
          ‹ People
        </button>
      )}
      <div className={x.card}>
        <div className={x.cardHead}>
          <h2>Profile</h2>
          <a href={authorPath(sel)} target="_blank" rel="noopener" className={x.link}>
            Open their page
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
            </svg>
          </a>
        </div>
        <div className={x.photoRow}>
          <Face id={sel} a={a} size={96} />
          <div className={x.photoBtns}>
            <div className={x.btns}>
              <button type="button" className={x.btn} disabled={busy} onClick={() => fileRef.current?.click()}>
                {a.photo ? "Change photo" : "Upload photo"}
              </button>
              {a.photo && (
                <button type="button" className={x.btn} data-plain="" onClick={() => setA({ photo: "" })}>
                  Remove
                </button>
              )}
            </div>
            <span className={x.hint}>A clear face. We crop it to a square and make it 400 px.</span>
            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              hidden
              onChange={(e) => {
                const f = e.target.files?.[0];
                e.target.value = "";
                if (f) void uploadPhoto(f);
              }}
            />
          </div>
        </div>
        <div className={x.two}>
          <label className={x.lab}>
            Name
            <input className={x.in} value={a.name} maxLength={AUTHOR_LIMITS.name} onChange={(e) => setA({ name: e.target.value })} />
          </label>
          <label className={x.lab}>
            Title
            <input className={x.in} value={a.role} maxLength={AUTHOR_LIMITS.role} placeholder="Chess coach, card game writer…" onChange={(e) => setA({ role: e.target.value })} />
            <span className={x.hint}>One line under their name. Their job, or what they&apos;re known for.</span>
          </label>
        </div>
        <label className={x.lab}>
          Bio
          <textarea className={x.in} rows={3} value={a.bio} maxLength={AUTHOR_LIMITS.bio} onChange={(e) => setA({ bio: e.target.value })} />
          <span className={x.hint} data-end="">
            {a.bio.length} / {AUTHOR_LIMITS.bio}
          </span>
        </label>
      </div>

      <div className={x.card}>
        <h2>Links</h2>
        <div className={x.two}>
          {LINKS.map((f) => (
            <LinkField key={f.k} kind={f.k} label={f.label} value={a.links[f.k]} placeholder={f.ph} problem={linkProblem(a.links[f.k], f.host)} onChange={(v) => setA({ links: { ...a.links, [f.k]: v } })} />
          ))}
          {[...a.links.other, ...(a.links.other.length < AUTHOR_LIMITS.other ? [""] : [])].map((v, i) => (
            <LinkField
              key={`o${i}`}
              kind="other"
              label="Another profile"
              value={v}
              placeholder="Another profile (YouTube, chess.com…)"
              problem={linkProblem(v)}
              onChange={(nv) => {
                const other = [...a.links.other];
                if (i < other.length) other[i] = nv;
                else other.push(nv);
                setA({ links: { ...a.links, other: other.filter(Boolean).slice(0, AUTHOR_LIMITS.other) } });
              }}
            />
          ))}
        </div>
        <span className={x.hint}>Shown as icons on their author page. Add up to {AUTHOR_LIMITS.other} other profiles.</span>
      </div>

      <div className={x.card}>
        <h2>Knows about</h2>
        <div className={x.chips}>
          {a.knows.map((k) => (
            <span key={k} className={x.chip}>
              {k}
              <button type="button" aria-label={`Remove ${k}`} onClick={() => setA({ knows: a.knows.filter((o) => o !== k) })}>
                ×
              </button>
            </span>
          ))}
          {a.knows.length < AUTHOR_LIMITS.knows && (
            <input
              className={x.in}
              data-small=""
              aria-label="Add a subject"
              placeholder="Add a subject, then Enter"
              maxLength={AUTHOR_LIMITS.know}
              value={knowDraft}
              onChange={(e) => setKnowDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key !== "Enter" && e.key !== ",") return;
                e.preventDefault();
                const v = knowDraft.trim();
                if (v && !a.knows.includes(v)) setA({ knows: [...a.knows, v] });
                setKnowDraft("");
              }}
            />
          )}
        </div>
      </div>

      {(() => {
        const { n } = statsOf(sel);
        const dflt = inDefault(sel);
        const sample = guides.find((g) => peopleIn(effective(g.s)).includes(sel));
        return (
          <div className={x.card}>
            <div className={x.cardHead}>
              <h2>On guides</h2>
              <button
                type="button"
                className={x.link}
                onClick={() => {
                  setWho(sel);
                  setTab("guides");
                }}
              >
                Show their guides
              </button>
            </div>
            <div className={x.stats}>
              {(["written", "reviewed", "edited", "translated"] as const).map((k) => (
                <span key={k}>
                  <b>{n[k]}</b> {ROLE_COUNT[k]}
                  {dflt.includes(k) && <em> (the default)</em>}
                </span>
              ))}
            </div>
            {sample && (
              <p className={x.sample}>
                A byline reads: <span>{creditLine(effective(sample.s), "en", nameOf)}</span>
              </p>
            )}
          </div>
        );
      })()}

      <div className={x.end}>
        <button type="button" className={x.danger} onClick={removePerson}>
          Remove {a.name || "this person"}
        </button>
      </div>
    </section>
  );

  /* ------------------------------ Guides ------------------------------ */
  const pages = Math.max(1, Math.ceil(shown.length / PER_PAGE));
  const cur = Math.min(page, pages - 1);
  const slice = shown.slice(cur * PER_PAGE, cur * PER_PAGE + PER_PAGE);
  const namedCount = inLang.filter((g) => named(g.s)).length;
  const counts: Record<Show, number> = { all: inLang.length, some: namedCount, none: inLang.length - namedCount };
  const allPicked = slice.length > 0 && slice.every((g) => picked.has(g.s));
  const pick = (slug: string, on: boolean) =>
    setPicked((p) => {
      const n = new Set(p);
      if (on) n.add(slug);
      else n.delete(slug);
      return n;
    });
  const tags = (c: Credit) => (
    <span className={x.tags}>
      {(["written", "reviewed", "edited"] as const).flatMap((k) =>
        c[k].map((id) =>
          people[id] ? (
            <span key={`${k}${id}`} className={x.tag}>
              <Face id={id} a={people[id]!} size={24} />
              {ROLE_LABEL[k]}
            </span>
          ) : null,
        ),
      )}
      {isTr(lang) &&
        (c.translated[lang] ?? []).map((id) =>
          people[id] ? (
            <span key={`t${id}`} className={x.tag} data-tr="">
              <Face id={id} a={people[id]!} size={24} />
              Translated
            </span>
          ) : null,
        )}
    </span>
  );
  const peopleCell = (slug: string) => (named(slug) ? tags(own(slug)!) : <span className={x.dflt}>Default · {creditLine(data.defaults, lang, nameOf)}</span>);
  const editorFor = (slug: string, stack?: boolean) => (
    <CreditEditor
      key={`${slug}-${lang}-${rev}`}
      people={people}
      start={effective(slug)}
      lang={lang}
      nameOf={nameOf}
      stack={stack}
      defaultNote={own(slug) ? undefined : "These come from the default. Change anything and this guide gets its own list."}
      onChange={(c) => setCredit(slug, c)}
    />
  );
  const sheetGuide = narrow && open ? guides.find((g) => g.s === open) : undefined;
  const segShow = (
    <div role="radiogroup" aria-label="Show" className={x.showSeg}>
      {(
        [
          ["all", "All"],
          ["none", "Nobody named"],
          ["some", "With people"],
        ] as const
      ).map(([k, label]) => (
        <button key={k} type="button" role="radio" aria-checked={show === k} onClick={() => setShow(k)}>
          {label} {counts[k]}
        </button>
      ))}
    </div>
  );
  const gameSelect = (
    <select className={x.in} aria-label="Game" value={game} onChange={(e) => setGame(e.target.value)}>
      <option value="">All games</option>
      {games.map((g) => (
        <option key={g} value={g}>
          {g}
        </option>
      ))}
    </select>
  );
  const whoChip = who && people[who] && (
    <span className={x.chip} data-who="">
      {people[who]!.name}&apos;s guides
      <button type="button" aria-label="Show everyone's guides" onClick={() => setWho("")}>
        ×
      </button>
    </span>
  );

  const guidesTab = (
    <>
      <div className={x.defaultBar}>
        <div>
          <span>Guides with nobody named show </span>
          <b>{creditLine(data.defaults, lang, nameOf)}</b>
        </div>
        <button type="button" className={x.btn} data-small="" aria-expanded={editDefault} onClick={() => setEditDefault((v) => !v)}>
          {editDefault ? "Done" : "Change default"}
        </button>
      </div>
      {editDefault && (
        <div className={x.defaultEdit}>
          <CreditEditor
            key={`default-${lang}-${rev}`}
            people={people}
            start={data.defaults}
            lang={lang}
            nameOf={nameOf}
            stack={narrow}
            sharedTitle="On every guide with nobody named"
            onChange={(c) => setData((d) => (d ? { ...d, defaults: c } : d))}
          />
        </div>
      )}

      {narrow ? (
        <div role="tablist" aria-label="Language" className={x.langChips}>
          {locales.map((l) => {
            const n = guides.filter((g) => g.t[l]).length;
            if (!n) return null;
            return (
              <button key={l} type="button" role="tab" aria-selected={lang === l} onClick={() => (setLang(l), setPicked(new Set()), setOpen(""))}>
                {localeNames[l]}
                {lang === l && ` ${n}`}
              </button>
            );
          })}
        </div>
      ) : (
        <div>
          <div className={x.label}>Language</div>
          <div role="tablist" aria-label="Language" className={x.langs}>
            {locales.map((l) => {
              const list = guides.filter((g) => g.t[l]);
              if (!list.length) return null;
              const nn = list.filter((g) => namedIn(data.credits[g.s], l)).length;
              return (
                <button key={l} type="button" role="tab" aria-selected={lang === l} onClick={() => (setLang(l), setPicked(new Set()), setOpen(""))}>
                  {localeNames[l]}
                  <small>
                    {list.length} · {nn} named
                  </small>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {narrow ? (
        <>
          <div className={x.findRow}>
            <input className={x.in} aria-label="Search guides" placeholder="Search titles" value={q} onChange={(e) => setQ(e.target.value)} />
            <button type="button" className={x.iconBtn} aria-label="Filters" aria-expanded={filters} onClick={() => setFilters((v) => !v)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 6h16M7 12h10M10 18h4" />
              </svg>
            </button>
          </div>
          {filters && (
            <div className={x.phoneFilters}>
              {gameSelect}
              {segShow}
            </div>
          )}
          <div className={x.summary}>
            Showing <b>{show === "all" ? "All" : show === "none" ? "Nobody named" : "With people"}</b>
            {game && <b> · {game}</b>} · {namedCount} of {inLang.length} have people named
            {whoChip && <> {whoChip}</>}
          </div>
          <div className={x.cards}>
            {slice.map((g) => (
              <button key={g.s} type="button" className={x.guideCard} onClick={() => setOpen(g.s)}>
                <span className={x.cardText}>
                  <b>{g.t[lang]}</b>
                  <small>
                    {g.g}
                    {!named(g.s) && ` · Default: ${creditLine(data.defaults, lang, nameOf)}`}
                  </small>
                  {named(g.s) && tags(own(g.s)!)}
                </span>
                <Chevron right />
              </button>
            ))}
            {!slice.length && <p className={x.empty}>No guides match.</p>}
            <div className={x.phonePager}>
              <span>
                {shown.length ? `${cur * PER_PAGE + 1}–${Math.min(shown.length, (cur + 1) * PER_PAGE)} of ${shown.length}` : "0 of 0"}
              </span>
              <span className={x.btns}>
                {cur > 0 && (
                  <button type="button" className={x.btn} onClick={() => setPage(cur - 1)}>
                    Back
                  </button>
                )}
                {cur < pages - 1 && (
                  <button type="button" className={x.btn} onClick={() => setPage(cur + 1)}>
                    Next {Math.min(PER_PAGE, shown.length - (cur + 1) * PER_PAGE)}
                  </button>
                )}
              </span>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className={x.filters}>
            <input className={x.in} data-grow="" aria-label="Search guides" placeholder="Search titles" value={q} onChange={(e) => setQ(e.target.value)} />
            {gameSelect}
            {segShow}
            {whoChip}
          </div>
          <div className={x.table}>
            <div className={x.row} data-head="">
              <input type="checkbox" className={x.cb} aria-label="Pick this page" checked={allPicked} onChange={(e) => slice.forEach((g) => pick(g.s, e.target.checked))} />
              <span>GUIDE · {LANG_EN[lang].toUpperCase()} PAGE</span>
              <span>GAME</span>
              <span>PEOPLE</span>
              <span />
            </div>
            {slice.map((g) => {
              const isOpen = open === g.s;
              return (
                <div key={g.s} className={x.item} data-open={isOpen ? "" : undefined} data-picked={picked.has(g.s) ? "" : undefined}>
                  <div className={x.row}>
                    <input type="checkbox" className={x.cb} aria-label={`Pick ${g.t[lang]}`} checked={picked.has(g.s)} onChange={(e) => pick(g.s, e.target.checked)} />
                    <button type="button" className={x.titleBtn} onClick={() => setOpen(isOpen ? "" : g.s)}>
                      <b>{g.t[lang]}</b>
                      <small>{g.s}</small>
                    </button>
                    <span className={x.game}>{g.g}</span>
                    {peopleCell(g.s)}
                    <button type="button" className={x.openBtn} aria-expanded={isOpen} aria-label={isOpen ? "Close" : "Open"} onClick={() => setOpen(isOpen ? "" : g.s)}>
                      <Chevron up={isOpen} />
                    </button>
                  </div>
                  {isOpen && (
                    <div className={x.expand}>
                      {editorFor(g.s)}
                      <div className={x.expandFoot}>
                        {!isTr(lang) && (
                          <p className={x.boxNote}>
                            Byline on this page: <span>{bylineIn(effective(g.s), lang, nameOf)}</span>
                          </p>
                        )}
                        {own(g.s) && (
                          <button type="button" className={x.textBtn} onClick={() => backToDefault([g.s])}>
                            Back to default
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            {!slice.length && <p className={x.empty}>No guides match.</p>}
            <div className={x.pager}>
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
          </div>

          {picked.size > 0 && (
            <div role="region" aria-label="Picked guides" className={x.bulk} data-docked={changed ? "" : undefined}>
              <b>{picked.size} picked</b>
              <span>Add</span>
              <select className={x.in} aria-label="Person" value={bulkWho} onChange={(e) => setBulkWho(e.target.value)}>
                <option value="">Pick a person</option>
                {ids.map((id) => (
                  <option key={id} value={id}>
                    {people[id]!.name}
                  </option>
                ))}
              </select>
              <span>as</span>
              <select className={x.in} aria-label="Role" value={bulkRole === "translated" && !isTr(lang) ? "written" : bulkRole} onChange={(e) => setBulkRole(e.target.value as Role | "translated")}>
                <option value="written">Writer</option>
                <option value="reviewed">Reviewer</option>
                <option value="edited">Editor</option>
                {isTr(lang) && <option value="translated">Translated into {LANG_EN[lang]}</option>}
              </select>
              <button type="button" className={x.primary} data-small="" disabled={!bulkWho} onClick={applyBulk}>
                Add to {picked.size} {picked.size === 1 ? "guide" : "guides"}
              </button>
              <span className={x.spacer} />
              <button type="button" className={x.textBtn} onClick={() => (backToDefault([...picked]), setPicked(new Set()))}>
                Back to default
              </button>
              <button type="button" className={x.textBtn} onClick={() => setPicked(new Set())}>
                Clear
              </button>
            </div>
          )}
        </>
      )}

      {sheetGuide && (
        <GuideSheet
          kicker={`${sheetGuide.g} · ${LANG_EN[lang]} page`.toUpperCase()}
          title={sheetGuide.t[lang] ?? sheetGuide.s}
          onClose={() => setOpen("")}
          foot={
            <>
              <button type="button" className={x.btn} data-big="" disabled={!own(sheetGuide.s)} onClick={() => backToDefault([sheetGuide.s])}>
                Back to default
              </button>
              <button type="button" className={x.primary} data-big="" onClick={() => setOpen("")}>
                Done
              </button>
            </>
          }
        >
          {editorFor(sheetGuide.s, true)}
          <div className={x.preview}>
            <span>Byline on this page: </span>
            {bylineIn(effective(sheetGuide.s), lang, nameOf)}
          </div>
        </GuideSheet>
      )}
    </>
  );

  /** The header's Save is far up once you're deep in the lists: while something is unsaved, it rides along at the bottom too. */
  const saveDock = changed && (
    <div role="region" aria-label="Unsaved changes" className={x.saveDock}>
      <span>
        <b>Unsaved changes.</b> Nothing changes on the site until you save.
      </span>
      <button type="button" className={x.primary} data-small="" disabled={busy || problems.length > 0} onClick={save}>
        Save changes
      </button>
    </div>
  );

  return (
    <div className={x.page}>
      {head && createPortal(headBar, head)}
      {tabs}
      {notes}
      {tab === "people" ? (
        <div className={x.peopleGrid}>
          {(!narrow || !phonePerson) && personList}
          {(!narrow || phonePerson) && personEditor}
        </div>
      ) : (
        guidesTab
      )}
      {saveDock}
    </div>
  );
}
