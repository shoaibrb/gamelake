/** Your own character in the io games (Goo Squad, Kite Fight, Firefly Choir) is moved on this page the moment you steer, and the
 *  table's rows say where it really was a little while ago. `hist` = where this page had it and when. */
export type Predicted = { x: number; y: number; hist: { x: number; y: number; t: number }[]; cx: number; cy: number };

/** How long `hist` reaches back (ms). Rows can arrive this late after a stall on a phone's network. */
export const HIST_MS = 1500;

/** For tests: rows that matched nothing within `far` (each moved your character straight to the row). */
export const predictStats = { far: 0 };

/** Keep the history to HIST_MS (by time, not by count: a 144 Hz screen filled 90 entries in 0.6 s). */
export function remember(m: Predicted, now: number) {
  m.hist.push({ x: m.x, y: m.y, t: now });
  let cut = 0;
  while (cut < m.hist.length - 1 && now - m.hist[cut].t > HIST_MS) cut++;
  if (cut) m.hist.splice(0, cut);
}

/** Match a row from the table to the moment this page had the character there (place AND time: a path that crosses itself passes
 *  the same spot twice), and set the correction to ease in. Returns false when nothing matches within `far` units: only then may the
 *  page jump to the row. The distance is measured to that past moment, never to where the character is NOW: after a network stall the
 *  row is old, far behind the character's present spot, and jumping back to it threw the character back and forth. */
export function reconcile(m: Predicted, rx: number, ry: number, lag: { current: number }, far: number, now = performance.now()): boolean {
  let bi = -1;
  let bd = 1e18;
  for (let i = 0; i < m.hist.length; i++) {
    const h = m.hist[i];
    const dd = (h.x - rx) ** 2 + (h.y - ry) ** 2 + 0.09 * (now - h.t - lag.current) ** 2;
    if (dd < bd) {
      bd = dd;
      bi = i;
    }
  }
  if (bi < 0) return false;
  const h = m.hist[bi];
  if (Math.hypot(rx - h.x, ry - h.y) > far) {
    predictStats.far++;
    return false;
  }
  lag.current = Math.min(900, Math.max(40, lag.current * 0.9 + (now - h.t) * 0.1));
  m.cx = (rx - h.x) * 0.5;
  m.cy = (ry - h.y) * 0.5;
  return true;
}

/** How far past the newest snapshot others go on along their way (ms) before they wait: long enough for a phone network's stall. */
export const EXTRA_MS = 500;

/** Place another player between two of the table's rows (`p0` → `q`, `k` = how far along, may run past 1 for EXTRA_MS). It moves
 *  at its own speed and is pulled toward where the rows put it, never faster than half again its speed: a late row used to make
 *  others race (5–10× their speed) or teleport 120 units near you. Only a real jump (respawn, `jump`) or a gap over `far` snaps. */
export function chase(
  v: { x: number; y: number },
  q: readonly number[],
  p0: readonly number[],
  k: number,
  span: number,
  dt: number,
  jump: boolean,
  speed: number,
  far = 400,
) {
  const tx = p0[0] + (q[0] - p0[0]) * k;
  const ty = p0[1] + (q[1] - p0[1]) * k;
  if (jump || span <= 0 || Math.hypot(tx - v.x, ty - v.y) > far) {
    v.x = jump ? q[0] : tx;
    v.y = jump ? q[1] : ty;
    return;
  }
  // on along the way the rows say it's going, while they still say so
  if (k < 1 + EXTRA_MS / span) {
    v.x += ((q[0] - p0[0]) / span) * dt * 1000;
    v.y += ((q[1] - p0[1]) / span) * dt * 1000;
  }
  const ex = tx - v.x;
  const ey = ty - v.y;
  const e = Math.hypot(ex, ey);
  if (e < 1e-6) return;
  const pull = Math.min(e * (1 - Math.exp(-dt * 20)), speed * 1.5 * dt);
  v.x += (ex / e) * pull;
  v.y += (ey / e) * pull;
}
