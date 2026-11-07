/** The heart used wherever the couples section is linked (header, Games menu, home). */
export function CouplesHeart({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 20s-7-4.4-9-8.6C1.5 8.3 3.4 5 6.6 5c2 0 3.5 1.1 4.4 2.6C12 6.1 13.4 5 15.4 5c3.2 0 5.1 3.3 3.6 6.4C17 15.6 12 20 12 20z" />
    </svg>
  );
}
