/**
 * The featured game of each category page (Shoaib, 23 Nov 2026): this week's most played game by default, or a game picked in
 * Admin › Home spotlight › Home rows (a kind's row) when something new comes out, with a label saying why it's there ("New on GameLake",
 * "Only on GameLake" …). No imports: the API, the admin, the pages' server build and the browser all use it.
 * The build bakes the pick in (scripts/popular.mjs saves /api/config's `featured` to src/data/featured.json), and the page checks
 * /api/config once more in the browser, so a pick made between two releases still shows within a minute.
 */
export const FEATURE_TAGS = ["new", "exclusive", "update", "pick"] as const;
export type FeatureTag = (typeof FEATURE_TAGS)[number];
/** One category's pick: the game, why, and optional UTC days it runs (both included). */
export type FeaturePick = { game: string; tag: FeatureTag; from?: string; to?: string };
export type FeaturedSetting = { v: 1; cats: Record<string, FeaturePick> };
export const FEATURED_EMPTY: FeaturedSetting = { v: 1, cats: {} };

/** The pick for a category on a UTC day, or null (= most played). */
export function activeFeature(set: FeaturedSetting | null | undefined, cat: string, day: string): FeaturePick | null {
  const p = set?.cats?.[cat];
  if (!p || !p.game) return null;
  if (p.from && day < p.from) return null;
  if (p.to && day > p.to) return null;
  return p;
}

type L = "en" | "es" | "pt" | "tr" | "fr" | "de" | "pl" | "it" | "nl" | "sv" | "ja" | "ko";
/** The label over a picked game (the card's head line and the small badge on its cover). */
export const FEATURE_WORDS: Record<L, Record<FeatureTag, string> & { badge: Record<FeatureTag, string> }> = {
  en: { new: "New on GameLake", exclusive: "Only on GameLake", update: "Just updated", pick: "Our pick this week", badge: { new: "NEW", exclusive: "EXCLUSIVE", update: "UPDATED", pick: "OUR PICK" } },
  es: { new: "Nuevo en GameLake", exclusive: "Solo en GameLake", update: "Recién actualizado", pick: "Nuestra elección de la semana", badge: { new: "NUEVO", exclusive: "EXCLUSIVO", update: "ACTUALIZADO", pick: "ELEGIDO" } },
  pt: { new: "Novo no GameLake", exclusive: "Só no GameLake", update: "Acabou de ser atualizado", pick: "Nossa escolha da semana", badge: { new: "NOVO", exclusive: "EXCLUSIVO", update: "ATUALIZADO", pick: "ESCOLHA" } },
  tr: { new: "GameLake'te yeni", exclusive: "Yalnızca GameLake'te", update: "Yeni güncellendi", pick: "Bu haftanın seçimi", badge: { new: "YENİ", exclusive: "ÖZEL", update: "GÜNCEL", pick: "SEÇİM" } },
  fr: { new: "Nouveau sur GameLake", exclusive: "Seulement sur GameLake", update: "Tout juste mis à jour", pick: "Notre choix de la semaine", badge: { new: "NOUVEAU", exclusive: "EXCLUSIF", update: "MIS À JOUR", pick: "NOTRE CHOIX" } },
  de: { new: "Neu auf GameLake", exclusive: "Nur auf GameLake", update: "Gerade aktualisiert", pick: "Unser Tipp der Woche", badge: { new: "NEU", exclusive: "EXKLUSIV", update: "AKTUALISIERT", pick: "UNSER TIPP" } },
  pl: { new: "Nowość na GameLake", exclusive: "Tylko na GameLake", update: "Właśnie zaktualizowana", pick: "Nasz wybór tygodnia", badge: { new: "NOWOŚĆ", exclusive: "TYLKO U NAS", update: "NOWA WERSJA", pick: "NASZ WYBÓR" } },
  it: { new: "Nuovo su GameLake", exclusive: "Solo su GameLake", update: "Appena aggiornato", pick: "La nostra scelta della settimana", badge: { new: "NUOVO", exclusive: "ESCLUSIVO", update: "AGGIORNATO", pick: "SCELTO" } },
  nl: { new: "Nieuw op GameLake", exclusive: "Alleen op GameLake", update: "Net bijgewerkt", pick: "Onze keuze van de week", badge: { new: "NIEUW", exclusive: "EXCLUSIEF", update: "BIJGEWERKT", pick: "ONZE KEUZE" } },
  sv: { new: "Nytt på GameLake", exclusive: "Bara på GameLake", update: "Nyss uppdaterat", pick: "Veckans val", badge: { new: "NYTT", exclusive: "EXKLUSIVT", update: "UPPDATERAT", pick: "VÅRT VAL" } },
  ja: { new: "GameLakeの新作", exclusive: "GameLakeだけで遊べる", update: "アップデートしました", pick: "今週のおすすめ", badge: { new: "新作", exclusive: "独占", update: "更新", pick: "おすすめ" } },
  ko: { new: "GameLake 신작", exclusive: "GameLake에서만", update: "방금 업데이트", pick: "이번 주 추천", badge: { new: "신작", exclusive: "독점", update: "업데이트", pick: "추천" } },
};
