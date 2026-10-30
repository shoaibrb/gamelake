/**
 * Toy boats for Sea Battle, one look per size: canoe (2), rowboat and sailboat (3),
 * tugboat (4), ferry (5). Drawn lying left-to-right, bow on the right; vertical
 * boats are the same drawing turned a quarter.
 */
export function BoatArt({
  len,
  kind,
  vertical,
  sunk,
}: {
  len: number;
  kind: number;
  vertical: boolean;
  sunk: boolean;
}) {
  const L = len * 100;
  const hull = `M16 14 L${L - 76} 14 Q${L - 14} 24 ${L - 4} 50 Q${L - 14} 76 ${L - 76} 86 L16 86 Q6 86 6 76 L6 24 Q6 14 16 14 Z`;
  const deck = `M22 26 L${L - 80} 26 Q${L - 36} 34 ${L - 24} 50 Q${L - 36} 66 ${L - 80} 74 L22 74 Q17 74 17 69 L17 31 Q17 26 22 26 Z`;
  let top = null;
  if (len === 2) {
    // canoe: two little seats and a paddle
    top = (
      <>
        <rect
          x={L * 0.28}
          y="40"
          width="14"
          height="20"
          rx="4"
          fill="#7a4520"
        />
        <rect
          x={L * 0.58}
          y="40"
          width="14"
          height="20"
          rx="4"
          fill="#7a4520"
        />
        <path
          d={`M${L * 0.35} 14 L${L * 0.55} 86`}
          stroke="#f4ecd8"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <ellipse
          cx={L * 0.56}
          cy="84"
          rx="10"
          ry="6"
          fill="#f4ecd8"
          transform={`rotate(70 ${L * 0.56} 84)`}
        />
      </>
    );
  } else if (len === 3 && kind === 0) {
    // rowboat: three benches and oars
    top = (
      <>
        {[0.25, 0.45, 0.65].map((f) => (
          <rect
            key={f}
            x={L * f}
            y="36"
            width="16"
            height="28"
            rx="4"
            fill="#7a4520"
          />
        ))}
        <path
          d={`M${L * 0.4} 30 L${L * 0.3} 6 M${L * 0.4} 70 L${L * 0.3} 94`}
          stroke="#f4ecd8"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </>
    );
  } else if (len === 3) {
    // sailboat: mast and a lime sail
    top = (
      <>
        <circle cx={L * 0.45} cy="50" r="7" fill="#5a3416" />
        <path
          d={`M${L * 0.45} 50 L${L * 0.45 + 120} 50 L${L * 0.45} 12 Z`}
          fill="#c8f53b"
          stroke="#7fa200"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path
          d={`M${L * 0.45} 50 L${L * 0.45 + 90} 50 L${L * 0.45} 84 Z`}
          fill="#f4ecd8"
          stroke="#c9b98f"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </>
    );
  } else if (len === 4) {
    // tugboat: cabin, chimney, round window
    top = (
      <>
        <rect
          x={L * 0.3}
          y="32"
          width={L * 0.32}
          height="36"
          rx="8"
          fill="#f4ecd8"
          stroke="#c9b98f"
          strokeWidth="3"
        />
        <rect
          x={L * 0.3}
          y="32"
          width={L * 0.32}
          height="10"
          rx="5"
          fill="#1fa59a"
        />
        <circle
          cx={L * 0.46}
          cy="54"
          r="7"
          fill="#3a8fd6"
          stroke="#1a2f5e"
          strokeWidth="2"
        />
        <rect
          x={L * 0.66}
          y="38"
          width="22"
          height="24"
          rx="5"
          fill="#ff6b2c"
        />
        <rect x={L * 0.66} y="38" width="22" height="7" rx="3" fill="#1a2f5e" />
      </>
    );
  } else {
    // ferry: long cabin with a row of windows and a flag
    const n = 5;
    top = (
      <>
        <rect
          x={L * 0.18}
          y="30"
          width={L * 0.56}
          height="40"
          rx="10"
          fill="#f4ecd8"
          stroke="#c9b98f"
          strokeWidth="3"
        />
        <rect
          x={L * 0.18}
          y="30"
          width={L * 0.56}
          height="11"
          rx="5"
          fill="#1fa59a"
        />
        {Array.from({ length: n }, (_, i) => (
          <circle
            key={i}
            cx={L * 0.24 + (i * L * 0.44) / (n - 1)}
            cy="56"
            r="6"
            fill="#3a8fd6"
            stroke="#1a2f5e"
            strokeWidth="2"
          />
        ))}
        <path
          d={`M${L * 0.8} 50 L${L * 0.8} 18 L${L * 0.8 + 30} 26 L${L * 0.8} 34`}
          fill="#ff6b2c"
          stroke="#5a3416"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </>
    );
  }
  const W = vertical ? 100 : L;
  const H = vertical ? L : 100;
  const id = `wood-${len}-${kind}`;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      width="100%"
      height="100%"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={sunk ? "#6e6258" : "#d9a066"} />
          <stop offset="1" stopColor={sunk ? "#3d3530" : "#8a5428"} />
        </linearGradient>
      </defs>
      <g
        transform={vertical ? `rotate(90) translate(0 -100)` : undefined}
        opacity={sunk ? 0.75 : 1}
      >
        <ellipse
          cx={L / 2}
          cy="58"
          rx={L / 2 - 4}
          ry="38"
          fill="rgba(2,18,26,0.35)"
        />
        <path
          d={hull}
          fill={`url(#${id})`}
          stroke={sunk ? "#2a2420" : "#5a3416"}
          strokeWidth="4"
        />
        <path d={deck} fill={sunk ? "#7d7068" : "#e8b27a"} opacity="0.55" />
        {top}
      </g>
    </svg>
  );
}
