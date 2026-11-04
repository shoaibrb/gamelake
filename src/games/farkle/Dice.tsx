"use client";

import { memo, type CSSProperties } from "react";
import s from "./farkle.module.css";

/** Pip positions on a 3×3 grid, per face. */
export const PIPS: Record<number, number[]> = {
  1: [4],
  2: [2, 6],
  3: [2, 4, 6],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};
/** Turn the cube so this face looks up at the player. */
const FACE_ROT: Record<number, string> = {
  1: "rotateX(0deg) rotateY(0deg)",
  2: "rotateY(-90deg)",
  3: "rotateX(-90deg)",
  4: "rotateX(90deg)",
  5: "rotateY(90deg)",
  6: "rotateY(180deg)",
};

function Face({ f, cls }: { f: number; cls: string }) {
  return (
    <span className={`${s.face} ${cls}`}>
      {Array.from({ length: 9 }, (_, k) => (
        <i key={k} className={PIPS[f].includes(k) ? s.pip : undefined} />
      ))}
    </span>
  );
}

/** One glossy 3D die: tumbles while `rolling`, then settles showing `value`, turned by `spin` degrees. */
export const Die3D = memo(function Die3D({ value, rolling, spin }: { value: number; rolling: boolean; spin: number }) {
  return (
    <span className={`${s.cubeWrap} ${rolling ? s.tumbling : ""}`}>
      <span className={s.cube} style={{ transform: `rotateZ(${spin}deg) ${FACE_ROT[value] ?? FACE_ROT[1]}` }}>
        <Face f={1} cls={s.f1} />
        <Face f={2} cls={s.f2} />
        <Face f={3} cls={s.f3} />
        <Face f={4} cls={s.f4} />
        <Face f={5} cls={s.f5} />
        <Face f={6} cls={s.f6} />
      </span>
    </span>
  );
});

/** A small flat die (dice set aside, the scoring sheet). */
export const FlatDie = memo(function FlatDie({ value, size, tint }: { value: number; size?: number; tint?: string }) {
  return (
    <span
      className={s.flat}
      style={{ ...(size ? { "--fd": `${size}px` } : {}), ...(tint ? { "--tint": tint } : {}) } as CSSProperties}
      aria-hidden="true"
    >
      {Array.from({ length: 9 }, (_, k) => (
        <i key={k} className={PIPS[value]?.includes(k) ? (value === 1 ? s.flatPip1 : s.flatPip) : undefined} />
      ))}
    </span>
  );
});
