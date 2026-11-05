/**
 * A game sponsor's look (admin portal → Sponsors), checked the same way in the portal and by the API:
 * - `chip`: a "Presented by" chip with the sponsor's logo in the game's top bar (needs a logo);
 * - `from` / `to`: a branded table, the board's base colour and a second colour for its gradient;
 * - `accent`: an accent colour for the game's buttons and highlights;
 * - `line`: a short line next to the logo on the end card.
 * No imports, so the site, the API and plain Node (tests) can all use it.
 */

export type SponsorLook = {
  chip?: boolean;
  from?: string;
  to?: string;
  accent?: string;
  line?: string;
};

/** The raised card colour accents sit on; an accent needs at least ACCENT_MIN contrast against it. */
export const ACCENT_BASE = "#16303b";
export const ACCENT_MIN = 3;
/** Text colours on an accent: whichever reads better. */
export const ON_ACCENT_DARK = "#10202a";
export const ON_ACCENT_LIGHT = "#ffffff";
export const LOOK_LINE_MAX = 60;

/** "#abc" / "#AABBCC" → "#aabbcc"; anything else → null. */
export function cleanHex(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(raw.trim());
  if (!m) return null;
  const h = m[1].toLowerCase();
  return `#${h.length === 3 ? h.replace(/./g, (c) => c + c) : h}`;
}

/** WCAG relative luminance of a "#rrggbb" colour. */
export function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

/** WCAG contrast ratio between two "#rrggbb" colours (1 to 21). */
export function contrast(a: string, b: string): number {
  const x = luminance(a);
  const y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/** The text colour for an accent: dark or white, whichever has the better contrast. */
export const onAccentFor = (accent: string): string =>
  contrast(accent, ON_ACCENT_DARK) >= contrast(accent, ON_ACCENT_LIGHT) ? ON_ACCENT_DARK : ON_ACCENT_LIGHT;

export type LookError = "bad_color" | "need_table_base" | "low_contrast";

/**
 * Checks and tidies a look sent by the portal. Colours may be left out or empty (not used); a second table
 * colour needs a base colour; an accent needs ACCENT_MIN:1 contrast against ACCENT_BASE. The line is trimmed
 * to LOOK_LINE_MAX characters. Returns only the fields that are set.
 */
export function cleanLook(raw: unknown): { ok: true; look: SponsorLook } | { ok: false; error: LookError } {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const color = (x: unknown): string | null | undefined => (x === undefined || x === null || x === "" ? undefined : cleanHex(x));
  const from = color(r.from);
  const to = color(r.to);
  const accent = color(r.accent);
  if (from === null || to === null || accent === null) return { ok: false, error: "bad_color" };
  if (to && !from) return { ok: false, error: "need_table_base" };
  if (accent && contrast(accent, ACCENT_BASE) < ACCENT_MIN) return { ok: false, error: "low_contrast" };
  const line = typeof r.line === "string" ? r.line.replace(/\s+/g, " ").trim().slice(0, LOOK_LINE_MAX) : "";
  const look: SponsorLook = {};
  if (r.chip === true) look.chip = true;
  if (from) look.from = from;
  if (to) look.to = to;
  if (accent) look.accent = accent;
  if (line) look.line = line;
  return { ok: true, look };
}
