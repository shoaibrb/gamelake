/**
 * The header's own icons (5 Dec 2026, Shoaib approved the canvas "GameLake header: premium options"): set 1 "game pieces" with
 * set 2's crown (Leaderboard) and key card (Have a code?). Lime (#83ee80) marks the lit part of each; the rest takes currentColor.
 */
const L = "#83ee80";

function Svg({ size = 22, children }: { size?: number; children: React.ReactNode }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

export const SearchIcon = ({ size }: { size?: number }) => (
  <Svg size={size}>
    <circle cx="10.5" cy="10.5" r="6.5" fill="rgba(131,238,128,.18)" />
    <path d="M15.5 15.5L20 20" strokeWidth="2.4" />
    <path d="M10.5 7.6l.8 1.9 2 .2-1.5 1.3.5 2-1.8-1.1-1.8 1.1.5-2-1.5-1.3 2-.2z" fill={L} stroke={L} strokeWidth=".6" />
  </Svg>
);

export const FriendsIcon = ({ size }: { size?: number }) => (
  <Svg size={size}>
    <circle cx="8" cy="7" r="2.6" fill={L} stroke={L} />
    <path d="M5.2 19.5h5.6l-1.3-6.2a1.6 1.6 0 0 0-3 0z" fill={L} stroke={L} />
    <path d="M4.5 19.5h7" />
    <circle cx="16" cy="8.5" r="2.3" />
    <path d="M13.7 19.5h4.6l-1-5.2a1.3 1.3 0 0 0-2.6 0z" />
    <path d="M13 19.5h6" />
  </Svg>
);

export const CrownIcon = ({ size }: { size?: number }) => (
  <Svg size={size}>
    <path d="M4 8l4 3.5L12 5l4 6.5L20 8l-1.6 10H5.6z" fill="rgba(131,238,128,.18)" />
    <path d="M5.6 20h12.8" />
    <circle cx="12" cy="5" r="1.4" fill={L} stroke={L} />
  </Svg>
);

export const KeyCardIcon = ({ size }: { size?: number }) => (
  <Svg size={size}>
    <rect x="4" y="3" width="16" height="18" rx="3" />
    <path d="M8 3v3h8V3" />
    <rect x="7.5" y="10" width="9" height="4" rx="1" fill="rgba(131,238,128,.25)" stroke={L} />
    <path d="M9 17h6" />
  </Svg>
);

export const HomeIcon = ({ size }: { size?: number }) => (
  <Svg size={size}>
    <rect x="3.5" y="3.5" width="7.5" height="7.5" rx="2" fill="currentColor" stroke="currentColor" />
    <rect x="13" y="3.5" width="7.5" height="7.5" rx="2" />
    <rect x="3.5" y="13" width="7.5" height="7.5" rx="2" />
    <rect x="13" y="13" width="7.5" height="7.5" rx="3.75" />
  </Svg>
);

export const FilterIcon = ({ size }: { size?: number }) => (
  <Svg size={size}>
    <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
    <circle cx="15" cy="7" r="2.3" fill={L} stroke={L} />
    <circle cx="9" cy="17" r="2.3" />
  </Svg>
);

export const CloseIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
