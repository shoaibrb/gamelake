/** The Mini Golf courses: Lily Lake (narrow lanes over a sunny lake), Neon City (big open fields at night) and Canyon Mesas (big fields on red-rock mesas). */
import { LILY_LAKE } from "./course";
import { NEON_CITY } from "./neonCity";
import { CANYON_MESAS } from "./canyonMesas";
import type { Hole } from "./engine";
import type { LakeStrings } from "./strings";

/** The look of a course: Lily Lake (sunny lake), Neon City (a midnight grid with a skyline far away), Canyon Mesas (desert canyon). */
export type Theme = "lake" | "neon" | "canyon";
export type CourseId = "lily" | "neon" | "canyon";
export const COURSE_IDS: CourseId[] = ["lily", "neon", "canyon"];
export const COURSES: Record<CourseId, { holes: Hole[]; theme: Theme }> = {
  lily: { holes: LILY_LAKE, theme: "lake" },
  neon: { holes: NEON_CITY, theme: "neon" },
  canyon: { holes: CANYON_MESAS, theme: "canyon" },
};
export const isCourse = (c: unknown): c is CourseId => c === "lily" || c === "neon" || c === "canyon";
/** The course's name and hole names in the page's language. */
export const courseNames = (lt: LakeStrings, c: CourseId) => (c === "neon" ? lt.neon : c === "canyon" ? lt.canyon : { course: lt.course, holes: lt.holes });
/** The little picture beside a course's name on its button. */
export const COURSE_ICON: Record<CourseId, string> = { lily: "🌊", neon: "🌃", canyon: "🏜️" };
