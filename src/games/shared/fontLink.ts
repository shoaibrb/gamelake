/** Adds a self-hosted font stylesheet (public/fonts/*.css) to the page once; games call it when they mount. */
export function addFontCss(href: string) {
  if (typeof document === "undefined") return;
  if (document.querySelector(`link[data-gl-font="${href}"]`)) return;
  const l = document.createElement("link");
  l.rel = "stylesheet";
  l.href = href;
  l.dataset.glFont = href;
  document.head.appendChild(l);
}
