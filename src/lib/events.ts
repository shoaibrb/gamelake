/**
 * Limited-time events (Holiday Event 2026 first). During an event, every day you finish at least one daily
 * counts; reaching each milestone unlocks a limited reward (src/lib/rewards.ts, `unlock: { event, days }`)
 * that can't be earned after the event but stays yours. The days are kept per event in `Profile.ev`.
 * No browser code: the API checks event rewards with the same counts.
 * A new event (Lunar New Year, Eid, Valentine's) = one entry here + its rewards, names and art.
 */

export type GameEvent = {
  id: string;
  /** First and last day, local day keys (YYYY-MM-DD), both included. */
  from: string;
  to: string;
  /** Days needed for each prize, in order. */
  milestones: number[];
  /** Look of the event card: its colours. */
  look: { from: string; via: string; to: string; accent: string };
};

export const EVENTS: GameEvent[] = [
  {
    id: "holiday2026",
    from: "2026-12-01",
    to: "2026-12-31",
    milestones: [3, 7, 12, 20],
    look: { from: "#5a1424", via: "#2a1430", to: "#14263a", accent: "#ffb3bd" },
  },
];

export const eventById = (id: string) => EVENTS.find((e) => e.id === id);

/** The event running on this day, if any. */
export const eventOn = (day: string) => EVENTS.find((e) => day >= e.from && day <= e.to);

/** Days played in each event: event id → day keys. */
export type EventDays = Record<string, string[]>;

/** Count a day for whatever event is running then. Returns true when it was a new day for that event. */
export function noteEventDay(ev: EventDays | undefined, day: string): { ev: EventDays; added: boolean } {
  const e = eventOn(day);
  const out = { ...(ev ?? {}) };
  if (!e) return { ev: out, added: false };
  const days = out[e.id] ?? [];
  if (days.includes(day)) return { ev: out, added: false };
  out[e.id] = [...days, day].sort();
  return { ev: out, added: true };
}

/** Days played in an event (only days inside its window count). */
export function eventDays(ev: EventDays | undefined | null, id: string): number {
  const e = eventById(id);
  const days = ev?.[id];
  if (!e || !Array.isArray(days)) return 0;
  return new Set(days.filter((d) => typeof d === "string" && d >= e.from && d <= e.to)).size;
}

/** Merge two devices' event days (union). */
export function mergeEventDays(a: EventDays | undefined, b: EventDays | undefined | null): EventDays {
  const out: EventDays = { ...(a ?? {}) };
  for (const [k, v] of Object.entries(b ?? {})) if (Array.isArray(v)) out[k] = Array.from(new Set([...(out[k] ?? []), ...v])).sort();
  return out;
}

/** Whole days left in an event, counting today (1 = last day). */
export function daysLeft(e: GameEvent, day: string): number {
  const t = (k: string) => Date.UTC(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8, 10));
  return Math.max(0, Math.round((t(e.to) - t(day)) / 86_400_000) + 1);
}
