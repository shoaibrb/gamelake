import type { Kind } from "./engine";

/** The picture is drawn in a 480 x 340 box; the board places buttons over it in percentages of that box. */
export const W = 480;
export const H = 340;

/** Width and height of each sprite in that box at full size, and how far down its feet are (a share of the height). */
export const SIZE: Record<Kind, [number, number]> = { fox: [68, 49], chicken: [50, 50], corn: [46, 50] };
export const FEET = 0.94;

/** Gradients and the three side-view sprites. Render once inside the board. */
export function RcDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="rc-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f4a60" />
          <stop offset="0.5" stopColor="#4f9bb0" />
          <stop offset="0.52" stopColor="#a9d8d6" />
          <stop offset="1" stopColor="#a9d8d6" />
        </linearGradient>
        <radialGradient id="rc-sun">
          <stop offset="0" stopColor="#fff4c7" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff4c7" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="rc-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#34a0c0" />
          <stop offset="1" stopColor="#114760" />
        </linearGradient>
        <linearGradient id="rc-grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#63ad5e" />
          <stop offset="1" stopColor="#3b7a48" />
        </linearGradient>
        <linearGradient id="rc-earth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7b563a" />
          <stop offset="1" stopColor="#47311f" />
        </linearGradient>
        <linearGradient id="rc-fox" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FAA85A" />
          <stop offset="1" stopColor="#E8761F" />
        </linearGradient>
        <linearGradient id="rc-tail" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F7A04B" />
          <stop offset="1" stopColor="#D9691A" />
        </linearGradient>
        <linearGradient id="rc-hen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E1E9ED" />
        </linearGradient>
        <linearGradient id="rc-hull" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B97A44" />
          <stop offset="1" stopColor="#8C5530" />
        </linearGradient>

        <symbol id="rc-fox-s" viewBox="0 0 72 52">
          <ellipse cx="38" cy="49.6" rx="27" ry="2.4" fill="rgba(0,0,0,0.25)" />
          <path d="M21 31 C9 36 0 27 2 13 C4 6 11 5 14 9 C20 13 26 20 28 27 Z" fill="url(#rc-tail)" />
          <path d="M6 22 C5 18 6 15 8 13 C12 17 17 22 21 27 C15 29 10 27 6 22 Z" fill="#C85A12" opacity="0.35" />
          <path d="M2 13 C3 7 9 5 14 9 C13 13 8 16 2 13 Z" fill="#FFF3E2" />
          <path d="M3.5 12 l3 2 l1 -3 l3 3 l2 -3" stroke="#EBD2B3" strokeWidth="1" fill="none" strokeLinecap="round" />
          <rect x="25" y="37" width="5.5" height="11.5" rx="2.7" fill="#6B3B20" />
          <rect x="49.5" y="37" width="5.5" height="11.5" rx="2.7" fill="#6B3B20" />
          <path d="M25 44 h5.5 v3.8 a2.75 2.75 0 0 1 -5.5 0 Z M49.5 44 h5.5 v3.8 a2.75 2.75 0 0 1 -5.5 0 Z" fill="#241610" />
          <ellipse cx="37" cy="30" rx="19.5" ry="10.8" fill="url(#rc-fox)" />
          <path d="M20 26 C26 20 40 19 52 24" stroke="#C85A12" strokeWidth="2" fill="none" opacity="0.35" strokeLinecap="round" />
          <ellipse cx="27" cy="32" rx="8.5" ry="7" fill="#EE8128" />
          <path d="M21 33 C24 29 30 29 33 34" stroke="#C85A12" strokeWidth="1.4" fill="none" opacity="0.5" strokeLinecap="round" />
          <rect x="30.5" y="37" width="6" height="11.5" rx="3" fill="#E8761F" />
          <rect x="44" y="37" width="6" height="11.5" rx="3" fill="#E8761F" />
          <path d="M30.5 43.5 h6 v3.8 a3 3 0 0 1 -6 0 Z M44 43.5 h6 v3.8 a3 3 0 0 1 -6 0 Z" fill="#241610" />
          <path d="M44 28 C52 28 56 33 53 38 C49 41 42 40 40 35 Z" fill="#FFF3E2" />
          <path d="M42 38.2 l2 3 l2 -3 l2 3 l2 -3" stroke="#EBD2B3" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M52 14 L58.5 3 L62.5 14 Z" fill="#C85A12" />
          <path d="M46 17 L48.5 2.5 L57 13 Z" fill="#E8761F" />
          <path d="M49 14 L49.8 7.5 L54.5 12.5 Z" fill="#3A2A22" />
          <path d="M50 13 L50.4 9.5 L53 12 Z" fill="#F2B7A8" />
          <circle cx="54" cy="22" r="8.6" fill="url(#rc-fox)" />
          <path d="M47 25 l-3 2 l4 1 l-2 3 l5 -1 Z" fill="#FFF3E2" />
          <path d="M58 21 C63 21 68 24 70.4 27.4 C68 31 62 32 57 30 Z" fill="#F7A04B" />
          <path d="M56.5 27 C61 27.6 66 28.2 70 28.6 C67 31.8 61 32.4 57 30.4 Z" fill="#FFF3E2" />
          <ellipse cx="70.2" cy="27.6" rx="2.2" ry="1.8" fill="#1B1210" />
          <circle cx="69.6" cy="26.9" r="0.6" fill="#FFFFFF" />
          <path d="M63 30.2 q3 1.4 5.5 -0.6" stroke="#3A2A22" strokeWidth="0.9" fill="none" strokeLinecap="round" />
          <path d="M56 19.4 q2.2 -1.8 4.4 0" stroke="#3A2A22" strokeWidth="1.1" fill="none" strokeLinecap="round" />
          <ellipse cx="58" cy="21.5" rx="1.8" ry="2" fill="#1B1210" />
          <circle cx="58.6" cy="20.8" r="0.7" fill="#FFFFFF" />
          <path d="M64 28 l5 -2 M64 29 l5.4 0.2" stroke="rgba(255,255,255,0.75)" strokeWidth="0.6" strokeLinecap="round" />
        </symbol>

        <symbol id="rc-chicken-s" viewBox="0 0 56 56">
          <ellipse cx="28" cy="54.6" rx="17" ry="2" fill="rgba(0,0,0,0.25)" />
          <path d="M23 43 V52 M31 43 V52" stroke="#F2A81C" strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d="M23 52 l-4.5 1.6 M23 52 l4.5 1.6 M23 52 v2.4 M31 52 l-4.5 1.6 M31 52 l4.5 1.6 M31 52 v2.4" stroke="#F2A81C" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M14 29 C4 28 0 16 5 8 C9 15 13 20 18 25 Z" fill="#C3CFD5" />
          <path d="M12 31 C3 33 -2 24 0 17 C5 21 10 24 16 27 Z" fill="#E4ECEF" />
          <path d="M15 27 C7 22 6 12 12 6 C13 13 16 19 21 24 Z" fill="#F6F9FA" />
          <path d="M5 8 C7 11 9 14 11 16 M12 6 C13 9 15 13 17 16" stroke="#AFBDC4" strokeWidth="1" fill="none" strokeLinecap="round" />
          <ellipse cx="27" cy="32" rx="16.5" ry="13.2" fill="url(#rc-hen)" />
          <path d="M36 30 q3 1 3 4 q-3 0 -4 -2 M34 35 q3 1 3 4 q-3 0 -4 -2" stroke="#D2DCE1" fill="none" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M14 31 C18 22 32 23 37 32 C34 41 20 42 14 31 Z" fill="#E9EFF2" />
          <path d="M16 29 C21 25 30 25 35 30" stroke="#D0DADF" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          <path d="M18 33 q3 3 6 1 M23 36 q3 3 6 0 M28 36.5 q3 2 5 -1" stroke="#B9C7CE" strokeWidth="1.4" fill="none" strokeLinecap="round" />
          <path d="M31 28 C30 20 33 14 38 11 L45 15 C46 21 44 28 40 32 Z" fill="#FFFFFF" />
          <path d="M33 26 q3 2 5 -1 q2 3 5 0" stroke="#D2DCE1" fill="none" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="41" cy="16" r="7.2" fill="#FFFFFF" />
          <circle cx="37.2" cy="9.4" r="3" fill="#E5384F" />
          <circle cx="41.2" cy="8" r="3.4" fill="#E5384F" />
          <circle cx="45" cy="10.2" r="2.8" fill="#E5384F" />
          <circle cx="40.6" cy="6.9" r="0.9" fill="#FF8A99" />
          <circle cx="36.6" cy="8.4" r="0.7" fill="#FF8A99" />
          <path d="M46 14.6 L54.5 18 L46.4 18.4 Z" fill="#F5B31B" />
          <path d="M46.4 18.4 L53 18.2 L46.6 21 Z" fill="#E09A0E" />
          <path d="M45 21 C48 21 48 27 45 28.2 C42 27 42 22 45 21 Z" fill="#E5384F" />
          <circle cx="42.8" cy="15.2" r="1.8" fill="#16303B" />
          <circle cx="43.3" cy="14.6" r="0.6" fill="#FFFFFF" />
          <circle cx="39.4" cy="19" r="1.8" fill="#FFB1B1" opacity="0.6" />
          <circle cx="20" cy="27" r="0.6" fill="#C9D4D9" />
          <circle cx="25" cy="25" r="0.6" fill="#C9D4D9" />
          <circle cx="29" cy="27" r="0.6" fill="#C9D4D9" />
        </symbol>

        <symbol id="rc-corn-s" viewBox="0 0 46 50">
          <ellipse cx="23" cy="48" rx="15" ry="2" fill="rgba(0,0,0,0.25)" />
          <path d="M23 46 C19 34 11 22 7 7 C15 15 21 25 23 37 Z" fill="#6FAF4E" />
          <path d="M23 46 C27 34 35 22 39 7 C31 15 25 25 23 37 Z" fill="#5E9E42" />
          <path d="M23 46 C20 34 20 20 23 5 C26 20 26 34 23 46 Z" fill="#7BBE59" />
          <ellipse cx="23" cy="22" rx="7.5" ry="13" fill="#F2C230" />
          <path d="M17.5 14 H28.5 M16.5 20 H29.5 M16.5 26 H29.5 M18 32 H28 M23 9 V35" stroke="#D9A21B" strokeWidth="1.1" fill="none" strokeLinecap="round" />
          <circle cx="20" cy="17" r="0.9" fill="#FFE27A" />
          <circle cx="26" cy="23" r="0.9" fill="#FFE27A" />
          <path d="M23 46 C13 40 11 28 15 20 C17 30 21 36 23 40 Z" fill="#6FAF4E" />
          <path d="M23 46 C33 40 35 28 31 20 C29 30 25 36 23 40 Z" fill="#5E9E42" />
          <rect x="17" y="35" width="12" height="3.6" rx="1.8" fill="#E5384F" />
        </symbol>
      </defs>
    </svg>
  );
}

/** One animal. `flip` turns it to face the other way. */
export function Sprite({ kind, flip }: { kind: Kind; flip?: boolean }) {
  const [w, h] = SIZE[kind];
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ display: "block", width: "100%", height: "auto", transform: flip ? "scaleX(-1)" : undefined }} aria-hidden="true" focusable="false">
      <use href={`#rc-${kind}-s`} width={w} height={h} />
    </svg>
  );
}

/** Hull of the boat for `bw` units of width (the boat grows with its seats). */
export function Hull({ bw }: { bw: number }) {
  return (
    <svg viewBox={`-4 0 ${bw + 8} 52`} style={{ display: "block", width: "100%", height: "auto", overflow: "visible", pointerEvents: "none" }} aria-hidden="true" focusable="false">
      <path d={`M0 8 H${bw} C${bw - 4} 30 ${bw - 16} 42 ${bw - 30} 43 H30 C16 42 4 30 0 8 Z`} fill="url(#rc-hull)" />
      <path d={`M5 17 H${bw - 5} M10 27 H${bw - 10}`} stroke="#7E4A24" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
      <rect x="-1" y="4" width={bw + 2} height="7" rx="3.5" fill="#CF9258" />
      <rect x="4" y="5.4" width={bw - 8} height="1.6" rx="0.8" fill="#E6B57F" opacity="0.8" />
      <path d={`M-4 46 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0`} stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/** Sky, hills, river and both banks, with docks and reeds (no animals). */
export function Backdrop({ warn }: { warn?: 0 | 1 | null }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} aria-hidden="true" focusable="false" preserveAspectRatio="none">
      <rect x="0" y="-20" width={W} height="380" fill="url(#rc-sky)" />
      <circle cx="392" cy="62" r="52" fill="url(#rc-sun)" />
      <circle cx="392" cy="62" r="17" fill="#FFF4C7" />
      <g fill="#FFFFFF" opacity="0.5">
        <ellipse cx="88" cy="46" rx="30" ry="9" />
        <ellipse cx="114" cy="40" rx="19" ry="9" />
        <ellipse cx="262" cy="92" rx="26" ry="7" />
        <ellipse cx="282" cy="87" rx="15" ry="7" />
      </g>
      <path d="M0 150 C50 118 100 130 150 142 C200 154 240 112 300 124 C370 136 420 120 480 134 V200 H0 Z" fill="#3b7a78" />
      <path d="M0 168 C60 146 130 160 200 164 C280 170 330 142 400 150 C440 154 462 158 480 156 V210 H0 Z" fill="#2f6a63" />
      <g fill="#1f5547">
        {[16, 40, 66, 196, 226, 258, 372, 400, 428, 456].map((x, i) => (
          <path key={x} d={`M${x} ${162 + (i % 3) * 2} l8 -20 l8 20 Z M${x + 2} ${150 + (i % 3) * 2} l6 -18 l6 18 Z`} />
        ))}
      </g>
      <rect x="138" y="176" width="204" height="170" fill="url(#rc-water)" />
      <rect x="138" y="176" width="204" height="8" fill="#CDEAF0" opacity="0.35" />
      <g stroke="#FFFFFF" strokeOpacity="0.38" strokeWidth="2.2" fill="none" strokeLinecap="round">
        <path d="M168 266 q8 -5 16 0 t16 0" />
        <path d="M250 238 q8 -5 16 0 t16 0" />
        <path d="M176 302 q8 -5 16 0 t16 0" />
        <path d="M262 300 q8 -5 16 0 t16 0" />
        <path d="M196 224 q6 -4 12 0 t12 0" />
      </g>
      <ellipse cx="220" cy="318" rx="13" ry="4" fill="#4F9A55" />
      <circle cx="224" cy="315.5" r="3" fill="#FF8FA3" />
      <ellipse cx="274" cy="326" rx="10" ry="3.2" fill="#4F9A55" />
      <path d="M232 286 q6 -5 12 0 q-6 5 -12 0 Z M244 286 l5 -4 v8 Z" fill="#0F3A4E" opacity="0.5" />

      <path d="M0 262 H142 Q148 262 150 270 L152 340 H0 Z" fill="url(#rc-earth)" />
      <path d="M480 262 H338 Q332 262 330 270 L328 340 H480 Z" fill="url(#rc-earth)" />
      <ellipse cx="36" cy="298" rx="9" ry="5" fill="#8E8272" />
      <ellipse cx="96" cy="312" rx="12" ry="6" fill="#7C7266" />
      <ellipse cx="128" cy="288" rx="6" ry="4" fill="#9A8F7F" />
      <ellipse cx="410" cy="300" rx="10" ry="5" fill="#8E8272" />
      <ellipse cx="454" cy="316" rx="9" ry="5" fill="#7C7266" />
      <ellipse cx="360" cy="316" rx="8" ry="4.5" fill="#9A8F7F" />
      <path d="M0 172 H132 Q148 174 152 196 Q154 232 142 262 H0 Z" fill="url(#rc-grass)" />
      <path d="M480 172 H348 Q332 174 328 196 Q326 232 338 262 H480 Z" fill="url(#rc-grass)" />
      <path d="M0 173 H132 Q148 175 152 196" stroke="#8ED487" strokeWidth="2" fill="none" />
      <path d="M480 173 H348 Q332 175 328 196" stroke="#8ED487" strokeWidth="2" fill="none" />
      {warn !== null && warn !== undefined && (
        <path
          d={warn === 0 ? "M0 172 H132 Q148 174 152 196 Q154 232 142 262 H0 Z" : "M480 172 H348 Q332 174 328 196 Q326 232 338 262 H480 Z"}
          fill="#ff4d6d"
          opacity="0.5"
        >
          <animate attributeName="opacity" values="0.55;0.1;0.5;0.08" dur="0.9s" fill="freeze" />
        </path>
      )}

      <rect x="134" y="198" width="32" height="6" rx="2" fill="#B07A45" />
      <path d="M140 198 v14 M160 198 v14" stroke="#7E4F29" strokeWidth="3" strokeLinecap="round" />
      <rect x="314" y="198" width="32" height="6" rx="2" fill="#B07A45" />
      <path d="M320 198 v14 M340 198 v14" stroke="#7E4F29" strokeWidth="3" strokeLinecap="round" />

      <g stroke="#9ADB93" strokeWidth="2" strokeLinecap="round" fill="none">
        <path d="M16 256 l2 -8 l2 8 M22 256 l3 -6 l1 6" />
        <path d="M100 190 l2 -7 l2 7 M106 190 l3 -5 l1 5" />
        <path d="M372 196 l2 -7 l2 7 M378 196 l3 -5 l1 5" />
        <path d="M456 254 l2 -8 l2 8 M462 254 l3 -6 l1 6" />
        <path d="M344 246 l2 -7 l2 7" />
      </g>
      <g>
        <circle cx="60" cy="258" r="2.6" fill="#FF8FA3" />
        <circle cx="118" cy="200" r="2.4" fill="#FFD166" />
        <circle cx="30" cy="192" r="2.4" fill="#FFFFFF" />
        <circle cx="440" cy="200" r="2.6" fill="#FFD166" />
        <circle cx="396" cy="258" r="2.6" fill="#FFFFFF" />
        <circle cx="462" cy="238" r="2.4" fill="#FF8FA3" />
      </g>
      <g>
        <path d="M158 316 V282" stroke="#5F8F4A" strokeWidth="2" />
        <ellipse cx="158" cy="280" rx="2.6" ry="6.5" fill="#7A4A2A" />
        <path d="M166 322 V294" stroke="#5F8F4A" strokeWidth="2" />
        <ellipse cx="166" cy="292" rx="2.4" ry="6" fill="#7A4A2A" />
        <path d="M318 318 V284" stroke="#5F8F4A" strokeWidth="2" />
        <ellipse cx="318" cy="282" rx="2.6" ry="6.5" fill="#7A4A2A" />
        <path d="M310 324 V298" stroke="#5F8F4A" strokeWidth="2" />
        <ellipse cx="310" cy="296" rx="2.4" ry="6" fill="#7A4A2A" />
      </g>
    </svg>
  );
}
