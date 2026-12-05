import type { Block, Section } from "@/content/articles/types";
import type { GuideKind } from "./guidePageStrings";

/**
 * What kind of guide it is, from its English slug (the same in every language): rules, a how-to, strategy, a list of
 * ideas or an explainer. Shown as the pill above the title and on guide cards.
 */
export function guideKind(englishSlug: string): GuideKind {
  const s = englishSlug;
  if (/questions|ideas|words|prompts|examples|riddles|answers|list|scramble|games-for|countries|look-alike|best-|quiz|shapes|order|yaku|cards$|party-games|puzzles-for|relationship-games|room-puzzles/.test(s))
    return "ideas";
  if (/strategy|how-to-win|tips|patterns|techniques|how-to-beat|when-stuck|high-score|shooting|how-to-get-better|how-to-memorize|how-to-find|how-to-unscramble|how-to-solve|solution/.test(s))
    return "strategy";
  if (/history|^what-is|-vs-|^is-|pieces$|^balance-games|endless-runner|obstacles/.test(s)) return "explained";
  if (/rules|^castling|^how-to-play|scoring|meld|move$|^how-to-set-up|^how-to-keep-score|^how-to-rack/.test(s)) return "rules";
  return "howto";
}

const words = (text: string) => text.replace(/\*\*|\[|\]\([^)]*\)/g, "").split(/\s+/).filter(Boolean).length;
const chars = (text: string) => text.replace(/\s+/g, "").length;

function blockText(b: Block): string {
  switch (b.type) {
    case "p":
    case "h3":
    case "tip":
      return b.text;
    case "ul":
    case "ol":
      return b.items.join(" ");
    case "table":
      return [b.caption ?? "", ...b.rows.flat()].join(" ");
    case "diagram":
      return b.caption;
    case "diagrams":
      return b.items.map((x) => x.caption).join(" ");
  }
}

/** Minutes to read: 220 words a minute (Japanese and Korean by characters, 500 a minute), at least 2. */
export function readMinutes(
  a: { answer: string; sections: Section[]; faq: [string, string][] },
  locale: string,
): number {
  const text = [a.answer, ...a.sections.flatMap((s) => [s.heading, ...s.blocks.map(blockText)]), ...a.faq.flat()].join(" ");
  const n = locale === "ja" || locale === "ko" ? chars(text) / 500 : words(text) / 220;
  return Math.max(2, Math.round(n));
}
