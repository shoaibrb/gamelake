/**
 * An email as Cloudflare Email Routing hands it to the tables Worker → what server/mail.ts stores. Kept apart from
 * mail.ts so the MIME parser (postal-mime, MIT-0) is only bundled into the tables Worker, not the site's API.
 */
import PostalMime from "postal-mime";
import type { Addr, Incoming } from "./mail";

type RawAddr = { address?: string; name?: string; group?: RawAddr[] };

const addrs = (list: unknown): Addr[] =>
  (Array.isArray(list) ? (list as RawAddr[]) : [])
    .flatMap((a) => (a && a.group ? a.group : [a]))
    .filter((a): a is RawAddr & { address: string } => !!a && typeof a.address === "string")
    .map((a) => ({ address: a.address, name: a.name ?? "" }));

export async function parseMail(raw: ArrayBuffer, envelopeFrom: string, headers: Headers): Promise<Incoming> {
  const e = await PostalMime.parse(raw, { attachmentEncoding: "arraybuffer" });
  const from = addrs(e.from ? [e.from] : [])[0] ?? { address: envelopeFrom, name: "" };
  return {
    from,
    to: addrs(e.to),
    cc: addrs(e.cc),
    subject: e.subject ?? "",
    messageId: e.messageId ?? headers.get("message-id"),
    inReplyTo: e.inReplyTo ?? null,
    references: e.references ?? null,
    // an HTML-only email still gets a text version (snippets, search, quotes)
    text: e.text ?? (e.html ? e.html.replace(/<(style|script)[\s\S]*?<\/\1>|<[^>]+>/gi, " ").replace(/&nbsp;/g, " ").replace(/[ \t]+/g, " ") : ""),
    html: e.html ?? null,
    auth: [headers.get("authentication-results"), headers.get("arc-authentication-results"), headers.get("received-spf")].filter(Boolean).join(" "),
    autoSubmitted: headers.get("auto-submitted") ?? "",
    files: (e.attachments ?? []).map((a) => ({
      name: a.filename ?? "file",
      type: a.mimeType ?? "application/octet-stream",
      data: new Uint8Array(a.content as ArrayBuffer),
      cid: a.contentId ?? null,
      inline: a.disposition === "inline" || (!!a.contentId && a.disposition !== "attachment"),
    })),
  };
}
