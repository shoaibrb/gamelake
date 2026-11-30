import s from "./morris.module.css";

/** A smooth river stone: white quartz (1) or black basalt (−1), a little oval, with a sheen. */
export function Stone({ v }: { v: number }) {
  const w = v === 1;
  return (
    <svg viewBox="0 0 100 100" className={s.stone}>
      <ellipse cx="52" cy="62" rx="44" ry="30" fill="#000" opacity=".42" />
      <ellipse cx="50" cy="54" rx="44" ry="38" fill={w ? "#a99f90" : "#0b0c0d"} />
      <ellipse cx="50" cy="50" rx="44" ry="38" fill={w ? "url(#gl-mo-w)" : "url(#gl-mo-b)"} />
      <path d="M22 40 Q34 24 54 22" stroke="#fff" strokeOpacity={w ? 0.8 : 0.3} strokeWidth="5" fill="none" strokeLinecap="round" />
      {w && <path d="M60 64 q10 -4 16 -14" stroke="#cfc6b6" strokeWidth="1.6" fill="none" opacity=".6" />}
    </svg>
  );
}

/** The gradients the pieces use, once per page. */
export function StoneDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <radialGradient id="gl-mo-w" cx=".38" cy=".32" r=".78">
          <stop offset="0" stopColor="#fffdf8" />
          <stop offset=".6" stopColor="#e4ddd0" />
          <stop offset="1" stopColor="#a99f90" />
        </radialGradient>
        <radialGradient id="gl-mo-b" cx=".38" cy=".32" r=".8">
          <stop offset="0" stopColor="#6d7276" />
          <stop offset=".55" stopColor="#26292c" />
          <stop offset="1" stopColor="#0e0f10" />
        </radialGradient>
      </defs>
    </svg>
  );
}
