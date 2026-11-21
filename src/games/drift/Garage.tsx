"use client";
/**
 * The garage, shown over the 3D view before a race (and again after one): pick a circuit and a car, then race.
 * Circuit cards show the real track outline; car cards show the body's speed, acceleration and grip.
 */
import { useMemo, type CSSProperties } from "react";
import { SPECS } from "./engine";
import { CAR_BODIES, CAR_PAINTS, type CarPick } from "./carPick";
import type { DriftStrings } from "./strings";
import { buildTrack, CIRCUIT_IDS, CIRCUITS, type CircuitId } from "./track";
import s from "./drift.module.css";

const THEME: Record<CircuitId, { bg: string; line: string }> = {
  midnight: { bg: "linear-gradient(140deg,#2a1757 0%,#0b0d24 70%)", line: "#3ef0ff" },
  sakura: { bg: "linear-gradient(140deg,#8fc0ee 0%,#f3b6cb 100%)", line: "#ffffff" },
  dune: { bg: "linear-gradient(140deg,#ffb36b 0%,#a8502f 100%)", line: "#fff1d0" },
  frost: { bg: "linear-gradient(140deg,#eef6fd 0%,#86aed6 100%)", line: "#1e4f8a" },
};

let outlines: Record<string, { d: string; km: string }> | null = null;
function trackOutlines() {
  if (outlines) return outlines;
  outlines = {};
  for (const id of CIRCUIT_IDS) {
    const T = buildTrack(CIRCUITS[id], 4);
    const xs = T.S.map((p) => p.x);
    const zs = T.S.map((p) => p.z);
    const x0 = Math.min(...xs);
    const z0 = Math.min(...zs);
    const w = Math.max(...xs) - x0;
    const h = Math.max(...zs) - z0;
    const k = Math.min(140 / w, 84 / h);
    const ox = (160 - w * k) / 2;
    const oy = (100 - h * k) / 2;
    outlines[id] = {
      d: T.S.map((p, i) => `${i ? "L" : "M"}${(ox + (p.x - x0) * k).toFixed(1)} ${(oy + (p.z - z0) * k).toFixed(1)}`).join(" ") + "Z",
      km: (T.len / 1000).toFixed(1),
    };
  }
  return outlines;
}

/** Side silhouettes of the three bodies, 120 × 40. */
const SIL: Record<string, string> = {
  gt: "M6 30 C6 24 12 22 22 21 L40 19 C50 12 62 9 74 10 C86 11 94 16 102 21 L112 23 C116 24 116 30 114 31 Z",
  hatch: "M8 31 C7 25 11 22 20 21 L32 19 C40 10 52 8 70 8 C84 8 92 11 98 18 L110 22 C114 24 114 30 112 31 Z",
  muscle: "M5 30 C5 25 10 22 22 21 L44 19 C52 13 62 11 76 11 C86 11 92 14 98 19 L114 21 C117 22 117 30 115 31 Z",
};

const range = (v: number, a: number, b: number) => 0.35 + (0.65 * (v - a)) / (b - a);

export function Garage({
  t,
  names,
  circuit,
  onCircuit,
  pick,
  onPick,
  onRace,
  loading = null,
  hint,
}: {
  t: DriftStrings["garage"];
  names: Record<string, string>;
  circuit: CircuitId;
  onCircuit: (id: CircuitId) => void;
  pick: CarPick;
  onPick: (p: Partial<CarPick>) => void;
  onRace: () => void;
  /** 0–1 while the 3D scene is still loading (the Race button fills), null once it's in */
  loading?: number | null;
  hint: string;
}) {
  const tracks = useMemo(trackOutlines, []);
  const specs = CAR_BODIES.map((b) => SPECS[b]);
  const tops = specs.map((x) => x.top);
  const accs = specs.map((x) => x.accel);
  const grips = specs.map((x) => x.grip);
  const bar = (v: number, list: number[]) => `${Math.round(range(v, Math.min(...list), Math.max(...list)) * 100)}%`;
  return (
    <div className={s.garage} onPointerDown={(e) => e.stopPropagation()}>
      <div className={s.gInner}>
        <h3 className={s.gHead}>{t.circuit}</h3>
        <div className={s.gCircuits} role="radiogroup" aria-label={t.circuit}>
          {CIRCUIT_IDS.map((id) => (
            <button key={id} type="button" role="radio" aria-checked={id === circuit} className={`${s.gCircuit} ${id === circuit ? s.gOn : ""}`} onClick={() => id !== circuit && onCircuit(id)}>
              <span className={s.gThumb} style={{ background: THEME[id].bg }}>
                <svg viewBox="0 0 160 100" aria-hidden="true">
                  <path d={tracks[id].d} stroke="rgba(0,0,0,.35)" strokeWidth="9" />
                  <path d={tracks[id].d} stroke={THEME[id].line} strokeWidth="4.5" />
                </svg>
              </span>
              <b>{names[id] ?? id}</b>
              <small>
                {t.tags[id]} · {tracks[id].km} km
              </small>
            </button>
          ))}
        </div>
        <h3 className={s.gHead}>{t.car}</h3>
        <div className={s.gCars} role="radiogroup" aria-label={t.car}>
          {CAR_BODIES.map((b, i) => (
            <button key={b} type="button" role="radio" aria-checked={pick.b === i} className={`${s.gCar} ${pick.b === i ? s.gOn : ""}`} onClick={() => onPick({ b: i })}>
              <svg viewBox="0 0 120 40" aria-hidden="true" className={s.gSil}>
                <ellipse cx="60" cy="33" rx="54" ry="3" fill="rgba(0,0,0,.35)" />
                <path d={SIL[b]} fill={`#${CAR_PAINTS[pick.p].toString(16).padStart(6, "0")}`} />
                <circle cx="30" cy="30" r="6.5" fill="#15171c" />
                <circle cx="92" cy="30" r="6.5" fill="#15171c" />
                <circle cx="30" cy="30" r="3" fill="#9aa3ad" />
                <circle cx="92" cy="30" r="3" fill="#9aa3ad" />
              </svg>
              <b>{t.bodies[i]}</b>
              <span className={s.gStats}>
                <i>
                  <em>{t.speed}</em>
                  <span>
                    <u style={{ width: bar(specs[i].top, tops) }} />
                  </span>
                </i>
                <i>
                  <em>{t.accel}</em>
                  <span>
                    <u style={{ width: bar(specs[i].accel, accs) }} />
                  </span>
                </i>
                <i>
                  <em>{t.grip}</em>
                  <span>
                    <u style={{ width: bar(specs[i].grip, grips) }} />
                  </span>
                </i>
              </span>
            </button>
          ))}
        </div>
        <div className={s.gPaints} role="radiogroup" aria-label={t.paint}>
          <span>{t.paint}</span>
          {CAR_PAINTS.map((c, i) => (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={pick.p === i}
              aria-label={`${t.paint} ${i + 1}`}
              className={`${s.gPaint} ${pick.p === i ? s.gOn : ""}`}
              style={{ background: `#${c.toString(16).padStart(6, "0")}` }}
              onClick={() => onPick({ p: i })}
            />
          ))}
        </div>
        <button
          type="button"
          className={`${s.gRace} ${loading == null ? "" : "gl-fill"}`}
          style={loading == null ? undefined : ({ "--p": loading } as CSSProperties)}
          aria-busy={loading != null || undefined}
          onClick={onRace}
        >
          {loading == null ? t.race : `${t.race} ${Math.round(loading * 100)}%`}
          <small>{hint}</small>
        </button>
      </div>
    </div>
  );
}
