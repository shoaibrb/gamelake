/** The lightbulb on icon-only Hint / Reveal buttons (the button carries the label as aria-label and data-tip);
 *  `n` shows how many are left as a small badge. */
export function HintIcon({ n }: { n?: number }) {
  return (
    <>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M9 18 h6 M10 21 h4 M12 3 a6 6 0 0 0 -3.5 10.9 c.8 .7 1.5 1.6 1.5 2.1 h4 c0 -.5 .7 -1.4 1.5 -2.1 A6 6 0 0 0 12 3 Z" />
      </svg>
      {n !== undefined && (
        <span data-hint-n aria-hidden="true">
          {n}
        </span>
      )}
    </>
  );
}
