/**
 * A buffer's sample array. Some privacy add-ons replace AudioBuffer.getChannelData with something that
 * isn't a function, which threw on the first sound and stopped the game. Then this hands back a blank
 * array instead: that sound stays silent and the game goes on.
 */
export function channel(b: AudioBuffer, c: number): Float32Array {
  if (typeof b.getChannelData === "function") return b.getChannelData(c);
  return new Float32Array(b.length || 1);
}
