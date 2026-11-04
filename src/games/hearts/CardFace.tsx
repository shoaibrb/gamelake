import { memo } from "react";
import { SuitIcon } from "../cards/CardBoard";
import { RANKS, rankOf, suitOf, type Card } from "../cards/cards";
import { classicFaceSvg } from "../cards/classicFace";
import cs from "../cards/cards.module.css";

/* Classic faces are the same SVG every time: build each once. */
const cache = new Map<number, { __html: string }>();

/** A face-up card in the lake look (cream, navy and coral) or the classic look (white, pips, court cards). */
export const CardFace = memo(function CardFace({
  c,
  classic,
}: {
  c: Card;
  classic: boolean;
}) {
  if (classic) {
    let html = cache.get(c);
    if (!html) {
      html = { __html: classicFaceSvg(c) };
      cache.set(c, html);
    }
    return <span className={cs.cface} dangerouslySetInnerHTML={html} />;
  }
  const r = rankOf(c);
  const suit = suitOf(c);
  return (
    <>
      <span className={cs.idx}>
        <b>{RANKS[r - 1]}</b>
        <SuitIcon suit={suit} className={cs.idxSuit} />
      </span>
      {r > 10 ? (
        <span className={cs.court}>
          <b>{RANKS[r - 1]}</b>
          <SuitIcon suit={suit} className={cs.courtSuit} />
        </span>
      ) : (
        <SuitIcon suit={suit} className={cs.pip} />
      )}
    </>
  );
});
