/**
 * Descriptions past 160 characters end after their last whole sentence that fits; with no such sentence (long lists of
 * games) they end at the last word that fits, with "…" (Ahrefs: "Meta description too long").
 */
export function fitDescription(text: string): string {
  if (text.length <= 160) return text;
  const head = text.slice(0, 160);
  const cut = Math.max(head.lastIndexOf(". "), head.lastIndexOf("! "), head.lastIndexOf("? "), head.lastIndexOf("。"));
  if (cut >= 70) return text.slice(0, cut + 1);
  const room = text.slice(0, 158);
  const space = room.lastIndexOf(" ");
  const word = (space >= 100 ? room.slice(0, space) : room).replace(/[\s,;:–—-]+$/u, "");
  return `${word}…`;
}
