/**
 * iPhone/iPad launch pictures (public/splash, made by scripts/splash/make.mjs): [CSS width, CSS height, pixel ratio],
 * portrait. iOS picks the picture whose media query matches the device. Android builds its own opening screen from
 * the manifest (icon + background_color).
 */
export const SPLASH: [number, number, number][] = [
  [440, 956, 3], [402, 874, 3], [430, 932, 3], [393, 852, 3], [428, 926, 3], [390, 844, 3], [375, 812, 3],
  [360, 780, 3], [414, 896, 3], [414, 896, 2], [414, 736, 3], [375, 667, 2], [320, 568, 2],
  [1024, 1366, 2], [834, 1194, 2], [820, 1180, 2], [834, 1112, 2], [810, 1080, 2], [768, 1024, 2], [744, 1133, 2],
];

export const splashLinks = SPLASH.map(([w, h, r]) => ({
  href: `/splash/splash-${w * r}x${h * r}.png`,
  media: `(device-width: ${w}px) and (device-height: ${h}px) and (-webkit-device-pixel-ratio: ${r}) and (orientation: portrait)`,
}));
