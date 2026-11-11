/** Exact sin/cos (a Taylor series after range reduction): the same result on every JS engine, so the table and
 * every browser replay the same physics. */
const TAU = 6.283185307179586;
const PI = 3.141592653589793;
/** sin(x) from a Taylor series after range reduction: identical on every JS engine. */
export function dsin(x: number): number {
  let r = x - TAU * Math.round(x / TAU); // −π … π
  if (r > PI / 2) r = PI - r;
  else if (r < -PI / 2) r = -PI - r;
  const r2 = r * r;
  return (
    r *
    (1 -
      (r2 / 6) *
        (1 -
          (r2 / 20) *
            (1 -
              (r2 / 42) * (1 - (r2 / 72) * (1 - (r2 / 110) * (1 - r2 / 156))))))
  );
}
export const dcos = (x: number) => dsin(x + PI / 2);
