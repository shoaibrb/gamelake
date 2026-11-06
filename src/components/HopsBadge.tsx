/** Hops' face from the app icon, cropped round: the small GameLake mark for chips, avatars and the embed bar. */
export function HopsBadge({ size = 20, className }: { size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/apple-icon.svg"
      width={size}
      height={size}
      alt="Hops"
      aria-hidden="true"
      draggable={false}
      className={className}
      style={{ display: "inline-block", borderRadius: "50%", verticalAlign: "middle", flex: "none" }}
    />
  );
}
