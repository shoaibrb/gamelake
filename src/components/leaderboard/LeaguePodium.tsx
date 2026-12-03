"use client";

import type { ReactNode } from "react";
import s from "./lb.module.css";

/** Fixed spots for each league's moving bits (the same on every render: no random numbers in a page React hydrates). */
const SPOTS = [12, 34, 58, 76, 22, 66, 88];
const DELAYS = [0, 0.7, 1.3, 1.9, 0.4, 1.1, 2.2];

/** What makes each league's podium its own (approved "Seven leagues, seven podiums" board, 3 Dec 2026). */
function Fx({ league }: { league: number }) {
  let o: ReactNode = null;
  if (league === 0)
    o = (
      <>
        <i className={s.forge} />
        {SPOTS.map((x, i) => (
          <i key={i} className={s.sp} style={{ left: `${x}%`, animationDelay: `-${DELAYS[i]}s`, animationDuration: `${2 + (i % 3) * 0.5}s` }} />
        ))}
      </>
    );
  else if (league === 1)
    o = (
      <>
        <i className={s.edge} />
        <i className={s.moon} />
      </>
    );
  else if (league === 2)
    o = (
      <>
        <i className={s.rays} />
        {SPOTS.slice(0, 4).map((x, i) => (
          <i key={i} className={s.tw} style={{ left: `${x}%`, top: `${35 + ((i * 17) % 45)}%`, animationDelay: `-${DELAYS[i] * 1.4}s` }} />
        ))}
      </>
    );
  else if (league === 3)
    o = SPOTS.slice(0, 6).map((x, i) => {
      const w = 5 + ((i * 3) % 7);
      return <i key={i} className={s.bub} style={{ left: `${x}%`, width: w, height: w, animationDelay: `-${DELAYS[i] * 2}s`, animationDuration: `${4 + (i % 3)}s` }} />;
    });
  else if (league === 4)
    o = (
      <>
        <svg className={s.fac} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {FACETS.map(([pts, a], i) => (
            <polygon key={i} points={pts} fill="#fff" fillOpacity={a} stroke="#dff7ff" strokeOpacity={0.28} strokeWidth={0.4} vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        {SPOTS.slice(0, 3).map((x, i) => (
          <i key={i} className={s.tw} style={{ left: `${x + 4}%`, top: `${25 + i * 20}%`, animationDelay: `-${DELAYS[i] * 1.3}s` }} />
        ))}
      </>
    );
  else if (league === 5)
    o = (
      <>
        <i className={s.step} />
        <i className={`${s.step} ${s.step2}`} />
        {SPOTS.slice(0, 4).map((x, i) => (
          <i key={i} className={s.ff} style={{ left: `${x + 4}%`, top: `${30 + ((i * 19) % 50)}%`, animationDelay: `-${DELAYS[i] * 2}s` }} />
        ))}
      </>
    );
  else
    o = (
      <>
        <svg className={s.lava} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M8 100 L18 72 L12 52 L26 34 L22 14 L34 0 M92 100 L80 76 L88 58 L74 40 L82 22 L70 0 M46 100 L52 80 L44 64 L56 46" stroke="#ff8a2a" strokeWidth={1.6} fill="none" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
        {SPOTS.map((x, i) => (
          <i key={i} className={s.emb} style={{ left: `${x}%`, animationDelay: `-${DELAYS[i]}s`, animationDuration: `${1.8 + (i % 4) * 0.4}s` }} />
        ))}
      </>
    );
  return (
    <span className={s.fx} aria-hidden="true">
      {o}
    </span>
  );
}

const FACETS: [string, number][] = [
  ["0,0 50,0 30,30", 0.08],
  ["50,0 100,0 70,35", 0.04],
  ["50,0 30,30 70,35", 0.12],
  ["0,0 0,40 30,30", 0],
  ["100,0 70,35 100,40", 0.18],
  ["0,40 30,30 45,75", 0.08],
  ["30,30 70,35 45,75", 0.04],
  ["70,35 100,40 100,100", 0.12],
  ["70,35 45,75 60,100", 0],
  ["70,35 100,100 60,100", 0.08],
  ["0,40 0,100 45,75", 0.18],
  ["0,100 45,75 60,100", 0.04],
];

export type PodiumPlace = { place: 1 | 2 | 3; avatar: ReactNode; name: ReactNode; sub?: ReactNode; pts: string };

/** Three places on platforms made of the league's own material (2nd, 1st, 3rd from the left). */
export function LeaguePodium({ league, places, pointsWord }: { league: number; places: PodiumPlace[]; pointsWord: string }) {
  const by = (n: number) => places.find((p) => p.place === n);
  return (
    <div className={`${s.podium} ${s[`lg${Math.max(0, Math.min(6, league))}`]}`}>
      {[2, 1, 3].map((n) => {
        const p = by(n);
        if (!p) return <div key={n} aria-hidden="true" />;
        return (
          <div key={n} className={s.pod}>
            {p.avatar}
            <div className={s.podName}>{p.name}</div>
            {p.sub && <div className={s.podSub}>{p.sub}</div>}
            <div className={`${s.plat} ${s[`p${n}`]}`}>
              <Fx league={league} />
              <b>{n}</b>
              <em>{p.pts}</em>
              <small>{pointsWord}</small>
            </div>
          </div>
        );
      })}
    </div>
  );
}
