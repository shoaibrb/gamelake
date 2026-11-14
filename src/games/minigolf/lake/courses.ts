/** The Mini Golf courses: Lily Lake (narrow lanes over a sunny lake), Neon City (big open fields at night), Canyon Mesas (big fields on red-rock mesas) and Frost Peak (big snowy fields high on a mountain). */
import { HEDGEROW_PARK } from "./hedgerowPark";
import { NEON_CITY } from "./neonCity";
import { CANYON_MESAS } from "./canyonMesas";
import { FROST_PEAK } from "./frostPeak";
import type { Hole } from "./engine";
import type { LakeStrings } from "./strings";

/** The look of a course: Lily Lake (sunny lake), Neon City (a midnight grid with a skyline far away), Canyon Mesas (desert canyon). */
export type Theme = "lake" | "neon" | "canyon" | "frost" | "garden";
export type CourseId = "lily" | "neon" | "canyon" | "frost";
export const COURSE_IDS: CourseId[] = ["lily", "neon", "canyon", "frost"];
export const COURSES: Record<CourseId, { holes: Hole[]; theme: Theme }> = {
  // (the id stays "lily" for saves, online tables and links: since Nov 2026 it is Hedgerow Park)
  lily: { holes: HEDGEROW_PARK, theme: "garden" },
  neon: { holes: NEON_CITY, theme: "neon" },
  canyon: { holes: CANYON_MESAS, theme: "canyon" },
  frost: { holes: FROST_PEAK, theme: "frost" },
};
export const isCourse = (c: unknown): c is CourseId => c === "lily" || c === "neon" || c === "canyon" || c === "frost";
/** The course's name and hole names in the page's language. */
export const courseNames = (lt: LakeStrings, c: CourseId) => (c === "neon" ? lt.neon : c === "canyon" ? lt.canyon : c === "frost" ? lt.frost : lt.garden);
/** The little picture beside a course's name on its button. */
export const COURSE_ICON: Record<CourseId, string> = { lily: "🌳", neon: "🌃", canyon: "🏜️", frost: "🏔️" };
