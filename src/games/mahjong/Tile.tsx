/**
 * Tile faces in GameLake style. Three suits of nine (lotus, lily pad, koi),
 * four winds, three gems, four flowers and four seasons.
 */

const SUIT = [
  { color: "#e2457f", dark: "#a8204f" }, // lotus
  { color: "#3f9b2c", dark: "#256317" }, // lily pad
  { color: "#ef7a1a", dark: "#a64a00" }, // koi
];

function Lotus() {
  return (
    <g>
      <path d="M12 21 C 6 21 3 17 3 14 C 7 14 10 16 12 19 C 14 16 17 14 21 14 C 21 17 18 21 12 21 Z" fill="#f48fb1" />
      <path d="M12 19 C 8 15 8 9 12 4 C 16 9 16 15 12 19 Z" fill="#e2457f" />
      <path d="M12 19 C 9 16 5 13 5 9 C 9 10 11 13 12 16 C 13 13 15 10 19 9 C 19 13 15 16 12 19 Z" fill="#ec6a98" />
    </g>
  );
}
function Pad() {
  return (
    <g>
      <path d="M12 12 L 21 8 A 9.5 9.5 0 1 1 18 4.5 Z" fill="#4caf3d" />
      <path d="M12 12 L 7 18 M12 12 L 5 11 M12 12 L 12 21 M12 12 L 18 17" stroke="#2e7d22" strokeWidth="1.2" strokeLinecap="round" />
    </g>
  );
}
function Koi() {
  return (
    <g>
      <path d="M3 12 C 6 6 14 5 18 12 C 14 19 6 18 3 12 Z" fill="#ef7a1a" />
      <path d="M17 12 L 22 7 L 21 12 L 22 17 Z" fill="#ef7a1a" />
      <path d="M8 9 C 10 8 12 9 12 11 C 10 12 8 11 8 9 Z" fill="#fff" />
      <circle cx="6.5" cy="11.5" r="1.1" fill="#3b1d00" />
    </g>
  );
}
const SUIT_ICONS = [Lotus, Pad, Koi];

function Wind({ dir }: { dir: number }) {
  return (
    <g transform={`rotate(${dir * 90} 12 12)`}>
      <circle cx="12" cy="12" r="10" fill="#1a2f5e" />
      <path d="M12 4 L 17 12 L 13.5 12 L 13.5 19 L 10.5 19 L 10.5 12 L 7 12 Z" fill="#fffbf0" />
    </g>
  );
}
function Gem({ i }: { i: number }) {
  if (i === 0)
    return (
      <g>
        <circle cx="12" cy="13" r="8" fill="#d93d3d" />
        <circle cx="9" cy="10" r="2.4" fill="#ffb3b3" />
        <path d="M12 5 C 13 2 16 2 17 3" stroke="#3f9b2c" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </g>
    );
  if (i === 1)
    return (
      <g>
        <path d="M12 3 C 20 7 20 17 12 21 C 4 17 4 7 12 3 Z" fill="#2fae6e" />
        <path d="M12 5 L 12 20" stroke="#1d7a48" strokeWidth="1.4" />
      </g>
    );
  return (
    <g>
      <circle cx="12" cy="12" r="8" fill="#fffdf6" stroke="#1a2f5e" strokeWidth="2" />
      <circle cx="9.5" cy="9.5" r="2" fill="#dfe8f5" />
    </g>
  );
}
function Flower({ i }: { i: number }) {
  const petals = (color: string, center: string, n: number, r: number) => (
    <g>
      {Array.from({ length: n }, (_, k) => {
        const a = (k / n) * Math.PI * 2;
        return <circle key={k} cx={12 + Math.cos(a) * r} cy={12 + Math.sin(a) * r} r={r * 0.75} fill={color} />;
      })}
      <circle cx="12" cy="12" r={r * 0.7} fill={center} />
    </g>
  );
  if (i === 0) return petals("#ff8fb1", "#ffd23c", 5, 5);
  if (i === 1) return petals("#ffffff", "#ffc21a", 8, 5.5);
  if (i === 2) return petals("#ffc21a", "#7a4a12", 10, 6);
  return petals("#8b7bff", "#fff3a8", 6, 5);
}
function Season({ i }: { i: number }) {
  if (i === 0)
    return (
      <g>
        <path d="M12 21 L 12 11" stroke="#3f9b2c" strokeWidth="2" strokeLinecap="round" />
        <path d="M12 12 C 7 12 5 8 5 6 C 9 6 12 8 12 12 Z M12 14 C 17 14 19 10 19 8 C 15 8 12 10 12 14 Z" fill="#5ccf45" />
      </g>
    );
  if (i === 1)
    return (
      <g>
        {Array.from({ length: 8 }, (_, k) => (
          <path key={k} d="M12 2 L 12 5" stroke="#ffb000" strokeWidth="2" strokeLinecap="round" transform={`rotate(${k * 45} 12 12)`} />
        ))}
        <circle cx="12" cy="12" r="5.5" fill="#ffc21a" />
      </g>
    );
  if (i === 2)
    return (
      <g>
        <path d="M12 3 C 17 6 20 10 19 15 C 18 19 14 21 12 21 C 10 21 6 19 5 15 C 4 10 7 6 12 3 Z" fill="#e8742a" />
        <path d="M12 6 L 12 21 M12 11 L 16 8 M12 15 L 8 12" stroke="#a6461a" strokeWidth="1.2" strokeLinecap="round" />
      </g>
    );
  return (
    <g stroke="#3a8fd6" strokeWidth="1.8" strokeLinecap="round">
      {[0, 60, 120].map((r) => (
        <g key={r} transform={`rotate(${r} 12 12)`}>
          <path d="M12 3 L 12 21 M12 6 L 9.5 4 M12 6 L 14.5 4 M12 18 L 9.5 20 M12 18 L 14.5 20" />
        </g>
      ))}
    </g>
  );
}

/** The face of a tile of kind `k`, drawn in a 40 x 52 box. */
export function TileFace({ k }: { k: number }) {
  let body;
  if (k < 27) {
    const suit = Math.floor(k / 9);
    const n = (k % 9) + 1;
    const Icon = SUIT_ICONS[suit];
    body = (
      <>
        <text x="20" y="22" textAnchor="middle" fontSize="20" fontWeight="800" fill={SUIT[suit].dark} fontFamily="var(--font-display), system-ui, sans-serif">
          {n}
        </text>
        <g transform="translate(8 25)">
          <Icon />
        </g>
      </>
    );
  } else {
    let icon;
    if (k < 31) icon = <Wind dir={k - 27} />;
    else if (k < 34) icon = <Gem i={k - 31} />;
    else if (k < 38) icon = <Flower i={k - 34} />;
    else icon = <Season i={k - 38} />;
    body = <g transform="translate(4 10) scale(1.33)">{icon}</g>;
  }
  return (
    <svg viewBox="0 0 40 52" width="100%" height="100%" aria-hidden="true">
      {body}
    </svg>
  );
}

const SUIT_NAMES = ["Lotus", "Lily pad", "Koi"];
const OTHER = ["North wind", "East wind", "South wind", "West wind", "Red berry", "Green leaf", "White pearl", "Pink flower", "Daisy", "Sunflower", "Violet", "Spring", "Summer", "Autumn", "Winter"];
export const tileName = (k: number) => (k < 27 ? `${SUIT_NAMES[Math.floor(k / 9)]} ${(k % 9) + 1}` : OTHER[k - 27]);
