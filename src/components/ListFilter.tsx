"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import s from "./site.module.css";

/**
 * Search box + category chips over a server-rendered list. Every item stays in the HTML
 * (crawlable, works without script); this only hides what doesn't match.
 *
 * Markup it works on, inside `children`:
 * - `[data-f-item]` with `data-f-cat` and `data-f-text` (lower-case words to match);
 * - optional `[data-f-group]` wrappers, hidden when none of their items show;
 * - optional `[data-f-sub]` rows inside an item (e.g. single guides), hidden when
 *   the query matches neither the row nor the item's own name (`data-f-name`).
 */
export function ListFilter({
  placeholder,
  all,
  cats,
  empty,
  count,
  limit,
  more,
  children,
}: {
  placeholder: string;
  all: string;
  /** Category chips; a category's `genres` show as a second row once it is picked. */
  cats: { id: string; label: string; genres?: { id: string; label: string }[] }[];
  empty: string;
  /** Live result line, e.g. n => `${n} guides`. Must be serialisable: pass the words. */
  count: { one: string; many: string };
  /** With no search or chip on, show only the first `limit` items and a "show all" button. */
  limit?: number;
  /** Button words: `all` has {n} for the total. */
  more?: { all: string; less: string };
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [genre, setGenre] = useState("");
  const [shown, setShown] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const words = norm(q).split(/\s+/).filter(Boolean);
    const has = (text: string) => words.every((w) => text.includes(w));
    let n = 0;
    const items = root.querySelectorAll<HTMLElement>("[data-f-item]");
    const capped = !!limit && !open && !q && !cat;
    setTotal(items.length);
    items.forEach((el, i) => {
      const inCat = (!cat || el.dataset.fCat === cat) && (!genre || el.dataset.fGenre === genre);
      const nameHit = has(norm(el.dataset.fName ?? ""));
      let subHits = 0;
      const subs = el.querySelectorAll<HTMLElement>("[data-f-sub]");
      subs.forEach((sub) => {
        const hit = nameHit || has(norm(sub.dataset.fSub ?? ""));
        sub.hidden = !hit;
        if (hit) subHits++;
      });
      const show = inCat && (subs.length ? subHits > 0 : has(norm(el.dataset.fText ?? "")));
      el.hidden = !show || (capped && i >= limit!);
      if (show) n += subs.length ? subHits : 1;
    });
    root.querySelectorAll<HTMLElement>("[data-f-group]").forEach((g) => {
      g.hidden = !g.querySelector("[data-f-item]:not([hidden])");
    });
    setShown(q || cat ? n : null);
  }, [q, cat, genre, open, limit]);

  const subs = cats.find((c) => c.id === cat)?.genres ?? [];
  return (
    <div>
      <div className={s.filterBar} role="search">
        <input
          type="search"
          className={s.filterInput}
          placeholder={placeholder}
          aria-label={placeholder}
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <div className={s.filterChips}>
          {[{ id: "", label: all }, ...cats].map((c) => (
            <button
              key={c.id || "all"}
              type="button"
              className={s.filterChip}
              aria-pressed={cat === c.id}
              onClick={() => {
                setCat(c.id);
                setGenre("");
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
        {subs.length > 0 && (
          <div className={`${s.filterChips} ${s.filterSubs}`}>
            {subs.map((g) => (
              <button
                key={g.id}
                type="button"
                className={s.filterChip}
                aria-pressed={genre === g.id}
                onClick={() => setGenre(genre === g.id ? "" : g.id)}
              >
                {g.label}
              </button>
            ))}
          </div>
        )}
        {shown !== null && (
          <p className={s.filterCount} aria-live="polite">
            {shown === 0 ? empty : (shown === 1 ? count.one : count.many).replace("{n}", String(shown))}
          </p>
        )}
      </div>
      <div ref={ref}>{children}</div>
      {limit && more && !q && !cat && total > limit && (
        <button type="button" className={s.moreBtn} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {open ? more.less : more.all.replace("{n}", String(total))}
        </button>
      )}
    </div>
  );
}

/** Lower case without accents, so "regles" finds "règles" and "kizma" finds "Kızma". */
function norm(s: string) {
  return s
    .toLocaleLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ı/g, "i");
}
