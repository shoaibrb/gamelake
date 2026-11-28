import type { Category } from "@/lib/gameCovers";

/**
 * The home page's kinds of game (29 Nov 2026): one colour each, spread round the colour wheel, and an icon that says
 * the kind at a glance. Contrast checked with src/lib/contrast.ts: the dark icon on its colour ≥ 6.9:1, white text on
 * the tinted card ≥ 8.4:1, KIND_MUTED on every card ≥ 4.5:1.
 */
export const KIND_ACCENT: Record<Category, string> = {
  arcade: "#FF7A45",
  board: "#FFC94A",
  puzzle: "#C8F53B",
  io: "#3EE6A0",
  word: "#4CC9FF",
  idle: "#A898FF",
  couples: "#F08CFF",
  cards: "#FF7393",
};
/** the card's tint: the raised surface mixed 20% toward the colour (mixHex) */
export const KIND_TINT: Record<Category, string> = {
  arcade: "#443235",
  board: "#444236",
  puzzle: "#394b33",
  io: "#1d4847",
  word: "#20425a",
  idle: "#32385a",
  couples: "#41365a",
  cards: "#443145",
};
export const KIND_MUTED = "#A6B5C8";
const INK = "#0F1826";

/** The glyph alone (24 × 24), drawn in `ink`; `fill` marks the solid parts. */
export function KindGlyph({ kind, ink = INK, size = 24, back }: { kind: Category; ink?: string; size?: number; back?: string }) {
  const f = { fill: ink };
  const p = { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: ink, strokeWidth: 2.1, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (kind) {
    case "arcade":
      return (
        <svg {...p}>
          <rect x="3" y="14.5" width="18" height="6" rx="2.2" />
          <path d="M12 14.5V9.2" />
          <circle cx="12" cy="6.3" r="3" {...f} />
          <circle cx="17" cy="17.5" r="1.1" {...f} />
        </svg>
      );
    case "io":
      return (
        <svg {...p}>
          <circle cx="12" cy="12" r="8.6" />
          <circle cx="12" cy="7.9" r="1.9" {...f} />
          <circle cx="8.2" cy="14.4" r="1.9" {...f} />
          <circle cx="15.8" cy="14.4" r="1.9" {...f} />
        </svg>
      );
    case "idle":
      return (
        <svg {...p}>
          <path d="M6.5 3h11M6.5 21h11" />
          <path d="M8 3v2.5c0 2.7 4 4.2 4 6.5s-4 3.8-4 6.5V21M16 3v2.5c0 2.7-4 4.2-4 6.5s4 3.8 4 6.5V21" />
          <path d="M9.2 20.6c.2-1.8 1.4-2.8 2.8-3.2 1.4.4 2.6 1.4 2.8 3.2z" {...f} />
          <path d="M9.8 6.6h4.4c-.6 1.1-1.4 1.8-2.2 2.4-.8-.6-1.6-1.3-2.2-2.4z" {...f} />
        </svg>
      );
    case "puzzle":
      return (
        <svg {...p}>
          <path d="M10 3h4v2.4a2 2 0 1 0 4 0V3h3v7h-2.4a2 2 0 1 0 0 4H21v7h-7v-2.4a2 2 0 1 0-4 0V21H3v-7h2.4a2 2 0 1 0 0-4H3V3z" {...f} />
        </svg>
      );
    case "word":
      return (
        <svg {...p}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" />
          <path d="M8 16.5l4-9 4 9M9.6 13h4.8" />
          <circle cx="17.4" cy="6.6" r="1" {...f} />
        </svg>
      );
    case "cards":
      return (
        <svg {...p}>
          <rect x="9.5" y="2.8" width="11" height="15" rx="2" transform="rotate(12 15 10.3)" />
          <rect x="3.5" y="5.5" width="11" height="15.5" rx="2" fill={back ?? "none"} />
          <path d="M9 9.3c-2 2-3 3.1-3 4.4a1.55 1.55 0 0 0 3 .7 1.55 1.55 0 0 0 3-.7c0-1.3-1-2.4-3-4.4z" {...f} />
          <path d="M9 14.6v2.6" />
        </svg>
      );
    case "board":
      return (
        <svg {...p}>
          <circle cx="12" cy="6.2" r="2.9" {...f} />
          <path d="M9.6 10.2h4.8l1.3 6.3H8.3z" />
          <path d="M6.3 20.8h11.4v-1.6a2.2 2.2 0 0 0-2.2-2.2h-7a2.2 2.2 0 0 0-2.2 2.2z" {...f} />
        </svg>
      );
    default:
      return (
        <svg {...p}>
          <path d="M9.2 19.5s-6-3.6-6-8.1a3.3 3.3 0 0 1 6-1.9 3.3 3.3 0 0 1 6 1.9c0 4.5-6 8.1-6 8.1z" {...f} />
          <path d="M15.6 7.1a2.7 2.7 0 0 1 5 1.6c0 2.6-2.6 4.6-3.9 5.5" />
        </svg>
      );
  }
}

/** The glossy badge: the kind's colour with a soft highlight, the glyph in ink. */
export function KindBadge({ kind, size = 40, className }: { kind: Category; size?: number; className?: string }) {
  const a = KIND_ACCENT[kind];
  return (
    <span
      className={className}
      aria-hidden="true"
      style={{
        flex: `0 0 ${size}px`,
        width: size,
        height: size,
        borderRadius: size * 0.3,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        background: `linear-gradient(180deg, rgba(255,255,255,.35), rgba(255,255,255,0) 55%), ${a}`,
        boxShadow: "0 4px 10px rgba(0,0,0,.3)",
      }}
    >
      <KindGlyph kind={kind} size={Math.round(size * 0.6)} back={a} />
    </span>
  );
}
