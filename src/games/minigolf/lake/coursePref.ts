/** The course the player picked last (in the browser only). */
import { isCourse, type CourseId } from "./courses";

const PREF = "gl-golf-course";
export function loadCourse(): CourseId {
  try {
    const v = localStorage.getItem(PREF);
    return isCourse(v) ? v : "lily";
  } catch {
    return "lily";
  }
}
export function saveCourse(c: CourseId) {
  try {
    localStorage.setItem(PREF, c);
  } catch {
    /* storage unavailable */
  }
}
