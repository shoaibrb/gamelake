// Lantern Night: the cameras the town pictures were rendered with (Blender on Shoaib's PC, see public/lanternnight/SOURCE.txt),
// and the maths that puts a lantern from towns.ts on top of them. Pure: shared by the page, the render tools and the plate
// generator. World axes as in towns.ts: x along the water, y across it (negative = near bank, where the camera stands), z up.

export type Cam = {
  /** where the camera looks */
  t: [number, number, number];
  /** distance from the target, pitch down from level (rad), vertical field of view (rad), width / height */
  d: number;
  pitch: number;
  fov: number;
  aspect: number;
};

export type Proj = { u: number; v: number; depth: number; ppm: number };

/** where a world point lands on a picture taken with `c`: u, v in 0..1 of its width and height, depth along the view,
 *  and how many picture-heights one metre takes there (multiply by the picture's drawn height) */
export function project(c: Cam, x: number, y: number, z: number): Proj {
  const cy = Math.cos(c.pitch), sy = Math.sin(c.pitch);
  // camera at t + d * (0, -cos p, sin p); looking along f = (0, cos p, -sin p); right = (1, 0, 0); up = (0, sin p, cos p)
  const px = x - c.t[0], py = y - (c.t[1] - c.d * cy), pz = z - (c.t[2] + c.d * sy);
  const depth = py * cy - pz * sy;
  const up = py * sy + pz * cy;
  const th = Math.tan(c.fov / 2);
  const dz = Math.max(0.05, depth);
  return { u: 0.5 + px / dz / (th * c.aspect) / 2, v: 0.5 - up / dz / th / 2, depth, ppm: 1 / (2 * dz * th) };
}

/** the inverse for a point on the plane z = h: which world (x, y) is under picture point (u, v) */
export function unproject(c: Cam, u: number, v: number, h: number): [number, number] {
  const cy = Math.cos(c.pitch), sy = Math.sin(c.pitch), th = Math.tan(c.fov / 2);
  const rx = (u - 0.5) * 2 * th * c.aspect, ry = (0.5 - v) * 2 * th;
  // ray direction = f + rx * right + ry * up
  const dx = rx, dy = cy + ry * sy, dz = -sy + ry * cy;
  const ox = c.t[0], oy = c.t[1] - c.d * cy, oz = c.t[2] + c.d * sy;
  const k = (h - oz) / (dz || -1e-6);
  return [ox + dx * k, oy + dy * k];
}
