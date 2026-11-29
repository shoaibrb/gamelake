/* A still disc (start screen, strips and plates): the same glossy faces the board's flipping discs use (DiscDefs in Reversi.tsx),
   drawn on its own so it shows wherever it is, with or without the board on the page. */

const FACE = {
  black: { stops: ["#56626E", "#222B33", "#0E1418"], edge: "#05080A", rim: "#6B7783", hi: 0.35, id: "gl-rv-sb" },
  white: { stops: ["#FFFFFF", "#F1F3F5", "#D2D8DD"], edge: "#A9B2B9", rim: "#FFFFFF", hi: 0.9, id: "gl-rv-sw" },
};

export function DiscArt({ black, className }: { black: boolean; className?: string }) {
  const f = black ? FACE.black : FACE.white;
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={f.id} cx="36%" cy="30%" r="80%">
          <stop offset="0" stopColor={f.stops[0]} />
          <stop offset="0.55" stopColor={f.stops[1]} />
          <stop offset="1" stopColor={f.stops[2]} />
        </radialGradient>
      </defs>
      <ellipse cx="52" cy="58" rx="44" ry="40" fill="#03120a" opacity=".35" />
      <circle cx="50" cy="53" r="45" fill={f.edge} />
      <circle cx="50" cy="49" r="45" fill={`url(#${f.id})`} />
      <circle cx="50" cy="49" r="44" fill="none" stroke={f.rim} strokeWidth="2" opacity=".6" />
      <path d="M22 36 A32 30 0 0 1 46 19" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" opacity={f.hi} />
    </svg>
  );
}
