/**
 * Phones get half-size copies of the 3D games' big textures (scripts/textures/phone.py; Shoaib approved 21 Nov 2026:
 * on a phone screen they look the same and load about a third as much). A phone here = a touch screen whose short
 * side is under 600 px; tablets and computers keep the full files.
 */
let small: boolean | null = null;
export function phoneScreen(): boolean {
  if (small == null) {
    small =
      typeof window !== "undefined" &&
      window.matchMedia?.("(pointer: coarse)").matches === true &&
      Math.min(window.screen.width, window.screen.height) < 600;
  }
  return small;
}

/** The address of `file` in `dir` ("/pool/"), from its phone folder when this is a phone and the file has a copy there. */
export function texPath(dir: string, file: string, phoneSet: ReadonlySet<string>): string {
  return phoneScreen() && phoneSet.has(file) ? `${dir}m/${file}` : `${dir}${file}`;
}
