// Makes the iPhone/iPad launch pictures (public/splash/*.png) shown while the home-screen app opens.
// Android builds its own opening screen from public/manifest.webmanifest (icon + background colour).
// Run: node scripts/splash/make.mjs   (needs Playwright; output is committed, so this only runs when the design changes)
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require("playwright")); } catch { ({ chromium } = createRequire("/usr/lib/node_modules/")("playwright")); }

// [CSS width, CSS height, pixel ratio] of every iPhone/iPad size, portrait. Keep in sync with SPLASH in src/lib/splash.ts.
export const SIZES = [
  [440, 956, 3], [402, 874, 3], [430, 932, 3], [393, 852, 3], [428, 926, 3], [390, 844, 3], [375, 812, 3],
  [360, 780, 3], [414, 896, 3], [414, 896, 2], [414, 736, 3], [375, 667, 2], [320, 568, 2],
  [1024, 1366, 2], [834, 1194, 2], [820, 1180, 2], [834, 1112, 2], [810, 1080, 2], [768, 1024, 2], [744, 1133, 2],
];

const font = readFileSync("scripts/covers/fonts/bricolage-grotesque-latin-800-normal.woff2").toString("base64");
const logo = "data:image/png;base64," + readFileSync("public/icon-512.png").toString("base64");

const page = (w, h) => {
  const f = Math.min(w / 390, 1.7); // everything is drawn for a 390-wide phone, then scaled
  return `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:B;font-weight:800;src:url(data:font/woff2;base64,${font}) format("woff2")}
*{box-sizing:border-box}html,body{margin:0;width:${w}px;height:${h}px;background:#0D1420;overflow:hidden}
body{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${20 * f}px;color:#EEF3FA;font-family:B,system-ui,sans-serif;position:relative}
svg{position:absolute;left:0;bottom:0;width:${w}px;height:${300 * f}px}
img{width:${120 * f}px;height:${120 * f}px;border-radius:${30 * f}px;box-shadow:0 ${8 * f}px 0 #7FA200}
.n{font-weight:800;font-size:${44 * f}px;line-height:1;letter-spacing:-0.03em}
.t{font-weight:800;font-size:${16 * f}px;line-height:1.5;color:#8FA1B8;letter-spacing:0.01em}
</style>
<svg viewBox="0 0 390 300" preserveAspectRatio="none" fill="none"><g stroke="#223552" stroke-width="2">
<path d="M-10 120 C60 80 130 160 195 120 S330 80 400 120"/><path d="M-10 170 C60 130 130 210 195 170 S330 130 400 170" opacity=".7"/><path d="M-10 220 C60 180 130 260 195 220 S330 180 400 220" opacity=".45"/></g></svg>
<img src="${logo}" alt=""><div class="n">gamelake</div><div class="t">Come play by the lake.</div>`;
};

const br = await chromium.launch();
for (const [w, h, r] of SIZES) {
  const ctx = await br.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: r });
  const p = await ctx.newPage();
  await p.setContent(page(w, h));
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `public/splash/splash-${w * r}x${h * r}.png` });
  await ctx.close();
}
await br.close();
console.log(`${SIZES.length} pictures in public/splash/`);
