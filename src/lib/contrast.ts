/** WCAG contrast of two #rrggbb colours (null when either isn't one). */
export function contrast(a: string, b: string): number | null {
  const lum = (h: string) => {
    const m = /^#([0-9a-f]{6})$/i.exec(h.trim());
    if (!m) return null;
    const c = [0, 2, 4].map((i) => {
      const x = parseInt(m[1].slice(i, i + 2), 16) / 255;
      return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const x = lum(a),
    y = lum(b);
  if (x == null || y == null) return null;
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

/** Text on a filled button: the look's own ink when it reads (4.5:1), else whichever of near-black or white reads better. */
export function inkOn(fill: string, ink: string, dark = "#140c14"): string {
  const c = contrast(fill, ink);
  if (c == null || c >= 4.5) return ink;
  return (contrast(fill, dark) ?? 0) >= (contrast(fill, "#ffffff") ?? 0) ? dark : "#ffffff";
}

const hexOf = (h: string) => {
  const m = /^#([0-9a-f]{6})$/i.exec(h.trim());
  return m ? [0, 2, 4].map((i) => parseInt(m[1].slice(i, i + 2), 16)) : null;
};
const toHex = (c: number[]) => "#" + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");

/** `a` mixed toward `b` by t (0 = a, 1 = b), as #rrggbb. */
export function mixHex(a: string, b: string, t: number): string {
  const x = hexOf(a),
    y = hexOf(b);
  if (!x || !y) return a;
  return toHex(x.map((v, i) => v + (y[i] - v) * t));
}

/** `rgba(r, g, b, a)` laid over an opaque #rrggbb. */
export function overHex(rgba: string, under: string): string {
  const m = /rgba?\(\s*([\d.]+)[ ,]+([\d.]+)[ ,]+([\d.]+)(?:[ ,/]+([\d.]+))?\s*\)/.exec(rgba);
  if (!m) return under;
  const a = m[4] == null ? 1 : +m[4];
  return mixHex(under, toHex([+m[1], +m[2], +m[3]]), a);
}

/** `fg` when it reads on every one of `bgs` (target:1), else the least mix of it toward `toward` that does. */
export function readableOn(fg: string, bgs: string[], toward: string, target = 4.5): string {
  const worst = (c: string) => Math.min(...bgs.map((b) => contrast(c, b) ?? 21));
  if (worst(fg) >= target) return fg;
  for (let t = 0.04; t < 1; t += 0.04) {
    const c = mixHex(fg, toward, t);
    if (worst(c) >= target) return c;
  }
  return toward;
}
