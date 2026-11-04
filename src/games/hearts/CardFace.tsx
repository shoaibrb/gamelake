import { memo } from "react";
import type { Card } from "../cards/cards";
import { classicFaceSvg } from "../cards/classicFace";
import { Face } from "../cards/Face";
import cs from "../cards/cards.module.css";

/* Classic faces are the same SVG every time: build each once. */
const cache = new Map<number, { __html: string }>();

/** A face-up card in the lake look (the shared card face) or the classic look (white, pips, court cards). */
export const CardFace = memo(function CardFace({
  c,
  classic,
  compact,
}: {
  c: Card;
  classic: boolean;
  compact?: boolean;
}) {
  if (classic) {
    let html = cache.get(c);
    if (!html) {
      html = { __html: classicFaceSvg(c) };
      cache.set(c, html);
    }
    return <span className={cs.cface} dangerouslySetInnerHTML={html} />;
  }
  return <Face c={c} compact={compact} />;
});
