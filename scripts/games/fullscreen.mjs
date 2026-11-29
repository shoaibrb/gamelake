// HARD RULE (Shoaib, 29 Nov 2026): no game uses the old full-screen style. Every game owns its full screen: it draws its own bar
// or HUD with its own full-screen button, the shell's row (and its second exit button) never shows, and nothing squashes the game.
// Checked here for every <GameShell …> call in src/games:
//  1. it passes `room=`, `velvet=` or `hopInside` (without them the shell draws its old row with PlayerFrame's exit in full screen);
//  2. the game's folder has a way to enter and leave full screen itself (toggleFull, gl-want-full/gl-want-exit, the Cozy bar,
//     the golf bar, or a `data-player-tools` slot in its own HUD). Room and Velvet frames draw theirs.
// Fails the release check when a game breaks it.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname, relative } from "node:path";

const ROOT = "src/games";
const files = [];
const walk = (d) => {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(tsx|ts|js)$/.test(n)) files.push(p);
  }
};
walk(ROOT);
const text = new Map(files.map((f) => [f, readFileSync(f, "utf8")]));

/** The props of each `<GameShell …>` (to its closing `>`, skipping `=>` and anything inside braces). */
function shellCalls(src) {
  const out = [];
  let i = 0;
  while ((i = src.indexOf("<GameShell", i)) >= 0) {
    let j = i + 10, depth = 0;
    for (; j < src.length; j++) {
      const c = src[j];
      if (c === "{") depth++;
      else if (c === "}") depth--;
      else if (c === ">" && depth === 0 && src[j - 1] !== "=") break;
    }
    out.push(src.slice(i, j));
    i = j;
  }
  return out;
}

const OWN_FULL = /toggleFull\b|requestFullscreen|gl-want-exit|gl-want-full|<CozyBar|<GolfBar|data-player-tools/;
const bad = [];
for (const [f, src] of text) {
  if (f.endsWith("shared/GameShell.tsx")) continue;
  for (const call of shellCalls(src)) {
    const framed = /\broom=\{/.test(call) || /\bvelvet=\{/.test(call);
    const own = /\bhopInside\b/.test(call);
    if (!framed && !own) {
      bad.push(`${f}: <GameShell> without room=, velvet= or hopInside (the old row and exit button would show in full screen)`);
      continue;
    }
    if (framed) continue;
    // the game's own folder (a shared kit's game passes through its bar)
    const dir = dirname(f).split("/").slice(0, 3).join("/");
    const mine = [...text].filter(([p]) => p.startsWith(dir + "/")).some(([, s]) => OWN_FULL.test(s));
    if (!mine) bad.push(`${f}: hopInside but no full-screen button of its own (toggleFull / gl-want-exit / CozyBar / a data-player-tools slot)`);
  }
}
if (bad.length) {
  console.log(bad.map((b) => relative(".", b)).join("\n"));
  process.exit(1);
}
console.log(`ok: every game owns its full screen (${[...text.values()].reduce((n, s) => n + shellCalls(s).length, 0)} GameShell calls)`);
