/**
 * The badge beside a game's name (cards and the game page's title), set in Admin › Health › Game badges.
 * No imports: the API (functions/api via server/health.ts) and the site share this file.
 *
 * A game's badge = the admin's choice in D1 `settings` `game_tags` ({ id: tag | "none" }), else `playtest: true` in games.ts.
 * "none" takes away a badge games.ts gives. Pages are built with the games.ts badge and swap to the admin's choice
 * once /api/config is in (about a minute after a change).
 */
export type GameTag = "playtest" | "maintenance" | "updating";
export const GAME_TAGS: GameTag[] = ["playtest", "maintenance", "updating"];
export type TagSetting = Record<string, GameTag | "none">;

type L = "en" | "es" | "pt" | "tr" | "fr" | "de" | "it" | "pl" | "nl" | "sv" | "ja" | "ko";
export const TAG_LABELS: Record<L, Record<GameTag, string>> = {
  en: { playtest: "Playtest", maintenance: "Maintenance", updating: "Updating" },
  es: { playtest: "En pruebas", maintenance: "En mantenimiento", updating: "Actualizando" },
  pt: { playtest: "Em teste", maintenance: "Em manutenção", updating: "Atualizando" },
  tr: { playtest: "Test", maintenance: "Bakımda", updating: "Güncelleniyor" },
  fr: { playtest: "En test", maintenance: "En maintenance", updating: "Mise à jour" },
  de: { playtest: "Testphase", maintenance: "Wartung", updating: "Wird aktualisiert" },
  it: { playtest: "In prova", maintenance: "In manutenzione", updating: "In aggiornamento" },
  pl: { playtest: "Testy", maintenance: "Przerwa techniczna", updating: "Aktualizacja" },
  nl: { playtest: "Playtest", maintenance: "Onderhoud", updating: "Wordt bijgewerkt" },
  sv: { playtest: "Testspel", maintenance: "Underhåll", updating: "Uppdateras" },
  ja: { playtest: "テストプレイ", maintenance: "メンテナンス中", updating: "アップデート中" },
  ko: { playtest: "테스트 중", maintenance: "점검 중", updating: "업데이트 중" },
};

const ID = /^[a-z0-9]{2,24}$/;
/** Keep only well-formed entries (game id → a known tag or "none"). */
export function cleanTags(x: unknown): TagSetting {
  const out: TagSetting = {};
  if (!x || typeof x !== "object") return out;
  for (const [k, v] of Object.entries(x as Record<string, unknown>)) {
    if (ID.test(k) && (v === "none" || GAME_TAGS.includes(v as GameTag))) out[k] = v as GameTag | "none";
  }
  return out;
}

/** The badge a game shows: the admin's choice, else games.ts' playtest flag. */
export function tagOf(id: string, playtest: boolean | undefined, set: TagSetting | null): GameTag | null {
  const t = set?.[id];
  if (t === "none") return null;
  if (t) return t;
  return playtest ? "playtest" : null;
}
