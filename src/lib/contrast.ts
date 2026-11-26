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
