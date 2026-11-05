import { memo } from "react";
import type { Card } from "../cards/cards";
import { Face } from "../cards/Face";

/** A face-up card: the shared card face. */
export const CardFace = memo(function CardFace({ c, compact }: { c: Card; compact?: boolean }) {
  return <Face c={c} compact={compact} />;
});
