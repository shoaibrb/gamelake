import s from "./retention.module.css";

/** Progress ring: how many of today's dailies are done (null = not read yet). */
export function Ring({ done, of, size = 112, label }: { done: number | null; of: number; size?: number; label?: string }) {
  const r = 44;
  const c = 2 * Math.PI * r;
  const frac = done === null ? 0 : done / of;
  return (
    <svg className={s.ring} width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={label ?? `${done ?? 0}/${of}`}>
      <circle cx="50" cy="50" r={r} className={s.ringTrack} />
      <circle
        cx="50"
        cy="50"
        r={r}
        className={`${s.ringArc} ${done !== null && done >= of ? s.ringFull : ""}`}
        strokeDasharray={c}
        strokeDashoffset={c * (1 - frac)}
        transform="rotate(-90 50 50)"
      />
      {/* One shared alphabetic baseline for the number and "/of": `central` on the
          parent isn't inherited by the smaller tspan in every browser, which dropped "/7" low. */}
      <text x="50" y="61" className={s.ringNum} textAnchor="middle" dominantBaseline="alphabetic">
        {done === null ? "–" : done}
        <tspan className={s.ringOf}>/{of}</tspan>
      </text>
    </svg>
  );
}
