"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { localeNames, locales, type Locale } from "@/lib/i18n";
import { EMBED_DEFAULTS, embedSnippet, embedSrc, type EmbedSize, type EmbedTheme } from "@/lib/embed";
import { developersStrings, embedDialogStrings } from "@/lib/developerStrings";
import { devPageStrings, fillDev } from "@/lib/developerPageStrings";
import d from "./developers.module.css";

export type StudioGame = {
  id: string;
  name: Record<Locale, string>;
  cat: string;
  kind: string;
  daily: boolean;
  cover: string | null;
};

type SizeKind = "responsive" | "fixed" | "custom";
const SWATCHES = ["#1fd1c1", "#ff6b2c"];
const FIRST = 6;

/**
 * The For Developers page's embed studio: pick a game on the left, set it up on the right (theme, size,
 * language, accent), see it in its frame and copy the code. The preview is the game's cover in the
 * GameLake bar until "Try it live" loads the real embed, so the page never loads a game nobody asked for.
 */
export function EmbedStudio({ locale, games, cats }: { locale: Locale; games: StudioGame[]; cats: { id: string; label: string }[] }) {
  const t = devPageStrings[locale].embed;
  const e = embedDialogStrings[locale];
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [more, setMore] = useState(false);
  const [pick, setPick] = useState(games[0]?.id ?? "");
  const [theme, setTheme] = useState<EmbedTheme>("dark");
  const [kind, setKind] = useState<SizeKind>("responsive");
  const [w, setW] = useState(800);
  const [h, setH] = useState(600);
  const [lang, setLang] = useState<Locale>(locale);
  const [accent, setAccent] = useState<string | null>(null);
  const [transparent, setTransparent] = useState(false);
  const [live, setLive] = useState(false);
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState("");
  const codeRef = useRef<HTMLTextAreaElement>(null);
  useEffect(() => setOrigin(location.origin), []);

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return games.filter(
      (g) =>
        (!cat || g.cat === cat) &&
        (!needle || `${g.name[locale]} ${g.name.en} ${g.id} ${g.kind}`.toLowerCase().includes(needle)),
    );
  }, [games, q, cat, locale]);
  const list = more || q || cat ? shown : shown.slice(0, FIRST);
  const game = games.find((g) => g.id === pick) ?? games[0];

  const opts = { ...EMBED_DEFAULTS, lang, theme, accent, bg: transparent ? "transparent" : null };
  const size: EmbedSize =
    kind === "responsive"
      ? { kind: "responsive" }
      : kind === "fixed"
        ? { kind: "fixed", width: 800, height: 600 }
        : { kind: "fixed", width: clamp(w, 280, 1600), height: clamp(h, 320, 1600) };
  const code = game ? embedSnippet(game, opts, size) : "";
  const liveSrc = origin && game ? embedSrc(game.id, opts, origin) : "";

  // the live preview plays at 800 × 600 and is scaled down to the box
  const boxRef = useRef<HTMLDivElement>(null);
  const [boxW, setBoxW] = useState(0);
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBoxW(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const scale = boxW ? Math.min(1, boxW / 800) : 0.5;

  const choose = (id: string) => {
    setPick(id);
    setLive(false);
    setCopied(false);
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      codeRef.current?.select();
      document.execCommand("copy");
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };
  const light = theme === "light";

  return (
    <div className={d.studio}>
      <div className={`${d.panelCard} ${d.pickCol}`}>
        <div className={d.stepHead}>
          <span className={d.stepNo}>1</span>
          <h3>{t.step1}</h3>
        </div>
        <label className={d.fieldLabel} htmlFor="dev-q">
          {t.search}
        </label>
        <div className={d.search}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input id="dev-q" type="search" value={q} placeholder={t.searchPh} onChange={(ev) => setQ(ev.target.value)} autoComplete="off" />
        </div>
        <div className={d.chips} role="group" aria-label={t.step1}>
          <button type="button" aria-pressed={!cat} onClick={() => setCat("")}>
            {fillDev(t.all, { n: games.length })}
          </button>
          {cats.map((c) => (
            <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setCat(cat === c.id ? "" : c.id)}>
              {c.label}
            </button>
          ))}
        </div>
        <ul className={d.pickList}>
          {list.map((g) => {
            const on = g.id === pick;
            return (
              <li key={g.id}>
                <button type="button" className={d.pickRow} aria-pressed={on} onClick={() => choose(g.id)}>
                  {g.cover ? (
                    // eslint-disable-next-line @next/next/no-img-element -- static export
                    <img src={g.cover} alt="" width={48} height={48} loading="lazy" decoding="async" />
                  ) : (
                    <span className={d.noCover} aria-hidden="true" />
                  )}
                  <span className={d.pickText}>
                    <b>{g.name[locale]}</b>
                    <span>{g.daily ? `${g.kind} · ${t.daily}` : g.kind}</span>
                  </span>
                  <span className={d.pickTag}>{on ? t.selected : t.pick}</span>
                </button>
              </li>
            );
          })}
        </ul>
        {!list.length && <p className={d.empty}>{t.empty}</p>}
        {!q && !cat && shown.length > FIRST && (
          <button type="button" className={d.moreBtn} onClick={() => setMore(!more)}>
            {more ? t.showLess : fillDev(t.showAll, { n: shown.length })}
          </button>
        )}
      </div>

      {game && (
        <div className={`${d.panelCard} ${d.setCol}`}>
          <div className={d.stepHead}>
            <span className={d.stepNo}>2</span>
            <h3>{t.step2}</h3>
            <span className={d.stepNote}>{game.name[locale]}</span>
          </div>
          <div className={d.previewWell} data-light={light || undefined}>
            <div ref={boxRef} className={d.previewFrame}>
              {live && liveSrc ? (
                <div className={d.liveBox} style={{ height: 600 * scale }}>
                  <iframe
                    key={liveSrc}
                    src={liveSrc}
                    title={`${game.name[lang]} – GameLake`}
                    width={800}
                    height={600}
                    style={{ transform: `scale(${scale})` }}
                    allow="fullscreen; autoplay"
                  />
                </div>
              ) : (
                <div className={d.stillBox}>
                  {game.cover && (
                    // eslint-disable-next-line @next/next/no-img-element -- static export
                    <img src={game.cover} alt="" />
                  )}
                  <button type="button" className={d.tryLive} onClick={() => setLive(true)}>
                    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8 5v14l11-7z" fill="currentColor" />
                    </svg>
                    {t.tryLive}
                  </button>
                </div>
              )}
              <div className={d.previewBar}>
                <b>gamelake</b>
                <span>{game.name[lang]}</span>
                <i>{t.playFull} ↗</i>
              </div>
            </div>
          </div>

          <div className={d.setGrid}>
            <fieldset className={d.seg}>
              <legend>{e.theme}</legend>
              <div>
                {(["auto", "dark", "light"] as EmbedTheme[]).map((k) => (
                  <button key={k} type="button" aria-pressed={theme === k} onClick={() => setTheme(k)}>
                    {e.themes[k]}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset className={d.seg}>
              <legend>{e.size}</legend>
              <div>
                {(["responsive", "fixed", "custom"] as SizeKind[]).map((k) => (
                  <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>
                    {k === "responsive" ? t.fill : k === "fixed" ? t.fixed : e.custom}
                  </button>
                ))}
              </div>
              {kind === "custom" && (
                <div className={d.dims}>
                  <label>
                    {e.width}
                    <input type="number" inputMode="numeric" min={280} max={1600} value={w} onChange={(ev) => setW(Number(ev.target.value) || 0)} />
                  </label>
                  <span aria-hidden="true">×</span>
                  <label>
                    {e.height}
                    <input type="number" inputMode="numeric" min={320} max={1600} value={h} onChange={(ev) => setH(Number(ev.target.value) || 0)} />
                  </label>
                </div>
              )}
            </fieldset>
            <div>
              <label className={d.fieldLabel} htmlFor="dev-lang">
                {e.language}
              </label>
              <select id="dev-lang" className={d.select} value={lang} onChange={(ev) => setLang(ev.target.value as Locale)}>
                {locales.map((l) => (
                  <option key={l} value={l}>
                    {localeNames[l]}
                  </option>
                ))}
              </select>
            </div>
            <fieldset className={d.seg}>
              <legend>{e.accent}</legend>
              <div className={d.swatches}>
                <button type="button" aria-label={e.accentDefault} title={e.accentDefault} aria-pressed={!accent} style={{ background: "#c8f53b" }} onClick={() => setAccent(null)} />
                {SWATCHES.map((c) => (
                  <button key={c} type="button" aria-label={c} title={c} aria-pressed={accent === c} style={{ background: c }} onClick={() => setAccent(c)} />
                ))}
                <label className={d.ownColor} data-on={!!accent && !SWATCHES.includes(accent) ? true : undefined} title={t.accentOwn}>
                  <input type="color" value={accent ?? "#7c5cff"} aria-label={t.accentOwn} onChange={(ev) => setAccent(ev.target.value)} />
                  <span aria-hidden="true">+</span>
                </label>
              </div>
            </fieldset>
            <label className={d.check}>
              <input type="checkbox" checked={transparent} onChange={(ev) => setTransparent(ev.target.checked)} />
              {e.transparent}
            </label>
          </div>

          <div>
            <div className={d.codeHead}>
              <label htmlFor="dev-code">{t.yourCode}</label>
              <span>{t.pasteHint}</span>
            </div>
            <div className={d.codeRow}>
              <textarea id="dev-code" ref={codeRef} readOnly value={code} rows={5} spellCheck={false} onFocus={(ev) => ev.currentTarget.select()} />
              <button type="button" className={d.primary} onClick={copy}>
                {copied ? e.copied : e.copy}
              </button>
            </div>
          </div>
          <details className={d.rulesFold}>
            <summary>
              {t.rules}
              <span>{t.show}</span>
            </summary>
            <ul>
              {developersStrings[locale].embed.rules.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </details>
        </div>
      )}
    </div>
  );
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, Math.round(v) || lo));
