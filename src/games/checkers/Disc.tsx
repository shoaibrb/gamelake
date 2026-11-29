import { isKing } from "./engine";
import s from "./checkers.module.css";

/* ---------------- Pieces: ridged checkers, black (you) and ivory (Hops) ---------------- */

const FACE = {
  black: { top: "#5a5a5e", mid: "#1e1e22", edge: "#050506", ridge: "#3c3c42", hi: 0.4 },
  ivory: { top: "#FFFFFF", mid: "#F1E6CC", edge: "#B9A57E", ridge: "#D9C9A3", hi: 0.9 },
};

export function Disc({ v, className }: { v: number; className?: string }) {
  const king = isKing(v);
  const P = v > 0 ? FACE.black : FACE.ivory;
  const id = v > 0 ? "gl-ck-black" : "gl-ck-ivory";
  return (
    <svg viewBox="0 0 100 100" className={className ?? `${s.disc} ${king ? s.king : ""}`} aria-hidden="true">
      <defs>
        <radialGradient id={id} cx=".36" cy=".3" r=".8">
          <stop offset="0" stopColor={P.top} />
          <stop offset="1" stopColor={P.mid} />
        </radialGradient>
        <linearGradient id="gl-ck-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe48a" />
          <stop offset="1" stopColor="#f0a020" />
        </linearGradient>
      </defs>
      <ellipse cx="52" cy="60" rx="41" ry="38" fill="#1b0f2e" opacity=".4" />
      {/* the edge (thickness), with its ridges, then the face with two grooves */}
      <circle cx="50" cy="57" r="40" fill={P.edge} />
      <circle cx="50" cy="54.5" r="40" fill="none" stroke={P.ridge} strokeWidth="2" opacity=".7" />
      <circle cx="50" cy="52" r="40" fill="none" stroke={P.ridge} strokeWidth="2" opacity=".7" />
      <circle cx="50" cy="50" r="40" fill={`url(#${id})`} />
      <circle cx="50" cy="50" r="29" fill="none" stroke={P.ridge} strokeWidth="2.8" />
      <circle cx="50" cy="50" r="19" fill="none" stroke={P.ridge} strokeWidth="2" opacity=".7" />
      <path d="M22 38 A31 31 0 0 1 44 20" stroke="#fff" strokeOpacity={P.hi} strokeWidth="4.5" fill="none" strokeLinecap="round" />
      {king && (
        <g>
          <path
            d="M28 62 L24 36 L38 48 L50 30 L62 48 L76 36 L72 62 Z"
            fill="url(#gl-ck-gold)"
            stroke="#8a5300"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect
            x="28"
            y="60"
            width="44"
            height="8"
            rx="3"
            fill="url(#gl-ck-gold)"
            stroke="#8a5300"
            strokeWidth="2.5"
          />
          <circle
            cx="50"
            cy="30"
            r="4"
            fill="#ff7aa8"
            stroke="#8a5300"
            strokeWidth="1.5"
          />
          <circle
            cx="24"
            cy="36"
            r="3.2"
            fill="#5fd8f0"
            stroke="#8a5300"
            strokeWidth="1.5"
          />
          <circle
            cx="76"
            cy="36"
            r="3.2"
            fill="#5fd8f0"
            stroke="#8a5300"
            strokeWidth="1.5"
          />
        </g>
      )}
    </svg>
  );
}
