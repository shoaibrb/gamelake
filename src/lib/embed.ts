/**
 * Embeddable games: the options an /embed/<id>/ page reads from its query string,
 * the colour maths behind the accent option, and the HTML snippet the Embed dialog hands out.
 * Shared by the embed page, the dialog and the developers page so they can never disagree.
 */
import type { Game } from "@/lib/games";
import { gamesSegment } from "@/lib/gameRoute";
import { isLocale, localePath, type Locale } from "./i18n";
import { siteUrl } from "./seo";

export type EmbedTheme = "auto" | "dark" | "light";
export type EmbedOptions = {
  lang: Locale;
  theme: EmbedTheme;
  /** "#rrggbb", or null for the GameLake lime. */
  accent: string | null;
  /** "transparent", "#rrggbb", or null for the theme's own background. */
  bg: string | null;
  /** Corner radius of the frame in px (0–32). */
  radius: number;
};

export const EMBED_DEFAULTS: EmbedOptions = { lang: "en", theme: "auto", accent: null, bg: null, radius: 12 };

/** "ff6b2c", "#FF6B2C" or "f60" → "#ff6b2c"; anything else → null. */
export function cleanHex(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const v = raw.trim().replace(/^#/, "").toLowerCase();
  if (/^[0-9a-f]{6}$/.test(v)) return `#${v}`;
  if (/^[0-9a-f]{3}$/.test(v)) return `#${v[0]}${v[0]}${v[1]}${v[1]}${v[2]}${v[2]}`;
  return null;
}

export function parseEmbedOptions(search: string): EmbedOptions {
  const q = new URLSearchParams(search);
  const lang = q.get("lang") ?? "";
  const theme = q.get("theme") ?? "";
  const bg = (q.get("bg") ?? "").trim().toLowerCase();
  const radius = Number(q.get("radius"));
  return {
    lang: isLocale(lang) ? lang : EMBED_DEFAULTS.lang,
    theme: theme === "dark" || theme === "light" ? theme : "auto",
    accent: cleanHex(q.get("accent")),
    bg: bg === "transparent" ? "transparent" : cleanHex(bg),
    radius: q.has("radius") && Number.isFinite(radius) ? Math.max(0, Math.min(32, Math.round(radius))) : EMBED_DEFAULTS.radius,
  };
}

/** The embed page's address for these options (defaults left out, except lang and theme). */
export function embedSrc(gameId: string, o: EmbedOptions, origin = siteUrl): string {
  const q = new URLSearchParams({ lang: o.lang, theme: o.theme });
  if (o.accent) q.set("accent", o.accent.slice(1));
  if (o.bg) q.set("bg", o.bg === "transparent" ? "transparent" : o.bg.slice(1));
  if (o.radius !== EMBED_DEFAULTS.radius) q.set("radius", String(o.radius));
  return `${origin}/embed/${encodeURIComponent(gameId)}/?${q}`;
}

/** The game's page on GameLake, tagged so embed traffic shows up in analytics. */
export function gamePageUrl(game: Game, lang: Locale, host: string | null): string {
  return tagged(`${siteUrl}${localePath(lang, `${gamesSegment[lang]}/${game.slug[lang]}/`)}`, game.id, host);
}
export function homeUrl(lang: Locale, host: string | null, gameId: string): string {
  return tagged(`${siteUrl}${localePath(lang)}`, gameId, host);
}
function tagged(url: string, gameId: string, host: string | null) {
  const q = new URLSearchParams({ utm_source: host || "embed", utm_medium: "embed", utm_campaign: gameId });
  return `${url}?${q}`;
}

/* ---------------- colour ---------------- */

function rgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function toHex([r, g, b]: [number, number, number]) {
  return `#${[r, g, b].map((x) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, "0")).join("")}`;
}
function luminance(hex: string) {
  const [r, g, b] = rgb(hex).map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
/** WCAG contrast ratio between two colours (1–21). */
export function contrast(a: string, b: string) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}
function mix(a: string, b: string, t: number) {
  const [p, q] = [rgb(a), rgb(b)];
  return toHex([0, 1, 2].map((i) => p[i] + (q[i] - p[i]) * t) as [number, number, number]);
}

const INK_DARK = "#0a1f2b";
const INK_LIGHT = "#ffffff";
export const THEME_SURFACE: Record<"dark" | "light", string> = { dark: "#0a1f2b", light: "#f3f7f2" };

/**
 * CSS custom properties that swap the lime accent for `accent`, with a contrast guard:
 * text on the accent is dark or white (whichever reads better), and when the accent is
 * used as text on the page it's darkened or lightened until it reads at 4.5:1.
 */
export function accentTokens(accent: string, theme: "dark" | "light"): Record<string, string> {
  const onAccent = contrast(accent, INK_DARK) >= contrast(accent, INK_LIGHT) ? INK_DARK : INK_LIGHT;
  const surface = THEME_SURFACE[theme];
  const toward = theme === "dark" ? INK_LIGHT : INK_DARK;
  let text = accent;
  for (let t = 0.1; contrast(text, surface) < 4.5 && t <= 1; t += 0.1) text = mix(accent, toward, t);
  return {
    "--splash": accent,
    "--on-splash": onAccent,
    "--splash-text": text,
    "--splash-press": mix(accent, "#000000", 0.35),
  };
}

/* ---------------- snippet ---------------- */

export type EmbedSize = { kind: "responsive" } | { kind: "fixed"; width: number; height: number };

/** Responsive embeds: wide screens get a 4:3 frame, phones a tall one (min-height), never taller than the screen. */
export const RESPONSIVE_STYLE = "width:100%;aspect-ratio:4/3;min-height:620px;max-height:92vh";

/** "Play more free games at <a>GameLake</a>": the text either side of the brand link. */
export const BRAND_LINE: Record<Locale, [string, string]> = {
  en: ["Play more free games at ", ""],
  es: ["Juega a más juegos gratis en ", ""],
  pt: ["Jogue mais jogos grátis no ", ""],
  tr: ["Daha fazla ücretsiz oyun ", "'te"],
  fr: ["Plus de jeux gratuits sur ", ""],
  de: ["Mehr kostenlose Spiele auf ", ""],
  it: ["Gioca ad altri giochi gratis su ", ""],
  pl: ["Więcej darmowych gier na ", ""],
  nl: ["Speel meer gratis spellen op ", ""],
  sv: ["Spela fler gratisspel på ", ""],
  ja: ["無料ゲームをもっと遊ぶなら ", ""],
  ko: ["", "에서 무료 게임 더 하기"],
};

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/**
 * The code people paste into their site. The text link under the frame is a plain,
 * followed "GameLake" link (brand anchor only, never keywords).
 */
export function embedSnippet(game: Pick<Game, "id" | "name">, o: EmbedOptions, size: EmbedSize): string {
  const src = embedSrc(game.id, o);
  const title = `${game.name[o.lang]} – GameLake`;
  const r = `border-radius:${o.radius}px`;
  const [before, after] = BRAND_LINE[o.lang];
  const home = `${siteUrl}${localePath(o.lang)}`;
  const frame =
    size.kind === "responsive"
      ? `<iframe src="${esc(src)}" title="${esc(title)}" style="border:0;${r};display:block;${RESPONSIVE_STYLE}" allow="fullscreen; autoplay" loading="lazy"></iframe>`
      : `<iframe src="${esc(src)}" title="${esc(title)}" width="${size.width}" height="${size.height}" style="border:0;${r};display:block;max-width:100%" allow="fullscreen; autoplay" loading="lazy"></iframe>`;
  const wrap = size.kind === "responsive" ? "max-width:900px;margin:0 auto" : `max-width:${size.width}px;margin:0 auto`;
  return [
    `<div style="${wrap}">`,
    `  ${frame}`,
    `  <p style="font:13px/1.4 system-ui,sans-serif;text-align:center;margin:6px 0 0">${esc(before)}<a href="${home}">GameLake</a>${esc(after)}</p>`,
    `</div>`,
  ].join("\n");
}
