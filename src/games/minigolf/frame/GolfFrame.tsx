"use client";

/**
 * Mini Golf's own frame (the "Final" row of the canvas "Mini Golf: own frame", 22 Nov 2026): the putt-putt awning bar, the hole
 * sign, the score ticket and the tees on the course, the course map start card and the scorecard end card. Lake (solo, Daily) and
 * LakeParty (vs Hops, online) both draw it, so the two screens look the same.
 */
import { MenuClose, useBlockGameKeys } from "../../shared/MenuClose";
import { DndEye } from "../../shared/DndEye";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import type { EndParts } from "../../shared/GameShell";
import { HopChip } from "../../shared/HopChip";
import { AudioMenu } from "../../shared/AudioMenu";
import { addFontCss } from "../../shared/fontLink";
import { COZY, cz, ICONS, Icon } from "../../shared/cozy/Cozy";
import { chrome } from "../../shared/gameStrings";
import { onlineStrings } from "../../shared/onlineStrings";
import { golfStrings } from "../strings";
import { lakeStrings } from "../lake/strings";
import { COURSE_IDS, COURSES, courseNames, type CourseId } from "../lake/courses";
import { frameStrings } from "./strings";
import g from "./golf.module.css";

export { g as golfCss };
export const golfLook = `${cz.look} ${g.look}`;
export const golfRoot = `${cz.root} ${g.root}`;
export const golfOnline = `${cz.online} ${g.ol}`;

/** Loads the frame's lettering once (Bungee, self-hosted). */
export function useGolfFont() {
  useEffect(() => addFontCss("/fonts/minigolf.css"), []);
}

/** The awning bar: menu, Hops, the lit MINI GOLF sign with the course and mode under it, sound and full screen. */
export function GolfBar({
  locale,
  title,
  sub,
  onMenu,
  track,
  full,
  onFull,
}: {
  locale: Locale;
  title: string;
  sub: string;
  onMenu?: () => void;
  track?: string;
  full: boolean;
  onFull: () => void;
}) {
  const czs = COZY[locale];
  return (
    <header className={g.bar} data-gl-bar>
      {onMenu ? (
        <button type="button" className={g.btn} onClick={onMenu} aria-label={czs.menu} title={czs.menu}>
          <Icon d={ICONS.menu} />
        </button>
      ) : null}
      <HopChip className={g.hop} quiet />
      <div className={g.title}>
        <b className={g.marqueeTitle}>{title}</b>
        <small className={g.sub}>{sub}</small>
      </div>
      <AudioMenu locale={locale} className={g.btn} track={track} />
      <DndEye locale={locale} className={g.btn} />
      <button type="button" className={`${g.btn} ${g.btnHot}`} onClick={onFull} aria-label={full ? czs.exitFull : czs.full} title={full ? czs.exitFull : czs.full}>
        <Icon d={full ? ICONS.exitFull : ICONS.full} />
      </button>
    </header>
  );
}

/** The lit hole sign: the number in a red bulb, "Hole" and the par (and the hole's name on wider screens). */
export function HoleSign({ n, label, line }: { n: number; label: string; line: string }) {
  return (
    <div className={g.marquee} aria-hidden="true">
      <b>{n}</b>
      <span>
        <small>{label}</small>
        <em>{line}</em>
      </span>
    </div>
  );
}

/** The paper ticket: two numbers with a dashed tear line between them. */
export function ScoreTicket({ a, b }: { a: { label: string; value: ReactNode; hot?: boolean }; b: { label: string; value: ReactNode; hot?: boolean } }) {
  return (
    <div className={g.ticket}>
      <span>
        <small>{a.label}</small>
        <b className={a.hot ? g.hot : undefined}>{a.value}</b>
      </span>
      <i aria-hidden="true" />
      <span>
        <small>{b.label}</small>
        <b className={b.hot ? g.hot : undefined}>{b.value}</b>
      </span>
    </div>
  );
}

export type TeeKind = "under" | "par" | "over" | "now" | "todo";
export const kindOf = (strokes: number, par: number): TeeKind => (strokes < par ? "under" : strokes === par ? "par" : "over");

/** The round's holes as a row of tees: played ones carry your score, the one you're on is gold. */
export function Tees({ tees, label }: { tees: { k: TeeKind; t: string }[]; label: string }) {
  return (
    <div className={g.tees} role="img" aria-label={label}>
      {tees.map((x, i) => (
        <span key={i} className={g.tee} data-k={x.k}>
          {x.t}
        </span>
      ))}
    </div>
  );
}

const CAL = (
  <>
    <rect x="4" y="5" width="16" height="15" rx="2" />
    <path d="M4 10h16M9 3v4M15 3v4" />
  </>
);
const PEOPLE = (
  <>
    <circle cx="8" cy="8" r="3" />
    <circle cx="16" cy="8" r="3" />
    <path d="M3 20a5 5 0 0 1 10 0M11 20a5 5 0 0 1 10 0" />
  </>
);
const GLOBE = (
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
  </>
);

/** Total par of a course (all its holes). */
const coursePar = (c: CourseId) => COURSES[c].holes.reduce((a, h) => a + h.par, 0);
/** The map's order: two rows, the trail runs from the bottom left (Hedgerow Park) up to the top right (Frost Peak). */
const MAP_ORDER: CourseId[] = ["canyon", "frost", "lily", "neon"];

export type StartPick = "easy" | "medium" | "hard" | "daily" | "hops" | "online";

/**
 * The start card: the four courses on a paper map (picking one swaps the course behind the card at once), then how hard, the Daily,
 * the party and online, and one Play button. Computers get the map on the left and the course's details in a side panel.
 */
export function GolfStart({
  locale,
  course,
  diff,
  onCourse,
  onPick,
  dailyDone,
  online,
  best,
  stars,
  busy,
  onClose,
}: {
  locale: Locale;
  /** A round is going behind the map: a ✕ (and Escape) back to it. */
  onClose?: () => void;
  course: CourseId;
  diff: "easy" | "medium" | "hard";
  onCourse: (c: CourseId) => void;
  onPick: (m: StartPick) => void;
  dailyDone: boolean;
  online: boolean;
  best: number | null;
  stars: (c: CourseId) => number;
  busy?: boolean;
}) {
  const c = chrome(locale);
  const lt = lakeStrings[locale];
  const f = frameStrings(locale);
  const o = onlineStrings[locale];
  const [d, setD] = useState(diff);
  const name = (id: CourseId) => courseNames(lt, id).course;
  const box = useRef<HTMLDivElement>(null);
  useBlockGameKeys(!!onClose, box);
  return (
    <div ref={box} className={g.start} role="dialog" aria-label={lt.club.head} onKeyDown={onClose ? (e) => e.stopPropagation() : undefined}>
      {onClose && <MenuClose locale={locale} onClose={onClose} className={g.startClose} />}
      <div className={g.startIn}>
      <div className={g.map}>
        <div className={g.mapGrid} role="radiogroup" aria-label={lt.club.head}>
          <svg className={g.trail} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M25 75 C 45 92, 60 92, 75 75 S 45 45, 25 25 S 55 5, 75 25" />
          </svg>
          {MAP_ORDER.map((id) => {
            const n = COURSES[id].holes.length;
            const st = stars(id);
            return (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={id === course}
                className={g.tile}
                onClick={() => id !== course && onCourse(id)}
              >
                <img src={`/minigolf/courses/${id}.webp`} alt="" width={512} height={288} loading="lazy" decoding="async" />
                <span>
                  <b>{name(id)}</b>
                  <small>
                    {lt.club.par.replace("{n}", String(n)).replace("{p}", String(coursePar(id)))}
                    {st > 0 && <em> · {"★".repeat(st)}</em>}
                  </small>
                </span>
              </button>
            );
          })}
        </div>
        <span className={g.mapTag} aria-hidden="true">
          {f.map}
        </span>
      </div>
      <div className={g.dock}>
        <div className={g.panelHead}>
          <small>{name(course)}</small>
          <h3>{lt.club.tags[course]}</h3>
          <p>
            {lt.club.par.replace("{n}", String(COURSES[course].holes.length)).replace("{p}", String(coursePar(course)))}
            {best !== null ? ` · ${f.best(best)}` : ""}
          </p>
        </div>
        <div className={g.seg} role="radiogroup" aria-label={c.easy + " / " + c.medium + " / " + c.hard}>
          {(["easy", "medium", "hard"] as const).map((k) => (
            <button key={k} type="button" role="radio" aria-checked={d === k} onClick={() => setD(k)}>
              {c[k]}
            </button>
          ))}
        </div>
        <div className={g.cards}>
          <button type="button" onClick={() => onPick("daily")} data-done={dailyDone || undefined}>
            <Icon d={CAL} size={20} />
            {c.daily}
          </button>
          <button type="button" onClick={() => onPick("hops")} title={lt.party.vsHops}>
            <Icon d={PEOPLE} size={20} />
            {f.party}
          </button>
          {online && (
            <button type="button" onClick={() => onPick("online")}>
              <Icon d={GLOBE} size={20} />
              {o.online}
            </button>
          )}
        </div>
        <button type="button" className={g.go} onClick={() => onPick(d)} disabled={busy}>
          {f.play(name(course))}
        </button>
      </div>
      </div>
    </div>
  );
}

/** The whole set of courses, for things that list them all. */
export const ALL_COURSES = COURSE_IDS;

/**
 * The end card. With a scorecard (a solo round): the card filled in, birdies ringed in teal, the under/over par stamp. A party gets
 * its places instead. The shell's parts (XP, rewards, share, foot) sit under it in the same colours.
 */
export function golfEnd(
  locale: Locale,
  o: {
    kicker: string;
    card?: { pars: number[]; strokes: number[]; aces: number };
    places?: { name: string; color: string; total: number; me: boolean }[];
    onMap?: () => void;
  },
) {
  const f = frameStrings(locale);
  const t = golfStrings[locale];
  const c = chrome(locale);
  return function GolfEndCard(p: EndParts) {
    const e = p.end;
    const card = o.card;
    const par = card ? card.pars.reduce((a, b) => a + b, 0) : 0;
    const tot = card ? card.strokes.reduce((a, b) => a + b, 0) : 0;
    const diff = tot - par;
    return (
      <div className={g.endCard} data-result={e.result}>
        <div className={g.endHead}>
          <div>
            <div className={g.kicker}>{o.kicker}</div>
            <h2 className={g.endTitle}>{card ? `${tot} ${t.strokes.toLowerCase()}` : e.title}</h2>
          </div>
          {card && (
            <span className={g.stamp} data-k={diff < 0 ? "under" : diff > 0 ? "over" : "par"}>
              {diff < 0 ? f.stamp.under(-diff) : diff > 0 ? f.stamp.over(diff) : f.stamp.even}
            </span>
          )}
        </div>
        {card && (
          <>
            <div className={g.card} style={{ ["--n" as string]: card.pars.length }} role="table" aria-label={t.card}>
              <span className={g.rowHead}>{t.hole}</span>
              {card.pars.map((_, i) => (
                <span key={`h${i}`} className={g.num}>
                  {i + 1}
                </span>
              ))}
              <span className={g.rowHead} />
              <span className={g.rowHead}>{t.par}</span>
              {card.pars.map((x, i) => (
                <span key={`p${i}`} className={g.par}>
                  {x}
                </span>
              ))}
              <span className={g.tot}>{par}</span>
              <span className={g.rowHead}>{lakeStrings[locale].party.you}</span>
              {card.strokes.map((x, i) => (
                <span key={`s${i}`} className={g.you} data-k={kindOf(x, card.pars[i])}>
                  {x}
                </span>
              ))}
              <span className={g.youTot}>{tot}</span>
            </div>
            <div className={g.legend} aria-hidden="true">
              <span>
                <i style={{ background: "var(--mg-teal)" }} />
                {f.legend.under}
              </span>
              <span>
                <i style={{ background: "var(--mg-ink)" }} />
                {f.legend.par}
              </span>
              <span>
                <i style={{ background: "var(--mg-red2)" }} />
                {f.legend.over}
              </span>
            </div>
          </>
        )}
        {o.places && (
          <ol className={g.places}>
            {o.places.map((x, i) => (
              <li key={i} data-me={x.me || undefined}>
                <b>{i + 1}</b>
                <i style={{ background: x.color }} />
                <span>{x.name}</span>
                <strong>{x.total}</strong>
              </li>
            ))}
          </ol>
        )}
        <dl className={g.cells}>
          {card && (
            <div>
              <dt>{f.aces}</dt>
              <dd>{card.aces}</dd>
            </div>
          )}
          {typeof e.stars === "number" && (
            <div>
              <dt>{f.stars}</dt>
              <dd aria-label={String(e.stars)}>{"★".repeat(e.stars) + "☆".repeat(Math.max(0, 3 - e.stars))}</dd>
            </div>
          )}
          {e.cells
            .filter((x) => !card || x.label === c.best)
            .slice(0, card ? 1 : 3)
            .map((x) => (
              <div key={x.label}>
                <dt>{x.label}</dt>
                <dd>{x.value}</dd>
              </div>
            ))}
        </dl>
        {/* a scorecard says it all (its stamp is the line under par / on par); a party keeps the body line */}
        {e.body && (!card || e.body.includes(t.practice)) && <p className={g.endBody}>{e.body}</p>}
        <div className={g.endBadges}>{p.badges}</div>
        {p.rewards}
        <button type="button" className={g.go} onClick={e.primary.onClick} autoFocus>
          {e.primary.label}
        </button>
        <div className={g.endRow}>
          {e.secondary && (
            <button type="button" className={g.ghost} onClick={e.secondary.onClick}>
              {e.secondary.label}
            </button>
          )}
          {o.onMap && (
            <button type="button" className={g.ghost} onClick={o.onMap}>
              {f.map}
            </button>
          )}
          <span className={g.share}>{p.share}</span>
        </div>
        <div className={g.endFoot}>{p.foot}</div>
      </div>
    );
  };
}
