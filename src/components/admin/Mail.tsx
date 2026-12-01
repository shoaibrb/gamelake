"use client";

/**
 * Admin › Inbox (perm "mail"): hello@gamelake.com, built to Shoaib's approved canvas "GameLake admin Inbox mockup"
 * (18 Nov 2026): folders, list and reading pane with a reply box on a computer; list → message on a phone; a New email page
 * with a live preview; and the Email template page (signature, header line, footer) with its own preview.
 * The API is server/mail.ts; the email itself is built by src/lib/mailTemplate.ts, the same code the server sends.
 */
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ApiError, api, getAccount } from "@/lib/account";
import { games } from "@/lib/games";
import { DEFAULT_TEMPLATE, bodyText, cleanTemplate, isEmail, renderMail, type MailTemplate } from "@/lib/mailTemplate";
import m from "./mail.module.css";

type Folder = "inbox" | "sent" | "drafts" | "archive" | "spam" | "trash";
type Thread = {
  id: number;
  subject: string;
  peer: string;
  peer_name: string;
  folder: string;
  unread: number;
  has_in: number;
  has_out: number;
  waiting: number;
  has_att: number;
  snippet: string;
  count: number;
  last_at: number;
};
type DraftRow = { id: number; thread: number | null; to_json: string; subject: string; body: string; updated: number; peer: string | null; peer_name: string | null; tsubject: string | null };
type ListData = { threads?: Thread[]; drafts?: DraftRow[]; more?: boolean; counts: { unread: number; drafts: number; spam: number } | null; sentMonth: number; included: number };
type FileInfo = { id: number; name: string; type: string; size: number };
type Msg = {
  id: number;
  at: number;
  dir: "in" | "out";
  from_addr: string;
  from_name: string;
  to_json: string;
  cc_json: string;
  subject: string;
  text: string;
  html: string | null;
  note: string;
  sent_by: string | null;
  body: string | null;
  files: FileInfo[];
};
type Draft = { id: number; thread: number | null; to_json: string; cc_json: string; bcc_json: string; subject: string; body: string; branded: number; sig: number };
type ThreadData = { thread: Thread; messages: Msg[]; draft: Draft | null };
type OutFile = { name: string; type: string; size: number; data: string };

const FOLDERS: [Folder, string][] = [
  ["inbox", "Inbox"],
  ["sent", "Sent"],
  ["drafts", "Drafts"],
  ["archive", "Archive"],
  ["spam", "Spam"],
  ["trash", "Trash"],
];
const MAX_FILES = 10 * 1024 * 1024;
const ERRORS: Record<string, string> = {
  mail_offline: "The mail service isn't connected to the site yet.",
  not_configured: "Sending isn't switched on yet: Email Sending for gamelake.com in Cloudflare.",
  E_SENDER_NOT_VERIFIED: "Cloudflare hasn't verified gamelake.com for sending yet.",
  E_SENDER_DOMAIN_NOT_AVAILABLE: "gamelake.com isn't set up in Cloudflare Email Sending yet.",
  E_RATE_LIMIT_EXCEEDED: "Too many emails at once. Try again in a minute.",
  E_DAILY_LIMIT_EXCEEDED: "Today's sending limit is reached.",
  E_RECIPIENT_SUPPRESSED: "That address bounced before, so Cloudflare won't send to it.",
  E_CONTENT_TOO_LARGE: "The email is too large (25 MB at most, attachments included).",
  bad_address: "One of the addresses doesn't look right.",
  no_recipient: "Add who it's to.",
  no_subject: "Add a subject.",
  empty: "Write something first.",
  no_test_address: "Add your own address for tests in Email template first.",
  files_too_large: "Attachments can be 10 MB at most.",
  too_large: "Attachments can be 10 MB at most.",
};
const errorText = (e: unknown) => {
  const code = e instanceof ApiError ? e.code : "";
  return ERRORS[code] ?? (code && code !== "send_failed" ? `Couldn't send (${code}).` : "Couldn't send. Try again.");
};

const when = (t: number) => {
  const d = new Date(t * 1000);
  const today = new Date();
  if (d.toDateString() === today.toDateString()) return d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  const y = new Date(today);
  y.setDate(y.getDate() - 1);
  if (d.toDateString() === y.toDateString()) return "Yesterday";
  if (today.getTime() - d.getTime() < 6 * 86400_000) return d.toLocaleDateString("en-GB", { weekday: "short" });
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
};
const longWhen = (t: number) => {
  const d = new Date(t * 1000);
  const time = d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  return d.toDateString() === new Date().toDateString() ? `Today, ${time}` : `${d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}, ${time}`;
};
const initialsOf = (name: string, addr: string) =>
  (name || addr)
    .replace(/@.*/, "")
    .split(/[\s._-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("") || "?";
const size = (n: number) => (n < 1024 ? `${n} B` : n < 1024 * 1024 ? `${Math.round(n / 1024)} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`);
const parseList = (raw: string): string[] => {
  try {
    const v = JSON.parse(raw) as unknown;
    return Array.isArray(v) ? v.map((x) => (typeof x === "string" ? x : (x as { address?: string })?.address ?? "")).filter(Boolean) : [];
  } catch {
    return [];
  }
};

function usePhone() {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(max-width: 760px)");
    const on = () => setPhone(q.matches);
    on();
    q.addEventListener("change", on);
    return () => q.removeEventListener("change", on);
  }, []);
  return phone;
}

/* ---------------- icons (stroke, like the mockup) ---------------- */

const I = ({ d, children, size: px = 18 }: { d?: string; children?: ReactNode; size?: number }) => (
  <svg width={px} height={px} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d ? <path d={d} /> : children}
  </svg>
);
const icons = {
  plus: <I d="M12 5v14M5 12h14" />,
  search: (
    <I size={16}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </I>
  ),
  clip: <I size={14} d="m21 12-8.5 8.5a5 5 0 0 1-7-7L14 5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4L15.5 8" />,
  clip17: <I size={17} d="m21 12-8.5 8.5a5 5 0 0 1-7-7L14 5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4L15.5 8" />,
  archive: (
    <I>
      <rect x="3" y="4" width="18" height="5" rx="1" />
      <path d="M5 9v10h14V9M10 13h4" />
    </I>
  ),
  unread: (
    <I>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </I>
  ),
  spam: (
    <I>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v6M12 16.5v.5" />
    </I>
  ),
  trash: <I d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />,
  inbox: <I d="M4 13h4l2 3h4l2-3h4M4 13l2-8h12l2 8v6H4z" />,
  reply: (
    <I size={16}>
      <path d="M9 14 4 9l5-5" />
      <path d="M4 9h10a6 6 0 0 1 6 6v4" />
    </I>
  ),
  send: <I size={16} d="M4 12 20 4l-6 16-3-7z" />,
  link: (
    <I size={17}>
      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
      <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
    </I>
  ),
  list: <I size={17} d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01" />,
  back: <I size={16} d="m15 18-6-6 6-6" />,
  file: (
    <I size={15}>
      <path d="M14 3H6v18h12V7z" />
      <path d="M14 3v4h4" />
    </I>
  ),
};

/* ---------------- the email in a sealed frame ---------------- */

/**
 * Shows an email's HTML. No scripts can run (sandbox without allow-scripts), nothing is fetched (the policy allows only
 * pictures already inside the message, and pictures from the web only after "Show pictures"), links open in a new tab.
 */
function MailFrame({ html, pictures = false, fixedHeight }: { html: string; pictures?: boolean; fixedHeight?: number }) {
  const ref = useRef<HTMLIFrameElement>(null);
  const [h, setH] = useState(fixedHeight ?? 200);
  const doc = useMemo(() => {
    const csp = `default-src 'none'; img-src data:${pictures ? " https: http:" : ""}; style-src 'unsafe-inline'; font-src data:`;
    const head = `<meta http-equiv="Content-Security-Policy" content="${csp}"><base target="_blank"><meta name="referrer" content="no-referrer">`;
    return /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, (x) => `${x}${head}`) : `<!doctype html><html><head>${head}</head><body>${html}</body></html>`;
  }, [html, pictures]);
  const measure = () => {
    if (fixedHeight) return;
    const d = ref.current?.contentDocument;
    if (d?.documentElement) setH(Math.min(4000, Math.max(80, d.documentElement.scrollHeight + 4)));
  };
  return (
    <iframe
      ref={ref}
      className={m.frame}
      title="Email"
      sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox"
      srcDoc={doc}
      onLoad={measure}
      style={{ height: fixedHeight ?? h }}
    />
  );
}

/* ---------------- the composer's formatting buttons ---------------- */

function useEditor(value: string, set: (v: string) => void) {
  const ref = useRef<HTMLTextAreaElement>(null);
  const wrap = (before: string, after = before, placeholder = "text") => {
    const el = ref.current;
    if (!el) return;
    const a = el.selectionStart;
    const b = el.selectionEnd;
    const picked = value.slice(a, b) || placeholder;
    const next = value.slice(0, a) + before + picked + after + value.slice(b);
    set(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(a + before.length, a + before.length + picked.length);
    });
  };
  const insertLine = (line: string) => {
    const el = ref.current;
    const at = el ? el.selectionEnd : value.length;
    const pre = value.slice(0, at);
    const sep = pre && !pre.endsWith("\n") ? "\n\n" : pre.endsWith("\n\n") || !pre ? "" : "\n";
    set(`${pre}${sep}${line}\n${value.slice(at)}`);
  };
  return {
    ref,
    bold: () => wrap("**"),
    italic: () => wrap("_"),
    link: () => {
      const url = window.prompt("Link (https://…)");
      if (url && /^https?:\/\//i.test(url.trim())) wrap("[", `](${url.trim()})`, "link text");
    },
    list: () => insertLine("- "),
    insertLine,
  };
}

/** Reads picked files for sending (base64), keeping the total under 10 MB. */
async function readFiles(list: FileList | null, have: OutFile[]): Promise<{ files: OutFile[]; error: string }> {
  const out = [...have];
  let total = have.reduce((n, f) => n + f.size, 0);
  for (const f of Array.from(list ?? [])) {
    if (total + f.size > MAX_FILES) return { files: out, error: "Attachments can be 10 MB at most." };
    const data = await new Promise<string>((ok, bad) => {
      const r = new FileReader();
      r.onload = () => ok(String(r.result).replace(/^data:[^,]*,/, ""));
      r.onerror = () => bad(r.error);
      r.readAsDataURL(f);
    });
    out.push({ name: f.name, type: f.type || "application/octet-stream", size: f.size, data });
    total += f.size;
  }
  return { files: out, error: "" };
}

async function download(f: FileInfo) {
  const acc = getAccount();
  const res = await fetch(`/api/admin/mail/file?id=${f.id}`, { headers: acc ? { authorization: `Bearer ${acc.token}` } : {} });
  if (!res.ok) return;
  const url = URL.createObjectURL(await res.blob());
  const a = document.createElement("a");
  a.href = url;
  a.download = f.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

function useTemplate() {
  const [tpl, setTpl] = useState<MailTemplate>(DEFAULT_TEMPLATE);
  useEffect(() => {
    api<{ template: MailTemplate }>("admin/mail/template")
      .then((r) => setTpl(cleanTemplate(r.template)))
      .catch(() => {});
  }, []);
  return [tpl, setTpl] as const;
}

/* ---------------- the section ---------------- */

export function MailPanel({ sub, go, onUnread }: { sub: string; go: (sub: string) => void; onUnread: (n: number) => void }) {
  const phone = usePhone();
  if (sub === "template") return <TemplatePage back={() => go("")} />;
  if (sub === "new" || sub.startsWith("new/")) return <ComposePage draftId={Number(sub.slice(4)) || 0} back={() => go("")} sent={() => go("")} editTemplate={() => go("template")} />;
  const picked = /^t\/(\d+)$/.exec(sub);
  return <MailBox phone={phone} picked={picked ? Number(picked[1]) : 0} go={go} onUnread={onUnread} />;
}

function MailBox({ phone, picked, go, onUnread }: { phone: boolean; picked: number; go: (sub: string) => void; onUnread: (n: number) => void }) {
  // the admin header's button slot (AdminPortal's HEAD_ACTIONS)
  const [headSlot, setHeadSlot] = useState<HTMLElement | null>(null);
  useEffect(() => setHeadSlot(document.getElementById("admin-head-actions")), []);
  const [folder, setFolder] = useState<Folder>("inbox");
  const [filter, setFilter] = useState<"all" | "unread" | "waiting">("all");
  const [q, setQ] = useState("");
  const [data, setData] = useState<ListData | null>(null);
  const [desk, setDesk] = useState(0);
  const open = phone ? picked : desk || picked;

  const load = useCallback(() => {
    api<ListData>(`admin/mail?${new URLSearchParams({ folder, filter, q })}`)
      .then((r) => {
        setData(r);
        onUnread(r.counts?.unread ?? 0);
      })
      .catch(() => setData((d) => d ?? { threads: [], counts: null, sentMonth: 0, included: 3000 }));
  }, [folder, filter, q, onUnread]);
  useEffect(() => {
    const id = setTimeout(load, q ? 250 : 0);
    return () => clearTimeout(id);
  }, [load, q]);
  // new mail shows up without a reload
  useEffect(() => {
    const id = setInterval(() => document.visibilityState === "visible" && load(), 60_000);
    return () => clearInterval(id);
  }, [load]);

  const threads = useMemo(() => data?.threads ?? [], [data]);
  // a computer opens the newest conversation in the reading pane
  useEffect(() => {
    if (phone || desk || picked || folder === "drafts") return;
    if (threads[0]) setDesk(threads[0].id);
  }, [phone, desk, picked, threads, folder]);

  const pick = (id: number) => {
    if (phone) go(`t/${id}`);
    else setDesk(id);
  };
  const changeFolder = (f: Folder) => {
    setFolder(f);
    setFilter("all");
    setDesk(0);
  };
  const counts = data?.counts;
  const countFor = (f: Folder) => (f === "inbox" ? counts?.unread : f === "drafts" ? counts?.drafts : f === "spam" ? counts?.spam : 0) || "";
  const after = (moved: boolean) => {
    if (moved && !phone) {
      const i = threads.findIndex((t) => t.id === open);
      const next = threads[i + 1] ?? threads[i - 1];
      setDesk(next && next.id !== open ? next.id : 0);
    }
    if (moved && phone) go("");
    load();
  };

  const head = headSlot
    ? createPortal(
        <>
          <button type="button" className={`${m.lime} ${m.deskOnly}`} onClick={() => go("new")}>
            {icons.plus}
            New email
          </button>
          <select className={`${m.folderPill} ${m.phoneOnly}`} aria-label="Folder" value={folder} onChange={(e) => changeFolder(e.target.value as Folder)}>
            {FOLDERS.map(([f, label]) => (
              <option key={f} value={f}>
                {label}
              </option>
            ))}
          </select>
        </>,
        headSlot,
      )
    : null;

  if (phone && open) return <ThreadView id={open} phone back={() => go("")} after={after} editTemplate={() => go("template")} />;

  const list = (
    <div className={m.listCol}>
      <div className={m.listTop}>
        <label className={m.search}>
          {icons.search}
          <span className={m.sr}>Search mail</span>
          <input type="search" placeholder="Search mail" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
        {folder !== "drafts" && (
          <div className={m.chips} role="group" aria-label="Show">
            <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
              All
            </button>
            <button type="button" aria-pressed={filter === "unread"} onClick={() => setFilter("unread")}>
              Unread{folder === "inbox" && counts?.unread ? ` · ${counts.unread}` : ""}
            </button>
            <button type="button" aria-pressed={filter === "waiting"} onClick={() => setFilter("waiting")}>
              Waiting for reply
            </button>
          </div>
        )}
      </div>
      <div className={m.rows}>
        {folder === "drafts"
          ? (data?.drafts ?? []).map((d) => (
              <button key={d.id} type="button" className={m.row} onClick={() => (d.thread ? pick(d.thread) : go(`new/${d.id}`))}>
                <span className={m.rowTop}>
                  <span className={m.dot} />
                  <span className={m.from}>{d.thread ? `To ${d.peer_name || d.peer}` : parseList(d.to_json).join(", ") || "No recipient yet"}</span>
                  <span className={m.time}>{when(d.updated)}</span>
                </span>
                <span className={m.subj}>{d.subject || d.tsubject || "(no subject)"}</span>
                <span className={m.snip}>{d.body.replace(/\s+/g, " ").slice(0, 120) || " "}</span>
              </button>
            ))
          : threads.map((t) => (
              <button key={t.id} type="button" className={m.row} aria-current={!phone && open === t.id ? "true" : undefined} data-unread={t.unread ? "" : undefined} onClick={() => pick(t.id)}>
                <span className={m.rowTop}>
                  <span className={m.dot} />
                  <span className={m.from}>{folder === "sent" && !t.has_in ? `To ${t.peer}` : t.peer_name || t.peer}</span>
                  {!!t.has_att && (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--a-muted)" strokeWidth="2" strokeLinecap="round" role="img" aria-label="Has an attachment">
                      <path d="m21 12-8.5 8.5a5 5 0 0 1-7-7L14 5a3.3 3.3 0 0 1 4.7 4.7l-8.5 8.5a1.7 1.7 0 0 1-2.4-2.4L15.5 8" />
                    </svg>
                  )}
                  <span className={m.time}>{when(t.last_at)}</span>
                </span>
                <span className={m.subj}>{t.subject}</span>
                <span className={m.snip}>{t.snippet || " "}</span>
              </button>
            ))}
        {data && !(folder === "drafts" ? data.drafts?.length : threads.length) && <p className={m.empty}>{q ? "Nothing matches." : folder === "inbox" ? "No mail yet." : "Nothing here."}</p>}
      </div>
    </div>
  );

  if (phone)
    return (
      <>
        {head}
        <div className={m.phoneAddr}>hello@gamelake.com</div>
        <div className={m.phoneList}>{list}</div>
        <button type="button" className={m.fab} onClick={() => go("new")}>
          {icons.plus}
          New email
        </button>
      </>
    );

  return (
    <>
      {head}
      <div className={m.box}>
        <div className={m.folders}>
          {FOLDERS.map(([f, label]) => (
            <button key={f} type="button" aria-current={folder === f ? "true" : undefined} onClick={() => changeFolder(f)}>
              <span>{label}</span>
              <span className={m.count}>{countFor(f)}</span>
            </button>
          ))}
          <button type="button" className={m.tplLink} onClick={() => go("template")}>
            Email template
          </button>
          <div className={m.usage}>
            <div className={m.usageCap}>This month</div>
            <div>
              {(data?.sentMonth ?? 0).toLocaleString()} of {(data?.included ?? 3000).toLocaleString()} sends used
            </div>
            <div className={m.bar}>
              <div style={{ width: `${Math.min(100, ((data?.sentMonth ?? 0) / (data?.included ?? 3000)) * 100)}%` }} />
            </div>
          </div>
        </div>
        {list}
        <section className={m.pane}>
          {open ? (
            <ThreadView key={open} id={open} position={threads.findIndex((t) => t.id === open) + 1} total={threads.length} back={() => setDesk(0)} after={after} editTemplate={() => go("template")} />
          ) : (
            <p className={m.empty}>{folder === "drafts" ? "Open a draft to keep writing." : "Pick a message."}</p>
          )}
        </section>
      </div>
    </>
  );
}

/* ---------------- one conversation ---------------- */

function ThreadView({
  id,
  phone,
  position,
  total,
  back,
  after,
  editTemplate,
}: {
  id: number;
  phone?: boolean;
  position?: number;
  total?: number;
  back: () => void;
  after: (moved: boolean) => void;
  editTemplate: () => void;
}) {
  const [data, setData] = useState<ThreadData | null>(null);
  const [pics, setPics] = useState(false);
  const load = useCallback(() => {
    api<ThreadData>(`admin/mail/thread?id=${id}`)
      .then(setData)
      .catch(() => setData(null));
  }, [id]);
  useEffect(load, [load]);
  const act = (action: string, moved = true) => void api("admin/mail/action", { method: "POST", body: { ids: [id], action } }).then(() => after(moved));
  if (!data) return <p className={m.empty}>Loading…</p>;
  const t = data.thread;
  const lastIn = [...data.messages].reverse().find((x) => x.dir === "in");
  const hasRemote = data.messages.some((x) => x.html && /<img[^>]+src=["']?https?:/i.test(x.html));

  const tools = (
    <>
      {t.folder === "trash" || t.folder === "archive" || t.folder === "spam" ? (
        <button type="button" aria-label="Move to Inbox" title="Move to Inbox" className={m.tool} onClick={() => act(t.folder === "spam" ? "notspam" : "inbox")}>
          {icons.inbox}
        </button>
      ) : (
        <button type="button" aria-label="Archive" title="Archive" className={m.tool} onClick={() => act("archive")}>
          {icons.archive}
        </button>
      )}
      <button type="button" aria-label="Mark as unread" title="Mark as unread" className={m.tool} onClick={() => act("unread", phone ?? false)}>
        {icons.unread}
      </button>
      {t.folder !== "spam" && (
        <button type="button" aria-label="Spam" title="Spam (their next emails go to Spam too)" className={m.tool} onClick={() => act("spam")}>
          {icons.spam}
        </button>
      )}
      <button
        type="button"
        aria-label={t.folder === "trash" ? "Delete forever" : "Delete"}
        title={t.folder === "trash" ? "Delete forever" : "Delete"}
        className={m.tool}
        onClick={() => {
          if (t.folder === "trash" && !window.confirm("Delete this conversation for good?")) return;
          act(t.folder === "trash" ? "delete" : "trash");
        }}
      >
        {icons.trash}
      </button>
    </>
  );

  return (
    <div className={phone ? m.phoneThread : m.paneInner}>
      {phone ? (
        <div className={m.phoneBar}>
          <button type="button" className={m.backBtn} onClick={back} aria-label="Back to Inbox">
            {icons.back}
            Inbox
          </button>
          <span className={m.phoneTools}>{tools}</span>
        </div>
      ) : (
        <div className={m.toolbar}>
          {tools}
          {!!total && !!position && (
            <span className={m.pos}>
              {position} of {total}
            </span>
          )}
        </div>
      )}
      <div className={m.read}>
        <h2 className={m.subject}>{t.subject}</h2>
        {t.folder === "spam" && <p className={m.warn}>In Spam. Emails here are deleted after 30 days.</p>}
        {hasRemote && !pics && (
          <p className={m.pics}>
            Pictures from the web are hidden.{" "}
            <button type="button" onClick={() => setPics(true)}>
              Show pictures
            </button>
          </p>
        )}
        {data.messages.map((x) => (
          <article key={x.id} className={m.msg} data-out={x.dir === "out" ? "" : undefined}>
            <div className={m.msgHead}>
              <span className={m.avatar}>{x.dir === "out" ? "GL" : initialsOf(x.from_name, x.from_addr)}</span>
              <div className={m.who}>
                <div>
                  <b>{x.dir === "out" ? `GameLake${x.sent_by ? ` (${x.sent_by})` : ""}` : x.from_name || x.from_addr}</b>{" "}
                  <span className={m.addr}>&lt;{x.from_addr}&gt;</span>
                </div>
                <div className={m.to}>to {parseList(x.to_json).join(", ") || "hello@gamelake.com"}</div>
              </div>
              <span className={m.at}>{longWhen(x.at)}</span>
            </div>
            {x.note && <p className={m.warn}>{x.note}</p>}
            {x.dir === "in" && x.html ? <MailFrame html={x.html} pictures={pics} /> : <div className={m.text}>{x.dir === "out" && x.body ? bodyText(x.body) : x.text}</div>}
            {!!x.files.length && (
              <div className={m.files}>
                {x.files.map((f) => (
                  <button key={f.id} type="button" className={m.fileChip} onClick={() => void download(f)}>
                    {icons.file}
                    {f.name} · {size(f.size)}
                  </button>
                ))}
              </div>
            )}
          </article>
        ))}
        {lastIn && t.folder !== "trash" && <ReplyBox key={t.id} thread={t} to={lastIn} draft={data.draft} phone={phone} sent={() => (load(), after(false))} editTemplate={editTemplate} />}
      </div>
    </div>
  );
}

/* ---------------- reply ---------------- */

function useDraftSaver(base: () => Record<string, unknown>, deps: unknown[], initial: number) {
  const [id, setId] = useState(initial);
  const [state, setState] = useState<"" | "saving" | "saved">(initial ? "saved" : "");
  const first = useRef(true);
  const idRef = useRef(initial);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    setState("saving");
    const timer = setTimeout(() => {
      api<{ id: number }>("admin/mail/draft", { method: "PUT", body: { ...base(), id: idRef.current || undefined } })
        .then((r) => {
          idRef.current = r.id;
          setId(r.id);
          setState("saved");
        })
        .catch(() => setState(""));
    }, 1200);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  const drop = () => {
    if (idRef.current) void api(`admin/mail/draft?id=${idRef.current}`, { method: "DELETE" }).catch(() => {});
    idRef.current = 0;
    setId(0);
    setState("");
  };
  return { id, state, drop };
}

function Seg({ value, set }: { value: boolean; set: (b: boolean) => void }) {
  return (
    <div className={m.seg} role="group" aria-label="Template">
      <button type="button" aria-pressed={value} onClick={() => set(true)}>
        Branded
      </button>
      <button type="button" aria-pressed={!value} onClick={() => set(false)}>
        Plain
      </button>
    </div>
  );
}

function ReplyBox({ thread, to, draft, phone, sent, editTemplate }: { thread: Thread; to: Msg; draft: Draft | null; phone?: boolean; sent: () => void; editTemplate: () => void }) {
  const [tpl] = useTemplate();
  const [body, setBody] = useState(draft?.body ?? "");
  const [branded, setBranded] = useState(draft ? !!draft.branded : true);
  const [files, setFiles] = useState<OutFile[]>([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [preview, setPreview] = useState(false);
  const ed = useEditor(body, setBody);
  const fileRef = useRef<HTMLInputElement>(null);
  const saver = useDraftSaver(() => ({ thread: thread.id, to: [to.from_addr], subject: "", body, branded, sig: true }), [body, branded], draft?.id ?? 0);
  const name = to.from_name || to.from_addr;
  const quote = { who: name, when: new Date(to.at * 1000).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }), text: to.text };

  const send = () => {
    if (!body.trim() || busy) return;
    setBusy(true);
    setErr("");
    api("admin/mail/send", { method: "POST", body: { thread: thread.id, to: [to.from_addr], body, branded, sig: true, files, draft: saver.id || undefined } })
      .then(() => {
        setBody("");
        setFiles([]);
        saver.drop();
        sent();
      })
      .catch((e) => setErr(errorText(e)))
      .finally(() => setBusy(false));
  };

  return (
    <div className={phone ? m.replySheet : m.reply}>
      {phone && <div className={m.grab} />}
      <div className={m.replyHead}>
        {!phone && icons.reply}
        <span>
          {phone ? (
            "Reply from hello@gamelake.com"
          ) : (
            <>
              Reply to <b>{name}</b> from hello@gamelake.com
            </>
          )}
        </span>
        <span className={m.saved}>{phone ? <Seg value={branded} set={setBranded} /> : saver.state === "saved" ? "Draft saved" : saver.state === "saving" ? "Saving…" : ""}</span>
      </div>
      <label className={m.sr} htmlFor={`reply-${thread.id}`}>
        Reply
      </label>
      <textarea id={`reply-${thread.id}`} ref={ed.ref} className={m.replyText} value={body} onChange={(e) => setBody(e.target.value)} placeholder={`Write to ${name}…`} />
      {!phone && (
        <div className={m.sigLine}>
          <button type="button" onClick={editTemplate} title="Edit the signature and template">
            {[tpl.sigName, tpl.sigLine, tpl.sigLinkLabel].filter(Boolean).join(" · ")} <span className={m.sigNote}>(signature, added automatically)</span>
          </button>
        </div>
      )}
      {!!files.length && (
        <div className={m.files} style={{ padding: "0 16px 10px" }}>
          {files.map((f, i) => (
            <span key={`${f.name}${i}`} className={m.fileChip}>
              {icons.file}
              {f.name} · {size(f.size)}
              <button type="button" aria-label={`Remove ${f.name}`} onClick={() => setFiles(files.filter((_, j) => j !== i))}>
                ×
              </button>
            </span>
          ))}
        </div>
      )}
      {err && <p className={m.err}>{err}</p>}
      <div className={m.replyTools}>
        {!phone && (
          <>
            <button type="button" aria-label="Bold" className={m.fmt} onClick={ed.bold}>
              <b>B</b>
            </button>
            <button type="button" aria-label="Italic" className={m.fmt} onClick={ed.italic}>
              <i>I</i>
            </button>
            <button type="button" aria-label="Add link" className={m.fmt} onClick={ed.link}>
              {icons.link}
            </button>
          </>
        )}
        <button type="button" aria-label="Attach a file" className={phone ? m.attachBig : m.fmt} onClick={() => fileRef.current?.click()}>
          {icons.clip17}
        </button>
        <input
          ref={fileRef}
          type="file"
          multiple
          hidden
          onChange={(e) => {
            void readFiles(e.target.files, files).then((r) => {
              setFiles(r.files);
              setErr(r.error);
            });
            e.target.value = "";
          }}
        />
        {phone ? (
          <span className={m.sigSmall}>+ signature</span>
        ) : (
          <>
            <Seg value={branded} set={setBranded} />
            <button type="button" className={m.linkBtn} onClick={() => setPreview(true)}>
              Preview
            </button>
          </>
        )}
        <button type="button" className={`${m.lime} ${m.sendBtn}`} disabled={busy || !body.trim()} onClick={send}>
          {busy ? "Sending…" : "Send"}
          {icons.send}
        </button>
      </div>
      {preview && (
        <PreviewSheet onClose={() => setPreview(false)} title={`Preview: what ${name} will see`}>
          <MailFrame html={renderMail({ body: body || " ", branded, sig: true, tpl, quote, why: "You're getting this because you wrote to hello@gamelake.com." }).html} pictures />
        </PreviewSheet>
      )}
    </div>
  );
}

function PreviewSheet({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return createPortal(
    <div className={m.scrim} onClick={onClose}>
      <div className={m.sheet} role="dialog" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <div className={m.sheetHead}>
          <span className={m.cap}>{title}</span>
          <button type="button" className={m.close} aria-label="Close" onClick={onClose}>
            ×
          </button>
        </div>
        <div className={m.previewWell}>{children}</div>
      </div>
    </div>,
    document.body,
  );
}

/* ---------------- new email ---------------- */

function AddressRow({ label, list, set, id }: { label: string; list: string[]; set: (l: string[]) => void; id: string }) {
  const [text, setText] = useState("");
  const add = (raw: string) => {
    const adds = raw
      .split(/[\s,;]+/)
      .map((x) => x.trim().toLowerCase())
      .filter(Boolean);
    if (!adds.length) return;
    set([...new Set([...list, ...adds])].slice(0, 50));
    setText("");
  };
  return (
    <div className={m.field}>
      <label htmlFor={id} className={m.fieldLabel}>
        {label}
      </label>
      <div className={m.addrs}>
        {list.map((a) => (
          <span key={a} className={m.addrChip} data-bad={isEmail(a) ? undefined : ""}>
            {a}
            <button type="button" aria-label={`Remove ${a}`} onClick={() => set(list.filter((x) => x !== a))}>
              ×
            </button>
          </span>
        ))}
        <input
          id={id}
          value={text}
          onChange={(e) => (/[,;\s]$/.test(e.target.value) ? add(e.target.value) : setText(e.target.value))}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add(text);
            } else if (e.key === "Backspace" && !text && list.length) set(list.slice(0, -1));
          }}
          onBlur={() => add(text)}
          onPaste={(e) => {
            e.preventDefault();
            add(e.clipboardData.getData("text"));
          }}
        />
      </div>
    </div>
  );
}

const SAMPLE = "Hi Sam,\n\nThanks for getting in touch. Here's how the email looks with your template.\n\n[button: Play Pool](https://gamelake.com/games/pool-game/)";

function ComposePage({ draftId, back, sent, editTemplate }: { draftId: number; back: () => void; sent: () => void; editTemplate: () => void }) {
  const [tpl] = useTemplate();
  const [to, setTo] = useState<string[]>([]);
  const [cc, setCc] = useState<string[]>([]);
  const [bcc, setBcc] = useState<string[]>([]);
  const [showCc, setShowCc] = useState(false);
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [branded, setBranded] = useState(true);
  const [sig, setSig] = useState(true);
  const [files, setFiles] = useState<OutFile[]>([]);
  const [view, setView] = useState<"computer" | "phone">("computer");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [gamePick, setGamePick] = useState(false);
  const [loaded, setLoaded] = useState(!draftId);
  const ed = useEditor(body, setBody);
  const fileRef = useRef<HTMLInputElement>(null);
  const saver = useDraftSaver(() => ({ to, cc, bcc, subject, body, branded, sig }), [to, cc, bcc, subject, body, branded, sig, loaded], draftId);

  useEffect(() => {
    if (!draftId) return;
    api<ListData>("admin/mail?folder=drafts")
      .then((r) => {
        const d = r.drafts?.find((x) => x.id === draftId);
        if (d) {
          setTo(parseList(d.to_json));
          setSubject(d.subject);
          setBody(d.body);
        }
      })
      .finally(() => setLoaded(true));
  }, [draftId]);

  const rendered = useMemo(() => renderMail({ body: body.trim() ? body : SAMPLE, branded, sig, tpl }), [body, branded, sig, tpl]);
  const send = (test: boolean) => {
    setBusy(true);
    setMsg("");
    api<{ to?: string }>(test ? "admin/mail/test" : "admin/mail/send", { method: "POST", body: { to, cc, bcc, subject, body, branded, sig, files, draft: saver.id || undefined } })
      .then((r) => {
        if (test) setMsg(`Test sent to ${r.to}.`);
        else {
          saver.drop();
          sent();
        }
      })
      .catch((e) => setMsg(errorText(e)))
      .finally(() => setBusy(false));
  };
  const who = to[0]?.replace(/@.*/, "") ?? "";
  const pickable = useMemo(() => [...games].filter((g) => !g.playtest).sort((a, b) => a.name.en.localeCompare(b.name.en)), []);

  return (
    <div className={m.page}>
      <header className={m.pageHead}>
        <div>
          <button type="button" className={m.crumb} onClick={back}>
            {icons.back}
            Inbox
          </button>
          <h1 className={m.h1}>New email</h1>
        </div>
        <div className={m.headBtns}>
          <button
            type="button"
            className={m.ghost}
            onClick={() => {
              if (body.trim() && !window.confirm("Throw this email away?")) return;
              saver.drop();
              back();
            }}
          >
            Discard
          </button>
          <button type="button" className={m.ghost} disabled={busy || !body.trim()} onClick={() => send(true)}>
            Send test to myself
          </button>
          <button type="button" className={m.lime} disabled={busy || !body.trim() || !to.length} onClick={() => send(false)}>
            {busy ? "Sending…" : "Send"}
            {icons.send}
          </button>
        </div>
      </header>
      {msg && <p className={msg.startsWith("Test sent") ? m.ok : m.err}>{msg}</p>}
      <div className={m.composeCols}>
        <form className={m.form} onSubmit={(e) => e.preventDefault()}>
          <div className={m.field}>
            <span className={m.fieldLabel}>From</span>
            <span>GameLake &lt;hello@gamelake.com&gt;</span>
          </div>
          <div className={m.toRow}>
            <AddressRow label="To" id="mail-to" list={to} set={setTo} />
            {!showCc && (
              <button type="button" className={m.ccBtn} onClick={() => setShowCc(true)}>
                Cc / Bcc
              </button>
            )}
          </div>
          {showCc && (
            <>
              <AddressRow label="Cc" id="mail-cc" list={cc} set={setCc} />
              <AddressRow label="Bcc" id="mail-bcc" list={bcc} set={setBcc} />
            </>
          )}
          <div className={m.field}>
            <label htmlFor="mail-subj" className={m.fieldLabel}>
              Subject
            </label>
            <input id="mail-subj" className={m.subjInput} value={subject} onChange={(e) => setSubject(e.target.value)} />
          </div>
          <div className={m.fmtRow}>
            <button type="button" aria-label="Bold" className={m.fmt} onClick={ed.bold}>
              <b>B</b>
            </button>
            <button type="button" aria-label="Italic" className={m.fmt} onClick={ed.italic}>
              <i>I</i>
            </button>
            <button type="button" aria-label="Bulleted list" className={m.fmt} onClick={ed.list}>
              {icons.list}
            </button>
            <button type="button" aria-label="Add link" className={m.fmt} onClick={ed.link}>
              {icons.link}
            </button>
            <span className={m.gameWrap}>
              <button type="button" className={m.fmtText} aria-expanded={gamePick} onClick={() => setGamePick((v) => !v)}>
                + Game button
              </button>
              {gamePick && (
                <select
                  className={m.gameSelect}
                  aria-label="Game for the button"
                  defaultValue=""
                  onChange={(e) => {
                    const g = pickable.find((x) => x.id === e.target.value);
                    if (g) ed.insertLine(`[button: Play ${g.name.en}](https://gamelake.com/games/${g.slug.en}/)`);
                    setGamePick(false);
                  }}
                >
                  <option value="" disabled>
                    Pick a game…
                  </option>
                  {pickable.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.name.en}
                    </option>
                  ))}
                </select>
              )}
            </span>
            <button type="button" aria-label="Attach a file" className={m.fmt} onClick={() => fileRef.current?.click()}>
              {icons.clip17}
            </button>
            <input
              ref={fileRef}
              type="file"
              multiple
              hidden
              onChange={(e) => {
                void readFiles(e.target.files, files).then((r) => {
                  setFiles(r.files);
                  setMsg(r.error);
                });
                e.target.value = "";
              }}
            />
            <span className={m.segRight}>
              <Seg value={branded} set={setBranded} />
            </span>
          </div>
          <label htmlFor="mail-body" className={m.sr}>
            Message
          </label>
          <textarea id="mail-body" ref={ed.ref} className={m.bodyText} value={body} onChange={(e) => setBody(e.target.value)} />
          <div className={m.formFoot}>
            {files.map((f, i) => (
              <span key={`${f.name}${i}`} className={m.fileChip}>
                {icons.file}
                {f.name} · {size(f.size)}
                <button type="button" aria-label={`Remove ${f.name}`} onClick={() => setFiles(files.filter((_, j) => j !== i))}>
                  ×
                </button>
              </span>
            ))}
            <span className={m.draftState}>{saver.state === "saved" ? "Draft saved" : saver.state === "saving" ? "Saving…" : ""}</span>
            <label className={m.check}>
              <input type="checkbox" checked={sig} onChange={(e) => setSig(e.target.checked)} />
              Add my signature
            </label>
          </div>
        </form>
        <aside className={m.previewCol}>
          <div className={m.previewHead}>
            <span className={m.cap}>Preview: what {who || "they"} will see</span>
            <div className={m.seg} role="group" aria-label="Preview size">
              <button type="button" aria-pressed={view === "computer"} onClick={() => setView("computer")}>
                Computer
              </button>
              <button type="button" aria-pressed={view === "phone"} onClick={() => setView("phone")}>
                Phone
              </button>
            </div>
          </div>
          <div className={m.previewWell}>
            <div className={view === "phone" ? m.asPhone : m.asComputer}>
              <MailFrame html={rendered.html} pictures />
            </div>
            <button type="button" className={m.linkBtn} onClick={editTemplate}>
              Edit signature, header and footer
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* ---------------- email template ---------------- */

function TemplatePage({ back }: { back: () => void }) {
  const [saved, setSaved] = useTemplate();
  const [tpl, setTpl] = useState<MailTemplate>(saved);
  const [branded, setBranded] = useState(true);
  const [view, setView] = useState<"computer" | "phone">("computer");
  const [state, setState] = useState("");
  useEffect(() => setTpl(saved), [saved]);
  const set = <K extends keyof MailTemplate>(k: K, v: MailTemplate[K]) => setTpl((t) => ({ ...t, [k]: v }));
  const dirty = JSON.stringify(tpl) !== JSON.stringify(saved);
  const rendered = useMemo(
    () =>
      renderMail({
        body: SAMPLE,
        branded,
        sig: true,
        tpl: cleanTemplate(tpl),
        quote: { who: "Sam Okafor", when: "18 Nov 2026", text: "Hi! Is it fine to embed Pool on our school's game page?" },
        why: "You're getting this because you wrote to hello@gamelake.com.",
      }).html,
    [tpl, branded],
  );
  const save = () => {
    setState("Saving…");
    api<{ template: MailTemplate }>("admin/mail/template", { method: "PUT", body: tpl })
      .then((r) => {
        setSaved(cleanTemplate(r.template));
        setState("Saved. Every email from now on uses it.");
      })
      .catch(() => setState("Couldn't save."));
  };
  const text = (k: "tagline" | "sigName" | "sigLine" | "sigLinkLabel" | "sigLinkUrl" | "initials" | "footerNote" | "testTo", label: string, hint?: string, max = 120) => (
    <label className={m.tField}>
      <span>{label}</span>
      <input value={tpl[k]} maxLength={max} onChange={(e) => set(k, e.target.value)} />
      {hint && <small>{hint}</small>}
    </label>
  );
  return (
    <div className={m.page}>
      <header className={m.pageHead}>
        <div>
          <button type="button" className={m.crumb} onClick={back}>
            {icons.back}
            Inbox
          </button>
          <h1 className={m.h1}>Email template</h1>
        </div>
        <div className={m.headBtns}>
          <button type="button" className={m.ghost} disabled={!dirty} onClick={() => setTpl(saved)}>
            Undo changes
          </button>
          <button type="button" className={m.lime} disabled={!dirty} onClick={save}>
            Save template
          </button>
        </div>
      </header>
      {state && <p className={state.startsWith("Saved") ? m.ok : m.muted}>{state}</p>}
      <div className={m.composeCols}>
        <div className={m.form}>
          <fieldset className={m.group}>
            <legend>Header</legend>
            {text("tagline", "Line on the right", "Leave empty for just the logo.")}
          </fieldset>
          <fieldset className={m.group}>
            <legend>Signature</legend>
            {text("sigName", "Name", undefined, 80)}
            {text("sigLine", "Second line", "e.g. GameLake")}
            <div className={m.pair}>
              {text("sigLinkLabel", "Link text", undefined, 80)}
              {text("sigLinkUrl", "Link", "https://…", 300)}
            </div>
            {text("initials", "Badge letters", "1–3 letters in the round badge. Empty = no badge.", 3)}
          </fieldset>
          <fieldset className={m.group}>
            <legend>Footer</legend>
            {tpl.footerLinks.map((l, i) => (
              <div key={i} className={m.pair}>
                <label className={m.tField}>
                  <span>Link {i + 1}</span>
                  <input value={l.label} maxLength={40} onChange={(e) => set("footerLinks", tpl.footerLinks.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))} />
                </label>
                <label className={m.tField}>
                  <span>Goes to</span>
                  <span className={m.withX}>
                    <input value={l.url} maxLength={300} onChange={(e) => set("footerLinks", tpl.footerLinks.map((x, j) => (j === i ? { ...x, url: e.target.value } : x)))} />
                    <button type="button" aria-label={`Remove link ${i + 1}`} onClick={() => set("footerLinks", tpl.footerLinks.filter((_, j) => j !== i))}>
                      ×
                    </button>
                  </span>
                </label>
              </div>
            ))}
            {tpl.footerLinks.length < 5 && (
              <button type="button" className={m.linkBtn} onClick={() => set("footerLinks", [...tpl.footerLinks, { label: "", url: "https://gamelake.com/" }])}>
                + Add a link
              </button>
            )}
            <label className={m.tField}>
              <span>Footer note</span>
              <textarea value={tpl.footerNote} maxLength={300} rows={2} onChange={(e) => set("footerNote", e.target.value)} />
              <small>Replies also get “You&apos;re getting this because you wrote to hello@gamelake.com.”</small>
            </label>
          </fieldset>
          <fieldset className={m.group}>
            <legend>Tests</legend>
            {text("testTo", "Your own address", "Where “Send test to myself” goes.", 254)}
          </fieldset>
        </div>
        <aside className={m.previewCol}>
          <div className={m.previewHead}>
            <span className={m.cap}>Preview{dirty ? " (not saved yet)" : ""}</span>
            <span className={m.previewSegs}>
              <Seg value={branded} set={setBranded} />
              <span className={m.seg} role="group" aria-label="Preview size">
                <button type="button" aria-pressed={view === "computer"} onClick={() => setView("computer")}>
                  Computer
                </button>
                <button type="button" aria-pressed={view === "phone"} onClick={() => setView("phone")}>
                  Phone
                </button>
              </span>
            </span>
          </div>
          <div className={m.previewWell}>
            <div className={view === "phone" ? m.asPhone : m.asComputer}>
              <MailFrame html={rendered} pictures />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
