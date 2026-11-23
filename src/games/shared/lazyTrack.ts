import type { MusicTrack } from "./sfx";

/**
 * A music track whose synth code is fetched only when its first bar is due. Music starts off for everyone, so the
 * frames (card room, Velvet, every game's own track in gameMusic.ts) don't put the band's code in a game page's first
 * scripts. The first bar is a moment of silence while the code arrives; after that the real track plays.
 */
export function lazyTrack<M>(
  get: () => M | null,
  load: () => Promise<M>,
  make: (m: M) => MusicTrack,
  gain: number,
  barSeconds: number,
): MusicTrack {
  let real: MusicTrack | null = null;
  return {
    gain,
    play(a, at, out, bar, intensity) {
      if (!real) {
        const m = get();
        if (m) real = make(m);
      }
      if (real) return real.play(a, at, out, bar, intensity);
      void load();
      return barSeconds;
    },
  };
}
