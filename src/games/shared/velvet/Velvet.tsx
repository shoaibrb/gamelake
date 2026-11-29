"use client";

/**
 * The couples games' own frame, title card (pre-game menu) and end card, in each game's look (themes.ts) and
 * with its own music (romance.ts). A game wraps its board in <VelvetRoot>, shows <VelvetTitle> before a round,
 * passes `endSkin={velvetEnd(theme, locale)}` to GameShell and `look={v.online}` to OnlineOverlay.
 */
import { inkOn, mixHex, overHex, readableOn } from "@/lib/contrast";
import { MenuClose } from "../MenuClose";
import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import type { EndParts } from "../GameShell";
import { setMusicTrack, unlock, type MusicTrack } from "../sfx";
import { lazyTrack } from "../lazyTrack";
import type { RomanceSpec } from "./romance";
import { loadRomance, romanceNow } from "./romanceLazy";
import { velvetOf, type Motif, type VTheme } from "./themes";
import { velvetSfx } from "./vsfx";
import { PairOptionsFold, PairStart, type PairStartProps } from "./PairStart";
import v from "./velvet.module.css";

export { v as velvetCss };

/** Self-hosted (public/fonts): no requests to Google. */
const FONTS = "/fonts/velvet.css";

const T: Record<Locale, { kicker: string; how: string; together: string; alone: string; aloneSub: string; quit: string }> = {
  en: { kicker: "A game for two", how: "How it goes", together: "Played together", alone: "Partner not with you?", aloneSub: "Send them a link and play on two phones", quit: "Back to the start" },
  es: { kicker: "Un juego para dos", how: "Cómo se juega", together: "Jugado en pareja", alone: "¿Tu pareja no está contigo?", aloneSub: "Envíale un enlace y jugad en dos móviles", quit: "Volver al inicio" },
  pt: { kicker: "Um jogo a dois", how: "Como funciona", together: "Jogado a dois", alone: "Seu par não está com você?", aloneSub: "Mande um link e joguem em dois celulares", quit: "Voltar ao início" },
  tr: { kicker: "İki kişilik bir oyun", how: "Nasıl oynanır", together: "Birlikte oynandı", alone: "Partnerin yanında değil mi?", aloneSub: "Ona bir bağlantı gönder, iki telefonda oynayın", quit: "Başa dön" },
  fr: { kicker: "Un jeu à deux", how: "Comment ça se joue", together: "Joué à deux", alone: "Ton partenaire n'est pas avec toi ?", aloneSub: "Envoie-lui un lien et jouez sur deux téléphones", quit: "Retour au début" },
  de: { kicker: "Ein Spiel zu zweit", how: "So geht's", together: "Zusammen gespielt", alone: "Dein Schatz ist nicht bei dir?", aloneSub: "Schick einen Link und spielt auf zwei Handys", quit: "Zurück zum Start" },
  pl: { kicker: "Gra dla dwojga", how: "Jak grać", together: "Zagrane razem", alone: "Nie ma przy tobie partnera?", aloneSub: "Wyślij link i grajcie na dwóch telefonach", quit: "Wróć na start" },
  it: { kicker: "Un gioco per due", how: "Come si gioca", together: "Giocato insieme", alone: "Il tuo partner non è con te?", aloneSub: "Mandagli un link e giocate su due telefoni", quit: "Torna all'inizio" },
  nl: { kicker: "Een spel voor twee", how: "Zo gaat het", together: "Samen gespeeld", alone: "Is je partner niet bij je?", aloneSub: "Stuur een link en speel op twee telefoons", quit: "Terug naar het begin" },
  sv: { kicker: "Ett spel för två", how: "Så går det till", together: "Spelat tillsammans", alone: "Är din partner inte med dig?", aloneSub: "Skicka en länk och spela på två mobiler", quit: "Tillbaka till start" },
  ja: { kicker: "ふたりで遊ぶゲーム", how: "遊び方", together: "いっしょに遊んだ", alone: "相手がそばにいない?", aloneSub: "リンクを送って、2台のスマホで遊べます", quit: "最初に戻る" },
  ko: { kicker: "둘이 하는 게임", how: "진행 방법", together: "함께 플레이", alone: "상대가 옆에 없나요?", aloneSub: "링크를 보내고 휴대폰 두 대로 함께해요", quit: "처음으로" },
};

const tracks = new Map<string, MusicTrack>();
/** The band's code (romance.ts) comes when the first bar is due: music starts off, so pages don't carry it. */
const track = (spec: RomanceSpec) => lazyTrack(romanceNow, loadRomance, (m) => m.romanceTrack(spec), spec.gain ?? 0.62, (60 / spec.bpm) * (spec.meter ?? 4));

/** The game's theme, CSS variables, sound effects; plays its own track while the game is open. */
/** A game's own Velvet track (for games that pause it while their own music plays, like Duet Rhythm's songs). */
export function velvetTrackOf(id: string) {
  let tr = tracks.get(id);
  if (!tr) {
    tr = track(velvetOf(id).music);
    tracks.set(id, tr);
  }
  return tr;
}

export function useVelvet(id: string) {
  const theme = velvetOf(id);
  const sfx = useMemo(() => velvetSfx(theme.music.key), [theme]);
  useEffect(() => {
    if (!document.querySelector("link[data-velvet-fonts]")) {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = FONTS;
      l.dataset.velvetFonts = "1";
      document.head.appendChild(l);
    }
    let tr = tracks.get(id);
    if (!tr) {
      tr = track(theme.music);
      tracks.set(id, tr);
    }
    setMusicTrack(tr);
    // the soft sound effects use the band's voices: fetch them once the page has settled, after the first scripts
    const idle = window.setTimeout(() => void loadRomance(), 1500);
    return () => {
      window.clearTimeout(idle);
      setMusicTrack(null);
    };
  }, [id, theme]);
  const style = useMemo(() => themeVars(theme), [theme]);
  /** For GameShell: `look={look} lookStyle={style}` (the end card and the online cards sit outside the game's root). */
  const look = `${v.look} ${v[`a_${theme.arch}`] ?? ""}`;
  return { theme, style, sfx, look };
}

/** What text on the backdrop can sit on: the three stops, and the top ones under the soft light. */
function backdrops(th: VTheme): string[] {
  const glow = th.glow.replace(/,\s*([\d.]+)\s*\)$/, (_, a) => `, ${(+a * 0.6).toFixed(3)})`);
  return [...th.bg, overHex(glow, th.bg[0]), overHex(glow, th.bg[1])];
}

export function themeVars(th: VTheme): CSSProperties {
  const back = backdrops(th);
  // the option tiles sit on a lighter glass over the backdrop
  const glass = [...th.bg, ...th.bg.map((b) => mixHex(b, "#ffffff", 0.22))];
  return {
    "--v-bg1": th.bg[0],
    "--v-bg2": th.bg[1],
    "--v-bg3": th.bg[2],
    "--v-glow": th.glow,
    "--v-accent": th.accent,
    "--v-on-accent": inkOn(th.accent, th.accentInk),
    "--v-accent2": th.accent2,
    "--v-ink": th.ink,
    "--v-soft": readableOn(th.soft, back, th.ink),
    "--v-kicker": readableOn(th.accent, back, th.ink),
    "--v-choice-soft": readableOn(th.soft, glass, th.ink),
    "--v-card": th.card,
    "--v-card-ink": th.cardInk,
  } as CSSProperties;
}

/* ---------------- the floating motif ---------------- */
const SHAPES: Record<Motif, string> = {
  hearts: "M12 21s-7.5-4.6-9.6-9.1C.8 8.4 2.7 4.5 6.5 4.5c2.2 0 3.6 1.3 4.5 2.7.9-1.4 2.3-2.7 4.5-2.7 3.8 0 5.7 3.9 4.1 7.4C19.5 16.4 12 21 12 21z",
  petals: "M12 3c3 3 4.5 6.5 3.5 10S12 21 12 21s-3.5-4.5-3.5-8S9 6 12 3z",
  stars: "M12 2l2.4 6.9H21l-5.4 4.2 2 7L12 16l-5.6 4.1 2-7L3 8.9h6.6z",
  flames: "M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 1.5 1 2.5 2.5 3 4 .5-3-1-6 0-8z",
  sparks: "M12 2l1.6 7.4L21 12l-7.4 1.6L12 21l-1.6-7.4L3 12l7.4-1.6z",
  envelopes: "M3 6h18v12H3z M3 6l9 7 9-7",
  planes: "M2 13l20-8-6 16-4-6-6 3 2-5z",
  bubbles: "M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16z",
  notes: "M9 18a3 3 0 1 1-2-2.8V5l11-2v11a3 3 0 1 1-2-2.8V6.5L9 8z",
  lanterns: "M8 5h8l1 3v8l-1 3H8l-1-3V8z",
};
const SPOTS: [number, number, number, number, number][] = [
  // x %, y %, size px, delay s, duration s
  [6, 18, 22, 0, 16],
  [14, 72, 16, 3, 19],
  [26, 40, 12, 6, 14],
  [44, 86, 18, 1, 21],
  [62, 14, 14, 8, 17],
  [74, 64, 24, 4, 20],
  [88, 30, 16, 2, 15],
  [94, 82, 12, 7, 18],
  [36, 8, 10, 5, 22],
  [54, 52, 10, 9, 16],
];
export function MotifLayer({ motif }: { motif: Motif }) {
  const d = SHAPES[motif];
  const line = motif === "envelopes" || motif === "lanterns";
  return (
    <div className={v.motif} aria-hidden="true" data-motif={motif}>
      {SPOTS.map(([x, y, sz, dl, du], i) => (
        <svg key={i} viewBox="0 0 24 24" style={{ left: `${x}%`, top: `${y}%`, width: sz, height: sz, animationDelay: `-${dl}s`, animationDuration: `${du}s` }}>
          <path d={d} fill={line ? "none" : "currentColor"} stroke={line ? "currentColor" : "none"} strokeWidth={line ? 1.6 : 0} strokeLinejoin="round" />
        </svg>
      ))}
    </div>
  );
}

/** The game's whole frame: backdrop, light, motif. Fills the lake edge to edge (pass `edge` to GameShell). */
export function VelvetRoot({ theme, children, screen, className }: { theme: VTheme; children: ReactNode; screen?: string; className?: string }) {
  return (
    <div className={`${v.root}${className ? ` ${className}` : ""}`} data-v-safe="" data-arch={theme.arch} data-screen={screen}>
      <MotifLayer motif={theme.motif} />
      {children}
    </div>
  );
}

/**
 * The pre-game card and menu: the game's name in its own type, a line about it, the three steps, whatever the
 * game needs to set up (children: packs, rounds, names …) and the big Play button.
 */
export function VelvetTitle({
  locale,
  title,
  tagline,
  steps,
  children,
  play,
  kicker,
  emblem,
  alone,
  onClose,
  pair,
  side,
  quit,
  today,
}: {
  locale: Locale;
  /** A card under the tagline (the decks' question of the day). */
  today?: ReactNode;
  /** One more way in, drawn like "Partner not with you?" under the title (This or That: today's Daily 5, and back to the packs). */
  side?: { title: string; sub?: string; onClick: () => void; icon: "sun" | "back" };
  /** Menu laid this card over a game in progress: leave that game and go back to the start card (both ways to play). */
  quit?: () => void;
  /** The card was opened from Menu over a game in progress: a ✕ (and Escape) back to it. */
  onClose?: () => void;
  title: string;
  tagline?: string;
  steps?: readonly string[];
  children?: ReactNode;
  play?: { label: string; onClick: () => void; disabled?: boolean };
  kicker?: string;
  emblem?: ReactNode;
  /** "Partner not with you?": opens the online invite (games with an online mode). */
  alone?: () => void;
  /** Games with an online mode: both ways to play on the card, a table ready (PairStart.tsx). Replaces `play` and `alone`;
   * `summary` is the options in one line, shown folded on phones. */
  pair?: Omit<PairStartProps, "locale"> & { summary?: string };
}) {
  const t = T[locale];
  const [optsOpen, setOptsOpen] = useState(false);
  if (pair) {
    play = undefined;
    alone = undefined;
  }
  const stepList = (cls: string) =>
    steps && steps.length > 0 ? (
      <ol className={cls} aria-label={t.how}>
        {steps.map((st, i) => (
          <li key={i}>
            <span className={v.num} aria-hidden="true">
              {i + 1}
            </span>
            {st}
          </li>
        ))}
      </ol>
    ) : null;
  const aloneBtn = alone ? (
    <button type="button" className={v.alone} onClick={() => { unlock(); alone(); }} data-v-leave>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
      </svg>
      <span>
        <b>{t.alone}</b>
        <small>{t.aloneSub}</small>
      </span>
    </button>
  ) : null;
  if (quit) side = { title: t.quit, onClick: quit, icon: "back" };
  const sideBtn = side ? (
    <button type="button" className={v.alone} onClick={() => { unlock(); side.onClick(); }} data-v-leave>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={side.icon === "sun" ? "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" : "M15 18l-6-6 6-6"} />
      </svg>
      <span>
        <b>{side.title}</b>
        {side.sub && <small>{side.sub}</small>}
      </span>
    </button>
  ) : null;
  return (
    // phones (narrow): Start right under the title, the steps after the options, so the first card is one tap away (Shoaib, 21 Nov 2026:
    // most visitors left before ever seeing a question; the Start button sat two screens down)
    <div className={v.title} data-peek={onClose ? true : undefined} data-gl-menu="">
      {onClose && <MenuClose locale={locale} className={v.close} onClose={onClose} />}
      <div className={v.hero}>
        {emblem && <div className={v.emblem}>{emblem}</div>}
        <span className={v.kicker}>{kicker ?? t.kicker}</span>
        <h2 className={v.name}>{title}</h2>
        {tagline && <p className={v.tagline}>{tagline}</p>}
        {today}
        {stepList(`${v.steps}${children || pair ? ` ${v.stepsWide}` : ""}`)}
        {children && play && (
          <button type="button" className={`${v.go} ${v.heroGo} ${v.quickGo}`} onClick={play.onClick} disabled={play.disabled} data-v-leave>
            {play.label}
          </button>
        )}
        {aloneBtn}
        {sideBtn}
        {!children && play && (
          <button type="button" className={`${v.go} ${v.heroGo}`} onClick={play.onClick} disabled={play.disabled} data-v-leave>
            {play.label}
          </button>
        )}
      </div>
      {pair && (
        <div className={v.menu} data-pair="">
          {children && pair.summary && <PairOptionsFold locale={locale} summary={pair.summary} open={optsOpen} onToggle={() => setOptsOpen((o) => !o)} />}
          {children && (
            <div className={v.pairOpts} data-open={optsOpen || !pair.summary || undefined}>
              {children}
            </div>
          )}
          <PairStart locale={locale} {...pair} />
          {stepList(`${v.steps} ${v.stepsNarrow}`)}
        </div>
      )}
      {children && !pair && (
        <div className={v.menu}>
          {children}
          {play && (
            <button type="button" className={v.go} onClick={play.onClick} disabled={play.disabled} data-v-leave>
              {play.label}
            </button>
          )}
          {stepList(`${v.steps} ${v.stepsNarrow}`)}
        </div>
      )}
    </div>
  );
}

/** A labelled group of choices on the title card. */
export function VGroup({ label, children, cols }: { label: string; children: ReactNode; cols?: number }) {
  return (
    <div className={v.group}>
      <span className={v.groupLabel}>{label}</span>
      <div className={v.choices} style={cols ? ({ "--cols": cols } as CSSProperties) : undefined}>
        {children}
      </div>
    </div>
  );
}
export function VChoice({ on, onClick, title, sub }: { on: boolean; onClick: () => void; title: ReactNode; sub?: ReactNode }) {
  return (
    <button type="button" className={v.choice} aria-pressed={on} onClick={() => { unlock(); onClick(); }}>
      <b>{title}</b>
      {sub && <small>{sub}</small>}
    </button>
  );
}

/** The end card in the game's look: pass as `endSkin={velvetEnd(locale)}`. */
export function velvetEnd(locale: Locale, extra?: (p: EndParts) => ReactNode) {
  const VelvetEndCard = (p: EndParts) => <VelvetEnd parts={p} locale={locale} extra={extra?.(p)} />;
  return VelvetEndCard;
}

function VelvetEnd({ parts, locale, extra }: { parts: EndParts; locale: Locale; extra?: ReactNode }) {
  const { end } = parts;
  const t = T[locale];
  return (
    <div className={v.endCard} data-result={end.result}>
      <div className={v.endGlow} aria-hidden="true" />
      <span className={v.kicker}>{t.together}</span>
      <h2 className={v.endTitle}>{end.title}</h2>
      {end.stars !== undefined && (
        <div className={v.endStars} aria-hidden="true">
          {[1, 2, 3].map((k) => (
            <svg key={k} viewBox="0 0 24 24" data-on={k <= (end.stars ?? 0) || undefined} style={{ animationDelay: `${0.15 + k * 0.15}s` }}>
              <path d={SHAPES.stars} />
            </svg>
          ))}
        </div>
      )}
      {end.body && <p className={v.endBody}>{end.body}</p>}
      {extra}
      {end.cells.length > 0 && (
        <dl className={v.endCells}>
          {end.cells.slice(0, 4).map((c) => (
            <div key={c.label}>
              <dt>{c.label}</dt>
              <dd>{c.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className={v.endBadges}>{parts.badges}</div>
      {parts.rewards}
      {parts.goal && <p className={v.endGoal}>{parts.goal}</p>}
      <div className={v.endActions}>
        <button type="button" className={v.go} onClick={end.primary.onClick} autoFocus>
          {end.primary.label}
        </button>
        <div className={v.endRow}>
          {end.secondary && (
            <button type="button" className={v.ghost} onClick={end.secondary.onClick}>
              {end.secondary.label}
            </button>
          )}
          <span className={v.share}>{parts.share}</span>
        </div>
      </div>
      <div className={v.endFoot}>{parts.foot}</div>
    </div>
  );
}

/* ---------- the note jar (21 Questions): folded notes in a glass jar; it empties as you play ---------- */
const NOTE_COLS = ["#f6c9c4", "#f3e1b8", "#cfe2cc", "#d9cdea", "#f8d7e3", "#e9d3bd"];
const NOTE_SPOTS = (() => {
  let s = 2101;
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  // filled from the bottom up: note k sits higher than note k-1
  return Array.from({ length: 30 }, (_, k) => {
    const row = Math.floor(k / 5);
    return { x: 40 + ((k % 5) + r() * 0.8) * 26, y: 296 - row * 22 - r() * 8, a: -40 + r() * 80, c: NOTE_COLS[k % NOTE_COLS.length] };
  });
})();
export function NoteJar({ left, total = 21, label }: { left: number; total?: number; label?: string }) {
  const n = Math.max(0, Math.min(NOTE_SPOTS.length, Math.round((left / total) * 26)));
  const body = "M30 70 Q24 80 24 100 V292 Q24 318 50 318 H150 Q176 318 176 292 V100 Q176 80 170 70 Z";
  return (
    <svg className={v.jar} viewBox="0 0 200 330" role="img" aria-label={label}>
      <ellipse cx="100" cy="322" rx="86" ry="8" fill="rgba(60,30,30,.18)" />
      <clipPath id="vjar">
        <path d={body} />
      </clipPath>
      <g clipPath="url(#vjar)">
        {NOTE_SPOTS.slice(0, n).map((p, k) => (
          <g key={k} transform={`translate(${p.x.toFixed(0)} ${p.y.toFixed(0)}) rotate(${p.a.toFixed(0)})`}>
            <rect x="-16" y="-9" width="32" height="18" rx="2" fill={p.c} stroke="rgba(90,60,50,.25)" />
            <path d="M-16 0H16" stroke="rgba(90,60,50,.2)" />
          </g>
        ))}
      </g>
      <path d={body} fill="rgba(255,255,255,.16)" stroke="rgba(255,255,255,.75)" strokeWidth="3" />
      <rect x="34" y="44" width="132" height="28" rx="5" fill="#b08a6a" />
      <rect x="34" y="44" width="132" height="8" rx="4" fill="#c9a483" />
      <path d="M30 60 C70 76 130 76 170 60" stroke="#c46a7a" strokeWidth="4" fill="none" />
      <path d="M150 62 q14 6 10 20 M150 62 q-4 16 8 22" stroke="#c46a7a" strokeWidth="3" fill="none" />
      <path d="M44 110 V280" stroke="rgba(255,255,255,.55)" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

/** "Back to the start" for games with their own start card (Compatibility): Menu laid it over a game in progress. */
export function VelvetQuit({ locale, onClick }: { locale: Locale; onClick: () => void }) {
  return (
    <button type="button" className={v.alone} onClick={() => { unlock(); onClick(); }} data-v-leave>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M15 18l-6-6 6-6" />
      </svg>
      <span>
        <b>{T[locale].quit}</b>
      </span>
    </button>
  );
}
