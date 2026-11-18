/**
 * Emails sent from Admin › Inbox (hello@gamelake.com): the branded and plain layouts, built from the text typed in the
 * composer and the template settings (signature, header line, footer) edited in Admin › Inbox › Template.
 * Shared by the API (what is really sent) and the admin page (the live preview), so the preview is exactly the email.
 * No browser or server APIs here.
 *
 * The composer's text is plain text with a few marks: **bold**, _italic_, [words](https://link),
 * [button: words](https://link) for a GameLake button, and lines starting "- " for a list. Everything else is escaped.
 */

export type MailLink = { label: string; url: string };
export type MailTemplate = {
  /** Small line on the right of the navy header. */
  tagline: string;
  sigName: string;
  /** Under the name, e.g. "GameLake". */
  sigLine: string;
  /** Shown next to sigLine and linked. */
  sigLinkLabel: string;
  sigLinkUrl: string;
  /** Letters in the round badge beside the signature (1–3). */
  initials: string;
  footerLinks: MailLink[];
  footerNote: string;
  /** Where "Send test to myself" goes. */
  testTo: string;
};

export const DEFAULT_TEMPLATE: MailTemplate = {
  tagline: "Come play by the lake.",
  sigName: "Shoaib Anjum",
  sigLine: "GameLake",
  sigLinkLabel: "gamelake.com",
  sigLinkUrl: "https://gamelake.com/",
  initials: "SA",
  footerLinks: [
    { label: "Games", url: "https://gamelake.com/" },
    { label: "Play together", url: "https://gamelake.com/together/" },
    { label: "Leaderboard", url: "https://gamelake.com/leaderboard/" },
  ],
  footerNote: "GameLake is run by Escenders.",
  testTo: "",
};

const LIMITS = { line: 120, note: 300, url: 300, links: 5 };
const str = (v: unknown, max: number, fallback: string) => (typeof v === "string" ? v.replace(/[\r\n]+/g, " ").trim().slice(0, max) : fallback);
export const safeUrl = (u: string) => (/^(https:\/\/|http:\/\/|mailto:)[^\s"'<>]+$/i.test(u) ? u : "");
export const isEmail = (e: string) => /^[^\s@<>"',;:()[\]\\]{1,64}@[A-Za-z0-9.-]{1,253}\.[A-Za-z]{2,24}$/.test(e);

/** Anything stored or sent in as template settings, cleaned. Unknown or bad values fall back to the defaults. */
export function cleanTemplate(raw: unknown): MailTemplate {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const d = DEFAULT_TEMPLATE;
  const links = Array.isArray(r.footerLinks)
    ? r.footerLinks
        .map((l) => {
          const o = (l && typeof l === "object" ? l : {}) as Record<string, unknown>;
          return { label: str(o.label, 40, ""), url: safeUrl(str(o.url, LIMITS.url, "")) };
        })
        .filter((l) => l.label && l.url)
        .slice(0, LIMITS.links)
    : d.footerLinks;
  const testTo = str(r.testTo, 254, "");
  return {
    tagline: str(r.tagline, LIMITS.line, d.tagline),
    sigName: str(r.sigName, 80, d.sigName),
    sigLine: str(r.sigLine, LIMITS.line, d.sigLine),
    sigLinkLabel: str(r.sigLinkLabel, 80, d.sigLinkLabel),
    sigLinkUrl: safeUrl(str(r.sigLinkUrl, LIMITS.url, d.sigLinkUrl)),
    initials: str(r.initials, 3, d.initials).toUpperCase(),
    footerLinks: links,
    footerNote: str(r.footerNote, LIMITS.note, d.footerNote),
    testTo: isEmail(testTo) ? testTo : "",
  };
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

const FONT = "Figtree, 'Helvetica Neue', Helvetica, Arial, sans-serif";
const NAVY = "#0D1420";
const LIME = "#C8F53B";
const INK = "#1B2433";
const MUTED = "#5A6779";
const LINK = "#4C6A00";

/** One line of the composer's text → HTML (escaped first, then the few marks). */
function inline(line: string): string {
  let h = esc(line);
  h = h.replace(/\[([^\]]{1,200})\]\(([^)\s]{1,500})\)/g, (_m, label: string, url: string) => {
    const u = safeUrl(url.replace(/&amp;/g, "&"));
    if (!u) return label;
    return `<a href="${esc(u)}" style="color:${LINK};text-decoration:underline">${label}</a>`;
  });
  h = h.replace(/\*\*([^*]{1,500})\*\*/g, "<strong>$1</strong>");
  h = h.replace(/(^|[\s(])_([^_]{1,500})_(?=$|[\s.,!?;:)])/g, "$1<em>$2</em>");
  return h;
}

const BUTTON = /^\[button:\s*([^\]]{1,80})\]\(([^)\s]{1,500})\)\s*$/i;

/** The composer's text → HTML blocks for the email body. */
export function bodyHtml(text: string, size = 16): string {
  const out: string[] = [];
  const paras = text.replace(/\r\n?/g, "\n").trim().split(/\n{2,}/);
  for (const p of paras) {
    const lines = p.split("\n");
    if (lines.every((l) => /^\s*[-•]\s+/.test(l))) {
      out.push(
        `<ul style="margin:0 0 16px;padding-left:22px">${lines.map((l) => `<li style="margin:0 0 6px">${inline(l.replace(/^\s*[-•]\s+/, ""))}</li>`).join("")}</ul>`,
      );
      continue;
    }
    for (const chunk of splitButtons(lines)) {
      if (typeof chunk === "string") {
        if (chunk.trim()) out.push(`<p style="margin:0 0 16px">${chunk.split("\n").map(inline).join("<br>")}</p>`);
      } else {
        const u = safeUrl(chunk.url);
        if (!u) continue;
        out.push(
          `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 18px"><tr><td bgcolor="${LIME}" style="border-radius:10px">` +
            `<a href="${esc(u)}" style="display:inline-block;padding:12px 20px;font-family:${FONT};font-size:${size - 1}px;font-weight:700;color:#0F1826;text-decoration:none;border-radius:10px">${esc(chunk.label)}</a>` +
            `</td></tr></table>`,
        );
      }
    }
  }
  return out.join("");
}

function splitButtons(lines: string[]): (string | { label: string; url: string })[] {
  const out: (string | { label: string; url: string })[] = [];
  let buf: string[] = [];
  for (const l of lines) {
    const m = BUTTON.exec(l.trim());
    if (m) {
      if (buf.length) out.push(buf.join("\n"));
      buf = [];
      out.push({ label: m[1].trim(), url: m[2] });
    } else buf.push(l);
  }
  if (buf.length) out.push(buf.join("\n"));
  return out;
}

/** The composer's text → plain text (the marks taken out, links kept as "words (link)"). */
export function bodyText(text: string): string {
  return text
    .replace(/\r\n?/g, "\n")
    .trim()
    .split("\n")
    .map((l) => {
      const b = BUTTON.exec(l.trim());
      if (b) return `${b[1].trim()}: ${b[2]}`;
      return l
        .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1 ($2)")
        .replace(/\*\*([^*]+)\*\*/g, "$1")
        .replace(/(^|[\s(])_([^_]+)_(?=$|[\s.,!?;:)])/g, "$1$2");
    })
    .join("\n");
}

export type Quote = { who: string; when: string; text: string };
export type MailParts = { body: string; branded: boolean; sig: boolean; tpl: MailTemplate; quote?: Quote | null; why?: string };

function quoteText(q: Quote): string {
  const t = q.text.trim().slice(0, 1200);
  return t.length < q.text.trim().length ? `${t}…` : t;
}

/** The whole email: { html, text }. `why` is the footer's "you're getting this because…" line. */
export function renderMail(p: MailParts): { html: string; text: string } {
  const t = p.tpl;
  const sigLines = [t.sigName, [t.sigLine, t.sigLinkLabel].filter(Boolean).join(" · ")].filter(Boolean);
  const textParts = [bodyText(p.body)];
  if (p.sig && sigLines.length) textParts.push(`--\n${t.sigName}${t.sigLine ? `\n${t.sigLine}` : ""}${t.sigLinkUrl ? `\n${t.sigLinkUrl}` : ""}`);
  if (p.quote) textParts.push(`On ${p.quote.when}, ${p.quote.who} wrote:\n${quoteText(p.quote).split("\n").map((l) => `> ${l}`).join("\n")}`);
  if (p.branded) textParts.push([t.tagline, t.footerNote].filter(Boolean).join(" · "));
  const text = textParts.filter(Boolean).join("\n\n");

  const quoteHtml = p.quote
    ? `<div style="margin:0 0 4px;padding:12px 16px;border-radius:10px;background:#F3F5F8;color:${MUTED};font-size:13px;line-height:20px">` +
      `<div style="font-weight:700;margin:0 0 4px">On ${esc(p.quote.when)}, ${esc(p.quote.who)} wrote:</div>` +
      `<div>${esc(quoteText(p.quote)).replace(/\n/g, "<br>")}</div></div>`
    : "";

  if (!p.branded) {
    const sig = p.sig
      ? `<p style="margin:16px 0 0;color:${MUTED};font-size:14px;line-height:20px">--<br><strong style="color:${INK}">${esc(t.sigName)}</strong>${t.sigLine ? `<br>${esc(t.sigLine)}` : ""}${
          t.sigLinkUrl ? `<br><a href="${esc(t.sigLinkUrl)}" style="color:${LINK}">${esc(t.sigLinkLabel || t.sigLinkUrl)}</a>` : ""
        }</p>`
      : "";
    const html =
      `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>` +
      `<body style="margin:0;padding:16px;font-family:${FONT};font-size:15px;line-height:24px;color:${INK}">${bodyHtml(p.body, 15)}${sig}${quoteHtml ? `<div style="margin-top:20px">${quoteHtml}</div>` : ""}</body></html>`;
    return { html, text };
  }

  const sig = p.sig
    ? `<tr><td style="padding:0 32px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid #E1E6EE"><tr>` +
      (t.initials
        ? `<td width="58" style="padding:18px 0 26px;vertical-align:middle"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td width="44" height="44" align="center" bgcolor="${NAVY}" style="width:44px;height:44px;border-radius:22px;color:${LIME};font-family:${FONT};font-size:15px;font-weight:800">${esc(t.initials)}</td></tr></table></td>`
        : "") +
      `<td style="padding:18px 0 26px;vertical-align:middle;font-family:${FONT};font-size:14px;line-height:20px;color:${INK}"><strong>${esc(t.sigName)}</strong><br>` +
      `<span style="color:${MUTED}">${esc(t.sigLine)}</span>${t.sigLine && t.sigLinkUrl ? " · " : ""}${
        t.sigLinkUrl ? `<a href="${esc(t.sigLinkUrl)}" style="color:${LINK};text-decoration:none">${esc(t.sigLinkLabel || t.sigLinkUrl)}</a>` : ""
      }</td></tr></table></td></tr>`
    : "";
  const links = t.footerLinks
    .map((l) => `<a href="${esc(l.url)}" style="color:${LIME};text-decoration:none;font-weight:600;margin-right:18px">${esc(l.label)}</a>`)
    .join("");
  const footer =
    `<tr><td bgcolor="${NAVY}" style="padding:22px 32px;font-family:${FONT};font-size:13px;line-height:20px;color:#8FA1B8">` +
    (links ? `<div style="margin:0 0 8px">${links}</div>` : "") +
    `<div>${esc([t.footerNote, p.why ?? ""].filter(Boolean).join(" "))}</div></td></tr>`;

  const html =
    `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"></head>` +
    `<body style="margin:0;padding:0;background:#E9EDF2">` +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#E9EDF2"><tr><td align="center" style="padding:24px 12px">` +
    `<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#FFFFFF;border-radius:14px;overflow:hidden">` +
    `<tr><td bgcolor="${NAVY}" style="padding:20px 32px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>` +
    `<td width="46" style="vertical-align:middle"><img src="https://gamelake.com/icon-192.png" width="36" height="36" alt="GameLake" style="display:block;border:0;border-radius:9px"></td>` +
    `<td style="vertical-align:middle;font-family:'Bricolage Grotesque',${FONT};font-size:24px;font-weight:800;letter-spacing:-0.5px;color:#EEF3FA">gamelake</td>` +
    (t.tagline ? `<td align="right" style="vertical-align:middle;font-family:${FONT};font-size:13px;font-weight:600;color:#8FA1B8">${esc(t.tagline)}</td>` : "") +
    `</tr></table></td></tr>` +
    `<tr><td style="padding:32px 32px 8px;font-family:${FONT};font-size:16px;line-height:26px;color:${INK}">${bodyHtml(p.body)}</td></tr>` +
    sig +
    (quoteHtml ? `<tr><td style="padding:0 32px 26px;font-family:${FONT}">${quoteHtml}</td></tr>` : "") +
    footer +
    `</table></td></tr></table></body></html>`;
  return { html, text };
}
