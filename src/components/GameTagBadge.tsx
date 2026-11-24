"use client";

import type { Locale } from "@/lib/i18n";
import { TAG_LABELS, tagOf } from "@/lib/gameTags";
import { useGameTags } from "@/lib/siteConfig";

/** The badge beside a game's name: games.ts' playtest flag when the page is built, then the admin's choice
 *  (Admin › Health › Game badges) once /api/config is in. */
export function GameTagBadge({ id, playtest, locale, className }: { id: string; playtest?: boolean; locale: Locale; className: string }) {
  const set = useGameTags();
  const tag = tagOf(id, playtest, set);
  if (!tag) return null;
  return (
    <span className={className} data-tag={tag}>
      {TAG_LABELS[locale][tag]}
    </span>
  );
}
