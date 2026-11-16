import type { LookItem } from "./looks";

/** Lighter / darker shade of a #rrggbb colour (k > 0 lighter, k < 0 darker). */
function shade(hex: string, k: number) {
  const n = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const m = n.map((v) => Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)));
  return `#${m.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

/** The piece of outfit itself (a hoodie, a pair of shoes, a trail), in the item's colour. */
export function LookIcon({ it, size = 64 }: { it: LookItem; size?: number }) {
  const id = it.id;
  if (it.kind === "char") {
    // a portrait rendered from the runner's own model (Blender), on a disc in the character's colour
    return (
      <span style={{ display: "inline-block", width: size, height: size, borderRadius: "50%", overflow: "hidden", background: `radial-gradient(circle at 50% 35%, ${shade(it.color, 0.35)}, ${shade(it.color, -0.35)})` }}>
        <img src={`/rooftop/char_${id === "c-girl" ? "girl" : "boy"}.webp`} alt={it.name} width={size} height={size} style={{ display: "block", width: size, height: size, objectFit: "cover" }} />
      </span>
    );
  }
  if (it.kind === "hoodie") {
    const c = it.color, lo = shade(c, -0.28), hi = shade(c, 0.35);
    return (
      <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
        <defs>
          <linearGradient id={`g${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={hi} /><stop offset=".55" stopColor={c} /><stop offset="1" stopColor={lo} /></linearGradient>
        </defs>
        {/* sleeves */}
        <path d="M17 22 L7 44 Q6 48 10 49 L15 50 L22 33 Z" fill={lo} />
        <path d="M47 22 L57 44 Q58 48 54 49 L49 50 L42 33 Z" fill={lo} />
        <rect x="8" y="47" width="8" height="5" rx="2" transform="rotate(12 12 49)" fill={shade(c, -0.4)} />
        <rect x="48" y="47" width="8" height="5" rx="2" transform="rotate(-12 52 49)" fill={shade(c, -0.4)} />
        {/* body */}
        <path d="M18 20 Q32 15 46 20 L47 52 Q32 56 17 52 Z" fill={`url(#g${id})`} />
        {/* hood */}
        <path d="M22 21 Q20 8 32 7 Q44 8 42 21 Q37 25 32 25 Q27 25 22 21 Z" fill={c} />
        <path d="M25 20 Q25 12 32 11.5 Q39 12 39 20 Q35 22.5 32 22.5 Q29 22.5 25 20 Z" fill={shade(c, -0.45)} />
        {/* strings, pocket, cuff */}
        <path d="M29 24 L28.5 33 M35 24 L35.5 33" stroke="#f4f4f4" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M22 40 Q32 37 42 40 L41 47 Q32 49 23 47 Z" fill={lo} opacity=".55" />
        <path d="M17 50 Q32 54 47 50 L47 53 Q32 57 17 53 Z" fill={shade(c, -0.4)} />
      </svg>
    );
  }
  if (it.kind === "shoes") {
    const c = it.color, lo = shade(c, -0.3), hi = shade(c, 0.3), sole = c === "#f4f4f4" ? "#d9dde2" : "#f4f4f4";
    const lace = c === "#f4f4f4" || c === "#b6ff2e" || c === "#f2c230" ? "#2b2f36" : "#f4f4f4";
    return (
      <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
        <defs>
          <linearGradient id={`g${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={hi} /><stop offset="1" stopColor={lo} /></linearGradient>
        </defs>
        <ellipse cx="32" cy="50" rx="25" ry="3" fill="rgba(0,0,0,.25)" />
        {/* upper */}
        <path d="M8 40 Q8 30 14 28 L24 26 Q28 22 32 20 L38 20 Q40 28 47 32 Q57 34 58 41 L58 44 L8 44 Z" fill={`url(#g${id})`} />
        {/* heel tab, toe cap, swoosh-free stripe */}
        <path d="M32 20 L38 20 L37 16 L33 16 Z" fill={lo} />
        <path d="M47 32 Q57 34 58 41 L50 41 Q47 36 44 34 Z" fill={hi} opacity=".5" />
        <path d="M13 38 Q28 34 44 38" stroke={shade(c, -0.45)} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        {/* laces */}
        <g stroke={lace} strokeWidth="1.8" strokeLinecap="round"><path d="M33 23 L38 25" /><path d="M35 26 L40 28.5" /><path d="M37.5 29 L42 31.5" /></g>
        {/* sole */}
        <path d="M6 43 L59 43 Q60 48 55 49 L10 49 Q5 48 6 43 Z" fill={sole} />
        <path d="M7 46 L58 46" stroke="rgba(0,0,0,.15)" strokeWidth="1" />
      </svg>
    );
  }
  // trails: puffs streaming off behind a little foot mark
  if (it.id === "t-none") {
    return (
      <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
        <circle cx="32" cy="32" r="16" fill="none" stroke="rgba(255,255,255,.45)" strokeWidth="2.5" strokeDasharray="5 4" />
        <path d="M22 42 L42 22" stroke="rgba(255,255,255,.45)" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  const cols = it.colors ?? [it.color, shade(it.color, 0.4), it.color];
  const puffs: [number, number, number][] = [[50, 22, 7], [41, 28, 6.5], [33, 33, 5.5], [25, 38, 4.6], [18, 42, 3.8], [12, 45, 3], [7, 47, 2.2]];
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
      {puffs.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={cols[i % cols.length]} opacity={1 - i * 0.09} />
      ))}
      {it.id === "t-sparks" && <g stroke="#fff3b0" strokeWidth="1.6" strokeLinecap="round"><path d="M52 12 L54 16 M58 20 L55 21 M46 14 L47 18" /></g>}
      {it.id === "t-hearts" && <path d="M51 14 Q51 10 54.5 10 Q57 10 57 13 Q57 10 59.5 10 Q63 10 63 14 Q63 18 57 22 Q51 18 51 14 Z" fill="#ffd0e0" transform="translate(-6 -2) scale(.9)" />}
      {it.id === "t-bubbles" && <circle cx="56" cy="14" r="3" fill="none" stroke="#e6f7ff" strokeWidth="1.5" />}
    </svg>
  );
}
