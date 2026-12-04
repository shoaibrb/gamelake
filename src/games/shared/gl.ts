/**
 * WebGL housekeeping shared by the 3D games (Rooftop Scramble, Mini Golf, Drift Racing, Pool, Escape Room).
 *
 * A browser allows only about 16 live WebGL contexts per tab and frees an old one only when it gets round to
 * garbage collection. GameLake switches games without reloading the page, so a player going Mini Golf → Pool →
 * Rooftop Scramble kept every earlier game's context alive until the next one failed with "Error creating
 * WebGL context" (Health, 18 Nov 2026). `releaseGL` frees the context at once when the game's canvas has left
 * the page. A canvas still on the page (a new race or course built on the same canvas, React's dev double
 * mount) keeps its context, because a new renderer on it reuses that same context.
 */
type Renderer = { dispose(): void; forceContextLoss(): void; domElement: HTMLCanvasElement };

export function releaseGL(r: Renderer) {
  r.dispose();
  const c = r.domElement;
  // after this tick: an unmount has removed the canvas by then, a rebuild on the same canvas has not
  setTimeout(() => {
    if (c.isConnected) return;
    try {
      r.forceContextLoss();
    } catch {
      /* already lost */
    }
  }, 0);
}

/**
 * Live builds skip three.js's shader error check (three's own advice for production). When the graphics driver resets, the
 * browser loses the WebGL context a moment before it says so; a shader compiled in that moment hands three a null error log
 * and the check crashed on `.trim()` (Health, 4 Dec 2026: Rooftop Scramble, 15 times on one Windows PC). Dev builds keep it.
 */
export function quietShaders(r: { debug: { checkShaderErrors: boolean } }) {
  if (process.env.NODE_ENV === "production") r.debug.checkShaderErrors = false;
}
