/**
 * MASH, the paper fortune game: six lines of four options. A magic number (the spiral's rings) counts
 * round every option still in play, crossing out each n-th one; a line with one option left is done and
 * skipped. What's left on every line is the future.
 */
export const LINES = 6;
export const PER = 4;

export type Step = { visits: number[]; out: number };

/** The counting, step by step: the options passed on the way (for the animation) and the one crossed out. */
export function countOut(n: number): { steps: Step[]; left: number[] } {
  const total = LINES * PER;
  const alive = new Array(total).fill(true);
  const lineLeft = (l: number) => alive.slice(l * PER, l * PER + PER).filter(Boolean).length;
  const steps: Step[] = [];
  let pos = -1;
  const open = () => Array.from({ length: LINES }, (_, l) => lineLeft(l)).some((c) => c > 1);
  while (open()) {
    const visits: number[] = [];
    let count = 0;
    while (count < n) {
      pos = (pos + 1) % total;
      if (alive[pos] && lineLeft(Math.floor(pos / PER)) > 1) {
        count++;
        visits.push(pos);
      }
    }
    alive[pos] = false;
    steps.push({ visits, out: pos });
  }
  const left = Array.from({ length: LINES }, (_, l) => {
    for (let k = 0; k < PER; k++) if (alive[l * PER + k]) return k;
    return 0;
  });
  return { steps, left };
}

/** The spiral's ring count at time t (ms) after it started: 3 to 9, going round. */
export const ringsAt = (t: number) => 3 + (Math.floor(t / 520) % 7);

/** Pick `k` different ideas from a list. */
export function pickIdeas(list: string[], k: number, rand: () => number): string[] {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, k);
}
