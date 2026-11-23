/**
 * How strong this device's graphics are, for 3D games picking their quality BEFORE play:
 * 0 = light (budget phones), 1 = medium, 2 = full. A first guess from the graphics chip's name, the memory and the cores;
 * each game keeps its own saved level (a slow first visit saves a lower one).
 */
export type Tier = 0 | 1 | 2;

/** The graphics chip's name, when the browser tells us. */
export function gpuName(): string {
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

export function guessTier(touch: boolean): Tier {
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

/** A game's saved level (storage key `key`), else the guess. `?q=0|1|2` in the address wins, for testing. */
export function tierFor(key: string, touch: boolean): Tier {
  try {
    const q = new URLSearchParams(location.search).get("q");
    if (q === "0" || q === "1" || q === "2") return Number(q) as Tier;
    const v = localStorage.getItem(key);
    if (v === "0" || v === "1" || v === "2") return Number(v) as Tier;
  } catch {
    /* private mode */
  }
  return guessTier(touch);
}

export function saveTier(key: string, t: Tier) {
  try {
    localStorage.setItem(key, String(t));
  } catch {
    /* private mode */
  }
}
