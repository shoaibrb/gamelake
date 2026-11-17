"use client";

import type { CSSProperties, ReactNode } from "react";
import { GOJUON, baseKana, toHiragana, toKatakana, toggleDaku, toggleHandaku, toggleSmall } from "./kana";
import k from "./kanaPad.module.css";

export type KanaMod = (ch: string) => string;
export const KANA_MODS: { id: "daku" | "handaku" | "small"; label: string; fn: KanaMod }[] = [
  { id: "daku", label: "゛", fn: toggleDaku },
  { id: "handaku", label: "゜", fn: toggleHandaku },
  { id: "small", label: "小", fn: toggleSmall },
];

type Props = {
  /** A plain kana was tapped. */
  onKey: (ch: string) => void;
  /** ゛ ゜ 小: change the last kana typed (the game decides which one that is). */
  onMod?: (fn: KanaMod) => void;
  onEnter?: () => void;
  onDel?: () => void;
  enterLabel?: string;
  delLabel?: string;
  /** Colour per kana (data-mark on the key); a voiced or small kana colours its plain key. */
  marks?: Record<string, string | undefined>;
  /** Kana that can't be pressed (Hangman: already guessed). */
  used?: (ch: string) => boolean;
  /** Key and wide-key classes from the game, so the pad looks like the game's own keyboard. */
  keyClass: string;
  wideClass?: string;
  /** Extra class for keys Hops is pointing at. */
  freshClass?: string;
  fresh?: Set<string>;
  delIcon?: ReactNode;
  /** Draw a key's inside yourself (Word Quad: the four board colours under the kana). */
  renderKey?: (ch: string) => ReactNode;
  /** Katakana keys and output (the crossword's grid is katakana, as Japanese crosswords are). */
  katakana?: boolean;
  /** Extra keys in the bottom bar, e.g. ー for katakana words. */
  extra?: string[];
};

const RANK: Record<string, number> = { absent: 0, present: 1, correct: 2 };

/** A plain kana's colour: the best colour of it and of its ゛ ゜ / small forms (が colours か). */
export function kanaMark(marks: Record<string, string | undefined> | undefined, ch: string): string | undefined {
  if (!marks) return undefined;
  let best: string | undefined = marks[ch];
  for (const [c, m] of Object.entries(marks)) {
    if (m && baseKana(c) === ch && (best === undefined || (RANK[m] ?? 0) > (RANK[best] ?? 0))) best = m;
  }
  return best;
}

/** Japanese keyboard for the word games: the gojūon table (あ…わ across, あいうえお down) plus ゛ ゜ 小. */
export default function KanaPad(p: Props) {
  const mark = (ch: string) => kanaMark(p.marks, ch);
  const press = (e: { preventDefault: () => void }) => e.preventDefault();
  const cols = GOJUON;
  return (
    <div className={k.pad} style={{ "--cols": cols.length } as CSSProperties} lang="ja">
      <div className={k.grid}>
        {[0, 1, 2, 3, 4].map((r) =>
          cols.map((col, c) => {
            const ch = col[r];
            if (!ch || ch === "を") return <span key={`${c}-${r}`} className={k.gap} />;
            const used = p.used?.(ch) ?? false;
            const out = p.katakana ? toKatakana(ch) : ch;
            return (
              <button
                key={ch}
                type="button"
                className={`${p.keyClass} ${k.kana} ${p.fresh?.has(ch) ? (p.freshClass ?? "") : ""}`}
                style={{ gridColumn: c + 1, gridRow: r + 1 }}
                data-mark={mark(ch)}
                disabled={used}
                onPointerDown={press}
                onClick={() => p.onKey(out)}
              >
                {p.renderKey ? p.renderKey(ch) : out}
              </button>
            );
          }),
        )}
      </div>
      <div className={k.bar}>
        {p.onEnter && (
          <button type="button" className={`${p.keyClass} ${p.wideClass ?? ""} ${k.wide}`} onPointerDown={press} onClick={p.onEnter}>
            {p.enterLabel}
          </button>
        )}
        {p.onMod &&
          KANA_MODS.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`${p.keyClass} ${k.mod}`}
              onPointerDown={press}
              onClick={() => p.onMod!(p.katakana ? (c) => toKatakana(m.fn(toHiragana(c))) : m.fn)}
            >
              {m.label}
            </button>
          ))}
        {p.extra?.map((x) => (
          <button key={x} type="button" className={`${p.keyClass} ${k.mod}`} onPointerDown={press} onClick={() => p.onKey(x)}>
            {x}
          </button>
        ))}
        {p.onDel && (
          <button type="button" className={`${p.keyClass} ${p.wideClass ?? ""} ${k.wide}`} onPointerDown={press} onClick={p.onDel} aria-label={p.delLabel}>
            {p.delIcon ?? "⌫"}
          </button>
        )}
      </div>
    </div>
  );
}
