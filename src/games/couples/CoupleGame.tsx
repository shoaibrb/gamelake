"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { CoupleGuess } from "./CoupleGuess";
import { CoupleTalk } from "./CoupleTalk";
import { CoupleMatch } from "./CoupleMatch";
import { deckById, loadItems } from "./registry";
import type { Item } from "./types";

/** Any couples question game: loads its cards, then plays it as an answer-and-guess or a read-aloud deck. */
export function CoupleGame({ id, locale }: { id: string; locale: Locale }) {
  const meta = deckById(id);
  const [items, setItems] = useState<Item[] | null>(null);
  useEffect(() => {
    let live = true;
    void loadItems(id).then((it) => live && setItems(it));
    return () => {
      live = false;
    };
  }, [id]);
  if (!meta || !items) return <div data-gl-wait="" style={{ minHeight: 320 }} aria-busy="true" />;
  if (meta.kind === "match") return <CoupleMatch locale={locale} meta={meta} items={items} />;
  return meta.kind === "guess" ? <CoupleGuess locale={locale} meta={meta} items={items} /> : <CoupleTalk locale={locale} meta={meta} items={items} />;
}
