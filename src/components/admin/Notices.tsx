"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { api } from "@/lib/account";
import { games } from "@/lib/games";
import { gameHref } from "@/lib/gameRoute";
import type { Locale } from "@/lib/i18n";
import { LIMITS, NOTICE_KINDS, NOTICE_LOCALES, type Notice, type NoticeKind, type NoticeLocale, type NoticeText, type NoticeWho } from "@/lib/noticeTypes";
import { NOTICE_WORDS } from "@/lib/noticeStrings";
import { NoticeItem } from "../notices/NoticeItem";
import ns from "../notices/notices.module.css";
import a from "./notices.module.css";
import s from "../admin.module.css";

/**
 * Admin › Notifications (approved 25 Nov 2026 on the canvas "GameLake notifications": admin board, Banner B, Me B).
 * Write: kind, words per language (English needed), a button to a game or page, where (bell on Me / corner card), who
 * (everyone / players with an account / visitors), languages without words, from–to. Sent: each notification with its
 * shown / closed / taps and Edit, End now, Delete. server/notices.ts keeps them; /api/config sends the running ones.
 */
type Row = { notice: Notice | null; state: "live" | "scheduled" | "ended" | "draft"; by: string; created: number; shown: number; closed: number; taps: number };

const KIND_LABEL: Record<NoticeKind, string> = { news: "News", game: "New game", event: "Event", fix: "Maintenance" };
const WHO: { v: NoticeWho; label: string }[] = [
  { v: "all", label: "Everyone" },
  { v: "users", label: "Registered players" },
  { v: "guests", label: "Visitors (no account)" },
];
const LANG_NAME: Record<NoticeLocale, string> = { en: "English", es: "Spanish", pt: "Portuguese", tr: "Turkish", fr: "French", de: "German", it: "Italian", pl: "Polish", nl: "Dutch", sv: "Swedish", ja: "Japanese", ko: "Korean" };
const sortedGames = [...games].sort((x, y) => x.name.en.localeCompare(y.name.en));

type Draft = {
  id: number;
  kind: NoticeKind;
  texts: Partial<Record<NoticeLocale, NoticeText>>;
  link: { to: "none" } | { to: "game"; game: string } | { to: "page"; path: string };
  inbox: boolean;
  banner: boolean;
  who: NoticeWho;
  fallback: "en" | "hide";
  start: string; // "" = now; else datetime-local
  end: string; // "" = until ended by hand
};
const blank = (): Draft => ({ id: 0, kind: "news", texts: {}, link: { to: "none" }, inbox: true, banner: true, who: "all", fallback: "en", start: "", end: "" });

const toLocalInput = (t: number) => {
  const d = new Date(t * 1000);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
};
const fromLocalInput = (v: string) => Math.floor(new Date(v).getTime() / 1000);
const fmt = (t: number) => new Date(t * 1000).toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });

function hrefsOf(link: Draft["link"]): Notice["href"] {
  if (link.to === "game") {
    const g = games.find((x) => x.id === link.game);
    if (!g) return {};
    return Object.fromEntries(NOTICE_LOCALES.map((l) => [l, gameHref(l as Locale, g)])) as Notice["href"];
  }
  if (link.to === "page" && /^\/[a-z0-9\-/]{0,120}$/.test(link.path)) return { en: link.path };
  return {};
}
function linkOf(n: Notice): Draft["link"] {
  const en = n.href.en;
  if (!en) return { to: "none" };
  const g = games.find((x) => gameHref("en", x) === en);
  return g ? { to: "game", game: g.id } : { to: "page", path: en };
}

function toNotice(d: Draft): Notice {
  const hasButton = d.link.to !== "none";
  const texts: Notice["texts"] = {};
  for (const [l, t] of Object.entries(d.texts)) if (t && t.t.trim() && t.m.trim()) texts[l as NoticeLocale] = { ...t, b: hasButton ? t.b : "" };
  return {
    id: d.id,
    kind: d.kind,
    texts,
    href: hasButton ? hrefsOf(d.link) : {},
    inbox: d.inbox,
    banner: d.banner,
    who: d.who,
    fallback: d.fallback,
    from: d.start ? fromLocalInput(d.start) : Math.floor(Date.now() / 1000),
    to: d.end ? fromLocalInput(d.end) : null,
  };
}

/** What's missing before it can go out (empty = ready). */
function problems(d: Draft): string[] {
  const out: string[] = [];
  const en = d.texts.en;
  if (!en?.t.trim()) out.push("an English title");
  if (!en?.m.trim()) out.push("an English message");
  if (d.link.to !== "none" && !en?.b.trim()) out.push("the English button text");
  if (d.link.to === "game" && !d.link.game) out.push("the game the button opens");
  if (d.link.to === "page" && !/^\/[a-z0-9\-/]{0,120}$/.test(d.link.path)) out.push("a page address starting with /");
  if (!d.inbox && !d.banner) out.push("where it shows");
  if (d.end && (d.start ? fromLocalInput(d.start) : Date.now() / 1000) >= fromLocalInput(d.end)) out.push("an end after the start");
  return out;
}

export function NoticesPanel() {
  const [view, setView] = useState<"write" | "sent">("write");
  const [rows, setRows] = useState<Row[] | null>(null);
  const [d, setD] = useState<Draft>(blank);
  const [lang, setLang] = useState<NoticeLocale>("en");
  const [pv, setPv] = useState<NoticeLocale>("en");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  const load = useCallback(() => {
    api<{ notices: Row[] }>("admin/notices")
      .then((r) => setRows(r.notices))
      .catch(() => setRows([]));
  }, []);
  useEffect(load, [load]);

  const set = (p: Partial<Draft>) => setD((x) => ({ ...x, ...p }));
  const text = d.texts[lang] ?? { t: "", m: "", b: "" };
  const setText = (p: Partial<NoticeText>) => setD((x) => ({ ...x, texts: { ...x.texts, [lang]: { ...text, ...p } } }));
  const missing = problems(d);
  const later = !!d.start && fromLocalInput(d.start) > Date.now() / 1000;

  const preview = useMemo(() => {
    const n = toNotice(d);
    const own = n.texts[pv];
    const t = own ?? (n.fallback === "en" ? n.texts.en : null);
    return t ? { n: { ...n, id: 1, from: n.from }, text: t, fresh: true } : null;
  }, [d, pv]);

  const send = (draft: boolean) => {
    if (!draft && missing.length) return;
    setBusy(true);
    setMsg("");
    api<{ ok: boolean; id: number }>("admin/notices/save", { method: "POST", body: { id: d.id || undefined, notice: toNotice(d), draft } })
      .then(() => {
        setMsg(draft ? "Saved as a draft." : later ? "Scheduled." : "Sent. Players see it within a minute.");
        setD(blank());
        setLang("en");
        load();
        if (!draft) setView("sent");
      })
      .catch(() => setMsg("Couldn't save it. Check the fields and try again."))
      .finally(() => setBusy(false));
  };
  const act = (path: "end" | "delete", id: number) => {
    if (path === "delete" && !window.confirm("Delete this notification? Its numbers go too.")) return;
    setBusy(true);
    void api(`admin/notices/${path}`, { method: "POST", body: { id } })
      .then(load)
      .finally(() => setBusy(false));
  };
  const edit = (n: Notice) => {
    setD({
      id: n.id,
      kind: n.kind,
      texts: n.texts,
      link: linkOf(n),
      inbox: n.inbox,
      banner: n.banner,
      who: n.who,
      fallback: n.fallback,
      start: n.from > Date.now() / 1000 ? toLocalInput(n.from) : "",
      end: n.to ? toLocalInput(n.to) : "",
    });
    setLang("en");
    setView("write");
  };
  const live = (rows ?? []).filter((r) => r.state === "live" || r.state === "scheduled").length;

  return (
    <div className={a.page}>
      <div className={a.seg} role="tablist" aria-label="Notifications">
        <button type="button" role="tab" aria-selected={view === "write"} onClick={() => setView("write")}>
          {d.id ? "Edit" : "Write"}
        </button>
        <button type="button" role="tab" aria-selected={view === "sent"} onClick={() => setView("sent")}>
          Sent and scheduled{live ? ` · ${live}` : ""}
        </button>
      </div>
      {msg && (
        <p className={a.msg} role="status">
          {msg}
        </p>
      )}

      {view === "write" ? (
        <div className={a.write}>
          <form className={`${s.card} ${a.form}`} onSubmit={(e) => (e.preventDefault(), send(false))}>
            <fieldset className={a.group}>
              <legend>Kind</legend>
              <div className={a.kinds}>
                {NOTICE_KINDS.map((k) => (
                  <label key={k} className={a.kind} data-on={d.kind === k || undefined}>
                    <input type="radio" name="kind" checked={d.kind === k} onChange={() => set({ kind: k })} />
                    {KIND_LABEL[k]}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className={a.group}>
              <legend>Words</legend>
              <div className={a.langs} role="tablist" aria-label="Language">
                {NOTICE_LOCALES.map((l) => {
                  const t = d.texts[l];
                  const done = !!(t?.t.trim() && t?.m.trim());
                  return (
                    <button key={l} type="button" role="tab" aria-selected={lang === l} data-done={done || undefined} title={LANG_NAME[l]} onClick={() => setLang(l)}>
                      {l.toUpperCase()}
                      {done && <span aria-label="written"> ✓</span>}
                    </button>
                  );
                })}
              </div>
              <p className={a.hint}>
                {lang === "en" ? "English is needed. Other languages are optional." : `${LANG_NAME[lang]}: leave empty to use the choice below.`}
              </p>
              <label className={a.field}>
                <span>Title</span>
                <input value={text.t} maxLength={LIMITS.t} onChange={(e) => setText({ t: e.target.value })} lang={lang} />
                <small>
                  {text.t.length} / {LIMITS.t}
                </small>
              </label>
              <label className={a.field}>
                <span>Message</span>
                <textarea rows={3} value={text.m} maxLength={LIMITS.m} onChange={(e) => setText({ m: e.target.value })} lang={lang} />
                <small>
                  {text.m.length} / {LIMITS.m} · plain text
                </small>
              </label>
              {d.link.to !== "none" && (
                <label className={a.field}>
                  <span>Button text</span>
                  <input value={text.b} maxLength={LIMITS.b} onChange={(e) => setText({ b: e.target.value })} lang={lang} />
                </label>
              )}
              <div className={a.inline}>
                <span>Languages without their own words:</span>
                <label>
                  <input type="radio" name="fb" checked={d.fallback === "en"} onChange={() => set({ fallback: "en" })} /> show the English
                </label>
                <label>
                  <input type="radio" name="fb" checked={d.fallback === "hide"} onChange={() => set({ fallback: "hide" })} /> don&apos;t show it
                </label>
              </div>
            </fieldset>

            <fieldset className={a.group}>
              <legend>Button</legend>
              <div className={a.row2}>
                <label className={a.field}>
                  <span>Goes to</span>
                  <select
                    value={d.link.to}
                    onChange={(e) => {
                      const v = e.target.value;
                      set({ link: v === "game" ? { to: "game", game: "" } : v === "page" ? { to: "page", path: "/" } : { to: "none" } });
                    }}
                  >
                    <option value="none">No button</option>
                    <option value="game">A game (its page in each player&apos;s language)</option>
                    <option value="page">A page on gamelake.com</option>
                  </select>
                </label>
                {d.link.to === "game" && (
                  <label className={a.field}>
                    <span>Game</span>
                    <select value={d.link.game} onChange={(e) => set({ link: { to: "game", game: e.target.value } })}>
                      <option value="">Pick a game</option>
                      {sortedGames.map((g) => (
                        <option key={g.id} value={g.id}>
                          {g.name.en}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
                {d.link.to === "page" && (
                  <label className={a.field}>
                    <span>Address</span>
                    <input value={d.link.path} placeholder="/daily-games/" onChange={(e) => set({ link: { to: "page", path: e.target.value.trim().toLowerCase() } })} />
                  </label>
                )}
              </div>
            </fieldset>

            <fieldset className={a.group}>
              <legend>Where it shows</legend>
              <div className={a.row2}>
                <label className={a.toggle}>
                  <input type="checkbox" checked={d.inbox} onChange={(e) => set({ inbox: e.target.checked })} />
                  <span>
                    <b>Bell on Me</b>
                    <small>In the list behind the bell until they close it. An orange dot on Me shows it&apos;s new.</small>
                  </span>
                </label>
                <label className={a.toggle}>
                  <input type="checkbox" checked={d.banner} onChange={(e) => set({ banner: e.target.checked })} />
                  <span>
                    <b>Corner card on every page</b>
                    <small>Until closed. Never on a game page, in full screen, in embeds or the app.</small>
                  </span>
                </label>
              </div>
            </fieldset>

            <fieldset className={a.group}>
              <legend>Who sees it</legend>
              <div className={a.chips}>
                {WHO.map((w) => (
                  <label key={w.v} data-on={d.who === w.v || undefined}>
                    <input type="radio" name="who" checked={d.who === w.v} onChange={() => set({ who: w.v })} />
                    {w.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className={a.group}>
              <legend>When</legend>
              <div className={a.row2}>
                <label className={a.field}>
                  <span>Starts</span>
                  <input type="datetime-local" value={d.start} onChange={(e) => set({ start: e.target.value })} />
                  <small>{d.start ? "Your computer's time." : "Empty = now."}</small>
                </label>
                <label className={a.field}>
                  <span>Ends</span>
                  <input type="datetime-local" value={d.end} onChange={(e) => set({ end: e.target.value })} />
                  <small>{d.end ? "Your computer's time." : "Empty = until you end it."}</small>
                </label>
              </div>
            </fieldset>

            <div className={a.actions}>
              <button type="submit" className={s.btn} disabled={busy || missing.length > 0}>
                {d.id ? "Save changes" : later ? "Schedule" : "Send now"}
              </button>
              <button type="button" className={s.btnGhost} disabled={busy || !d.texts.en?.t} onClick={() => send(true)}>
                Save draft
              </button>
              {d.id > 0 && (
                <button type="button" className={s.btnGhost} onClick={() => (setD(blank()), setLang("en"))}>
                  Cancel edit
                </button>
              )}
              {missing.length > 0 && <span className={a.need}>Still needs {missing.join(", ")}.</span>}
            </div>
          </form>

          <aside className={a.preview} aria-label="Preview">
            <div className={a.pvHead}>
              <span>Preview</span>
              <select value={pv} onChange={(e) => setPv(e.target.value as NoticeLocale)} aria-label="Preview language">
                {NOTICE_LOCALES.map((l) => (
                  <option key={l} value={l}>
                    {LANG_NAME[l]}
                  </option>
                ))}
              </select>
            </div>
            {!preview ? (
              <p className={s.muted}>{d.texts.en?.t ? `${LANG_NAME[pv]} players won't see it.` : "Write the English title and message to see it here."}</p>
            ) : (
              <>
                {d.banner && (
                  <>
                    <div className={a.cap}>Corner card</div>
                    <div className={`${ns.float} ${a.still}`}>
                      <NoticeItem it={preview} locale={pv as Locale} onClose={() => {}} />
                    </div>
                  </>
                )}
                {d.inbox && (
                  <>
                    <div className={a.cap}>Bell on Me · {NOTICE_WORDS[pv as Locale].title}</div>
                    <article className={ns.item} data-fresh="">
                      <NoticeItem it={preview} locale={pv as Locale} fresh onClose={() => {}} />
                    </article>
                  </>
                )}
              </>
            )}
          </aside>
        </div>
      ) : (
        <section className={a.sent} aria-label="Sent and scheduled">
          {!rows ? (
            <p className={s.muted}>Loading…</p>
          ) : !rows.length ? (
            <p className={s.muted}>Nothing sent yet.</p>
          ) : (
            rows.map((r, i) =>
              r.notice ? (
                <article key={r.notice.id} className={`${s.card} ${a.sentRow}`}>
                  <div className={a.sentMain}>
                    <div className={a.sentTop}>
                      <span className={a.pill} data-state={r.state}>
                        {r.state}
                      </span>
                      <span className={a.kindTag} data-kind={r.notice.kind}>
                        {KIND_LABEL[r.notice.kind]}
                      </span>
                    </div>
                    <h3>{r.notice.texts.en?.t}</h3>
                    <p className={s.muted}>
                      {[r.notice.inbox && "Bell on Me", r.notice.banner && "Corner card"].filter(Boolean).join(" + ")} · {WHO.find((w) => w.v === r.notice!.who)?.label} ·{" "}
                      {Object.keys(r.notice.texts).length === 12 ? "all 12 languages" : `${Object.keys(r.notice.texts).map((l) => l.toUpperCase()).join(" ")}${r.notice.fallback === "en" ? ", others English" : " only"}`}
                    </p>
                    <p className={s.muted}>
                      {fmt(r.notice.from)} → {r.notice.to ? fmt(r.notice.to) : "until ended"}
                      {r.by ? ` · by ${r.by}` : ""}
                    </p>
                  </div>
                  <dl className={a.nums}>
                    <div>
                      <dt>Shown</dt>
                      <dd>{r.shown.toLocaleString("en")}</dd>
                    </div>
                    <div>
                      <dt>Closed</dt>
                      <dd>{r.closed.toLocaleString("en")}</dd>
                    </div>
                    <div>
                      <dt>Taps</dt>
                      <dd>{r.taps.toLocaleString("en")}</dd>
                    </div>
                  </dl>
                  <div className={a.sentActs}>
                    <button type="button" className={s.btnGhost} disabled={busy} onClick={() => edit(r.notice!)}>
                      Edit
                    </button>
                    {(r.state === "live" || r.state === "scheduled") && (
                      <button type="button" className={s.btnWarn} disabled={busy} onClick={() => act("end", r.notice!.id)}>
                        End now
                      </button>
                    )}
                    <button type="button" className={s.btnGhost} disabled={busy} onClick={() => act("delete", r.notice!.id)}>
                      Delete
                    </button>
                  </div>
                </article>
              ) : (
                <p key={i} className={s.muted}>
                  A notification that can&apos;t be read any more.
                </p>
              ),
            )
          )}
        </section>
      )}
    </div>
  );
}
