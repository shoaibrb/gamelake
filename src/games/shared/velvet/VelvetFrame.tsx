"use client";

/**
 * The couples games' own frame (Shoaib approved option A of the canvas "Couples games: own frame", 21 Nov 2026): one bar inside the game in its Velvet colours (menu, title with the mode,
 * the game's stats, Hops' face, one speaker button, the game's own full screen) and the game under it, edge to edge in full
 * screen. GameShell draws it for a game that passes `velvet` (like `room`): the shell's mode row, Hops line, level bar and
 * sound switches go. Kept free of Velvet.tsx (music, fonts) so the shared shell stays small.
 */
import { useEffect, useRef, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { gameName } from "@/lib/gameNames";
import { AudioMenu } from "../AudioMenu";
import { HopChip } from "../HopChip";
import { peekPlayLink } from "../playLink";
import { useCozy, cz, COZY, Icon, ICONS } from "../cozy/Cozy";
import f from "./velvetFrame.module.css";

export { f as velvetFrameCss };

export type VelvetFrameSpec = {
  /** Back to the game's start card; without it the menu button picks the current mode again (which resets most games). */
  onMenu?: () => void;
};

const MODE: Record<Locale, string> = {
  en: "Mode",
  es: "Modo",
  pt: "Modo",
  tr: "Mod",
  fr: "Mode",
  de: "Modus",
  pl: "Tryb",
  it: "Modalità",
  nl: "Modus",
  sv: "Läge",
  ja: "モード",
  ko: "모드",
};

const isOnline = (id: string) => id === "online" || id === "race";

export function VelvetFrame({
  locale,
  gameId,
  modes,
  mode,
  onMode,
  stats,
  spec,
  children,
}: {
  locale: Locale;
  gameId: string;
  modes: { id: string; label: string }[];
  mode: string;
  onMode: (id: string) => void;
  stats: ReactNode;
  spec: VelvetFrameSpec;
  children: ReactNode;
}) {
  const t = COZY[locale];
  const ctl = useCozy();
  const label = modes.find((m) => m.id === mode)?.label ?? "";

  // a Together link (?play=…) switches to Online as soon as that mode appears (the mode row that did this is hidden here)
  const linkUsed = useRef(false);
  const online = modes.find((m) => isOnline(m.id))?.id;
  useEffect(() => {
    if (linkUsed.current || !online || !peekPlayLink()) return;
    linkUsed.current = true;
    if (mode !== online) onMode(online);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [online]);

  const menu = isOnline(mode) ? null : (spec.onMenu ?? (() => onMode(mode)));
  return (
    <div className={f.frame} {...ctl.rootProps}>
      <header className={f.bar}>
        {menu && (
          <button type="button" className={cz.tool} onClick={menu} aria-label={t.menu} title={t.menu}>
            <Icon d={ICONS.menu} />
          </button>
        )}
        <div className={f.titles}>
          <span className={f.title}>{gameName(gameId, locale)}</span>
          {modes.length > 1 ? (
            <span className={f.modeWrap}>
              <select className={f.mode} value={mode} onChange={(e) => onMode(e.target.value)} aria-label={MODE[locale]}>
                {modes.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
            </span>
          ) : (
            label && <span className={`${f.mode} ${f.modeOne}`}>{label}</span>
          )}
        </div>
        {stats && <div className={f.stats}>{stats}</div>}
        <div className={f.tools}>
          <HopChip className={cz.hop} quiet />
          <AudioMenu locale={locale} className={cz.tool} />
          <button
            type="button"
            className={cz.tool}
            onClick={ctl.toggleFull}
            aria-label={ctl.full ? t.exitFull : t.full}
            title={ctl.full ? t.exitFull : t.full}
          >
            <Icon d={ctl.full ? ICONS.exitFull : ICONS.full} />
          </button>
        </div>
      </header>
      <div className={f.body}>{children}</div>
    </div>
  );
}
