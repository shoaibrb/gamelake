/**
 * Kept in its own file so client components can use the logo without importing SiteShell,
 * which would pull every guide and article into the code each visitor downloads.
 */
/** The GameLake mark: Hops' face on a lime tile (public/icon.svg, drawn by scripts/mascot). */
export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/icon.svg" width={size} height={size} alt="GameLake" aria-hidden="true" draggable={false} style={{ display: "block" }} />
  );
}
