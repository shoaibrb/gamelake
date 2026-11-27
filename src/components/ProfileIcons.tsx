/**
 * Small icons for a person's links (author pages, Admin › Authors): a globe for their website, LinkedIn's "in", X's mark and a
 * chain link for anything else. The icons stand alone, so every link built from them needs its own aria-label / title.
 */
export type ProfileKind = "website" | "linkedin" | "x" | "other";

export const PROFILE_NAMES: Record<ProfileKind, string> = { website: "Website", linkedin: "LinkedIn", x: "X", other: "Profile" };

export function ProfileIcon({ kind, size = 20 }: { kind: ProfileKind; size?: number }) {
  const p = { width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": true, focusable: false } as const;
  if (kind === "linkedin")
    return (
      <svg {...p} fill="currentColor">
        <path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96zM3 9.75h3.96V21H3V9.75zM9.5 9.75h3.8v1.54h.05c.53-1 1.82-2.05 3.75-2.05 4 0 4.74 2.64 4.74 6.07V21h-3.96v-5.06c0-1.2-.02-2.76-1.68-2.76-1.69 0-1.95 1.32-1.95 2.67V21H9.5V9.75z" />
      </svg>
    );
  if (kind === "x")
    return (
      <svg {...p} fill="currentColor">
        <path d="M17.75 3h3.07l-6.71 7.67L22 21h-6.18l-4.84-6.33L5.44 21H2.37l7.18-8.2L2 3h6.34l4.37 5.78L17.75 3zm-1.08 16.18h1.7L7.4 4.73H5.58l11.09 14.45z" />
      </svg>
    );
  if (kind === "website")
    return (
      <svg {...p} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
      </svg>
    );
  return (
    <svg {...p} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 14a4.5 4.5 0 0 0 6.36 0l3.18-3.18a4.5 4.5 0 0 0-6.36-6.36L11.6 6.04" />
      <path d="M14 10a4.5 4.5 0 0 0-6.36 0l-3.18 3.18a4.5 4.5 0 0 0 6.36 6.36l1.58-1.58" />
    </svg>
  );
}

/** "chess.com" from "https://www.chess.com/member/…" (the label for an "other" link). */
export function hostOf(u: string): string {
  try {
    return new URL(u).hostname.replace(/^www\./, "");
  } catch {
    return u;
  }
}

/** A person's links in display order, each with its icon kind and a readable name. */
export function profileLinks(l: { website: string; linkedin: string; x: string; other: string[] }): { kind: ProfileKind; href: string; name: string }[] {
  const out: { kind: ProfileKind; href: string; name: string }[] = [];
  for (const k of ["website", "linkedin", "x"] as const) if (l[k]) out.push({ kind: k, href: l[k], name: k === "website" ? hostOf(l[k]) : PROFILE_NAMES[k] });
  for (const u of l.other) out.push({ kind: "other", href: u, name: hostOf(u) });
  return out;
}
