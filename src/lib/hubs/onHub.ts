import type { Locale } from "@/lib/i18n";
import { hasHubText } from "@/content/hubs";
import { HUBS, type HubId } from "./defs";

/**
 * Whether a page shows in the 5 Dec 2026 hub layout in this language: it has a hub definition and its words are written in that
 * language. Pages whose translation isn't in yet keep their old layout there (no English copy on a Turkish page).
 */
export function onHub(id: string, locale: Locale): id is HubId {
  return id in HUBS && hasHubText(id, locale);
}
