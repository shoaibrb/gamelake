/**
 * Graphics quality for Drift Racing: 0 = light (slower phones), 1 = medium, 2 = full.
 * The first guess comes from the graphics chip (phones report it through WebGL); the game then watches the
 * frame rate and steps down (and remembers it) when a device can't keep up.
 */
export type Quality = 0 | 1 | 2;
const KEY = "gl-drift-q";

export function savedQuality(): Quality | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "0" || v === "1" || v === "2" ? (Number(v) as Quality) : null;
  } catch {
    return null;
  }
}

export function saveQuality(q: Quality) {
  try {
    localStorage.setItem(KEY, String(q));
  } catch {
    /* private mode */
  }
}

/** The graphics chip's name, when the browser tells us. */
function gpuName(): string {
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") ?? c.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return "";
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    const name = ext ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : String(gl.getParameter(gl.RENDERER));
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return name;
  } catch {
    return "";
  }
}

/** A first guess for this device (the saved choice wins). */
export function guessQuality(touch: boolean): Quality {
  const saved = savedQuality();
  if (saved !== null) return saved;
  const gpu = gpuName();
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency ?? 8;
  if (/swiftshader|llvmpipe|software/i.test(gpu)) return 0;
  if (!touch) return /intel.*(hd|uhd) graphics [2-6]\d\d\b/i.test(gpu) ? 1 : 2;
  // phones and tablets
  if (/apple/i.test(gpu)) return 2;
  const adreno = gpu.match(/adreno[^0-9]*(\d{3})/i);
  if (adreno) {
    const n = Number(adreno[1]);
    if (n >= 730) return 2;
    if (n >= 640) return 1;
    return 0;
  }
  const mali = gpu.match(/mali-?g(\d{2,3})/i);
  if (mali) {
    const n = Number(mali[1]);
    // G710/G715/G720 and newer are quick; G57/G68/G52 and older are not
    if (n >= 710) return 2;
    if (n >= 76) return 1;
    return 0;
  }
  if (/powervr|mali/i.test(gpu)) return 0;
  if (mem <= 4 || cores <= 4) return 0;
  return 1;
}
