/**
 * Party rooms of the io games started with "Fill seats" off (Shoaib, 2 Dec 2026): only the people in the room play, so the
 * arena shrinks to fit them (a 1v1 on a map made for 16 is mostly empty floor). The scale is fixed when the round starts;
 * people who join later fit in the same arena.
 */
export function arenaScale(people: number): number {
  return Math.min(1, Math.max(0.45, Math.sqrt(Math.max(1, people) / 10)));
}

/** How many seats people hold, from the table's `absent` list (no list = a full room: 1). */
export function scaleFor(absent: boolean[] | undefined): number {
  if (!absent) return 1;
  return arenaScale(absent.filter((a) => !a).length);
}
