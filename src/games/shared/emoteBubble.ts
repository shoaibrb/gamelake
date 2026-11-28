/**
 * The ten quick emotes (emoji only since 29 Nov 2026, the same in every language: `emotes` in onlineStrings matches this list)
 * and a bubble for games that don't draw received emotes themselves (useTable calls it when a game passes no `onEmote`).
 */
export const EMOTE_EMOJI = ["👋", "👍", "😮", "😅", "🤝", "⏳", "😂", "🎉", "😎", "🔥"];

let last: HTMLElement | null = null;

/** A bubble over the top of the game: the emoji and who sent it, gone after 2.6 s. */
export function showEmoteBubble(id: number, name: string, mine: boolean) {
  const emoji = EMOTE_EMOJI[id];
  if (!emoji || typeof document === "undefined") return;
  const host = (document.querySelector("[data-player]") as HTMLElement | null) ?? document.body;
  const r = host.getBoundingClientRect();
  last?.remove();
  const el = document.createElement("div");
  el.setAttribute("role", "status");
  el.style.cssText = [
    "position:fixed",
    `left:${Math.max(8, r.left + r.width / 2)}px`,
    `top:${Math.max(8, r.top) + (mine ? 64 : 16)}px`,
    "transform:translateX(-50%) scale(.6)",
    "z-index:2147482000",
    "display:flex",
    "align-items:center",
    "gap:8px",
    "padding:6px 14px 6px 8px",
    "border-radius:999px",
    "background:rgba(13,20,32,.88)",
    "color:#fff",
    "font:700 14px/1.2 system-ui,sans-serif",
    "box-shadow:0 8px 24px rgba(0,0,0,.35)",
    "pointer-events:none",
    "opacity:0",
    "transition:transform .18s ease-out,opacity .18s ease-out",
  ].join(";");
  const e = document.createElement("span");
  e.textContent = emoji;
  e.style.fontSize = "26px";
  const n = document.createElement("span");
  n.textContent = name;
  el.append(e, n);
  document.body.append(el);
  last = el;
  requestAnimationFrame(() => {
    el.style.opacity = "1";
    el.style.transform = "translateX(-50%) scale(1)";
  });
  setTimeout(() => {
    el.style.opacity = "0";
    setTimeout(() => el.remove(), 250);
  }, 2600);
}
