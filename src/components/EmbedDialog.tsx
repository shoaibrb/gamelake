"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Game } from "@/lib/games";
import { localeNames, locales, type Locale } from "@/lib/i18n";
import { EMBED_DEFAULTS, cleanHex, embedSnippet, embedSrc, type EmbedSize, type EmbedTheme } from "@/lib/embed";
import { developersPath, embedDialogStrings } from "@/lib/developerStrings";
import d from "./developers.module.css";

type SizeKind = "responsive" | "fixed" | "custom";


/**
 * "Embed" button and its dialog: pick size, theme, accent, background and language,
 * see a live preview, copy the code. Used on game pages (round icon by the full-screen
 * button) and on the developers page (one "Get embed code" button per game).
 */
export function EmbedButton({ locale, game, variant }: { locale: Locale; game: Game; variant: "icon" | "button" }) {
  const t = embedDialogStrings[locale];
  const ref = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const show = () => {
    setOpen(true);
    requestAnimationFrame(() => ref.current?.showModal());
  };
  const hide = () => {
    ref.current?.close();
  };

  return (
    <>
      {variant === "icon" ? (
        <button type="button" className={d.embedIcon} data-app-hide onClick={show} aria-label={t.button} title={t.button}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 7 L3 12 L8 17 M16 7 L21 12 L16 17 M13.5 5 L10.5 19" />
          </svg>
        </button>
      ) : (
        <button type="button" className={d.codeBtn} onClick={show}>
          <span aria-hidden="true">{"</>"}</span> {t.getCode}
        </button>
      )}
      <dialog
        ref={ref}
        className={d.dialog}
        aria-label={t.title(game.name[locale])}
        onClose={() => setOpen(false)}
        onClick={(ev) => {
          // a click on the backdrop (outside the panel) closes it
          if (ev.target === ev.currentTarget) hide();
        }}
      >
        {open && <EmbedPanel locale={locale} game={game} onClose={hide} />}
      </dialog>
    </>
  );
}

function EmbedPanel({ locale, game, onClose }: { locale: Locale; game: Game; onClose: () => void }) {
  const t = embedDialogStrings[locale];
  const [kind, setKind] = useState<SizeKind>("responsive");
  const [w, setW] = useState(800);
  const [h, setH] = useState(600);
  const [theme, setTheme] = useState<EmbedTheme>("auto");
  const [accent, setAccentState] = useState<string | null>(null);
  const [hex, setHex] = useState("");
  const setAccent = (v: string | null) => {
    setAccentState(v);
    setHex(v ?? "");
  };
  const [transparent, setTransparent] = useState(false);
  const [lang, setLang] = useState<Locale>(locale);
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState("");
  const codeRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => setOrigin(location.origin), []);

  // the previewed game focuses its own buttons when it loads; keep focus (and Esc) in the dialog
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const onBlur = () =>
      setTimeout(() => {
        if (document.activeElement?.tagName === "IFRAME") closeRef.current?.focus();
      }, 0);
    window.addEventListener("blur", onBlur);
    return () => window.removeEventListener("blur", onBlur);
  }, []);

  const opts = { ...EMBED_DEFAULTS, lang, theme, accent, bg: transparent ? "transparent" : null };
  // preview at the real size, scaled down to fit the dialog
  const boxRef = useRef<HTMLDivElement>(null);
  const [boxW, setBoxW] = useState(0);
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setBoxW(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const size: EmbedSize =
    kind === "responsive"
      ? { kind: "responsive" }
      : kind === "fixed"
        ? { kind: "fixed", width: 800, height: 600 }
        : { kind: "fixed", width: clamp(w, 280, 1600), height: clamp(h, 320, 1600) };
  const code = embedSnippet(game, opts, size);
  const frameW = size.kind === "fixed" ? size.width : boxW;
  // same rule as the responsive snippet: 4:3, at least 620px tall, at most the screen (here, a bit less)
  const frameH =
    size.kind === "fixed" ? size.height : Math.round(Math.min(Math.max(boxW * 0.75, 620), (typeof window === "undefined" ? 900 : window.innerHeight) * 0.92));
  const scale = frameW && boxW ? Math.min(1, boxW / frameW) : 1;
  // the preview loads from this site, so it also works on test and preview deployments
  const previewSrc = useMemo(
    () => (origin ? embedSrc(game.id, { ...EMBED_DEFAULTS, lang, theme, accent, bg: transparent ? "transparent" : null }, origin) : ""),
    [origin, game.id, lang, theme, accent, transparent],
  );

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

  return (
    <div className={d.panel}>
      <div className={d.panelHead}>
        <h2>{t.title(game.name[locale])}</h2>
        <button ref={closeRef} type="button" className={d.close} onClick={onClose} aria-label={t.close}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6 L18 18 M18 6 L6 18" />
          </svg>
        </button>
      </div>
      <p className={d.panelIntro}>
        {t.intro}{" "}
        <a href={`${developersPath(locale)}#embed`} target="_blank" rel="noopener">
          {t.rules}
        </a>
      </p>
      <div className={d.panelBody}>
        <div className={d.controls}>
          <fieldset className={d.group}>
            <legend>{t.size}</legend>
            <div className={d.pills}>
              {(["responsive", "fixed", "custom"] as SizeKind[]).map((k) => (
                <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>
                  {k === "responsive" ? t.responsive : k === "fixed" ? "800 × 600" : t.custom}
                </button>
              ))}
            </div>
            {kind === "custom" && (
              <div className={d.dims}>
                <label>
                  {t.width}
                  <input type="number" inputMode="numeric" min={280} max={1600} value={w} onChange={(e) => setW(Number(e.target.value) || 0)} />
                </label>
                <span aria-hidden="true">×</span>
                <label>
                  {t.height}
                  <input type="number" inputMode="numeric" min={320} max={1600} value={h} onChange={(e) => setH(Number(e.target.value) || 0)} />
                </label>
              </div>
            )}
          </fieldset>
          <fieldset className={d.group}>
            <legend>{t.theme}</legend>
            <div className={d.pills}>
              {(["auto", "dark", "light"] as EmbedTheme[]).map((k) => (
                <button key={k} type="button" aria-pressed={theme === k} onClick={() => setTheme(k)}>
                  {t.themes[k]}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className={d.group}>
            <legend>{t.accent}</legend>
            <div className={d.accentRow}>
              <button type="button" className={d.swatchDefault} aria-pressed={!accent} onClick={() => setAccent(null)}>
                <span className={d.swatch} style={{ background: "#c8f53b" }} aria-hidden="true" />
                {t.accentDefault}
              </button>
              <span className={d.colorPick} data-on={!!accent}>
                <input
                  type="color"
                  value={accent ?? "#ff6b2c"}
                  onClick={() => !accent && setAccent("#ff6b2c")}
                  onChange={(e) => setAccent(e.target.value)}
                  aria-label={t.accent}
                />
                <input
                  type="text"
                  className={d.hex}
                  value={hex}
                  placeholder="#ff6b2c"
                  maxLength={7}
                  spellCheck={false}
                  autoCapitalize="off"
                  aria-label={`${t.accent} (hex)`}
                  onChange={(e) => {
                    setHex(e.target.value);
                    const v = cleanHex(e.target.value);
                    if (v && e.target.value.replace("#", "").length === 6) setAccent(v);
                  }}
                />
              </span>
            </div>
          </fieldset>
          <div className={d.group}>
            <label className={d.check}>
              <input type="checkbox" checked={transparent} onChange={(e) => setTransparent(e.target.checked)} />
              {t.transparent}
            </label>
          </div>
          <label className={`${d.group} ${d.selectRow}`}>
            <span className={d.legend}>{t.language}</span>
            <select value={lang} onChange={(e) => setLang(e.target.value as Locale)}>
              {locales.map((l) => (
                <option key={l} value={l}>
                  {localeNames[l]}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className={d.previewCol}>
          <span className={d.legend}>{t.preview}</span>
          <div ref={boxRef} className={`${d.preview} ${transparent ? d.checker : ""}`} style={{ height: frameH * scale || 400 }}>
            {previewSrc && boxW > 0 && (
              <iframe
                key={previewSrc}
                src={previewSrc}
                title={`${t.preview}: ${game.name[lang]}`}
                width={frameW}
                height={frameH}
                style={{ borderRadius: EMBED_DEFAULTS.radius / scale, transform: `scale(${scale})` }}
                allow="fullscreen; autoplay"
                tabIndex={-1}
              />
            )}
          </div>
        </div>
      </div>
      <label className={d.codeLabel}>
        <span className={d.legend}>{t.code}</span>
        <textarea ref={codeRef} className={d.code} readOnly value={code} rows={6} onFocus={(e) => e.currentTarget.select()} spellCheck={false} />
      </label>
      <div className={d.panelActions}>
        <button type="button" className={d.copy} onClick={copy}>
          {copied ? t.copied : t.copy}
        </button>
      </div>
    </div>
  );
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, Math.round(v) || lo));
