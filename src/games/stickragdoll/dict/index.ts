import type { Locale } from "@/lib/i18n";

/**
 * The canvas's words in each language: the engine (and the online table) speak English; the screen
 * translates every shout, speech bubble, banner and fighter card through these (draw.ts `tr`).
 * Each language loads only when it's needed.
 */
export async function loadDict(l: Locale): Promise<Record<string, string>> {
  const list = await loadList(l);
  if (!list) return {};
  const keys = (await import("./keys")).default;
  const d: Record<string, string> = {};
  keys.forEach((k, i) => {
    if (list[i]) d[k] = list[i];
  });
  return d;
}

async function loadList(l: Locale): Promise<string[] | null> {
  switch (l) {
    case "es":
      return (await import("./es")).default;
    case "pt":
      return (await import("./pt")).default;
    case "tr":
      return (await import("./tr")).default;
    case "fr":
      return (await import("./fr")).default;
    case "de":
      return (await import("./de")).default;
    case "it":
      return (await import("./it")).default;
    case "pl":
      return (await import("./pl")).default;
    case "nl":
      return (await import("./nl")).default;
    case "sv":
      return (await import("./sv")).default;
    case "ja":
      return (await import("./ja")).default;
    case "ko":
      return (await import("./ko")).default;
    default:
      return null;
  }
}
