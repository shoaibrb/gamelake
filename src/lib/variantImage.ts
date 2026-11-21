import { coverAlt } from "@/lib/gameCovers";
import type { Locale } from "./i18n";
import { variantCoverUrl, type Variant } from "./variants";

/** A variation page's own cover as page metadata, or the parent game's cover. */
export function variantImage<T extends { url: string; alt: string } | undefined>(v: Variant, base: T, locale: Locale): T {
  const url = variantCoverUrl(v);
  return url && base ? ({ ...base, url, alt: coverAlt(locale, v.name[locale]) } as T) : base;
}
