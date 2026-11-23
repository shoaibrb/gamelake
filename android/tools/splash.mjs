// GameLake app launch picture: logo, name and the slogan in the phone's language (one per locale, res/drawable-<lang>-xxxhdpi).
// Same design as the iPhone launch pictures (scripts/splash/make.mjs). Usage: node splash.mjs <repo> <res>
import { createRequire } from "node:module";
import { readFileSync, mkdirSync, rmSync, existsSync } from "node:fs";
const require = createRequire(import.meta.url);
const { chromium } = createRequire("/usr/lib/node_modules/")("playwright");
const [repo, res] = process.argv.slice(2);
const b64 = (p) => readFileSync(`${repo}/${p}`).toString("base64");
const lat = b64("public/fonts/files/bricolage-grotesque-latin-opsz-normal.woff2");
const ext = b64("public/fonts/files/bricolage-grotesque-latin-ext-opsz-normal.woff2");
const logo = "data:image/png;base64," + b64("public/icon-512.png");
const i18n = readFileSync(`${repo}/src/lib/i18n.ts`, "utf8");
const tags = [...i18n.matchAll(/tagline: "([^"]+)"/g)].map((m) => m[1]);
// Order in i18n.ts: en es pt tr fr de pl it ko ja nl sv
const LOC = ["en", "es", "pt", "tr", "fr", "de", "pl", "it", "ko", "ja", "nl", "sv"];
if (tags.length !== LOC.length) throw new Error(`taglines: ${tags.length}`);
const W = 320, H = 264, R = 4; // dp, drawn at xxxhdpi; Android scales it down for other screens
const page = (t, loc) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:B;font-weight:200 800;src:url(data:font/woff2;base64,${lat}) format("woff2");unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+2000-206F}
@font-face{font-family:B;font-weight:200 800;src:url(data:font/woff2;base64,${ext}) format("woff2");unicode-range:U+0100-02BA,U+02BD-02FF,U+1E00-1EFF}
html,body{margin:0;width:${W}px;height:${H}px;background:#0D1420;overflow:hidden}
body{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;color:#EEF3FA;
 font-family:B,"Noto Sans CJK ${loc === "ko" ? "KR" : "JP"}",sans-serif}
img{width:120px;height:120px;border-radius:30px;box-shadow:0 8px 0 #7FA200}
.n{font-weight:800;font-size:44px;line-height:1;letter-spacing:-0.03em;margin-top:4px}
.t{font-weight:800;font-size:${loc === "ja" || loc === "ko" ? 16 : 17}px;line-height:1.3;color:#8FA1B8;letter-spacing:0.01em;white-space:nowrap}
</style><img src="${logo}" alt=""><div class="n">gamelake</div><div class="t">${t}</div>`;
const br = await chromium.launch();
const ctx = await br.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: R });
const p = await ctx.newPage();
for (const d of ["mdpi", "hdpi", "xhdpi", "xxhdpi", "xxxhdpi"]) {
  const f = `${res}/drawable-${d}/splash.png`; if (existsSync(f)) rmSync(f);
}
for (let i = 0; i < LOC.length; i++) {
  const dir = `${res}/drawable-${LOC[i] === "en" ? "" : LOC[i] + "-"}xxxhdpi`.replace("drawable-xxxhdpi", "drawable-xxxhdpi");
  mkdirSync(dir, { recursive: true });
  await p.setContent(page(tags[i], LOC[i]));
  await p.evaluate(() => document.fonts.ready);
  const w = await p.evaluate(() => document.querySelector(".t").scrollWidth);
  if (w > W - 16) throw new Error(`${LOC[i]} too wide: ${w}`);
  await p.screenshot({ path: `${dir}/splash.png` });
}
await br.close();
console.log("ok");
