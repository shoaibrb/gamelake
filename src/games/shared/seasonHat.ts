import type { Hat } from "./profile";

/**
 * The hat Hops wears this time of year (15 Nov 2026: players no longer collect hats; Hops dresses up for
 * the seasons). Only December has one so far (Santa hat); add Lunar New Year, Eid and others here.
 */
export function seasonHat(now = new Date()): Hat {
  return now.getMonth() === 11 ? "santa" : "none";
}
