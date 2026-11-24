/**
 * Site notifications (Admin › Notifications): a short note to players, shown in the bell sheet on Me, as a floating card
 * on every page (not on game pages), or both. No imports: the API (server/notices.ts) and the site share this file.
 */
export type NoticeKind = "news" | "game" | "event" | "fix";
export const NOTICE_KINDS: NoticeKind[] = ["news", "game", "event", "fix"];
/** all = everyone, users = players with an account, guests = visitors without one. */
export type NoticeWho = "all" | "users" | "guests";
export const NOTICE_WHO: NoticeWho[] = ["all", "users", "guests"];
export const NOTICE_LOCALES = ["en", "es", "pt", "tr", "fr", "de", "it", "pl", "nl", "sv", "ja", "ko"] as const;
export type NoticeLocale = (typeof NOTICE_LOCALES)[number];

/** One language's words: title, message, button text (empty = no button). */
export type NoticeText = { t: string; m: string; b: string };
export const LIMITS = { t: 60, m: 200, b: 30 } as const;

export type Notice = {
  id: number;
  kind: NoticeKind;
  /** English is required; other languages are optional. */
  texts: Partial<Record<NoticeLocale, NoticeText>>;
  /** Where the button goes, per language (a game's page in each language), or one path for all; "" = no button. */
  href: Partial<Record<NoticeLocale, string>>;
  inbox: boolean;
  banner: boolean;
  who: NoticeWho;
  /** Languages without their own words: show the English ("en") or nothing ("hide"). */
  fallback: "en" | "hide";
  /** Unix seconds; `to` null = until ended by hand. */
  from: number;
  to: number | null;
};

const HREF = /^\/[a-z0-9\-/]{0,120}$/;
const clip = (x: unknown, n: number) => (typeof x === "string" ? x.replace(/\s+/g, " ").trim().slice(0, n) : "");

/** A notice from the admin, checked field by field. null when it can't be sent (no English title or message, nothing on). */
export function cleanNotice(x: unknown, id = 0): Notice | null {
  if (!x || typeof x !== "object") return null;
  const o = x as Record<string, unknown>;
  const texts: Notice["texts"] = {};
  const href: Notice["href"] = {};
  const rawT = (o.texts ?? {}) as Record<string, unknown>;
  const rawH = (o.href ?? {}) as Record<string, unknown>;
  for (const l of NOTICE_LOCALES) {
    const r = rawT[l] as Record<string, unknown> | undefined;
    if (r) {
      const t = { t: clip(r.t, LIMITS.t), m: clip(r.m, LIMITS.m), b: clip(r.b, LIMITS.b) };
      if (t.t && t.m) texts[l] = t;
    }
    const h = rawH[l];
    if (typeof h === "string" && HREF.test(h)) href[l] = h;
  }
  if (!texts.en) return null;
  const inbox = o.inbox === true;
  const banner = o.banner === true;
  if (!inbox && !banner) return null;
  const from = Number(o.from);
  const to = o.to == null ? null : Number(o.to);
  if (!Number.isFinite(from) || (to != null && (!Number.isFinite(to) || to <= from))) return null;
  return {
    id,
    kind: NOTICE_KINDS.includes(o.kind as NoticeKind) ? (o.kind as NoticeKind) : "news",
    texts,
    href,
    inbox,
    banner,
    who: NOTICE_WHO.includes(o.who as NoticeWho) ? (o.who as NoticeWho) : "all",
    fallback: o.fallback === "hide" ? "hide" : "en",
    from: Math.floor(from),
    to: to == null ? null : Math.floor(to),
  };
}

/** The words a player in `locale` sees (null = this notice isn't for that language). */
export function noticeText(n: Notice, locale: string): NoticeText | null {
  const own = n.texts[locale as NoticeLocale];
  if (own) return own;
  return n.fallback === "en" ? (n.texts.en ?? null) : null;
}

/** The button's address for `locale` (its own, else the English one), or "" for no button. */
export function noticeHref(n: Notice, locale: string): string {
  return n.href[locale as NoticeLocale] ?? n.href.en ?? "";
}
