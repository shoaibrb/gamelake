/**
 * One hub page's words in one language (5 Dec 2026 hub layout). Arrays follow src/lib/hubs/defs.ts: `chips` names the chips
 * (All first), a section's `lines` / `items` follow that section's games or items in order. `md` is the long copy (1,000+ words,
 * house rule) in the tiny markdown HomeCopy reads: "# " title, "## " headings, "- " lists, [[game]] links, [words](@owner) links
 * to the page that owns a term, and **Question?** Answer. for the questions (they become FAQPage data).
 */
export type SectionText = {
  h2: string;
  sub?: string;
  /** "New rounds in" over the clock */
  clock?: string;
  /** one line per game (today, tiles) */
  lines?: string[];
  /** a button's words (party, vs, qday) and a small note (the party ticket) */
  btn?: string;
  note?: string;
  /** fans, moods, world: one entry per item */
  items?: { name?: string; label?: string; line?: string; country?: string }[];
};

export type HubText = {
  lead: string;
  chips: string[];
  /** season pages: each wall cover's line, in the order of the page's games (else the game's genre) */
  tileLines?: string[];
  card: SectionText;
  special: SectionText[];
  moreH2: string;
  guidesH2: string;
  md: string;
};
