/** The Mini Golf courses: Lily Lake (narrow lanes over a sunny lake) and Neon City (big open fields at night). */
import { LILY_LAKE } from "./course";
import { NEON_CITY } from "./neonCity";
import type { Hole } from "./engine";
import type { LakeStrings } from "./strings";

/** The look of a course: Lily Lake (sunny lake) or Neon City (a midnight grid with a skyline far away). */
export type Theme = "lake" | "neon";
export type CourseId = "lily" | "neon";
export const COURSE_IDS: CourseId[] = ["lily", "neon"];
export const COURSES: Record<CourseId, { holes: Hole[]; theme: Theme }> = {
  lily: { holes: LILY_LAKE, theme: "lake" },
  neon: { holes: NEON_CITY, theme: "neon" },
};
export const isCourse = (c: unknown): c is CourseId => c === "lily" || c === "neon";
/** The course's name and hole names in the page's language. */
export const courseNames = (lt: LakeStrings, c: CourseId) => (c === "neon" ? lt.neon : { course: lt.course, holes: lt.holes });
